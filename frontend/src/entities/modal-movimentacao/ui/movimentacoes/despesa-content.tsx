'use client';
import { Stepper, StepperContent } from '@/entities/stepper/ui/stepper';
import { toContaBancariaForm } from '@/features/conta-bancaria/lib/to-conta-bancaria-form';
import { StepFormDespesa } from '@/features/modal-novo/ui/steps/step-form-despesa';
import { StepListaCategorias } from '@/features/modal-novo/ui/steps/step-lista-categorias';
import { StepSelectContaBancaria } from '@/features/modal-novo/ui/steps/step-select-conta-bancaria';
import { StepSelectDate } from '@/features/modal-novo/ui/steps/step-select-date';
import { deleteDespesa, getDespesa } from '@/shared/api/endpoints/despesa-cli';
import { useEvent } from '@/shared/lib/use-event';
import { Despesa, DespesaSchema } from '@/types/models/despesa';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { toDespesaCopia } from '../../lib/copia';
import { useMovimentacaoContext } from '../../lib/use-movimentacao-context';
import { ExcluirMovimentacao } from '../excluir-movimentacao';
import { DespesaDetail } from './despesa-detail';

type DespesaContentProps = {
    id: number;
};

export function DespesaContent({ id }: DespesaContentProps) {
    const { setMovimentacaoSelecionada } = useMovimentacaoContext();
    const event = useEvent();

    const [despesa, setDespesa] = useState<Despesa>();
    const copia = useMemo(
        () => (despesa ? toDespesaCopia(despesa) : undefined),
        [despesa],
    );

    const getSetDespesa = useCallback(async (id: number) => {
        return await getDespesa(id).then((despesa) => {
            setDespesa(despesa);
        });
    }, []);
    useEffect(() => {
        getSetDespesa(id);
    }, [id]);

    return (
        <Stepper defaultValue={{ name: 'detail', level: 0 }}>
            <DespesaDetail despesa={despesa} />
            <StepFormDespesa
                step={{ name: 'editar', level: 1 }}
                onSucess={() => getSetDespesa(id)}
                formValues={
                    {
                        ...despesa,
                        contaBancaria: toContaBancariaForm(
                            despesa?.conta_bancaria,
                        ),
                        forma_pagamento: despesa?.forma_pagamento.sigla,
                        evento: despesa?.evento?.id ?? null,
                        valor: Number(despesa?.valor.toString()),
                    } as DespesaSchema
                }
            />
            <StepFormDespesa
                step={{ name: 'copiar', level: 1 }}
                formValues={copia}
                onSucess={() => setMovimentacaoSelecionada(undefined)}
            />
            <StepperContent value="excluir" level={1}>
                <ExcluirMovimentacao
                    tipoMovimentacao={'despesa'}
                    id={id}
                    ondDelete={() => {
                        deleteDespesa(id);
                        setMovimentacaoSelecionada(undefined);
                    }}
                    stepBack={{ name: 'detail', level: 0 }}
                />
            </StepperContent>
            <StepperContent
                value="lista-categorias"
                level={2}
                className="md:w-100"
            >
                <StepListaCategorias />
            </StepperContent>

            <StepSelectDate />
            <StepSelectContaBancaria />
        </Stepper>
    );
}
