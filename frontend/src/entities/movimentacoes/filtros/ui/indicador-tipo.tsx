import { cn } from '@/shared/lib/utils';
import { TradeDownIcon } from '@/shared/ui/huge-icons/gasto';
import { TradeUpIcon } from '@/shared/ui/huge-icons/receita';
import { Categoria } from '@/types/models/categoria';

const TIPOS = {
    D: {
        Icone: TradeDownIcon,
        label: 'Despesa',
        cor: 'text-destructive-foreground',
        fundo: 'bg-destructive',
    },
    R: {
        Icone: TradeUpIcon,
        label: 'Receita',
        cor: 'text-success-foreground',
        fundo: 'bg-success',
    },
} as const;

type IndicadorTipoProps = {
    tipo: Categoria['tipo'];
    /** `redondo` põe o ícone numa bolinha colorida; `simples` é só o ícone. */
    variante?: 'redondo' | 'simples';
    className?: string;
};

/** Seta vermelha para despesa e verde para receita. */
export function IndicadorTipo({
    tipo,
    variante = 'redondo',
    className,
}: IndicadorTipoProps) {
    const { Icone, label, cor, fundo } = TIPOS[tipo];
    if (variante === 'simples') {
        return (
            <Icone
                aria-label={label}
                className={cn('h-4 w-4 shrink-0', cor, className)}
            />
        );
    }
    return (
        <span
            title={label}
            aria-label={label}
            className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                fundo,
                cor,
                className,
            )}
        >
            <Icone className="h-3.5 w-3.5" />
        </span>
    );
}
