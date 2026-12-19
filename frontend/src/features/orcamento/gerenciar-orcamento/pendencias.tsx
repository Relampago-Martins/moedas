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
 * Sininho com quantas categorias tiveram Gasto sem limite no mês. Some quando
 * não há nenhuma.
 */
export function BotaoPendencias({ items }: { items: GastoSemLimite[] }) {
    if (items.length === 0) return null;
    const n = items.length;

    return (
        <AbrirModalOrcamento
            modal={{ tipo: 'pendencias' }}
            aria-label={`${n} ${plural(n)} com gasto sem limite`}
            className="flex size-10 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
            <i className="ph ph-bell text-2xl" />
            <span className="absolute top-1 right-1 flex min-w-4.5 items-center justify-center rounded-full bg-amber-500 px-1 text-[0.6875rem] leading-4.5 font-semibold text-white tabular-nums">
                {n}
            </span>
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
            icone={<i className="ph ph-bell text-2xl" />}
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
