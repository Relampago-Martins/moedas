'use client';
import { useSyncExternalStore } from 'react';

/** Mesma quebra que o app usa para trocar popover/dialog por drawer. */
export const QUERY_TELA_PEQUENA = '(max-width: 1024px)';

const semAssinatura = () => () => {};

/**
 * `false` no servidor e durante a hidratação, `true` depois. Use para o que
 * depende do navegador, senão o HTML do servidor não bate com o do cliente.
 */
export function useMontado(): boolean {
    return useSyncExternalStore(
        semAssinatura,
        () => true,
        () => false,
    );
}

/**
 * Se a tela é de celular. No servidor e na hidratação vale `false` (desktop),
 * e logo depois passa a valer o tamanho real, sem erro de hidratação.
 */
export function useTelaPequena(query = QUERY_TELA_PEQUENA): boolean {
    return useSyncExternalStore(
        (avisar) => {
            const media = window.matchMedia(query);
            media.addEventListener('change', avisar);
            return () => media.removeEventListener('change', avisar);
        },
        () => window.matchMedia(query).matches,
        () => false,
    );
}
