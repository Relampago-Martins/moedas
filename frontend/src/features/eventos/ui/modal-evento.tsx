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
import { useTelaPequena } from '@/shared/lib/use-tela';
import { useId } from 'react';

const ENTRADA = {
    initial: { opacity: 0, scale: 0.95, y: 8 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: 8 },
};

type ModalEventoProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    titulo: string;
    descricao: React.ReactNode;
    /** Classe do ícone Phosphor do cabeçalho (ex.: `ph-confetti`). */
    icone: string;
    children: React.ReactNode;
};

/** Um modal pequeno por ação: dialog no desktop, drawer de baixo no celular. */
export function ModalEvento({
    open,
    onOpenChange,
    titulo,
    descricao,
    icone,
    children,
}: ModalEventoProps) {
    const isMobile = useTelaPequena();
    const id = useId();
    const iconeEl = <i aria-hidden className={`ph ${icone}`} />;

    if (isMobile) {
        return (
            <Drawer
                open={open}
                onOpenChange={onOpenChange}
                repositionInputs={false}
            >
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="flex items-center gap-4 px-0 text-left">
                        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground text-primary [&_i]:text-2xl">
                            {iconeEl}
                        </span>
                        <div className="flex flex-col gap-1">
                            <DrawerTitle>{titulo}</DrawerTitle>
                            <DrawerDescription>{descricao}</DrawerDescription>
                        </div>
                    </DrawerHeader>
                    <div className="pb-6">{children}</div>
                </DrawerContent>
            </Drawer>
        );
    }

    return (
        <ExpandableDialog id={id} open={open} onOpenChange={onOpenChange}>
            <ExpandableDialogContent showCloseButton={false} {...ENTRADA}>
                <ExpandableDialogHeader className="flex-row items-start gap-3">
                    <ExpandableDialogIcon>{iconeEl}</ExpandableDialogIcon>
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
