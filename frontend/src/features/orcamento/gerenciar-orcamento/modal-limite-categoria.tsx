'use client';
import { excessoDosLimites } from '@/entities/orcamento/lib/limites-categoria';
import { nomeDoMes } from '@/entities/orcamento/lib/utils';
import { GastoELimite } from '@/entities/orcamento/ui/gasto-e-limite';
import { IconeCategoria } from '@/entities/orcamento/ui/icone-categoria';
import { numberToCurrency } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { CurrencyInput } from '@/shared/ui/currency';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Categoria } from '@/types/models/categoria';
import { Orcamento } from '@/types/models/orcamento';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm, useWatch, type Control } from 'react-hook-form';
import { useGerenciarOrcamento } from './gerenciar-orcamento-context';
import { BotoesModal } from './modal-limite-gastos';
import { ModalOrcamentoShell } from './modal-orcamento-shell';
import {
    LimiteCategoriaSchema,
    type LimiteCategoriaFormData,
} from './orcamento.schema';
import { useModalAberto } from './use-modal-aberto';
import { limitesSalvos, useSalvarOrcamento } from './use-salvar-orcamento';

type ModalLimiteCategoriaProps = {
    orcamento: Orcamento;
    /** Categorias de despesa que podem receber Limite por categoria. */
    categorias: Categoria[];
};

/**
 * Criar um Limite por categoria (escolhe a categoria, depois o valor) ou
 * editar/remover o de uma categoria. Um limite por vez.
 */
export function ModalLimiteCategoria({
    orcamento,
    categorias,
}: ModalLimiteCategoriaProps) {
    const { open, modal } = useModalAberto('novo-limite', 'editar-limite');
    if (!modal) return null;
    const editando = modal.tipo === 'editar-limite';
    const categoria = categorias.find((c) => c.sigla === modal.sigla);

    return (
        <ModalOrcamentoShell
            open={open}
            origem={modal}
            titulo={
                editando
                    ? `Limite de ${categoria?.nome ?? ''}`
                    : 'Novo limite por categoria'
            }
            descricao="Defina quanto você pode gastar nesta categoria."
            icone={
                editando && categoria ? (
                    <IconeCategoria categoria={categoria} />
                ) : (
                    <i className="ph ph-tag text-2xl" />
                )
            }
        >
            {/* cada abertura começa do zero, já com a categoria de quem abriu */}
            <ConteudoLimiteCategoria
                key={`${open}-${modal.tipo}-${modal.sigla ?? ''}`}
                orcamento={orcamento}
                categorias={categorias}
                inicial={modal.sigla}
                editando={editando}
            />
        </ModalOrcamentoShell>
    );
}

type ConteudoLimiteCategoriaProps = ModalLimiteCategoriaProps & {
    /** Categoria já escolhida por quem abriu o modal. */
    inicial?: string;
    editando: boolean;
};

function ConteudoLimiteCategoria({
    orcamento,
    categorias,
    inicial,
    editando,
}: ConteudoLimiteCategoriaProps) {
    const [escolhida, setEscolhida] = useState(inicial);
    const categoria = categorias.find((c) => c.sigla === escolhida);

    if (!categoria) {
        return (
            <EscolherCategoria
                orcamento={orcamento}
                categorias={categorias}
                onEscolher={setEscolhida}
            />
        );
    }
    return (
        <FormLimite
            key={categoria.sigla}
            orcamento={orcamento}
            categoria={categoria}
            editando={editando}
            onTrocar={editando ? undefined : () => setEscolhida(undefined)}
        />
    );
}

type EscolherCategoriaProps = {
    orcamento: Orcamento;
    categorias: Categoria[];
    onEscolher: (sigla: string) => void;
};

/**
 * Categorias sem limite: primeiro as que já tiveram Gasto no mês (do maior
 * gasto ao menor, com o valor), depois as outras em ordem alfabética.
 */
function EscolherCategoria({
    orcamento,
    categorias,
    onEscolher,
}: EscolherCategoriaProps) {
    const comLimite = new Set(
        orcamento.limites_categoria.map((l) => l.categoria.sigla),
    );
    const gastos = new Map(
        orcamento.gastos_sem_limite.map((g) => [g.categoria.sigla, g.gasto]),
    );
    const opcoes = categorias
        .filter((c) => !comLimite.has(c.sigla))
        .sort(
            (a, b) =>
                (gastos.get(b.sigla) ?? 0) - (gastos.get(a.sigla) ?? 0) ||
                a.nome.localeCompare(b.nome, 'pt-BR'),
        );

    if (opcoes.length === 0) {
        return (
            <p className="py-6 text-center text-sm text-muted-foreground">
                Todas as categorias de despesa já têm limite neste mês.
            </p>
        );
    }

    return (
        <ul className="-mx-2 flex max-h-80 flex-col overflow-y-auto">
            {opcoes.map((categoria) => {
                const gasto = gastos.get(categoria.sigla);
                return (
                    <li key={categoria.sigla}>
                        <button
                            type="button"
                            onClick={() => onEscolher(categoria.sigla)}
                            className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-hidden"
                        >
                            <IconeCategoria categoria={categoria} />
                            <span className="flex-1 text-sm">
                                {categoria.nome}
                            </span>
                            {gasto !== undefined && (
                                <span className="text-sm text-muted-foreground tabular-nums">
                                    {numberToCurrency(gasto)} gastos
                                </span>
                            )}
                            <i className="ph ph-caret-right text-muted-foreground" />
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}

type FormLimiteProps = {
    orcamento: Orcamento;
    categoria: Categoria;
    editando: boolean;
    /** Volta para a escolha da categoria; só ao criar. */
    onTrocar?: () => void;
};

function FormLimite({
    orcamento,
    categoria,
    editando,
    onTrocar,
}: FormLimiteProps) {
    const { mes, fechar } = useGerenciarOrcamento();
    const { salvarLimiteCategoria, removerLimiteCategoria } =
        useSalvarOrcamento(orcamento);
    const salvo = orcamento.limites_categoria.find(
        (l) => l.categoria.sigla === categoria.sigla,
    );
    const gasto =
        salvo?.gasto ??
        orcamento.gastos_sem_limite.find(
            (g) => g.categoria.sigla === categoria.sigla,
        )?.gasto ??
        0;
    const form = useForm<LimiteCategoriaFormData>({
        resolver: zodResolver(LimiteCategoriaSchema),
        defaultValues: { limite: salvo?.limite ?? 0 },
    });
    const { isSubmitting } = form.formState;

    useEffect(() => {
        // espera o modal focar o primeiro elemento dele
        const frame = requestAnimationFrame(() => form.setFocus('limite'));
        return () => cancelAnimationFrame(frame);
    }, [form]);

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit((data) =>
                    salvarLimiteCategoria(
                        categoria.sigla,
                        categoria.nome,
                        data.limite,
                    ),
                )}
                className="flex flex-col gap-5"
            >
                {editando && salvo ? (
                    <GastoELimite gasto={gasto} limite={salvo.limite} />
                ) : (
                    <div className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2.5">
                        <IconeCategoria categoria={categoria} />
                        <div className="flex flex-1 flex-col">
                            <span className="text-sm font-medium">
                                {categoria.nome}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {numberToCurrency(gasto)} gastos neste mês
                            </span>
                        </div>
                        {onTrocar && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={onTrocar}
                            >
                                Trocar
                            </Button>
                        )}
                    </div>
                )}
                <FormField
                    control={form.control}
                    name="limite"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                {editando ? 'Novo limite' : 'Limite'}
                            </FormLabel>
                            <FormControl>
                                <CurrencyInput
                                    {...field}
                                    placeholder="R$ 0,00"
                                    className="h-14 rounded-lg border border-input px-4 focus:border-primary focus:ring-1 focus:ring-primary"
                                />
                            </FormControl>
                            <FormDescription className="flex gap-2">
                                <i
                                    aria-hidden
                                    className="ph ph-info mt-0.5 text-base"
                                />
                                <span>
                                    Este limite vale apenas para{' '}
                                    {nomeDoMes(mes)}. Alterações não afetam os
                                    outros meses.
                                </span>
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <AvisoSomaLimites
                    control={form.control}
                    orcamento={orcamento}
                    sigla={categoria.sigla}
                />
                <BotoesModal
                    onCancelar={fechar}
                    salvando={isSubmitting}
                    rotulo={editando ? 'Salvar limite' : 'Criar limite'}
                />
                {editando && (
                    <div className="flex flex-col border-t pt-3">
                        <RemoverLimite
                            nome={categoria.nome}
                            onRemover={() =>
                                removerLimiteCategoria(
                                    categoria.sigla,
                                    categoria.nome,
                                )
                            }
                        />
                    </div>
                )}
            </form>
        </Form>
    );
}

/** Avisa, sem bloquear, quando a soma dos limites passa do Limite de gastos. */
function AvisoSomaLimites({
    control,
    orcamento,
    sigla,
}: {
    control: Control<LimiteCategoriaFormData>;
    orcamento: Orcamento;
    sigla: string;
}) {
    const limite = useWatch({ control, name: 'limite' });
    const excesso = excessoDosLimites(
        { ...limitesSalvos(orcamento), [sigla]: limite ?? 0 },
        orcamento.limite_gastos,
    );
    if (!excesso) return null;

    return (
        <p
            role="status"
            className="flex items-start gap-2 rounded-md bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-400"
        >
            <i className="ph ph-warning mt-0.5" />
            <span>
                Com este valor, a soma dos limites por categoria (
                {numberToCurrency(excesso.soma)}) passa{' '}
                {numberToCurrency(excesso.excesso)} do Limite de gastos. Você
                ainda pode salvar.
            </span>
        </p>
    );
}

/** "Remover limite" pede confirmação ali mesmo, sem abrir outro modal. */
function RemoverLimite({
    nome,
    onRemover,
}: {
    nome: string;
    onRemover: () => Promise<void>;
}) {
    const [confirmando, setConfirmando] = useState(false);
    const [removendo, setRemovendo] = useState(false);

    if (!confirmando) {
        return (
            <Button
                type="button"
                variant="ghost"
                className="text-destructive-foreground hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => setConfirmando(true)}
            >
                <i className="ph ph-trash mr-2 text-base" />
                Remover limite
            </Button>
        );
    }

    return (
        <div
            role="alert"
            className="flex flex-col gap-3 rounded-lg border border-destructive-foreground/30 bg-destructive/40 px-3 py-3"
        >
            <p className="text-sm">
                Remover o limite de {nome}? O gasto dela continua contando no
                Total gasto.
            </p>
            <div className="flex gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setConfirmando(false)}
                >
                    Manter
                </Button>
                <Button
                    type="button"
                    size="sm"
                    className="flex-1 bg-destructive-foreground text-white hover:bg-destructive-foreground/90"
                    disabled={removendo}
                    onClick={async () => {
                        setRemovendo(true);
                        await onRemover();
                        setRemovendo(false);
                    }}
                >
                    {removendo ? 'Removendo...' : 'Remover'}
                </Button>
            </div>
        </div>
    );
}
