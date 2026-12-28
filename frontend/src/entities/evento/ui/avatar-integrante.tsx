import { cn } from '@/shared/lib/utils';
import { Integrante } from '@/types/models/evento';
import { urlAvatar } from '../lib/avatares';

type AvatarIntegranteProps = {
    avatar: number;
    /** Sem nome, a imagem é decorativa (o nome já está ao lado). */
    nome?: string;
    className?: string;
};

export function AvatarIntegrante({
    avatar,
    nome,
    className,
}: AvatarIntegranteProps) {
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={urlAvatar(avatar)}
            alt={nome ?? ''}
            aria-hidden={nome ? undefined : true}
            className={cn(
                'size-10 shrink-0 rounded-full ring-2 ring-background',
                className,
            )}
        />
    );
}

type PilhaIntegrantesProps = {
    integrantes: Integrante[];
    /** Quantos avatares aparecem antes do "+N". */
    maximo?: number;
    className?: string;
};

/** Avatares sobrepostos, para os cards da lista de Eventos. */
export function PilhaIntegrantes({
    integrantes,
    maximo = 4,
    className,
}: PilhaIntegrantesProps) {
    if (integrantes.length === 0) return null;
    const visiveis = integrantes.slice(0, maximo);
    const resto = integrantes.length - visiveis.length;
    return (
        <div
            className={cn('flex items-center', className)}
            aria-label={`${integrantes.length} ${integrantes.length === 1 ? 'integrante' : 'integrantes'}`}
        >
            {visiveis.map((integrante, i) => (
                <AvatarIntegrante
                    key={integrante.id}
                    avatar={integrante.avatar}
                    className={cn('size-7', i > 0 && '-ml-2')}
                />
            ))}
            {resto > 0 && (
                <span
                    aria-hidden
                    className="-ml-2 flex size-7 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground ring-2 ring-background"
                >
                    +{resto}
                </span>
            )}
        </div>
    );
}
