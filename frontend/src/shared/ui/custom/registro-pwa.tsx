'use client';
import { iniciarInstalacao } from '@/shared/lib/pwa';
import { useEffect } from 'react';

/**
 * Registra o service worker (só em produção, para não atrapalhar o `next dev`)
 * e começa a ouvir o pedido de instalação do navegador.
 */
export function RegistroPwa() {
    useEffect(() => {
        iniciarInstalacao();
        if (
            process.env.NODE_ENV !== 'production' ||
            !('serviceWorker' in navigator)
        ) {
            return;
        }
        navigator.serviceWorker
            .register('/sw.js', { scope: '/', updateViaCache: 'none' })
            .catch(() => {
                // Sem service worker o site funciona igual; só perde a página offline.
            });
    }, []);
    return null;
}
