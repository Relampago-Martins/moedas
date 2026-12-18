import { isMes, mesAtual } from '@/entities/orcamento/lib/utils';
import { HeaderOrcamento } from '@/entities/orcamento/ui/header-orcamento';
import { ResumoOrcamento } from '@/entities/orcamento/ui/resumo-orcamento';
import { ModalEditarOrcamento } from '@/features/orcamento/modal-editar-orcamento';
import { getOrcamentoDoMes } from '@/shared/api/endpoints/orcamento';

type PageProps = {
    searchParams: Promise<{ mes?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
    const params = await searchParams;
    const mes = isMes(params.mes) ? params.mes : mesAtual();
    // abrir o mês cria o Orçamento dele como cópia do mais recente anterior
    const orcamento = await getOrcamentoDoMes(mes);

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
                        triggerLabel="Definir orçamento"
                        triggerIcon="ph-plus-circle"
                        className="flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-primary-foreground"
                    />
                </div>
            </HeaderOrcamento>
        );
    }

    return (
        <HeaderOrcamento
            mes={mes}
            action={
                <ModalEditarOrcamento
                    key={mes}
                    mes={mes}
                    orcamento={orcamento}
                    triggerLabel="Editar"
                    triggerIcon="ph-pencil-simple"
                    className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-muted-foreground hover:bg-accent"
                />
            }
        >
            <ResumoOrcamento orcamento={orcamento} />
        </HeaderOrcamento>
    );
}
