'use client';
import { Button, type ButtonProps } from '@/shared/ui/button';
import { signOut } from 'next-auth/react';
import { useState } from 'react';

type BotaoSairProps = Omit<ButtonProps, 'onClick'> & {
    texto?: string;
};

/**
 * Encerra a sessão do next-auth e volta para o login. Útil quando o token da
 * API deixou de valer (por exemplo, depois do reset diário do banco de
 * homologação), já que a sessão do navegador continua existindo.
 */
export function BotaoSair({
    texto = 'Sair da conta',
    variant = 'outline',
    ...props
}: BotaoSairProps) {
    const [saindo, setSaindo] = useState(false);

    return (
        <Button
            variant={variant}
            disabled={saindo}
            onClick={() => {
                setSaindo(true);
                signOut({ callbackUrl: '/login' });
            }}
            {...props}
        >
            <i className="ph ph-sign-out mr-2 text-lg" aria-hidden />
            {saindo ? 'Saindo...' : texto}
        </Button>
    );
}
