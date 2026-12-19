import { z } from 'zod';

const MAXIMO = 99_999_999.99;

export const LimiteGastosSchema = z.object({
    /** Limite de gastos do mês, em R$. */
    limite_gastos: z
        .number({ message: 'Informe o Limite de gastos.' })
        .positive('Defina um Limite de gastos maior que zero.')
        .max(MAXIMO, 'O Limite de gastos é grande demais.'),
});

export type LimiteGastosFormData = z.infer<typeof LimiteGastosSchema>;

export const LimiteCategoriaSchema = z.object({
    /** Limite da categoria no mês, em R$. */
    limite: z
        .number({ message: 'Informe o limite.' })
        .positive('Defina um limite maior que zero.')
        .max(MAXIMO, 'O limite é grande demais.'),
});

export type LimiteCategoriaFormData = z.infer<typeof LimiteCategoriaSchema>;
