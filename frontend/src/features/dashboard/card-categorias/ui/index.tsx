'use client';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { mesParaPeriodo } from '@/shared/lib/mes';
import { Skeleton } from '@/shared/ui/skeleton';
import Link from 'next/link';
import { useDespesasPorCategoria, useMesPainel } from '../../lib/use-painel';
import { ErroCard } from '../../ui/erro-card';
import { CategoriaValue } from './categoria-value';
import { GraficoPizza } from './grafico-pizza';
import { ListaCategorias } from './lista-categorias';
import { GastosContext } from './utils/GastosContext';

type CardGastosProps = {
    className?: string;
};

export function CardCategorias({ className }: CardGastosProps) {
    const {
        data: categorias = [],
        isPending,
        isError,
    } = useDespesasPorCategoria();
    const mes = useMesPainel();
    const gastosTotais = categorias.reduce(
        (acc, categoria) => acc + categoria.total_movimentacoes,
        0,
    );
    return (
        <Card title="Despesas" className={`flex flex-col ${className}`}>
            <CardHeader className="flex h-8 shrink-0 flex-row items-center gap-1.5 border-b px-4 py-0 text-muted-foreground">
                <i className="ph ph-chart-donut flex text-lg text-muted-foreground" />

                <span className="text-sm">Gastos</span>
                <Link
                    className="ml-auto"
                    href={linkMovimentacoes(mes)}
                    aria-label="Ver despesas do mês em Movimentações"
                >
                    <i className="ph ph-arrow-right flex text-lg text-muted-foreground" />
                </Link>
            </CardHeader>
            <CardContent className="flex h-full flex-col items-center gap-2 px-4">
                {isPending ? (
                    <CategoriasSkeleton />
                ) : isError ? (
                    <ErroCard />
                ) : categorias.length > 0 ? (
                    <GastosContext>
                        <div className="flex w-full items-center gap-4">
                            <GraficoPizza
                                categorias={categorias.toReversed()}
                            />
                            <CategoriaValue gastosTotais={gastosTotais} />
                        </div>
                        <ListaCategorias categorias={categorias} />
                    </GastosContext>
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-1 text-muted-foreground">
                        <i className="ph-thin ph-trend-down text-7xl" />
                        <span className="text-base font-medium">
                            Sem despesa registrada
                        </span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

/** Movimentações com as despesas do mês do painel. */
function linkMovimentacoes(mes: string) {
    const params = new URLSearchParams({ ...mesParaPeriodo(mes), tipo: 'D' });
    return `/movimentacoes?${params.toString()}`;
}

function CategoriasSkeleton() {
    return (
        <div aria-busy className="flex w-full flex-col gap-2 pt-2">
            <span className="sr-only">Carregando despesas por categoria</span>
            <div className="flex w-full items-center gap-4">
                <Skeleton className="size-32 shrink-0 rounded-full" />
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-7 w-24 max-w-full" />
                </div>
            </div>
            {[1, 2, 3, 4].map((linha) => (
                <div key={linha} className="flex items-center gap-2 py-1">
                    <Skeleton className="size-8 rounded-full" />
                    <Skeleton className="mr-auto h-4 w-24" />
                    <Skeleton className="h-4 w-16" />
                </div>
            ))}
        </div>
    );
}
