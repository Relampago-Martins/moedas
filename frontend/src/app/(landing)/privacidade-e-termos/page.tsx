import { Cabecalho, PrivacidadeETermos, Rodape } from '@/features/landing';
import { fantasma } from '@/shared/lib/fonts';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacidade e termos | Pharus',
    description:
        'Quais dados o Pharus guarda, para que servem, com quem são compartilhados e as regras de uso do app.',
    alternates: { canonical: '/privacidade-e-termos' },
    // Rascunho: remover quando o texto for revisado e os trechos pendentes, preenchidos.
    robots: { index: false },
};

export default function Page() {
    return (
        <div
            className={`${fantasma.variable} min-h-screen bg-background text-foreground`}
        >
            <Cabecalho />
            <PrivacidadeETermos />
            <Rodape />
        </div>
    );
}
