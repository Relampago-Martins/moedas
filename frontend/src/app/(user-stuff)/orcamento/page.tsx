import { isMes, mesAtual } from '@/entities/orcamento/lib/utils';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { HeaderOrcamento } from '@/entities/orcamento/ui/header-orcamento';
import { ResumoOrcamento } from '@/entities/orcamento/ui/resumo-orcamento';
import { SecaoSemLimite } from '@/entities/orcamento/ui/secao-sem-limite';
import {
    AbrirEditarOrcamento,
    EditarOrcamento,
} from '@/features/orcamento/modal-editar-orcamento';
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
            <EditarOrcamento key={mes} mes={mes} categorias={categorias}>
                <HeaderOrcamento mes={mes}>
                    <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
                        <p className="text-sm text-muted-foreground">
                            Você ainda não tem um orçamento para este mês.
                        </p>
                        <AbrirEditarOrcamento className="flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-primary-foreground">
                            <span className="flex size-7 items-center justify-center">
                                <i className="ph ph-plus-circle text-2xl" />
                            </span>
                            <span className="text-sm">Definir orçamento</span>
                        </AbrirEditarOrcamento>
                    </div>
                </HeaderOrcamento>
            </EditarOrcamento>
        );
    }

    return (
        <EditarOrcamento
            key={mes}
            mes={mes}
            orcamento={orcamento}
            categorias={categorias}
        >
            <HeaderOrcamento
                mes={mes}
                action={
                    <AbrirEditarOrcamento className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-muted-foreground hover:bg-accent">
                        <span className="flex size-7 items-center justify-center">
                            <i className="ph ph-pencil-simple text-2xl" />
                        </span>
                        <span className="text-sm">Editar</span>
                    </AbrirEditarOrcamento>
                }
            >
                <ResumoOrcamento orcamento={orcamento} />
            </HeaderOrcamento>
            {orcamento.limites_categoria.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {orcamento.limites_categoria.map((limite) => (
                        <AbrirEditarOrcamento
                            key={limite.categoria.sigla}
                            sigla={limite.categoria.sigla}
                            aria-label={`Editar o limite de ${limite.categoria.nome}`}
                            className="block w-full rounded-lg text-left hover:opacity-90"
                        >
                            <CardLimiteCategoria limite={limite} />
                        </AbrirEditarOrcamento>
                    ))}
                </div>
            )}
            <SecaoSemLimite
                items={orcamento.gastos_sem_limite}
                renderAction={({ categoria }) => (
                    <AbrirEditarOrcamento
                        sigla={categoria.sigla}
                        aria-label={`Definir limite para ${categoria.nome}`}
                        className="shrink-0 rounded-md px-2 py-1 text-sm text-primary hover:bg-accent"
                    >
                        Definir limite
                    </AbrirEditarOrcamento>
                )}
            />
        </EditarOrcamento>
    );
}
