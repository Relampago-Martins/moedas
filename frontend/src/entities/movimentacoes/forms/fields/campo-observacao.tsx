'use client';
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Textarea } from '@/shared/ui/textarea';
import { Control, FieldValues, Path } from 'react-hook-form';

type CampoObservacaoProps<T extends FieldValues> = {
    control: Control<T>;
};

/** Descrição livre da movimentação, dentro das Opções avançadas. */
export function CampoObservacao<T extends FieldValues>({
    control,
}: CampoObservacaoProps<T>) {
    return (
        <FormField
            name={'observacao' as Path<T>}
            control={control}
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Descrição</FormLabel>
                    <FormControl>
                        <Textarea
                            {...field}
                            value={field.value ?? ''}
                            rows={2}
                            maxLength={1000}
                            placeholder="Detalhes para lembrar depois"
                        />
                    </FormControl>
                    <FormMessage></FormMessage>
                </FormItem>
            )}
        />
    );
}
