'use client';
import { nomeDoMes } from '@/entities/orcamento/lib/utils';
import { GastoELimite } from '@/entities/orcamento/ui/gasto-e-limite';
import { Button } from '@/shared/ui/button';
import { CurrencyInput } from '@/shared/ui/currency';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Orcamento } from '@/types/models/orcamento';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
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
    const { mes, fechar } = useGerenciarOrcamento();
    const { salvarLimiteGastos } = useSalvarOrcamento(orcamento);
    const form = useForm<LimiteGastosFormData>({
        resolver: zodResolver(LimiteGastosSchema),
        defaultValues: { limite_gastos: orcamento?.limite_gastos ?? 0 },
    });
    const { isSubmitting } = form.formState;

    useEffect(() => {
        if (open) form.reset({ limite_gastos: orcamento?.limite_gastos ?? 0 });
    }, [open, orcamento, form]);

    return (
        <ModalOrcamentoShell
            open={open}
            origem={{ tipo: 'limite-gastos' }}
            titulo={orcamento ? 'Limite de gastos' : 'Definir orçamento'}
            descricao="Defina quanto você pode gastar neste mês."
            icone={<i className="ph ph-crosshair text-2xl" />}
        >
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit((data) =>
                        salvarLimiteGastos(data.limite_gastos),
                    )}
                    className="flex flex-col gap-5"
                >
                    {orcamento && (
                        <GastoELimite
                            gasto={orcamento.total_gasto}
                            limite={orcamento.limite_gastos}
                        />
                    )}
                    <FormField
                        control={form.control}
                        name="limite_gastos"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    {orcamento
                                        ? 'Novo limite'
                                        : 'Limite de gastos'}
                                </FormLabel>
                                <FormControl>
                                    {/* remonta ao abrir para mostrar o valor salvo */}
                                    <CurrencyInput
                                        key={String(open)}
                                        {...field}
                                        placeholder="R$ 0,00"
                                    />
                                </FormControl>
                                <FormDescription className="flex gap-2">
                                    <i
                                        aria-hidden
                                        className="ph ph-info mt-0.5 text-base"
                                    />
                                    <span>
                                        Este limite vale apenas para{' '}
                                        {nomeDoMes(mes)}. Alterações não afetam
                                        os outros meses.
                                    </span>
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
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
        <div className="grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" onClick={onCancelar}>
                Cancelar
            </Button>
            <Button type="submit" disabled={salvando}>
                {salvando ? 'Salvando...' : rotulo}
            </Button>
        </div>
    );
}
