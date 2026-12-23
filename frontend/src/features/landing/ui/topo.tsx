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
        <section className="overflow-hidden">
            <Cabecalho />
            <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-5 text-center sm:px-6 sm:pt-14 lg:pt-16">
                <h1 className="font-display text-[clamp(2.5rem,1.5rem+4.4vw,4.75rem)] leading-[1.04] tracking-[-0.01em] text-primary">
                    <span className="block text-balance">
                        Seu futuro merece um plano.
                    </span>{' '}
                    <span className="block text-balance">
                        Comece por este mês.
                    </span>
                </h1>
                <p className="mt-5 max-w-[48ch] text-pretty text-muted-foreground sm:mt-6 sm:text-lg">
                    Com o Pharus, você define limites, acompanha o mês e prepara
                    o seu dinheiro para o que vem depois.
                </p>
                <div
                    id="cta-topo"
                    className="mt-7 flex w-full flex-col items-center gap-2 sm:mt-8 sm:w-auto"
                >
                    <BotaoPrincipal className="w-full sm:w-auto" />
                    <span className="text-xs text-muted-foreground">
                        Gratuito e sem cartão de crédito.
                    </span>
                </div>
            </div>
            <div className="mt-14 sm:mt-10 lg:mt-4">
                <LinhaDoFuturo />
            </div>
        </section>
    );
}
