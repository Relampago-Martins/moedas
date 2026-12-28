'use client';
import { poppins } from '@/shared/lib/fonts';
import { Button } from '@/shared/ui/button';
import { TelaErro } from '@/shared/ui/custom/tela-erro';
import { BotaoSair } from '@/shared/ui/custom/tela-erro/botao-sair';
import '@phosphor-icons/web/regular';
import './globals.css';

/**
 * Erro 500 no próprio layout raiz. Substitui o layout inteiro, por isso
 * precisa ter `<html>` e `<body>` e importar os estilos de novo.
 */
export default function ErroGlobal({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html lang="pt-BR">
            <body className={poppins.className}>
                <TelaErro
                    codigo="500"
                    icone="ph-warning-circle"
                    titulo="Algo deu errado"
                    descricao="O Pharus não conseguiu abrir. Tente de novo em instantes. Se continuar, saia e entre de novo na conta."
                    detalhe={error.digest && `Código do erro: ${error.digest}`}
                >
                    <Button onClick={() => reset()}>
                        <i
                            className="ph ph-arrow-clockwise mr-2 text-lg"
                            aria-hidden
                        />
                        Tentar de novo
                    </Button>
                    <BotaoSair />
                </TelaErro>
            </body>
        </html>
    );
}
