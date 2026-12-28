import { toContaBancariaForm } from '@/features/conta-bancaria/lib/to-conta-bancaria-form';
import { toISODate } from '@/shared/lib/utils';
import { Despesa, DespesaSchema } from '@/types/models/despesa';
import { Receita, ReceitaSchema } from '@/types/models/receita';

/*
 * Uma Cópia é uma movimentação nova montada com os dados de outra. Ela não
 * guarda de onde veio: sem `id`, o formulário cria em vez de editar. A data
 * vem como hoje, porque o caso comum é repetir um gasto em outro dia.
 * Recorrência e parcelas, quando vierem, devem partir daqui.
 */

export function toDespesaCopia(despesa: Despesa): DespesaSchema {
    return {
        descricao: despesa.descricao,
        valor: Number(despesa.valor),
        categoria: despesa.categoria,
        forma_pagamento: despesa.forma_pagamento.sigla,
        observacao: despesa.observacao,
        // a cópia fica no mesmo Evento enquanto ele estiver em andamento
        evento:
            despesa.evento?.status === 'em_andamento' ? despesa.evento.id : null,
        contaBancaria: toContaBancariaForm(despesa.conta_bancaria),
        data: toISODate(new Date()),
    } as DespesaSchema;
}

export function toReceitaCopia(receita: Receita): ReceitaSchema {
    return {
        descricao: receita.descricao,
        valor: Number(receita.valor),
        categoria: receita.categoria,
        observacao: receita.observacao,
        contaBancaria: toContaBancariaForm(receita.conta_bancaria),
        data: toISODate(new Date()),
    } as ReceitaSchema;
}
