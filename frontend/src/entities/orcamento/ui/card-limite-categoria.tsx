import { numberToCurrency } from '@/shared/lib/utils';
import { LimiteCategoria } from '@/types/models/orcamento';
import { percentualUsado, restam } from '../lib/situacao';
import { BarraSituacao } from './barra-situacao';
import { IconeCategoria } from './icone-categoria';
import { SeloSituacao } from './selo-situacao';

type CardLimiteCategoriaProps = {
    limite: LimiteCategoria;
};

/** Gasto da categoria no mês contra o seu Limite por categoria, com a Situação. */
export function CardLimiteCategoria({ limite }: CardLimiteCategoriaProps) {
    const { categoria, gasto, situacao } = limite;
    const restante = restam(limite.restam);

    return (
        <div className="flex h-full flex-col gap-4 rounded-xl border bg-card px-4 py-4 transition-colors group-hover:border-primary/40">
            <div className="flex items-center gap-3">
                <IconeCategoria categoria={categoria} />
                <span className="flex-1 truncate font-medium">
                    {categoria.nome}
                </span>
                <SeloSituacao situacao={situacao} />
            </div>
            <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-2">
                    <span className="text-lg font-semibold tabular-nums">
                        {numberToCurrency(gasto)}
                    </span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                        de {numberToCurrency(limite.limite)}
                    </span>
                </div>
                <BarraSituacao
                    gasto={gasto}
                    limite={limite.limite}
                    situacao={situacao}
                    label={`Quanto do limite de ${categoria.nome} já foi gasto`}
                />
                <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                    <span>
                        {restante.label} {numberToCurrency(restante.valor)}
                    </span>
                    <span>{percentualUsado(gasto, limite.limite)}%</span>
                </div>
            </div>
        </div>
    );
}
