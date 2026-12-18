'use client';
import { createContext, use, useCallback, useMemo, useState } from 'react';

type EditarOrcamentoContextValue = {
    /** Mês `AAAA-MM` do Orçamento. */
    mes: string;
    open: boolean;
    /** Sigla da categoria cujo campo recebe o foco ao abrir; sem ela, nenhum. */
    sigla?: string;
    /** Abre o modal, focado no Limite por categoria da `sigla` quando vier. */
    abrir: (sigla?: string) => void;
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

export function EditarOrcamentoProvider({
    mes,
    children,
}: {
    mes: string;
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const [sigla, setSigla] = useState<string>();

    const abrir = useCallback((novaSigla?: string) => {
        setSigla(novaSigla);
        setOpen(true);
    }, []);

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
