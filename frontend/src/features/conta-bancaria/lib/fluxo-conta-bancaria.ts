import { StepObject } from '@/entities/stepper/lib/types';
import { create } from 'zustand';

/** Parâmetros para outro fluxo reabrir o modal de contas. */
export type FluxoContaBancariaParams = {
    /** Abre direto no detalhe desta conta; sem ela, na lista de contas. */
    contaId?: number;
};

declare module '@/shared/lib/fluxos' {
    interface FluxoMap {
        'conta-bancaria': FluxoContaBancariaParams;
    }
}

export const PASSO_SALDO_E_CONTAS: StepObject = {
    name: 'saldo-e-contas',
    level: 0,
};
export const PASSO_DETALHE_CONTA: StepObject = {
    name: 'detalhe-conta-bancaria',
    level: 1,
};

type PassoInicialContasStore = {
    passo: StepObject;
    definir: (passo: StepObject) => void;
};

/**
 * Passo em que o modal de contas abre. O Stepper monta de novo a cada
 * abertura, então quem reabre o modal (ex.: a volta de uma despesa) escolhe
 * aqui onde ele começa.
 */
export const usePassoInicialContas = create<PassoInicialContasStore>((set) => ({
    passo: PASSO_SALDO_E_CONTAS,
    definir: (passo) => set({ passo }),
}));
