'use client';
import { toContaBancariaForm } from '@/features/conta-bancaria/lib/to-conta-bancaria-form';
import { useFluxo } from '@/shared/lib/fluxos';
import { DialogOrDrawer } from '@/shared/ui/custom/dialog-drawer';
import { DespesaSchema } from '@/types/models/despesa';
import { ReceitaSchema } from '@/types/models/receita';
import { useMemo } from 'react';
import { FormInvestimento } from '../../../entities/movimentacoes/forms/form-investimento';
import { FormTransferencia } from '../../../entities/movimentacoes/forms/form-transferencia';
import { Stepper, StepperContent } from '../../../entities/stepper/ui/stepper';
import '../lib/fluxo-nova-movimentacao';
import { useModalNovoStore } from '../lib/modal-novo-store';
import { StepFormDespesa } from './steps/step-form-despesa';
import { StepFormReceita } from './steps/step-form-receita';
import { StepListaCategorias } from './steps/step-lista-categorias';
import { StepMenu } from './steps/step-menu';
import { StepSelectContaBancaria } from './steps/step-select-conta-bancaria';
import { StepSelectDate } from './steps/step-select-date';

export type ModalNovoSteps =
    | 'menu'
    | 'gasto'
    | 'receita'
    | 'transferencia'
    | 'investimento'
    | 'lista-categorias'
    | 'lista-categorias-receita'
    | 'calendario';

/**
 *
 * TODO: Transformar o conteúdo deste componente em um dynamic import (lazy load)
 * para melhorar a performance da aplicação.
 */
export function ModalNovo() {
    const {
        defaultStep,
        isOpen,
        onOpenChange,
        setDefaultStep,
        origemId,
        abrir,
        valoresIniciais,
    } = useModalNovoStore((state) => state);

    // Outros fluxos (ex.: o detalhe da conta) abrem o Novo direto num
    // formulário, sem conhecer este componente.
    const { concluir } = useFluxo('nova-movimentacao', {
        aberto: isOpen,
        abrir: ({ tipo, contaBancaria }) =>
            abrir(null, { name: tipo, level: 1 }, { contaBancaria }),
        fechar: () => onOpenChange(false),
    });
    const salvou = () => {
        concluir();
        onOpenChange(false);
    };

    // Memorizado: o formulário se reseta quando `formValues` muda.
    const valoresForm = useMemo(() => {
        const contaBancaria = toContaBancariaForm(
            valoresIniciais?.contaBancaria,
        );
        return contaBancaria ? { contaBancaria } : undefined;
    }, [valoresIniciais]);

    return (
        <DialogOrDrawer
            open={isOpen}
            originId={origemId}
            onOpenChange={(v) => {
                if (!v) {
                    setDefaultStep({ name: 'menu', level: 0 });
                }
                onOpenChange(v);
            }}
            className="overflow-hidden md:w-auto md:min-w-[20rem]"
        >
            <Stepper defaultValue={defaultStep}>
                <StepMenu value="menu" level={0} />
                <StepFormDespesa
                    step={{ name: 'gasto', level: 1 }}
                    formValues={valoresForm as DespesaSchema | undefined}
                    onSucess={salvou}
                />
                <StepFormReceita
                    step={{ name: 'receita', level: 1 }}
                    formValues={valoresForm as ReceitaSchema | undefined}
                    onSucess={salvou}
                />
                <StepperContent value="transferencia" level={1}>
                    <FormTransferencia />
                </StepperContent>
                <StepperContent value="investimento" level={1}>
                    <FormInvestimento />
                </StepperContent>
                <StepperContent
                    value="lista-categorias"
                    level={2}
                    className="md:w-100"
                >
                    <StepListaCategorias />
                </StepperContent>
                <StepperContent
                    value="lista-categorias-receita"
                    level={2}
                    className="md:w-100"
                >
                    <StepListaCategorias tipoCategoria="R" />
                </StepperContent>

                <StepSelectDate />
                <StepSelectContaBancaria />
            </Stepper>
        </DialogOrDrawer>
    );
}
