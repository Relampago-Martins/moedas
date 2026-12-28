'use client';
import { StepperContent, useStepper } from '@/entities/stepper/ui/stepper';
import { AvatarBanco } from '@/features/conta-bancaria/ui/shared/avatar-banco';
import { BadgePrincipal } from '@/features/conta-bancaria/ui/shared/badge-principal';
import { useContasBancarias } from '@/features/conta-bancaria/lib/use-contas-bancarias';
import { DialogOrDrawerHeader } from '../step-header';

export function StepSelectContaBancaria() {
    const { data: contas = [] } = useContasBancarias();
    const { previous, events } = useStepper();

    return (
        <StepperContent
            value="lista-contas-bancarias"
            level={2}
            className="md:w-100"
        >
            <DialogOrDrawerHeader
                title={'Selecionar Conta Bancária'}
                onBack={() => previous()}
            />
            <div className="flex w-full flex-col gap-2">
                {contas.length > 0 ? (
                    contas.map((conta) => (
                        <button
                            key={conta.id}
                            className="flex w-full items-center gap-4 rounded-md border p-2 hover:bg-muted"
                            onClick={() => {
                                events.submit('onSelectContaBancaria', conta);
                                previous();
                            }}
                        >
                            <AvatarBanco
                                banco={conta.banco}
                                width={32}
                                height={32}
                            />
                            <div className="flex w-[85%] flex-col items-start justify-start">
                                <span className="flex items-center gap-2">
                                    {conta.apelido}
                                    {conta.principal && <BadgePrincipal />}
                                </span>
                                <span className="w-full truncate text-start text-muted-foreground">
                                    {conta.banco.abreviacao}
                                </span>
                            </div>
                        </button>
                    ))
                ) : (
                    <span className="text-muted-foreground">
                        Nenhuma conta bancária cadastrada.
                    </span>
                )}
            </div>
        </StepperContent>
    );
}
