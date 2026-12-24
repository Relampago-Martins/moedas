'use client';
import { formatMesAno } from '@/shared/lib/utils';
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/shared/ui/drawer';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import { Mes } from '@/shared/lib/mes';
import { CalendarioMeses } from './calendario-meses';

type BotaoCalendarioMesesProps = {
    mes: Mes;
    mesAtual: Mes;
    onEscolher: (mes: Mes) => void;
    /** O botão que abre o calendário. */
    children: React.ReactElement;
};

/** Abre o calendário de meses: popover no desktop, drawer no celular. */
export function BotaoCalendarioMeses({
    mes,
    mesAtual,
    onEscolher,
    children,
}: BotaoCalendarioMesesProps) {
    const telaPequena = useMediaQuery({ query: '(max-width: 1024px)' });
    // No servidor não há tela: decide só depois de montar, senão a hidratação falha.
    const [montado, setMontado] = useState(false);
    useEffect(() => setMontado(true), []);
    const isMobile = montado && telaPequena;
    const [aberto, setAberto] = useState(false);
    const [ano, numero] = mes.split('-').map(Number);

    const calendario = (
        <CalendarioMeses
            mes={mes}
            mesAtual={mesAtual}
            onEscolher={(novo) => {
                setAberto(false);
                if (novo !== mes) onEscolher(novo);
            }}
        />
    );

    if (isMobile) {
        return (
            <Drawer open={aberto} onOpenChange={setAberto}>
                <DrawerTrigger asChild>{children}</DrawerTrigger>
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="px-0">
                        <DrawerTitle>Escolher mês</DrawerTitle>
                        <DrawerDescription>
                            {formatMesAno(new Date(ano, numero - 1))}
                        </DrawerDescription>
                    </DrawerHeader>
                    <div className="pb-6">{calendario}</div>
                </DrawerContent>
            </Drawer>
        );
    }

    return (
        <Popover open={aberto} onOpenChange={setAberto}>
            <PopoverTrigger asChild>{children}</PopoverTrigger>
            <PopoverContent className="w-auto">{calendario}</PopoverContent>
        </Popover>
    );
}
