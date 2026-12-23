import { ContaBancariaPreview } from '@/types/models/conta-bancaria';
import { CriarContaBancariaSchema } from './conta-bancaria.schema';

/**
 * Converte a conta que vem da API para o formato do campo `contaBancaria` dos
 * formulários de movimentação. Sem conta (ou conta sem banco), o campo fica vazio.
 */
export function toContaBancariaForm(
    conta?: ContaBancariaPreview | null,
): CriarContaBancariaSchema | undefined {
    if (!conta?.banco) return undefined;

    return {
        ...conta,
        banco: { ...conta.banco, foto: conta.banco.foto || '' },
        saldo: Number(conta.saldo),
    };
}
