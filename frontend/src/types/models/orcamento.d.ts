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
}
