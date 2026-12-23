'use client';
import { cn } from '@/shared/lib/utils';
import { getSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

/** Mesmo visual em toda a página para o botão principal e o link secundário. */
export const ESTILO_BOTAO = {
    base: 'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none',
    principal: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secundario: 'border bg-card text-foreground hover:bg-accent',
};

/**
 * A página é estática; quem já tem sessão descobre no navegador e o botão
 * troca de "Criar minha conta" para "Ir para o meu Pharus" sem mudar de tamanho.
 */
export function useLogado() {
    const [logado, setLogado] = useState(false);
    useEffect(() => {
        let ativo = true;
        getSession().then((s) => ativo && setLogado(!!s?.user));
        return () => {
            ativo = false;
        };
    }, []);
    return logado;
}

type BotaoPrincipalProps = {
    className?: string;
    compacto?: boolean;
};

export function BotaoPrincipal({ className, compacto }: BotaoPrincipalProps) {
    const logado = useLogado();
    return (
        <Link
            href={logado ? '/dashboard' : '/signin'}
            className={cn(
                ESTILO_BOTAO.base,
                ESTILO_BOTAO.principal,
                compacto ? 'h-10 px-4 text-sm' : 'min-w-[14rem]',
                className,
            )}
        >
            {logado ? 'Ir para o meu Pharus' : 'Criar minha conta'}
            <i className="ph ph-arrow-right" aria-hidden />
        </Link>
    );
}

/** "Entrar" some para quem já está logado: o botão principal já leva ao app. */
export function LinkEntrar({ className }: { className?: string }) {
    const logado = useLogado();
    if (logado) return null;
    return (
        <Link
            href="/login"
            className={cn(
                'rounded-full px-3 py-2 text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                className,
            )}
        >
            Entrar
        </Link>
    );
}
