// Cabeçalho e primeira dobra da landing.
import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';
import { BotaoCabecalho, BotaoPrincipal, LinkEntrar } from './acesso';
import { DemoMes } from './demo-mes';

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
        <section className="relative overflow-hidden">
            {/* Luz suave da cor primária atrás do topo. */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_60%_55%_at_70%_20%,var(--color-primary),transparent)] opacity-[0.07] dark:opacity-[0.12]"
            />
            <Cabecalho />
            <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pt-1 pb-16 sm:px-6 md:pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:pt-12">
                <div className="flex flex-col items-start gap-3.5 lg:gap-6">
                    <p className="hidden items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
                        <span
                            aria-hidden
                            className="size-1.5 rounded-full bg-secondary"
                        />
                        Finanças pessoais para quem está começando
                    </p>
                    <h1 className="font-display text-[clamp(2.25rem,1.3rem+4.2vw,4.25rem)] leading-[1.04] tracking-[-0.01em] text-balance text-primary">
                        Saiba quanto ainda pode gastar este mês
                    </h1>
                    <p className="max-w-[46ch] text-pretty text-muted-foreground sm:text-lg">
                        <span className="text-[0.9375rem] sm:hidden">
                            Registre gastos, defina limites e planeje o seu mês.
                        </span>
                        <span className="hidden sm:inline">
                            Registre o que entra e o que sai, defina limites
                            para cada categoria e veja, a cada gasto, quanto
                            ainda cabe no seu mês. O Pharus foi feito para quem
                            está começando a cuidar da própria vida financeira.
                        </span>
                    </p>
                    <div
                        id="cta-topo"
                        className="flex w-full flex-col gap-2 sm:w-auto"
                    >
                        <BotaoPrincipal className="w-full sm:w-auto" />
                        <span className="text-center text-xs text-muted-foreground sm:text-left">
                            Gratuito e sem cartão de crédito.
                        </span>
                    </div>
                </div>
                <p className="sr-only">
                    Demonstração do app: uma despesa de cinema é registrada, o
                    valor que ainda pode ser gasto no mês diminui e o Pharus
                    avisa que a categoria Lazer chegou a 86% do limite.
                </p>
                <DemoMes />
            </div>
        </section>
    );
}
