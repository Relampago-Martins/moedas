import type { MetadataRoute } from 'next';

// Manifesto do app instalável (PWA). As cores são as do tema claro:
// --background, no fundo da abertura e na barra do sistema.
export default function manifest(): MetadataRoute.Manifest {
    return {
        id: '/',
        name: 'Pharus: planejamento financeiro pessoal',
        short_name: 'Pharus',
        description:
            'Defina limites por categoria, acompanhe cada gasto e planeje o seu futuro financeiro.',
        lang: 'pt-BR',
        start_url: '/dashboard',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f1f5f9',
        theme_color: '#f1f5f9',
        categories: ['finance', 'productivity'],
        icons: [
            {
                src: '/icones/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
                purpose: 'any',
            },
            {
                src: '/icones/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'any',
            },
            {
                src: '/icones/icon-maskable-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],
    };
}
