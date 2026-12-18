import { Categoria } from './categoria';

/** Quanto de um limite já virou Gasto no mês. */
export type Situacao = 'dentro' | 'atencao' | 'passou';

/** Orçamento de um mês, em R$. */
export interface Orcamento {
    id: number;
    /** Mês no formato `AAAA-MM`. */
    mes: string;
    limite_gastos: number;
    total_gasto: number;
    /** Negativo quando o Gasto passou do Limite de gastos. */
    restam: number;
    situacao: Situacao;
    /** Ordenados do maior percentual do limite já usado ao menor. */
    limites_categoria: LimiteCategoria[];
}

/** Limite por categoria como a API recebe: sigla da categoria e valor em R$. */
export type LimiteCategoriaPayload = { categoria: string; limite: number };

/** Limite por categoria do Orçamento, com o Gasto da categoria no mês. */
export interface LimiteCategoria {
    categoria: Categoria;
    limite: number;
    gasto: number;
    /** Negativo quando o Gasto passou do limite. */
    restam: number;
    situacao: Situacao;
}
