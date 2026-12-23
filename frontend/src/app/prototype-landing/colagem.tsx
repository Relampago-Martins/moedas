'use client';
// PROTÓTIPO: colagem de componentes variados do app para o topo da landing.
// Cada peça conta uma coisa diferente: saldo, entradas e saídas, uma
// movimentação, um limite em Atenção, uma caixinha e um aviso.
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { cn, numberToCurrency } from '@/shared/lib/utils';
import { Progress } from '@/shared/ui/progress';
import { motion } from 'motion/react';
import { LIMITES, MOVIMENTACOES } from './dados';

function Peca({
    children,
    className,
    atraso,
    giro = 0,
}: {
    children: React.ReactNode;
    className?: string;
    atraso: number;
    giro?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24, rotate: 0 }}
            animate={{ opacity: 1, y: [0, -6, 0], rotate: giro }}
            transition={{
                opacity: { duration: 0.5, delay: atraso },
                rotate: { duration: 0.6, delay: atraso, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 5, delay: atraso + 0.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className={cn('rounded-xl shadow-[0_18px_40px_-20px_rgba(0,22,117,0.45)]', className)}
        >
            {children}
        </motion.div>
    );
}

function Saldo() {
    return (
        <div className="flex h-full flex-col justify-between gap-2 rounded-xl border bg-card p-4">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <i className="ph ph-wallet" aria-hidden /> Saldo total
            </span>
            <span className="text-2xl font-semibold text-primary tabular-nums">
                {numberToCurrency(11270)}
            </span>
            <span className="w-fit rounded-full bg-success px-2 py-0.5 text-xs font-medium text-success-foreground">
                <i className="ph ph-arrow-up" aria-hidden /> 14% no mês
            </span>
        </div>
    );
}

function Totais() {
    return (
        <div className="grid h-full grid-rows-2 gap-2 rounded-xl border bg-card p-3">
            {[
                { nome: 'Receitas', valor: 3200, icone: 'ph-trend-up', cor: 'text-success-foreground' },
                { nome: 'Despesas', valor: 1186.3, icone: 'ph-trend-down', cor: 'text-destructive-foreground' },
            ].map((t) => (
                <div key={t.nome} className="flex flex-col">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <i className={`ph ${t.icone} ${t.cor}`} aria-hidden /> {t.nome}
                    </span>
                    <span className={`font-semibold tabular-nums ${t.cor}`}>
                        {numberToCurrency(t.valor)}
                    </span>
                </div>
            ))}
        </div>
    );
}

function Caixinha() {
    return (
        <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="flex items-center gap-2 text-sm font-medium">
                <i className="ph ph-airplane-tilt text-secondary" aria-hidden /> Viagem de fim de ano
            </span>
            <Progress value={41} className="h-2 bg-muted" indicatorClassName="rounded-full bg-secondary" />
            <span className="text-xs text-muted-foreground tabular-nums">
                {numberToCurrency(1240)} de {numberToCurrency(3000)}
            </span>
        </div>
    );
}

function Conta() {
    return (
        <div className="flex flex-col gap-1 rounded-xl border bg-card p-4">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <i className="ph ph-bank" aria-hidden /> Nubank
            </span>
            <span className="text-sm font-medium">Conta principal</span>
            <span className="font-semibold tabular-nums">{numberToCurrency(2380.4)}</span>
        </div>
    );
}

function Aviso() {
    return (
        <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600">
                <i className="ph ph-bell-ringing" aria-hidden />
            </span>
            <span className="text-sm">
                Lazer chegou a <strong className="tabular-nums">86%</strong> do limite do mês
            </span>
        </div>
    );
}

export function ColagemComponentes() {
    return (
        <div aria-hidden className="pointer-events-none relative mx-auto grid w-full max-w-md grid-cols-2 gap-3 md:max-w-lg">
            <Peca atraso={0.05} giro={-2} className="col-span-1">
                <Saldo />
            </Peca>
            <Peca atraso={0.15} giro={2} className="col-span-1">
                <Totais />
            </Peca>
            <Peca atraso={0.25} giro={-1} className="col-span-2">
                <ItemMovimentacao gasto={MOVIMENTACOES[2]} />
            </Peca>
            <Peca atraso={0.35} giro={1.5} className="col-span-2 -mx-2 sm:mx-6">
                <CardLimiteCategoria limite={LIMITES[0]} />
            </Peca>
            <Peca atraso={0.45} giro={-2} className="col-span-1">
                <Caixinha />
            </Peca>
            <Peca atraso={0.55} giro={2.5} className="col-span-1 self-center">
                <Conta />
            </Peca>
            <Peca atraso={0.65} giro={-1} className="col-span-2 mx-4">
                <Aviso />
            </Peca>
        </div>
    );
}
