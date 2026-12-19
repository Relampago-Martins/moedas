'use client';
import {
    createContext,
    use,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';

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

    // Sem um Trigger do Radix/vaul, ninguém devolve o foco ao botão que abriu.
    useEffect(() => {
        if (aberto || !opener.current) return;
        const botao = opener.current;
        const frame = requestAnimationFrame(() => botao.focus());
        return () => cancelAnimationFrame(frame);
    }, [aberto]);

    const value = useMemo(
        () => ({ mes, aberto, ultimo, abrir, trocar, fechar }),
        [mes, aberto, ultimo, abrir, trocar, fechar],
    );

    return (
        <GerenciarOrcamentoContext value={value}>
            {children}
        </GerenciarOrcamentoContext>
    );
}
