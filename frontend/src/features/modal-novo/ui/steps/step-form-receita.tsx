'use client';
import { CampoObservacao } from '@/entities/movimentacoes/forms/fields/campo-observacao';
import { FormReceita } from '@/entities/movimentacoes/forms/form-receita';
import { StepObject } from '@/entities/stepper/lib/types';
import { toContaBancariaForm } from '@/features/conta-bancaria/lib/to-conta-bancaria-form';
import { contaPadrao } from '@/features/conta-bancaria/lib/conta-padrao';
import { useContaPrincipal } from '@/features/conta-bancaria/lib/use-contas-bancarias';
import { receita } from '@/shared/lib/forms';
import { toISODate } from '@/shared/lib/utils';
import { ContaBancariaPreview } from '@/types/models/conta-bancaria';
import { ReceitaSchema } from '@/types/models/receita';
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

/** Receita nova nasce na conta principal; a conta muda no próprio formulário. */
function comPadroes(
    values: Partial<ReceitaSchema> | undefined,
    contaPrincipal: ContaBancariaPreview | undefined,
) {
    return {
        ...values,
        contaBancaria: contaPadrao(values, contaPrincipal),
    } as ReceitaSchema;
}

type StepFormReceitaProps = {
    step: StepObject<string>;
    formValues?: ReceitaSchema;
    onSucess?: () => void;
};

export function StepFormReceita({
    step,
    formValues,
    onSucess,
}: StepFormReceitaProps) {
    const { previous, goToStep, events, hasPrevious } = useStepper();
    // um nome por formulário: editar e copiar convivem no mesmo Stepper
    const stepOpcoes = { name: `${step.name}-opcoes`, level: step.level + 1 };
    const contaPrincipal = useContaPrincipal();
    const form = useForm<ReceitaSchema>({
        resolver: zodResolver(receita),
        defaultValues: comPadroes(formValues, contaPrincipal),
    });
    const emptyForm = {
        valor: 0,
        descricao: '',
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
        if (form.getValues('id') === undefined) {
            form.reset(comPadroes(formValues, contaPrincipal));
        }
    }, [formValues]);

    useEffect(() => {
        // as contas podem chegar depois do formulário abrir
        const conta = contaPadrao(form.getValues(), contaPrincipal);
        if (conta && !form.getValues('contaBancaria')) {
            form.setValue('contaBancaria', conta);
        }
    }, [contaPrincipal?.id]);

    return (
        <>
            <StepperContent value={step.name} level={step.level}>
                <HeaderTipoMovimentacao tipo="receita">
                    <DialogOrDrawerHeader
                        titleClassName="mb-0 text-current"
                        withBackButton={hasPrevious}
                        title={
                            <span className="flex items-center gap-2 text-xl">
                                <i className="ph-bold ph-trend-up" />
                                {formValues?.id
                                    ? 'Editar Receita'
                                    : 'Criar Receita'}
                            </span>
                        }
                        onBack={() => {
                            form.reset(
                                comPadroes(
                                    formValues ?? emptyForm,
                                    contaPrincipal,
                                ),
                            );
                            previous();
                        }}
                    />
                </HeaderTipoMovimentacao>
                <FormReceita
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
                    <CampoObservacao control={form.control} />
                </Form>
            </StepOpcoesAvancadas>
        </>
    );
}
