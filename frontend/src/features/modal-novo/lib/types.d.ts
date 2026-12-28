import { StepObject } from "@/entities/stepper/lib/types";
import { ValoresIniciaisNovo } from "./fluxo-nova-movimentacao";

export type ModalNovoStore = {
    isOpen: boolean;
    onOpenChange: (newState: boolean, afterModalClose?: () => void) => void;
    defaultStep: StepObject;
    setDefaultStep: (step: StepObject) => void;
    /**
     * `id` do botão de onde o modal saiu, para o morph botão → modal no
     * desktop. Fica guardado depois de fechar, para o modal voltar a ele.
     */
    origemId?: string;
    /**
     * Abre o modal, opcionalmente já em um passo. Com `origemId` ele sai do
     * botão (expandable); com `null` entra simples, em escala e opacidade.
     */
    abrir: (
        origemId: string | null,
        defaultStep?: StepObject,
        valoresIniciais?: ValoresIniciaisNovo,
    ) => void;
    /** Valores que o formulário já abre preenchidos (ex.: a conta de origem). */
    valoresIniciais?: ValoresIniciaisNovo;
};


export type MovimentacaoName = 'gasto' | 'receita' | 'transferencia' | 'investimento';
export type StepName = 'menu' | MovimentacaoName | 'lista-categorias';