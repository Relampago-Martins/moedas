import { describe, expect, it } from 'vitest';
import { pontosDoGrafico } from './pontos-do-grafico';

const ponto = (data: string) => ({ data, valor: 10 });

describe('pontosDoGrafico', () => {
    it('com um dia só repete o ponto', () => {
        const unico = ponto('2026-12-05');
        expect(pontosDoGrafico([unico])).toEqual([unico, unico]);
    });

    it('com vários dias ou nenhum não muda nada', () => {
        const dias = [ponto('2026-12-05'), ponto('2026-12-06')];
        expect(pontosDoGrafico(dias)).toEqual(dias);
        expect(pontosDoGrafico([])).toEqual([]);
    });
});
