import { describe, expect, it } from 'vitest';
import { posicoesBarra, restam } from './situacao';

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

describe('posicoesBarra', () => {
    it('dentro do limite, deixa folga e marca o limite a 80% da barra', () => {
        expect(posicoesBarra(500, 1000)).toEqual({ gasto: 40, limite: 80 });
    });

    it('no limite exato, o gasto chega no marcador', () => {
        expect(posicoesBarra(1000, 1000)).toEqual({ gasto: 80, limite: 80 });
    });

    it('passando da folga, o gasto enche a barra e o marcador fica onde era o limite', () => {
        expect(posicoesBarra(2000, 1000)).toEqual({ gasto: 100, limite: 50 });
    });

    it('sem gasto, a barra fica vazia', () => {
        expect(posicoesBarra(0, 1000)).toEqual({ gasto: 0, limite: 80 });
    });
});
