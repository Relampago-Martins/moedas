import { describe, expect, it } from 'vitest';
import { excessoDosLimites, limitesParaApi } from './limites-categoria';

describe('excessoDosLimites', () => {
    it('mostra quanto a soma dos Limites por categoria passa do Limite de gastos', () => {
        expect(excessoDosLimites({ MERC: 800, LAZ: 500 }, 1000)).toEqual({
            soma: 1300,
            excesso: 300,
        });
    });

    it('não avisa quando a soma fica igual ou abaixo do Limite de gastos', () => {
        expect(excessoDosLimites({ MERC: 600, LAZ: 400 }, 1000)).toBeNull();
        expect(excessoDosLimites({ MERC: 200 }, 1000)).toBeNull();
    });

    it('ignora categorias sem limite (vazias)', () => {
        expect(
            excessoDosLimites({ MERC: 900, LAZ: 0, TRAN: undefined }, 1000),
        ).toBeNull();
        expect(excessoDosLimites({ MERC: 1000.01, LAZ: NaN }, 1000)).toEqual({
            soma: 1000.01,
            excesso: 0.01,
        });
    });

    it('soma centavos sem erro de ponto flutuante', () => {
        expect(excessoDosLimites({ A: 0.1, B: 0.2 }, 0.3)).toBeNull();
    });
});

describe('limitesParaApi', () => {
    it('envia só as categorias com limite preenchido', () => {
        expect(
            limitesParaApi({ MERC: 500, LAZ: 0, TRAN: undefined, SAU: 75.5 }),
        ).toEqual([
            { categoria: 'MERC', limite: 500 },
            { categoria: 'SAU', limite: 75.5 },
        ]);
    });
});
