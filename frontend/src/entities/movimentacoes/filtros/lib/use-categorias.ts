'use client';
import { getCategorias } from '@/shared/api/endpoints/categoria-cli';
import { useQuery } from '@tanstack/react-query';

/** Todas as categorias (despesa e receita), para o filtro e os chips. */
export function useCategorias() {
    return useQuery({
        queryKey: ['categorias'],
        queryFn: () => getCategorias(),
        staleTime: 60_000,
    });
}
