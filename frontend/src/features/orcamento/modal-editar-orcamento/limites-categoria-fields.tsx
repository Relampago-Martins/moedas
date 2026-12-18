'use client';
import { excessoDosLimites } from '@/entities/orcamento/lib/limites-categoria';
import { numberToCurrency } from '@/shared/lib/utils';
import { CurrencyInput } from '@/shared/ui/currency';
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Categoria } from '@/types/models/categoria';
import { useWatch, type Control } from 'react-hook-form';
import { type OrcamentoFormData } from './orcamento.schema';

type LimitesCategoriaFieldsProps = {
    control: Control<OrcamentoFormData>;
    /** Categorias de despesa que podem receber limite. */
    categorias: Categoria[];
    /** Muda ao abrir o modal, para os campos mostrarem o valor salvo. */
    inputKey: string;
};

/** Um campo de Limite por categoria em R$ para cada categoria de despesa. */
export function LimitesCategoriaFields({
    control,
    categorias,
    inputKey,
}: LimitesCategoriaFieldsProps) {
    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
                <span className="text-sm font-medium">
                    Limites por categoria
                </span>
                <span className="text-xs text-muted-foreground">
                    Opcional. Deixe em R$ 0,00 para não limitar a categoria.
                </span>
            </div>
            <AvisoSomaLimites control={control} />
            <div className="flex max-h-64 flex-col gap-3 overflow-y-auto pr-2">
                {categorias.map((categoria) => (
                    <FormField
                        key={categoria.sigla}
                        control={control}
                        name={`limites_categoria.${categoria.sigla}`}
                        render={({ field }) => (
                            <FormItem className="flex items-center gap-3 space-y-0">
                                <FormLabel className="flex flex-1 items-center gap-2 font-normal">
                                    <i
                                        className={`ph ${categoria.icone} text-xl`}
                                        style={{
                                            color: categoria.cor.principal,
                                        }}
                                    />
                                    {categoria.nome}
                                </FormLabel>
                                <div className="flex w-36 flex-col">
                                    <FormControl>
                                        <CurrencyInput
                                            key={inputKey}
                                            {...field}
                                            value={field.value ?? 0}
                                            // campo apagado vira "sem limite"
                                            onChange={(valor) =>
                                                field.onChange(
                                                    Number.isNaN(valor)
                                                        ? undefined
                                                        : valor,
                                                )
                                            }
                                            className="text-base"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </div>
                            </FormItem>
                        )}
                    />
                ))}
            </div>
        </div>
    );
}

/** Avisa, sem bloquear, quando a soma dos limites passa do Limite de gastos. */
function AvisoSomaLimites({
    control,
}: {
    control: Control<OrcamentoFormData>;
}) {
    const [limiteGastos, limites] = useWatch({
        control,
        name: ['limite_gastos', 'limites_categoria'],
    });
    const excesso = excessoDosLimites(limites ?? {}, limiteGastos ?? 0);
    if (!excesso) return null;

    return (
        <p
            role="status"
            className="flex items-start gap-2 rounded-md bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-400"
        >
            <i className="ph ph-warning mt-0.5" />
            <span>
                A soma dos limites por categoria (
                {numberToCurrency(excesso.soma)}) passa{' '}
                {numberToCurrency(excesso.excesso)} do Limite de gastos. Você
                ainda pode salvar.
            </span>
        </p>
    );
}
