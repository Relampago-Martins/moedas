'use client';
// PROTÓTIPO, variante A "Fluxo": hero dividido com uma pilha inclinada de
// movimentações que chegam sozinhas; diferenciais em linhas alternadas.
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BotoesAcesso, Cabecalho, SeloEmBreve, TEXTO } from './comum';
import { LIMITES, MOVIMENTACOES } from './dados';
import { PreviaAnotacao, PreviaCaixinhas } from './previas';

export const nomeA = 'Fluxo';

function PilhaMovimentacoes() {
    const [inicio, setInicio] = useState(0);
    useEffect(() => {
        const t = setInterval(
            () => setInicio((i) => (i + 1) % MOVIMENTACOES.length),
            2200,
        );
        return () => clearInterval(t);
    }, []);
    const visiveis = Array.from(
        { length: 4 },
        (_, i) => MOVIMENTACOES[(inicio + i) % MOVIMENTACOES.length],
    );

    return (
        <div
            aria-hidden
            className="pointer-events-none relative h-[300px] w-full md:h-[340px] [perspective:1400px]"
        >
            <div className="absolute inset-0 flex flex-col gap-3 [transform:rotateX(18deg)_rotateY(-22deg)_rotateZ(6deg)] [transform-style:preserve-3d]">
                <AnimatePresence initial={false} mode="popLayout">
                    {visiveis.map((m, i) => (
                        <motion.div
                            key={m.id}
                            layout
                            initial={{ opacity: 0, y: -40, scale: 0.96 }}
                            animate={{
                                opacity: 1 - i * 0.14,
                                y: 0,
                                scale: 1,
                            }}
                            exit={{ opacity: 0, y: 40 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="rounded-md shadow-[0_12px_32px_-12px_rgba(0,22,117,0.35)]"
                        >
                            <ItemMovimentacao gasto={m} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}

function VitrineDiferencial({ indice }: { indice: number }) {
    if (indice === 0) {
        return (
            <div className="grid w-full max-w-md gap-3">
                {LIMITES.map((l) => (
                    <CardLimiteCategoria key={l.categoria.sigla} limite={l} />
                ))}
            </div>
        );
    }
    return indice === 1 ? <PreviaCaixinhas /> : <PreviaAnotacao />;
}

export function VarianteA({ logado }: { logado: boolean }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Cabecalho logado={logado} />

            <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-10 pb-24 md:grid-cols-2">
                <div className="flex flex-col gap-6">
                    <h1 className="font-[family-name:var(--font-fantasma)] text-5xl leading-[1.05] text-balance text-primary md:text-6xl">
                        {TEXTO.titulo}
                    </h1>
                    <p className="max-w-[52ch] text-lg text-muted-foreground">
                        {TEXTO.subtitulo}
                    </p>
                    <BotoesAcesso logado={logado} />
                </div>
                <PilhaMovimentacoes />
            </section>

            <section className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16">
                {TEXTO.diferenciais.map((d, i) => (
                    <div
                        key={d.nome}
                        className={`flex flex-col items-center gap-10 md:flex-row ${i % 2 ? 'md:flex-row-reverse' : ''}`}
                    >
                        <div className="flex flex-1 flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <h2 className="font-[family-name:var(--font-fantasma)] text-3xl text-primary">
                                    {d.nome}
                                </h2>
                                {d.emBreve && <SeloEmBreve />}
                            </div>
                            <p className="max-w-[44ch] text-muted-foreground">
                                {d.texto}
                            </p>
                        </div>
                        <div className="flex w-full flex-1 justify-center">
                            <VitrineDiferencial indice={i} />
                        </div>
                    </div>
                ))}
            </section>

            <section className="mx-auto max-w-6xl px-6 py-16">
                <h2 className="mb-10 font-[family-name:var(--font-fantasma)] text-3xl text-primary">
                    Como funciona
                </h2>
                <ol className="grid gap-8 md:grid-cols-3">
                    {TEXTO.passos.map((p, i) => (
                        <li key={p.nome} className="flex flex-col gap-2 border-t-2 border-primary pt-4">
                            <span className="text-sm font-semibold text-secondary tabular-nums">
                                Passo {i + 1}
                            </span>
                            <span className="font-medium">{p.nome}</span>
                            <span className="text-sm text-muted-foreground">
                                {p.texto}
                            </span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="bg-primary text-primary-foreground">
                <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between">
                    <h2 className="font-[family-name:var(--font-fantasma)] text-4xl text-balance">
                        {TEXTO.chamadaFinal}
                    </h2>
                    <BotoesAcesso logado={logado} invertido />
                </div>
            </section>
        </div>
    );
}
