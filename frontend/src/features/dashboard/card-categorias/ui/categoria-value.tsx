'use client';
import { useTelaPequena } from '@/shared/lib/use-tela';
import { numberToCurrency } from '@/shared/lib/utils';
import { useTheme } from 'next-themes';
import { useContext } from 'react';
import { GastosContext } from '../lib/context';

type CategoriaValueProps = {
    gastosTotais: number;
};
export function CategoriaValue({ gastosTotais }: CategoriaValueProps) {
    const { categoriaSelecionada } = useContext(GastosContext);
    // no computador a dica fica no `title` do botão da categoria
    const toque = useTelaPequena('(pointer: coarse)');
    const isDarkTheme = useTheme().theme === 'dark';
    const corTexo = isDarkTheme
        ? categoriaSelecionada?.cor.fundo
        : categoriaSelecionada?.cor.texto;
    const valorTotalSelecionado = numberToCurrency(
        categoriaSelecionada?.total_movimentacoes ?? gastosTotais,
    )
        .replace('R$', '')
        .trim();

    return (
        <div
            className="col-span-2 col-start-2 row-start-1 mb-2 flex w-fit flex-col justify-center rounded-md"
            style={{
                color: 'var(--foreground)',
            }}
        >
            <span className="w-full text-sm font-normal text-muted-foreground">
                {categoriaSelecionada?.nome ?? 'Total'}
            </span>
            <div className="flex items-center justify-center">
                <span className="mt-1 mr-1 text-sm font-normal text-muted-foreground">
                    R$
                </span>
                <div className="shrink-0 text-xl font-semibold">
                    {valorTotalSelecionado}
                </div>
            </div>
            {categoriaSelecionada && toque && (
                <span className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <i className="ph ph-hand-tap text-sm" />
                    Toque 2x para ver as movimentações
                </span>
            )}
        </div>
    );
}
