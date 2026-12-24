// Seções finais da landing: como funciona, segurança, convite final e rodapé.
import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';
import { BotaoPrincipal } from './acesso';
import { TituloSecao } from './secoes-produto';

const PASSOS = [
    {
        nome: 'Crie sua conta',
        texto: 'Com o Google ou com e-mail e senha, em menos de um minuto.',
    },
    {
        nome: 'Registre suas movimentações',
        texto: 'Cadastre suas contas e anote o que entra e o que sai.',
    },
    {
        nome: 'Monte o orçamento do mês',
        texto: 'Escolha seus limites e acompanhe a situação de cada categoria.',
    },
];

const GARANTIAS = [
    {
        icone: 'ph-lock-key',
        nome: 'Sem senha de banco',
        texto: 'Você registra suas movimentações. O Pharus não pede acesso à sua conta bancária.',
    },
    {
        icone: 'ph-eye-slash',
        nome: 'Sem anúncios',
        texto: 'Seus dados não são vendidos nem usados para anúncios.',
    },
    {
        icone: 'ph-shield-check',
        nome: 'Conexão protegida',
        texto: 'Tudo trafega por conexão criptografada, com login por e-mail ou Google.',
    },
];

export function SecaoComoFunciona() {
    return (
        <section className="border-y bg-card/60">
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
                <TituloSecao className="mb-10 md:mb-14">
                    Comece em três passos
                </TituloSecao>
                <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
                    {PASSOS.map((p, i) => (
                        <li key={p.nome} className="flex gap-4">
                            <span
                                aria-hidden
                                className="w-9 shrink-0 font-display text-6xl leading-none text-secondary tabular-nums sm:w-auto"
                            >
                                {i + 1}
                            </span>
                            <div className="flex flex-col gap-1 pt-1">
                                <h3 className="font-semibold">{p.nome}</h3>
                                <p className="text-sm text-pretty text-muted-foreground">
                                    {p.texto}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function SecaoSeguranca() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
                <div className="flex flex-col gap-3">
                    <TituloSecao>Seu dinheiro é assunto seu</TituloSecao>
                    <p className="max-w-[40ch] text-pretty text-muted-foreground">
                        Você decide o que registrar. O Pharus guarda os seus
                        números para você planejar, e só isso.
                    </p>
                    <Link
                        href="/privacidade-e-termos"
                        className="inline-flex items-center gap-1.5 self-start py-1 text-sm font-medium text-primary hover:underline"
                    >
                        Ler a política de privacidade e os termos
                        <i className="ph ph-arrow-right" aria-hidden />
                    </Link>
                </div>
                <ul className="grid gap-4 sm:grid-cols-3">
                    {GARANTIAS.map((g) => (
                        <li
                            key={g.nome}
                            className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-2xl border bg-card p-5 sm:flex sm:flex-col sm:gap-3"
                        >
                            <span className="row-span-2 flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <i
                                    className={`ph ${g.icone} text-xl`}
                                    aria-hidden
                                />
                            </span>
                            <h3 className="font-semibold">{g.nome}</h3>
                            <p className="text-sm text-pretty text-muted-foreground">
                                {g.texto}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/** `extra` aparece embaixo do botão principal (ex.: "Instalar o app"). */
export function SecaoConviteFinal({ extra }: { extra?: React.ReactNode }) {
    return (
        <section
            id="convite-final"
            className="relative overflow-hidden border-t"
        >
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_100%,var(--color-primary),transparent)] opacity-[0.07] dark:opacity-[0.12]"
            />
            <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6 md:py-28">
                <figure className="flex flex-col gap-2">
                    <blockquote className="text-pretty text-muted-foreground italic sm:text-lg">
                        “Nenhum vento é favorável para quem não sabe a que porto
                        se dirige.”
                    </blockquote>
                    <figcaption className="text-sm text-muted-foreground">
                        Sêneca
                    </figcaption>
                </figure>
                <TituloSecao className="text-[clamp(2.1rem,1.5rem+2.6vw,3.5rem)] leading-[1.08]">
                    Comece o próximo mês com um plano
                </TituloSecao>
                <div className="flex w-full flex-col items-center gap-2">
                    <BotaoPrincipal className="w-full sm:w-auto" />
                    <span className="text-xs text-muted-foreground">
                        Gratuito e sem cartão de crédito.
                    </span>
                    {extra}
                </div>
            </div>
        </section>
    );
}

/** `extra` entra no fim dos links do rodapé. */
export function Rodape({ extra }: { extra?: React.ReactNode }) {
    return (
        <footer className="border-t">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 pb-28 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-10">
                <div className="flex items-center gap-3">
                    <Logo className="size-8" />
                    <span className="text-sm text-muted-foreground">
                        Pharus · Planejamento financeiro pessoal
                    </span>
                </div>
                <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                    <Link
                        href="/login"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        Entrar
                    </Link>
                    <Link
                        href="/signin"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        Criar conta
                    </Link>
                    <Link
                        href="/privacidade-e-termos"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        Privacidade e termos
                    </Link>
                    {extra}
                </nav>
            </div>
        </footer>
    );
}
