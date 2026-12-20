'use client';
import { CampoBusca } from './campo-busca';
import { ChipsFiltros } from './chips-filtros';
import { FiltroMovimentacoes } from './filtro-movimentacoes';

/** Busca e botão de filtro na mesma linha, entre os totais e a lista. */
export function BarraFiltros() {
    return (
        <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
                <CampoBusca />
                <FiltroMovimentacoes />
            </div>
            <ChipsFiltros />
        </div>
    );
}
