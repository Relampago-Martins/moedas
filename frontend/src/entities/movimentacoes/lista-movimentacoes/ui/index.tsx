'use client';
import { useMovimentacaoContext } from '@/entities/modal-movimentacao/lib/use-movimentacao-context';
import { useModalNovoStore } from '@/features/modal-novo/lib/modal-novo-store';
import { ModalNovoOrigin } from '@/features/modal-novo/ui/modal-novo-origin';
import { useOnScrollEnd } from '@/shared/lib/use-on-scroll-end';
import { Button } from '@/shared/ui/button';
import { Skeleton } from '@/shared/ui/skeleton';
import { cn } from '@/shared/lib/utils';
import {
    getItemMovimentacaoOrigemId,
    ItemMovimentacao,
} from '../../item-movimentacao/ui';
import { ItemMovimentacaoSkeleton } from '../../item-movimentacao/ui/item-movimentacao-skeleton';
import { useDigitandoBusca } from '../../filtros/ui/campo-busca';
import { useFiltrosMovimentacoes } from '../../filtros/lib/use-filtros-movimentacoes';
import { cleanDate, separarPorDatas } from '../lib';
import { useListaMovimentacoes } from '../lib/use-lista-movimentacoes';

export function ListaMovimentacoes() {
    const abrirModalNovo = useModalNovoStore((state) => state.abrir);
    const { movimentacaoSelecionada, setMovimentacaoSelecionada } =
        useMovimentacaoContext();

    const digitando = useDigitandoBusca();
    const { filtrado, limpar } = useFiltrosMovimentacoes();

    const {
        data: movimentacoes,
        isLoading,
        isError,
        isPlaceholderData,
        hasNextPage,
        fetchNextPage,
        isFetching,
        isFetchingNextPage,
        isFetchNextPageError,
    } = useListaMovimentacoes();
    const fimDaListaRef = useOnScrollEnd(
        () => fetchNextPage(),
        hasNextPage && !isFetching && !isFetchNextPageError,
    );

    const buscando = isLoading || isPlaceholderData;
    const movimentacoesPorDatas = buscando
        ? []
        : separarPorDatas(movimentacoes || []);

    return (
        <ul
            aria-busy={buscando}
            className={cn(
                'flex flex-col gap-2 transition-opacity duration-200',
                digitando && 'opacity-40',
            )}
        >
            {movimentacoesPorDatas.map((movimentacoesPorData) => (
                <div
                    className="flex max-w-full flex-col gap-2"
                    key={movimentacoesPorData.data}
                >
                    <span className="text-muted-foreground">
                        {cleanDate(movimentacoesPorData.data)}
                    </span>
                    {movimentacoesPorData.movimentacoes.map((despesa) => {
                        const origemId = getItemMovimentacaoOrigemId(
                            'lista-mov',
                            despesa.id,
                        );
                        return (
                            <ItemMovimentacao
                                key={despesa.id}
                                gasto={despesa}
                                prefixLayoutId={'lista-mov'}
                                expanded={
                                    movimentacaoSelecionada?.origemId ===
                                    origemId
                                }
                                onClick={() =>
                                    setMovimentacaoSelecionada({
                                        id: despesa.id,
                                        tipo: despesa.tipo,
                                        origemId,
                                    })
                                }
                            />
                        );
                    })}
                </div>
            ))}
            {!buscando && movimentacoes?.length === 0 && filtrado && (
                <p className="flex h-60 max-w-full flex-col items-center justify-center gap-1 rounded-md border border-dashed text-muted-foreground">
                    <i className="ph-thin ph-magnifying-glass text-6xl"></i>
                    <span className="text-base font-medium">
                        Nenhuma movimentação com esses filtros
                    </span>
                    <Button type="button" variant={'link'} onClick={limpar}>
                        Limpar filtros
                    </Button>
                </p>
            )}
            {!buscando && movimentacoes?.length === 0 && !filtrado && (
                <p className="flex h-100 max-w-full flex-col items-center justify-center gap-0 rounded-md border border-dashed text-muted-foreground">
                    <i className="ph-thin ph-receipt-x text-7xl"></i>
                    <span className="text-base font-medium">
                        Nenhuma movimentação
                    </span>
                    <Button
                        type="button"
                        variant={'link'}
                        className="relative"
                        onClick={() => abrirModalNovo('lista-movimentacoes')}
                    >
                        Criar
                        <ModalNovoOrigin id="lista-movimentacoes" />
                    </Button>
                </p>
            )}
            {buscando &&
                [1, 2].map((_, index) => (
                    <div
                        className="flex h-full max-w-full flex-col gap-2"
                        key={index}
                    >
                        <Skeleton className="h-4 w-20" />
                        {Array.from({ length: index + 1 }).map((_, index) => (
                            <ItemMovimentacaoSkeleton key={index} />
                        ))}
                    </div>
                ))}
            {!buscando && (
                <li ref={fimDaListaRef} aria-hidden className="h-px" />
            )}
            {isFetchingNextPage && (
                <li role="status" className="flex flex-col gap-2">
                    <span className="sr-only">
                        Carregando mais movimentações
                    </span>
                    <ItemMovimentacaoSkeleton />
                    <ItemMovimentacaoSkeleton />
                </li>
            )}
            {isFetchNextPageError && !isFetchingNextPage && (
                <li className="flex flex-col items-center gap-1 py-2 text-sm text-muted-foreground">
                    Não deu para carregar mais movimentações.
                    <Button
                        type="button"
                        variant="link"
                        onClick={() => fetchNextPage()}
                    >
                        Tentar de novo
                    </Button>
                </li>
            )}
            {isError && !movimentacoes && (
                <p className="flex h-full flex-col gap-2 text-muted-foreground">
                    <i className="ph ph-x-circle"></i>
                    Erro ao carregar movimentações
                </p>
            )}
        </ul>
    );
}
