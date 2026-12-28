'use client';
import { ItemMovimentacao } from '@/entities/movimentacoes/item-movimentacao/ui';
import { StepperContent, useStepper } from '@/entities/stepper/ui/stepper';
import { AvatarBanco } from '@/features/conta-bancaria/ui/shared/avatar-banco';
import { PreviousBtn } from '@/features/conta-bancaria/ui/shared/previous-btn';
import { CONTAS_BANCARIAS_QUERY_KEY } from '@/features/conta-bancaria/lib/use-contas-bancarias';
import { BadgePrincipal } from '@/features/conta-bancaria/ui/shared/badge-principal';
import {
    getContaBancariaById,
    updateContaBancaria,
} from '@/shared/api/endpoints/conta-bancaria-cli';
import { numberToCurrency } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { ContaBancaria } from '@/types/models/conta-bancaria';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import {
    ConfigContaBancaria,
    ConfigEventName,
} from '../shared/config-conta-bancaria';

type StepDetalheContaBancariaProps = {
    value: string;
    level: number;
};
export function StepDetalheContaBancaria({
    value,
    level,
}: StepDetalheContaBancariaProps) {
    const contaBancariaId = useRef<number | undefined>(undefined);

    const { data: contaBancaria, isLoading } = useQuery<ContaBancaria | null>({
        queryKey: [`contaBancaria-${contaBancariaId.current || 'none'}`],
        queryFn: async () => {
            if (contaBancariaId.current) {
                const resp = await getContaBancariaById(
                    contaBancariaId.current,
                );
                return resp.data;
            }
            return null;
        },
    });
    const { events, goToStep } = useStepper();
    const queryClient = useQueryClient();

    const tornarPrincipal = async (conta: ContaBancaria) => {
        const resp = await updateContaBancaria(conta.id!, { principal: true });
        if (resp.status !== 200) {
            toast.error('Não deu para tornar a conta principal, tente de novo');
            return;
        }
        queryClient.invalidateQueries({ queryKey: CONTAS_BANCARIAS_QUERY_KEY });
        queryClient.invalidateQueries({
            queryKey: [`contaBancaria-${conta.id}`],
        });
        toast.success(
            `${conta.apelido} agora vem escolhida nas novas despesas e receitas`,
        );
    };

    useEffect(() => {
        events.subscribe('onSelectContaBancaria', (conta) => {
            contaBancariaId.current = conta?.id;
        });
    }, [events]);

    const handdleConfigEvent = (eventName: ConfigEventName) => {
        switch (eventName) {
            case 'onEditarApelido':
                goToStep({
                    name: 'edit-conta-bancaria',
                    level: 2,
                });
                break;
            case 'onTornarPrincipal':
                tornarPrincipal(contaBancaria!);
                break;
            case 'onExcluir':
                events.submit('onExcluirContaBancaria', contaBancaria!);
                goToStep({
                    name: 'excluir-conta-bancaria',
                    level: 2,
                });
                break;
            default:
                break;
        }
    };

    return (
        <StepperContent
            value={value}
            level={level}
            className="flex flex-col gap-2"
        >
            {contaBancaria ? (
                <>
                    <div className="flex items-center justify-between">
                        <PreviousBtn />
                        <ConfigContaBancaria
                            principal={contaBancaria.principal}
                            onEvent={handdleConfigEvent}
                        >
                            <i className="ph ph-gear flex text-lg text-muted-foreground" />
                        </ConfigContaBancaria>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col items-center justify-center gap-3">
                            <AvatarBanco
                                width={40}
                                height={40}
                                banco={contaBancaria.banco}
                            />

                            <div className="flex items-center gap-2">
                                <p className="text-base text-muted-foreground">
                                    {contaBancaria.banco.abreviacao}
                                </p>
                                <span className="mx-1 h-5 w-px bg-border"></span>
                                <p className="text-base text-muted-foreground">
                                    {contaBancaria.apelido}
                                </p>
                                {contaBancaria.principal && <BadgePrincipal />}
                                {contaBancaria.ativo ? (
                                    <i className="ph ph-checks text-base text-success-foreground" />
                                ) : (
                                    <i className="ph ph-lock-key text-base text-foreground" />
                                )}
                            </div>
                            <div className="flex w-full justify-center text-3xl font-bold">
                                {numberToCurrency(contaBancaria.saldo)}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            {contaBancaria.ultimas_transacoes.length === 0 ? (
                                <div className="flex h-28 flex-col items-center justify-center rounded-md border border-dashed">
                                    <span className="text-sm text-muted-foreground">
                                        Nenhuma movimentação encontrada
                                    </span>
                                    <Button
                                        variant={'link'}
                                        className="h-auto gap-2"
                                    >
                                        <i className="ph ph-plus flex"></i>
                                        Cadastrar
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-sm text-muted-foreground">
                                        Últimas movimentações
                                    </h3>
                                    {contaBancaria.ultimas_transacoes.map(
                                        (transacao) => (
                                            <ItemMovimentacao
                                                key={transacao.id}
                                                gasto={transacao}
                                                withBank={false}
                                            />
                                        ),
                                    )}
                                    <div className="flex cursor-pointer items-center justify-end gap-1 text-sm text-muted-foreground">
                                        <span className="hover:underline">
                                            ver mais
                                        </span>
                                        <i className="ph ph-arrow-right flex"></i>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex items-center justify-center">
                    Não há banco selecionado.
                </div>
            )}
        </StepperContent>
    );
}
