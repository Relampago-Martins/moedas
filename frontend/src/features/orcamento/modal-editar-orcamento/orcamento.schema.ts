import { z } from 'zod';

export const OrcamentoSchema = z.object({
    /** Limite de gastos do mês, em R$. */
    limite_gastos: z
        .number({ message: 'Informe o Limite de gastos.' })
        .positive('Defina um Limite de gastos maior que zero.')
        .max(99_999_999.99, 'O Limite de gastos é grande demais.'),
    /** Limite por categoria, por sigla, em R$. Zero ou vazio = sem limite. */
    limites_categoria: z.record(
        z.string(),
        z
            .number()
            .max(99_999_999.99, 'O Limite por categoria é grande demais.')
            .optional(),
    ),
});

export type OrcamentoFormData = z.infer<typeof OrcamentoSchema>;
