// PROTÓTIPO: três variantes da landing page, trocadas por `?variant=A|B|C`.
// `?logado=1` simula o visitante com sessão. Rota descartável: não vai para a main.
import { authConfig } from '@/shared/lib/auth';
import { fantasma } from '@/shared/lib/fonts';
import { PrototypeSwitcher } from '@/shared/ui/custom/prototype-switcher';
import { getServerSession } from 'next-auth';
import { Suspense } from 'react';
import { nomeA, VarianteA } from './variante-a';
import { nomeB, VarianteB } from './variante-b';
import { nomeC, VarianteC } from './variante-c';

export const metadata = { title: 'Pharus - Protótipo da landing' };

export default async function Page({
    searchParams,
}: {
    searchParams: Promise<{ variant?: string; logado?: string }>;
}) {
    const { variant = 'A', logado } = await searchParams;
    const session = await getServerSession(authConfig);
    const comSessao = logado === '1' || (logado !== '0' && !!session?.user);

    return (
        <div className={fantasma.variable}>
            {variant === 'A' && <VarianteA logado={comSessao} />}
            {variant === 'B' && <VarianteB logado={comSessao} />}
            {variant === 'C' && <VarianteC logado={comSessao} />}
            <Suspense>
                <PrototypeSwitcher
                    variants={[
                        { key: 'A', name: nomeA },
                        { key: 'B', name: nomeB },
                        { key: 'C', name: nomeC },
                    ]}
                />
            </Suspense>
        </div>
    );
}
