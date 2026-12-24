'use client';

import createCache, { type EmotionCache } from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { useServerInsertedHTML } from 'next/navigation';
import { useState } from 'react';

/**
 * Cache do Emotion para o App Router.
 *
 * O react-pro-sidebar estiliza seus componentes com Emotion. Sem este cache,
 * o Emotion solta um `<style>` no meio do HTML do servidor (ao lado da
 * barra lateral) que não existe no cliente, e o React acusa erro de
 * hidratação. Aqui os estilos gerados no servidor são coletados e enviados
 * no `<head>` via `useServerInsertedHTML`.
 */
function criarCache() {
    const cache: EmotionCache = createCache({ key: 'css' });
    cache.compat = true;

    let inseridos: string[] = [];
    const insertOriginal = cache.insert;
    cache.insert = (...args) => {
        const serialized = args[1];
        if (cache.inserted[serialized.name] === undefined) {
            inseridos.push(serialized.name);
        }
        return insertOriginal(...args);
    };

    const flush = () => {
        const anteriores = inseridos;
        inseridos = [];
        return anteriores;
    };

    return { cache, flush };
}

export function EmotionRegistry({ children }: { children: React.ReactNode }) {
    const [{ cache, flush }] = useState(criarCache);

    useServerInsertedHTML(() => {
        const nomes = flush();
        if (nomes.length === 0) return null;

        const estilos = nomes
            .map((nome) => cache.inserted[nome])
            .filter((estilo) => typeof estilo === 'string')
            .join('');

        return (
            <style
                key={cache.key}
                data-emotion={`${cache.key} ${nomes.join(' ')}`}
                dangerouslySetInnerHTML={{ __html: estilos }}
            />
        );
    });

    return <CacheProvider value={cache}>{children}</CacheProvider>;
}
