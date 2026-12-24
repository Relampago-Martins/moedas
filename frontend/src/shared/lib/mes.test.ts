import { describe, expect, it } from 'vitest';
import { getPresetsMes, mesesDoAno, mesParaPeriodo, shiftMes } from './mes';

describe('mes', () => {
    it('anda entre anos', () => {
        expect(shiftMes('2026-12', 1)).toBe('2027-01');
        expect(shiftMes('2026-01', -1)).toBe('2025-12');
    });

    it('monta os presets a partir do mês atual', () => {
        expect(getPresetsMes('2026-12').map((p) => p.mes)).toEqual([
            '2026-11',
            '2026-12',
            '2027-01',
            '2025-12',
        ]);
    });

    it('lista os 12 meses com nome curto', () => {
        const meses = mesesDoAno(2026);
        expect(meses).toHaveLength(12);
        expect(meses[0]).toEqual({ mes: '2026-01', nome: 'Jan' });
        expect(meses[1].nome).toBe('Fev');
    });

    it('converte o mês no primeiro e último dia', () => {
        expect(mesParaPeriodo('2028-02')).toEqual({
            periodo_after: '2028-02-01',
            periodo_before: '2028-02-29',
        });
    });
});
