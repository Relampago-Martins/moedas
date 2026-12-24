import { cn, numberToCurrency } from '@/shared/lib/utils';
import { Orcamento } from '@/types/models/orcamento';
import { percentualUsado, restam } from '../lib/situacao';
import { BarraSituacao } from './barra-situacao';
import { SeloSituacao } from './selo-situacao';

type ResumoOrcamentoProps = {
    orcamento: Orcamento;
    /** Botão de editar o Limite de gastos, ao lado do valor. */
    editar?: React.ReactNode;
};

/**
 * Quanto ainda dá pra gastar no mês, em destaque, com a barra do Limite de
 * gastos, o Total gasto e o Limite de gastos.
 */
export function ResumoOrcamento({ orcamento, editar }: ResumoOrcamentoProps) {
    const { total_gasto, limite_gastos, situacao } = orcamento;
    const restante = restam(orcamento.restam);
    const usado = percentualUsado(total_gasto, limite_gastos);
    const passou = orcamento.restam < 0;

    return (
        <div className="flex flex-col gap-5 px-5 pt-5 pb-4 sm:px-6">
            <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                    <span className="text-sm text-muted-foreground">
                        {passou ? 'Passou do limite' : 'Ainda pode gastar'}
                    </span>
                    <span
                        className={cn(
                            'text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl',
                            passou
                                ? 'text-destructive-foreground'
                                : 'text-primary',
                        )}
                    >
                        {numberToCurrency(restante.valor)}
                    </span>
                </div>
                <SeloSituacao situacao={situacao} />
            </div>

            <div className="flex flex-col gap-2">
                <BarraSituacao
                    gasto={total_gasto}
                    limite={limite_gastos}
                    situacao={situacao}
                    label="Quanto do Limite de gastos já foi gasto"
                    className="h-2.5"
                />
                <div className="flex items-center gap-2">
                    <dl className="grid flex-1 grid-cols-2 text-sm">
                        <div className="flex flex-col gap-0.5 pr-4">
                            <dt className="text-muted-foreground">
                                Total gasto
                            </dt>
                            <dd className="whitespace-nowrap tabular-nums">
                                {numberToCurrency(total_gasto)}{' '}
                                <span className="text-muted-foreground">
                                    ({usado}%)
                                </span>
                            </dd>
                        </div>
                        <div className="flex flex-col gap-0.5 border-l pl-4">
                            <dt className="text-muted-foreground">
                                Limite de gastos
                            </dt>
                            <dd className="tabular-nums">
                                {numberToCurrency(limite_gastos)}
                            </dd>
                        </div>
                    </dl>
                    {editar}
                </div>
            </div>
        </div>
    );
}
