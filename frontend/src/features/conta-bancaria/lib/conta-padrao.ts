import { ContaBancariaPreview } from '@/types/models/conta-bancaria';
import { CriarContaBancariaSchema } from './conta-bancaria.schema';
import { toContaBancariaForm } from './to-conta-bancaria-form';

type ValoresMovimentacao = {
    id?: number;
    contaBancaria?: CriarContaBancariaSchema;
};

/**
 * A conta que o formulário de movimentação mostra ao abrir: a que já veio nos
 * valores (edição ou cópia) ou, numa movimentação nova, a conta principal.
 */
export function contaPadrao(
    values: ValoresMovimentacao | undefined,
    contaPrincipal: ContaBancariaPreview | undefined,
): CriarContaBancariaSchema | undefined {
    if (values?.contaBancaria) return values.contaBancaria;
    if (values?.id !== undefined) return undefined;
    return toContaBancariaForm(contaPrincipal);
}
