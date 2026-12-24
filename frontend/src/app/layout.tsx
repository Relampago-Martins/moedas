import { ThemeProvider } from '@/components/theme-provider';
import { poppins } from '@/shared/lib/fonts';
import { EmotionRegistry } from '@/shared/ui/emotion-registry';
import ReactQueryProvider from '@/shared/ui/react-query-provider';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { RegistroPwa } from '@/shared/ui/custom/registro-pwa';
import type { Metadata, Viewport } from 'next';
import '@phosphor-icons/web/bold';
import '@phosphor-icons/web/regular';
import '@phosphor-icons/web/thin';
import './globals.css';

export const metadata: Metadata = {
    title: 'Pharus',
    description: 'O seu app para controle financeiro',
    applicationName: 'Pharus',
    appleWebApp: {
        capable: true,
        title: 'Pharus',
        statusBarStyle: 'default',
    },
};

export const viewport: Viewport = {
    // O app abre no tema claro, mesmo com o sistema no escuro.
    themeColor: '#f1f5f9',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR" suppressHydrationWarning>
            <head>
                <meta charSet="UTF-8" />
                {/* <link rel="icon" href="/favicon.ico" /> */}
            </head>
            <body className={poppins.className}>
                <EmotionRegistry>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="light"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <ReactQueryProvider>{children}</ReactQueryProvider>
                    </ThemeProvider>
                </EmotionRegistry>
                <RegistroPwa />
                <Analytics />
                <SpeedInsights sampleRate={0.5} />
            </body>
        </html>
    );
}
