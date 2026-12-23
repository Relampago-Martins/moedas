'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { type ThemeProviderProps } from 'next-themes';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
    return (
        <NextThemesProvider
            // O next-themes injeta um <script> para aplicar o tema antes da
            // primeira pintura. O React 19 avisa quando um componente renderiza
            // <script> no cliente ("Encountered a script tag..."). Seguindo o guia
            // do Next, o script é executável só no HTML do servidor; no cliente vira
            // `text/plain` e o React não reclama (o next-themes já usa
            // suppressHydrationWarning nele).
            scriptProps={{
                type:
                    typeof window === 'undefined'
                        ? 'text/javascript'
                        : 'text/plain',
            }}
            {...props}
        >
            {children}
        </NextThemesProvider>
    );
}
