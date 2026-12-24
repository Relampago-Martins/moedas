'use client';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';

type BotaoAtalhoProps = {
    label: string;
    /** Classe do ícone Phosphor, como `ph-calendar-dot`. */
    icone: string;
    ativo: boolean;
    onClick: () => void;
};

/** Atalho com ícone que fica embaixo dos calendários (mês e período). */
export function BotaoAtalho({
    label,
    icone,
    ativo,
    onClick,
}: BotaoAtalhoProps) {
    return (
        <Button
            type="button"
            variant={ativo ? 'default' : 'outline'}
            aria-pressed={ativo}
            className="justify-start gap-2 px-3 text-sm whitespace-nowrap"
            onClick={onClick}
        >
            <i aria-hidden className={cn('ph text-base', icone)} />
            {label}
        </Button>
    );
}
