// Seções do meio da landing: o dia a dia, a identificação e os diferenciais.
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { cn } from '@/shared/lib/utils';
import { LIMITES } from '../lib/dados-ficticios';
import { MuralMovimentacoes } from './mural-movimentacoes';
import { PreviaAnotacao, PreviaCaixinhas } from './previas';

const BASICO = [
    {
        nome: 'Despesas',
        icone: 'ph-trend-down',
        texto: 'Anote cada gasto com categoria, conta e data.',
    },
    {
        nome: 'Receitas',
        icone: 'ph-trend-up',
        texto: 'Registre salário, vendas e tudo o que entra.',
    },
    {
        nome: 'Contas bancárias',
        icone: 'ph-bank',
        texto: 'Reúna suas contas e veja o saldo de cada uma.',
    },
    {
        nome: 'Investimentos',
        icone: 'ph-chart-line-up',
        texto: 'Acompanhe o que você aplica e quanto rende.',
        emBreve: true,
    },
];

export function SeloEmBreve({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-2 py-0.5 text-xs font-medium text-foreground',
                className,
            )}
        >
            <span aria-hidden className="size-1.5 rounded-full bg-secondary" />
            Em breve
        </span>
    );
}

export function TituloSecao({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <h2
            className={cn(
                'font-display text-[clamp(1.9rem,1.4rem+2vw,3rem)] leading-[1.08] text-balance text-primary',
                className,
            )}
        >
            {children}
        </h2>
    );
}

export function SecaoDiaADia() {
    return (
        <section className="border-y bg-card/60">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:py-24">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-3">
                        <TituloSecao>
                            Cada real anotado, em poucos toques
                        </TituloSecao>
                        <p className="max-w-[46ch] text-pretty text-muted-foreground">
                            Antes de planejar, é preciso saber onde você está. O
                            Pharus começa pelo básico e organiza o mês inteiro
                            numa lista que faz sentido.
                        </p>
                    </div>
                    <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                        {BASICO.map((b) => (
                            <li key={b.nome} className="flex gap-3">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <i
                                        className={`ph ${b.icone} text-xl`}
                                        aria-hidden
                                    />
                                </span>
                                <div>
                                    <p className="flex flex-wrap items-center gap-2 font-medium">
                                        {b.nome} {b.emBreve && <SeloEmBreve />}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {b.texto}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <MuralMovimentacoes className="-mx-4 sm:mx-0" />
            </div>
        </section>
    );
}

export function SecaoIdentificacao() {
    return (
        <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 md:py-28">
            <p className="font-display text-[clamp(1.75rem,1.3rem+2vw,2.75rem)] leading-[1.15] text-balance text-foreground">
                O salário entra e, quando você percebe, já acabou.
            </p>
            <p className="mx-auto mt-5 max-w-[52ch] text-pretty text-muted-foreground sm:text-lg">
                Ninguém nasce sabendo organizar dinheiro. Dá para aprender, e o
                primeiro passo é enxergar para onde ele vai.
            </p>
        </section>
    );
}

function Bloco({
    icone,
    nome,
    texto,
    emBreve,
    className,
    children,
}: {
    icone: string;
    nome: string;
    texto: string;
    emBreve?: boolean;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <article
            className={cn(
                'flex flex-col gap-6 overflow-hidden rounded-2xl border bg-card p-5 sm:p-7',
                className,
            )}
        >
            <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                    <i
                        className={`ph ${icone} text-2xl text-secondary`}
                        aria-hidden
                    />
                    <h3 className="text-xl font-semibold">{nome}</h3>
                    {emBreve && <SeloEmBreve />}
                </div>
                <p className="max-w-[48ch] text-pretty text-muted-foreground">
                    {texto}
                </p>
            </div>
            <div aria-hidden inert className="mt-auto select-none">
                {children}
            </div>
        </article>
    );
}

export function SecaoDiferenciais() {
    return (
        <section
            id="diferenciais"
            className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28"
        >
            <div className="mb-10 flex max-w-2xl flex-col gap-3 md:mb-14">
                <TituloSecao>
                    Feito para planejar, não só para anotar
                </TituloSecao>
                <p className="text-pretty text-muted-foreground">
                    Registrar o que você gasta é o começo. O Pharus usa esses
                    números para mostrar para onde o seu mês está indo.
                </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:gap-5">
                <Bloco
                    icone="ph-chart-pie-slice"
                    nome="Orçamentos"
                    texto="Defina quanto pode gastar no mês e em cada categoria. O Pharus avisa quando você se aproxima do limite."
                    className="md:col-span-2"
                >
                    <div className="grid gap-3 sm:grid-cols-3">
                        {LIMITES.map((l) => (
                            <CardLimiteCategoria
                                key={l.categoria.sigla}
                                limite={l}
                            />
                        ))}
                    </div>
                </Bloco>
                <Bloco
                    icone="ph-piggy-bank"
                    nome="Caixinhas"
                    texto="Separe dinheiro para seus objetivos, como a viagem de fim de ano ou a reserva de emergência."
                    emBreve
                >
                    <PreviaCaixinhas />
                </Bloco>
                <Bloco
                    icone="ph-note-pencil"
                    nome="Anotações"
                    texto="Registre planos e lembretes sobre o seu futuro financeiro, ao lado dos números."
                    emBreve
                >
                    <div className="px-1 pt-2 pb-1">
                        <PreviaAnotacao />
                    </div>
                </Bloco>
            </div>
        </section>
    );
}
