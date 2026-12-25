'use client';
import { numberToCurrency } from '@/shared/lib/utils';
import { Skeleton } from '@/shared/ui/skeleton';
import { useCarteira } from '../../lib/use-painel';
import { DiferencaSaldoBadge } from './diferenca-saldo-badge';
import { Saldo } from './Saldo';

/** Saldo do card, com skeleton enquanto o mês carrega. */
export function SaldoDoMes() {
    const { data: carteira, isPending, isError } = useCarteira();
    if (isPending) {
        return (
            <div aria-busy className="flex flex-col gap-1">
                <span className="sr-only">Carregando saldo do mês</span>
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-48" />
            </div>
        );
    }
    if (isError) {
        return (
            <span className="text-sm text-muted-foreground">
                Não deu para carregar o saldo
            </span>
        );
    }
    return (
        <Saldo
            valor={carteira.saldo}
            diffPercentual={carteira.diff_percentual}
        />
    );
}

/** Saldo no topo do modal de saldo e contas. */
export function SaldoTotalModal() {
    const { data: carteira, isPending } = useCarteira();
    return (
        <div className="flex flex-col items-center gap-1">
            <span className="text-muted-foreground">Saldo Total</span>
            {isPending || !carteira ? (
                <>
                    <Skeleton className="h-9 w-48" />
                    <Skeleton className="h-5 w-28" />
                </>
            ) : (
                <>
                    <div className="text-3xl font-bold">
                        {numberToCurrency(carteira.saldo)}
                    </div>
                    <div className="flex items-center gap-1.5">
                        <DiferencaSaldoBadge
                            diffPercentual={carteira.diff_percentual}
                        />
                        <span className="text-sm text-muted-foreground">
                            este mês
                        </span>
                    </div>
                </>
            )}
        </div>
    );
}
