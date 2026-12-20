'use client';
import { cn } from '@/shared/lib/utils';
import { Checkbox } from '@/shared/ui/checkbox';
import { TradeDownIcon } from '@/shared/ui/huge-icons/gasto';
import { TradeUpIcon } from '@/shared/ui/huge-icons/receita';
import { Skeleton } from '@/shared/ui/skeleton';
import { Categoria } from '@/types/models/categoria';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';

const INDICADOR_TIPO = {
    D: {
        Icone: TradeDownIcon,
        label: 'Despesa',
        className: 'bg-destructive text-destructive-foreground',
    },
    R: {
        Icone: TradeUpIcon,
        label: 'Receita',
        className: 'bg-success text-success-foreground',
    },
} as const;

/** Todas as categorias numa lista só, com o tipo indicado ao lado do ícone. */
export function ListaCategoriasFiltro() {
    const { filtros, categorias, alternarCategoria } =
        useFiltrosMovimentacoes();
    // A visão (Tipo) continua mandando: em "Despesas" não aparecem as de receita.
    const visiveis = categorias
        .filter((c) => !filtros.tipo || c.tipo === filtros.tipo)
        .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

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
    const tipo = INDICADOR_TIPO[categoria.tipo];
    return (
        <label
            className={cn(
                'flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-2 transition-colors hover:bg-accent',
                marcada && 'bg-accent',
            )}
        >
            <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                style={{
                    backgroundColor: categoria.cor.fundo_com_opacidade,
                    color: categoria.cor.principal,
                }}
            >
                <i className={`ph flex ${categoria.icone} text-lg`} />
            </span>
            <span
                title={tipo.label}
                aria-label={tipo.label}
                className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                    tipo.className,
                )}
            >
                <tipo.Icone className="h-3.5 w-3.5" />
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
