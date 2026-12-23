'use server';

import { obj2SearchParams } from '@/shared/lib/utils';
import { Paginated } from '@/types/http';
import { Movimentacao, ResumoMovimentacoes } from '@/types/models/movimentacao';
import { ApiClient } from '../api-client';

export type FiltrosMovsParams = {
    tipo?: 'D' | 'R';
    periodo?: {
        periodo_after?: string;
        periodo_before?: string;
    };
    busca?: string;
    /** Siglas das categorias. */
    categorias?: string[];
};

const toUrlParams = (props: FiltrosMovsParams) =>
    obj2SearchParams({
        tipo: props.tipo,
        periodo_after: props.periodo?.periodo_after,
        periodo_before: props.periodo?.periodo_before,
        busca: props.busca || undefined,
        categorias: props.categorias?.length
            ? props.categorias.join(',')
            : undefined,
    });

/** Uma página da lista, da movimentação mais nova para a mais antiga. */
export async function getMovimentacoes(
    filtros: FiltrosMovsParams,
    page: number,
) {
    const urlParams = toUrlParams(filtros);
    urlParams.set('page', String(page));
    const resp = await ApiClient.getInstance().get<Paginated<Movimentacao>>(
        `/movimentacoes/?${urlParams.toString()}`,
        { cache: 'no-store' },
    );
    return resp.data;
}

/** Totais do período inteiro, que não dependem das páginas já carregadas. */
export async function getResumoMovimentacoes(filtros: FiltrosMovsParams) {
    const resp = await ApiClient.getInstance().get<ResumoMovimentacoes>(
        `/movimentacoes/resumo/?${toUrlParams(filtros).toString()}`,
        { cache: 'no-store' },
    );
    return resp.data;
}
