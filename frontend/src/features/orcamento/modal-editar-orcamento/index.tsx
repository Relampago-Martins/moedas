'use client';
import { Button } from '@/shared/ui/button';
import { CurrencyInput } from '@/shared/ui/currency';
import {
    ExpandableDialog,
    ExpandableDialogBody,
    ExpandableDialogContent,
    ExpandableDialogDescription,
    ExpandableDialogHeader,
    ExpandableDialogIcon,
    ExpandableDialogTitle,
    ExpandableDialogTrigger,
    ExpandableDialogTriggerText,
} from '@/shared/ui/custom/expandable-dialog';
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from '@/shared/ui/drawer';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/shared/ui/form';
import { Categoria } from '@/types/models/categoria';
import { Orcamento } from '@/types/models/orcamento';
import { useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import { LimitesCategoriaFields } from './limites-categoria-fields';
import { useOrcamentoForm } from './use-orcamento-form';

const DESCRICAO =
    'Quanto você pode gastar neste mês. Mudar aqui não altera os outros meses.';

type ModalEditarOrcamentoProps = {
    /** Mês `AAAA-MM` do Orçamento. */
    mes: string;
    /** Orçamento do mês; sem ele, o modal cria o Orçamento. */
    orcamento?: Orcamento;
    /** Categorias de despesa que podem receber Limite por categoria. */
    categorias: Categoria[];
    /** Texto do botão que abre o modal. */
    triggerLabel: string;
    /** Classe do ícone Phosphor do botão (ex: `ph-pencil-simple`). */
    triggerIcon: string;
    className?: string;
};

/** Dialog that grows from its trigger on desktop, bottom drawer on mobile. */
export function ModalEditarOrcamento({
    mes,
    orcamento,
    categorias,
    triggerLabel,
    triggerIcon,
    className,
}: ModalEditarOrcamentoProps) {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const [open, setOpen] = useState(false);
    const { form, onSubmit } = useOrcamentoForm({
        open,
        mes,
        orcamento,
        onSaved: () => setOpen(false),
    });
    const { isSubmitting } = form.formState;
    const titulo = orcamento ? 'Editar orçamento' : 'Definir orçamento';

    const content = (
        <Form {...form}>
            <form onSubmit={onSubmit} className="flex flex-col gap-6">
                <FormField
                    control={form.control}
                    name="limite_gastos"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Limite de gastos</FormLabel>
                            <FormControl>
                                {/* remonta ao abrir para mostrar o valor salvo */}
                                <CurrencyInput
                                    key={String(open)}
                                    {...field}
                                    placeholder="R$ 0,00"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <LimitesCategoriaFields
                    control={form.control}
                    categorias={categorias}
                    resetKey={String(open)}
                />
                <div className="flex flex-col-reverse gap-2 sm:flex-row">
                    <Button
                        type="button"
                        variant="outline"
                        className="sm:w-32"
                        onClick={() => setOpen(false)}
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="submit"
                        className="sm:flex-1"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Salvando...' : 'Salvar orçamento'}
                    </Button>
                </div>
            </form>
        </Form>
    );

    if (isMobile) {
        return (
            <Drawer open={open} onOpenChange={setOpen} repositionInputs={false}>
                <DrawerTrigger className={className}>
                    <i className={`ph ${triggerIcon} text-2xl`} />
                    <span className="font-normal">{triggerLabel}</span>
                </DrawerTrigger>
                <DrawerContent className="bg-popover">
                    <DrawerHeader className="px-0 text-left">
                        <DrawerTitle>{titulo}</DrawerTitle>
                        <DrawerDescription>{DESCRICAO}</DrawerDescription>
                    </DrawerHeader>
                    <div className="pb-6">{content}</div>
                </DrawerContent>
            </Drawer>
        );
    }

    return (
        <ExpandableDialog
            id={`orcamento-${mes}`}
            open={open}
            onOpenChange={setOpen}
        >
            <ExpandableDialogTrigger className={className}>
                <ExpandableDialogIcon className="size-7 bg-transparent">
                    <i className={`ph ${triggerIcon} text-2xl`} />
                </ExpandableDialogIcon>
                <ExpandableDialogTriggerText className="font-normal">
                    {triggerLabel}
                </ExpandableDialogTriggerText>
            </ExpandableDialogTrigger>
            <ExpandableDialogContent>
                <ExpandableDialogHeader className="flex-row items-start gap-3">
                    <ExpandableDialogIcon>
                        <i className="ph ph-crosshair text-2xl" />
                    </ExpandableDialogIcon>
                    <div className="flex flex-col gap-1">
                        <ExpandableDialogTitle>{titulo}</ExpandableDialogTitle>
                        <ExpandableDialogDescription>
                            {DESCRICAO}
                        </ExpandableDialogDescription>
                    </div>
                </ExpandableDialogHeader>
                <ExpandableDialogBody>{content}</ExpandableDialogBody>
            </ExpandableDialogContent>
        </ExpandableDialog>
    );
}
