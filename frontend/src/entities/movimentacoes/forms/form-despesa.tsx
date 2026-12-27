'use client';
import {
    atualizaDespesa,
    criaDespesa,
} from '@/shared/api/endpoints/despesa-cli';
import { Button } from '@/shared/ui/button';
import { CurrencyInput } from '@/shared/ui/currency';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import { DespesaSchema } from '@/types/models/despesa';
import { useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';
import { getNomeDespesaAleatoria } from '../../../features/modal-novo/lib/utils';
import { CampoObservacao } from './fields/campo-observacao';
import { CampoPago } from './fields/campo-pago';
import { OpcoesAvancadas } from './fields/opcoes-avancadas';
import { SelectCategoria } from './fields/select-categoria';
import { SelectContaBancaria } from './fields/select-conta-bancaria';
import { SelectDate } from './fields/select-date';
import { SelectFormaPagamento } from './fields/select-forma-pagamento';
import { resumoOpcoesAvancadas } from './lib/opcoes-avancadas';

type FormDespesaProps = {
    onSucess?: () => void;
    formState: UseFormReturn<DespesaSchema>;
};

export function FormDespesa({ onSucess, formState: form }: FormDespesaProps) {
    const randomName = useMemo(() => getNomeDespesaAleatoria(), []);
    const queryClient = useQueryClient();
    const formId = useMemo(() => form.getValues('id'), [form]);
    const [observacao, pago] = form.watch(['observacao', 'pago']);

    const onSubmit = async (data: DespesaSchema) => {
        const resp = formId
            ? await atualizaDespesa(formId, data)
            : await criaDespesa(data);
        if ([200, 201].includes(resp.status)) {
            queryClient.invalidateQueries({ queryKey: ['movimentacoes'] });
            toast.success(
                `Despesa '${data.descricao}' ${formId ? 'atualizada' : 'criada'}
                 com sucesso!`,
                {
                    duration: 4000,
                },
            );
            onSucess?.();
        } else if (resp.status === 400) {
            toast.error('Erro ao criar despesa, tente novamente mais tarde');
        }
    };

    return (
        <Form {...form}>
            <form
                className="grid grid-cols-2 gap-x-3 gap-y-5"
                onSubmit={form.handleSubmit(onSubmit, console.error)}
            >
                <FormField
                    name="valor"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem className="col-span-2">
                            <FormLabel>Valor</FormLabel>
                            <FormControl>
                                <CurrencyInput
                                    {...field}
                                    placeholder="R$ 0,00"
                                />
                            </FormControl>
                            <FormMessage></FormMessage>
                        </FormItem>
                    )}
                />
                <FormField
                    name="descricao"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem className="col-span-2">
                            <FormLabel>Nome</FormLabel>
                            <FormControl>
                                <Input
                                    {...field}
                                    placeholder={`ex: ${randomName}`}
                                />
                            </FormControl>
                            <FormMessage></FormMessage>
                        </FormItem>
                    )}
                />
                <FormField
                    name="categoria"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem className="col-span-1">
                            <FormLabel>Categoria</FormLabel>
                            <FormControl>
                                <SelectCategoria {...field} />
                            </FormControl>
                            <FormMessage></FormMessage>
                        </FormItem>
                    )}
                />

                <FormField
                    name="data"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem className="col-span-1">
                            <FormLabel>Data</FormLabel>
                            <FormControl>
                                <SelectDate {...field} />
                            </FormControl>
                            <FormMessage></FormMessage>
                        </FormItem>
                    )}
                />

                <FormField
                    name="contaBancaria"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem className="col-span-2">
                            <FormLabel>Conta Bancária</FormLabel>
                            <FormControl>
                                <SelectContaBancaria {...field} />
                            </FormControl>
                            <FormMessage></FormMessage>
                        </FormItem>
                    )}
                />

                <FormField
                    name="forma_pagamento"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem className="col-span-2">
                            <FormLabel>Forma de Pagamento</FormLabel>
                            <FormControl>
                                <SelectFormaPagamento {...field} />
                            </FormControl>
                            <FormMessage></FormMessage>
                        </FormItem>
                    )}
                />
                <OpcoesAvancadas
                    className="col-span-2"
                    resumo={resumoOpcoesAvancadas({ observacao, pago })}
                >
                    <CampoPago control={form.control} />
                    <CampoObservacao control={form.control} />
                </OpcoesAvancadas>
                <Button type="submit" className="col-span-2">
                    Salvar
                </Button>
            </form>
        </Form>
    );
}
