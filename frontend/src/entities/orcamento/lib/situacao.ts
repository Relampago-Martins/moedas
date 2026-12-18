import { Situacao } from '@/types/models/orcamento';

/** Cor da barra de progresso de cada Situação. */
export const COR_SITUACAO: Record<Situacao, string> = {
    dentro: 'bg-success-foreground',
    atencao: 'bg-amber-500',
    passou: 'bg-destructive-foreground',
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

/** Espaço da barra depois do limite, para o marcador não ficar colado na borda. */
const FOLGA_BARRA = 1.25;

/**
 * Posições (em % da largura) do gasto e do marcador de limite na barra. A barra vai até 125% do
 * limite, ou até o gasto quando ele passa disso.
 */
export function posicoesBarra(gasto: number, limite: number) {
    const escala = Math.max(gasto, limite * FOLGA_BARRA);
    return { gasto: (gasto / escala) * 100, limite: (limite / escala) * 100 };
}
