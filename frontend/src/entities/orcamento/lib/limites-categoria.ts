import { LimiteCategoriaPayload } from '@/types/models/orcamento';

/** Limite por categoria digitado no form, por sigla; 0 ou ausente = sem limite. */
export type LimitesPorSigla = Record<string, number | undefined>;

function preenchidos(limites: LimitesPorSigla): [string, number][] {
    return Object.entries(limites).filter(
        (entry): entry is [string, number] =>
            typeof entry[1] === 'number' && entry[1] > 0,
    );
}

const toCentavos = (valor: number) => Math.round(valor * 100);

/**
 * Quanto a soma dos Limites por categoria passa do Limite de gastos, ou `null`
 * quando cabe. Passar é permitido: serve só para avisar o usuário.
 */
export function excessoDosLimites(
    limites: LimitesPorSigla,
    limiteGastos: number,
): { soma: number; excesso: number } | null {
    const somaCentavos = preenchidos(limites).reduce(
        (total, [, limite]) => total + toCentavos(limite),
        0,
    );
    const excessoCentavos = somaCentavos - toCentavos(limiteGastos);
    if (excessoCentavos <= 0) return null;
    return { soma: somaCentavos / 100, excesso: excessoCentavos / 100 };
}

/** Limites por categoria no formato da API, só os preenchidos. */
export function limitesParaApi(
    limites: LimitesPorSigla,
): LimiteCategoriaPayload[] {
    return preenchidos(limites).map(([categoria, limite]) => ({
        categoria,
        limite,
    }));
}
