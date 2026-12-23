'use client';
import { useSearchParams } from 'next/navigation';
import { useBuscaStore } from './busca-store';
import {
    categoriasDaVisao,
    escreverFiltros,
    FiltrosMovimentacoes,
    lerFiltros,
    temFiltroAtivo,
    TipoFiltro,
} from './filtros';
import { getUrlParams, replaceUrlParams } from './url-params';
import { useCategorias } from './use-categorias';

/** Filtros da tela de movimentações, guardados na URL. */
export function useFiltrosMovimentacoes() {
    const searchParams = useSearchParams();
    const { data: categorias = [] } = useCategorias();
    const setValorBusca = useBuscaStore((state) => state.setValor);
    const filtros = lerFiltros(searchParams);

    const aplicar = (
        mudar: (atuais: FiltrosMovimentacoes) => Partial<FiltrosMovimentacoes>,
    ) => {
        const params = getUrlParams();
        const atuais = lerFiltros(params);
        replaceUrlParams(
            escreverFiltros(params.toString(), {
                ...atuais,
                ...mudar(atuais),
            }),
        );
    };

    /** Clicar na visão que já está ativa volta para "Tudo". */
    const alternarTipo = (tipo: TipoFiltro | null) =>
        aplicar((atuais) => {
            const novoTipo = atuais.tipo === tipo ? null : tipo;
            return {
                tipo: novoTipo,
                categorias: categoriasDaVisao(
                    atuais.categorias,
                    novoTipo,
                    categorias,
                ),
            };
        });

    const alternarCategoria = (sigla: string) =>
        aplicar(({ categorias: siglas }) => ({
            categorias: siglas.includes(sigla)
                ? siglas.filter((s) => s !== sigla)
                : [...siglas, sigla],
        }));

    const limpar = () => {
        setValorBusca(null);
        aplicar(() => ({ busca: '', categorias: [], tipo: null }));
    };

    return {
        filtros,
        categorias,
        filtrado: temFiltroAtivo(filtros),
        setBusca: (busca: string) => aplicar(() => ({ busca })),
        alternarTipo,
        alternarCategoria,
        /** Limpa o que fica dentro do filtro (tipo e categorias), sem mexer na busca. */
        limparPainel: () => aplicar(() => ({ tipo: null, categorias: [] })),
        limpar,
    };
}
