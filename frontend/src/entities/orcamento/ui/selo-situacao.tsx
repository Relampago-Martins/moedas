import { cn } from '@/shared/lib/utils';
import { Situacao } from '@/types/models/orcamento';
import { COR_SITUACAO, LABEL_SITUACAO, SELO_SITUACAO } from '../lib/situacao';

/** Selo com o nome da Situação, na cor dela. */
export function SeloSituacao({ situacao }: { situacao: Situacao }) {
    return (
        <span
            className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium',
                SELO_SITUACAO[situacao],
            )}
        >
            <span
                aria-hidden
                className={cn('size-1.5 rounded-full', COR_SITUACAO[situacao])}
            />
            {LABEL_SITUACAO[situacao]}
        </span>
    );
}
