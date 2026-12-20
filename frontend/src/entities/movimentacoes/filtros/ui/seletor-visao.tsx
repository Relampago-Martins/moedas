'use client';
import { cn } from '@/shared/lib/utils';
import { TipoFiltro } from '../lib/filtros';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';

const VISOES: { tipo: TipoFiltro | null; label: string }[] = [
    { tipo: null, label: 'Tudo' },
    { tipo: 'D', label: 'Despesas' },
    { tipo: 'R', label: 'Receitas' },
];

/** Tudo · Despesas · Receitas. Os cards de total são atalhos para isso. */
export function SeletorVisao() {
    const { filtros, alternarTipo } = useFiltrosMovimentacoes();

    return (
        <div
            role="radiogroup"
            aria-label="Ver"
            className="flex h-10 flex-1 items-center rounded-md border bg-card p-1 sm:flex-none"
        >
            {VISOES.map(({ tipo, label }) => {
                const ativo = filtros.tipo === tipo;
                return (
                    <button
                        key={label}
                        type="button"
                        role="radio"
                        aria-checked={ativo}
                        onClick={() => !ativo && alternarTipo(tipo)}
                        className={cn(
                            'h-full flex-1 rounded-sm px-3 text-sm text-muted-foreground transition-colors sm:flex-none',
                            ativo
                                ? 'bg-primary font-medium text-primary-foreground'
                                : 'hover:bg-accent hover:text-accent-foreground',
                        )}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
