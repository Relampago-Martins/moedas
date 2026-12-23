'use client';
import { hojeEmSaoPaulo } from '@/entities/orcamento/lib/ritmo';
import { getDateFromISO } from '@/shared/lib/utils';
import { useSearchParams } from 'next/navigation';
import {
    lerPeriodo,
    Periodo,
    periodoParaParams,
    shiftPeriodo,
} from './periodo';
import { getUrlParams, replaceUrlParams } from './url-params';

/** Período da tela de movimentações, guardado na URL. */
export function usePeriodo() {
    const searchParams = useSearchParams();
    const hoje = getDateFromISO(hojeEmSaoPaulo());

    const setPeriodo = (periodo: Periodo) => {
        const params = getUrlParams();
        Object.entries(periodoParaParams(periodo)).forEach(([nome, valor]) =>
            params.set(nome, valor),
        );
        replaceUrlParams(params);
    };

    /** Período anterior (-1) ou próximo (1), do mesmo tamanho. */
    const andar = (direcao: 1 | -1) => {
        setPeriodo(shiftPeriodo(lerPeriodo(getUrlParams(), hoje), direcao));
    };

    return {
        hoje,
        periodo: lerPeriodo(searchParams, hoje),
        setPeriodo,
        andar,
    };
}
