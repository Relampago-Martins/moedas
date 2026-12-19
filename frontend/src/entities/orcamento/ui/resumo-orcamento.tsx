import { cn, numberToCurrency } from '@/shared/lib/utils';
import { Orcamento } from '@/types/models/orcamento';
import { type Ritmo } from '../lib/ritmo';
import { percentualUsado, restam } from '../lib/situacao';
import { BarraSituacao } from './barra-situacao';
import { SeloSituacao } from './selo-situacao';

type ResumoOrcamentoProps = {
    orcamento: Orcamento;
    /** Só no mês atual: dias que faltam e quanto dá pra gastar por dia. */
    ritmo?: Ritmo | null;
};

/**
 * Quanto ainda dá pra gastar no mês, em destaque, com a barra do Limite de
 * gastos e, no mês atual, o ritmo diário.
 */
export function ResumoOrcamento({ orcamento, ritmo }: ResumoOrcamentoProps) {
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
                <dl className="flex items-start justify-between gap-4 text-sm">
                    <div className="flex flex-col">
                        <dt className="text-muted-foreground">Total gasto</dt>
                        <dd className="tabular-nums">
                            {numberToCurrency(total_gasto)}{' '}
                            <span className="text-muted-foreground">
                                ({usado}%)
                            </span>
                        </dd>
                    </div>
                    <div className="flex flex-col text-right">
                        <dt className="text-muted-foreground">
                            Limite de gastos
                        </dt>
                        <dd className="tabular-nums">
                            {numberToCurrency(limite_gastos)}
                        </dd>
                    </div>
                </dl>
            </div>

            {ritmo && <LinhaRitmo ritmo={ritmo} />}
        </div>
    );
}

function LinhaRitmo({ ritmo }: { ritmo: Ritmo }) {
    const { diasRestantes, porDia } = ritmo;
    const dias =
        diasRestantes === 1
            ? 'Último dia do mês'
            : `Faltam ${diasRestantes} dias`;

    return (
        <p className="flex items-center gap-2 border-t pt-4 text-sm text-muted-foreground">
            <i aria-hidden className="ph ph-calendar-dots text-lg" />
            <span>
                {dias}.{' '}
                {porDia > 0 ? (
                    <>
                        Dá pra gastar{' '}
                        <span className="font-medium text-foreground tabular-nums">
                            {numberToCurrency(porDia)}
                        </span>{' '}
                        por dia.
                    </>
                ) : (
                    'O limite do mês já foi todo usado.'
                )}
            </span>
        </p>
    );
}
