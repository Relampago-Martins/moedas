'use client';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { useState } from 'react';
import { anoDoMes, getPresetsMes, Mes, mesesDoAno } from '@/shared/lib/mes';

type CalendarioMesesProps = {
    /** Mês selecionado. */
    mes: Mes;
    /** Mês de hoje, marcado na grade e base dos atalhos. */
    mesAtual: Mes;
    onEscolher: (mes: Mes) => void;
};

/** Atalhos e uma grade com os 12 meses; as setas andam pelos anos. */
export function CalendarioMeses({
    mes,
    mesAtual,
    onEscolher,
}: CalendarioMesesProps) {
    const [ano, setAno] = useState(anoDoMes(mes));

    return (
        <div className="flex flex-col gap-4 lg:flex-row">
            <div
                role="group"
                aria-label="Meses prontos"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:w-44 lg:flex-col lg:border-r lg:pr-4"
            >
                {getPresetsMes(mesAtual).map((preset) => {
                    const ativo = preset.mes === mes;
                    return (
                        <Button
                            key={preset.label}
                            type="button"
                            variant={ativo ? 'default' : 'outline'}
                            aria-pressed={ativo}
                            className="justify-start gap-2 px-3 text-sm whitespace-nowrap"
                            onClick={() => onEscolher(preset.mes)}
                        >
                            <i
                                aria-hidden
                                className={cn('ph text-base', preset.icone)}
                            />
                            {preset.label}
                        </Button>
                    );
                })}
            </div>
            <div className="flex flex-col gap-3 lg:w-64">
                <div className="flex h-9 items-center justify-between">
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Ano anterior"
                        className="size-9"
                        onClick={() => setAno(ano - 1)}
                    >
                        <i aria-hidden className="ph ph-caret-left" />
                    </Button>
                    <span
                        aria-live="polite"
                        className="text-base font-medium tabular-nums"
                    >
                        {ano}
                    </span>
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Próximo ano"
                        className="size-9"
                        onClick={() => setAno(ano + 1)}
                    >
                        <i aria-hidden className="ph ph-caret-right" />
                    </Button>
                </div>
                <div
                    role="group"
                    aria-label={`Meses de ${ano}`}
                    className="grid grid-cols-3 gap-2"
                >
                    {mesesDoAno(ano).map((item) => {
                        const selecionado = item.mes === mes;
                        const atual = item.mes === mesAtual;
                        return (
                            <button
                                key={item.mes}
                                type="button"
                                aria-pressed={selecionado}
                                aria-current={atual ? 'date' : undefined}
                                onClick={() => onEscolher(item.mes)}
                                className={cn(
                                    'relative flex h-12 items-center justify-center rounded-md text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden',
                                    selecionado
                                        ? 'bg-primary font-medium text-primary-foreground'
                                        : 'hover:bg-accent',
                                    atual &&
                                        !selecionado &&
                                        'font-medium text-primary ring-1 ring-primary/40',
                                )}
                            >
                                {item.nome}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
