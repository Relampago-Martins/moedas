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
 * Ações da tela de orçamento. Cada uma muda uma coisa só: os outros limites
 * vão junto como estão, porque a API substitui a lista inteira.
 */
export function useSalvarOrcamento(orcamento?: Orcamento) {
    const { mes, concluir } = useGerenciarOrcamento();

    /** `alvo`: o item que a tela destaca depois de salvar; nenhum ao remover. */
    async function executar(
        request: () => Promise<SaveOrcamentoResult>,
        sucesso: string,
        alvo: AlvoDestaque | null,
    ) {
        try {
            const result = await request();
            if (!result.ok) {
                toast.error(result.error);
                return;
            }
            toast.success(sucesso);
            concluir(alvo);
        } catch {
            toast.error(ERRO_PADRAO);
        }
    }

    function salvarLimites(
        limites: LimitesPorSigla,
        sucesso: string,
        alvo: AlvoDestaque | null,
    ) {
        if (!orcamento) return Promise.resolve();
        return executar(
            () =>
                atualizarOrcamento(orcamento.id, {
                    limites_categoria: limitesParaApi(limites),
                }),
            sucesso,
            alvo,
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
                orcamento ? 'Limite de gastos salvo!' : 'Orçamento criado!',
                'limite-gastos',
            ),
        salvarLimiteCategoria: (sigla: string, nome: string, limite: number) =>
            salvarLimites(
                { ...limitesSalvos(orcamento), [sigla]: limite },
                `Limite de ${nome} salvo!`,
                alvoLimite(sigla),
            ),
        removerLimiteCategoria: (sigla: string, nome: string) =>
            salvarLimites(
                { ...limitesSalvos(orcamento), [sigla]: undefined },
                `Limite de ${nome} removido.`,
                null,
            ),
    };
}
