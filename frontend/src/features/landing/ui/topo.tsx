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

/** Luzes largas e lentas atrás do topo. Gradiente em vez de blur, que pesa no Safari. */
function Aurora() {
    return (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <span className="absolute -top-1/3 -left-1/4 h-[110%] w-[75%] bg-[radial-gradient(closest-side,var(--luz-fria),transparent)] opacity-25 motion-safe:animate-aurora" />
            <span className="absolute -top-1/4 -right-1/4 h-[105%] w-[75%] bg-[radial-gradient(closest-side,var(--luz-quente),transparent)] opacity-25 motion-safe:animate-aurora motion-safe:[animation-delay:-9s]" />
        </div>
    );
}

export function Topo() {
    return (
        // No celular a ordem é título, linha e botão, e o botão precisa caber na
        // tela com as barras do navegador abertas; por isso a linha tem altura
        // fixa e só os espaços em volta dela crescem com a tela. O `contents`
        // solta os filhos do bloco de texto para isso.
        <section className="relative isolate flex flex-col overflow-hidden sm:block">
            <Aurora />
            <div className="shrink-0">
                <Cabecalho />
            </div>
            <div className="contents sm:mx-auto sm:flex sm:max-w-4xl sm:flex-col sm:items-center sm:px-6 sm:pt-14 sm:text-center lg:pt-16">
                <h1 className="px-4 pt-4 font-display text-[clamp(2.25rem,11.4vw,3.25rem)] leading-[1.04] tracking-[-0.01em] text-balance text-primary sm:p-0 sm:text-[clamp(2.5rem,1.5rem+4.4vw,4.75rem)]">
                    O app que acompanha a sua evolução financeira
                </h1>
                <p className="mt-3 max-w-[48ch] px-4 text-balance text-muted-foreground sm:mt-6 sm:px-0 sm:text-lg">
                    <span className="sm:hidden">
                        Do controle do mês às suas maiores metas, em um só
                        lugar.
                    </span>
                    <span className="hidden sm:inline">
                        Defina limites, veja para onde vai o seu dinheiro e
                        prepare o que vem depois.
                    </span>
                </p>
                <div
                    id="cta-topo"
                    className="order-last flex w-full flex-col items-center gap-4 px-4 pt-[clamp(1.5rem,28svh-8.125rem,5rem)] pb-8 sm:mt-8 sm:w-auto sm:gap-2 sm:p-0"
                >
                    <BotaoPrincipal className="w-full sm:w-auto" />
                    <span className="text-xs text-muted-foreground">
                        Gratuito e sem cartão de crédito.
                    </span>
                </div>
            </div>
            <div className="relative mt-[clamp(2.25rem,25svh-6.375rem,5.5rem)] h-50 sm:mt-16 sm:h-auto lg:mt-4">
                <LinhaDoFuturo />
            </div>
        </section>
    );
}
