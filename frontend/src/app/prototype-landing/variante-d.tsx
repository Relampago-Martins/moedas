'use client';
// PROTÓTIPO, variante D "Farol": topo com farol 3D iluminando o mar, metáfora
// naval (marujo, boia, porto) e a frase de Sêneca como meta do app.
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';
import { CarrosselTelas, SecaoBasico } from './c-secoes';
import { ChapeuCena } from './chapeu-cena';
import { BotoesAcesso, SeloEmBreve, TEXTO } from './comum';
import { LIMITES } from './dados';
import { FarolCena } from './farol-cena';
import { PreviaAnotacao, PreviaCaixinhas } from './previas';

export const nomeD = 'Farol';

const METAFORA = [
    { icone: 'ph-anchor', nome: 'O porto', texto: 'É a sua meta: a viagem, a reserva, o mês sem aperto.' },
    { icone: 'ph-compass', nome: 'A rota', texto: 'É o orçamento: quanto você pode gastar para chegar lá.' },
    { icone: 'ph-lighthouse', nome: 'O farol', texto: 'É o Pharus: mostra onde você está e avisa quando sai do rumo.' },
];

function Diferencial({ indice }: { indice: number }) {
    if (indice === 1) return <PreviaCaixinhas />;
    if (indice === 2) return <PreviaAnotacao />;
    return (
        <div className="grid w-full max-w-md gap-3">
            {LIMITES.map((l) => (
                <CardLimiteCategoria key={l.categoria.sigla} limite={l} />
            ))}
        </div>
    );
}

function Topo({ logado }: { logado: boolean }) {
    return (
        <section className="relative isolate flex flex-col overflow-hidden bg-primary text-primary-foreground md:h-[100svh] md:max-h-[880px] md:min-h-[680px]">
            <FarolCena className="absolute inset-x-0 bottom-0 -z-10 h-[340px] md:inset-0 md:h-auto" />
            <div className="absolute inset-x-0 bottom-[260px] -z-10 h-24 bg-gradient-to-b from-primary to-transparent md:inset-0 md:h-auto md:bg-gradient-to-r md:via-primary/40" />
            <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
                <div className="rounded-lg bg-background px-3 py-2">
                    <Logo comNome />
                </div>
                <Link
                    href={logado ? '/dashboard' : '/login'}
                    className="text-sm font-medium text-primary-foreground hover:underline"
                >
                    {logado ? 'Ir para o meu Pharus' : 'Entrar'}
                </Link>
            </header>
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pt-4 pb-[320px] md:justify-center md:pt-0 md:pb-24">
                <div className="flex max-w-xl flex-col gap-6">
                    <h1 className="font-[family-name:var(--font-fantasma)] text-5xl leading-[1.02] text-balance md:text-7xl">
                        {TEXTO.titulo}
                    </h1>
                    <figure className="flex gap-3 text-primary-foreground/90">
                        <i className="ph ph-quotes mt-1 text-2xl" aria-hidden />
                        <div>
                            <blockquote className="italic md:text-lg">
                                Nenhum vento é favorável para quem não sabe a que porto se dirige.
                            </blockquote>
                            <figcaption className="mt-1 text-sm text-primary-foreground/70">Sêneca</figcaption>
                        </div>
                    </figure>
                    <p className="max-w-[46ch] text-primary-foreground/85">
                        O Pharus é o farol das suas finanças: organiza o que entra e o que
                        sai e ajuda você a traçar a rota dos próximos meses com orçamentos,
                        caixinhas e anotações.
                    </p>
                    <BotoesAcesso logado={logado} invertido />
                </div>
            </div>
        </section>
    );
}

export function VarianteD({ logado }: { logado: boolean }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Topo logado={logado} />

            <section className="mx-auto max-w-6xl px-6 pt-24 pb-8">
                <h2 className="font-[family-name:var(--font-fantasma)] text-4xl text-balance text-primary">
                    Você no leme, o Pharus iluminando o caminho
                </h2>
                <div className="mt-10 grid gap-10 md:grid-cols-3">
                    {METAFORA.map((m) => (
                        <div key={m.nome} className="flex gap-4">
                            <i className={`ph ${m.icone} text-3xl text-primary`} aria-hidden />
                            <div>
                                <p className="font-semibold">{m.nome}</p>
                                <p className="text-sm text-muted-foreground">{m.texto}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <SecaoBasico
                titulo="O diário de bordo"
                subtitulo="Todo marujo anota o que acontece na viagem. Antes de traçar a rota, registre onde você está."
            />

            <section className="bg-card/40">
                <div className="mx-auto max-w-6xl px-6 py-24">
                    <div className="mb-16 max-w-2xl">
                        <h2 className="font-[family-name:var(--font-fantasma)] text-4xl text-balance text-primary">
                            A carta de navegação
                        </h2>
                        <p className="mt-3 text-muted-foreground">
                            Com o diário em dia, o Pharus ajuda você a traçar a rota até o seu
                            porto e a perceber quando o mês começa a sair do rumo.
                        </p>
                    </div>
                    <div className="flex flex-col gap-24">
                        {TEXTO.diferenciais.map((d, i) => (
                            <div
                                key={d.nome}
                                className={`flex flex-col items-center gap-10 md:flex-row ${i % 2 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="flex w-full flex-1 flex-col gap-3">
                                    <div className="flex items-center gap-3">
                                        <i className={`ph ${d.icone} text-3xl text-brand-orange`} aria-hidden />
                                        <h3 className="text-2xl font-semibold">{d.nome}</h3>
                                        {d.emBreve && <SeloEmBreve />}
                                    </div>
                                    <p className="max-w-[44ch] text-muted-foreground">{d.texto}</p>
                                </div>
                                <div className="flex w-full flex-1 justify-center">
                                    <Diferencial indice={i} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CarrosselTelas titulo="Um passeio pelo convés" />

            <section className="mx-auto max-w-6xl px-6 py-24">
                <h2 className="mb-10 font-[family-name:var(--font-fantasma)] text-3xl text-primary">
                    Como zarpar
                </h2>
                <div className="grid gap-10 md:grid-cols-3">
                    {TEXTO.passos.map((p, i) => (
                        <div key={p.nome} className="flex gap-4">
                            <span className="font-[family-name:var(--font-fantasma)] text-6xl leading-none text-brand-orange tabular-nums">
                                {i + 1}
                            </span>
                            <div>
                                <p className="font-medium">{p.nome}</p>
                                <p className="text-sm text-muted-foreground">{p.texto}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="border-t">
                <div className="mx-auto grid max-w-6xl items-center gap-6 px-6 py-20 md:grid-cols-2">
                    <div className="flex flex-col gap-6">
                        <h2 className="font-[family-name:var(--font-fantasma)] text-5xl text-balance text-primary">
                            Defina o seu porto
                        </h2>
                        <p className="max-w-[40ch] text-muted-foreground">
                            {TEXTO.chamadaFinal}. O Pharus cuida de manter a luz acesa.
                        </p>
                        <BotoesAcesso logado={logado} />
                    </div>
                    <ChapeuCena className="h-72 w-full md:h-80" />
                </div>
            </section>
        </div>
    );
}
