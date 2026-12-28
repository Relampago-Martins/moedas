'use client';
import {
    getDespesasDoEvento,
    getEvento,
    getEventos,
} from '@/shared/api/endpoints/evento';
import { StatusEvento } from '@/types/models/evento';
import { useQuery, useQueryClient } from '@tanstack/react-query';

/*
 * As chaves ficam sob ['movimentacoes']: os formulários de despesa invalidam
 * esse prefixo ao salvar, e o total do Evento muda junto com a despesa.
 */
export const EVENTOS_QUERY_KEY = ['movimentacoes', 'eventos'];

export function useEventos(status?: StatusEvento) {
    return useQuery({
        queryKey: [...EVENTOS_QUERY_KEY, 'lista', status ?? 'todos'],
        queryFn: () => getEventos(status),
        refetchOnWindowFocus: false,
    });
}

export function useEvento(id: number) {
    return useQuery({
        queryKey: [...EVENTOS_QUERY_KEY, 'detalhe', id],
        queryFn: () => getEvento(id),
        refetchOnWindowFocus: false,
    });
}

export function useDespesasDoEvento(id: number | 'sem-evento') {
    return useQuery({
        queryKey: [...EVENTOS_QUERY_KEY, 'despesas', id],
        queryFn: () => getDespesasDoEvento(id),
        refetchOnWindowFocus: false,
    });
}

/** Recarrega tudo de Eventos depois de uma escrita. */
export function useRecarregarEventos() {
    const queryClient = useQueryClient();
    return () => queryClient.invalidateQueries({ queryKey: EVENTOS_QUERY_KEY });
}
