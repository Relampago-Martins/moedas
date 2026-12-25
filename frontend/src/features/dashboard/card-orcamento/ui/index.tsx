'use client';
import {
    COR_SITUACAO,
    LABEL_SITUACAO,
    percentualUsado,
    restam,
} from '@/entities/orcamento/lib/situacao';
import { BarraSituacao } from '@/entities/orcamento/ui/barra-situacao';
import { cn, numberToCurrency } from '@/shared/lib/utils';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { Skeleton } from '@/shared/ui/skeleton';
import { ErroCard } from '../../ui/erro-card';
import { useCarteira } from '../../lib/use-painel';
import { Orcamento } from '@/types/models/orcamento';
import Link from 'next/link';

type CardOrcamentoProps = {
    className?: string;
};

/** Orçamento do mês atual em R$; a carteira não cria o Orçamento se ele não existir. */
export function CardOrcamento({ className }: CardOrcamentoProps) {
    const { data: carteira, isPending, isError } = useCarteira();
    const orcamento = carteira?.orcamento;
    return (
        <Card className={`${className} flex flex-col`}>
            <CardHeader className="flex h-8 shrink-0 flex-row items-center gap-1.5 border-b px-4 py-0 text-muted-foreground">
                <i className="ph ph-crosshair text-lg text-muted-foreground" />
                <span className="text-sm">Orçamento</span>
                {/* abrir a tela de orçamento cria o mês: só ao clicar */}
                <Link className="ml-auto" href="/orcamento" prefetch={false}>
                    <i className="ph ph-arrow-right flex text-lg text-muted-foreground" />
                </Link>
            </CardHeader>
            <CardContent className="flex h-full flex-col justify-center gap-3">
                {isPending ? (
                    <OrcamentoSkeleton />
                ) : isError ? (
                    <ErroCard />
                ) : orcamento ? (
                    <ResumoCompacto orcamento={orcamento} />
                ) : (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <i className="ph ph-warning text-2xl" />
                        Orçamento não configurado ainda.
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

/** Restam, Situação, Total gasto e Limite de gastos num formato que cabe no card. */
function ResumoCompacto({ orcamento }: { orcamento: Orcamento }) {
    const restante = restam(orcamento.restam);
    const usado = percentualUsado(
        orcamento.total_gasto,
        orcamento.limite_gastos,
    );
    return (
        <>
            <div className="flex items-end justify-between gap-2">
                <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">
                        {restante.label}
                    </span>
                    <span className="text-xl font-semibold">
                        {numberToCurrency(restante.valor)}
                    </span>
                </div>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <span
                        className={cn(
                            'h-2.5 w-2.5 rounded-full',
                            COR_SITUACAO[orcamento.situacao],
                        )}
                    />
                    {LABEL_SITUACAO[orcamento.situacao]}
                </span>
            </div>
            <BarraSituacao
                gasto={orcamento.total_gasto}
                limite={orcamento.limite_gastos}
                situacao={orcamento.situacao}
                label="Quanto do Limite de gastos já foi gasto"
            />
            <div className="flex justify-between text-sm">
                <div className="flex flex-col">
                    <span className="text-muted-foreground">Total gasto</span>
                    <span>
                        {numberToCurrency(orcamento.total_gasto)}{' '}
                        <span className="text-muted-foreground">
                            ({usado}%)
                        </span>
                    </span>
                </div>
                <div className="flex flex-col text-right">
                    <span className="text-muted-foreground">
                        Limite de gastos
                    </span>
                    {numberToCurrency(orcamento.limite_gastos)}
                </div>
            </div>
        </>
    );
}

function OrcamentoSkeleton() {
    return (
        <div aria-busy className="flex flex-col gap-3">
            <span className="sr-only">Carregando orçamento do mês</span>
            <div className="flex items-end justify-between">
                <div className="flex flex-col gap-1">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-7 w-28" />
                </div>
                <Skeleton className="h-4 w-20" />
            </div>
            <Skeleton className="h-2.5 w-full rounded-full" />
            <div className="flex justify-between">
                <div className="flex flex-col gap-1">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-24" />
                </div>
                <div className="flex flex-col items-end gap-1">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-20" />
                </div>
            </div>
        </div>
    );
}
