'use client';

import {
    atualizarOrcamento,
    criarOrcamento,
} from '@/shared/api/endpoints/orcamento';
import {
    limitesParaApi,
    type LimitesPorSigla,
} from '@/entities/orcamento/lib/limites-categoria';
import { Orcamento } from '@/types/models/orcamento';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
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
    const valoresSalvos = useMemo(
        () => ({
            limite_gastos: orcamento?.limite_gastos ?? 0,
            limites_categoria: limitesSalvos(orcamento),
        }),
        [orcamento],
    );
    const form = useForm<OrcamentoFormData>({
        resolver: zodResolver(OrcamentoSchema),
        defaultValues: valoresSalvos,
    });

    useEffect(() => {
        if (open) form.reset(valoresSalvos);
    }, [open, valoresSalvos, form]);

    const save = async (data: OrcamentoFormData) => {
        const payload = {
            limite_gastos: data.limite_gastos,
            limites_categoria: limitesParaApi(data.limites_categoria),
        };
        try {
            const result = orcamento
                ? await atualizarOrcamento(orcamento.id, payload)
                : await criarOrcamento(mes, payload);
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

function limitesSalvos(orcamento?: Orcamento): LimitesPorSigla {
    return Object.fromEntries(
        (orcamento?.limites_categoria ?? []).map(({ categoria, limite }) => [
            categoria.sigla,
            limite,
        ]),
    );
}
