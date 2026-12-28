'use client';
import { CampoFormaPagamento } from '@/entities/movimentacoes/forms/fields/campo-forma-pagamento';
import { CampoObservacao } from '@/entities/movimentacoes/forms/fields/campo-observacao';
import { CampoPago } from '@/entities/movimentacoes/forms/fields/campo-pago';
import { FORMA_PAGAMENTO_PADRAO } from '@/entities/movimentacoes/forms/fields/formas-pag';
import { FormDespesa } from '@/entities/movimentacoes/forms/form-despesa';
import { StepObject } from '@/entities/stepper/lib/types';
import { toContaBancariaForm } from '@/features/conta-bancaria/lib/to-conta-bancaria-form';
import { despesa } from '@/shared/lib/forms';
import { toISODate } from '@/shared/lib/utils';
import { DespesaSchema } from '@/types/models/despesa';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    StepperContent,
    useStepper,
} from '../../../../entities/stepper/ui/stepper';
import { HeaderTipoMovimentacao } from '../header-tipo-movimentacao';
import { DialogOrDrawerHeader } from '../step-header';
import { StepOpcoesAvancadas } from './step-opcoes-avancadas';
import { Form } from '@/shared/ui/form';

/** Despesa nova nasce paga e no débito; os dois mudam nas Opções avançadas. */
function comPadroes(values?: DespesaSchema) {
    return {
        ...values,
        forma_pagamento: values?.forma_pagamento || FORMA_PAGAMENTO_PADRAO,
        pago: values?.pago ?? true,
    } as DespesaSchema;
}

type StepFormDespesaProps = {
    step: StepObject<string>;
    formValues?: DespesaSchema;
    onSucess?: () => void;
};

export function StepFormDespesa({
    step,
    formValues,
    onSucess,
}: StepFormDespesaProps) {
    const { previous, goToStep, events, hasPrevious } = useStepper();
    // um nome por formulário: editar e copiar convivem no mesmo Stepper
    const stepOpcoes = { name: `${step.name}-opcoes`, level: step.level + 1 };
    const form = useForm<DespesaSchema>({
        resolver: zodResolver(despesa),
        defaultValues: comPadroes(formValues),
    });
    const emptyForm = {
        descricao: '',
        valor: 0,
        forma_pagamento: FORMA_PAGAMENTO_PADRAO,
        pago: true,
    };

    useEffect(() => {
        events.subscribe('onSelectCategoria', (categoria) => {
            form.setValue('categoria', categoria);
        });
        events.subscribe('onSelectDate', (date) => {
            form.setValue('data', toISODate(date));
        });
        events.subscribe('onSelectContaBancaria', (contaBancaria) => {
            const conta = toContaBancariaForm(contaBancaria);
            if (conta) form.setValue('contaBancaria', conta);
        });
    }, []);

    useEffect(() => {
        // usado para resetar o form quando o usuário volta para o passo anterior
        if (form.getValues('id') === undefined) {
            form.reset(comPadroes(formValues));
        }
    }, [formValues]);

    return (
        <>
            <StepperContent value={step.name} level={step.level}>
                <HeaderTipoMovimentacao tipo="despesa">
                    <DialogOrDrawerHeader
                        titleClassName="mb-0 text-current"
                        withBackButton={hasPrevious}
                        title={
                            <span className="flex items-center gap-2 text-xl">
                                <i className="ph-bold ph-trend-down" />

                                {formValues?.id
                                    ? 'Editar Despesa'
                                    : 'Criar Despesa'}
                            </span>
                        }
                        onBack={() => {
                            form.reset(
                                formValues ? comPadroes(formValues) : emptyForm,
                            );
                            previous();
                        }}
                    />
                </HeaderTipoMovimentacao>
                <FormDespesa
                    formState={form}
                    onOpcoesAvancadas={() => goToStep(stepOpcoes)}
                    onSucess={() => {
                        onSucess?.();
                        setTimeout(() => previous(), 100);
                    }}
                />
            </StepperContent>
            <StepOpcoesAvancadas step={stepOpcoes}>
                <Form {...form}>
                    <CampoFormaPagamento control={form.control} />
                    <CampoPago control={form.control} />
                    <CampoObservacao control={form.control} />
                </Form>
            </StepOpcoesAvancadas>
        </>
    );
}
