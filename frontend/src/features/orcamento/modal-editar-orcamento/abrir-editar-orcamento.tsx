'use client';
import { cn } from '@/shared/lib/utils';
import { ExpandableDialogOrigin } from '@/shared/ui/custom/expandable-dialog';
import { origemId, useEditarOrcamento } from './editar-orcamento-context';

type AbrirEditarOrcamentoProps = React.ComponentProps<'button'> & {
    /** Categoria cujo Limite por categoria recebe o foco ao abrir. */
    sigla?: string;
};

/** Botão que abre o modal "Editar orçamento"; o modal cresce a partir dele. */
export function AbrirEditarOrcamento({
    sigla,
    className,
    children,
    ...props
}: AbrirEditarOrcamentoProps) {
    const { mes, open, sigla: siglaAberta, abrir } = useEditarOrcamento();

    return (
        <button
            type="button"
            onClick={() => abrir(sigla)}
            className={cn('relative cursor-pointer', className)}
            {...props}
        >
            {children}
            <ExpandableDialogOrigin
                id={origemId(mes, sigla)}
                open={open && siglaAberta === sigla}
            />
        </button>
    );
}
