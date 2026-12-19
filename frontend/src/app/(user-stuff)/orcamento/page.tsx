import {
    hojeEmSaoPaulo,
    projecaoDoMes,
    ritmoDoMes,
} from '@/entities/orcamento/lib/ritmo';
import { isMes, mesAtual } from '@/entities/orcamento/lib/utils';
import { CarrosselRitmo } from '@/entities/orcamento/ui/carrossel-ritmo';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { CardNovoLimite } from '@/entities/orcamento/ui/card-novo-limite';
import { HeaderOrcamento } from '@/entities/orcamento/ui/header-orcamento';
import { ResumoOrcamento } from '@/entities/orcamento/ui/resumo-orcamento';
import {
    AbrirModalOrcamento,
    AvisoPendencias,
    DestaqueOrcamento,
    GerenciarOrcamento,
} from '@/features/orcamento/gerenciar-orcamento';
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
            <GerenciarOrcamento key={mes} mes={mes} categorias={categorias}>
                <HeaderOrcamento mes={mes}>
                    <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
                        <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <i
                                aria-hidden
                                className="ph ph-crosshair text-2xl"
                            />
                        </span>
                        <div className="flex flex-col gap-1">
                            <p className="font-medium">
                                Nenhum orçamento para este mês
                            </p>
                            <p className="max-w-72 text-sm text-muted-foreground">
                                Defina quanto você pode gastar e acompanhe o
                                quanto ainda resta.
                            </p>
                        </div>
                        <AbrirModalOrcamento
                            modal={{ tipo: 'limite-gastos' }}
                            className="flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                        >
                            <i aria-hidden className="ph ph-plus text-lg" />
                            Definir orçamento
                        </AbrirModalOrcamento>
                    </div>
                </HeaderOrcamento>
            </GerenciarOrcamento>
        );
    }

    const hoje = hojeEmSaoPaulo();
    const ritmo = ritmoDoMes(mes, orcamento.restam, hoje);
    const projecao = projecaoDoMes(
        mes,
        orcamento.total_gasto,
        orcamento.limite_gastos,
        hoje,
    );
    const limites = orcamento.limites_categoria;

    return (
        <GerenciarOrcamento
            key={mes}
            mes={mes}
            orcamento={orcamento}
            categorias={categorias}
        >
            <DestaqueOrcamento alvo="limite-gastos" className="rounded-lg">
                <HeaderOrcamento mes={mes}>
                    <ResumoOrcamento
                        orcamento={orcamento}
                        editar={
                            <AbrirModalOrcamento
                                modal={{ tipo: 'limite-gastos' }}
                                aria-label="Editar o Limite de gastos"
                                className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-foreground transition-colors hover:bg-accent"
                            >
                                <i
                                    aria-hidden
                                    className="ph ph-pencil-simple text-xl"
                                />
                            </AbrirModalOrcamento>
                        }
                    />
                </HeaderOrcamento>
            </DestaqueOrcamento>

            {ritmo && projecao && (
                <CarrosselRitmo ritmo={ritmo} projecao={projecao} />
            )}

            <section
                aria-labelledby="limites-por-categoria"
                className="flex flex-col gap-3 pb-28"
            >
                <h2
                    id="limites-por-categoria"
                    className="pt-2 text-base font-medium"
                >
                    Limites por categoria
                </h2>
                <AvisoPendencias items={orcamento.gastos_sem_limite} />
                <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {limites.map((limite) => (
                        <li key={limite.categoria.sigla}>
                            <DestaqueOrcamento
                                alvo={`limite-${limite.categoria.sigla}`}
                                className="rounded-xl"
                            >
                                <AbrirModalOrcamento
                                    modal={{
                                        tipo: 'editar-limite',
                                        sigla: limite.categoria.sigla,
                                    }}
                                    aria-label={`Editar o limite de ${limite.categoria.nome}`}
                                    className="group block h-full w-full rounded-xl text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                                >
                                    <CardLimiteCategoria limite={limite} />
                                </AbrirModalOrcamento>
                            </DestaqueOrcamento>
                        </li>
                    ))}
                    <li
                        className={
                            limites.length === 0
                                ? 'sm:col-span-2 xl:col-span-3'
                                : ''
                        }
                    >
                        <AbrirModalOrcamento
                            modal={{ tipo: 'novo-limite' }}
                            className="group block h-full w-full rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                        >
                            <CardNovoLimite primeiro={limites.length === 0} />
                        </AbrirModalOrcamento>
                    </li>
                </ul>
            </section>
        </GerenciarOrcamento>
    );
}
