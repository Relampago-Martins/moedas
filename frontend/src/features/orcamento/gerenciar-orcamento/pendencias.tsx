'use client';
import { nomeDoMes } from '@/entities/orcamento/lib/utils';
import { IconeCategoria } from '@/entities/orcamento/ui/icone-categoria';
import { numberToCurrency } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { GastoSemLimite } from '@/types/models/orcamento';
import { AbrirModalOrcamento } from './abrir-modal-orcamento';
import { useGerenciarOrcamento } from './gerenciar-orcamento-context';
import { ModalOrcamentoShell } from './modal-orcamento-shell';
import { useModalAberto } from './use-modal-aberto';

const plural = (n: number) => (n === 1 ? 'categoria' : 'categorias');

/**
 * Aviso no topo dos Limites por categoria com quantas categorias tiveram
 * Gasto sem limite no mês; abre a lista. Some quando não há nenhuma.
 */
export function AvisoPendencias({ items }: { items: GastoSemLimite[] }) {
    if (items.length === 0) return null;
    const n = items.length;

    return (
        <AbrirModalOrcamento
            modal={{ tipo: 'pendencias' }}
            className="group flex w-full items-center gap-3 rounded-lg bg-amber-500/10 px-4 py-3 text-left transition-colors hover:bg-amber-500/15 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
            <i
                aria-hidden
                className="ph ph-bell text-xl text-amber-600 motion-safe:animate-shake-once motion-safe:group-hover:animate-shake dark:text-amber-400"
            />
            <span className="text-sm font-medium">
                {n} {plural(n)} sem limite
            </span>
            <i
                aria-hidden
                className="ph ph-caret-right ml-auto text-muted-foreground"
            />
        </AbrirModalOrcamento>
    );
}

/** Categorias com Gasto no mês e sem limite, com atalho para criar o limite. */
export function ModalPendencias({ items }: { items: GastoSemLimite[] }) {
    const { open } = useModalAberto('pendencias');
    const { mes, trocar } = useGerenciarOrcamento();
    const n = items.length;

    return (
        <ModalOrcamentoShell
            open={open}
            origem={{ tipo: 'pendencias' }}
            titulo="Gastos fora do orçamento"
            descricao={`Em ${nomeDoMes(mes)} você gastou em ${n} ${plural(n)} sem limite definido.`}
            icone={
                <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary-foreground">
                    <i className="ph ph-bell text-2xl text-amber-600" />
                </div>
            }
        >
            <ul className="flex flex-col divide-y">
                {items.map(({ categoria, gasto }) => (
                    <li
                        key={categoria.sigla}
                        className="flex items-center gap-3 py-2.5"
                    >
                        <IconeCategoria categoria={categoria} />
                        <div className="flex flex-1 flex-col">
                            <span className="text-sm">{categoria.nome}</span>
                            <span className="text-xs text-muted-foreground tabular-nums">
                                {numberToCurrency(gasto)} gastos
                            </span>
                        </div>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="text-primary"
                            onClick={() =>
                                trocar({
                                    tipo: 'novo-limite',
                                    sigla: categoria.sigla,
                                })
                            }
                        >
                            Definir limite
                        </Button>
                    </li>
                ))}
            </ul>
        </ModalOrcamentoShell>
    );
}
