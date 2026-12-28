import { authConfig } from '@/shared/lib/auth';
import { Button } from '@/shared/ui/button';
import { TelaErro } from '@/shared/ui/custom/tela-erro';
import { BotaoSair } from '@/shared/ui/custom/tela-erro/botao-sair';
import { getServerSession } from 'next-auth';
import Link from 'next/link';

export const metadata = {
    title: 'Pharus - Página não encontrada',
};

export default async function NotFound() {
    const session = await getServerSession(authConfig);

    return (
        <TelaErro
            codigo="404"
            icone="ph-compass"
            titulo="Página não encontrada"
            descricao="O endereço que você abriu não existe ou foi movido."
        >
            <Button asChild>
                <Link href={session ? '/dashboard' : '/'}>
                    <i className="ph ph-house mr-2 text-lg" aria-hidden />
                    Voltar ao início
                </Link>
            </Button>
            {session && <BotaoSair />}
        </TelaErro>
    );
}
