'use client';
import { cn } from '@/shared/lib/utils';

type BotaoOpcoesAvancadasProps = {
    onClick: () => void;
    /** O que está preenchido nas opções, mostrado abaixo do título. */
    resumo?: string[];
    className?: string;
};

/**
 * Abre o passo de Opções avançadas, com os campos opcionais do cadastro,
 * para o formulário (e a drawer no celular) não crescer.
 */
export function BotaoOpcoesAvancadas({
    onClick,
    resumo = [],
    className,
}: BotaoOpcoesAvancadasProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                'flex w-full items-center gap-3 rounded-md border border-dashed border-input px-3 py-2 text-left hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden',
                className,
            )}
        >
            <i className="ph ph-sliders-horizontal text-xl text-muted-foreground" />
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-medium">Opções avançadas</span>
                <span className="truncate text-xs text-muted-foreground">
                    {resumo.length > 0 ? resumo.join(' · ') : 'Opcional'}
                </span>
            </div>
            <i className="ph ph-caret-right text-muted-foreground" />
        </button>
    );
}
