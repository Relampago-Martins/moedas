import { cn, numberToCurrency } from '@/shared/lib/utils';

type GastoELimiteProps = {
    /** Gasto da categoria no mês. */
    gasto: number;
    /** Limite por categoria salvo hoje; ausente ao criar um limite. */
    limite?: number;
};

/** Gastos no mês e Limite atual lado a lado, no topo do modal de editar limite. */
export function GastoELimite({ gasto, limite }: GastoELimiteProps) {
    return (
        <dl className="grid grid-cols-2 rounded-lg bg-muted py-3">
            <Valor label="Gastos no mês" valor={gasto} />
            <Valor label="Limite atual" valor={limite} className="border-l" />
        </dl>
    );
}

type ValorProps = {
    label: string;
    valor?: number;
    className?: string;
};

function Valor({ label, valor, className }: ValorProps) {
    return (
        <div className={cn('flex flex-col gap-0.5 px-4', className)}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-base font-semibold tabular-nums">
                {valor === undefined ? (
                    <span className="font-normal text-muted-foreground">
                        Sem limite
                    </span>
                ) : (
                    numberToCurrency(valor)
                )}
            </dd>
        </div>
    );
}
