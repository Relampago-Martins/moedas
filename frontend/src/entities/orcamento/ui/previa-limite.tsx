import { numberToCurrency } from '@/shared/lib/utils';
import { percentualUsado, restam, situacaoDe } from '../lib/situacao';
import { BarraSituacao } from './barra-situacao';
import { SeloSituacao } from './selo-situacao';

type PreviaLimiteProps = {
    /** Gasto do mês contra o limite. */
    gasto: number;
    /** Limite que está sendo digitado, ainda não salvo. */
    limite: number | undefined;
    /** Descrição da barra para leitores de tela. */
    label: string;
};

/**
 * Como o limite que está sendo digitado vai ficar: barra, Situação e quanto
 * resta, atualizados a cada tecla. Some enquanto não há valor.
 */
export function PreviaLimite({ gasto, limite, label }: PreviaLimiteProps) {
    if (!limite || limite <= 0) return null;
    const situacao = situacaoDe(gasto, limite);
    const restante = restam(limite - gasto);

    return (
        <div className="flex flex-col gap-2 rounded-lg border border-dashed px-3 py-3">
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                    Com este limite
                </span>
                <SeloSituacao situacao={situacao} />
            </div>
            <BarraSituacao
                gasto={gasto}
                limite={limite}
                situacao={situacao}
                label={label}
            />
            <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>
                    {restante.label} {numberToCurrency(restante.valor)}
                </span>
                <span>{percentualUsado(gasto, limite)}%</span>
            </div>
        </div>
    );
}
