'use client';
// PROTÓTIPO, variante B "Experimente": hero centrado e um painel em que o
// visitante registra despesas de exemplo e vê o orçamento reagir.
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { numberToCurrency } from '@/shared/lib/utils';
import { Categoria } from '@/types/models/categoria';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { BotoesAcesso, Cabecalho, SeloEmBreve, TEXTO } from './comum';
import { CATEGORIAS, limite, movimentacao, MOVIMENTACOES } from './dados';

export const nomeB = 'Experimente';

const EXEMPLOS: { descricao: string; valor: number; cat: Categoria }[] = [
    { descricao: 'Pizza com a turma', valor: 46, cat: CATEGORIAS.lazer },
    { descricao: 'Feira da semana', valor: 85, cat: CATEGORIAS.alimentacao },
    { descricao: 'Corrida de aplicativo', valor: 24, cat: CATEGORIAS.transporte },
    { descricao: 'Ingresso do show', valor: 120, cat: CATEGORIAS.lazer },
];

const LIMITE_INICIAL = { LAZ: 250, ALI: 800, TRA: 110 } as const;

function Demonstracao() {
    const [lista, setLista] = useState(MOVIMENTACOES.slice(1, 4));
    const [gastos, setGastos] = useState<Record<string, number>>({
        LAZ: 150,
        ALI: 520,
        TRA: 60,
    });

    function registrar(e: (typeof EXEMPLOS)[number]) {
        setLista((l) => [movimentacao(e.descricao, e.valor, e.cat), ...l].slice(0, 4));
        setGastos((g) => ({ ...g, [e.cat.sigla]: g[e.cat.sigla] + e.valor }));
    }
    function recomecar() {
        setLista(MOVIMENTACOES.slice(1, 4));
        setGastos({ LAZ: 150, ALI: 520, TRA: 60 });
    }

    const cats = [CATEGORIAS.lazer, CATEGORIAS.alimentacao, CATEGORIAS.transporte];

    return (
        <div className="grid gap-6 rounded-2xl border bg-card p-4 shadow-[0_24px_64px_-32px_rgba(0,22,117,0.35)] md:grid-cols-[1fr_1.1fr] md:p-6">
            <div className="flex flex-col gap-4">
                <div>
                    <p className="font-medium">Registre uma despesa de exemplo</p>
                    <p className="text-sm text-muted-foreground">
                        Toque em uma opção e veja o orçamento ao lado mudar.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {EXEMPLOS.map((e) => (
                        <button
                            key={e.descricao}
                            type="button"
                            onClick={() => registrar(e)}
                            className="rounded-full border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                            {e.descricao} · {numberToCurrency(e.valor)}
                        </button>
                    ))}
                </div>
                <div className="flex flex-col gap-2">
                    <AnimatePresence initial={false} mode="popLayout">
                        {lista.map((m) => (
                            <motion.div key={m.id} layout className="pointer-events-none">
                                <ItemMovimentacao gasto={m} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
                <button
                    type="button"
                    onClick={recomecar}
                    className="self-start text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                    Recomeçar exemplo
                </button>
            </div>
            <div className="flex flex-col gap-3">
                <p className="font-medium">Orçamento de dezembro</p>
                {cats.map((c) => (
                    <motion.div key={c.sigla} layout>
                        <CardLimiteCategoria
                            limite={limite(
                                c,
                                gastos[c.sigla],
                                LIMITE_INICIAL[c.sigla as keyof typeof LIMITE_INICIAL],
                            )}
                        />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export function VarianteB({ logado }: { logado: boolean }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Cabecalho logado={logado} />

            <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 pt-14 pb-12 text-center">
                <h1 className="font-[family-name:var(--font-fantasma)] text-5xl leading-[1.05] text-balance text-primary md:text-7xl">
                    {TEXTO.titulo}
                </h1>
                <p className="max-w-[56ch] text-lg text-muted-foreground">
                    {TEXTO.subtitulo}
                </p>
                <BotoesAcesso logado={logado} className="justify-center" />
            </section>

            <section className="mx-auto max-w-5xl px-6 pb-20">
                <Demonstracao />
            </section>

            <section className="mx-auto max-w-5xl px-6 py-16">
                <dl className="divide-y border-y">
                    {TEXTO.diferenciais.map((d) => (
                        <div
                            key={d.nome}
                            className="grid gap-2 py-8 md:grid-cols-[220px_1fr] md:gap-10"
                        >
                            <dt className="flex items-center gap-3">
                                <span className="font-[family-name:var(--font-fantasma)] text-2xl text-primary">
                                    {d.nome}
                                </span>
                                {d.emBreve && <SeloEmBreve />}
                            </dt>
                            <dd className="max-w-[60ch] text-muted-foreground md:text-lg">
                                {d.texto}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="mx-auto max-w-5xl px-6 py-16">
                <h2 className="mb-8 font-[family-name:var(--font-fantasma)] text-3xl text-primary">
                    Como funciona
                </h2>
                <ol className="relative flex flex-col gap-8 border-l-2 border-border pl-8">
                    {TEXTO.passos.map((p, i) => (
                        <li key={p.nome} className="relative">
                            <span className="absolute top-0 -left-[45px] flex size-7 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground tabular-nums">
                                {i + 1}
                            </span>
                            <p className="font-medium">{p.nome}</p>
                            <p className="text-sm text-muted-foreground">{p.texto}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="mx-auto mb-16 max-w-5xl px-6">
                <div className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground">
                    <h2 className="font-[family-name:var(--font-fantasma)] text-4xl text-balance">
                        {TEXTO.chamadaFinal}
                    </h2>
                    <BotoesAcesso logado={logado} invertido className="justify-center" />
                </div>
            </section>
        </div>
    );
}
