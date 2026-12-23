'use client';
// PROTÓTIPO, variante C "Mosaico": hero cheio na cor primária com uma parede
// inclinada de movimentações rolando; o básico do app; diferenciais em linhas
// alternadas; carrossel de telas.
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { Logo } from '@/shared/ui/custom/logo';
import { CarrosselTelas, SecaoBasico } from './c-secoes';
import { BotoesAcesso, SeloEmBreve, TEXTO } from './comum';
import { LIMITES, MOVIMENTACOES } from './dados';
import { PreviaAnotacao, PreviaCaixinhas } from './previas';

export const nomeC = 'Mosaico';

function Coluna({ inicio, duracao }: { inicio: number; duracao: number }) {
    const itens = [...MOVIMENTACOES.slice(inicio), ...MOVIMENTACOES.slice(0, inicio)];
    const lista = [...itens, ...itens];
    return (
        <div
            className="flex w-[22rem] shrink-0 flex-col gap-3 motion-safe:animate-[subir_var(--d)_linear_infinite]"
            style={{ ['--d' as string]: `${duracao}s` }}
        >
            {lista.map((m, i) => (
                <div key={i} className="rounded-md shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)]">
                    <ItemMovimentacao gasto={m} />
                </div>
            ))}
        </div>
    );
}

function ParedeComponentes() {
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[66%] bottom-0 overflow-hidden md:top-0 md:left-[45%]"
        >
            <style>{`@keyframes subir { from { transform: translateY(0) } to { transform: translateY(-50%) } }`}</style>
            <div className="absolute -top-1/2 left-0 flex gap-4 [transform:rotate(-10deg)]">
                <Coluna inicio={0} duracao={40} />
                <Coluna inicio={3} duracao={52} />
                <Coluna inicio={5} duracao={36} />
                <Coluna inicio={2} duracao={46} />
            </div>
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary to-transparent md:inset-y-0 md:right-auto md:h-auto md:w-40 md:bg-gradient-to-r" />
        </div>
    );
}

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
            <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
                <ParedeComponentes />
                <div className="relative mx-auto flex min-h-[820px] max-w-6xl flex-col px-6 py-6 md:min-h-[640px]">
                    <header className="flex items-center justify-between">
                        <div className="rounded-lg bg-background px-3 py-2">
                            <Logo comNome />
                        </div>
                    </header>
                    <div className="flex max-w-lg flex-col gap-6 py-12 md:my-auto md:py-16">
                        <h1 className="font-[family-name:var(--font-fantasma)] text-6xl leading-[1.02] text-balance md:text-7xl">
                            {TEXTO.titulo}
                        </h1>
                        <p className="max-w-[46ch] text-lg text-primary-foreground/85">
                            {TEXTO.subtitulo}
                        </p>
                        <BotoesAcesso logado={logado} invertido />
                    </div>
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
