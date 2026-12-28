'use client';
import { useStepper } from '@/entities/stepper/ui/stepper';
import { useContaSelecionada } from '@/features/conta-bancaria/lib/conta-selecionada-store';
import { useRascunhoContaBancaria } from '@/features/conta-bancaria/lib/rascunho-conta-bancaria-store';
import { useContasBancarias } from '@/features/conta-bancaria/lib/use-contas-bancarias';
import { AvatarBanco } from '@/features/conta-bancaria/ui/shared/avatar-banco';
import { numberToCurrency } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { EstadosConsulta } from '@/shared/ui/custom/estados-consulta';
import { Skeleton } from '@/shared/ui/skeleton';
import { ContaBancariaPreview } from '@/types/models/conta-bancaria';

type ListaContaBancariaColProps = { contasBancarias: ContaBancariaPreview[] };
export function ListaContaBancariaCol({
    contasBancarias,
}: ListaContaBancariaColProps) {
    const { goToStep, events } = useStepper();
    const limparRascunho = useRascunhoContaBancaria((s) => s.limpar);
    const selecionarConta = useContaSelecionada((s) => s.selecionar);
    // As contas do servidor entram como dados iniciais; depois de criar ou
    // excluir uma conta, a lista se atualiza sozinha.
    const consulta = useContasBancarias(contasBancarias);

    const adicionarConta = () => {
        limparRascunho();
        selecionarConta(undefined);
        goToStep({ name: 'cadastro-conta-bancaria', level: 1 });
        events.submit('onSelectContaBancaria', null);
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 px-2">
                <span className="text-sm text-muted-foreground">
                    Contas Bancárias
                </span>
            </div>
            <EstadosConsulta
                consulta={consulta}
                carregando={<ListaContasSkeleton />}
                vazio={<ListaContasVazia onAdicionar={adicionarConta} />}
            >
                {(contas) => (
                    <>
                        {contas.map((conta) => (
                            <button
                                type="button"
                                key={conta.id}
                                onClick={() => {
                                    selecionarConta(conta.id);
                                    goToStep({
                                        name: 'detalhe-conta-bancaria',
                                        level: 1,
                                    });
                                    events.submit(
                                        'onSelectContaBancaria',
                                        conta,
                                    );
                                }}
                                className={`flex w-full items-center gap-3 rounded-md p-2 text-start hover:bg-accent ${conta.ativo ? '' : 'cursor-not-allowed opacity-50'}`}
                            >
                                <AvatarBanco banco={conta.banco} />

                                <div className="flex w-full flex-col">
                                    <span className="">
                                        {conta.apelido || '---'}
                                    </span>
                                    <span className="shrink-0 text-sm text-muted-foreground">
                                        {conta.banco.abreviacao}
                                    </span>
                                </div>
                                <span className="flex justify-end font-medium">
                                    {numberToCurrency(conta.saldo)}
                                </span>
                            </button>
                        ))}
                        <Button
                            className="flex w-full items-center gap-2 hover:no-underline [&>span]:hover:underline"
                            variant={`link`}
                            onClick={adicionarConta}
                        >
                            <i className="ph ph-plus-circle flex text-lg"></i>
                            <span>Adicionar Conta</span>
                        </Button>
                    </>
                )}
            </EstadosConsulta>
        </div>
    );
}

function ListaContasSkeleton() {
    return (
        <div className="flex flex-col gap-2" aria-busy="true">
            <span className="sr-only">Carregando contas</span>
            {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-2">
                    <Skeleton className="h-8 w-8 shrink-0 rounded-[28%]" />
                    <div className="flex w-full flex-col gap-1.5">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-16" />
                    </div>
                    <Skeleton className="h-4 w-20 shrink-0" />
                </div>
            ))}
        </div>
    );
}

function ListaContasVazia({ onAdicionar }: { onAdicionar: () => void }) {
    return (
        <div className="flex flex-col items-center gap-2 rounded-md border border-dashed px-4 py-6 text-center">
            <i className="ph ph-bank text-3xl text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
                Você ainda não tem contas bancárias. Cadastre a primeira para
                lançar despesas e receitas nela.
            </span>
            <Button className="mt-1 gap-2" onClick={onAdicionar}>
                <i className="ph ph-plus-circle flex text-lg" />
                Adicionar conta
            </Button>
        </div>
    );
}
