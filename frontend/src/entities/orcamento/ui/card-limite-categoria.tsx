import { numberToCurrency } from '@/shared/lib/utils';
import { Progress } from '@/shared/ui/progress';
import { LimiteCategoria, Situacao } from '@/types/models/orcamento';
import { COR_SITUACAO, labelRestam } from '../lib/situacao';

const LABEL_SITUACAO: Record<Situacao, string> = {
    dentro: 'Dentro',
    atencao: 'Atenção',
    passou: 'Passou',
};

type CardLimiteCategoriaProps = {
    limite: LimiteCategoria;
};

/** Gasto da categoria no mês contra o seu Limite por categoria, com a Situação. */
export function CardLimiteCategoria({ limite }: CardLimiteCategoriaProps) {
    const { categoria, gasto, restam, situacao } = limite;
    const percentualUsado = Math.min((gasto / limite.limite) * 100, 100);

    return (
        <div className="flex flex-col gap-3 rounded-lg border bg-card px-4 py-3">
            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div
                        className="flex size-8 items-center justify-center rounded-full"
                        style={{
                            backgroundColor: categoria.cor.fundo_com_opacidade,
                            color: categoria.cor.principal,
                        }}
                    >
                        <i className={`ph ${categoria.icone} text-lg`} />
                    </div>
                    <span className="font-medium">{categoria.nome}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                    {LABEL_SITUACAO[situacao]}
                </span>
            </div>
            <div className="flex items-baseline justify-between gap-2 text-sm">
                <span>
                    {numberToCurrency(gasto)}{' '}
                    <span className="text-muted-foreground">
                        de {numberToCurrency(limite.limite)}
                    </span>
                </span>
                <span className="text-muted-foreground">
                    {labelRestam(restam)} {numberToCurrency(Math.abs(restam))}
                </span>
            </div>
            <Progress
                value={percentualUsado}
                className="h-2 bg-muted"
                indicatorClassName={COR_SITUACAO[situacao]}
                aria-label={`Quanto do limite de ${categoria.nome} já foi gasto`}
            />
        </div>
    );
}
