import { cn } from '@/shared/lib/utils';
import Image from 'next/image';

type LogoProps = {
    comNome?: boolean;
    className?: string;
};

/**
 * Renderiza as duas versões (clara e escura) e deixa o CSS escolher pela
 * classe `dark`. Assim o HTML do servidor é igual ao do cliente, sem depender
 * do tema que só o navegador conhece.
 */
export function Logo({ comNome = false, className }: LogoProps) {
    const nome = comNome ? 'logo-nome' : 'logo-pharus';
    // Proporção dos SVGs: o logo com nome é ~4:1, o ícone é quadrado.
    const largura = comNome ? 120 : 40;
    const altura = comNome ? 30 : 40;

    return (
        <>
            <Image
                src={`/${nome}.svg`}
                alt="Pharus"
                width={largura}
                height={altura}
                loading="eager"
                className={cn('dark:hidden', className)}
            />
            <Image
                src={`/${nome}-dark.svg`}
                alt="Pharus"
                width={largura}
                height={altura}
                loading="eager"
                className={cn('hidden dark:block', className)}
            />
        </>
    );
}
