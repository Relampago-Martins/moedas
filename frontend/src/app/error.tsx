'use client';
import { Button } from '@/shared/ui/button';
import { TelaErro } from '@/shared/ui/custom/tela-erro';
import { BotaoSair } from '@/shared/ui/custom/tela-erro/botao-sair';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { startTransition, useEffect } from 'react';

/** Erro 500: algo falhou ao montar a página, no servidor ou no cliente. */
export default function Erro({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const router = useRouter();
    const queryClient = useQueryClient();

    const tentarDeNovo = () => {
        // Busca de novo o que veio do servidor e o que veio do React Query.
        startTransition(() => {
            queryClient.resetQueries();
            router.refresh();
            reset();
        });
    };

    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <TelaErro
            codigo="500"
            icone="ph-warning-circle"
            titulo="Algo deu errado"
            descricao="Não conseguimos carregar esta página. Tente de novo em instantes. Se continuar, saia e entre de novo na conta."
            detalhe={error.digest && `Código do erro: ${error.digest}`}
        >
            <Button onClick={tentarDeNovo}>
                <i className="ph ph-arrow-clockwise mr-2 text-lg" aria-hidden />
                Tentar de novo
            </Button>
            <BotaoSair />
        </TelaErro>
    );
}
