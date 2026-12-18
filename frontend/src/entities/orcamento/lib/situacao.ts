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
