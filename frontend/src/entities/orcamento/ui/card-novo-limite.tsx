type CardNovoLimiteProps = {
    /** Sem nenhum limite ainda: o card explica o que faz. */
    primeiro: boolean;
};

/** Card tracejado "+" no fim da grade, para criar um Limite por categoria. */
export function CardNovoLimite({ primeiro }: CardNovoLimiteProps) {
    return (
        <div className="flex h-full min-h-36 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-4 text-center text-muted-foreground transition-colors group-hover:border-primary/50 group-hover:text-primary">
            <span className="flex size-10 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary/10">
                <i aria-hidden className="ph ph-plus text-xl" />
            </span>
            <span className="text-sm font-medium">
                {primeiro ? 'Criar limite por categoria' : 'Novo limite'}
            </span>
            {primeiro && (
                <span className="max-w-60 text-xs">
                    Defina quanto você pode gastar em mercado, lazer ou outra
                    categoria neste mês.
                </span>
            )}
        </div>
    );
}
