import { AvatarBanco } from '@/features/conta-bancaria/ui/shared/avatar-banco';
import { CategoriaBadge } from '@/entities/movimentacoes/item-movimentacao/ui/categoria-badge';
import { StepperContent, useStepper } from '@/entities/stepper/ui/stepper';
import { numberToCurrency, toLocalDate } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { TradeDownIcon } from '@/shared/ui/huge-icons/gasto';
import { Despesa } from '@/types/models/despesa';
import { motion } from 'motion/react';
import Link from 'next/link';
import { MenuOpcoesMovimentacao } from '../menu-opcoes-movimentacao';
import { DespesaSkeleton } from '../skeletons/despesa';

type DespesaDetailContext = {
    despesa?: Despesa;
};

export function DespesaDetail({ despesa }: DespesaDetailContext) {
    const { goToStep } = useStepper();
    return (
        <StepperContent value="detail" level={0}>
            {!!despesa ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0.25 } }}
                    className="grid grid-cols-3 gap-x-2 gap-y-6 sm:w-[400px]"
                >
                    <div className="col-span-3 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div className="w-fit rounded-full bg-destructive p-1">
                                <TradeDownIcon className="h-6 w-6 text-destructive-foreground" />
                            </div>
                            <h2 className="text-xl">{despesa.descricao}</h2>
                        </div>
                        <h2 className="text-xl">
                            {numberToCurrency(despesa.valor)}
                        </h2>
                    </div>
                    <div className="col-span-3">
                        <CategoriaBadge categoria={despesa.categoria} />
                    </div>

                    <div className="col-span-3 flex items-center gap-2">
                        {despesa.pago ? (
                            <div className="flex items-center gap-2 rounded-md bg-success px-2 py-1 text-success-foreground">
                                <i className="ph-bold ph-check text-lg"></i>
                                <span className="">Pago</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 rounded-md bg-destructive px-2 py-1 text-destructive-foreground">
                                <i className="ph-bold ph-x text-lg"></i>
                                <span className="">Não pago</span>
                            </div>
                        )}
                    </div>
                    {despesa.conta_bancaria ? (
                        <div className="col-span-3 flex items-center gap-2">
                            <AvatarBanco
                                banco={despesa.conta_bancaria.banco}
                                width={28}
                                height={28}
                            />
                            <div className="flex flex-col">
                                <div className="text-sm text-muted-foreground">
                                    Conta bancária
                                </div>
                                <span className="text-base">
                                    {despesa.conta_bancaria.apelido}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="col-span-3 flex items-center gap-4">
                            <i className="ph ph-bank text-2xl" />
                            <div className="flex flex-col">
                                <div className="text-sm text-muted-foreground">
                                    Conta bancária
                                </div>
                                <span className="text-base">Nenhuma</span>
                            </div>
                        </div>
                    )}
                    <div className="col-span-3 flex items-center gap-4">
                        <i className="ph ph-calendar text-2xl" />
                        <div className="flex flex-col">
                            <div className="text-sm text-muted-foreground">
                                Comprado em
                            </div>
                            <span className="text-base">
                                {toLocalDate(despesa.data)}
                            </span>
                        </div>
                    </div>
                    <div className="col-span-3 flex items-center gap-4">
                        <i className="ph ph-credit-card text-2xl" />
                        <div className="flex flex-col">
                            <div className="text-sm text-muted-foreground">
                                Forma de pagamento
                            </div>
                            <span className="text-base">
                                {despesa.forma_pagamento.nome}
                            </span>
                        </div>
                    </div>
                    {despesa.evento && (
                        <Link
                            href={`/eventos/${despesa.evento.id}`}
                            className="col-span-3 flex items-center gap-4 rounded-md hover:text-primary"
                        >
                            <i className="ph ph-confetti text-2xl" />
                            <div className="flex min-w-0 flex-col">
                                <div className="text-sm text-muted-foreground">
                                    Evento
                                </div>
                                <span className="truncate text-base">
                                    {despesa.evento.nome}
                                </span>
                            </div>
                        </Link>
                    )}
                    {despesa.observacao && (
                        <div className="col-span-3 flex items-start gap-4">
                            <i className="ph ph-note text-2xl" />
                            <div className="flex min-w-0 flex-col">
                                <div className="text-sm text-muted-foreground">
                                    Descrição
                                </div>
                                <p className="text-base break-words whitespace-pre-line">
                                    {despesa.observacao}
                                </p>
                            </div>
                        </div>
                    )}
                    <div className="col-span-3 flex gap-2">
                        <Button
                            className="flex-1"
                            variant={'outline'}
                            onClick={() =>
                                goToStep({
                                    name: 'editar',
                                    level: 1,
                                })
                            }
                        >
                            Editar
                        </Button>
                        <MenuOpcoesMovimentacao
                            opcoes={[
                                {
                                    label: 'Criar a partir desta',
                                    icone: 'ph-copy',
                                    onSelect: () =>
                                        goToStep({ name: 'copiar', level: 1 }),
                                },
                                {
                                    label: 'Excluir',
                                    icone: 'ph-trash',
                                    destrutiva: true,
                                    onSelect: () =>
                                        goToStep({ name: 'excluir', level: 1 }),
                                },
                            ]}
                        />
                    </div>
                </motion.div>
            ) : (
                <DespesaSkeleton />
            )}
        </StepperContent>
    );
}
