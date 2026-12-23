'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect } from 'react';

type PrototypeSwitcherProps = {
    variants: { key: string; name: string }[];
};

/**
 * PROTÓTIPO: barra flutuante para alternar variantes via `?variant=`.
 * Não aparece em build de produção.
 */
export function PrototypeSwitcher({ variants }: PrototypeSwitcherProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const current = searchParams.get('variant') ?? variants[0].key;
    const index = Math.max(
        variants.findIndex((v) => v.key === current),
        0,
    );

    const go = useCallback(
        (delta: number) => {
            const next =
                variants[(index + delta + variants.length) % variants.length];
            const params = new URLSearchParams(searchParams.toString());
            params.set('variant', next.key);
            router.replace(`${pathname}?${params.toString()}`, {
                scroll: false,
            });
        },
        [index, variants, searchParams, pathname, router],
    );

    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            const el = e.target as HTMLElement | null;
            if (
                el &&
                (el.tagName === 'INPUT' ||
                    el.tagName === 'TEXTAREA' ||
                    el.isContentEditable)
            )
                return;
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === 'ArrowRight') go(1);
        }
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [go]);

    if (process.env.NODE_ENV === 'production') return null;

    return (
        <div className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1 rounded-full bg-zinc-950 px-2 py-1.5 font-mono text-xs text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-2 ring-fuchsia-500">
            <button
                type="button"
                onClick={() => go(-1)}
                className="rounded-full px-2 py-1 hover:bg-white/15"
                aria-label="Variante anterior"
            >
                ←
            </button>
            <span className="px-2 whitespace-nowrap">
                {variants[index].key} ({variants[index].name})
            </span>
            <button
                type="button"
                onClick={() => go(1)}
                className="rounded-full px-2 py-1 hover:bg-white/15"
                aria-label="Próxima variante"
            >
                →
            </button>
        </div>
    );
}
