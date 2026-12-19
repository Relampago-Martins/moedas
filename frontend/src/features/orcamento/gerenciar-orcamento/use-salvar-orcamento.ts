'use client';
import {
    limitesParaApi,
    type LimitesPorSigla,
} from '@/entities/orcamento/lib/limites-categoria';
import {
    atualizarOrcamento,
    criarOrcamento,
    type SaveOrcamentoResult,
} from '@/shared/api/endpoints/orcamento';
import { Orcamento } from '@/types/models/orcamento';
import { toast } from 'sonner';
import {
    alvoLimite,
    useGerenciarOrcamento,
    type AlvoDestaque,
} from './gerenciar-orcamento-context';

const ERRO_PADRAO =
    'Não foi possível salvar o orçamento. Tente novamente mais tarde.';

/** Limites por categoria salvos no Orçamento, por sigla. */
export function limitesSalvos(orcamento?: Orcamento): LimitesPorSigla {
    return Object.fromEntries(
        (orcamento?.limites_categoria ?? []).map(({ categoria, limite }) => [
            categoria.sigla,
            limite,
        ]),
    );
}

/**
 * O que a tela mostra depois de salvar: o item salvo destacado (o destaque já
 * é o feedback, sem toast) ou, quando não sobra item para mostrar, um toast.
 */
type Feedback = { destacar: AlvoDestaque } | { aviso: string };

/**
 * Ações da tela de orçamento. Cada uma muda uma coisa só: os outros limites
 * vão junto como estão, porque a API substitui a lista inteira.
 */
export function useSalvarOrcamento(orcamento?: Orcamento) {
    const { mes, concluir } = useGerenciarOrcamento();

    async function executar(
        request: () => Promise<SaveOrcamentoResult>,
        feedback: Feedback,
    ) {
        try {
            const result = await request();
            if (!result.ok) {
                toast.error(result.error);
                return;
            }
            if ('aviso' in feedback) toast.success(feedback.aviso);
            concluir('destacar' in feedback ? feedback.destacar : null);
        } catch {
            toast.error(ERRO_PADRAO);
        }
    }

    function salvarLimites(limites: LimitesPorSigla, feedback: Feedback) {
        if (!orcamento) return Promise.resolve();
        return executar(
            () =>
                atualizarOrcamento(orcamento.id, {
                    limites_categoria: limitesParaApi(limites),
                }),
            feedback,
        );
    }

    return {
        salvarLimiteGastos: (limite_gastos: number) =>
            executar(
                () =>
                    orcamento
                        ? atualizarOrcamento(orcamento.id, { limite_gastos })
                        : criarOrcamento(mes, {
                              limite_gastos,
                              limites_categoria: [],
                          }),
                { destacar: 'limite-gastos' },
            ),
        salvarLimiteCategoria: (sigla: string, limite: number) =>
            salvarLimites(
                { ...limitesSalvos(orcamento), [sigla]: limite },
                { destacar: alvoLimite(sigla) },
            ),
        removerLimiteCategoria: (sigla: string, nome: string) =>
            salvarLimites(
                { ...limitesSalvos(orcamento), [sigla]: undefined },
                { aviso: `Limite de ${nome} removido.` },
            ),
    };
}
