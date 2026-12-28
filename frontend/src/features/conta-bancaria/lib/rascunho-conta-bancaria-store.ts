import { Banco } from '@/types/models/banco';
import { create } from 'zustand';

type Rascunho = {
    saldo: number;
    apelido: string;
    banco?: Banco;
    /** `undefined`: ainda não mexeu no switch, vale o padrão. */
    principal?: boolean;
};

type RascunhoContaBancariaStore = Rascunho & {
    atualizar: (campos: Partial<Rascunho>) => void;
    limpar: () => void;
};

const VAZIO: Rascunho = {
    saldo: 0,
    apelido: '',
    banco: undefined,
    principal: undefined,
};

/**
 * O que já foi preenchido no cadastro de conta bancária.
 *
 * O passo do formulário sai da tela enquanto a lista de bancos está aberta, e
 * perderia o que foi digitado. Guardar aqui faz o banco escolhido e os outros
 * campos estarem lá na volta.
 */
export const useRascunhoContaBancaria = create<RascunhoContaBancariaStore>(
    (set) => ({
        ...VAZIO,
        atualizar: (campos) => set(campos),
        limpar: () => set(VAZIO),
    }),
);
