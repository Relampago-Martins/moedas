import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';
import { BotaoPrincipal } from './botao-principal';
import { Revelar } from './revelar';

export function Identificacao() {
    return (
        <section className="border-y bg-card/60">
            <Revelar className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
                <p className="font-display text-2xl leading-snug text-balance text-foreground sm:text-4xl">
                    O salário entra e, quando você percebe, já acabou.
                </p>
                <p className="mx-auto mt-5 max-w-[56ch] text-lg text-pretty text-muted-foreground">
                    Ninguém nasce sabendo organizar dinheiro. O primeiro passo é
                    enxergar para onde ele vai; o segundo é decidir para onde
                    ele deve ir.
                </p>
            </Revelar>
        </section>
    );
}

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

export function Passos() {
    return (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-28">
            <h2 className="mb-10 font-display text-3xl text-primary sm:text-4xl">
                Como funciona
            </h2>
            <ol className="grid gap-8 sm:gap-10 md:grid-cols-3">
                {PASSOS.map((p, i) => (
                    <Revelar
                        key={p.nome}
                        atraso={i * 0.08}
                        comoItem
                        className="flex gap-4"
                    >
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-xl text-primary-foreground tabular-nums">
                            {i + 1}
                        </span>
                        <div className="flex flex-col gap-1 pt-1">
                            <p className="text-lg font-medium">{p.nome}</p>
                            <p className="text-pretty text-muted-foreground">
                                {p.texto}
                            </p>
                        </div>
                    </Revelar>
                ))}
            </ol>
        </section>
    );
}

const GARANTIAS = [
    {
        icone: 'ph-lock-key',
        titulo: 'Nenhuma senha de banco',
        texto: 'Você registra os valores. O Pharus não se conecta à sua conta bancária.',
    },
    {
        icone: 'ph-shield-check',
        titulo: 'Login seguro',
        texto: 'Entre com sua conta Google ou com e-mail e senha.',
    },
    {
        icone: 'ph-plant',
        titulo: 'Sempre crescendo',
        texto: 'O Pharus está em desenvolvimento, e novas funções chegam com frequência.',
    },
];

export function Confianca() {
    return (
        <section className="bg-primary text-primary-foreground">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-3">
                {GARANTIAS.map((g) => (
                    <div key={g.titulo} className="flex gap-4">
                        <i className={`ph ${g.icone} text-3xl`} aria-hidden />
                        <div>
                            <p className="font-medium">{g.titulo}</p>
                            <p className="mt-1 text-sm text-pretty opacity-80">
                                {g.texto}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function ChamadaFinal() {
    return (
        <section className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-4 py-20 text-center sm:px-6 sm:py-32">
            <h2 className="font-display text-4xl leading-tight text-balance text-primary sm:text-6xl">
                Comece o próximo mês com um plano
            </h2>
            <BotaoPrincipal />
            <figure className="mt-6 max-w-[40ch] text-muted-foreground">
                <blockquote className="text-pretty italic">
                    “Nenhum vento é favorável para quem não sabe a que porto se
                    dirige.”
                </blockquote>
                <figcaption className="mt-2 text-sm">Sêneca</figcaption>
            </figure>
        </section>
    );
}

export function Rodape() {
    return (
        <footer className="border-t">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
                <Logo comNome />
                <nav className="flex gap-6">
                    <Link
                        href="/login"
                        className="hover:text-foreground hover:underline"
                    >
                        Entrar
                    </Link>
                    <Link
                        href="/signin"
                        className="hover:text-foreground hover:underline"
                    >
                        Criar conta
                    </Link>
                </nav>
                <span>© {new Date().getFullYear()} Pharus</span>
            </div>
        </footer>
    );
}
