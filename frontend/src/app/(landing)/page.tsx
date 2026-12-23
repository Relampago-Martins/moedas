import {
    CtaFixo,
    Rodape,
    SecaoComoFunciona,
    SecaoConviteFinal,
    SecaoDiaADia,
    SecaoDiferenciais,
    SecaoIdentificacao,
    SecaoSeguranca,
    Topo,
} from '@/features/landing';
import { BotaoInstalarApp } from '@/features/instalar-app';
import { fantasma } from '@/shared/lib/fonts';
import type { Metadata } from 'next';

const titulo = 'Pharus: orçamento e planejamento financeiro pessoal';
const descricao =
    'Defina limites por categoria, acompanhe cada gasto e planeje seu futuro financeiro. Gratuito e feito para quem está começando.';

export const metadata: Metadata = {
    title: titulo,
    description: descricao,
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        locale: 'pt_BR',
        siteName: 'Pharus',
        url: '/',
        title: titulo,
        description: descricao,
    },
    twitter: {
        card: 'summary_large_image',
        title: titulo,
        description: descricao,
    },
};

const dadosEstruturados = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Pharus',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    inLanguage: 'pt-BR',
    description: descricao,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
};

/** Landing page pública. Estática: o estado de login é lido no navegador. */
export default function Landing() {
    return (
        <div
            className={`${fantasma.variable} min-h-screen bg-background text-foreground`}
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(dadosEstruturados),
                }}
            />
            <main>
                <Topo />
                <SecaoDiaADia />
                <SecaoIdentificacao />
                <SecaoDiferenciais />
                <SecaoComoFunciona />
                <SecaoSeguranca />
                <SecaoConviteFinal
                    extra={<BotaoInstalarApp className="mt-2" />}
                />
            </main>
            <Rodape
                extra={
                    <BotaoInstalarApp className="-mx-0 h-auto gap-1.5 rounded-none p-0 font-normal text-muted-foreground hover:bg-transparent hover:text-foreground" />
                }
            />
            <CtaFixo alvoTopo="cta-topo" alvoFim="convite-final" />
        </div>
    );
}
