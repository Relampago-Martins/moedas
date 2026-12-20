'use client';
import { TipoFiltro } from './filtros';
import { useFiltrosMovimentacoes } from './use-filtros-movimentacoes';

/** O card de total como atalho para a visão "Só despesas" ou "Só receitas". */
export function useCardTipo(tipo: TipoFiltro) {
    const { filtros, alternarTipo } = useFiltrosMovimentacoes();
    const alternar = () => alternarTipo(tipo);
    return {
        ativo: filtros.tipo === tipo,
        alternar,
        onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            alternar();
        },
    };
}
