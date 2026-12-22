import { describe, expect, it } from 'vitest';
import {
    descreverPeriodo,
    getPresets,
    lerPeriodo,
    periodoParaParams,
    shiftPeriodo,
} from './periodo';

const HOJE = new Date(2026, 11, 22);
const periodo = (periodo_after: string, periodo_before: string) =>
    lerPeriodo(new URLSearchParams({ periodo_after, periodo_before }), HOJE);
const iso = (p: ReturnType<typeof periodo>) =>
    Object.values(periodoParaParams(p));

describe('lerPeriodo', () => {
    it('lê o período da URL', () => {
        expect(iso(periodo('2026-03-10', '2026-03-24'))).toEqual([
            '2026-03-10',
            '2026-03-24',
        ]);
    });

    it.each([
        ['', ''],
        ['2026-03-10', ''],
        ['2026-02-31', '2026-03-24'],
        ['2026-03-24', '2026-03-10'],
    ])('com "%s" e "%s" volta para o mês atual', (after, before) => {
        expect(iso(periodo(after, before))).toEqual([
            '2026-12-01',
            '2026-12-31',
        ]);
    });
});

describe('getPresets', () => {
    it('monta os períodos a partir de hoje', () => {
        expect(
            getPresets(HOJE).map((p) => [p.label, ...iso(p.periodo)]),
        ).toEqual([
            ['Hoje', '2026-12-22', '2026-12-22'],
            ['Mês atual', '2026-12-01', '2026-12-31'],
            ['Próximo mês', '2027-01-01', '2027-01-31'],
            ['Este ano', '2026-01-01', '2026-12-31'],
        ]);
    });
});

describe('shiftPeriodo', () => {
    it.each([
        ['um dia', '2026-12-31', '2026-12-31', '2027-01-01', '2027-01-01'],
        ['um mês', '2026-01-01', '2026-01-31', '2026-02-01', '2026-02-28'],
        [
            'meses inteiros',
            '2026-01-01',
            '2026-03-31',
            '2026-04-01',
            '2026-06-30',
        ],
        ['um ano', '2026-01-01', '2026-12-31', '2027-01-01', '2027-12-31'],
        ['15 dias', '2026-03-10', '2026-03-24', '2026-03-25', '2026-04-08'],
    ])('anda %s e volta', (_, after, before, novoAfter, novoBefore) => {
        const frente = shiftPeriodo(periodo(after, before), 1);
        expect(iso(frente)).toEqual([novoAfter, novoBefore]);
        expect(iso(shiftPeriodo(frente, -1))).toEqual([after, before]);
    });
});

describe('descreverPeriodo', () => {
    it.each([
        ['2026-12-01', '2026-12-31', 'Dezembro', '2026'],
        ['2026-01-01', '2026-12-31', '2026', undefined],
        ['2026-12-22', '2026-12-22', '22 de dezembro', '2026'],
        ['2026-03-10', '2026-03-24', '10 a 24 de março', '2026'],
        ['2026-03-01', '2026-03-24', '1º a 24 de março', '2026'],
        ['2026-03-10', '2026-12-24', '10 de março a 24 de dezembro', '2026'],
        [
            '2026-12-10',
            '2027-01-05',
            '10 de dezembro de 2026 a 5 de janeiro de 2027',
            undefined,
        ],
    ])('%s a %s', (after, before, titulo, ano) => {
        expect(descreverPeriodo(periodo(after, before))).toEqual({
            titulo,
            ano,
        });
    });
});
