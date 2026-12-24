'use client';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import {
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
} from '@/shared/ui/drawer';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import { useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import { Drawer as DrawerPrimitive } from 'vaul';

export type OpcaoMovimentacao = {
    label: string;
    /** Classe do ícone Phosphor, ex: `ph-copy`. */
    icone: string;
    onSelect: () => void;
    destrutiva?: boolean;
};

type MenuOpcoesMovimentacaoProps = {
    opcoes: OpcaoMovimentacao[];
    className?: string;
};

/**
 * Botão "⋯" do detalhe da movimentação. No desktop abre um dropdown; no
 * celular, uma drawer por cima da drawer do detalhe.
 */
export function MenuOpcoesMovimentacao({
    opcoes,
    className,
}: MenuOpcoesMovimentacaoProps) {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const [aberto, setAberto] = useState(false);

    const trigger = (
        <Button
            variant="outline"
            size="icon"
            aria-label="Mais opções"
            className={cn('shrink-0', className)}
            onClick={isMobile ? () => setAberto(true) : undefined}
        >
            <i className="ph-bold ph-dots-three text-xl" />
        </Button>
    );

    if (!isMobile) {
        return (
            <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                    {opcoes.map((opcao) => (
                        <DropdownMenuItem
                            key={opcao.label}
                            onSelect={opcao.onSelect}
                            className={cn(
                                'cursor-pointer gap-2 py-2',
                                opcao.destrutiva &&
                                    'text-destructive-foreground focus:text-destructive-foreground',
                            )}
                        >
                            <i className={cn('ph text-lg', opcao.icone)} />
                            {opcao.label}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        );
    }

    return (
        <>
            {trigger}
            <DrawerPrimitive.NestedRoot open={aberto} onOpenChange={setAberto}>
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="px-0 pt-1 text-left">
                        <DrawerTitle>Opções</DrawerTitle>
                        <DrawerDescription className="sr-only">
                            Ações para esta movimentação
                        </DrawerDescription>
                    </DrawerHeader>
                    <ul className="flex flex-col pb-4">
                        {opcoes.map((opcao) => (
                            <li key={opcao.label}>
                                <button
                                    type="button"
                                    className={cn(
                                        'flex w-full items-center gap-3 rounded-md px-2 py-3 text-left text-base active:bg-accent',
                                        opcao.destrutiva &&
                                            'text-destructive-foreground',
                                    )}
                                    onClick={() => {
                                        setAberto(false);
                                        // Espera a drawer fechar antes de trocar o passo.
                                        setTimeout(opcao.onSelect, 200);
                                    }}
                                >
                                    <i
                                        className={cn(
                                            'ph text-2xl',
                                            opcao.icone,
                                        )}
                                    />
                                    {opcao.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </DrawerContent>
            </DrawerPrimitive.NestedRoot>
        </>
    );
}
