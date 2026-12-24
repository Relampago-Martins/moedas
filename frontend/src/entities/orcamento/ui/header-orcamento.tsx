'use client';
import { BotaoCalendarioMeses } from '@/shared/ui/seletor-mes/botao-calendario-meses';
import { Card } from '@/shared/ui/card';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { mesAtual, nomeDoMes, shiftMes } from '../lib/utils';

type HeaderOrcamentoProps = {
    /** Mês selecionado, no formato `AAAA-MM`. */
    mes: string;
    /** Ações à direita do mês (ex: pendências e editar). */
    action?: React.ReactNode;
    children: React.ReactNode;
};

/** Cabeçalho da tela de orçamento: navegação de mês e o resumo do mês. */
export function HeaderOrcamento({
    mes,
    action,
    children,
}: HeaderOrcamentoProps) {
    const pathname = usePathname();
    const router = useRouter();
    const hrefMes = (increment: number) =>
        `${pathname}?mes=${shiftMes(mes, increment)}`;
    const nome = nomeDoMes(mes);

    return (
        <Card className="gap-0 overflow-hidden py-0">
            <div className="flex items-center gap-1 border-b px-2 py-1.5">
                <Link
                    href={hrefMes(-1)}
                    // abrir um mês cria o Orçamento dele: só ao clicar
                    prefetch={false}
                    aria-label="Mês anterior"
                    className="flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                    <i className="ph ph-caret-left text-xl" />
                </Link>
                <BotaoCalendarioMeses
                    mes={mes}
                    mesAtual={mesAtual()}
                    onEscolher={(novo) =>
                        router.push(`${pathname}?mes=${novo}`)
                    }
                >
                    <button
                        type="button"
                        className="flex h-10 min-w-0 flex-1 items-center justify-center rounded-md hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                    >
                        <span className="sr-only">Escolher mês: </span>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                className="flex flex-1 flex-col items-center leading-tight"
                                key={mes}
                                transition={{
                                    type: 'spring',
                                    duration: 0.2,
                                    bounce: 0,
                                }}
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                            >
                                <span className="text-xs text-muted-foreground">
                                    {mes.slice(0, 4)}
                                </span>
                                <span className="text-lg font-medium capitalize">
                                    {nome}
                                </span>
                            </motion.div>
                        </AnimatePresence>
                    </button>
                </BotaoCalendarioMeses>
                <Link
                    href={hrefMes(1)}
                    prefetch={false}
                    aria-label="Próximo mês"
                    className="flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                    <i className="ph ph-caret-right text-xl" />
                </Link>
                {action && (
                    <div className="ml-1 flex items-center gap-1 border-l pl-2">
                        {action}
                    </div>
                )}
            </div>
            {children}
        </Card>
    );
}
