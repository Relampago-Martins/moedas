'use client';
import { CampoBusca } from './campo-busca';
import { ChipsFiltros } from './chips-filtros';
import { FiltroCategorias } from './filtro-categorias';
import { SeletorVisao } from './seletor-visao';

/** Busca, visão e categorias, entre os totais e a lista. */
export function BarraFiltros() {
    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <CampoBusca />
                <SeletorVisao />
                <FiltroCategorias />
            </div>
            <ChipsFiltros />
        </div>
    );
}
