'use client';
import { cn } from '@/shared/lib/utils';
import { ExpandableDialogOrigin } from '@/shared/ui/custom/expandable-dialog';
import { useMediaQuery } from 'react-responsive';
import {
    mesmoModal,
    origemId,
    useGerenciarOrcamento,
    type ModalOrcamento,
} from './gerenciar-orcamento-context';

type AbrirModalOrcamentoProps = React.ComponentProps<'button'> & {
    modal: ModalOrcamento;
};

/** Botão que abre um modal da tela de orçamento; no desktop o modal cresce dele. */
export function AbrirModalOrcamento({
    modal,
    className,
    children,
    ...props
}: AbrirModalOrcamentoProps) {
    const { mes, aberto, abrir } = useGerenciarOrcamento();
    // no mobile o modal é um drawer e não sai do botão
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const abertoDaqui = mesmoModal(aberto, modal);

    return (
        <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={abertoDaqui}
            onClick={(event) => abrir(modal, event.currentTarget)}
            className={cn('relative cursor-pointer', className)}
            {...props}
        >
            {children}
            <ExpandableDialogOrigin
                id={origemId(mes, modal)}
                open={abertoDaqui && !isMobile}
            />
        </button>
    );
}
