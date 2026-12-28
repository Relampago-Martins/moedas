import { cn } from '@/shared/lib/utils';
import React, { HTMLProps, useState } from 'react';

type CurrencyInputProps = HTMLProps<HTMLInputElement> & {
    value: number;
    onChange: (value: number) => void;
    /**
     * Aceita valor negativo: digitar "-" troca o sinal, e um botão "±" faz o
     * mesmo no celular, onde o teclado numérico não tem "-".
     */
    permitirNegativo?: boolean;
};

const DENOMINADOR_DECIMAL = 100;
const formatador = new Intl.NumberFormat('pt-BR', {
    currency: 'BRL',
    minimumFractionDigits: 2,
});

function exibir(valor: number) {
    const texto = `R$ ${formatador.format(Math.abs(valor))}`;
    return valor < 0 ? `-${texto}` : texto;
}

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
    (
        { className, onChange, value = 0, permitirNegativo = false, ...props },
        ref,
    ) => {
        const [displayValue, setDisplayValue] = useState<string>(exibir(value));

        const atualizar = (novo: number) => {
            setDisplayValue(exibir(novo));
            onChange(novo);
        };

        const handleChange = (event: React.FormEvent<HTMLInputElement>) => {
            const texto = event.currentTarget.value;
            // Remove todos os caracteres não numéricos; campo apagado vira 0
            const centavos = parseFloat(texto.replace(/\D/g, '')) || 0;
            const negativo = permitirNegativo && texto.includes('-');
            const valor = centavos / DENOMINADOR_DECIMAL;
            atualizar(negativo && valor !== 0 ? -valor : valor);
        };

        const input = (
            <input
                className={cn(
                    `h-9 w-full rounded-none border-b border-primary bg-transparent py-1 text-2xl focus:outline-hidden`,
                    className,
                )}
                inputMode="numeric"
                value={displayValue}
                onInput={handleChange}
                ref={ref}
                {...props}
            />
        );

        return (
            <>
                {permitirNegativo ? (
                    <div className="flex items-end gap-2">
                        {input}
                        <button
                            type="button"
                            aria-label={
                                value < 0
                                    ? 'Deixar o valor positivo'
                                    : 'Deixar o valor negativo'
                            }
                            aria-pressed={value < 0}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-lg text-muted-foreground aria-pressed:border-destructive-foreground aria-pressed:text-destructive-foreground"
                            onClick={() => atualizar(-value)}
                        >
                            ±
                        </button>
                    </div>
                ) : (
                    input
                )}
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
