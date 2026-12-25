'use client';
import { getCarteira } from '@/shared/api/endpoints';
import { getCategoriasTotalMovs } from '@/shared/api/endpoints/categoria-cli';
import { isMes, Mes, mesAtual, mesParaPeriodo } from '@/shared/lib/mes';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

/** Mês do painel, lido da URL; sem mês na URL, o mês atual. */
export function useMesPainel(): Mes {
    const doUrl = useSearchParams().get('periodo_after')?.slice(0, 7);
    return isMes(doUrl) ? doUrl : mesAtual();
}

/*
 * As chaves começam com 'movimentacoes': criar, editar ou excluir uma
 * movimentação já invalida esse prefixo, e o painel se atualiza junto.
 *
 * Sem `placeholderData`: ao trocar de mês, os dados do mês anterior saem da
 * tela e cada card mostra o skeleton até o mês novo chegar. Um mês já visitado
 * vem do cache, sem skeleton.
 */

/** Saldo, totais e orçamento do mês do painel. */
export function useCarteira() {
    const mes = useMesPainel();
    return useQuery({
        queryKey: ['movimentacoes', 'carteira', mes],
        queryFn: () => getCarteira(mesParaPeriodo(mes)),
    });
}

/** Despesas do mês do painel somadas por categoria. */
export function useDespesasPorCategoria() {
    const mes = useMesPainel();
    return useQuery({
        queryKey: ['movimentacoes', 'despesas-por-categoria', mes],
        queryFn: () =>
            getCategoriasTotalMovs({ ...mesParaPeriodo(mes), tipo: 'D' }),
    });
}
