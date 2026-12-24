'use client';
import { getMovimentacoes } from '@/shared/api/endpoints/movimentacao-cli';
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { useConsultaMovimentacoes } from '../../filtros/lib/use-consulta-movimentacoes';

/** Movimentações do período, uma página por vez. */
export function useListaMovimentacoes() {
    const consulta = useConsultaMovimentacoes();
    return useInfiniteQuery({
        queryKey: ['movimentacoes', 'lista', consulta],
        placeholderData: keepPreviousData,
        queryFn: ({ pageParam }) => getMovimentacoes(consulta, pageParam),
        initialPageParam: 1,
        getNextPageParam: (ultima, _, page) =>
            ultima.next ? page + 1 : undefined,
        select: ({ pages }) => pages.flatMap((pagina) => pagina.results),
    });
}
