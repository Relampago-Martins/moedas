import { Despesa } from '@/types/models/despesa';
import { Receita } from '@/types/models/receita';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toDespesaCopia, toReceitaCopia } from './copia';

const categoria = {
    sigla: 'ali',
    nome: 'Alimentação',
    cor: '#f00',
    icone: 'ph-fork-knife',
    tipo: 'D' as const,
};
const conta = {
    id: 3,
    apelido: 'Nubank',
    banco: { id: 1, nome: 'Nubank', foto: null },
    saldo: '100.00',
    ativo: true,
    principal: false,
    criado_em: '2026-01-01',
};

const despesa = {
    id: 42,
    descricao: 'Mercado',
    valor: '153.90',
    data: '2026-11-03',
    user: 1,
    categoria,
    conta_bancaria: conta,
    forma_pagamento: { sigla: 'pix', nome: 'Pix' },
    pago: false,
    observacao: 'Dividido com a Bia',
} as unknown as Despesa;

describe('copia', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 24, 22, 30));
    });
    afterEach(() => vi.useRealTimers());

    it('copia a despesa sem id, com a data de hoje e o resto igual', () => {
        const copia = toDespesaCopia(despesa);

        expect(copia).not.toHaveProperty('id');
        expect(copia).not.toHaveProperty('pago');
        expect(copia).toMatchObject({
            descricao: 'Mercado',
            valor: 153.9,
            categoria,
            forma_pagamento: 'pix',
            observacao: 'Dividido com a Bia',
            data: '2026-12-24',
        });
        expect(copia.contaBancaria).toMatchObject({ id: 3, saldo: 100 });
    });

    it('copia a receita sem id e sem conta quando a original não tem', () => {
        const receita = {
            ...despesa,
            conta_bancaria: undefined,
        } as unknown as Receita;

        const copia = toReceitaCopia(receita);

        expect(copia).not.toHaveProperty('id');
        expect(copia.contaBancaria).toBeUndefined();
        expect(copia).toMatchObject({ valor: 153.9, data: '2026-12-24' });
    });
});
