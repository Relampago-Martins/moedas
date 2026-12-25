'use client';
import { mesesDoAno } from '@/shared/lib/mes';
import { numberToCurrency } from '@/shared/lib/utils';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useContext } from 'react';
import { useMesPainel } from '../../lib/use-painel';
import { GastosContext } from '../lib/context';
import { linkMovimentacoes } from '../lib/link-movimentacoes';

type CategoriaValueProps = {
    gastosTotais: number;
};
export function CategoriaValue({ gastosTotais }: CategoriaValueProps) {
    const { categoriaSelecionada } = useContext(GastosContext);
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
        </div>
    );
}

/** Caminho visível para Movimentações; o toque duplo na categoria é só um atalho. */
export function LinkMovimentacoesCategoria() {
    const { categoriaSelecionada } = useContext(GastosContext);
    const mes = useMesPainel();
    if (!categoriaSelecionada) return null;
    const nomeMes = mesesDoAno(Number(mes.slice(0, 4))).find(
        (item) => item.mes === mes,
    )?.nome;
    return (
        <Link
            href={linkMovimentacoes(mes, categoriaSelecionada.sigla)}
            aria-label={`Ver movimentações de ${categoriaSelecionada.nome} em ${nomeMes}`}
            className="-mt-1 flex items-center gap-0.5 self-end rounded-sm text-xs font-medium whitespace-nowrap text-primary underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
            Ver movimentações
            <i className="ph ph-caret-right text-sm" />
        </Link>
    );
}
