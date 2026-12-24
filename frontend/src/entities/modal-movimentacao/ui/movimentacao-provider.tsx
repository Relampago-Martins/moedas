'use client';

import { useState } from 'react';
import {
    MovimentacaoContext,
    type MovimentacaoSelecionada,
} from '../lib/context';

type MovimentacaoProviderProps = {
    children?: React.ReactNode;
};
export function MovimentacaoProvider({ children }: MovimentacaoProviderProps) {
    const [movimentacaoSelecionada, setMovimentacaoSelecionada] = useState<
        MovimentacaoSelecionada | undefined
    >(undefined);

    return (
        <MovimentacaoContext.Provider
            value={{
                movimentacaoSelecionada,
                setMovimentacaoSelecionada: (movimentacao) => {
                    setMovimentacaoSelecionada(movimentacao);
                },
            }}
        >
            {children}
        </MovimentacaoContext.Provider>
    );
}
