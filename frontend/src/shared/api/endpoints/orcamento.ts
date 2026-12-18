'use server';

import { Orcamento } from '@/types/models/orcamento';
import { ApiClient } from '../api-client';

type OrcamentoDoMes = { orcamento: Orcamento | null };

/** Resultado de salvar: o Orçamento salvo ou a mensagem de erro da API. */
export type SaveOrcamentoResult =
    { ok: true; orcamento: Orcamento } | { ok: false; error: string };

const ERRO_PADRAO =
    'Não foi possível salvar o orçamento. Tente novamente mais tarde.';

/** First validation message of a DRF 400 body (`{campo: ["msg"]}`). */
function firstError(body: unknown): string {
    if (!body || typeof body !== 'object') return ERRO_PADRAO;
    const [messages] = Object.values(body);
    return Array.isArray(messages) && typeof messages[0] === 'string'
        ? messages[0]
        : ERRO_PADRAO;
}

function toResult(
    resp: { status: number; data: unknown },
    expected: number,
): SaveOrcamentoResult {
    if (resp.status === expected) {
        return { ok: true, orcamento: resp.data as Orcamento };
    }
    return { ok: false, error: firstError(resp.data) };
}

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

export async function criarOrcamento(
    mes: string,
    limite_gastos: number,
): Promise<SaveOrcamentoResult> {
    const resp = await ApiClient.getInstance().post<Orcamento>('/orcamentos/', {
        mes,
        limite_gastos,
    });
    return toResult(resp, 201);
}

export async function atualizarOrcamento(
    id: number,
    limite_gastos: number,
): Promise<SaveOrcamentoResult> {
    const resp = await ApiClient.getInstance().patch<Orcamento>(
        `/orcamentos/${id}/`,
        { limite_gastos },
    );
    return toResult(resp, 200);
}
