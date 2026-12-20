'use client';
import { useMovimentacaoContext } from '@/entities/modal-movimentacao/lib/use-movimentacao-context';
import { useModalNovoStore } from '@/features/modal-novo/lib/modal-novo-store';
import { cn, numberToCurrency } from '@/shared/lib/utils';
import { useCardTipo } from '../../filtros/lib/use-card-tipo';
import { TradeDownIcon } from '@/shared/ui/huge-icons/gasto';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';

export function CardDespesas() {
    const { movimentacoes } = useMovimentacaoContext();
    const abrir = useModalNovoStore((state) => state.abrir);
    const { ativo, apagado, filtrado, alternar, onKeyDown } = useCardTipo('D');
    const openNovaDespesa = () =>
        // Modal simples: aqui o morph do botão pequeno não acrescenta nada.
        abrir(null, { name: 'gasto', level: 1 });

    const despesas = movimentacoes.filter(
        (movimentacao) => movimentacao.tipo === 'D',
    );
    const totalDespesas = despesas.reduce(
        (acc, despesa) => acc + Number(despesa.valor),
        0,
    );
    // const [step1, step2] = getDefaultChartData(despesas[0]?.data);
    const chartData = despesas.map((despesa) => ({
        date: new Date(despesa.data).getTime(),
        value: Number(despesa.valor),
    }));

    return (
        <div className="flex w-full min-w-[200px] flex-col">
            <div
                role="button"
                tabIndex={0}
                aria-pressed={ativo}
                aria-label="Ver só despesas"
                onClick={alternar}
                onKeyDown={onKeyDown}
                className={cn(
                    'relative w-full cursor-pointer overflow-hidden rounded-md border bg-card pt-8 transition-opacity focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden',
                    ativo &&
                        'ring-2 ring-destructive-foreground ring-offset-2 ring-offset-background',
                    apagado && 'opacity-50',
                )}
            >
                <div className="absolute inset-0 z-1 px-2 py-1">
                    <div className="flex w-full items-center gap-1">
                        <TradeDownIcon className="h-5 w-5" />
                        <h4 className="text-base">Despesas</h4>
                        {filtrado && (
                            <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                                <i className="ph ph-funnel" />
                                Filtrado
                            </span>
                        )}
                    </div>
                </div>
                {/* remove init animation */}
                <ResponsiveContainer width="100%" height={30}>
                    <AreaChart
                        data={[
                            { date: 0, value: 0 },
                            ...chartData,
                            { date: Date.now(), value: 0 },
                        ]}
                        margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
                    >
                        {/* The line */}
                        <Area
                            type="linear"
                            dataKey="value"
                            stroke="var(--destructive-foreground)"
                            strokeWidth={1}
                            fill="var(--destructive)"
                            fillOpacity={1}
                            dot={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
                <div className="flex w-full items-center justify-end bg-destructive px-2 pt-1 pb-1">
                    <span className="mt-1 mr-1 text-base text-destructive-foreground">
                        R$
                    </span>
                    <span className="z-1 text-2xl font-medium text-destructive-foreground">
                        {numberToCurrency(totalDespesas)
                            .replace('R$', '')
                            .trim()}
                    </span>
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white mask-[radial-gradient(ellipse_at_center,transparent_40%,black)] dark:bg-black"></div>
            </div>
            <button
                onClick={openNovaDespesa}
                className="flex items-center justify-center gap-2 pt-2 text-sm text-muted-foreground transition-transform hover:scale-110"
            >
                <i className="ph-bold ph-plus" />
                <span className="hover:underline">Despesa</span>
            </button>
        </div>
    );
}
