import { numberToCurrency } from '@/shared/lib/utils';

type GastoELimiteProps = {
    /** Gasto da categoria no mês. */
    gasto: number;
    /** Limite por categoria salvo hoje. */
    limite: number;
};

/** Gastos no mês e Limite atual lado a lado, no topo do modal de editar limite. */
export function GastoELimite({ gasto, limite }: GastoELimiteProps) {
    return (
        <dl className="grid grid-cols-2 rounded-lg bg-muted py-3">
            <div className="flex flex-col gap-0.5 px-4">
                <dt className="text-sm text-muted-foreground">Gastos no mês</dt>
                <dd className="text-xl font-semibold tabular-nums">
                    {numberToCurrency(gasto)}
                </dd>
            </div>
            <div className="flex flex-col gap-0.5 border-l px-4">
                <dt className="text-sm text-muted-foreground">Limite atual</dt>
                <dd className="text-xl font-semibold tabular-nums">
                    {numberToCurrency(limite)}
                </dd>
            </div>
        </dl>
    );
}
