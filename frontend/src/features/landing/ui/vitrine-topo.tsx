'use client';
// Vitrine do topo: componentes variados do app, com uma pequena demonstração.
// Uma despesa de Lazer entra, o saldo desce, a barra do limite enche e o
// Pharus avisa que o limite está perto. Roda uma vez; quem pediu menos
// movimento vê direto o estado final.
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { percentualUsado } from '@/entities/orcamento/lib/situacao';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { cn } from '@/shared/lib/utils';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
    LAZER_ANTES,
    LAZER_DEPOIS,
    MOVIMENTACOES,
} from '../lib/dados-ficticios';
import {
    PecaAviso,
    PecaCaixinha,
    PecaCategorias,
    PecaConta,
    PecaSaldo,
    PecaTotais,
    SeloEmBreve,
} from './pecas';

const SALDO_ANTES = 4282.37;
const EASE = [0.22, 1, 0.36, 1] as const;
const SOMBRA = 'shadow-[0_18px_40px_-22px_rgba(0,22,117,0.45)]';

type Etapa = 0 | 1 | 2 | 3;

function useDemonstracao(): Etapa {
    const reduzir = useReducedMotion();
    const [etapa, setEtapa] = useState<Etapa>(0);
    useEffect(() => {
        if (reduzir) return;
        const tempos = [1300, 2100, 2700];
        const timers = tempos.map((ms, i) =>
            setTimeout(() => setEtapa((i + 1) as Etapa), ms),
        );
        return () => timers.forEach(clearTimeout);
    }, [reduzir]);
    return reduzir ? 3 : etapa;
}

function Peca({
    children,
    className,
    atraso = 0,
    giro = 0,
}: {
    children: React.ReactNode;
    className?: string;
    atraso?: number;
    giro?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: atraso, ease: EASE }}
            style={{ rotate: giro }}
            className={cn('rounded-xl', SOMBRA, className)}
        >
            {children}
        </motion.div>
    );
}

export function VitrineTopo() {
    const etapa = useDemonstracao();
    const lazer = etapa >= 2 ? LAZER_DEPOIS : LAZER_ANTES;
    const saldo =
        etapa >= 1
            ? SALDO_ANTES - Number(MOVIMENTACOES.cinema.valor)
            : SALDO_ANTES;

    return (
        <div
            aria-hidden
            inert
            className="pointer-events-none relative mx-auto w-full max-w-[22rem] select-none sm:max-w-md lg:max-w-none"
        >
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:[transform:perspective(1600px)_rotateY(-7deg)_rotateX(3deg)] lg:grid-cols-[1fr_1.1fr_1fr]">
                <Peca atraso={0.05} giro={-1.5}>
                    <PecaSaldo valor={saldo} />
                </Peca>
                <Peca atraso={0.12} giro={1.5}>
                    <PecaCategorias />
                </Peca>
                <Peca
                    atraso={0.2}
                    className="hidden lg:row-span-2 lg:block"
                    giro={2}
                >
                    <div className="flex h-full flex-col gap-3">
                        <PecaTotais />
                        <PecaConta />
                    </div>
                </Peca>

                <div className="relative col-span-2 h-16">
                    {etapa >= 1 && (
                        <motion.div
                            initial={{ opacity: 0, x: -28, scale: 0.96 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className={cn('rounded-md', SOMBRA)}
                        >
                            <ItemMovimentacao gasto={MOVIMENTACOES.cinema} />
                        </motion.div>
                    )}
                    {etapa === 0 && (
                        <div className="flex h-16 items-center justify-center gap-2 rounded-md border border-dashed border-primary/40 bg-card/60 text-sm text-muted-foreground">
                            <i className="ph ph-plus-circle text-lg text-primary" />
                            Nova despesa
                        </div>
                    )}
                </div>

                <Peca atraso={0.28} giro={-1} className="relative col-span-2">
                    <CardLimiteCategoria limite={lazer} />
                    {etapa >= 3 && (
                        <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className={cn(
                                'absolute -top-5 -right-2 rounded-xl sm:-right-6',
                                SOMBRA,
                            )}
                        >
                            <PecaAviso
                                percentual={percentualUsado(
                                    LAZER_DEPOIS.gasto,
                                    LAZER_DEPOIS.limite,
                                )}
                            />
                        </motion.div>
                    )}
                </Peca>

                <Peca
                    atraso={0.36}
                    giro={1.5}
                    className="col-span-2 hidden sm:block lg:col-span-1 lg:col-start-3 lg:row-start-3 lg:self-end"
                >
                    <div className="relative">
                        <PecaCaixinha />
                        <SeloEmBreve className="absolute -top-2.5 right-3 bg-card shadow-sm" />
                    </div>
                </Peca>
            </div>
        </div>
    );
}
