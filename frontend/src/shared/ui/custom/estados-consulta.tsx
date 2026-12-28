'use client';
import {
    estadoDaConsulta,
    semDados,
    type EstadoConsulta,
} from '@/shared/lib/estado-consulta';
import type { UseQueryResult } from '@tanstack/react-query';

type EstadosConsultaProps<T> = {
    consulta: Pick<UseQueryResult<T>, 'status' | 'data' | 'error'>;
    /** O que conta como vazio. Padrão: sem dados, `null` ou lista sem itens. */
    ehVazio?: (dados: NonNullable<T>) => boolean;
    carregando: React.ReactNode;
    vazio: React.ReactNode;
    /** Sem ele, o erro sobe para a tela de erro do app. */
    erro?: (erro: Error) => React.ReactNode;
    children: (dados: NonNullable<T>) => React.ReactNode;
};

/**
 * Escolhe a tela de uma consulta: skeleton, lista vazia, erro ou o conteúdo.
 * As regras de transição ficam em `estadoDaConsulta`.
 */
export function EstadosConsulta<T>({
    consulta,
    ehVazio = semDados,
    carregando,
    vazio,
    erro,
    children,
}: EstadosConsultaProps<T>) {
    const estado: EstadoConsulta<T> = estadoDaConsulta(consulta, ehVazio);

    switch (estado.tipo) {
        case 'carregando':
            return carregando;
        case 'vazio':
            return vazio;
        case 'erro':
            if (!erro) throw estado.erro;
            return erro(estado.erro);
        case 'pronto':
            return children(estado.dados);
    }
}
