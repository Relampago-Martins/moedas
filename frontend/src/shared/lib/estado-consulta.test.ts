import { describe, expect, it } from 'vitest';
import { estadoDaConsulta } from './estado-consulta';

describe('estadoDaConsulta', () => {
    it('fica carregando enquanto a primeira busca não volta', () => {
        expect(
            estadoDaConsulta({
                status: 'pending',
                data: undefined,
                error: null,
            }),
        ).toEqual({ tipo: 'carregando' });
    });

    it('mostra erro quando falha sem nada para mostrar', () => {
        const erro = new Error('caiu');
        expect(
            estadoDaConsulta({ status: 'error', data: undefined, error: erro }),
        ).toEqual({ tipo: 'erro', erro });
    });

    it('segue com os dados antigos quando um refetch falha', () => {
        expect(
            estadoDaConsulta({
                status: 'error',
                data: [1],
                error: new Error('caiu'),
            }),
        ).toEqual({ tipo: 'pronto', dados: [1] });
    });

    it('lista sem itens é vazio', () => {
        expect(
            estadoDaConsulta({ status: 'success', data: [], error: null }),
        ).toEqual({ tipo: 'vazio' });
    });

    it('null é vazio', () => {
        expect(
            estadoDaConsulta({ status: 'success', data: null, error: null }),
        ).toEqual({ tipo: 'vazio' });
    });

    it('aceita outra regra de vazio', () => {
        const conta = { ultimas: [] as number[] };
        expect(
            estadoDaConsulta(
                { status: 'success', data: conta, error: null },
                (c) => c.ultimas.length === 0,
            ),
        ).toEqual({ tipo: 'vazio' });
    });

    it('com dados fica pronto', () => {
        expect(
            estadoDaConsulta({ status: 'success', data: [1, 2], error: null }),
        ).toEqual({ tipo: 'pronto', dados: [1, 2] });
    });
});
