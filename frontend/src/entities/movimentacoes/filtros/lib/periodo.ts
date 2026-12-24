import { nomeDoMesCapitalizado } from '@/shared/lib/utils';
import {
    addDays,
    addMonths,
    differenceInCalendarDays,
    differenceInCalendarMonths,
    endOfMonth,
    endOfYear,
    format,
    isSameDay,
    isSameMonth,
    isSameYear,
    isValid,
    parse,
    startOfDay,
    startOfMonth,
    startOfYear,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { LeitorParams } from './filtros';

/** Intervalo de dias, com o início e o fim incluídos. */
export type Periodo = { inicio: Date; fim: Date };

const FORMATO_ISO = 'yyyy-MM-dd';

export const mesInteiro = (data: Date): Periodo => ({
    inicio: startOfMonth(data),
    fim: startOfDay(endOfMonth(data)),
});

const parseDia = (valor: string | null): Date | null => {
    const data = parse(valor ?? '', FORMATO_ISO, new Date(0));
    return isValid(data) ? data : null;
};

/** Lê o período da URL; sem um período válido, é o mês atual. */
export function lerPeriodo(params: LeitorParams, hoje: Date): Periodo {
    const inicio = parseDia(params.get('periodo_after'));
    const fim = parseDia(params.get('periodo_before'));
    return inicio && fim && inicio <= fim ? { inicio, fim } : mesInteiro(hoje);
}

/** Período nos nomes de params que a URL e a API usam. */
export function periodoParaParams({ inicio, fim }: Periodo) {
    return {
        periodo_after: format(inicio, FORMATO_ISO),
        periodo_before: format(fim, FORMATO_ISO),
    };
}

export function periodosIguais(a: Periodo, b: Periodo): boolean {
    return isSameDay(a.inicio, b.inicio) && isSameDay(a.fim, b.fim);
}

export type Preset = { label: string; icone: string; periodo: Periodo };

export function getPresets(hoje: Date): Preset[] {
    return [
        {
            label: 'Hoje',
            icone: 'ph-calendar-check',
            periodo: { inicio: hoje, fim: hoje },
        },
        {
            label: 'Mês atual',
            icone: 'ph-calendar-dot',
            periodo: mesInteiro(hoje),
        },
        {
            label: 'Próximo mês',
            icone: 'ph-arrow-u-up-right',
            periodo: mesInteiro(addMonths(hoje, 1)),
        },
        {
            label: 'Este ano',
            icone: 'ph-calendar',
            periodo: {
                inicio: startOfYear(hoje),
                fim: startOfDay(endOfYear(hoje)),
            },
        },
    ];
}

/**
 * Anda um período do mesmo tamanho para trás (-1) ou para frente (1). Meses
 * inteiros andam em meses; o resto anda em dias.
 */
export function shiftPeriodo(
    { inicio, fim }: Periodo,
    direcao: 1 | -1,
): Periodo {
    if (isMesesInteiros({ inicio, fim })) {
        const meses = differenceInCalendarMonths(fim, inicio) + 1;
        const novoInicio = addMonths(inicio, meses * direcao);
        return {
            inicio: novoInicio,
            fim: mesInteiro(addMonths(novoInicio, meses - 1)).fim,
        };
    }
    const dias = (differenceInCalendarDays(fim, inicio) + 1) * direcao;
    return { inicio: addDays(inicio, dias), fim: addDays(fim, dias) };
}

/** Texto do período: `titulo` em destaque e, quando não se repete, o ano. */
export function descreverPeriodo({ inicio, fim }: Periodo): {
    titulo: string;
    ano?: string;
} {
    const ano = format(inicio, 'yyyy');
    if (isAnoInteiro({ inicio, fim })) return { titulo: ano };
    if (!isSameYear(inicio, fim)) {
        return {
            titulo: `${diaPorExtenso(inicio)} de ${ano} a ${diaPorExtenso(fim)} de ${format(fim, 'yyyy')}`,
        };
    }
    if (isSameDay(inicio, fim)) return { titulo: diaPorExtenso(inicio), ano };
    if (!isSameMonth(inicio, fim)) {
        return {
            titulo: `${diaPorExtenso(inicio)} a ${diaPorExtenso(fim)}`,
            ano,
        };
    }
    if (isMesesInteiros({ inicio, fim })) {
        return { titulo: nomeDoMesCapitalizado(inicio), ano };
    }
    return { titulo: `${dia(inicio)} a ${diaPorExtenso(fim)}`, ano };
}

function isMesesInteiros({ inicio, fim }: Periodo): boolean {
    return (
        isSameDay(inicio, startOfMonth(inicio)) &&
        isSameDay(fim, endOfMonth(fim))
    );
}

function isAnoInteiro({ inicio, fim }: Periodo): boolean {
    return (
        isSameDay(inicio, startOfYear(inicio)) &&
        isSameDay(fim, endOfYear(inicio))
    );
}

/** O primeiro dia do mês é ordinal em português: '1º'. */
const dia = (data: Date) =>
    data.getDate() === 1 ? '1º' : String(data.getDate());

const diaPorExtenso = (data: Date) =>
    `${dia(data)} de ${format(data, 'MMMM', { locale: ptBR })}`;
