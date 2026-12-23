// PROTÓTIPO: peças pequenas que as três variantes compartilham.
import { cn } from '@/shared/lib/utils';
import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';

export const TEXTO = {
    titulo: 'Seu dinheiro com rumo',
    subtitulo:
        'O Pharus organiza o que entra e o que sai e ajuda você a planejar os próximos meses com orçamentos, caixinhas e anotações.',
    diferenciais: [
        {
            nome: 'Orçamentos',
            icone: 'ph-chart-pie-slice',
            texto: 'Defina quanto pode gastar no mês e em cada categoria. O Pharus avisa quando você se aproxima do limite.',
            emBreve: false,
        },
        {
            nome: 'Caixinhas',
            icone: 'ph-piggy-bank',
            texto: 'Separe dinheiro para seus objetivos, como a viagem de fim de ano ou a reserva de emergência.',
            emBreve: true,
        },
        {
            nome: 'Anotações',
            icone: 'ph-note-pencil',
            texto: 'Registre planos e lembretes sobre o seu futuro financeiro, ao lado dos números.',
            emBreve: true,
        },
    ],
    passos: [
        {
            nome: 'Crie sua conta',
            texto: 'Com o Google ou com e-mail e senha, em menos de um minuto.',
        },
        {
            nome: 'Registre suas movimentações',
            texto: 'Cadastre suas contas e anote o que entra e o que sai.',
        },
        {
            nome: 'Monte o orçamento do mês',
            texto: 'Escolha seus limites e acompanhe a situação de cada categoria.',
        },
    ],
    chamadaFinal: 'Comece o próximo mês com um plano',
};

export function BotoesAcesso({
    logado,
    invertido = false,
    className,
}: {
    logado: boolean;
    invertido?: boolean;
    className?: string;
}) {
    const principal = invertido
        ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
        : 'bg-primary text-primary-foreground hover:bg-primary/90';
    const base =
        'inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';

    if (logado) {
        return (
            <div className={cn('flex flex-wrap gap-3', className)}>
                <Link href="/dashboard" className={cn(base, principal)}>
                    Ir para o meu Pharus
                    <i className="ph ph-arrow-right" aria-hidden />
                </Link>
            </div>
        );
    }
    return (
        <div className={cn('flex flex-wrap gap-3', className)}>
            <Link
                href="/signin"
                className={cn(base, principal)}
            >
                Criar minha conta
            </Link>
            <Link
                href="/login"
                className={cn(
                    base,
                    invertido
                        ? 'border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10'
                        : 'border border-border bg-card text-foreground hover:bg-accent',
                )}
            >
                Entrar
            </Link>
        </div>
    );
}

export function Cabecalho({
    logado,
    className,
}: {
    logado: boolean;
    className?: string;
}) {
    return (
        <header
            className={cn(
                'mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5',
                className,
            )}
        >
            <Logo comNome />
            {logado ? (
                <Link
                    href="/dashboard"
                    className="text-sm font-medium text-primary hover:underline"
                >
                    Ir para o meu Pharus
                </Link>
            ) : (
                <Link
                    href="/login"
                    className="text-sm font-medium text-primary hover:underline"
                >
                    Entrar
                </Link>
            )}
        </header>
    );
}

export function SeloEmBreve() {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-2 py-0.5 text-xs font-medium text-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-secondary" />
            Em breve
        </span>
    );
}
