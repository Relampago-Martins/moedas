import { Orcamento } from './orcamento';

export type Carteira = {
    saldo: number;
    total_despesas: number;
    total_receitas: number;
    diff_percentual: number;
    percentualEconomia: number;
    economia: number;
    /** Orçamento do mês atual; `null` quando o mês ainda não tem Orçamento. */
    orcamento: Orcamento | null;
};
