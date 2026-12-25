import { Stepper, StepperContent } from '@/entities/stepper/ui/stepper';
import { StepDetalheContaBancaria } from '@/features/conta-bancaria/ui/steps/step-detalhe';
import { StepAlterarContaBancaria } from '@/features/conta-bancaria/ui/steps/step-form/alterar-conta-bancaria';
import { getContasBancarias } from '@/shared/api/endpoints/conta-bancaria-cli';
import { CardContent } from '@/shared/ui/card';
import { StepExcluirContaBancaria } from '../../../conta-bancaria/ui/steps/step-excluir';
import { StepFormContaBancaria } from '../../../conta-bancaria/ui/steps/step-form';
import { CardSaldoDialog } from './card-saldo-dialog';
import { DiferencaSaldoBadge } from './diferenca-saldo-badge';
import { ListaContaBancariaRow } from './lista-conta-bancaria-row';
import { ListaBancos } from './modal/lista-bancos';
import { ListaContaBancariaCol } from './modal/lista-contabancaria-col';
import { SaldoDoMes, SaldoTotalModal } from './saldo-do-mes';
import './ui.scss';

type CardSaldoProps = {
    className?: string;
};

/** Contas vêm do servidor (não mudam com o mês); o saldo do mês vem do React Query. */
export async function CardSaldo({ className }: CardSaldoProps) {
    const { data: contasBancarias } = await getContasBancarias();

    return (
        <CardSaldoDialog
            className={className}
            trigger={
                <CardContent className="flex h-full flex-col justify-center gap-3">
                    <SaldoDoMes />
                    <ListaContaBancariaRow contasBancarias={contasBancarias} />
                </CardContent>
            }
        >
            <Stepper
                defaultValue={{
                    name: 'saldo-e-contas',
                    level: 0,
                }}
            >
                <StepperContent
                    value="saldo-e-contas"
                    level={0}
                    className="flex flex-col gap-5"
                >
                    <SaldoTotalModal />
                    <ListaContaBancariaCol contasBancarias={contasBancarias} />
                </StepperContent>
                <StepFormContaBancaria
                    step={{ name: 'cadastro-conta-bancaria', level: 1 }}
                />
                <StepDetalheContaBancaria
                    value="detalhe-conta-bancaria"
                    level={1}
                />
                <StepExcluirContaBancaria
                    value="excluir-conta-bancaria"
                    level={2}
                />
                <StepAlterarContaBancaria />

                <StepperContent value="lista-bancos" level={3}>
                    <ListaBancos />
                </StepperContent>
            </Stepper>
        </CardSaldoDialog>
    );
}
