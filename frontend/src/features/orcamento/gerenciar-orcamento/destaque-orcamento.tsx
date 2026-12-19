'use client';
import { cn } from '@/shared/lib/utils';
import { useEffect, useRef } from 'react';
import {
    alvoDoModal,
    useGerenciarOrcamento,
    type AlvoDestaque,
} from './gerenciar-orcamento-context';

/** Quanto tempo o item salvo fica destacado, igual à `animate-destaque-salvo`. */
const DURACAO_DESTAQUE_MS = 2400;

type DestaqueOrcamentoProps = {
    alvo: AlvoDestaque;
    className?: string;
    children: React.ReactNode;
};

/**
 * Marca um item da tela de orçamento como "Editando" enquanto o modal dele
 * está aberto e, depois de salvar, rola até ele e o destaca: a ordem da grade
 * muda com o gasto, então sem isso o item salvo podia sumir da vista.
 */
export function DestaqueOrcamento({
    alvo,
    className,
    children,
}: DestaqueOrcamentoProps) {
    const { aberto, destaque, limparDestaque } = useGerenciarOrcamento();
    const ref = useRef<HTMLDivElement>(null);
    const editando = alvoDoModal(aberto) === alvo;
    const salvo = destaque === alvo;

    useEffect(() => {
        const item = ref.current;
        if (!salvo || !item) return;
        const reduzir = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        item.scrollIntoView({
            block: 'center',
            behavior: reduzir ? 'auto' : 'smooth',
        });
        item.querySelector<HTMLElement>('button, a')?.focus({
            preventScroll: true,
        });
        const timer = setTimeout(limparDestaque, DURACAO_DESTAQUE_MS);
        return () => clearTimeout(timer);
    }, [salvo, limparDestaque]);

    const estado = editando ? 'editando' : salvo ? 'salvo' : null;

    return (
        <div
            ref={ref}
            className={cn('relative h-full scroll-my-24', className)}
        >
            {children}
            {estado && (
                <>
                    <span
                        aria-hidden
                        className={cn(
                            'pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-primary bg-primary/5',
                            estado === 'salvo' && 'animate-destaque-salvo',
                        )}
                    />
                    <span
                        className={cn(
                            'pointer-events-none absolute -top-2.5 left-3 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground',
                            estado === 'salvo' && 'animate-destaque-salvo',
                        )}
                    >
                        <i
                            aria-hidden
                            className={cn(
                                'ph',
                                estado === 'salvo'
                                    ? 'ph-check'
                                    : 'ph-pencil-simple',
                            )}
                        />
                        {estado === 'salvo' ? 'Salvo' : 'Editando'}
                    </span>
                </>
            )}
        </div>
    );
}
