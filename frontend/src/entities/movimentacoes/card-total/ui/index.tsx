'use client';
import { useMovimentacaoContext } from '@/entities/modal-movimentacao/lib/use-movimentacao-context';
import { useModalNovoStore } from '@/features/modal-novo/lib/modal-novo-store';
import { cn, numberToCurrency } from '@/shared/lib/utils';
import { TradeDownIcon } from '@/shared/ui/huge-icons/gasto';
import { TradeUpIcon } from '@/shared/ui/huge-icons/receita';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { TipoFiltro } from '../../filtros/lib/filtros';
import { useCardTipo } from '../../filtros/lib/use-card-tipo';
import { seriePorDia } from '../lib/serie-por-dia';

const ESTILO = {
    D: {
        titulo: 'Despesas',
        novo: { label: 'Despesa', step: 'gasto' },
        Icone: TradeDownIcon,
        stroke: 'var(--destructive-foreground)',
        fill: 'var(--destructive)',
        faixa: 'bg-destructive text-destructive-foreground',
    },
    R: {
        titulo: 'Receitas',
        novo: { label: 'Receita', step: 'receita' },
        Icone: TradeUpIcon,
        stroke: 'var(--success-foreground)',
        fill: 'var(--success)',
        faixa: 'bg-success text-success-foreground',
    },
} as const;

/** Total do mês de despesas ou receitas, com o atalho para criar uma embaixo. */
export function CardTotal({ tipo }: { tipo: TipoFiltro }) {
    const { movimentacoes } = useMovimentacaoContext();
    const abrir = useModalNovoStore((state) => state.abrir);
    const { ativo, filtrado, alternar, onKeyDown } = useCardTipo(tipo);
    const { titulo, novo, Icone, stroke, fill, faixa } = ESTILO[tipo];

    const doTipo = movimentacoes.filter((m) => m.tipo === tipo);
    const total = doTipo.reduce((acc, m) => acc + Number(m.valor), 0);
    const serie = seriePorDia(doTipo);

    return (
        <div className="flex min-w-0 flex-col">
            <div
                role="button"
                tabIndex={0}
                aria-pressed={ativo}
                aria-label={`Ver só ${titulo.toLowerCase()}`}
                onClick={alternar}
                onKeyDown={onKeyDown}
                className="relative w-full cursor-pointer overflow-hidden rounded-md border bg-card pt-8 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
                <div className="absolute inset-0 z-1 px-2 py-1">
                    <div className="flex w-full items-center gap-1">
                        <Icone className="h-5 w-5" />
                        <h4 className="text-base">{titulo}</h4>
                        {filtrado && (
                            <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                                <i className="ph ph-funnel" />
                                <span className="hidden sm:inline">
                                    Filtrado
                                </span>
                            </span>
                        )}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={30}>
                    <AreaChart
                        data={serie}
                        margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
                    >
                        <Area
                            type="linear"
                            dataKey="valor"
                            stroke={stroke}
                            strokeWidth={1}
                            fill={fill}
                            fillOpacity={1}
                            dot={false}
                            isAnimationActive={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
                <div
                    className={cn(
                        'flex w-full items-center justify-end px-2 pt-1 pb-1',
                        faixa,
                    )}
                >
                    <span className="mt-1 mr-1 text-sm sm:text-base">R$</span>
                    <span className="z-1 truncate text-xl font-medium sm:text-2xl">
                        {numberToCurrency(total).replace('R$', '').trim()}
                    </span>
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white mask-[radial-gradient(ellipse_at_center,transparent_40%,black)] dark:bg-black"></div>
            </div>
            <button
                type="button"
                onClick={() =>
                    // Modal simples: aqui o morph do botão pequeno não acrescenta nada.
                    abrir(null, { name: novo.step, level: 1 })
                }
                className="flex items-center justify-center gap-2 pt-2 text-sm text-muted-foreground transition-transform hover:scale-110"
            >
                <i className="ph-bold ph-plus" />
                <span className="hover:underline">{novo.label}</span>
            </button>
        </div>
    );
}
