'use client';
import { StepObject } from '@/entities/stepper/lib/types';
import { StepperContent, useStepper } from '@/entities/stepper/ui/stepper';
import { Button } from '@/shared/ui/button';
import { ReactNode } from 'react';
import { DialogOrDrawerHeader } from '../step-header';

type StepOpcoesAvancadasProps = {
    step: StepObject<string>;
    children: ReactNode;
};

/**
 * Passo com os campos opcionais do cadastro. Os campos são do mesmo
 * formulário do passo anterior, então "Concluir" só volta para ele.
 */
export function StepOpcoesAvancadas({
    step,
    children,
}: StepOpcoesAvancadasProps) {
    const { previous } = useStepper();

    return (
        <StepperContent
            value={step.name}
            level={step.level}
            className="md:w-100"
        >
            <DialogOrDrawerHeader
                title="Opções avançadas"
                drawerSubtitle="Campos opcionais da movimentação"
                onBack={() => previous()}
            />
            <div className="flex flex-col gap-5">
                {children}
                <Button type="button" onClick={() => previous()}>
                    Concluir
                </Button>
            </div>
        </StepperContent>
    );
}
