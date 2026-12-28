import { describe, expect, it } from 'vitest';
import { iniciaisBanco } from './iniciais-banco';

describe('iniciaisBanco', () => {
    it.each([
        ['Nubank', 'NU'],
        ['Banco Safra S.A.', 'SA'],
        ['Banco XP', 'XP'],
        ['CECM Cooperforte', 'CO'],
        ['Caixa Economica Federal', 'CE'],
        ['Banco do Est. do Pa S.A.', 'EP'],
        ['Brb - Banco De Brasilia S.A.', 'BB'],
        ['UNAVANTI SCD S/A', 'UN'],
        ['BÔNUSCRED SCD S.A.', 'BO'],
        ['Warren CVMC Ltda', 'WA'],
    ])('%s → %s', (nome, esperado) => {
        expect(iniciaisBanco(nome)).toBe(esperado);
    });

    it('usa as palavras genéricas quando não sobra outra', () => {
        expect(iniciaisBanco('Banco S.A.')).toBe('BS');
    });

    it('não quebra com nome vazio', () => {
        expect(iniciaisBanco('')).toBe('');
    });
});
