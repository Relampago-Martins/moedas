'use client';
import { cn } from '@/shared/lib/utils';
import { Checkbox } from '@/shared/ui/checkbox';
import { Skeleton } from '@/shared/ui/skeleton';
import { Categoria } from '@/types/models/categoria';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';
import { IndicadorTipo } from './indicador-tipo';

/** Todas as categorias numa lista só: primeiro as de despesa, depois as de receita. */
const COR_TIPO: Record<Categoria['tipo'], string> = {
    D: 'bg-destructive text-destructive-foreground',
    R: 'bg-success text-success-foreground',
};

const ORDEM_TIPO: Record<Categoria['tipo'], number> = { D: 0, R: 1 };

export function ListaCategoriasFiltro() {
    const { filtros, categorias, alternarCategoria } =
        useFiltrosMovimentacoes();
    // A visão (Tipo) continua mandando: em "Despesas" não aparecem as de receita.
    const visiveis = categorias
        .filter((c) => !filtros.tipo || c.tipo === filtros.tipo)
        .sort(
            (a, b) =>
                ORDEM_TIPO[a.tipo] - ORDEM_TIPO[b.tipo] ||
                a.nome.localeCompare(b.nome, 'pt-BR'),
        );

    if (categorias.length === 0) {
        return (
            <div className="flex flex-col gap-2 p-2">
                {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} className="h-10 w-full" />
                ))}
            </div>
        );
    }

    return (
        <section className="flex flex-col gap-1">
            <h3 className="px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Categorias
            </h3>
            {visiveis.map((categoria) => (
                <ItemCategoria
                    key={`${categoria.tipo}-${categoria.sigla}`}
                    categoria={categoria}
                    marcada={filtros.categorias.includes(categoria.sigla)}
                    onAlternar={() => alternarCategoria(categoria.sigla)}
                />
            ))}
        </section>
    );
}

function ItemCategoria({
    categoria,
    marcada,
    onAlternar,
}: {
    categoria: Categoria;
    marcada: boolean;
    onAlternar: () => void;
}) {
    return (
        <label
            className={cn(
                'flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-2 transition-colors hover:bg-accent',
                marcada && 'bg-accent',
            )}
        >
            <IndicadorTipo tipo={categoria.tipo} />
            {/* Cor do tipo, não da categoria: Saúde é gasto, então fica vermelha. */}
            <span
                className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                    COR_TIPO[categoria.tipo],
                )}
            >
                <i className={`ph flex ${categoria.icone} text-lg`} />
            </span>
            <span className="ml-1 flex-1 text-sm">{categoria.nome}</span>
            <Checkbox
                checked={marcada}
                onCheckedChange={onAlternar}
                className="size-5"
            />
        </label>
    );
}
