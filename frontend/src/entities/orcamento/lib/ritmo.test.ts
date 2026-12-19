import { describe, expect, it } from 'vitest';
import { hojeEmSaoPaulo, projecaoDoMes, ritmoDoMes } from './ritmo';

describe('ritmoDoMes', () => {
    it('conta hoje entre os dias que faltam', () => {
        expect(ritmoDoMes('2026-12', 1300, '2026-12-19')).toEqual({
            diasRestantes: 13,
            porDia: 100,
        });
    });

    it('arredonda o valor por dia para baixo, em centavos', () => {
        expect(ritmoDoMes('2026-02', 100, '2026-02-26')?.porDia).toBe(33.33);
    });

    it('não sugere gasto diário quando já passou do limite', () => {
        expect(ritmoDoMes('2026-12', -50, '2026-12-31')).toEqual({
            diasRestantes: 1,
            porDia: 0,
        });
    });

    it('não existe fora do mês atual', () => {
        expect(ritmoDoMes('2026-11', 500, '2026-12-01')).toBeNull();
    });
});

describe('hojeEmSaoPaulo', () => {
    it('usa o fuso de São Paulo', () => {
        // 01:00 UTC ainda é o dia anterior em São Paulo (UTC-3)
        expect(hojeEmSaoPaulo(new Date('2027-01-01T01:00:00Z'))).toBe(
            '2026-12-31',
        );
    });
});

describe('projecaoDoMes', () => {
    it('projeta o gasto médio por dia até o fim do mês', () => {
        // 1.000 em 10 dias = 100/dia, 31 dias = 3.100
        expect(projecaoDoMes('2026-12', 1000, 5000, '2026-12-10')).toEqual({
            gastoProjetado: 3100,
            saldo: 1900,
        });
    });

    it('fica negativo quando o ritmo passa do limite', () => {
        expect(projecaoDoMes('2026-12', 3000, 5000, '2026-12-10')?.saldo).toBe(
            -4300,
        );
    });

    it('não projeta fora do mês de hoje', () => {
        expect(projecaoDoMes('2026-11', 1000, 5000, '2026-12-10')).toBeNull();
    });
});
