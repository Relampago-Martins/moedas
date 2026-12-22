'use client';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Calendar } from '@/shared/ui/calendar';
import { ptBR } from 'date-fns/locale';
import { createContext, useContext, useState } from 'react';
import { CaptionProps, useNavigation } from 'react-day-picker';
import {
    descreverPeriodo,
    getPresets,
    mesInteiro,
    nomeDoMesCapitalizado,
    Periodo,
    periodosIguais,
} from '../lib/periodo';

type CalendarioPeriodoProps = {
    hoje: Date;
    periodo: Periodo;
    /** Quantos meses aparecem por vez; as setas pulam essa mesma quantidade. */
    meses: number;
    onAplicar: (periodo: Periodo) => void;
};

/** O fim só existe depois do segundo clique; até lá vale um dia só. */
type Rascunho = { inicio: Date; fim?: Date };

const SelecionarMesContext = createContext<(mes: Date) => void>(() => {});

/** Presets, que aplicam na hora, e o calendário, que espera o "Aplicar". */
export function CalendarioPeriodo({
    hoje,
    periodo,
    meses,
    onAplicar,
}: CalendarioPeriodoProps) {
    const [rascunho, setRascunho] = useState<Rascunho>(periodo);
    const escolhido: Periodo = {
        inicio: rascunho.inicio,
        fim: rascunho.fim ?? rascunho.inicio,
    };
    const { titulo, ano } = descreverPeriodo(escolhido);

    const selecionarDia = (dia: Date) => {
        const { inicio, fim } = rascunho;
        if (fim) setRascunho({ inicio: dia });
        else if (dia < inicio) setRascunho({ inicio: dia, fim: inicio });
        else setRascunho({ inicio, fim: dia });
    };

    return (
        <div className="flex flex-col gap-4 lg:flex-row">
            <div
                role="group"
                aria-label="Períodos prontos"
                className="grid grid-cols-[auto_auto_auto_auto] gap-2 lg:flex lg:w-36 lg:flex-col lg:border-r lg:pr-4"
            >
                {getPresets(hoje).map((preset) => {
                    const ativo = periodosIguais(preset.periodo, escolhido);
                    return (
                        <Button
                            key={preset.label}
                            type="button"
                            variant={ativo ? 'default' : 'outline'}
                            aria-pressed={ativo}
                            className="px-2 text-xs sm:text-sm lg:justify-start lg:px-4"
                            onClick={() => onAplicar(preset.periodo)}
                        >
                            {preset.label}
                        </Button>
                    );
                })}
            </div>
            <div className="flex flex-col gap-4">
                <SelecionarMesContext.Provider
                    value={(mes) => setRascunho(mesInteiro(mes))}
                >
                    <Calendar
                        mode="range"
                        locale={ptBR}
                        className="p-0"
                        defaultMonth={periodo.inicio}
                        numberOfMonths={meses}
                        pagedNavigation
                        // Com dois meses, os dias de fora apareceriam duas vezes.
                        showOutsideDays={false}
                        fixedWeeks
                        today={hoje}
                        selected={{ from: rascunho.inicio, to: rascunho.fim }}
                        onSelect={(_, dia) => selecionarDia(dia)}
                        components={{ Caption: CabecalhoMes }}
                    />
                </SelecionarMesContext.Provider>
                <div className="flex items-center justify-between gap-3 border-t pt-4 pb-4 lg:pb-0">
                    <p
                        aria-live="polite"
                        className="text-sm text-muted-foreground"
                    >
                        {ano ? `${titulo} de ${ano}` : titulo}
                    </p>
                    <Button type="button" onClick={() => onAplicar(escolhido)}>
                        Aplicar
                    </Button>
                </div>
            </div>
        </div>
    );
}

/** Nome do mês, que seleciona o mês inteiro, com as setas nas pontas. */
function CabecalhoMes({ displayMonth, displayIndex = 0 }: CaptionProps) {
    const { previousMonth, nextMonth, goToMonth, displayMonths } =
        useNavigation();
    const selecionarMes = useContext(SelecionarMesContext);
    const primeiro = displayIndex === 0;
    const ultimo = displayIndex === displayMonths.length - 1;
    const nome = `${nomeDoMesCapitalizado(displayMonth)} de ${displayMonth.getFullYear()}`;

    return (
        <div className="flex h-9 items-center justify-between">
            <Seta
                visivel={primeiro}
                label="Meses anteriores"
                icone="ph-caret-left"
                onClick={() => previousMonth && goToMonth(previousMonth)}
            />
            <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Selecionar ${nome} inteiro`}
                onClick={() => selecionarMes(displayMonth)}
            >
                {nome}
            </Button>
            <Seta
                visivel={ultimo}
                label="Próximos meses"
                icone="ph-caret-right"
                onClick={() => nextMonth && goToMonth(nextMonth)}
            />
        </div>
    );
}

type SetaProps = {
    visivel: boolean;
    label: string;
    icone: string;
    onClick: () => void;
};

function Seta({ visivel, label, icone, onClick }: SetaProps) {
    return (
        <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={label}
            className={cn('size-9', !visivel && 'invisible')}
            onClick={onClick}
        >
            <i aria-hidden className={cn('ph', icone)} />
        </Button>
    );
}
