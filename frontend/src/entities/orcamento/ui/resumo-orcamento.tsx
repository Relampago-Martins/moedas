import { Progress } from '@/shared/ui/progress';
import { Flag01Icon, TradeDownIcon } from '@/shared/ui/huge-icons/gasto';
import { Orcamento } from '@/types/models/orcamento';
import { COR_SITUACAO, labelRestam } from '../lib/situacao';
import { DinTile } from './din-tile';

type ResumoOrcamentoProps = {
    orcamento: Orcamento;
};

/** Restam, Total gasto e Limite de gastos do mês, com a barra colorida pela Situação. */
export function ResumoOrcamento({ orcamento }: ResumoOrcamentoProps) {
    const { restam, total_gasto, limite_gastos, situacao } = orcamento;
    const percentualUsado = Math.min((total_gasto / limite_gastos) * 100, 100);

    return (
        <div className="flex flex-col gap-3 px-4 py-3">
            <div className="flex flex-wrap items-center gap-4 sm:justify-between">
                <div className="w-full sm:w-fit">
                    <DinTile
                        label={labelRestam(restam)}
                        valor={Math.abs(restam)}
                    />
                </div>
                <DinTile
                    label="Total gasto"
                    valor={total_gasto}
                    icon={
                        <div className="w-fit rounded-full bg-destructive p-1">
                            <TradeDownIcon className="h-6 w-6 text-destructive-foreground" />
                        </div>
                    }
                />
                <DinTile
                    label="Limite de gastos"
                    valor={limite_gastos}
                    icon={
                        <div className="w-fit rounded-full bg-border p-1">
                            <Flag01Icon className="h-6 w-6 text-muted-foreground" />
                        </div>
                    }
                />
            </div>
            <Progress
                value={percentualUsado}
                className="h-2 bg-muted"
                indicatorClassName={COR_SITUACAO[situacao]}
                aria-label="Quanto do Limite de gastos já foi gasto"
            />
        </div>
    );
}
