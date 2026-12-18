import { numberToCurrency } from '@/shared/lib/utils';
import { LimiteCategoria } from '@/types/models/orcamento';
import { LABEL_SITUACAO, restam } from '../lib/situacao';
import { BarraSituacao } from './barra-situacao';

type CardLimiteCategoriaProps = {
    limite: LimiteCategoria;
};

/** Gasto da categoria no mês contra o seu Limite por categoria, com a Situação. */
export function CardLimiteCategoria({ limite }: CardLimiteCategoriaProps) {
    const { categoria, gasto, situacao } = limite;
    const restante = restam(limite.restam);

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
                    {restante.label} {numberToCurrency(restante.valor)}
                </span>
            </div>
            <BarraSituacao
                gasto={gasto}
                limite={limite.limite}
                situacao={situacao}
                label={`Quanto do limite de ${categoria.nome} já foi gasto`}
            />
        </div>
    );
}
