'use client';
import {
    ExpandableDialog,
    ExpandableDialogBody,
    ExpandableDialogContent,
    ExpandableDialogTrigger,
    ExpandableDialogTriggerText,
} from '@/shared/ui/custom/expandable-dialog';
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerTitle,
} from '@/shared/ui/drawer';
import { useContaSelecionada } from '@/features/conta-bancaria/lib/conta-selecionada-store';
import {
    PASSO_DETALHE_CONTA,
    PASSO_SALDO_E_CONTAS,
    usePassoInicialContas,
} from '@/features/conta-bancaria/lib/fluxo-conta-bancaria';
import { useFluxo } from '@/shared/lib/fluxos';
import { useTelaPequena } from '@/shared/lib/use-tela';
import { DialogTitle } from '@radix-ui/react-dialog';
import { useState } from 'react';

type CardSaldoDialogProps = {
    className?: string;
    /** O cartão do dashboard, de onde o modal sai. */
    trigger: React.ReactNode;
    children: React.ReactNode;
};

/**
 * A parte interativa do card de saldo: no desktop o cartão cresce até virar o
 * modal de saldo e contas; no celular abre uma drawer. Fica separada para o
 * `CardSaldo` continuar buscando os dados no servidor.
 */
export function CardSaldoDialog({
    className,
    trigger,
    children,
}: CardSaldoDialogProps) {
    const [open, setOpenState] = useState(false);
    const isMobile = useTelaPequena();
    const selecionarConta = useContaSelecionada((s) => s.selecionar);
    const definirPassoInicial = usePassoInicialContas((s) => s.definir);

    const setOpen = (aberto: boolean) => {
        // Aberto pelo cartão, o modal começa sempre na lista de contas.
        if (!aberto) definirPassoInicial(PASSO_SALDO_E_CONTAS);
        setOpenState(aberto);
    };

    // Outros fluxos (ex.: a volta de uma despesa criada a partir da conta)
    // reabrem este modal pelo nome, sem conhecer este componente.
    useFluxo('conta-bancaria', {
        aberto: open,
        abrir: ({ contaId }) => {
            if (contaId !== undefined) {
                selecionarConta(contaId);
                definirPassoInicial(PASSO_DETALHE_CONTA);
            }
            setOpenState(true);
        },
        fechar: () => setOpen(false),
    });

    if (isMobile) {
        return (
            <>
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className={`${className} flex cursor-pointer flex-col overflow-hidden rounded-lg border bg-card text-left text-base font-normal text-card-foreground`}
                >
                    {trigger}
                </button>
                <Drawer
                    open={open}
                    onOpenChange={setOpen}
                    repositionInputs={false}
                >
                    <DrawerContent className="bg-popover">
                        <DrawerTitle className="sr-only">
                            Saldo e contas bancárias
                        </DrawerTitle>
                        <DrawerDescription className="sr-only">
                            Saldo do mês e detalhes de cada conta
                        </DrawerDescription>
                        <div className="pb-4">{children}</div>
                    </DrawerContent>
                </Drawer>
            </>
        );
    }

    return (
        <ExpandableDialog id="card-saldo" open={open} onOpenChange={setOpen}>
            <ExpandableDialogTrigger
                className={`${className} flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground`}
            >
                <ExpandableDialogTriggerText className="flex h-full flex-col text-base font-normal">
                    {trigger}
                </ExpandableDialogTriggerText>
            </ExpandableDialogTrigger>
            <ExpandableDialogContent
                className="overflow-hidden"
                showCloseButton={false}
            >
                <DialogTitle className="sr-only">
                    Detalhes do saldo e contas bancárias
                </DialogTitle>
                <ExpandableDialogBody>{children}</ExpandableDialogBody>
            </ExpandableDialogContent>
        </ExpandableDialog>
    );
}
