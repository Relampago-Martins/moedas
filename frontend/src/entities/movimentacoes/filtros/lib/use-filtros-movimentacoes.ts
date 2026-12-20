'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useBuscaStore } from './busca-store';
import {
    categoriasDaVisao,
    escreverFiltros,
    FiltrosMovimentacoes,
    lerFiltros,
    temFiltroAtivo,
    TipoFiltro,
} from './filtros';
import { useCategorias } from './use-categorias';

/** Filtros da tela de movimentações, guardados na URL. */
export function useFiltrosMovimentacoes() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { data: categorias = [] } = useCategorias();
    const setValorBusca = useBuscaStore((state) => state.setValor);
    const filtros = lerFiltros(searchParams);

    const aplicar = (novos: Partial<FiltrosMovimentacoes>) => {
        const params = escreverFiltros(searchParams.toString(), {
            ...filtros,
            ...novos,
        });
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    };

    /** Clicar na visão que já está ativa volta para "Tudo". */
    const alternarTipo = (tipo: TipoFiltro | null) => {
        const novoTipo = filtros.tipo === tipo ? null : tipo;
        aplicar({
            tipo: novoTipo,
            categorias: categoriasDaVisao(
                filtros.categorias,
                novoTipo,
                categorias,
            ),
        });
    };

    const alternarCategoria = (sigla: string) => {
        const marcada = filtros.categorias.includes(sigla);
        aplicar({
            categorias: marcada
                ? filtros.categorias.filter((s) => s !== sigla)
                : [...filtros.categorias, sigla],
        });
    };

    const limpar = () => {
        setValorBusca(null);
        aplicar({ busca: '', categorias: [], tipo: null });
    };

    return {
        filtros,
        categorias,
        filtrado: temFiltroAtivo(filtros),
        setBusca: (busca: string) => aplicar({ busca }),
        alternarTipo,
        alternarCategoria,
        /** Limpa o que fica dentro do filtro (tipo e categorias), sem mexer na busca. */
        limparPainel: () => aplicar({ tipo: null, categorias: [] }),
        limpar,
    };
}
