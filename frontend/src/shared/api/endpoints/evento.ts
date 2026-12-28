'use server';

import { Despesa } from '@/types/models/despesa';
import { Evento, Integrante, StatusEvento } from '@/types/models/evento';
import { ApiClient } from '../api-client';

/** Resultado de uma escrita: o dado salvo ou a mensagem de erro da API. */
export type ResultadoEvento<T> =
    { ok: true; data: T } | { ok: false; error: string };

const ERRO_PADRAO = 'Não foi possível salvar. Tente novamente mais tarde.';

function primeiraMensagem(body: unknown): string | undefined {
    if (typeof body === 'string') return body;
    if (!body || typeof body !== 'object') return undefined;
    for (const value of Object.values(body)) {
        const message = primeiraMensagem(value);
        if (message) return message;
    }
    return undefined;
}

function resultado<T>(
    resp: { status: number; data: unknown },
    esperado: number,
): ResultadoEvento<T> {
    if (resp.status === esperado) return { ok: true, data: resp.data as T };
    const erro =
        resp.data && typeof resp.data === 'object'
            ? primeiraMensagem(resp.data)
            : undefined;
    return { ok: false, error: erro ?? ERRO_PADRAO };
}

/** Eventos do usuário, mais recentes primeiro. Com `status`, só os daquele status. */
export async function getEventos(status?: StatusEvento) {
    const query = status ? `?status=${status}` : '';
    const resp = await ApiClient.getInstance().get<Evento[]>(
        `/eventos/${query}`,
    );
    return resp.data;
}

export async function getEvento(id: number) {
    const resp = await ApiClient.getInstance().get<Evento>(`/eventos/${id}/`);
    return resp.data;
}

export async function criarEvento(nome: string) {
    const resp = await ApiClient.getInstance().post<Evento>('/eventos/', {
        nome,
    });
    return resultado<Evento>(resp, 201);
}

export async function atualizarEvento(
    id: number,
    dados: Partial<Pick<Evento, 'nome' | 'status'>>,
) {
    const resp = await ApiClient.getInstance().patch<Evento>(
        `/eventos/${id}/`,
        dados,
    );
    return resultado<Evento>(resp, 200);
}

/** Apaga o Evento. As despesas dele continuam existindo, só saem do agrupamento. */
export async function apagarEvento(id: number) {
    const resp = await ApiClient.getInstance().delete(`/eventos/${id}/`);
    return resp?.status === 204;
}

/** Despesas de um Evento, ou as que não estão em nenhum (`'sem-evento'`). */
export async function getDespesasDoEvento(id: number | 'sem-evento') {
    const query = id === 'sem-evento' ? 'sem_evento=true' : `evento=${id}`;
    const resp = await ApiClient.getInstance().get<Despesa[]>(
        `/despesas/?${query}`,
    );
    return resp.data;
}

export async function adicionarDespesasAoEvento(
    id: number,
    despesas: number[],
) {
    const resp = await ApiClient.getInstance().post<Evento>(
        `/eventos/${id}/adicionar-despesas/`,
        { despesas },
    );
    return resultado<Evento>(resp, 200);
}

/** Tira a despesa do Evento sem apagá-la. */
export async function tirarDespesaDoEvento(despesaId: number) {
    const resp = await ApiClient.getInstance().patch<Despesa>(
        `/despesas/${despesaId}/`,
        {
            evento: null,
        },
    );
    return resultado<Despesa>(resp, 200);
}

export async function criarIntegrante(
    evento: number,
    nome: string,
    avatar: number,
) {
    const resp = await ApiClient.getInstance().post<Integrante>(
        '/integrantes/',
        {
            evento,
            nome,
            avatar,
        },
    );
    return resultado<Integrante>(resp, 201);
}

export async function atualizarIntegrante(
    id: number,
    dados: Partial<Pick<Integrante, 'nome' | 'avatar'>>,
) {
    const resp = await ApiClient.getInstance().patch<Integrante>(
        `/integrantes/${id}/`,
        dados,
    );
    return resultado<Integrante>(resp, 200);
}

export async function apagarIntegrante(id: number) {
    const resp = await ApiClient.getInstance().delete(`/integrantes/${id}/`);
    return resp?.status === 204;
}
