'use client';
import { Stepper } from '@/entities/stepper/ui/stepper';
import { usePassoInicialContas } from '@/features/conta-bancaria/lib/fluxo-conta-bancaria';

/** O Stepper do modal de contas, começando no passo que quem abriu pediu. */
export function StepperContas({ children }: { children: React.ReactNode }) {
    const passo = usePassoInicialContas((s) => s.passo);
    return <Stepper defaultValue={passo}>{children}</Stepper>;
}
