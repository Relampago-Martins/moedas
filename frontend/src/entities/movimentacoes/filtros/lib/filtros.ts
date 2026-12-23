import { Categoria } from '@/types/models/categoria';

export type TipoFiltro = 'D' | 'R';

export type FiltrosMovimentacoes = {
    busca: string;
    categorias: string[];
    tipo: TipoFiltro | null;
};

export type LeitorParams = { get: (nome: string) => string | null };

/** Lê `busca`, `categorias` e `tipo` da URL. */
export function lerFiltros(params: LeitorParams): FiltrosMovimentacoes {
    const tipo = params.get('tipo');
    return {
        busca: params.get('busca')?.trim() ?? '',
        categorias: (params.get('categorias') ?? '')
            .split(',')
            .map((sigla) => sigla.trim())
            .filter(Boolean),
        tipo: tipo === 'D' || tipo === 'R' ? tipo : null,
    };
}

/** Escreve os filtros por cima dos params atuais, sem mexer no período. */
export function escreverFiltros(
    atuais: string,
    filtros: FiltrosMovimentacoes,
): URLSearchParams {
    const params = new URLSearchParams(atuais);
    const valores: Record<string, string> = {
        busca: filtros.busca.trim(),
        categorias: filtros.categorias.join(','),
        tipo: filtros.tipo ?? '',
    };
    Object.entries(valores).forEach(([chave, valor]) => {
        if (valor) params.set(chave, valor);
        else params.delete(chave);
    });
    return params;
}

/** Tira do filtro as categorias que não cabem na visão escolhida. */
export function categoriasDaVisao(
    siglas: string[],
    tipo: TipoFiltro | null,
    categorias: Categoria[],
): string[] {
    if (!tipo) return siglas;
    const tipoPorSigla = new Map(categorias.map((c) => [c.sigla, c.tipo]));
    return siglas.filter((sigla) => tipoPorSigla.get(sigla) === tipo);
}

export function temFiltroAtivo(filtros: FiltrosMovimentacoes): boolean {
    return (
        filtros.busca !== '' ||
        filtros.categorias.length > 0 ||
        filtros.tipo !== null
    );
}
