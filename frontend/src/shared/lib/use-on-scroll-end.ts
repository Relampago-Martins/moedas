import { useCallback, useEffect, useRef } from 'react';

/** Quanto antes do fim da lista o callback dispara. */
const DISTANCE = '300px';

/**
 * Chama `callback` quando a rolagem chega perto do fim da lista.
 *
 * Coloque a ref retornada em um elemento vazio depois do último item. Desligue
 * com `enabled` enquanto carrega ou quando não há mais nada: ao religar, o
 * callback dispara de novo se o fim continuar na tela.
 */
export function useOnScrollEnd(callback: () => void, enabled: boolean) {
    const callbackRef = useRef(callback);
    useEffect(() => {
        callbackRef.current = callback;
    });

    return useCallback(
        (element: HTMLElement | null) => {
            if (!element || !enabled) return;
            const observer = new IntersectionObserver(
                ([entry]) => entry.isIntersecting && callbackRef.current(),
                // A margem só vale em relação a quem rola, que pode não ser a página.
                {
                    root: getScrollParent(element),
                    rootMargin: `0px 0px ${DISTANCE} 0px`,
                },
            );
            observer.observe(element);
            return () => observer.disconnect();
        },
        [enabled],
    );
}

function getScrollParent(element: HTMLElement): HTMLElement | null {
    let parent = element.parentElement;
    while (parent) {
        if (/auto|scroll/.test(getComputedStyle(parent).overflowY)) {
            return parent;
        }
        parent = parent.parentElement;
    }
    return null;
}
