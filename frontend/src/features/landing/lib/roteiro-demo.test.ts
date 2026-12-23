import { describe, expect, it } from 'vitest';
import {
    ESTADO_INICIAL,
    LIMITE_LAZER,
    TOTAL_PASSOS,
    estadoNoPasso,
} from './roteiro-demo';

describe('estadoNoPasso', () => {
    it('começa no estado inicial', () => {
        expect(estadoNoPasso(0)).toEqual(ESTADO_INICIAL);
    });

    it('soma só despesas no total gasto e põe a nova movimentação no topo', () => {
        const depoisDoFreelance = estadoNoPasso(3);
        expect(depoisDoFreelance.movimentacoes[0].descricao).toBe('Freelance');
        expect(depoisDoFreelance.totalGasto).toBeCloseTo(1186.3 + 64 + 112.9);
    });

    it('leva o Lazer de dentro do limite até passar dele, como dizem os avisos', () => {
        expect(estadoNoPasso(1).gastoLazer / LIMITE_LAZER).toBeCloseTo(0.856);
        const fim = estadoNoPasso(TOTAL_PASSOS);
        expect(fim.gastoLazer - LIMITE_LAZER).toBe(12);
        expect(fim.aviso?.tom).toBe('passou');
    });
});
