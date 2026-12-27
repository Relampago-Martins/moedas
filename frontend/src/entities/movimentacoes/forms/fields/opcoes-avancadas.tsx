'use client';
import { cn } from '@/shared/lib/utils';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/shared/ui/collapsible';
import { ReactNode, useState } from 'react';

type OpcoesAvancadasProps = {
    children: ReactNode;
    /** O que está preenchido aqui dentro, mostrado com a seção fechada. */
    resumo?: string[];
    className?: string;
};

/**
 * Campos opcionais do cadastro, escondidos por padrão para o formulário
 * (e a drawer no celular) não crescer.
 */
export function OpcoesAvancadas({
    children,
    resumo = [],
    className,
}: OpcoesAvancadasProps) {
    const [open, setOpen] = useState(false);

    return (
        <Collapsible
            open={open}
            onOpenChange={setOpen}
            className={cn('flex flex-col gap-4', className)}
        >
            <CollapsibleTrigger
                type="button"
                className="-mx-1 flex items-center gap-2 rounded-md px-1 py-1 text-left text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
                <i
                    className={cn(
                        'ph-bold ph-caret-right transition-transform',
                        open && 'rotate-90',
                    )}
                />
                <span className="font-medium">Opções avançadas</span>
                {!open && resumo.length > 0 && (
                    <span className="truncate text-xs">
                        · {resumo.join(' · ')}
                    </span>
                )}
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col gap-5">
                {children}
            </CollapsibleContent>
        </Collapsible>
    );
}
