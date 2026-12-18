'use client';
import { Card } from '@/shared/ui/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { formatMes, shiftMes } from '../lib/utils';

type HeaderOrcamentoProps = {
    /** Mês selecionado, no formato `AAAA-MM`. */
    mes: string;
    /** Ação ao lado do mês (ex: editar o Orçamento). */
    action?: React.ReactNode;
    children: React.ReactNode;
};

/** Cabeçalho da tela de orçamento: navegação de mês (◀ dezembro/2026 ▶) e o conteúdo do mês. */
export function HeaderOrcamento({
    mes,
    action,
    children,
}: HeaderOrcamentoProps) {
    const pathname = usePathname();
    const hrefMes = (increment: number) =>
        `${pathname}?mes=${shiftMes(mes, increment)}`;

    return (
        <Card className="gap-0 py-0">
            <div className="flex flex-row items-center gap-1 border-b px-2 py-1">
                <Link
                    href={hrefMes(-1)}
                    // abrir um mês cria o Orçamento dele: só ao clicar
                    prefetch={false}
                    aria-label="Mês anterior"
                    className="rounded-md p-2 hover:bg-accent"
                >
                    <ChevronLeft className="h-5 w-5 text-muted-foreground" />
                </Link>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        className="w-full px-2 text-center"
                        key={mes}
                        transition={{
                            type: 'spring',
                            duration: 0.2,
                            bounce: 0,
                        }}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        {formatMes(mes)}
                    </motion.div>
                </AnimatePresence>
                <Link
                    href={hrefMes(1)}
                    prefetch={false}
                    aria-label="Próximo mês"
                    className="rounded-md p-2 hover:bg-accent"
                >
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </Link>
                {action}
            </div>
            {children}
        </Card>
    );
}
