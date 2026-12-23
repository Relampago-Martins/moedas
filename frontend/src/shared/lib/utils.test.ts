import { describe, expect, it } from 'vitest';
import { formatMesAno } from './utils';

describe('formatMesAno', () => {
    it('escreve o mês em português e com maiúscula', () => {
        expect(formatMesAno(new Date(2026, 11, 22))).toBe('Dezembro de 2026');
        expect(formatMesAno(new Date(2027, 2, 1))).toBe('Março de 2027');
    });
});
