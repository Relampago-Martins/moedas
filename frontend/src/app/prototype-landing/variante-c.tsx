'use client';
// PROTÓTIPO, variante C "Mosaico":
// topo com uma colagem de componentes variados do app; o básico; diferenciais em linhas
// alternadas; carrossel de telas.
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';
import { CarrosselTelas, SecaoBasico } from './c-secoes';
import { BotoesAcesso, SeloEmBreve, TEXTO } from './comum';
import { ColagemComponentes } from './colagem';
import { LIMITES } from './dados';
import { PreviaAnotacao, PreviaCaixinhas } from './previas';

export const nomeC = 'Mosaico';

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

export function VarianteC({ logado }: { logado: boolean }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <section className="relative overflow-hidden bg-background">
                <div className="absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(ellipse_at_top,var(--color-primary)_0%,transparent_70%)] opacity-[0.08] md:h-full" />
                <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                    <Logo comNome />
                    <Link
                        href={logado ? '/dashboard' : '/login'}
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        {logado ? 'Ir para o meu Pharus' : 'Entrar'}
                    </Link>
                </header>
                <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 pt-0 pb-16 md:grid-cols-[1fr_1.1fr] md:gap-12 md:pt-10 md:pb-24">
                    <div className="flex flex-col gap-4 md:gap-6">
                        <h1 className="font-[family-name:var(--font-fantasma)] text-[2.5rem] leading-[1.02] text-balance text-primary md:text-7xl">
                            {TEXTO.titulo}
                        </h1>
                        <p className="max-w-[46ch] text-muted-foreground md:hidden">
                            Organize o que entra e o que sai e planeje os próximos meses.
                        </p>
                        <p className="hidden max-w-[46ch] text-lg text-muted-foreground md:block">
                            {TEXTO.subtitulo}
                        </p>
                        <BotoesAcesso logado={logado} />
                    </div>
                    <ColagemComponentes />
                </div>
            </section>

            <SecaoBasico />

            <section className="bg-card/40">
                <div className="mx-auto max-w-6xl px-6 py-24">
                    <div className="mb-16 max-w-2xl">
                        <h2 className="font-[family-name:var(--font-fantasma)] text-4xl text-balance text-primary">
                            Feito para planejar, não só para anotar
                        </h2>
                        <p className="mt-3 text-muted-foreground">
                            Registrar o que você gasta é o começo. O Pharus usa esses
                            números para mostrar para onde o seu mês está indo.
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

            <CarrosselTelas />

            <section className="mx-auto max-w-6xl px-6 py-24">
                <h2 className="mb-10 font-[family-name:var(--font-fantasma)] text-3xl text-primary">
                    Como funciona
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
                <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-24 text-center">
                    <h2 className="font-[family-name:var(--font-fantasma)] text-5xl text-balance text-primary">
                        {TEXTO.chamadaFinal}
                    </h2>
                    <BotoesAcesso logado={logado} className="justify-center" />
                </div>
            </section>
        </div>
    );
}
