'use client';
// Botões de acesso da landing. A página é estática: o estado de login é
// descoberto no navegador e só troca o rótulo, com a mesma largura.
import { cn } from '@/shared/lib/utils';
import { getSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

let sessaoEmCache: Promise<boolean> | undefined;
function temSessao() {
    sessaoEmCache ??= getSession()
        .then((s) => !!s?.user)
        .catch(() => false);
    return sessaoEmCache;
}

export function useLogado() {
    const [logado, setLogado] = useState(false);
    useEffect(() => {
        let vivo = true;
        temSessao().then((s) => vivo && setLogado(s));
        return () => {
            vivo = false;
        };
    }, []);
    return logado;
}

const BASE =
    'inline-flex h-12 min-w-56 items-center justify-center gap-2 rounded-full px-7 text-base font-medium transition-[background-color,transform] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]';

export function BotaoPrincipal({ className }: { className?: string }) {
    const logado = useLogado();
    return (
        <Link
            href={logado ? '/dashboard' : '/signin'}
            className={cn(
                BASE,
                'bg-primary text-primary-foreground shadow-[0_10px_24px_-12px_var(--primary)] hover:bg-primary/90',
                className,
            )}
        >
            {logado ? 'Ir para o meu Pharus' : 'Criar minha conta'}
            <i className="ph ph-arrow-right" aria-hidden />
        </Link>
    );
}

/** Link discreto do cabeçalho: "Entrar", ou nada quando já há sessão. */
export function LinkEntrar({ className }: { className?: string }) {
    const logado = useLogado();
    if (logado) return null;
    return (
        <Link
            href="/login"
            className={cn(
                'rounded-full px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                className,
            )}
        >
            Entrar
        </Link>
    );
}

export function BotaoCabecalho() {
    const logado = useLogado();
    return (
        <Link
            href={logado ? '/dashboard' : '/signin'}
            className="hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:inline-flex"
        >
            {logado ? 'Ir para o meu Pharus' : 'Criar minha conta'}
        </Link>
    );
}

/**
 * No celular, o botão principal fica preso embaixo depois que o do topo sai
 * da tela, e some de novo perto do convite final.
 */
export function CtaFixo({
    alvoTopo,
    alvoFim,
}: {
    alvoTopo: string;
    alvoFim: string;
}) {
    const [mostrar, setMostrar] = useState(false);

    useEffect(() => {
        const topo = document.getElementById(alvoTopo);
        const fim = document.getElementById(alvoFim);
        if (!topo || !fim) return;
        const visiveis = new Map<Element, boolean>();
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((e) => visiveis.set(e.target, e.isIntersecting));
            const topoSumiu =
                !visiveis.get(topo) && topo.getBoundingClientRect().top < 0;
            setMostrar(topoSumiu && !visiveis.get(fim));
        });
        observador.observe(topo);
        observador.observe(fim);
        return () => observador.disconnect();
    }, [alvoTopo, alvoFim]);

    return (
        <div
            inert={!mostrar}
            className={cn(
                'fixed inset-x-0 bottom-0 z-40 border-t bg-background/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 sm:hidden',
                mostrar
                    ? 'translate-y-0'
                    : 'pointer-events-none translate-y-full',
            )}
        >
            <BotaoPrincipal className="w-full" />
        </div>
    );
}
