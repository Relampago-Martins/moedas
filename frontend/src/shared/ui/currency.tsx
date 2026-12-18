import { cn } from '@/shared/lib/utils';
import React, { HTMLProps, useState } from 'react';

type CurrencyInputProps = HTMLProps<HTMLInputElement> & {
    value: number;
    onChange: (value: number) => void;
};

const DENOMINADOR_DECIMAL = 100;
const formatador = new Intl.NumberFormat('pt-BR', {
    currency: 'BRL',
    minimumFractionDigits: 2,
});

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
    ({ className, onChange, value = 0, ...props }, ref) => {
        const [displayValue, setDisplayValue] = useState<string>(
            `R$ ${formatador.format(value)}`,
        );

        const handleChange = (event: React.FormEvent<HTMLInputElement>) => {
            // Remove todos os caracteres não numéricos; campo apagado vira 0
            const value =
                parseFloat(
                    event.currentTarget.value
                        .replace('.', '')
                        .replace(',', '')
                        .replace(/\D/g, ''),
                ) || 0;
            const result = formatador.format(value / DENOMINADOR_DECIMAL);
            const valorHidden = result.replaceAll('.', '').replaceAll(',', '.');

            setDisplayValue(`R$ ${result}`);
            onChange(parseFloat(valorHidden));
        };

        return (
            <>
                <input
                    className={cn(
                        `h-9 w-full rounded-none border-b border-primary bg-transparent py-1 text-2xl focus:outline-hidden`,
                        className,
                    )}
                    inputMode="numeric"
                    defaultValue={value}
                    value={displayValue}
                    onInput={handleChange}
                    ref={ref}
                    {...props}
                />
                <input
                    type="hidden"
                    name={props.name}
                    value={value}
                    {...props}
                />
            </>
        );
    },
);

CurrencyInput.displayName = 'CurrencyInput';

export { CurrencyInput };
