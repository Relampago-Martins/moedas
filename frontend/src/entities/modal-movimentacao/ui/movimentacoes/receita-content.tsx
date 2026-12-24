'use client';
import { Stepper, StepperContent } from '@/entities/stepper/ui/stepper';
import { toContaBancariaForm } from '@/features/conta-bancaria/lib/to-conta-bancaria-form';
import { StepFormReceita } from '@/features/modal-novo/ui/steps/step-form-receita';
import { StepListaCategorias } from '@/features/modal-novo/ui/steps/step-lista-categorias';
import { StepSelectContaBancaria } from '@/features/modal-novo/ui/steps/step-select-conta-bancaria';
import { StepSelectDate } from '@/features/modal-novo/ui/steps/step-select-date';
import { deleteReceita, getReceita } from '@/shared/api/endpoints/receita-cli';
import { useEvent } from '@/shared/lib/use-event';
import { Receita, ReceitaSchema } from '@/types/models/receita';
import { useEffect, useMemo, useState } from 'react';
import { toReceitaCopia } from '../../lib/copia';
import { useMovimentacaoContext } from '../../lib/use-movimentacao-context';
import { ExcluirMovimentacao } from '../excluir-movimentacao';
import { StepReceitaDetail } from './receita-detail';

type ReceitaContentProps = {
    id: number;
};

export function ReceitaContent({ id }: ReceitaContentProps) {
    const { setMovimentacaoSelecionada } = useMovimentacaoContext();
    const event = useEvent();

    const [receita, setReceita] = useState<Receita>();
    const copia = useMemo(
        () => (receita ? toReceitaCopia(receita) : undefined),
        [receita],
    );
    useEffect(() => {
        getReceita(id).then((receita) => {
            setReceita(receita);
        });
    }, [id]);

    return (
        <Stepper defaultValue={{ name: 'detail', level: 0 }}>
            <StepReceitaDetail receita={receita} />
            <StepFormReceita
                step={{ name: 'editar', level: 1 }}
                formValues={
                    {
                        ...receita,
                        contaBancaria: toContaBancariaForm(
                            receita?.conta_bancaria,
                        ),
                        valor: Number(receita?.valor),
                    } as ReceitaSchema
                }
                onSucess={() =>
                    getReceita(id).then((receita) => {
                        setReceita(receita);
                    })
                }
            />
            <StepFormReceita
                step={{ name: 'copiar', level: 1 }}
                formValues={copia}
                onSucess={() => setMovimentacaoSelecionada(undefined)}
            />
            <StepperContent value="excluir" level={1}>
                <ExcluirMovimentacao
                    tipoMovimentacao={'receita'}
                    id={id}
                    ondDelete={() => {
                        deleteReceita(id);
                        setMovimentacaoSelecionada(undefined);
                    }}
                    stepBack={{ name: 'detail', level: 0 }}
                />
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
    );
}
