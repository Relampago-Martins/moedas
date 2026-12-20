import { ModalMovimentacao } from '@/entities/modal-movimentacao/ui';
import { MovimentacaoProvider } from '@/entities/modal-movimentacao/ui/movimentacao-provider';
import { CardTotal } from '@/entities/movimentacoes/card-total/ui';
import { Filtros } from '@/entities/movimentacoes/filtros/ui';
import { BarraFiltros } from '@/entities/movimentacoes/filtros/ui/barra-filtros';
import { ListaMovimentacoes } from '@/entities/movimentacoes/lista-movimentacoes/ui';
import { BotaoNovaMovimentacao } from '@/features/modal-novo/ui/botao-nova-movimentacao';
import { Card } from '@/shared/ui/card';
import { Suspense } from 'react';
import './ui.scss';

export default function Page() {
    return (
        <div className="px-6 py-6 md:px-8 xl:px-36">
            <div className="mb-4 flex items-center gap-3">
                <h1 className="flex items-center gap-2 text-xl leading-10 font-semibold text-primary">
                    <i className="ph ph-arrows-down-up flex text-2xl"></i>
                    Movimentações
                </h1>
                <BotaoNovaMovimentacao />
            </div>
            {/* <p className="mb-6 text-muted-foreground">
                Esta é a página de movimentações. Aqui você pode visualizar os
                seus gastos, ganhos, aplicações e outras movimentações.
            </p> */}
            <Suspense>
                <Filtros />
            </Suspense>
            <div className="mt-4 flex flex-wrap gap-4 sm:flex-nowrap">
                <div className="flex w-full flex-col gap-4">
                    <MovimentacaoProvider>
                        <Suspense>
                            <div className="scroll-horizontal flex max-w-full gap-3 sm:gap-6">
                                <CardTotal tipo="D" />
                                <CardTotal tipo="R" />
                            </div>
                            <BarraFiltros />
                            <ListaMovimentacoes />
                        </Suspense>
                        <ModalMovimentacao />
                    </MovimentacaoProvider>
                </div>
                <Card className="w-full sm:w-[400px]"></Card>
            </div>
        </div>
    );
}
