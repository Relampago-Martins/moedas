'use client';
import { CategoriaTotalMov } from '@/types/models/categoria';
import { useRouter } from 'next/navigation';
import { ReactNode, useRef, useState } from 'react';
import { useMesPainel } from '../../../lib/use-painel';
import { GastosContext as Context } from '../../lib/context';
import { linkMovimentacoes } from '../../lib/link-movimentacoes';

/** Intervalo máximo entre os dois toques do toque duplo. */
const INTERVALO_TOQUE_DUPLO_MS = 350;

type GastosConteudoProps = {
    children?: ReactNode;
};

export function GastosContext({ children }: GastosConteudoProps) {
    const [categoriaSelecionada, setCategoriaSelecionada] =
        useState<CategoriaTotalMov>();
    const ultimoToque = useRef<{ sigla: string; em: number }>(undefined);
    const mes = useMesPainel();
    const router = useRouter();

    function tocarCategoria(categoria: CategoriaTotalMov) {
        const agora = Date.now();
        const anterior = ultimoToque.current;
        if (
            anterior?.sigla === categoria.sigla &&
            agora - anterior.em < INTERVALO_TOQUE_DUPLO_MS
        ) {
            // o primeiro toque desmarcou ou marcou: volta a ficar selecionada
            ultimoToque.current = undefined;
            setCategoriaSelecionada(categoria);
            router.push(linkMovimentacoes(mes, categoria.sigla));
            return;
        }
        ultimoToque.current = { sigla: categoria.sigla, em: agora };
        setCategoriaSelecionada(
            categoriaSelecionada?.sigla === categoria.sigla
                ? undefined
                : categoria,
        );
    }

    return (
        <Context.Provider
            value={{
                categoriaSelecionada,
                setCategoriaSelecionada,
                tocarCategoria,
            }}
        >
            {children}
        </Context.Provider>
    );
}
