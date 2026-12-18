import { numberToCurrency } from '@/shared/lib/utils';
import { GastoSemLimite } from '@/types/models/orcamento';

type SecaoSemLimiteProps = {
    items: GastoSemLimite[];
    /** Ação de cada item (ex: o botão "Definir limite"). */
    renderAction: (item: GastoSemLimite) => React.ReactNode;
};

/**
 * Categorias com Gasto no mês e sem Limite por categoria: para onde vai o
 * dinheiro fora do orçado. Some quando não há nenhuma.
 */
export function SecaoSemLimite({ items, renderAction }: SecaoSemLimiteProps) {
    if (items.length === 0) return null;

    return (
        <section className="flex flex-col gap-2 rounded-lg border bg-card px-4 py-3">
            <h2 className="text-sm font-medium">Sem limite</h2>
            <ul className="flex flex-col divide-y">
                {items.map((item) => {
                    const { categoria } = item;
                    return (
                        <li
                            key={categoria.sigla}
                            className="flex items-center gap-3 py-2"
                        >
                            <i
                                className={`ph ${categoria.icone} text-xl`}
                                style={{ color: categoria.cor.principal }}
                            />
                            <span className="flex-1 text-sm">
                                {categoria.nome}
                            </span>
                            <span className="text-sm">
                                {numberToCurrency(item.gasto)}
                            </span>
                            {renderAction(item)}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
