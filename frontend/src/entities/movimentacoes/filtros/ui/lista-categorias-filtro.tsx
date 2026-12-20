'use client';
import { cn } from '@/shared/lib/utils';
import { Checkbox } from '@/shared/ui/checkbox';
import { Skeleton } from '@/shared/ui/skeleton';
import { Categoria } from '@/types/models/categoria';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';

const SECOES: { tipo: Categoria['tipo']; titulo: string }[] = [
    { tipo: 'D', titulo: 'Categorias de despesa' },
    { tipo: 'R', titulo: 'Categorias de receita' },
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
                                <label
                                    key={categoria.sigla}
                                    className={cn(
                                        'flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-2 transition-colors hover:bg-accent',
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
                                    <Checkbox
                                        checked={marcada}
                                        onCheckedChange={() =>
                                            alternarCategoria(categoria.sigla)
                                        }
                                        className="size-5"
                                    />
                                </label>
                            );
                        })}
                </section>
            ))}
        </div>
    );
}
