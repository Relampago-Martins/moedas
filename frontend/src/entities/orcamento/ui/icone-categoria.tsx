import { cn } from '@/shared/lib/utils';
import { Categoria } from '@/types/models/categoria';

type IconeCategoriaProps = {
    categoria: Categoria;
    className?: string;
};

/** Ícone da categoria num círculo com a cor dela. */
export function IconeCategoria({ categoria, className }: IconeCategoriaProps) {
    return (
        <span
            aria-hidden
            className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-full',
                className,
            )}
            style={{
                backgroundColor: categoria.cor.fundo_com_opacidade,
                color: categoria.cor.principal,
            }}
        >
            <i className={`ph ${categoria.icone} text-lg`} />
        </span>
    );
}
