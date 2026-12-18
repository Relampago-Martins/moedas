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
} from '@/shared/ui/custom/expandable-dialog';
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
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
import { useEffect } from 'react';
import { type UseFormReturn } from 'react-hook-form';
import { useMediaQuery } from 'react-responsive';
import {
    EditarOrcamentoProvider,
    origemId,
    useEditarOrcamento,
} from './editar-orcamento-context';
import { LimitesCategoriaFields } from './limites-categoria-fields';
import { type OrcamentoFormData } from './orcamento.schema';
import { useOrcamentoForm } from './use-orcamento-form';

export { AbrirEditarOrcamento } from './abrir-editar-orcamento';

const DESCRICAO =
    'Quanto você pode gastar neste mês. Mudar aqui não altera os outros meses.';

type EditarOrcamentoProps = {
    /** Mês `AAAA-MM` do Orçamento. */
    mes: string;
    /** Orçamento do mês; sem ele, o modal cria o Orçamento. */
    orcamento?: Orcamento;
    /** Categorias de despesa que podem receber Limite por categoria. */
    categorias: Categoria[];
    /** Conteúdo da tela; os `AbrirEditarOrcamento` dentro dele abrem o modal. */
    children: React.ReactNode;
};

/** Modal "Editar orçamento" da tela, aberto por qualquer `AbrirEditarOrcamento`. */
export function EditarOrcamento({
    mes,
    children,
    ...props
}: EditarOrcamentoProps) {
    return (
        <EditarOrcamentoProvider mes={mes}>
            {children}
            <ModalEditarOrcamento mes={mes} {...props} />
        </EditarOrcamentoProvider>
    );
}

/** Dialog that grows from the button that opened it on desktop, bottom drawer on mobile. */
function ModalEditarOrcamento({
    mes,
    orcamento,
    categorias,
}: Omit<EditarOrcamentoProps, 'children'>) {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const { open, sigla, setOpen } = useEditarOrcamento();
    const { form, onSubmit } = useOrcamentoForm({
        open,
        mes,
        orcamento,
        onSaved: () => setOpen(false),
    });
    useFocusCategoriaOnOpen(form, open, sigla);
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
            id={origemId(mes, sigla)}
            open={open}
            onOpenChange={setOpen}
        >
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

/**
 * Põe o foco no Limite por categoria da `sigla` ao abrir. Espera um frame: o
 * modal foca o primeiro campo ao montar, depois dos efeitos dos filhos.
 */
function useFocusCategoriaOnOpen(
    form: UseFormReturn<OrcamentoFormData>,
    open: boolean,
    sigla?: string,
) {
    useEffect(() => {
        if (!open || !sigla) return;
        const frame = requestAnimationFrame(() =>
            form.setFocus(`limites_categoria.${sigla}`),
        );
        return () => cancelAnimationFrame(frame);
    }, [form, open, sigla]);
}
