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
import { SeletorVisao } from './seletor-visao';

/** Tipo e categorias num só lugar: popover no desktop, drawer no celular. */
export function FiltroMovimentacoes() {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const [aberto, setAberto] = useState(false);
    const { filtros, limparPainel } = useFiltrosMovimentacoes();
    const total = filtros.categorias.length + (filtros.tipo ? 1 : 0);

    if (isMobile) {
        return (
            <Drawer open={aberto} onOpenChange={setAberto}>
                <DrawerTrigger asChild>
                    <BotaoFiltrar total={total} />
                </DrawerTrigger>
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="flex items-center justify-between">
                        <DrawerTitle>Filtrar</DrawerTitle>
                        {total > 0 && (
                            <Button
                                variant="link"
                                size="auto"
                                onClick={limparPainel}
                            >
                                Limpar
                            </Button>
                        )}
                    </DrawerHeader>
                    <div className="max-h-[60vh] overflow-y-auto px-4">
                        <ConteudoFiltro />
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
                    <span className="text-sm font-medium">Filtrar</span>
                    {total > 0 && (
                        <Button
                            variant="link"
                            size="auto"
                            className="text-sm"
                            onClick={limparPainel}
                        >
                            Limpar
                        </Button>
                    )}
                </div>
                <div className="max-h-[28rem] overflow-y-auto">
                    <ConteudoFiltro />
                </div>
            </PopoverContent>
        </Popover>
    );
}

/** Primeiro o tipo, que decide quais categorias aparecem embaixo. */
function ConteudoFiltro() {
    return (
        <div className="flex flex-col gap-5">
            <section className="flex flex-col gap-2">
                <h3 className="px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Tipo
                </h3>
                <SeletorVisao />
            </section>
            <ListaCategoriasFiltro />
        </div>
    );
}

const BotaoFiltrar = forwardRef<
    HTMLButtonElement,
    React.ComponentProps<'button'> & { total: number }
>(({ total, className, ...props }, ref) => (
    <Button
        ref={ref}
        variant="outline"
        className={cn('relative h-10 gap-2 bg-card px-3 sm:px-4', className)}
        {...props}
    >
        <i className="ph ph-funnel text-lg" />
        <span className="sr-only sm:not-sr-only">Filtrar</span>
        {total > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs text-primary-foreground ring-2 ring-background">
                {total}
            </span>
        )}
    </Button>
));
BotaoFiltrar.displayName = 'BotaoFiltrar';
