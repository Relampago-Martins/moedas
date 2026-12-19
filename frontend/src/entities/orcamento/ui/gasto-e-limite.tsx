import { cn, numberToCurrency } from '@/shared/lib/utils';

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
            <Valor icone="ph-coins" label="Gastos no mês" valor={gasto} />
            <Valor
                icone="ph-target"
                label="Limite atual"
                valor={limite}
                className="border-l"
            />
        </dl>
    );
}

type ValorProps = {
    icone: string;
    label: string;
    valor: number;
    className?: string;
};

function Valor({ icone, label, valor, className }: ValorProps) {
    return (
        <div className={cn('flex justify-center gap-3 px-4', className)}>
            <i
                aria-hidden
                className={cn('ph mt-0.5 text-xl text-muted-foreground', icone)}
            />
            <div className="flex flex-col gap-0.5">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-xl font-semibold tabular-nums">
                    {numberToCurrency(valor)}
                </dd>
            </div>
        </div>
    );
}
