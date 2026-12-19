'use client';
import { PreviaLimite } from '@/entities/orcamento/ui/previa-limite';
import { Button } from '@/shared/ui/button';
import { CurrencyInput } from '@/shared/ui/currency';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Orcamento } from '@/types/models/orcamento';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useGerenciarOrcamento } from './gerenciar-orcamento-context';
import { ModalOrcamentoShell } from './modal-orcamento-shell';
import {
    LimiteGastosSchema,
    type LimiteGastosFormData,
} from './orcamento.schema';
import { useModalAberto } from './use-modal-aberto';
import { useSalvarOrcamento } from './use-salvar-orcamento';

/** Modal pequeno com só o Limite de gastos; sem Orçamento no mês, cria o Orçamento. */
export function ModalLimiteGastos({ orcamento }: { orcamento?: Orcamento }) {
    const { open } = useModalAberto('limite-gastos');
    const { fechar } = useGerenciarOrcamento();
    const { salvarLimiteGastos } = useSalvarOrcamento(orcamento);
    const form = useForm<LimiteGastosFormData>({
        resolver: zodResolver(LimiteGastosSchema),
        defaultValues: { limite_gastos: orcamento?.limite_gastos ?? 0 },
    });
    const { isSubmitting } = form.formState;
    const limiteDigitado = useWatch({
        control: form.control,
        name: 'limite_gastos',
    });

    useEffect(() => {
        if (open) form.reset({ limite_gastos: orcamento?.limite_gastos ?? 0 });
    }, [open, orcamento, form]);

    return (
        <ModalOrcamentoShell
            open={open}
            origem={{ tipo: 'limite-gastos' }}
            titulo={orcamento ? 'Limite de gastos' : 'Definir orçamento'}
            descricao="Quanto você pode gastar neste mês. Mudar aqui não altera os outros meses."
            icone={<i className="ph ph-crosshair text-2xl" />}
        >
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit((data) =>
                        salvarLimiteGastos(data.limite_gastos),
                    )}
                    className="flex flex-col gap-6"
                >
                    <FormField
                        control={form.control}
                        name="limite_gastos"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Limite de gastos</FormLabel>
                                <FormControl>
                                    {/* remonta ao abrir para mostrar o valor salvo */}
                                    <CurrencyInput
                                        key={String(open)}
                                        {...field}
                                        placeholder="R$ 0,00"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {orcamento && (
                        <PreviaLimite
                            gasto={orcamento.total_gasto}
                            limite={limiteDigitado}
                            label="Quanto do novo Limite de gastos já foi gasto"
                        />
                    )}
                    <BotoesModal
                        onCancelar={fechar}
                        salvando={isSubmitting}
                        rotulo={orcamento ? 'Salvar limite' : 'Criar orçamento'}
                    />
                </form>
            </Form>
        </ModalOrcamentoShell>
    );
}

type BotoesModalProps = {
    onCancelar: () => void;
    salvando: boolean;
    rotulo: string;
};

/** Cancelar e salvar, no rodapé dos modais da tela de orçamento. */
export function BotoesModal({
    onCancelar,
    salvando,
    rotulo,
}: BotoesModalProps) {
    return (
        <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <Button
                type="button"
                variant="outline"
                className="sm:w-32"
                onClick={onCancelar}
            >
                Cancelar
            </Button>
            <Button type="submit" className="sm:flex-1" disabled={salvando}>
                {salvando ? 'Salvando...' : rotulo}
            </Button>
        </div>
    );
}
