'use client';
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { DespesaSchema } from '@/types/models/despesa';
import { Control } from 'react-hook-form';
import { SelectFormaPagamento } from './select-forma-pagamento';

type CampoFormaPagamentoProps = {
    control: Control<DespesaSchema>;
};

/** Forma de pagamento da despesa, dentro das Opções avançadas (padrão: débito). */
export function CampoFormaPagamento({ control }: CampoFormaPagamentoProps) {
    return (
        <FormField
            name="forma_pagamento"
            control={control}
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Forma de Pagamento</FormLabel>
                    <FormControl>
                        <SelectFormaPagamento {...field} />
                    </FormControl>
                    <FormMessage></FormMessage>
                </FormItem>
            )}
        />
    );
}
