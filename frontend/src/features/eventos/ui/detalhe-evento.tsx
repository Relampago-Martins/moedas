'use client';
import {
    useDespesasDoEvento,
    useEvento,
    useRecarregarEventos,
} from '@/entities/evento/lib/use-eventos';
import { AvatarIntegrante } from '@/entities/evento/ui/avatar-integrante';
import { useMovimentacaoContext } from '@/entities/modal-movimentacao/lib/use-movimentacao-context';
import { ModalMovimentacao } from '@/entities/modal-movimentacao/ui';
import { MovimentacaoProvider } from '@/entities/modal-movimentacao/ui/movimentacao-provider';
import {
    getItemMovimentacaoOrigemId,
    ItemMovimentacao,
} from '@/entities/movimentacoes/item-movimentacao/ui';
import {
    apagarEvento,
    atualizarEvento,
    tirarDespesaDoEvento,
} from '@/shared/api/endpoints/evento';
import { numberToCurrency } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import { Skeleton } from '@/shared/ui/skeleton';
import { Evento, Integrante } from '@/types/models/evento';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { ModalAdicionarDespesas } from './modal-adicionar-despesas';
import { ModalEvento } from './modal-evento';
import { ModalIntegrante } from './modal-integrante';
import { ModalNomeEvento } from './modal-nome-evento';

type DetalheEventoProps = { id: number };

export function DetalheEvento({ id }: DetalheEventoProps) {
    const { data: evento, isLoading, isError } = useEvento(id);

    return (
        <>
            <Link
                href="/eventos"
                className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
                <i aria-hidden className="ph ph-caret-left" />
                Eventos
            </Link>
            {isLoading && <DetalheSkeleton />}
            {isError && (
                <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed px-6 py-12 text-center">
                    <p className="font-medium">Evento não encontrado</p>
                    <p className="text-sm text-muted-foreground">
                        Ele pode ter sido excluído.
                    </p>
                </div>
            )}
            {evento && (
                <MovimentacaoProvider>
                    <Conteudo evento={evento} />
                    <ModalMovimentacao />
                </MovimentacaoProvider>
            )}
        </>
    );
}

function Conteudo({ evento }: { evento: Evento }) {
    const encerrado = evento.status === 'encerrado';
    return (
        <>
            <Cabecalho evento={evento} />
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className="flex flex-col gap-6">
                    <section
                        aria-label="Total do evento"
                        className="flex flex-col gap-1 rounded-xl border bg-card p-5"
                    >
                        <span className="text-sm text-muted-foreground">
                            Total do evento
                        </span>
                        <span className="text-3xl font-semibold tabular-nums">
                            {numberToCurrency(evento.total)}
                        </span>
                        <span className="text-sm text-muted-foreground">
                            {evento.quantidade_despesas === 1
                                ? '1 despesa'
                                : `${evento.quantidade_despesas} despesas`}
                            {encerrado && ' · Evento encerrado'}
                        </span>
                    </section>
                    <Integrantes evento={evento} />
                    <PorCategoria evento={evento} />
                </div>
                <Despesas evento={evento} />
            </div>
        </>
    );
}

function Cabecalho({ evento }: { evento: Evento }) {
    const router = useRouter();
    const recarregar = useRecarregarEventos();
    const [renomeando, setRenomeando] = useState(false);
    const [excluindo, setExcluindo] = useState(false);
    const encerrado = evento.status === 'encerrado';

    const alternarStatus = async () => {
        const status = encerrado ? 'acontecendo' : 'encerrado';
        const resultado = await atualizarEvento(evento.id, { status });
        if (!resultado.ok) {
            toast.error(resultado.error);
            return;
        }
        await recarregar();
        toast.success(encerrado ? 'Evento reaberto' : 'Evento encerrado');
    };

    const excluir = async () => {
        await apagarEvento(evento.id);
        await recarregar();
        setExcluindo(false);
        toast.success(`Evento '${evento.nome}' excluído`);
        router.push('/eventos');
    };

    return (
        <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
                <h1 className="flex items-center gap-2 text-xl leading-10 font-semibold text-primary">
                    <i aria-hidden className="ph ph-confetti flex text-2xl" />
                    <span className="truncate">{evento.nome}</span>
                </h1>
                <span
                    className={
                        encerrado
                            ? 'w-fit rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground'
                            : 'w-fit rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary'
                    }
                >
                    {encerrado ? 'Encerrado' : 'Acontecendo agora'}
                </span>
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Opções do evento"
                    >
                        <i
                            aria-hidden
                            className="ph ph-dots-three-outline-vertical text-xl"
                        />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => setRenomeando(true)}>
                        <i aria-hidden className="ph ph-pencil-simple mr-2" />
                        Renomear
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={alternarStatus}>
                        <i
                            aria-hidden
                            className={`ph ${encerrado ? 'ph-arrow-counter-clockwise' : 'ph-flag-checkered'} mr-2`}
                        />
                        {encerrado ? 'Reabrir evento' : 'Encerrar evento'}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        onSelect={() => setExcluindo(true)}
                        className="text-destructive focus:text-destructive"
                    >
                        <i aria-hidden className="ph ph-trash mr-2" />
                        Excluir evento
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <ModalNomeEvento
                open={renomeando}
                onOpenChange={setRenomeando}
                evento={evento}
            />
            <ModalEvento
                open={excluindo}
                onOpenChange={setExcluindo}
                titulo="Excluir evento?"
                descricao="As despesas não são apagadas: elas só saem do evento e continuam no mês."
                icone="ph-trash"
            >
                <div className="flex flex-col gap-2">
                    <Button variant="destructive" onClick={excluir}>
                        Excluir {evento.nome}
                    </Button>
                    <Button variant="ghost" onClick={() => setExcluindo(false)}>
                        Cancelar
                    </Button>
                </div>
            </ModalEvento>
        </div>
    );
}

function Integrantes({ evento }: { evento: Evento }) {
    const [aberto, setAberto] = useState(false);
    const [editando, setEditando] = useState<Integrante>();

    const abrir = (integrante?: Integrante) => {
        setEditando(integrante);
        setAberto(true);
    };

    return (
        <section aria-labelledby="integrantes" className="flex flex-col gap-3">
            <h2 id="integrantes" className="text-base font-medium">
                Integrantes
            </h2>
            <ul className="flex flex-wrap gap-3">
                {evento.integrantes.map((integrante) => (
                    <li key={integrante.id}>
                        <button
                            type="button"
                            onClick={() => abrir(integrante)}
                            aria-label={`Editar ${integrante.nome}`}
                            className="flex w-16 flex-col items-center gap-1 rounded-lg p-1 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                        >
                            <AvatarIntegrante
                                avatar={integrante.avatar}
                                className="size-12"
                            />
                            <span className="w-full truncate text-center text-xs">
                                {integrante.nome}
                            </span>
                        </button>
                    </li>
                ))}
                <li>
                    <button
                        type="button"
                        onClick={() => abrir()}
                        className="flex w-16 flex-col items-center gap-1 rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                    >
                        <span className="flex size-12 items-center justify-center rounded-full border border-dashed border-current">
                            <i aria-hidden className="ph ph-plus text-lg" />
                        </span>
                        <span className="text-xs">Adicionar</span>
                    </button>
                </li>
            </ul>
            <ModalIntegrante
                open={aberto}
                onOpenChange={setAberto}
                evento={evento}
                integrante={editando}
            />
        </section>
    );
}

function PorCategoria({ evento }: { evento: Evento }) {
    if (evento.por_categoria.length === 0) return null;
    return (
        <section
            aria-labelledby="por-categoria"
            className="flex flex-col gap-3"
        >
            <h2 id="por-categoria" className="text-base font-medium">
                Por categoria
            </h2>
            <ul className="flex flex-col gap-3 rounded-xl border bg-card p-4">
                {evento.por_categoria.map((linha) => {
                    const percentual = evento.total
                        ? (linha.total / evento.total) * 100
                        : 0;
                    const categoria = linha.categoria;
                    return (
                        <li
                            key={categoria?.sigla ?? 'sem'}
                            className="flex items-center gap-3"
                        >
                            <span
                                aria-hidden
                                className="flex size-9 shrink-0 items-center justify-center rounded-full"
                                style={{
                                    backgroundColor:
                                        categoria?.cor.fundo_com_opacidade,
                                    color: categoria?.cor.principal,
                                }}
                            >
                                <i
                                    className={`ph ${categoria?.icone ?? 'ph-package'} text-lg`}
                                />
                            </span>
                            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                                <div className="flex items-baseline justify-between gap-2 text-sm">
                                    <span className="truncate">
                                        {categoria?.nome ?? 'Sem categoria'}
                                    </span>
                                    <span className="shrink-0 tabular-nums">
                                        {numberToCurrency(linha.total)}
                                        <span className="ml-1 text-xs text-muted-foreground">
                                            {Math.round(percentual)}%
                                        </span>
                                    </span>
                                </div>
                                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: `${percentual}%`,
                                            backgroundColor:
                                                categoria?.cor.principal,
                                        }}
                                    />
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

function Despesas({ evento }: { evento: Evento }) {
    const { data: despesas, isLoading } = useDespesasDoEvento(evento.id);
    const { movimentacaoSelecionada, setMovimentacaoSelecionada } =
        useMovimentacaoContext();
    const recarregar = useRecarregarEventos();
    const [adicionando, setAdicionando] = useState(false);
    const ordenadas = [...(despesas ?? [])].sort((a, b) =>
        b.data.localeCompare(a.data),
    );

    const tirar = async (despesaId: number, nome: string) => {
        const resultado = await tirarDespesaDoEvento(despesaId);
        if (!resultado.ok) {
            toast.error(resultado.error);
            return;
        }
        await recarregar();
        toast.success(`'${nome}' saiu do evento`);
    };

    return (
        <section
            aria-labelledby="despesas-evento"
            className="flex flex-col gap-3"
        >
            <div className="flex items-center justify-between gap-2">
                <h2 id="despesas-evento" className="text-base font-medium">
                    Despesas
                </h2>
                <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={() => setAdicionando(true)}
                >
                    <i aria-hidden className="ph ph-list-plus text-base" />
                    Adicionar despesas
                </Button>
            </div>
            {isLoading &&
                Array.from({ length: 3 }, (_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                ))}
            {!isLoading && ordenadas.length === 0 && (
                <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed px-6 py-10 text-center">
                    <i
                        aria-hidden
                        className="ph-thin ph-receipt text-5xl text-muted-foreground"
                    />
                    <p className="font-medium">Nenhuma despesa neste evento</p>
                    <p className="max-w-72 text-sm text-muted-foreground">
                        Adicione despesas que você já cadastrou, ou escolha o
                        evento nas Opções avançadas ao criar uma despesa.
                    </p>
                </div>
            )}
            <ul className="flex flex-col gap-2">
                {ordenadas.map((despesa) => {
                    const origemId = getItemMovimentacaoOrigemId(
                        'evento',
                        despesa.id,
                    );
                    return (
                        <li
                            key={despesa.id}
                            className="flex items-center gap-2"
                        >
                            <ItemMovimentacao
                                gasto={{ ...despesa, tipo: 'D' }}
                                prefixLayoutId="evento"
                                expanded={
                                    movimentacaoSelecionada?.origemId ===
                                    origemId
                                }
                                onClick={() =>
                                    setMovimentacaoSelecionada({
                                        id: despesa.id,
                                        tipo: 'D',
                                        origemId,
                                    })
                                }
                            />
                            <Button
                                variant="ghost"
                                size="icon"
                                className="shrink-0 text-muted-foreground"
                                aria-label={`Tirar ${despesa.descricao} do evento`}
                                title="Tirar do evento"
                                onClick={() =>
                                    tirar(despesa.id, despesa.descricao)
                                }
                            >
                                <i
                                    aria-hidden
                                    className="ph ph-minus-circle text-xl"
                                />
                            </Button>
                        </li>
                    );
                })}
            </ul>
            <ModalAdicionarDespesas
                open={adicionando}
                onOpenChange={setAdicionando}
                evento={evento}
            />
        </section>
    );
}

function DetalheSkeleton() {
    return (
        <div className="flex flex-col gap-6">
            <Skeleton className="h-10 w-60" />
            <div className="grid gap-6 lg:grid-cols-2">
                <Skeleton className="h-28 rounded-xl" />
                <Skeleton className="h-64 rounded-xl" />
            </div>
        </div>
    );
}
