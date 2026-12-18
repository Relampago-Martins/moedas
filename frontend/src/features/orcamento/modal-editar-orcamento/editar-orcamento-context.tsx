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

type EditarOrcamentoContextValue = {
    /** Mês `AAAA-MM` do Orçamento. */
    mes: string;
    open: boolean;
    /** Sigla da categoria cujo campo recebe o foco ao abrir; sem ela, nenhum. */
    sigla?: string;
    /**
     * Abre o modal, focado no Limite por categoria da `sigla` quando vier. O
     * `opener` recebe o foco de volta quando o modal fecha.
     */
    abrir: (sigla: string | undefined, opener: HTMLElement) => void;
    setOpen: (open: boolean) => void;
};

const EditarOrcamentoContext =
    createContext<EditarOrcamentoContextValue | null>(null);

export function useEditarOrcamento() {
    const context = use(EditarOrcamentoContext);
    if (!context) {
        throw new Error(
            'useEditarOrcamento precisa estar dentro de um <EditarOrcamento>.',
        );
    }
    return context;
}

/** `id` do morph: cada botão que abre o modal é uma origem diferente. */
export function origemId(mes: string, sigla?: string) {
    return sigla ? `orcamento-${mes}-${sigla}` : `orcamento-${mes}`;
}

/**
 * Estado do modal da tela de orçamento. Contexto, e não store global como o
 * `modal-novo`, porque vale só para esta tela e depende do mês aberto.
 */
export function EditarOrcamentoProvider({
    mes,
    children,
}: {
    mes: string;
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const [sigla, setSigla] = useState<string>();
    const opener = useRef<HTMLElement | null>(null);

    const abrir = useCallback(
        (novaSigla: string | undefined, botao: HTMLElement) => {
            opener.current = botao;
            setSigla(novaSigla);
            setOpen(true);
        },
        [],
    );

    // Sem um Trigger do Radix/vaul, ninguém devolve o foco ao botão que abriu.
    useEffect(() => {
        if (open || !opener.current) return;
        const botao = opener.current;
        const frame = requestAnimationFrame(() => botao.focus());
        return () => cancelAnimationFrame(frame);
    }, [open]);

    const value = useMemo(
        () => ({ mes, open, sigla, abrir, setOpen }),
        [mes, open, sigla, abrir],
    );

    return (
        <EditarOrcamentoContext value={value}>
            {children}
        </EditarOrcamentoContext>
    );
}
