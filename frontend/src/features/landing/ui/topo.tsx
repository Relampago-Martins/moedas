// Cabeçalho e primeira dobra da landing.
import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';
import { BotaoCabecalho, BotaoPrincipal, LinkEntrar } from './acesso';
import { LinhaDoFuturo } from './linha-do-futuro';

export function Cabecalho() {
    return (
        <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-5">
            <Link
                href="/"
                aria-label="Pharus, página inicial"
                className="rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
                <Logo comNome />
            </Link>
            <nav className="flex items-center gap-2">
                <LinkEntrar />
                <BotaoCabecalho />
            </nav>
        </header>
    );
}

export function Topo() {
    return (
        // No celular, o topo ocupa a tela inteira: título, linha e botão, nessa
        // ordem. O `contents` solta os filhos do bloco de texto para isso.
        <section className="flex min-h-[min(100svh,54rem)] flex-col overflow-hidden sm:block sm:min-h-0">
            <div className="shrink-0">
                <Cabecalho />
            </div>
            <div className="contents sm:mx-auto sm:flex sm:max-w-4xl sm:flex-col sm:items-center sm:px-6 sm:pt-14 sm:text-center lg:pt-16">
                <h1 className="px-4 pt-4 font-display text-[clamp(2.25rem,11.4vw,3.25rem)] leading-[1.04] tracking-[-0.01em] text-primary sm:p-0 sm:text-[clamp(2.5rem,1.5rem+4.4vw,4.75rem)]">
                    <span className="block text-balance">
                        Seu futuro merece um plano.
                    </span>{' '}
                    <span className="block text-balance">
                        Comece por este mês.
                    </span>
                </h1>
                <p className="hidden max-w-[48ch] text-pretty text-muted-foreground sm:mt-6 sm:block sm:text-lg">
                    Com o Pharus, você define limites, acompanha o mês e prepara
                    o seu dinheiro para o que vem depois.
                </p>
                <div
                    id="cta-topo"
                    className="order-last flex w-full flex-col items-center gap-2 px-4 pt-4 pb-6 sm:mt-8 sm:w-auto sm:p-0"
                >
                    <BotaoPrincipal className="w-full sm:w-auto" />
                    <span className="text-xs text-muted-foreground">
                        Gratuito e sem cartão de crédito.
                    </span>
                </div>
            </div>
            <div className="relative mt-12 min-h-72 flex-1 sm:mt-10 sm:min-h-0 lg:mt-4">
                <LinhaDoFuturo />
            </div>
        </section>
    );
}
