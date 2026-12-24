'use client';

import {
    isMes,
    Mes,
    mesAtual,
    mesParaPeriodo,
    shiftMes,
} from '@/shared/lib/mes';
import { BotaoCalendarioMeses } from '@/shared/ui/seletor-mes/botao-calendario-meses';
import { cn, nomeDoMesCapitalizado } from '@/shared/lib/utils';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const SETA =
    'flex h-full w-12 shrink-0 items-center justify-center text-xl hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset';

/** Mês do painel: setas para andar e, no centro, o calendário de meses. */
export function FiltroPeriodo({ className }: { className?: string }) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const hoje = mesAtual();
    const doUrl = searchParams.get('periodo_after')?.slice(0, 7);
    const mes = isMes(doUrl) ? doUrl : hoje;
    const [ano, numero] = mes.split('-').map(Number);

    const irPara = (novo: Mes) => {
        const params = new URLSearchParams(searchParams.toString());
        Object.entries(mesParaPeriodo(novo)).forEach(([nome, valor]) =>
            params.set(nome, valor),
        );
        router.replace(`${pathname}?${params.toString()}`);
    };

    return (
        <div
            className={cn(
                'flex h-14 w-full items-center overflow-hidden rounded-lg border bg-card text-foreground shadow-xs',
                className,
            )}
        >
            <button
                type="button"
                aria-label="Mês anterior"
                className={SETA}
                onClick={() => irPara(shiftMes(mes, -1))}
            >
                <i aria-hidden className="ph ph-caret-left" />
            </button>
            <BotaoCalendarioMeses mes={mes} mesAtual={hoje} onEscolher={irPara}>
                <button
                    type="button"
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-center leading-tight hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset"
                >
                    <span className="sr-only">Escolher mês: </span>
                    <span className="text-sm opacity-80">{ano}</span>
                    <span className="text-lg font-medium">
                        {nomeDoMesCapitalizado(new Date(ano, numero - 1))}
                    </span>
                </button>
            </BotaoCalendarioMeses>
            <button
                type="button"
                aria-label="Próximo mês"
                className={SETA}
                onClick={() => irPara(shiftMes(mes, 1))}
            >
                <i aria-hidden className="ph ph-caret-right" />
            </button>
        </div>
    );
}
