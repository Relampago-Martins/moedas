import { Mes, mesParaPeriodo } from '@/shared/lib/mes';

/** Movimentações com as despesas do mês do painel, ou só de uma categoria. */
export function linkMovimentacoes(mes: Mes, categoria?: string) {
    const params = new URLSearchParams({ ...mesParaPeriodo(mes), tipo: 'D' });
    if (categoria) params.set('categorias', categoria);
    return `/movimentacoes?${params.toString()}`;
}
