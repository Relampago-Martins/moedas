'use client';
import { useMovimentacaoContext } from '@/entities/modal-movimentacao/lib/use-movimentacao-context';
import { numberToCurrency } from '@/shared/lib/utils';
import { TradeDownIcon } from '@/shared/ui/huge-icons/gasto';
import { TradeUpIcon } from '@/shared/ui/huge-icons/receita';
import { useId } from 'react';
import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts';
import { TipoFiltro } from '../../filtros/lib/filtros';
import { useCardTipo } from '../../filtros/lib/use-card-tipo';
import { seriePorDia } from '../lib/serie-por-dia';

const ESTILO = {
    D: {
        titulo: 'Despesas',
        Icone: TradeDownIcon,
        cor: 'var(--destructive-foreground)',
        classeValor: 'text-destructive-foreground',
    },
    R: {
        titulo: 'Receitas',
        Icone: TradeUpIcon,
        cor: 'var(--success-foreground)',
        classeValor: 'text-success-foreground',
    },
} as const;

/** Total do mês de despesas ou receitas, com a evolução por dia ao fundo. */
export function CardTotal({ tipo }: { tipo: TipoFiltro }) {
    const { movimentacoes } = useMovimentacaoContext();
    const { ativo, filtrado, alternar, onKeyDown } = useCardTipo(tipo);
    const { titulo, Icone, cor, classeValor } = ESTILO[tipo];
    const gradienteId = `gradiente-${useId()}`;

    const doTipo = movimentacoes.filter((m) => m.tipo === tipo);
    const total = doTipo.reduce((acc, m) => acc + Number(m.valor), 0);
    const serie = seriePorDia(doTipo);

    return (
        <div
            role="button"
            tabIndex={0}
            aria-pressed={ativo}
            aria-label={`Ver só ${titulo.toLowerCase()}`}
            onClick={alternar}
            onKeyDown={onKeyDown}
            className="relative flex h-40 w-full min-w-[150px] cursor-pointer flex-col overflow-hidden rounded-xl border bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden sm:h-44"
        >
            <div className="z-1 flex items-center gap-2 px-4 pt-3 text-foreground/80">
                <Icone className="h-5 w-5" />
                <h4 className="text-base">{titulo}</h4>
                {filtrado && (
                    <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                        <i className="ph ph-funnel" />
                        Filtrado
                    </span>
                )}
            </div>
            <span
                className={`z-1 px-4 pt-1 text-xl font-bold tabular-nums sm:text-3xl ${classeValor}`}
            >
                {numberToCurrency(total)}
            </span>
            <div className="absolute inset-x-0 bottom-0 h-1/2">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={serie}
                        margin={{ top: 2, right: 0, bottom: 0, left: 0 }}
                    >
                        <defs>
                            <linearGradient
                                id={gradienteId}
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor={cor}
                                    stopOpacity={0.3}
                                />
                                <stop
                                    offset="100%"
                                    stopColor={cor}
                                    stopOpacity={0.03}
                                />
                            </linearGradient>
                        </defs>
                        {/* Folga no topo para o pico não encostar no valor. */}
                        <YAxis hide domain={[0, (max: number) => max * 1.15]} />
                        <Area
                            type="linear"
                            dataKey="valor"
                            stroke={cor}
                            strokeWidth={2}
                            fill={`url(#${gradienteId})`}
                            dot={false}
                            isAnimationActive={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
