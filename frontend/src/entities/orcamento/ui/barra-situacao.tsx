import { Progress } from '@/shared/ui/progress';
import { Situacao } from '@/types/models/orcamento';
import { COR_SITUACAO, posicoesBarra } from '../lib/situacao';

type BarraSituacaoProps = {
    gasto: number;
    limite: number;
    situacao: Situacao;
    /** Descrição da barra para leitores de tela. */
    label: string;
};

/** Quanto do limite já virou Gasto, colorida pela Situação, com um marcador no limite. */
export function BarraSituacao({
    gasto,
    limite,
    situacao,
    label,
}: BarraSituacaoProps) {
    const posicoes = posicoesBarra(gasto, limite);

    return (
        <div className="relative">
            <Progress
                value={posicoes.gasto}
                className="h-2 bg-muted"
                indicatorClassName={COR_SITUACAO[situacao]}
                aria-label={label}
            />
            <span
                aria-hidden
                className="absolute -top-1 -bottom-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground"
                style={{ left: `${posicoes.limite}%` }}
            />
        </div>
    );
}
