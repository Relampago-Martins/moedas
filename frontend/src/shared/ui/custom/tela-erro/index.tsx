import { Logo } from '@/shared/ui/custom/logo';
import { cn } from '@/shared/lib/utils';

type TelaErroProps = {
    /** Código grande no topo, como "404". */
    codigo: string;
    /** Ícone do Phosphor, sem o prefixo `ph`, como "ph-compass". */
    icone: string;
    titulo: string;
    descricao: string;
    /** Botões da tela (voltar, tentar de novo, sair). */
    children?: React.ReactNode;
    /** Texto pequeno abaixo dos botões, como o código do erro. */
    detalhe?: React.ReactNode;
    className?: string;
};

/**
 * Tela cheia para erros (404, 500, sessão expirada). Funciona no servidor e no
 * cliente, então serve tanto para `not-found.tsx` quanto para `error.tsx`.
 */
export function TelaErro({
    codigo,
    icone,
    titulo,
    descricao,
    children,
    detalhe,
    className,
}: TelaErroProps) {
    return (
        <main
            className={cn(
                'flex min-h-dvh flex-col items-center justify-center bg-background px-6 py-10',
                className,
            )}
        >
            <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
                <Logo comNome className="h-auto w-40" />

                <div className="flex flex-col items-center gap-3">
                    <span
                        aria-hidden
                        className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary"
                    >
                        <i className={cn('ph', icone, 'text-4xl')} />
                    </span>
                    <span className="text-sm font-semibold tracking-widest text-muted-foreground">
                        ERRO {codigo}
                    </span>
                    <h1 className="text-2xl font-semibold text-foreground">
                        {titulo}
                    </h1>
                    <p className="text-muted-foreground">{descricao}</p>
                </div>

                {children && (
                    <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                        {children}
                    </div>
                )}

                {detalhe && (
                    <span className="text-xs text-muted-foreground">
                        {detalhe}
                    </span>
                )}
            </div>
        </main>
    );
}
