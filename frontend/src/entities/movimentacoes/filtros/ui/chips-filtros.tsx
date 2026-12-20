'use client';
import { useBuscaStore } from '../lib/busca-store';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';
import { IndicadorTipo } from './indicador-tipo';
import { Categoria } from '@/types/models/categoria';

/** Filtros ativos como chips removíveis, acima da lista. */
export function ChipsFiltros() {
    const {
        filtros,
        categorias,
        filtrado,
        setBusca,
        alternarTipo,
        alternarCategoria,
        limpar,
    } = useFiltrosMovimentacoes();
    const setValorBusca = useBuscaStore((state) => state.setValor);
    if (!filtrado) return null;

    const porSigla = new Map(categorias.map((c) => [c.sigla, c]));
    const chips = [
        filtros.tipo && {
            chave: 'tipo',
            label: filtros.tipo === 'D' ? 'Só despesas' : 'Só receitas',
            remover: () => alternarTipo(filtros.tipo),
        },
        filtros.busca && {
            chave: 'busca',
            label: `“${filtros.busca}”`,
            remover: () => {
                setValorBusca('');
                setBusca('');
            },
        },
        ...filtros.categorias.map((sigla) => ({
            chave: sigla,
            label: porSigla.get(sigla)?.nome ?? sigla,
            tipo: porSigla.get(sigla)?.tipo,
            remover: () => alternarCategoria(sigla),
        })),
    ].filter(Boolean) as {
        chave: string;
        label: string;
        tipo?: Categoria['tipo'];
        remover: () => void;
    }[];

    return (
        <div className="flex flex-wrap items-center gap-2">
            {chips.map(({ chave, label, tipo, remover }) => (
                <button
                    key={chave}
                    type="button"
                    onClick={remover}
                    aria-label={`Remover filtro ${label}`}
                    className="flex h-8 items-center gap-1.5 rounded-full border bg-card pr-2 pl-3 text-sm transition-colors hover:bg-accent"
                >
                    {tipo && <IndicadorTipo tipo={tipo} variante="simples" />}
                    {label}
                    <i className="ph ph-x text-muted-foreground" />
                </button>
            ))}
            <button
                type="button"
                onClick={limpar}
                className="h-8 px-2 text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
                Limpar filtros
            </button>
        </div>
    );
}
