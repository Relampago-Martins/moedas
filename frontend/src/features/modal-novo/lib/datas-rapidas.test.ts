import { describe, expect, it } from 'vitest';
import { toISODate } from '@/shared/lib/utils';
import { getDatasRapidas } from './datas-rapidas';

const datas = (agora: Date) =>
    getDatasRapidas(agora).map(({ label, data }) => [label, toISODate(data)]);

describe('getDatasRapidas', () => {
    it('conta a partir de hoje', () => {
        expect(datas(new Date(2026, 11, 22, 22, 30))).toEqual([
            ['Ontem', '2026-12-21'],
            ['Hoje', '2026-12-22'],
            ['Amanhã', '2026-12-23'],
            ['Próxima semana', '2026-12-29'],
            ['Próximo mês', '2027-01-22'],
        ]);
    });

    it('no dia 31, "Próximo mês" para no último dia do mês seguinte', () => {
        expect(datas(new Date(2027, 0, 31)).at(-1)).toEqual([
            'Próximo mês',
            '2027-02-28',
        ]);
    });
});
