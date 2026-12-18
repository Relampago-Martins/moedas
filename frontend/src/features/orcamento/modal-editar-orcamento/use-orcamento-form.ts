'use client';

import {
    atualizarOrcamento,
    criarOrcamento,
} from '@/shared/api/endpoints/orcamento';
import { Orcamento } from '@/types/models/orcamento';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { OrcamentoSchema, type OrcamentoFormData } from './orcamento.schema';

type UseOrcamentoFormProps = {
    open: boolean;
    /** Mês `AAAA-MM` do Orçamento. */
    mes: string;
    /** Orçamento do mês, quando já existe; sem ele, o form cria um. */
    orcamento?: Orcamento;
    onSaved: () => void;
};

/** Form do Orçamento do mês: cria o Orçamento ou edita só o mês aberto. */
export function useOrcamentoForm({
    open,
    mes,
    orcamento,
    onSaved,
}: UseOrcamentoFormProps) {
    const router = useRouter();
    const limiteAtual = orcamento?.limite_gastos ?? 0;
    const form = useForm<OrcamentoFormData>({
        resolver: zodResolver(OrcamentoSchema),
        defaultValues: { limite_gastos: limiteAtual },
    });

    useEffect(() => {
        if (open) form.reset({ limite_gastos: limiteAtual });
    }, [open, limiteAtual, form]);

    const save = async ({ limite_gastos }: OrcamentoFormData) => {
        try {
            const result = orcamento
                ? await atualizarOrcamento(orcamento.id, limite_gastos)
                : await criarOrcamento(mes, limite_gastos);
            if (!result.ok) {
                toast.error(result.error);
                return;
            }
            toast.success('Orçamento salvo!');
            onSaved();
            router.refresh();
        } catch {
            toast.error(
                'Não foi possível salvar o orçamento. Tente novamente mais tarde.',
            );
        }
    };

    return { form, onSubmit: form.handleSubmit(save) };
}
