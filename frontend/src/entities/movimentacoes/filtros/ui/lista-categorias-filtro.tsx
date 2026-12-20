'use client';
import { cn } from '@/shared/lib/utils';
import { Skeleton } from '@/shared/ui/skeleton';
import { Categoria } from '@/types/models/categoria';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';

const SECOES: { tipo: Categoria['tipo']; titulo: string }[] = [
    { tipo: 'D', titulo: 'Despesas' },
    { tipo: 'R', titulo: 'Receitas' },
];

/** Categorias em seções, cada uma liga e desliga na hora. */
export function ListaCategoriasFiltro() {
    const { filtros, categorias, alternarCategoria } =
        useFiltrosMovimentacoes();
    const secoes = SECOES.filter(
        ({ tipo }) => !filtros.tipo || filtros.tipo === tipo,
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
        <div className="flex flex-col gap-4">
            {secoes.map(({ tipo, titulo }) => (
                <section key={tipo} className="flex flex-col gap-1">
                    <h3 className="px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        {titulo}
                    </h3>
                    {categorias
                        .filter((categoria) => categoria.tipo === tipo)
                        .map((categoria) => {
                            const marcada = filtros.categorias.includes(
                                categoria.sigla,
                            );
                            return (
                                <button
                                    key={categoria.sigla}
                                    type="button"
                                    role="checkbox"
                                    aria-checked={marcada}
                                    onClick={() =>
                                        alternarCategoria(categoria.sigla)
                                    }
                                    className={cn(
                                        'flex min-h-11 items-center gap-3 rounded-md px-2 text-left transition-colors hover:bg-accent',
                                        marcada && 'bg-accent',
                                    )}
                                >
                                    <span
                                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                                        style={{
                                            backgroundColor:
                                                categoria.cor
                                                    .fundo_com_opacidade,
                                            color: categoria.cor.principal,
                                        }}
                                    >
                                        <i
                                            className={`ph flex ${categoria.icone} text-lg`}
                                        />
                                    </span>
                                    <span className="flex-1 text-sm">
                                        {categoria.nome}
                                    </span>
                                    <span
                                        className={cn(
                                            'flex h-5 w-5 items-center justify-center rounded border',
                                            marcada &&
                                                'border-primary bg-primary text-primary-foreground',
                                        )}
                                    >
                                        {marcada && (
                                            <i className="ph-bold ph-check text-xs" />
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                </section>
            ))}
        </div>
    );
}
