// Fragmentos da interface do app desenhados para a vitrine da landing.
// Usam os mesmos tokens e padrões visuais dos cards reais do dashboard.
import { cn, numberToCurrency } from '@/shared/lib/utils';
import { Progress } from '@/shared/ui/progress';
import { GASTOS_POR_CATEGORIA } from '../lib/dados-ficticios';

const CARTAO = 'rounded-xl border bg-card text-card-foreground';

export function PecaSaldo({ valor }: { valor: number }) {
    return (
        <div className={cn(CARTAO, 'flex h-full flex-col gap-1.5 p-3.5')}>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <i className="ph ph-wallet text-sm" aria-hidden /> Saldo total
            </span>
            <span className="text-xl font-semibold text-primary tabular-nums transition-all sm:text-2xl">
                {numberToCurrency(valor)}
            </span>
            <span className="w-fit rounded-full bg-success px-2 py-0.5 text-[0.7rem] font-medium text-success-foreground">
                <i className="ph ph-arrow-up" aria-hidden /> 12% no mês
            </span>
        </div>
    );
}

/** Rosca de gastos por categoria, como o card de categorias do dashboard. */
export function PecaCategorias() {
    const raio = 15.9155; // circunferência de 100: cada % vira 1 unidade de traço
    // Onde cada fatia começa: soma dos percentuais das anteriores.
    const inicios = GASTOS_POR_CATEGORIA.map((_, i) =>
        GASTOS_POR_CATEGORIA.slice(0, i).reduce((t, g) => t + g.percentual, 0),
    );
    return (
        <div
            className={cn(
                CARTAO,
                'flex h-full items-center gap-2 p-3 sm:gap-3 sm:p-3.5',
            )}
        >
            <svg
                viewBox="0 0 36 36"
                className="size-12 shrink-0 -rotate-90 sm:size-16"
                aria-hidden
            >
                {GASTOS_POR_CATEGORIA.map(({ categoria, percentual }, i) => {
                    return (
                        <circle
                            key={categoria.sigla}
                            cx="18"
                            cy="18"
                            r={raio}
                            fill="none"
                            stroke={categoria.cor.principal}
                            strokeWidth="5"
                            strokeDasharray={`${percentual - 1.2} ${100 - percentual + 1.2}`}
                            strokeDashoffset={-inicios[i]}
                        />
                    );
                })}
            </svg>
            <ul className="flex min-w-0 flex-col gap-1 text-[0.66rem] sm:text-[0.7rem]">
                {GASTOS_POR_CATEGORIA.slice(0, 3).map(
                    ({ categoria, percentual }) => (
                        <li
                            key={categoria.sigla}
                            className="flex items-center gap-1 sm:gap-1.5"
                        >
                            <span
                                className="size-2 shrink-0 rounded-full"
                                style={{
                                    backgroundColor: categoria.cor.principal,
                                }}
                            />
                            <span className="truncate">{categoria.nome}</span>
                            <span className="ml-auto hidden pl-1 text-muted-foreground tabular-nums sm:inline">
                                {percentual}%
                            </span>
                        </li>
                    ),
                )}
            </ul>
        </div>
    );
}

export function PecaAviso({ percentual }: { percentual: number }) {
    return (
        <div
            className={cn(
                CARTAO,
                'flex items-center gap-2.5 py-2 pr-3.5 pl-2.5',
            )}
        >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400">
                <i className="ph ph-bell-ringing" aria-hidden />
            </span>
            <span className="text-xs leading-tight">
                Lazer chegou a{' '}
                <strong className="tabular-nums">{percentual}%</strong>
                <br />
                do limite do mês
            </span>
        </div>
    );
}

export function PecaTotais() {
    const linhas = [
        {
            nome: 'Receitas',
            valor: 3200,
            icone: 'ph-trend-up',
            cor: 'text-success-foreground',
            fundo: 'bg-success',
        },
        {
            nome: 'Despesas',
            valor: 1186.3,
            icone: 'ph-trend-down',
            cor: 'text-destructive-foreground',
            fundo: 'bg-destructive',
        },
    ];
    return (
        <div className={cn(CARTAO, 'grid h-full gap-2 p-3.5')}>
            {linhas.map((l) => (
                <div key={l.nome} className="flex items-center gap-2.5">
                    <span
                        className={cn(
                            'flex size-8 items-center justify-center rounded-lg',
                            l.fundo,
                            l.cor,
                        )}
                    >
                        <i className={`ph ${l.icone}`} aria-hidden />
                    </span>
                    <div className="flex flex-col">
                        <span className="text-xs text-muted-foreground">
                            {l.nome}
                        </span>
                        <span
                            className={cn(
                                'text-sm font-semibold tabular-nums',
                                l.cor,
                            )}
                        >
                            {numberToCurrency(l.valor)}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export function PecaCaixinha({ className }: { className?: string }) {
    return (
        <div className={cn(CARTAO, 'flex flex-col gap-2 p-3.5', className)}>
            <span className="flex items-center gap-2 text-sm font-medium">
                <span className="flex size-7 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                    <i className="ph ph-airplane-tilt" aria-hidden />
                </span>
                Viagem de fim de ano
            </span>
            <Progress
                value={41}
                className="h-2 bg-muted"
                indicatorClassName="rounded-full bg-secondary"
            />
            <span className="text-xs text-muted-foreground tabular-nums">
                {numberToCurrency(1240)} de {numberToCurrency(3000)}
            </span>
        </div>
    );
}

export function PecaConta() {
    return (
        <div className={cn(CARTAO, 'flex items-center gap-3 p-3.5')}>
            <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <i className="ph ph-bank" aria-hidden />
            </span>
            <div className="flex flex-col">
                <span className="text-sm font-medium">Conta principal</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                    {numberToCurrency(2380.4)}
                </span>
            </div>
        </div>
    );
}

export function SeloEmBreve({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-2 py-0.5 text-xs font-medium text-foreground',
                className,
            )}
        >
            <span aria-hidden className="size-1.5 rounded-full bg-secondary" />
            Em breve
        </span>
    );
}
