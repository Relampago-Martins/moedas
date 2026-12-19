'use client';
import {
    createContext,
    use,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    useTransition,
} from 'react';
import { useRouter } from 'next/navigation';

/** Qual modal da tela de orçamento está aberto. */
export type ModalOrcamento =
    | { tipo: 'limite-gastos' }
    | { tipo: 'novo-limite'; sigla?: string }
    | { tipo: 'editar-limite'; sigla: string }
    | { tipo: 'pendencias' };

type GerenciarOrcamentoContextValue = {
    /** Mês `AAAA-MM` do Orçamento. */
    mes: string;
    aberto: ModalOrcamento | null;
    /**
     * O último modal aberto, mesmo depois de fechar: o modal fecha mostrando o
     * mesmo conteúdo, sem piscar.
     */
    ultimo: ModalOrcamento | null;
    /** Abre um modal. O `opener` recebe o foco de volta quando ele fecha. */
    abrir: (modal: ModalOrcamento, opener: HTMLElement) => void;
    /** Troca o modal aberto por outro, sem mudar quem recebe o foco depois. */
    trocar: (modal: ModalOrcamento) => void;
    fechar: () => void;
    /**
     * Fecha o modal depois de salvar e recarrega a tela. Com um `alvo`, o item
     * salvo é destacado assim que os dados novos chegam.
     */
    concluir: (alvo: AlvoDestaque | null) => void;
    /** Item salvo que deve rolar até a vista e piscar, ou `null`. */
    destaque: AlvoDestaque | null;
    limparDestaque: () => void;
};

const GerenciarOrcamentoContext =
    createContext<GerenciarOrcamentoContextValue | null>(null);

export function useGerenciarOrcamento() {
    const context = use(GerenciarOrcamentoContext);
    if (!context) {
        throw new Error(
            'useGerenciarOrcamento precisa estar dentro de um <GerenciarOrcamento>.',
        );
    }
    return context;
}

/** `id` do morph: cada botão que abre um modal é uma origem diferente. */
export function origemId(mes: string, modal: ModalOrcamento) {
    const sigla = 'sigla' in modal && modal.sigla ? `-${modal.sigla}` : '';
    return `orcamento-${mes}-${modal.tipo}${sigla}`;
}

/**
 * Item da tela que pode ser destacado: o Limite de gastos (no cabeçalho) ou o
 * card do Limite por categoria de uma sigla.
 */
export type AlvoDestaque = 'limite-gastos' | `limite-${string}`;

export const alvoLimite = (sigla: string): AlvoDestaque => `limite-${sigla}`;

/** Item da tela que o modal está editando, se ele já sabe qual é. */
export function alvoDoModal(modal: ModalOrcamento | null): AlvoDestaque | null {
    if (!modal) return null;
    if (modal.tipo === 'limite-gastos') return 'limite-gastos';
    if (modal.tipo === 'editar-limite') return alvoLimite(modal.sigla);
    return null;
}

export function mesmoModal(a: ModalOrcamento | null, b: ModalOrcamento) {
    return !!a && origemId('', a) === origemId('', b);
}

/**
 * Estado dos modais da tela de orçamento. Contexto, e não store global como o
 * `modal-novo`, porque vale só para esta tela e depende do mês aberto.
 */
export function GerenciarOrcamentoProvider({
    mes,
    children,
}: {
    mes: string;
    children: React.ReactNode;
}) {
    const [ultimo, setUltimo] = useState<ModalOrcamento | null>(null);
    const [open, setOpen] = useState(false);
    const aberto = open ? ultimo : null;
    const opener = useRef<HTMLElement | null>(null);
    const router = useRouter();
    const [recarregando, startTransition] = useTransition();
    const [alvo, setAlvo] = useState<AlvoDestaque | null>(null);
    // o alvo espera o refresh terminar: antes disso o card ainda não mudou
    const destaque = recarregando ? null : alvo;

    const trocar = useCallback((modal: ModalOrcamento) => {
        setUltimo(modal);
        setOpen(true);
    }, []);
    const abrir = useCallback(
        (modal: ModalOrcamento, botao: HTMLElement) => {
            opener.current = botao;
            trocar(modal);
        },
        [trocar],
    );
    const fechar = useCallback(() => setOpen(false), []);
    const concluir = useCallback(
        (salvo: AlvoDestaque | null) => {
            // o item destacado recebe o foco; não devolve ao botão que abriu
            if (salvo) opener.current = null;
            setAlvo(salvo);
            setOpen(false);
            startTransition(() => router.refresh());
        },
        [router],
    );
    const limparDestaque = useCallback(() => setAlvo(null), []);

    // Sem um Trigger do Radix/vaul, ninguém devolve o foco ao botão que abriu.
    useEffect(() => {
        if (aberto || !opener.current) return;
        const botao = opener.current;
        const frame = requestAnimationFrame(() => {
            // ao remover um limite, o card que abriu o modal sai da tela
            if (botao.isConnected) botao.focus();
        });
        return () => cancelAnimationFrame(frame);
    }, [aberto]);

    const value = useMemo(
        () => ({
            mes,
            aberto,
            ultimo,
            abrir,
            trocar,
            fechar,
            concluir,
            destaque,
            limparDestaque,
        }),
        [
            mes,
            aberto,
            ultimo,
            abrir,
            trocar,
            fechar,
            concluir,
            destaque,
            limparDestaque,
        ],
    );

    return (
        <GerenciarOrcamentoContext value={value}>
            {children}
        </GerenciarOrcamentoContext>
    );
}
