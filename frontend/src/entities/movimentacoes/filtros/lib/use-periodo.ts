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

/** Período da tela de movimentações, guardado na URL. */
export function usePeriodo() {
    const searchParams = useSearchParams();
    const hoje = getDateFromISO(hojeEmSaoPaulo());

    const setPeriodo = (periodo: Periodo) => {
        const params = new URLSearchParams(window.location.search);
        Object.entries(periodoParaParams(periodo)).forEach(([nome, valor]) =>
            params.set(nome, valor),
        );
        // A página não muda no servidor, então troca só a URL, sem navegar.
        window.history.replaceState(null, '', `?${params.toString()}`);
    };

    /** Período anterior (-1) ou próximo (1), do mesmo tamanho. */
    const andar = (direcao: 1 | -1) => {
        // Parte da URL e não do render: dois cliques rápidos andam duas vezes.
        const params = new URLSearchParams(window.location.search);
        setPeriodo(shiftPeriodo(lerPeriodo(params, hoje), direcao));
    };

    return {
        hoje,
        periodo: lerPeriodo(searchParams, hoje),
        setPeriodo,
        andar,
    };
}
