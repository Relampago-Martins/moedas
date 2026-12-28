'use client';
import { useTelaPequena } from '@/shared/lib/use-tela';
import { cn } from '@/shared/lib/utils';
import { Command, CommandItem, CommandList } from '@/shared/ui/command';
import {
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
} from '@/shared/ui/drawer';
import {
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/shared/ui/dropdown-menu';
import { Popover, PopoverContent } from '@/shared/ui/popover';
import { PopoverTrigger } from '@radix-ui/react-popover';
import { useState } from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';

export type ConfigEventName =
    | 'onEditarApelido'
    | 'onCorrigirSaldo'
    | 'onTornarPrincipal'
    | 'onDesativar'
    | 'onExcluir';

type OpcaoConta = {
    evento: ConfigEventName;
    label: string;
    /** Classe do ícone Phosphor, ex: `ph-pencil`. */
    icone: string;
    tom?: 'apagada' | 'destrutiva';
    /** Começa um grupo novo, com uma linha separando do anterior. */
    separar?: boolean;
};

function opcoesDaConta(principal?: boolean): OpcaoConta[] {
    return [
        {
            evento: 'onEditarApelido',
            label: 'Alterar apelido',
            icone: 'ph-pencil',
        },
        {
            evento: 'onCorrigirSaldo',
            label: 'Corrigir saldo',
            icone: 'ph-currency-dollar',
        },
        ...(principal
            ? []
            : [
                  {
                      evento: 'onTornarPrincipal',
                      label: 'Tornar principal',
                      icone: 'ph-star',
                  } as OpcaoConta,
              ]),
        {
            evento: 'onDesativar',
            label: 'Desativar conta',
            icone: 'ph-lock-key',
            tom: 'apagada',
            separar: true,
        },
        {
            evento: 'onExcluir',
            label: 'Excluir conta',
            icone: 'ph-trash',
            tom: 'destrutiva',
        },
    ];
}

const CLASSE_TOM = {
    apagada: 'text-muted-foreground',
    destrutiva: 'text-destructive-foreground',
};

type Props = {
    children?: React.ReactNode;
    className?: string;
    /** A conta já é a principal: a opção de torná-la principal some. */
    principal?: boolean;
    onEvent: (eventName: ConfigEventName) => void;
};
export function ConfigContaBancaria({
    children,
    className,
    principal,
    onEvent,
}: Props) {
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [drawerAberta, setDrawerAberta] = useState(false);
    const isMobile = useTelaPequena();

    const handleClick = (eventName: ConfigEventName) => {
        setPopoverOpen(false);
        setTimeout(() => {
            onEvent(eventName);
        }, 100);
    };

    // No celular a engrenagem abre uma drawer por cima da drawer da conta,
    // igual ao "⋯" do detalhe da movimentação.
    if (isMobile) {
        return (
            <>
                <button
                    type="button"
                    aria-label="Opções da conta"
                    className={className}
                    onClick={() => setDrawerAberta(true)}
                >
                    {children}
                </button>
                <DrawerPrimitive.NestedRoot
                    open={drawerAberta}
                    onOpenChange={setDrawerAberta}
                >
                    <DrawerContent className="bg-popover">
                        <DrawerHeader className="px-0 pt-1 text-left">
                            <DrawerTitle>Opções</DrawerTitle>
                            <DrawerDescription className="sr-only">
                                Ações para esta conta bancária
                            </DrawerDescription>
                        </DrawerHeader>
                        <ul className="flex flex-col pb-4">
                            {opcoesDaConta(principal).map((opcao) => (
                                <li
                                    key={opcao.evento}
                                    className={cn(
                                        opcao.separar && 'mt-1 border-t pt-1',
                                    )}
                                >
                                    <button
                                        type="button"
                                        className={cn(
                                            'flex w-full items-center gap-3 rounded-md px-2 py-3 text-left text-base active:bg-accent',
                                            opcao.tom && CLASSE_TOM[opcao.tom],
                                        )}
                                        onClick={() => {
                                            setDrawerAberta(false);
                                            // Espera a drawer fechar antes de trocar o passo.
                                            setTimeout(
                                                () => onEvent(opcao.evento),
                                                200,
                                            );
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

    return (
        <Popover modal open={popoverOpen} onOpenChange={setPopoverOpen}>
            <PopoverTrigger className={className}>{children}</PopoverTrigger>
            <PopoverContent align="start" side="bottom" className="w-56 p-1">
                <Command>
                    <CommandList>
                        <DropdownMenuLabel>Opções</DropdownMenuLabel>

                        <CommandItem
                            className="gap-2"
                            onSelect={handleClick.bind(null, 'onEditarApelido')}
                        >
                            <i className="ph ph-pencil flex text-base" />
                            Alterar apelido
                        </CommandItem>

                        <CommandItem
                            className="gap-2"
                            onSelect={handleClick.bind(null, 'onCorrigirSaldo')}
                        >
                            <i className="ph ph-currency-dollar flex text-base" />
                            Corrigir saldo
                        </CommandItem>

                        {!principal && (
                            <CommandItem
                                className="gap-2"
                                onSelect={handleClick.bind(
                                    null,
                                    'onTornarPrincipal',
                                )}
                            >
                                <i className="ph ph-star flex text-base" />
                                Tornar principal
                            </CommandItem>
                        )}
                        <DropdownMenuSeparator />

                        <CommandItem
                            className="gap-2 text-muted-foreground"
                            onSelect={handleClick.bind(null, 'onDesativar')}
                        >
                            <i className="ph ph-lock-key flex text-base" />
                            Desativar conta
                        </CommandItem>

                        <CommandItem
                            className="gap-2 text-destructive-foreground"
                            onSelect={handleClick.bind(null, 'onExcluir')}
                        >
                            <i className="ph ph-trash flex text-base" />
                            Excluir conta
                        </CommandItem>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
