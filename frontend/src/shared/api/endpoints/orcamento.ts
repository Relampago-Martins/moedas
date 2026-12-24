'use server';

import { LimiteCategoriaPayload, Orcamento } from '@/types/models/orcamento';
import { ApiClient } from '../api-client';

type OrcamentoDoMes = { orcamento: Orcamento | null };

/** Resultado de salvar: o Orçamento salvo ou a mensagem de erro da API. */
export type SaveOrcamentoResult =
    { ok: true; orcamento: Orcamento } | { ok: false; error: string };

const ERRO_PADRAO =
    'Não foi possível salvar o orçamento. Tente novamente mais tarde.';

/**
 * First validation message of a DRF 400 body, also inside nested lists
 * (`{campo: ["msg"]}`, `{lista: [{}, {campo: ["msg"]}]}`).
 */
function firstMessage(body: unknown): string | undefined {
    if (typeof body === 'string') return body;
    if (!body || typeof body !== 'object') return undefined;
    for (const value of Object.values(body)) {
        const message = firstMessage(value);
        if (message) return message;
    }
    return undefined;
}

function firstError(body: unknown): string {
    // a top-level string is not DRF validation (ex: HTML of a 500)
    if (!body || typeof body !== 'object') return ERRO_PADRAO;
    return firstMessage(body) ?? ERRO_PADRAO;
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

/**
 * O que a tela salva. Os limites enviados substituem todos os do mês; sem
 * eles, os Limites por categoria ficam como estão.
 */
export type OrcamentoPayload = {
    limite_gastos?: number;
    limites_categoria?: LimiteCategoriaPayload[];
};

export async function criarOrcamento(
    mes: string,
    payload: OrcamentoPayload & { limite_gastos: number },
): Promise<SaveOrcamentoResult> {
    const resp = await ApiClient.getInstance().post<Orcamento>('/orcamentos/', {
        mes,
        ...payload,
    });
    return toResult(resp, 201);
}

export async function atualizarOrcamento(
    id: number,
    payload: OrcamentoPayload,
): Promise<SaveOrcamentoResult> {
    const resp = await ApiClient.getInstance().patch<Orcamento>(
        `/orcamentos/${id}/`,
        payload,
    );
    return toResult(resp, 200);
}
