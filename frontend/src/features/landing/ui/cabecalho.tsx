import { Logo } from '@/shared/ui/custom/logo';
import Link from 'next/link';
import { BotaoPrincipal, LinkEntrar } from './botao-principal';

export function Cabecalho() {
    return (
        <header className="sticky top-0 z-30 border-b border-transparent bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
                <Link href="/" aria-label="Pharus, página inicial">
                    <Logo comNome />
                </Link>
                <nav className="flex items-center gap-1 sm:gap-2">
                    <LinkEntrar />
                    <BotaoPrincipal
                        compacto
                        className="hidden sm:inline-flex"
                    />
                </nav>
            </div>
        </header>
    );
}
