'use client';
import { Categoria } from '@/types/models/categoria';
import { Orcamento } from '@/types/models/orcamento';
import { GerenciarOrcamentoProvider } from './gerenciar-orcamento-context';
import { ModalLimiteCategoria } from './modal-limite-categoria';
import { ModalLimiteGastos } from './modal-limite-gastos';
import { ModalPendencias } from './pendencias';

export { AbrirModalOrcamento } from './abrir-modal-orcamento';
export { DestaqueOrcamento } from './destaque-orcamento';
export { BotaoPendencias } from './pendencias';

type GerenciarOrcamentoProps = {
    /** Mês `AAAA-MM` do Orçamento. */
    mes: string;
    /** Orçamento do mês; sem ele, só existe o modal que cria o Orçamento. */
    orcamento?: Orcamento;
    /** Categorias de despesa que podem receber Limite por categoria. */
    categorias: Categoria[];
    /** Conteúdo da tela; os `AbrirModalOrcamento` dentro dele abrem os modais. */
    children: React.ReactNode;
};

/** Modais da tela de orçamento, cada um com uma ação só. */
export function GerenciarOrcamento({
    mes,
    orcamento,
    categorias,
    children,
}: GerenciarOrcamentoProps) {
    return (
        <GerenciarOrcamentoProvider mes={mes}>
            {children}
            <ModalLimiteGastos orcamento={orcamento} />
            {orcamento && (
                <>
                    <ModalLimiteCategoria
                        orcamento={orcamento}
                        categorias={categorias}
                    />
                    <ModalPendencias items={orcamento.gastos_sem_limite} />
                </>
            )}
        </GerenciarOrcamentoProvider>
    );
}
