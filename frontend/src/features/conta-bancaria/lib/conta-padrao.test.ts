import { ContaBancariaPreview } from '@/types/models/conta-bancaria';
import { describe, expect, it } from 'vitest';
import { contaPadrao } from './conta-padrao';
import { toContaBancariaForm } from './to-conta-bancaria-form';

const conta = (id: number, apelido: string): ContaBancariaPreview => ({
    id,
    apelido,
    banco: { id: 1, ispb: '0', nome: 'Nubank', abreviacao: 'Nubank' },
    saldo: '0.00',
    ativo: true,
    principal: id === 1,
    criado_em: '2026-01-01',
});
const principal = conta(1, 'Corrente');
const outra = toContaBancariaForm(conta(2, 'Poupança'));

describe('contaPadrao', () => {
    it('movimentação nova vem com a conta principal', () => {
        expect(contaPadrao(undefined, principal)?.id).toBe(1);
        expect(contaPadrao({}, principal)?.apelido).toBe('Corrente');
    });

    it('mantém a conta que já veio, como numa cópia', () => {
        expect(contaPadrao({ contaBancaria: outra }, principal)?.id).toBe(2);
    });

    it('edição sem conta não ganha a principal escondido', () => {
        expect(contaPadrao({ id: 42 }, principal)).toBeUndefined();
    });

    it('sem contas carregadas o campo fica vazio', () => {
        expect(contaPadrao(undefined, undefined)).toBeUndefined();
    });
});
