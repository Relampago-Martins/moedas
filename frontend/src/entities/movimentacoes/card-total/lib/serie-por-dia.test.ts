import { describe, expect, it } from 'vitest';
import { Movimentacao } from '@/types/models/movimentacao';
import { seriePorDia } from './serie-por-dia';

const mov = (data: string, valor: string) => ({ data, valor }) as Movimentacao;

describe('seriePorDia', () => {
    it('soma por dia e ordena do mais antigo ao mais novo', () => {
        expect(
            seriePorDia([
                mov('2026-12-10', '12.00'),
                mov('2026-12-02', '18.50'),
                mov('2026-12-10', '8.00'),
            ]),
        ).toEqual([
            { data: '2026-12-02', valor: 18.5 },
            { data: '2026-12-10', valor: 20 },
        ]);
    });

    it('com um dia só repete o ponto', () => {
        expect(seriePorDia([mov('2026-12-05', '100')])).toHaveLength(2);
    });

    it('sem movimentações fica vazia', () => {
        expect(seriePorDia([])).toEqual([]);
    });
});
