'use client';
import { FormControl, FormField, FormItem, FormLabel } from '@/shared/ui/form';
import { Switch } from '@/shared/ui/switch';
import { DespesaSchema } from '@/types/models/despesa';
import { Control } from 'react-hook-form';

type CampoPagoProps = {
    control: Control<DespesaSchema>;
};

/** Se a despesa já foi paga. Sem mexer, ela nasce paga, como antes. */
export function CampoPago({ control }: CampoPagoProps) {
    return (
        <FormField
            name="pago"
            control={control}
            render={({ field }) => (
                <FormItem className="flex-row items-center justify-between gap-4 rounded-md border border-input px-3 py-2">
                    <div className="flex flex-col gap-0.5">
                        <FormLabel>Pago</FormLabel>
                        <span className="text-xs text-muted-foreground">
                            Desligue se ainda vai pagar
                        </span>
                    </div>
                    <FormControl>
                        <Switch
                            checked={field.value ?? true}
                            onCheckedChange={field.onChange}
                            className="data-[state=checked]:bg-primary"
                        />
                    </FormControl>
                </FormItem>
            )}
        />
    );
}
