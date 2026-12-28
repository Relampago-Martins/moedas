import '@/features/conta-bancaria/lib/fluxo-conta-bancaria';
import { trocarFluxo } from '@/shared/lib/fluxos';
import { ContaBancariaPreview } from '@/types/models/conta-bancaria';

/**
 * Sai do modal de contas para criar uma despesa ou receita já nesta conta.
 * Quando o formulário fecha (salvando ou não), o detalhe da conta volta.
 */
export function novaMovimentacaoDaConta(
    tipo: 'gasto' | 'receita',
    conta: ContaBancariaPreview,
) {
    trocarFluxo({
        de: 'conta-bancaria',
        para: {
            fluxo: 'nova-movimentacao',
            params: { tipo, contaBancaria: conta },
        },
        voltarPara: { fluxo: 'conta-bancaria', params: { contaId: conta.id } },
    });
}
