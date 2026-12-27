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

    it('mostra não pago e descrição', () => {
        expect(
            resumoOpcoesAvancadas({ pago: false, observacao: 'Dividido' }),
        ).toEqual(['Não pago', 'Com descrição']);
    });
});
