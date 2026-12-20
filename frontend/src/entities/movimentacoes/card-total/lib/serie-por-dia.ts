import { Movimentacao } from '@/types/models/movimentacao';

export type PontoSerie = { data: string; valor: number };

/** Soma os valores por dia, do mais antigo ao mais novo, para o gráfico do card. */
export function seriePorDia(movimentacoes: Movimentacao[]): PontoSerie[] {
    const porDia = new Map<string, number>();
    movimentacoes.forEach(({ data, valor }) => {
        porDia.set(data, (porDia.get(data) ?? 0) + Number(valor));
    });
    const serie = Array.from(porDia.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([data, valor]) => ({ data, valor }));
    // Com um ponto só a área não aparece: repete para virar uma linha reta.
    return serie.length === 1 ? [serie[0], serie[0]] : serie;
}
