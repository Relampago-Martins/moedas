import { cn } from '@/shared/lib/utils';
import { Progress } from '@/shared/ui/progress';
import { Situacao } from '@/types/models/orcamento';
import { COR_SITUACAO, percentualUsado } from '../lib/situacao';

type BarraSituacaoProps = {
    gasto: number;
    limite: number;
    situacao: Situacao;
    /** Descrição da barra para leitores de tela. */
    label: string;
    className?: string;
};

/** Quanto do limite já virou Gasto, colorida pela Situação (cheia a partir de 100%). */
export function BarraSituacao({
    gasto,
    limite,
    situacao,
    label,
    className,
}: BarraSituacaoProps) {
    return (
        <Progress
            value={Math.min(percentualUsado(gasto, limite), 100)}
            className={cn('h-2 bg-muted', className)}
            indicatorClassName={cn('rounded-full', COR_SITUACAO[situacao])}
            aria-label={label}
        />
    );
}
