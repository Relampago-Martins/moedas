import { ContaBancariaPreview } from '@/types/models/conta-bancaria';

/** Valores que o formulário do modal Novo já abre preenchidos. */
export type ValoresIniciaisNovo = {
    contaBancaria?: ContaBancariaPreview;
};

/** Parâmetros para outro fluxo abrir o modal Novo já num formulário. */
export type FluxoNovaMovimentacaoParams = {
    tipo: 'gasto' | 'receita';
    /** Conta que já vem escolhida, no lugar da conta principal. */
    contaBancaria?: ContaBancariaPreview;
};

declare module '@/shared/lib/fluxos' {
    interface FluxoMap {
        'nova-movimentacao': FluxoNovaMovimentacaoParams;
    }
}
