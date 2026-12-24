import { ResumoTipo } from '@/types/models/movimentacao';

/** Com um ponto só a área não aparece: repete para virar uma linha reta. */
export function pontosDoGrafico(
    porDia: ResumoTipo['por_dia'],
): ResumoTipo['por_dia'] {
    return porDia.length === 1 ? [porDia[0], porDia[0]] : porDia;
}
