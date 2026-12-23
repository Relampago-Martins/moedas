import { DESCRICAO_LANDING, LandingPage } from '@/features/landing';
import type { Metadata } from 'next';

const TITULO = 'Pharus: orçamento e planejamento financeiro pessoal';

export const metadata: Metadata = {
    title: TITULO,
    description: DESCRICAO_LANDING,
    openGraph: {
        title: TITULO,
        description: DESCRICAO_LANDING,
        siteName: 'Pharus',
        locale: 'pt_BR',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: TITULO,
        description: DESCRICAO_LANDING,
    },
};

/** Landing page pública. Quem já tem sessão vê o botão "Ir para o meu Pharus". */
export default function Home() {
    return <LandingPage />;
}
