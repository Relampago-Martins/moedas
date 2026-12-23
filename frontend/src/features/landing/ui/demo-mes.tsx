'use client';
// Topo da landing: os componentes reais do app reagindo a um mês que
// acontece na frente do visitante. Uma movimentação entra, o orçamento cai,
// o limite de Lazer enche e o app avisa.
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { CarrosselRitmo } from '@/entities/orcamento/ui/carrossel-ritmo';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { ResumoOrcamento } from '@/entities/orcamento/ui/resumo-orcamento';
import { cn } from '@/shared/lib/utils';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { CATEGORIAS, limite, orcamento } from '../lib/dados-ficticios';
import {
    EstadoDemo,
    LIMITE_GASTOS,
    LIMITE_LAZER,
    TOTAL_PASSOS,
    estadoNoPasso,
} from '../lib/roteiro-demo';
import { useNumeroAnimado } from '../lib/use-numero-animado';

const INTERVALO_MS = 2800;
const PAUSA_NO_FIM_MS = 4200;
const DIAS_RESTANTES = 9;
const SUAVE = [0.22, 1, 0.36, 1] as const;

/** Avança o roteiro só enquanto a demonstração está na tela. */
function usePassoDoRoteiro(ativo: boolean) {
    const raiz = useRef<HTMLDivElement>(null);
    const [visivel, setVisivel] = useState(false);
    const [passo, setPasso] = useState(0);

    useEffect(() => {
        const el = raiz.current;
        if (!el) return;
        const observador = new IntersectionObserver(
            ([entrada]) => setVisivel(entrada.isIntersecting),
            { threshold: 0.2 },
        );
        observador.observe(el);
        return () => observador.disconnect();
    }, []);

    useEffect(() => {
        if (!ativo || !visivel) return;
        const noFim = passo >= TOTAL_PASSOS;
        const espera =
            passo === 0 ? 1200 : noFim ? PAUSA_NO_FIM_MS : INTERVALO_MS;
        const t = setTimeout(() => setPasso(noFim ? 0 : passo + 1), espera);
        return () => clearTimeout(t);
    }, [ativo, visivel, passo]);

    return { raiz, passo };
}

const TOM_AVISO: Record<NonNullable<EstadoDemo['aviso']>['tom'], string> = {
    atencao: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
    passou: 'bg-destructive text-destructive-foreground',
    bom: 'bg-success text-success-foreground',
};

function Aviso({ aviso }: { aviso: NonNullable<EstadoDemo['aviso']> }) {
    return (
        <div className="flex items-center gap-3 rounded-xl border bg-card px-3 py-2.5 shadow-lg">
            <span
                className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-full',
                    TOM_AVISO[aviso.tom],
                )}
            >
                <i className={`ph ${aviso.icone} text-lg`} />
            </span>
            <span className="text-sm leading-snug">{aviso.texto}</span>
        </div>
    );
}

function Peca({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'rounded-xl shadow-[0_1px_2px_rgba(15,23,42,0.06),0_18px_40px_-24px_rgba(0,22,117,0.45)]',
                className,
            )}
        >
            {children}
        </div>
    );
}

export function DemoMes() {
    const reduzirMovimento = useReducedMotion();
    const { raiz, passo } = usePassoDoRoteiro(!reduzirMovimento);
    // Sem animação, mostra o mês já com o primeiro aviso.
    const estado = estadoNoPasso(reduzirMovimento ? 1 : passo);

    const totalGasto = useNumeroAnimado(estado.totalGasto);
    const gastoLazer = useNumeroAnimado(estado.gastoLazer);
    const resumo = orcamento(totalGasto, LIMITE_GASTOS);
    const porDia = Math.max(
        Math.floor(((LIMITE_GASTOS - totalGasto) / DIAS_RESTANTES) * 100) / 100,
        0,
    );

    return (
        <div
            ref={raiz}
            aria-hidden
            inert
            className="relative mx-auto grid w-full max-w-[26rem] gap-3 select-none lg:max-w-[40rem] lg:grid-cols-[1.08fr_1fr] lg:items-start lg:gap-4"
        >
            {/* Aviso flutuando entre a lista e o resumo, como uma notificação. */}
            <div className="pointer-events-none absolute inset-x-5 top-[7.4rem] z-10 lg:top-[21rem] lg:right-0 lg:left-auto lg:w-[47%]">
                <AnimatePresence mode="wait">
                    {estado.aviso && (
                        <motion.div
                            key={estado.aviso.texto}
                            initial={{
                                opacity: 0,
                                y: -12,
                                scale: 0.96,
                            }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.98 }}
                            transition={{
                                duration: 0.4,
                                ease: SUAVE,
                                delay: 0.5,
                            }}
                        >
                            <Aviso aviso={estado.aviso} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <div className="flex flex-col gap-3">
                <Peca className="relative order-2 border bg-card lg:order-1">
                    <ResumoOrcamento orcamento={resumo} />
                </Peca>

                <div className="relative order-1 flex flex-col gap-2 lg:order-2">
                    <AnimatePresence initial={false}>
                        {estado.movimentacoes.slice(0, 3).map((mov, i) => (
                            <motion.div
                                key={mov.id}
                                layout
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.45, ease: SUAVE }}
                                className={cn(
                                    'rounded-md bg-card shadow-sm',
                                    i === 2 && 'hidden lg:block',
                                )}
                            >
                                <ItemMovimentacao gasto={mov} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-1 lg:gap-4">
                <Peca className="lg:rotate-[1.5deg]">
                    <CardLimiteCategoria
                        limite={limite(
                            CATEGORIAS.lazer,
                            gastoLazer,
                            LIMITE_LAZER,
                        )}
                    />
                </Peca>
                <Peca className="border lg:-rotate-[1.5deg]">
                    <CarrosselRitmo
                        ritmo={{ diasRestantes: DIAS_RESTANTES, porDia }}
                        projecao={{
                            gastoProjetado: totalGasto * 1.4,
                            saldo: LIMITE_GASTOS - totalGasto * 1.4,
                        }}
                    />
                </Peca>
            </div>
        </div>
    );
}
