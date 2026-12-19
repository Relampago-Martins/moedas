import { describe, expect, it } from 'vitest';
import { percentualUsado, restam, situacaoDe } from './situacao';

describe('restam', () => {
    it('mostra "Restam" com quanto ainda cabe no limite', () => {
        expect(restam(150)).toEqual({ label: 'Restam', valor: 150 });
    });

    it('mostra "Passou" com quanto passou do limite, sem sinal', () => {
        expect(restam(-80.5)).toEqual({ label: 'Passou', valor: 80.5 });
    });

    it('no limite exato ainda é "Restam" R$ 0', () => {
        expect(restam(0)).toEqual({ label: 'Restam', valor: 0 });
    });
});

describe('percentualUsado', () => {
    it('mostra quanto do limite já virou gasto, arredondado', () => {
        expect(percentualUsado(100, 2400)).toBe(4);
        expect(percentualUsado(850, 1000)).toBe(85);
    });

    it('passa de 100% quando o gasto passa do limite', () => {
        expect(percentualUsado(1250, 1000)).toBe(125);
    });
});

describe('situacaoDe', () => {
    it('é Dentro abaixo de 80% do limite', () => {
        expect(situacaoDe(79.99, 100)).toBe('dentro');
    });

    it('é Atenção de 80% até o limite exato', () => {
        expect(situacaoDe(80, 100)).toBe('atencao');
        expect(situacaoDe(100, 100)).toBe('atencao');
    });

    it('é Passou acima do limite', () => {
        expect(situacaoDe(100.01, 100)).toBe('passou');
    });
});
