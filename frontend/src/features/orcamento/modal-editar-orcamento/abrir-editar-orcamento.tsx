'use client';
import { cn } from '@/shared/lib/utils';
import { ExpandableDialogOrigin } from '@/shared/ui/custom/expandable-dialog';
import { useMediaQuery } from 'react-responsive';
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
    // no mobile o modal é um drawer e não sai do botão
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const abertoDaqui = open && siglaAberta === sigla;

    return (
        <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={abertoDaqui}
            onClick={(event) => abrir(sigla, event.currentTarget)}
            className={cn('relative cursor-pointer', className)}
            {...props}
        >
            {children}
            <ExpandableDialogOrigin
                id={origemId(mes, sigla)}
                open={abertoDaqui && !isMobile}
            />
        </button>
    );
}
