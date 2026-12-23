'use client';
import { FiltrosMovsParams } from '@/shared/api/endpoints/movimentacao-cli';
import { useSearchParams } from 'next/navigation';
import { lerFiltros } from './filtros';
import { periodoParaParams } from './periodo';
import { usePeriodo } from './use-periodo';

/** Filtros e período da URL no formato da API, para a lista e os totais. */
export function useConsultaMovimentacoes(): FiltrosMovsParams {
    const { busca, categorias, tipo } = lerFiltros(useSearchParams());
    const { periodo } = usePeriodo();
    return {
        busca,
        categorias,
        tipo: tipo ?? undefined,
        periodo: periodoParaParams(periodo),
    };
}
