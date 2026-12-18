import { describe, expect, it } from 'vitest';
import { percentualUsado, restam } from './situacao';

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
