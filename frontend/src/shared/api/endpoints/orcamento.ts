'use server';

import { Orcamento } from '@/types/models/orcamento';
import { ApiClient } from '../api-client';

type OrcamentoDoMes = { orcamento: Orcamento | null };

/**
 * Orçamento do mês (`AAAA-MM`). A API cria o mês como cópia do Orçamento mais
 * recente anterior; sem nenhum anterior, retorna `null`.
 */
export async function getOrcamentoDoMes(mes: string) {
    const resp = await ApiClient.getInstance().get<OrcamentoDoMes>(
        `/orcamentos/do-mes/?mes=${encodeURIComponent(mes)}`,
    );
    return resp.data.orcamento;
}

export async function criarOrcamento(mes: string, limite_gastos: number) {
    const resp = await ApiClient.getInstance().post<Orcamento>('/orcamentos/', {
        mes,
        limite_gastos,
    });
    if (resp.status !== 201) throw new Error('Orçamento não foi criado.');
    return resp.data as Orcamento;
}

export async function atualizarOrcamento(id: number, limite_gastos: number) {
    const resp = await ApiClient.getInstance().patch<Orcamento>(
        `/orcamentos/${id}/`,
        { limite_gastos },
    );
    if (resp.status !== 200) throw new Error('Orçamento não foi atualizado.');
    return resp.data as Orcamento;
}
