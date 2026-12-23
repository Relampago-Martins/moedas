'use client';
// PROTÓTIPO, seções da variante C: o básico do app e o carrossel de telas.
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { cn, numberToCurrency } from '@/shared/lib/utils';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { SeloEmBreve } from './comum';
import { MOVIMENTACOES } from './dados';

const BASICO = [
    { nome: 'Despesas', icone: 'ph-trend-down', texto: 'Anote cada gasto com categoria, conta e data.', emBreve: false },
    { nome: 'Receitas', icone: 'ph-trend-up', texto: 'Registre salário, vendas e tudo o que entra.', emBreve: false },
    { nome: 'Contas bancárias', icone: 'ph-bank', texto: 'Reúna suas contas e veja o saldo de cada uma.', emBreve: false },
    { nome: 'Investimentos', icone: 'ph-chart-line-up', texto: 'Acompanhe o que você aplica e quanto rende.', emBreve: true },
];

const CONTAS = [
    { apelido: 'Conta principal', banco: 'Nubank', saldo: 2380.4 },
    { apelido: 'Salário', banco: 'Itaú', saldo: 1120 },
];

export function SecaoBasico({
    titulo = 'O dia a dia em um só lugar',
    subtitulo = 'Antes de planejar, é preciso saber onde você está. O Pharus começa pelo básico.',
}: { titulo?: string; subtitulo?: string }) {
    return (
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
            <div className="flex flex-col gap-8">
                <div>
                    <h2 className="font-[family-name:var(--font-fantasma)] text-4xl text-balance text-primary">
                        {titulo}
                    </h2>
                    <p className="mt-3 max-w-[46ch] text-muted-foreground">{subtitulo}</p>
                </div>
                <ul className="flex flex-col gap-5">
                    {BASICO.map((b) => (
                        <li key={b.nome} className="flex gap-4">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <i className={`ph ${b.icone} text-xl`} aria-hidden />
                            </span>
                            <div>
                                <p className="flex items-center gap-2 font-medium">
                                    {b.nome} {b.emBreve && <SeloEmBreve />}
                                </p>
                                <p className="text-sm text-muted-foreground">{b.texto}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div aria-hidden className="pointer-events-none flex flex-col gap-3">
                <ItemMovimentacao gasto={MOVIMENTACOES[1]} />
                <ItemMovimentacao gasto={MOVIMENTACOES[0]} />
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {CONTAS.map((c) => (
                        <div key={c.apelido} className="flex items-center gap-3 rounded-xl border bg-card p-4">
                            <span className="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                                {c.banco.slice(0, 2)}
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium">{c.apelido}</p>
                                <p className="text-xs text-muted-foreground">{c.banco}</p>
                            </div>
                            <span className="ml-auto text-sm font-semibold tabular-nums">
                                {numberToCurrency(c.saldo)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

const TELAS = [
    { src: '/prototype-landing/dashboard-desktop.png', nome: 'Início', texto: 'Saldo, economia e gastos por categoria do mês.' },
    { src: '/prototype-landing/movimentacoes-desktop.png', nome: 'Movimentações', texto: 'Tudo o que entrou e saiu, com busca e filtros.' },
    { src: '/prototype-landing/orcamento-desktop.png', nome: 'Orçamento', texto: 'Limites do mês e a situação de cada categoria.' },
];

export function CarrosselTelas({ titulo = 'Uma olhada no app' }: { titulo?: string }) {
    const trilho = useRef<HTMLDivElement>(null);
    const [atual, setAtual] = useState(0);

    function irPara(i: number) {
        const el = trilho.current;
        if (!el) return;
        const destino = (i + TELAS.length) % TELAS.length;
        el.scrollTo({ left: destino * el.clientWidth, behavior: 'smooth' });
    }

    return (
        <section className="bg-card py-20">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mb-8 flex items-end justify-between gap-4">
                    <div>
                        <h2 className="font-[family-name:var(--font-fantasma)] text-3xl text-primary">
                            {titulo}
                        </h2>
                        <p className="mt-2 text-muted-foreground">{TELAS[atual].texto}</p>
                    </div>
                    <div className="flex gap-2">
                        {[-1, 1].map((d) => (
                            <button
                                key={d}
                                type="button"
                                onClick={() => irPara(atual + d)}
                                aria-label={d < 0 ? 'Tela anterior' : 'Próxima tela'}
                                className="flex size-10 items-center justify-center rounded-full border bg-background hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                            >
                                <i className={`ph ${d < 0 ? 'ph-caret-left' : 'ph-caret-right'}`} aria-hidden />
                            </button>
                        ))}
                    </div>
                </div>
                <div
                    ref={trilho}
                    onScroll={(e) => {
                        const el = e.currentTarget;
                        setAtual(Math.round(el.scrollLeft / el.clientWidth));
                    }}
                    className="flex snap-x snap-mandatory overflow-x-auto rounded-xl border [scrollbar-width:none]"
                >
                    {TELAS.map((t) => (
                        <Image
                            key={t.nome}
                            src={t.src}
                            alt={`Tela ${t.nome} do Pharus`}
                            loading="eager"
                            width={1440}
                            height={900}
                            className="aspect-[16/10] w-full shrink-0 snap-center object-cover object-left-top"
                        />
                    ))}
                </div>
                <div className="mt-4 flex justify-center gap-2">
                    {TELAS.map((t, i) => (
                        <button
                            key={t.nome}
                            type="button"
                            onClick={() => irPara(i)}
                            className={cn(
                                'rounded-full px-3 py-1 text-sm transition-colors',
                                i === atual ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent',
                            )}
                        >
                            {t.nome}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
