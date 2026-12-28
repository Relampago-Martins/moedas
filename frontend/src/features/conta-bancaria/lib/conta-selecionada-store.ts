import { create } from 'zustand';

type ContaSelecionadaStore = {
    id?: number;
    selecionar: (id?: number) => void;
};

/**
 * A conta aberta no detalhe do modal de contas.
 *
 * O passo do detalhe só monta depois do clique na conta, então ele perdia o
 * evento `onSelectContaBancaria` e mostrava "sem conta" em vez do skeleton.
 * Guardar aqui deixa o id pronto quando o passo monta.
 */
export const useContaSelecionada = create<ContaSelecionadaStore>((set) => ({
    id: undefined,
    selecionar: (id) => set({ id }),
}));
