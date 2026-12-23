'use client';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Calendar } from '@/shared/ui/calendar';
import { isSameDay, startOfDay } from 'date-fns';
import { useState } from 'react';
import { getDatasRapidas } from '../../lib/datas-rapidas';

type SelecionarDataMobileProps = {
    /** Data que já está no formulário; sem ela, começa em hoje. */
    data?: Date;
    onCancelar: () => void;
    onAplicar: (data: Date) => void;
};

/** Calendário, datas rápidas e a confirmação: nada muda até o "Aplicar". */
export function SelecionarDataMobile({
    data,
    onCancelar,
    onAplicar,
}: SelecionarDataMobileProps) {
    const [escolhida, setEscolhida] = useState(
        () => data ?? startOfDay(new Date()),
    );
    const [mes, setMes] = useState(escolhida);

    const escolher = (nova: Date) => {
        setEscolhida(nova);
        setMes(nova);
    };

    return (
        <div className="flex flex-col gap-4">
            <Calendar
                mode="single"
                // Sem isso, tocar no dia já marcado deixaria a tela sem data.
                required
                selected={escolhida}
                onSelect={(dia) => dia && escolher(dia)}
                month={mes}
                onMonthChange={setMes}
                className="p-0"
                classNames={{
                    months: 'w-full',
                    month: 'w-full space-y-3',
                    head_cell:
                        'flex-1 text-[0.8rem] font-normal text-muted-foreground',
                    row: 'mt-1 flex w-full',
                    cell: 'flex flex-1 justify-center p-0 text-sm',
                }}
            />
            <section
                aria-labelledby="datas-rapidas"
                className="flex flex-col gap-2"
            >
                <h3 id="datas-rapidas" className="text-sm font-medium">
                    Datas rápidas
                </h3>
                {/* Três na primeira linha, duas na segunda. */}
                <div className="grid grid-cols-6 gap-2">
                    {getDatasRapidas().map((rapida, i) => (
                        <BotaoDataRapida
                            key={rapida.label}
                            label={rapida.label}
                            comRelogio={rapida.label === 'Próxima semana'}
                            ativo={isSameDay(rapida.data, escolhida)}
                            className={i < 3 ? 'col-span-2' : 'col-span-3'}
                            onClick={() => escolher(rapida.data)}
                        />
                    ))}
                </div>
            </section>
            {/* Fixo embaixo: em tela baixa o conteúdo rola e os botões ficam à vista. */}
            <div className="sticky bottom-0 z-10 grid grid-cols-2 gap-2 border-t bg-popover py-4">
                <Button type="button" variant="outline" onClick={onCancelar}>
                    Cancelar
                </Button>
                <Button type="button" onClick={() => onAplicar(escolhida)}>
                    Aplicar
                </Button>
            </div>
        </div>
    );
}

type BotaoDataRapidaProps = {
    label: string;
    ativo: boolean;
    comRelogio: boolean;
    className?: string;
    onClick: () => void;
};

function BotaoDataRapida({
    label,
    ativo,
    comRelogio,
    className,
    onClick,
}: BotaoDataRapidaProps) {
    return (
        <button
            type="button"
            aria-pressed={ativo}
            onClick={onClick}
            className={cn(
                'flex h-11 items-center gap-1.5 rounded-lg border bg-popover px-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:text-sm',
                ativo && 'border-primary bg-primary/15 text-primary',
                className,
            )}
        >
            <span
                aria-hidden
                className={cn(
                    'relative flex text-xl',
                    !ativo && 'text-muted-foreground',
                )}
            >
                <i className="ph ph-calendar-blank" />
                {comRelogio && (
                    <i className="ph-bold ph-clock absolute -right-1 -bottom-0.5 rounded-full bg-popover text-xs" />
                )}
            </span>
            {label}
        </button>
    );
}
