import type { UseQueryResult } from '@tanstack/react-query';

/**
 * Em que pé está uma consulta do React Query, do jeito que a tela precisa
 * saber: cada estado vira exatamente uma tela (skeleton, erro, lista vazia ou
 * o conteúdo), sem combinar `isLoading`, `data` e `length` em cada componente.
 */
export type EstadoConsulta<T> =
    | { tipo: 'carregando' }
    | { tipo: 'erro'; erro: Error }
    | { tipo: 'vazio' }
    | { tipo: 'pronto'; dados: NonNullable<T> };

type ConsultaMinima<T> = Pick<UseQueryResult<T>, 'status' | 'data' | 'error'>;

/** Sem dados, uma lista sem itens ou `null` contam como vazio. `null` é vazio sempre. */
export function semDados(dados: unknown): boolean {
    if (dados == null) return true;
    if (Array.isArray(dados)) return dados.length === 0;
    return false;
}

/**
 * Transições:
 * - `pending` → carregando (primeira busca, ainda sem nada para mostrar);
 * - `error` sem dados → erro; com dados antigos, segue mostrando os dados;
 * - `success` → vazio ou pronto, conforme `ehVazio`.
 *
 * Um refetch em segundo plano não volta para "carregando": a tela continua
 * com os dados que já tem.
 */
export function estadoDaConsulta<T>(
    consulta: ConsultaMinima<T>,
    ehVazio: (dados: NonNullable<T>) => boolean = semDados,
): EstadoConsulta<T> {
    const { status, data, error } = consulta;

    if (data === undefined) {
        if (status === 'error' && error) return { tipo: 'erro', erro: error };
        if (status === 'pending' || status === 'error') {
            return { tipo: 'carregando' };
        }
    }

    if (data == null || ehVazio(data)) return { tipo: 'vazio' };
    return { tipo: 'pronto', dados: data };
}
