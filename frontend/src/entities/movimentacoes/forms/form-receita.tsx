'use client';
import {
    atualizaReceita,
    criaReceita,
} from '@/shared/api/endpoints/receita-cli';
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
import { ReceitaSchema } from '@/types/models/receita';
import { useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';
import { getNomeReceitaAleatoria } from '../../../features/modal-novo/lib/utils';
import { BotaoOpcoesAvancadas } from './fields/opcoes-avancadas';
import { SelectCategoria } from './fields/select-categoria';
import { SelectContaBancaria } from './fields/select-conta-bancaria';
import { SelectDate } from './fields/select-date';
import { resumoOpcoesAvancadas } from './lib/opcoes-avancadas';

type FormReceitaProps = {
    formState: UseFormReturn<ReceitaSchema>;
    onSucess: () => void;
    /** Abre o passo de Opções avançadas (descrição). */
    onOpcoesAvancadas: () => void;
};

export function FormReceita({
    formState: form,
    onSucess,
    onOpcoesAvancadas,
}: FormReceitaProps) {
    const randomName = useMemo(() => getNomeReceitaAleatoria(), []);
    const queryClient = useQueryClient();
    const formId = useMemo(() => form.getValues('id'), [form]);
    const observacao = form.watch('observacao');

    const onSubmit = async (data: ReceitaSchema) => {
        const resp = formId
            ? await atualizaReceita(formId, data)
            : await criaReceita(data);
        if ([200, 201].includes(resp.status)) {
            queryClient.invalidateQueries({ queryKey: ['movimentacoes'] });
            toast.success(`Receita '${data.descricao}' criada com sucesso!`, {
                duration: 4000,
            });
            onSucess();
        } else {
            console.error(resp);
            toast.error('Erro ao criar receita, tente novamente mais tarde');
        }
    };

    return (
        <Form {...form}>
            <form
                className="flex flex-col gap-5"
                onSubmit={form.handleSubmit(onSubmit, console.error)}
            >
                <FormField
                    name="valor"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem>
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
                        <FormItem>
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
                <div className="grid grid-cols-2 gap-3">
                    <FormField
                        name="categoria"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Categoria</FormLabel>
                                <FormControl>
                                    <SelectCategoria tipo="R" {...field} />
                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    />
                    <FormField
                        name="data"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Data</FormLabel>
                                <FormControl>
                                    <SelectDate {...field} />
                                </FormControl>
                                <FormMessage></FormMessage>
                            </FormItem>
                        )}
                    />
                </div>
                <BotaoOpcoesAvancadas
                    resumo={resumoOpcoesAvancadas({ observacao })}
                    onClick={onOpcoesAvancadas}
                />
                <Button type="submit">Salvar</Button>
            </form>
        </Form>
    );
}
