'use client';
import {
    ExpandableDialog,
    ExpandableDialogBody,
    ExpandableDialogContent,
    ExpandableDialogDescription,
    ExpandableDialogHeader,
    ExpandableDialogIcon,
    ExpandableDialogTitle,
} from '@/shared/ui/custom/expandable-dialog';
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
} from '@/shared/ui/drawer';
import { useMediaQuery } from 'react-responsive';
import {
    origemId,
    useGerenciarOrcamento,
    type ModalOrcamento,
} from './gerenciar-orcamento-context';

type ModalOrcamentoShellProps = {
    open: boolean;
    /** O modal como foi aberto: dele sai o `id` do morph. */
    origem: ModalOrcamento;
    titulo: string;
    descricao: React.ReactNode;
    /** Ícone do cabeçalho no desktop. */
    icone: React.ReactNode;
    children: React.ReactNode;
};

/** Dialog que cresce do botão que o abriu no desktop, drawer de baixo no celular. */
export function ModalOrcamentoShell({
    open,
    origem,
    titulo,
    descricao,
    icone,
    children,
}: ModalOrcamentoShellProps) {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const { mes, fechar } = useGerenciarOrcamento();
    const onOpenChange = (value: boolean) => !value && fechar();

    if (isMobile) {
        return (
            <Drawer
                open={open}
                onOpenChange={onOpenChange}
                repositionInputs={false}
            >
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="px-0 text-left">
                        <DrawerTitle>{titulo}</DrawerTitle>
                        <DrawerDescription>{descricao}</DrawerDescription>
                    </DrawerHeader>
                    <div className="pb-6">{children}</div>
                </DrawerContent>
            </Drawer>
        );
    }

    return (
        <ExpandableDialog
            id={origemId(mes, origem)}
            open={open}
            onOpenChange={onOpenChange}
        >
            <ExpandableDialogContent>
                <ExpandableDialogHeader className="flex-row items-start gap-3">
                    <ExpandableDialogIcon>{icone}</ExpandableDialogIcon>
                    <div className="flex flex-col gap-1">
                        <ExpandableDialogTitle>{titulo}</ExpandableDialogTitle>
                        <ExpandableDialogDescription>
                            {descricao}
                        </ExpandableDialogDescription>
                    </div>
                </ExpandableDialogHeader>
                <ExpandableDialogBody>{children}</ExpandableDialogBody>
            </ExpandableDialogContent>
        </ExpandableDialog>
    );
}
