'use client';
import {
    useDespesasDoEvento,
    useRecarregarEventos,
} from '@/entities/evento/lib/use-eventos';
import { adicionarDespesasAoEvento } from '@/shared/api/endpoints/evento';
import { toLocalDate, numberToCurrency } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import { Input } from '@/shared/ui/input';
import { Skeleton } from '@/shared/ui/skeleton';
import { Evento } from '@/types/models/evento';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ModalEvento } from './modal-evento';

type ModalAdicionarDespesasProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    evento: Evento;
};

/** Escolhe despesas já cadastradas, que ainda não estão em nenhum Evento. */
export function ModalAdicionarDespesas(props: ModalAdicionarDespesasProps) {
    const { open, onOpenChange, evento } = props;
    // o conteúdo só monta com o modal aberto, então o formulário sempre começa limpo
    return (
        <ModalEvento
            open={open}
            onOpenChange={onOpenChange}
            titulo="Adicionar despesas"
            descricao={`Despesas que ainda não estão em nenhum evento entram em ${evento.nome}.`}
            icone="ph-list-plus"
        >
            <ConteudoAdicionarDespesas {...props} />
        </ModalEvento>
    );
}

function ConteudoAdicionarDespesas({
    onOpenChange,
    evento,
}: ModalAdicionarDespesasProps) {
    const recarregar = useRecarregarEventos();
    const { data: despesas, isLoading } = useDespesasDoEvento('sem-evento');
    const [busca, setBusca] = useState('');
    const [selecionadas, setSelecionadas] = useState<Set<number>>(new Set());
    const [salvando, setSalvando] = useState(false);

    const filtradas = useMemo(() => {
        const termo = busca.trim().toLowerCase();
        const lista = [...(despesas ?? [])].sort((a, b) =>
            b.data.localeCompare(a.data),
        );
        if (!termo) return lista;
        return lista.filter(
            (d) =>
                d.descricao.toLowerCase().includes(termo) ||
                d.categoria.nome.toLowerCase().includes(termo),
        );
    }, [despesas, busca]);

    const alternar = (id: number) => {
        setSelecionadas((atual) => {
            const nova = new Set(atual);
            if (nova.has(id)) nova.delete(id);
            else nova.add(id);
            return nova;
        });
    };

    const salvar = async () => {
        setSalvando(true);
        const resultado = await adicionarDespesasAoEvento(
            evento.id,
            Array.from(selecionadas),
        );
        setSalvando(false);
        if (!resultado.ok) {
            toast.error(resultado.error);
            return;
        }
        await recarregar();
        toast.success(
            selecionadas.size === 1
                ? '1 despesa adicionada'
                : `${selecionadas.size} despesas adicionadas`,
        );
        onOpenChange(false);
    };

    return (
        <div className="flex flex-col gap-4">
            <Input
                type="search"
                placeholder="Buscar por nome ou categoria"
                aria-label="Buscar despesas"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
            />
            <ul className="-mx-1 flex max-h-[45vh] flex-col gap-1 overflow-y-auto px-1">
                {isLoading &&
                    Array.from({ length: 4 }, (_, i) => (
                        <li key={i}>
                            <Skeleton className="h-14 w-full" />
                        </li>
                    ))}
                {!isLoading && filtradas.length === 0 && (
                    <li className="py-8 text-center text-sm text-muted-foreground">
                        {busca
                            ? 'Nenhuma despesa com essa busca'
                            : 'Todas as despesas já estão em algum evento'}
                    </li>
                )}
                {filtradas.map((despesa) => (
                    <li key={despesa.id}>
                        <label className="flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 hover:bg-accent has-[[data-state=checked]]:border-primary">
                            <Checkbox
                                checked={selecionadas.has(despesa.id)}
                                onCheckedChange={() => alternar(despesa.id)}
                            />
                            <i
                                aria-hidden
                                className={`ph ${despesa.categoria.icone} text-xl`}
                                style={{
                                    color: despesa.categoria.cor.principal,
                                }}
                            />
                            <span className="flex min-w-0 flex-1 flex-col">
                                <span className="truncate text-sm font-medium">
                                    {despesa.descricao}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {toLocalDate(despesa.data)} ·{' '}
                                    {despesa.categoria.nome}
                                </span>
                            </span>
                            <span className="shrink-0 text-sm text-destructive-foreground">
                                -{numberToCurrency(despesa.valor)}
                            </span>
                        </label>
                    </li>
                ))}
            </ul>
            <Button
                type="button"
                disabled={selecionadas.size === 0 || salvando}
                onClick={salvar}
            >
                {selecionadas.size === 0
                    ? 'Escolha as despesas'
                    : selecionadas.size === 1
                      ? 'Adicionar 1 despesa'
                      : `Adicionar ${selecionadas.size} despesas`}
            </Button>
        </div>
    );
}
