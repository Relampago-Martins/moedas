'use client';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import {
    Drawer,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/shared/ui/drawer';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { forwardRef, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import { useFiltrosMovimentacoes } from '../lib/use-filtros-movimentacoes';
import { ListaCategoriasFiltro } from './lista-categorias-filtro';

/** Multi-select de categorias: popover no desktop, drawer no celular. */
export function FiltroCategorias() {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const [aberto, setAberto] = useState(false);
    const { filtros, limparCategorias } = useFiltrosMovimentacoes();
    const total = filtros.categorias.length;

    if (isMobile) {
        return (
            <Drawer open={aberto} onOpenChange={setAberto}>
                <DrawerTrigger asChild>
                    <BotaoFiltrar total={total} />
                </DrawerTrigger>
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="flex items-center justify-between">
                        <DrawerTitle>Filtrar por categoria</DrawerTitle>
                        {total > 0 && (
                            <Button
                                variant="link"
                                size="auto"
                                onClick={limparCategorias}
                            >
                                Limpar
                            </Button>
                        )}
                    </DrawerHeader>
                    <div className="max-h-[55vh] overflow-y-auto px-4">
                        <ListaCategoriasFiltro />
                    </div>
                    <DrawerFooter>
                        <Button onClick={() => setAberto(false)}>Pronto</Button>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        );
    }

    return (
        <Popover open={aberto} onOpenChange={setAberto}>
            <PopoverTrigger asChild>
                <BotaoFiltrar total={total} />
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-2">
                <div className="flex items-center justify-between px-2 pb-2">
                    <span className="text-sm font-medium">
                        Filtrar por categoria
                    </span>
                    {total > 0 && (
                        <Button
                            variant="link"
                            size="auto"
                            className="text-sm"
                            onClick={limparCategorias}
                        >
                            Limpar
                        </Button>
                    )}
                </div>
                <div className="max-h-96 overflow-y-auto">
                    <ListaCategoriasFiltro />
                </div>
            </PopoverContent>
        </Popover>
    );
}

const BotaoFiltrar = forwardRef<
    HTMLButtonElement,
    React.ComponentProps<'button'> & { total: number }
>(({ total, className, ...props }, ref) => (
    <Button
        ref={ref}
        variant="outline"
        className={cn('h-10 gap-2 bg-card px-3 sm:px-4', className)}
        {...props}
    >
        <i className="ph ph-funnel text-lg" />
        <span className="sr-only sm:not-sr-only">Filtrar</span>
        {total > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs text-primary-foreground">
                {total}
            </span>
        )}
    </Button>
));
BotaoFiltrar.displayName = 'BotaoFiltrar';
