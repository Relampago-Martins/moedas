'use client';

import { useStepper } from '@/entities/stepper/ui/stepper';
import { createContaBancaria } from '@/shared/api/endpoints/conta-bancaria-cli';
import { Button } from '@/shared/ui/button';
import { CurrencyInput } from '@/shared/ui/currency';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import { Switch } from '@/shared/ui/switch';
import { ContaBancariaPreview } from '@/types/models/conta-bancaria';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
    CONTAS_BANCARIAS_QUERY_KEY,
    useContasBancarias,
} from '@/features/conta-bancaria/lib/use-contas-bancarias';
import { useQueryClient } from '@tanstack/react-query';
import { useContaSelecionada } from '../../../lib/conta-selecionada-store';
import { useRascunhoContaBancaria } from '../../../lib/rascunho-conta-bancaria-store';
import { SelectBancos } from '../../../../dashboard/card-saldo/ui/modal/select-bancos';
import {
    criarContaBancariaSchema,
    CriarContaBancariaSchema,
} from '../../../lib/conta-bancaria.schema';

type Props = {
    contaBancaria?: ContaBancariaPreview | null;
};

export function CriarContaBancaria({ contaBancaria }: Props) {
    const firstIputRef = useRef<HTMLInputElement>(null);
    const { goToStep, events } = useStepper();
    const queryClient = useQueryClient();
    // Este passo sai da tela enquanto a lista de bancos está aberta: o que foi
    // preenchido e o banco escolhido lá voltam do rascunho.
    const rascunho = useRascunhoContaBancaria();
    const selecionarConta = useContaSelecionada((s) => s.selecionar);
    const { data: contas } = useContasBancarias();
    // A primeira conta é sempre a principal (a API garante): o switch fica
    // ligado e travado. Nas outras, começa desligado.
    const primeiraConta = (contas?.length ?? 0) === 0;
    const form = useForm<CriarContaBancariaSchema>({
        resolver: zodResolver(criarContaBancariaSchema),
        defaultValues: {
            id: undefined,
            banco: rascunho.banco
                ? { ...rascunho.banco, foto: rascunho.banco.foto || '' }
                : undefined,
            saldo: rascunho.saldo,
            apelido: rascunho.apelido,
            principal: rascunho.principal ?? false,
        },
    });

    useEffect(() => {
        const { unsubscribe } = form.watch(({ saldo, apelido, principal }) => {
            useRascunhoContaBancaria.getState().atualizar({
                saldo: saldo ?? 0,
                apelido: apelido ?? '',
                principal,
            });
        });
        return unsubscribe;
    }, [form]);

    useEffect(() => {
        if (contaBancaria) {
            form.reset({
                id: contaBancaria.id,
                banco: {
                    ...contaBancaria.banco,
                    foto: contaBancaria.banco.foto || '',
                },
                saldo: parseFloat(contaBancaria.saldo),
                apelido: contaBancaria.apelido,
                principal: contaBancaria.principal,
            });
        }
    }, [contaBancaria]);

    useEffect(() => {
        setTimeout(() => {
            firstIputRef.current?.focus();
        }, 450);
    }, []);

    const onSubmit = async (data: CriarContaBancariaSchema) => {
        createContaBancaria({
            banco: data.banco.id,
            saldo: data.saldo.toString(),
            apelido: data.apelido,
            // Se outra conta era a principal, a API tira a marca dela.
            principal: primeiraConta || data.principal,
        })
            .then((resp) => {
                if ([200, 201].includes(resp.status)) {
                    rascunho.limpar();
                    // a primeira conta já nasce principal
                    queryClient.invalidateQueries({
                        queryKey: CONTAS_BANCARIAS_QUERY_KEY,
                    });
                    selecionarConta((resp.data as ContaBancariaPreview).id);
                    goToStep({
                        name: 'detalhe-conta-bancaria',
                        level: 1,
                    });

                    events.submit(
                        'onSelectContaBancaria',
                        resp.data as ContaBancariaPreview,
                    );
                    toast.success(`Conta bancária criada com sucesso!`, {
                        duration: 4000,
                    });
                } else {
                    toast.error(
                        'Erro ao criar conta bancária, tente novamente mais tarde',
                        {
                            duration: 4000,
                        },
                    );
                }
            })
            .catch((error) => {
                alert(`Erro ao criar conta bancária: ${error.message}`); // Exibir mensagem de erro
            });
    };
    const bancoEscolhido = form.watch('banco');

    return (
        <Form {...form}>
            <form
                className="flex flex-col gap-4"
                onSubmit={form.handleSubmit(onSubmit, console.error)}
            >
                <FormField
                    control={form.control}
                    name="banco"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Banco</FormLabel>
                            <FormControl>
                                <SelectBancos value={field.value} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="saldo"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Saldo de hoje</FormLabel>
                            <FormControl>
                                <CurrencyInput
                                    {...field}
                                    ref={firstIputRef}
                                    placeholder="R$ 0,00"
                                    permitirNegativo
                                />
                            </FormControl>
                            <FormDescription>
                                Quanto tem na conta agora. No cheque especial,
                                toque em ± para deixar negativo.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="apelido"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                Apelido{' '}
                                <span className="font-normal text-muted-foreground">
                                    (opcional)
                                </span>
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder={
                                        bancoEscolhido?.abreviacao ??
                                        'Ex.: Salário, Reserva'
                                    }
                                    {...field}
                                />
                            </FormControl>
                            <FormDescription>
                                Sem apelido, a conta fica com o nome do banco.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="principal"
                    render={({ field }) => (
                        <FormItem className="flex-row items-center justify-between gap-4 rounded-md border border-input px-3 py-2">
                            <div className="flex flex-col gap-0.5">
                                <FormLabel>Conta principal</FormLabel>
                                <span className="text-xs text-muted-foreground">
                                    {primeiraConta
                                        ? 'A primeira conta já é a principal'
                                        : 'Já vem escolhida nas novas despesas e receitas'}
                                </span>
                            </div>
                            <FormControl>
                                <Switch
                                    checked={primeiraConta || field.value}
                                    onCheckedChange={field.onChange}
                                    disabled={primeiraConta}
                                    className="data-[state=checked]:bg-primary"
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />

                <Button className="w-full">Salvar</Button>
            </form>
        </Form>
    );
}
