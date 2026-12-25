'use client';
import { CardBanco, CardBancoSkeleton } from '@/entities/card-banco';
import { useStepper } from '@/entities/stepper/ui/stepper';
import { useRascunhoContaBancaria } from '@/features/conta-bancaria/lib/rascunho-conta-bancaria-store';
import { PreviousBtn } from '@/features/conta-bancaria/ui/shared/previous-btn';
import { getBancos } from '@/shared/api/endpoints/conta-bancaria-cli';
import { useDebounce } from '@/shared/lib/use-debounce';
import { useOnScrollEnd } from '@/shared/lib/use-on-scroll-end';
import { Input } from '@/shared/ui/input';
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import styles from './styles.module.scss';

export function ListaBancos() {
    const inputRef = useRef<HTMLInputElement>(null);
    const { previous } = useStepper();
    const atualizarRascunho = useRascunhoContaBancaria((s) => s.atualizar);
    const [search, setSearch] = useState<string>('');
    const debouncedSearch = useDebounce(search.trim(), 400);

    useEffect(() => {
        setTimeout(() => {
            inputRef.current?.focus();
        }, 500); //garante que a animação do stepper termine antes de focar o input
    }, []);

    const {
        data: bancos = [],
        isLoading,
        isPlaceholderData,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    } = useInfiniteQuery({
        queryKey: ['bancos', debouncedSearch],
        queryFn: ({ pageParam }) => getBancos(debouncedSearch, pageParam),
        initialPageParam: 1,
        getNextPageParam: (ultima, _, page) =>
            ultima.next ? page + 1 : undefined,
        select: ({ pages }) => pages.flatMap((pagina) => pagina.results),
        refetchOnWindowFocus: false,
        placeholderData: keepPreviousData,
    });

    const fimDaListaRef = useOnScrollEnd(
        fetchNextPage,
        hasNextPage && !isFetchingNextPage && !isPlaceholderData,
    );

    return (
        <div className="flex h-[500px] w-full flex-col">
            <PreviousBtn />
            <span className="my-2 text-lg font-medium">Selecione um banco</span>
            <Input
                ref={inputRef}
                placeholder="Pesquisar banco, ex.: Nubank"
                className="w-full"
                type="search"
                onChange={(e) => {
                    setSearch(e.target.value);
                }}
            />
            <div
                className={`flex flex-col gap-2 ${styles.list} -mx-4 mt-2 px-4 py-2`}
                style={{ opacity: isPlaceholderData ? 0.5 : 1 }}
            >
                {isLoading ? (
                    // Renderiza skeletons quando está carregando
                    Array.from({ length: 5 }).map((_, index) => (
                        <CardBancoSkeleton key={index} />
                    ))
                ) : bancos.length === 0 ? (
                    <div className="flex h-full items-center justify-center">
                        <div className="mx-4 text-center text-sm text-muted-foreground">
                            Nenhum banco encontrado.
                        </div>
                    </div>
                ) : (
                    <>
                        {bancos.map((banco) => (
                            <CardBanco
                                key={banco.ispb}
                                banco={banco}
                                onClick={(banco) => {
                                    atualizarRascunho({ banco });
                                    previous();
                                }}
                            />
                        ))}
                        {isFetchingNextPage &&
                            Array.from({ length: 2 }).map((_, index) => (
                                <CardBancoSkeleton key={`mais-${index}`} />
                            ))}
                        <div ref={fimDaListaRef} className="h-px shrink-0" />
                    </>
                )}
            </div>
        </div>
    );
}
