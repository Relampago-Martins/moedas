'use client';
import { useEventos } from '@/entities/evento/lib/use-eventos';
import { PilhaIntegrantes } from '@/entities/evento/ui/avatar-integrante';
import { numberToCurrency } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Skeleton } from '@/shared/ui/skeleton';
import { Evento } from '@/types/models/evento';
import Link from 'next/link';
import { useState } from 'react';
import { ModalNomeEvento } from './modal-nome-evento';

function CardEvento({ evento }: { evento: Evento }) {
    const encerrado = evento.status === 'encerrado';
    return (
        <Link
            href={`/eventos/${evento.id}`}
            className="flex h-full flex-col gap-4 rounded-xl border bg-card p-4 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
            <div className="flex items-start justify-between gap-3">
                <span className="line-clamp-2 font-medium">{evento.nome}</span>
                {encerrado && (
                    <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        Encerrado
                    </span>
                )}
            </div>
            <div className="mt-auto flex items-end justify-between gap-3">
                <div className="flex flex-col">
                    <span className="text-xl font-semibold tabular-nums">
                        {numberToCurrency(evento.total)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {evento.quantidade_despesas === 1
                            ? '1 despesa'
                            : `${evento.quantidade_despesas} despesas`}
                    </span>
                </div>
                <PilhaIntegrantes integrantes={evento.integrantes} />
            </div>
        </Link>
    );
}

function Secao({ titulo, eventos }: { titulo: string; eventos: Evento[] }) {
    if (eventos.length === 0) return null;
    const id = `secao-${titulo.toLowerCase().replace(/\s/g, '-')}`;
    return (
        <section aria-labelledby={id} className="flex flex-col gap-3">
            <h2 id={id} className="text-base font-medium">
                {titulo}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {eventos.map((evento) => (
                    <li key={evento.id}>
                        <CardEvento evento={evento} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function ListaEventos() {
    const { data: eventos, isLoading } = useEventos();
    const [criando, setCriando] = useState(false);
    const acontecendo =
        eventos?.filter((e) => e.status === 'acontecendo') ?? [];
    const encerrados = eventos?.filter((e) => e.status === 'encerrado') ?? [];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
                <p className="max-w-xl text-sm text-muted-foreground">
                    Junte as despesas de uma viagem ou de um fim de semana num
                    lugar só. Elas continuam contando normalmente no mês e no
                    orçamento.
                </p>
                {!!eventos?.length && (
                    <Button
                        onClick={() => setCriando(true)}
                        className="shrink-0 gap-2"
                    >
                        <i aria-hidden className="ph ph-plus text-lg" />
                        Novo evento
                    </Button>
                )}
            </div>

            {isLoading && (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 3 }, (_, i) => (
                        <Skeleton key={i} className="h-32 rounded-xl" />
                    ))}
                </div>
            )}

            {!isLoading && eventos?.length === 0 && (
                <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <i aria-hidden className="ph ph-confetti text-2xl" />
                    </span>
                    <div className="flex flex-col gap-1">
                        <p className="font-medium">Nenhum evento ainda</p>
                        <p className="max-w-72 text-sm text-muted-foreground">
                            Crie um para a próxima viagem e vá juntando as
                            despesas dela.
                        </p>
                    </div>
                    <Button onClick={() => setCriando(true)} className="gap-2">
                        <i aria-hidden className="ph ph-plus text-lg" />
                        Criar evento
                    </Button>
                </div>
            )}

            <Secao titulo="Acontecendo agora" eventos={acontecendo} />
            <Secao titulo="Encerrados" eventos={encerrados} />

            <ModalNomeEvento open={criando} onOpenChange={setCriando} />
        </div>
    );
}
