'use client';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { MoneyTile } from '@/shared/ui/custom/money-tile';
import { Skeleton } from '@/shared/ui/skeleton';
import { useCarteira } from '../../lib/use-painel';
import { ErroCard } from '../../ui/erro-card';
import { EconomiaChart } from './economia-chart';

type CardEconomiaProps = {
    className?: string;
};
export function CardEconomia({ className }: CardEconomiaProps) {
    const { data: carteira, isPending, isError } = useCarteira();
    const mostrar =
        !!carteira &&
        (carteira.total_receitas > 0 || carteira.total_despesas > 0);
    return (
        <Card className={`${className} flex grow flex-col`}>
            <CardHeader className="flex h-8 shrink-0 flex-row items-center gap-1.5 border-b px-4 py-0 text-muted-foreground">
                <i className="ph ph-scales flex text-lg text-muted-foreground" />
                <span className="text-sm">Economia</span>
            </CardHeader>
            <CardContent className="flex h-full flex-col items-center justify-end gap-0">
                {isPending ? (
                    <EconomiaSkeleton />
                ) : isError ? (
                    <ErroCard />
                ) : mostrar ? (
                    <>
                        <EconomiaChart carteira={carteira!} />
                        <div className="flex w-full items-center gap-2 px-10">
                            <span className="h-3 w-3 rounded-sm bg-destructive-foreground"></span>
                            <span className="mr-auto text-sm text-muted-foreground">
                                Despesa
                            </span>
                            <MoneyTile value={carteira!.total_despesas} />
                        </div>
                        <div className="flex w-full items-center gap-2 px-10">
                            <span className="h-3 w-3 rounded-sm bg-success-foreground"></span>
                            <span className="mr-auto text-sm text-muted-foreground">
                                Receita
                            </span>
                            <MoneyTile value={carteira!.total_receitas} />
                        </div>
                    </>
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

function EconomiaSkeleton() {
    return (
        <div aria-busy className="flex w-full flex-col items-center gap-2 pb-2">
            <span className="sr-only">Carregando economia do mês</span>
            <Skeleton className="mb-2 h-24 w-48 rounded-t-full rounded-b-none" />
            {[1, 2].map((linha) => (
                <div
                    key={linha}
                    className="flex w-full items-center gap-2 px-10"
                >
                    <Skeleton className="h-3 w-3 rounded-sm" />
                    <Skeleton className="mr-auto h-4 w-16" />
                    <Skeleton className="h-5 w-24" />
                </div>
            ))}
        </div>
    );
}
