import { Situacao } from '@/types/models/orcamento';

/** Cor da barra de progresso de cada Situação. */
export const COR_SITUACAO: Record<Situacao, string> = {
    dentro: 'bg-success-foreground',
    atencao: 'bg-amber-500',
    passou: 'bg-destructive-foreground',
};

/** "Restam R$ X" ou "Passou R$ X". */
export function labelRestam(restam: number) {
    return restam < 0 ? 'Passou' : 'Restam';
}
