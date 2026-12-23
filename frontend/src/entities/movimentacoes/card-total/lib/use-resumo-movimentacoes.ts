'use client';
import { getResumoMovimentacoes } from '@/shared/api/endpoints/movimentacao-cli';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useConsultaMovimentacoes } from '../../filtros/lib/use-consulta-movimentacoes';

/** Totais do período. A chave começa como a da lista: as duas são invalidadas juntas. */
export function useResumoMovimentacoes() {
    const consulta = useConsultaMovimentacoes();
    return useQuery({
        queryKey: ['movimentacoes', 'resumo', consulta],
        // Mantém os totais na tela enquanto os novos chegam.
        placeholderData: keepPreviousData,
        queryFn: () => getResumoMovimentacoes(consulta),
    });
}
