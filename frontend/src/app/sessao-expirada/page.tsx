import { Button } from '@/shared/ui/button';
import { TelaErro } from '@/shared/ui/custom/tela-erro';
import { BotaoSair } from '@/shared/ui/custom/tela-erro/botao-sair';
import Link from 'next/link';

export const metadata = {
    title: 'Pharus - Sessão expirada',
};

/**
 * Erro 401: a API não aceitou o token da sessão (expirou ou foi apagado, como
 * no reset diário do banco de homologação). A sessão do navegador continua
 * existindo, então o login mandaria de volta ao dashboard; sair resolve.
 */
export default function SessaoExpirada() {
    return (
        <TelaErro
            codigo="401"
            icone="ph-lock-key"
            titulo="Sua sessão expirou"
            descricao="Por segurança, você precisa entrar de novo na sua conta para continuar."
        >
            <BotaoSair variant="default" texto="Sair e entrar de novo" />
            <Button variant="outline" asChild>
                <Link href="/dashboard">
                    <i
                        className="ph ph-arrow-clockwise mr-2 text-lg"
                        aria-hidden
                    />
                    Tentar de novo
                </Link>
            </Button>
        </TelaErro>
    );
}
