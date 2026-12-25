/** Falha ao buscar o mês: um card vazio ou zerado pareceria um mês sem movimentações. */
export function ErroCard() {
    return (
        <div className="flex h-full flex-col items-center justify-center gap-1 text-muted-foreground">
            <i className="ph ph-x-circle text-2xl" />
            <span className="text-sm">Não deu para carregar este mês</span>
        </div>
    );
}
