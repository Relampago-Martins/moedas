// Bento com o que o Pharus faz: o maior bloco vai para Orçamentos, que é o
// diferencial disponível hoje; Caixinhas e Anotações aparecem como "Em breve".
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { CardLimiteCategoria } from '@/entities/orcamento/ui/card-limite-categoria';
import { cn, numberToCurrency } from '@/shared/lib/utils';
import { LIMITES, MOVIMENTACOES } from '../lib/dados-ficticios';
import { PecaCaixinha, PecaConta, SeloEmBreve } from './pecas';
import { Revelar } from './revelar';

function Bloco({
    titulo,
    texto,
    icone,
    emBreve,
    className,
    children,
    atraso,
}: {
    titulo: string;
    texto: string;
    icone: string;
    emBreve?: boolean;
    className?: string;
    children: React.ReactNode;
    atraso?: number;
}) {
    return (
        <Revelar
            atraso={atraso}
            className={cn(
                'flex flex-col gap-6 overflow-hidden rounded-2xl border bg-card p-5 sm:p-7',
                className,
            )}
        >
            <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <i className={`ph ${icone} text-lg`} aria-hidden />
                    </span>
                    <h3 className="text-xl font-semibold">{titulo}</h3>
                    {emBreve && <SeloEmBreve />}
                </div>
                <p className="max-w-[48ch] text-pretty text-muted-foreground">
                    {texto}
                </p>
            </div>
            <div
                aria-hidden
                inert
                className={cn(
                    'pointer-events-none mt-auto',
                    emBreve && 'opacity-80',
                )}
            >
                {children}
            </div>
        </Revelar>
    );
}

function Anotacao() {
    return (
        <div className="rotate-[-1.5deg] rounded-xl border bg-background p-4 shadow-[0_16px_40px_-24px_rgba(0,22,117,0.4)]">
            <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                <i className="ph ph-note-pencil" /> Planos para março
            </div>
            <ul className="flex flex-col gap-2 text-sm">
                <li className="flex gap-2">
                    <i className="ph ph-check-circle text-success-foreground" />
                    Pagar o IPVA à vista e guardar o desconto
                </li>
                <li className="flex gap-2">
                    <i className="ph ph-circle text-muted-foreground" />
                    Reduzir Lazer para {numberToCurrency(200)}
                </li>
                <li className="flex gap-2">
                    <i className="ph ph-circle text-muted-foreground" />
                    Começar a caixinha do intercâmbio
                </li>
            </ul>
        </div>
    );
}

export function Recursos() {
    return (
        <section
            id="recursos"
            className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-28"
        >
            <div className="mb-10 max-w-2xl sm:mb-14">
                <h2 className="font-display text-3xl leading-tight text-balance text-primary sm:text-5xl">
                    Feito para planejar, não só para anotar
                </h2>
                <p className="mt-4 text-lg text-pretty text-muted-foreground">
                    Registrar o que você gasta é o começo. O Pharus usa esses
                    números para mostrar para onde o seu mês está indo.
                </p>
            </div>

            <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
                <Bloco
                    titulo="Orçamentos"
                    icone="ph-chart-pie-slice"
                    texto="Defina quanto pode gastar no mês e em cada categoria. O Pharus avisa quando você se aproxima do limite."
                    className="lg:col-span-7"
                >
                    <div className="grid gap-3 sm:grid-cols-2">
                        {LIMITES.map((l, i) => (
                            <div
                                key={l.categoria.sigla}
                                className={cn(i === 0 && 'sm:col-span-2')}
                            >
                                <CardLimiteCategoria limite={l} />
                            </div>
                        ))}
                    </div>
                </Bloco>

                <Bloco
                    titulo="O dia a dia em um só lugar"
                    icone="ph-arrows-down-up"
                    texto="Anote despesas e receitas com categoria, conta e data, e veja o saldo de cada conta."
                    className="lg:col-span-5"
                    atraso={0.08}
                >
                    <div className="flex flex-col gap-2.5">
                        <ItemMovimentacao gasto={MOVIMENTACOES.salario} />
                        <ItemMovimentacao gasto={MOVIMENTACOES.mercado} />
                        <ItemMovimentacao gasto={MOVIMENTACOES.onibus} />
                        <div className="mt-1">
                            <PecaConta />
                        </div>
                    </div>
                </Bloco>

                <Bloco
                    titulo="Caixinhas"
                    icone="ph-piggy-bank"
                    emBreve
                    texto="Separe dinheiro para seus objetivos, como a viagem de fim de ano ou a reserva de emergência."
                    className="lg:col-span-6"
                >
                    <PecaCaixinha className="bg-background" />
                </Bloco>

                <Bloco
                    titulo="Anotações"
                    icone="ph-note-pencil"
                    emBreve
                    texto="Registre planos e lembretes sobre o seu futuro financeiro, ao lado dos números."
                    className="lg:col-span-6"
                    atraso={0.08}
                >
                    <Anotacao />
                </Bloco>
            </div>
        </section>
    );
}
