import * as z from 'zod';
import { bancoSchema } from './banco.schema';

export const criarContaBancariaSchema = z.object({
    id: z.number().optional(),
    /** Opcional: vazio, a API usa o nome do banco ("Nubank", "Nubank 2"). */
    apelido: z
        .string()
        .trim()
        .max(50, { message: 'Use até 50 letras' }),
    banco: bancoSchema,
    /** Quanto tem na conta hoje. Pode ser negativo (cheque especial). */
    saldo: z.number(),
    principal: z.boolean(),
});

export type CriarContaBancariaSchema = z.infer<typeof criarContaBancariaSchema>;

export const alterarContaBancariaSchema = criarContaBancariaSchema.omit({
    saldo: true,
    banco: true,
    principal: true,
});

export type AlterarContaBancariaSchema = z.infer<
    typeof alterarContaBancariaSchema
>;
