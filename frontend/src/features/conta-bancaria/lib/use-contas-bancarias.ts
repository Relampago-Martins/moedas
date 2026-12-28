'use client';
import { getContasBancarias } from '@/shared/api/endpoints/conta-bancaria-cli';
import { ContaBancariaPreview } from '@/types/models/conta-bancaria';
import { useQuery } from '@tanstack/react-query';

export const CONTAS_BANCARIAS_QUERY_KEY = ['contas-bancarias'];

/**
 * Contas do usuário, com a principal primeiro (a API já ordena assim).
 * `iniciais`: contas que o servidor já buscou, para não começar em skeleton.
 */
export function useContasBancarias(iniciais?: ContaBancariaPreview[]) {
    return useQuery({
        queryKey: CONTAS_BANCARIAS_QUERY_KEY,
        queryFn: async () => {
            const response = await getContasBancarias();
            return response.data || [];
        },
        initialData: iniciais,
        refetchOnWindowFocus: false,
    });
}

/** A conta que já vem escolhida nos formulários de despesa e receita. */
export function useContaPrincipal() {
    const { data: contas = [] } = useContasBancarias();
    return contas.find((conta) => conta.principal);
}
