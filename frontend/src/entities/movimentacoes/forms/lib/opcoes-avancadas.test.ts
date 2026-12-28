import { describe, expect, it } from 'vitest';
import { resumoOpcoesAvancadas } from './opcoes-avancadas';

describe('resumoOpcoesAvancadas', () => {
    it('fica vazio quando nada foge do padrão', () => {
        expect(resumoOpcoesAvancadas({})).toEqual([]);
        expect(resumoOpcoesAvancadas({ pago: true, observacao: '' })).toEqual(
            [],
        );
    });

    it('ignora descrição só com espaços', () => {
        expect(resumoOpcoesAvancadas({ observacao: '   ' })).toEqual([]);
    });

    it('mostra a forma de pagamento só quando não é débito', () => {
        expect(resumoOpcoesAvancadas({ formaPagamento: 'deb' })).toEqual([]);
        expect(
            resumoOpcoesAvancadas({ formaPagamento: 'pix', pago: false }),
        ).toEqual(['Pix', 'Não pago']);
    });

    it('mostra não pago e descrição', () => {
        expect(
            resumoOpcoesAvancadas({ pago: false, observacao: 'Dividido' }),
        ).toEqual(['Não pago', 'Com descrição']);
    });
});
