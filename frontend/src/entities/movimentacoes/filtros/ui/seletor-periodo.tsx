'use client';
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/shared/ui/drawer';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import { descreverPeriodo, Periodo } from '../lib/periodo';
import { usePeriodo } from '../lib/use-periodo';
import { CalendarioPeriodo } from './calendario-periodo';

const SETA =
    'flex h-full w-12 shrink-0 items-center justify-center text-xl hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset';

/** Setas para andar no tempo e, no centro, o calendário para escolher o período. */
export function SeletorPeriodo() {
    const { andar } = usePeriodo();

    return (
        <div className="flex h-14 w-full items-center overflow-hidden rounded-md border bg-card">
            <button
                type="button"
                aria-label="Período anterior"
                className={SETA}
                onClick={() => andar(-1)}
            >
                <i aria-hidden className="ph ph-caret-left" />
            </button>
            <BotaoCalendario />
            <button
                type="button"
                aria-label="Próximo período"
                className={SETA}
                onClick={() => andar(1)}
            >
                <i aria-hidden className="ph ph-caret-right" />
            </button>
        </div>
    );
}

/** Popover com dois meses no desktop, drawer com um mês no celular. */
function BotaoCalendario() {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const [aberto, setAberto] = useState(false);
    const { hoje, periodo, setPeriodo } = usePeriodo();
    const { titulo, ano } = descreverPeriodo(periodo);

    const gatilho = (
        <button
            type="button"
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-center px-2 leading-tight hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset"
        >
            <span className="sr-only">Escolher período: </span>
            {ano && <span className="text-sm opacity-80">{ano}</span>}
            <span
                className={
                    titulo.length > 20
                        ? 'text-sm font-medium text-balance sm:text-lg'
                        : 'text-lg font-medium'
                }
            >
                {titulo}
            </span>
        </button>
    );
    const calendario = (
        <CalendarioPeriodo
            hoje={hoje}
            periodo={periodo}
            meses={isMobile ? 1 : 2}
            onAplicar={(novo: Periodo) => {
                setPeriodo(novo);
                setAberto(false);
            }}
        />
    );

    if (isMobile) {
        return (
            <Drawer open={aberto} onOpenChange={setAberto}>
                <DrawerTrigger asChild>{gatilho}</DrawerTrigger>
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="px-0">
                        <DrawerTitle>Escolher período</DrawerTitle>
                    </DrawerHeader>
                    {calendario}
                </DrawerContent>
            </Drawer>
        );
    }

    return (
        <Popover open={aberto} onOpenChange={setAberto}>
            <PopoverTrigger asChild>{gatilho}</PopoverTrigger>
            <PopoverContent className="w-auto">{calendario}</PopoverContent>
        </Popover>
    );
}
