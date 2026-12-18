import { isMes, mesAtual } from '@/entities/orcamento/lib/utils';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { HeaderOrcamento } from '@/entities/orcamento/ui/header-orcamento';
import { ResumoOrcamento } from '@/entities/orcamento/ui/resumo-orcamento';
import { ModalEditarOrcamento } from '@/features/orcamento/modal-editar-orcamento';
import { getCategorias } from '@/shared/api/endpoints/categoria-cli';
import { getOrcamentoDoMes } from '@/shared/api/endpoints/orcamento';

type PageProps = {
    searchParams: Promise<{ mes?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
    const params = await searchParams;
    const mes = isMes(params.mes) ? params.mes : mesAtual();
    // abrir o mês cria o Orçamento dele como cópia do mais recente anterior
    const [orcamento, categorias] = await Promise.all([
        getOrcamentoDoMes(mes),
        getCategorias('D'),
    ]);

    if (!orcamento) {
        return (
            <HeaderOrcamento mes={mes}>
                <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        Você ainda não tem um orçamento para este mês.
                    </p>
                    <ModalEditarOrcamento
                        key={mes}
                        mes={mes}
                        categorias={categorias}
                        triggerLabel="Definir orçamento"
                        triggerIcon="ph-plus-circle"
                        className="flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-primary-foreground"
                    />
                </div>
            </HeaderOrcamento>
        );
    }

    return (
        <>
            <HeaderOrcamento
                mes={mes}
                action={
                    <ModalEditarOrcamento
                        key={mes}
                        mes={mes}
                        orcamento={orcamento}
                        categorias={categorias}
                        triggerLabel="Editar"
                        triggerIcon="ph-pencil-simple"
                        className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-muted-foreground hover:bg-accent"
                    />
                }
            >
                <ResumoOrcamento orcamento={orcamento} />
            </HeaderOrcamento>
            {orcamento.limites_categoria.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {orcamento.limites_categoria.map((limite) => (
                        <CardLimiteCategoria
                            key={limite.categoria.sigla}
                            limite={limite}
                        />
                    ))}
                </div>
            )}
        </>
    );
}
