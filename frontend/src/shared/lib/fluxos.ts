'use client';
import { useEffect, useRef } from 'react';

/**
 * Troca de fluxo: sair de um fluxo (um modal ou drawer com Stepper) e abrir
 * outro, sem um conhecer o código do outro.
 *
 * Cada fluxo se registra com um nome (`useFluxo`) e diz como abre e fecha.
 * Quem dispara a troca (`trocarFluxo`) só passa nomes e parâmetros: o
 * mecanismo fecha o fluxo de origem, espera a animação e abre o de destino.
 * Com `voltarPara`, quando o destino termina, o mecanismo reabre a origem.
 *
 * Os nomes e os parâmetros de cada fluxo entram em `FluxoMap` por *module
 * augmentation*, no próprio feature que o registra:
 *
 * ```ts
 * declare module '@/shared/lib/fluxos' {
 *     interface FluxoMap {
 *         'conta-bancaria': { contaId?: number };
 *     }
 * }
 * ```
 *
 * Não confundir com o módulo de negócio "Evento" (agrupador de despesas).
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface FluxoMap {}

export type NomeFluxo = keyof FluxoMap;

/** Um fluxo e os parâmetros para abri-lo. */
export type DestinoFluxo = {
    [K in NomeFluxo]: { fluxo: K; params: FluxoMap[K] };
}[NomeFluxo];

/**
 * Como um fluxo terminou: `concluido` quando ele chamou `concluir()` antes de
 * fechar (salvou), `cancelado` quando só fechou.
 */
export type ResultadoFluxo = 'concluido' | 'cancelado';

/** Quando reabrir a origem: depois de qualquer fim, ou só se o destino concluiu. */
export type QuandoVoltar = 'sempre' | 'concluido';

type ControleFluxo<P> = {
    abrir: (params: P) => void;
    fechar: () => void;
};

type Retorno = { destino: DestinoFluxo; quando: QuandoVoltar };

/** Tempo para a drawer ou o modal de origem terminar de fechar. */
export const ESPERA_ENTRE_FLUXOS_MS = 350;

const registro = new Map<NomeFluxo, ControleFluxo<unknown>>();
/** Para onde voltar quando o fluxo da chave terminar. */
const retornos = new Map<NomeFluxo, Retorno>();
/** Fluxos que estão fechando por uma troca: não contam como fim. */
const trocando = new Set<NomeFluxo>();

/**
 * Registra como abrir e fechar um fluxo. Devolve a função que tira o registro.
 * Num componente, use `useFluxo`.
 */
export function registrarFluxo<K extends NomeFluxo>(
    nome: K,
    controle: ControleFluxo<FluxoMap[K]>,
) {
    registro.set(nome, controle as ControleFluxo<unknown>);
    return () => {
        if (registro.get(nome) === controle) registro.delete(nome);
    };
}

function abrirDestino({ fluxo, params }: DestinoFluxo) {
    const controle = registro.get(fluxo);
    if (!controle) {
        console.warn(`Fluxo "${String(fluxo)}" não está registrado`);
        return;
    }
    controle.abrir(params);
}

type TrocarFluxoOpcoes = {
    /** O fluxo aberto agora, que fecha antes do destino abrir. */
    de: NomeFluxo;
    para: DestinoFluxo;
    /** O fluxo que reabre quando o destino terminar. */
    voltarPara?: DestinoFluxo;
    /** Padrão `sempre`: cancelar o destino também volta. */
    voltarQuando?: QuandoVoltar;
};

/** Fecha `de`, abre `para` e, se pedido, guarda para onde voltar. */
export function trocarFluxo({
    de,
    para,
    voltarPara,
    voltarQuando = 'sempre',
}: TrocarFluxoOpcoes) {
    if (voltarPara) {
        retornos.set(para.fluxo, { destino: voltarPara, quando: voltarQuando });
    } else {
        retornos.delete(para.fluxo);
    }

    const origem = registro.get(de);
    if (origem) {
        trocando.add(de);
        origem.fechar();
    }
    setTimeout(() => abrirDestino(para), origem ? ESPERA_ENTRE_FLUXOS_MS : 0);
}

/**
 * Avisa que um fluxo terminou. `useFluxo` chama sozinho quando o fluxo fecha;
 * só é preciso chamar direto num fluxo que não usa o hook.
 */
export function encerrarFluxo(nome: NomeFluxo, resultado: ResultadoFluxo) {
    if (trocando.delete(nome)) return;

    const retorno = retornos.get(nome);
    if (!retorno) return;
    retornos.delete(nome);

    if (retorno.quando === 'concluido' && resultado !== 'concluido') return;
    setTimeout(() => abrirDestino(retorno.destino), ESPERA_ENTRE_FLUXOS_MS);
}

type UseFluxoOpcoes<K extends NomeFluxo> = ControleFluxo<FluxoMap[K]> & {
    /** Se o fluxo está aberto agora. Quando passa a `false`, ele terminou. */
    aberto: boolean;
};

/**
 * Registra um fluxo para outros poderem abri-lo pelo nome. Devolve
 * `concluir`, para chamar quando o fluxo salva, antes de fechar: assim quem
 * pediu para voltar só com `concluido` sabe que deu certo.
 */
export function useFluxo<K extends NomeFluxo>(
    nome: K,
    { aberto, abrir, fechar }: UseFluxoOpcoes<K>,
) {
    // Os handlers mudam a cada render; o registro guarda sempre os últimos.
    const controle = useRef({ abrir, fechar });
    useEffect(() => {
        controle.current = { abrir, fechar };
    });
    const concluido = useRef(false);
    const estavaAberto = useRef(aberto);

    useEffect(
        () =>
            registrarFluxo(nome, {
                abrir: (params) => controle.current.abrir(params),
                fechar: () => controle.current.fechar(),
            }),
        [nome],
    );

    useEffect(() => {
        if (aberto) {
            concluido.current = false;
        } else if (estavaAberto.current) {
            encerrarFluxo(nome, concluido.current ? 'concluido' : 'cancelado');
        }
        estavaAberto.current = aberto;
    }, [aberto, nome]);

    return {
        concluir: () => {
            concluido.current = true;
        },
    };
}

/** Só para testes: limpa o registro entre um caso e outro. */
export function limparFluxos() {
    registro.clear();
    retornos.clear();
    trocando.clear();
}
