import { Situacao } from '@/types/models/orcamento';

/** Cor da barra de progresso de cada Situação. */
export const COR_SITUACAO: Record<Situacao, string> = {
    dentro: 'bg-success-foreground',
    atencao: 'bg-amber-500',
    passou: 'bg-destructive-foreground',
};

/** Fundo e texto do selo de cada Situação. */
export const SELO_SITUACAO: Record<Situacao, string> = {
    dentro: 'bg-success text-success-foreground',
    atencao: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
    passou: 'bg-destructive text-destructive-foreground',
};

/** Nome de cada Situação para o usuário. */
export const LABEL_SITUACAO: Record<Situacao, string> = {
    dentro: 'Dentro',
    atencao: 'Atenção',
    passou: 'Passou',
};

/** "Restam R$ X" ou "Passou R$ X": o rótulo e o valor sem sinal. */
export function restam(valor: number) {
    return { label: valor < 0 ? 'Passou' : 'Restam', valor: Math.abs(valor) };
}

/** Quanto do limite já virou Gasto, em % inteiro; passa de 100 quando o gasto passa do limite. */
export function percentualUsado(gasto: number, limite: number) {
    return Math.round((gasto / limite) * 100);
}

/** Abaixo disto do limite é Dentro; igual ao `LIMIAR_ATENCAO` da API. */
const LIMIAR_ATENCAO = 0.8;

/**
 * Situação de um gasto contra um limite, a mesma regra da API: para prévias
 * de um valor que ainda não foi salvo.
 */
export function situacaoDe(gasto: number, limite: number): Situacao {
    if (gasto > limite) return 'passou';
    if (gasto >= limite * LIMIAR_ATENCAO) return 'atencao';
    return 'dentro';
}
