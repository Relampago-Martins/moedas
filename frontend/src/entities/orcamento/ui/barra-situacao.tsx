import { Progress } from '@/shared/ui/progress';
import { Situacao } from '@/types/models/orcamento';
import { COR_SITUACAO, percentualUsado } from '../lib/situacao';

type BarraSituacaoProps = {
    gasto: number;
    limite: number;
    situacao: Situacao;
    /** Descrição da barra para leitores de tela. */
    label: string;
};

/** Quanto do limite já virou Gasto, colorida pela Situação (cheia a partir de 100%). */
export function BarraSituacao({
    gasto,
    limite,
    situacao,
    label,
}: BarraSituacaoProps) {
    return (
        <Progress
            value={Math.min(percentualUsado(gasto, limite), 100)}
            className="h-2 bg-muted"
            indicatorClassName={COR_SITUACAO[situacao]}
            aria-label={label}
        />
    );
}
