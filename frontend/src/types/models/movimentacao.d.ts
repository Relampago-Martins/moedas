import { Categoria } from './categoria';
import { ContaBancariaPreview } from './conta-bancaria';

export type Movimentacao = {
    id: number;
    categoria: Categoria;
    tipo: 'R' | 'D';
    descricao: string;
    /** Descrição livre, opcional, das Opções avançadas. */
    observacao?: string;
    valor: string;
    data: string;
    user: number;
    conta_bancaria?: ContaBancariaPreview;
};

/** Total de um tipo no período inteiro e a soma de cada dia, do mais antigo ao mais novo. */
export type ResumoTipo = {
    total: number;
    por_dia: { data: string; valor: number }[];
};

export type ResumoMovimentacoes = Record<Movimentacao['tipo'], ResumoTipo>;
