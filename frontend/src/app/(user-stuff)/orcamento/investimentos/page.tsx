export default function Page() {
    return (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <i aria-hidden className="ph ph-chart-line-up text-2xl" />
            </span>
            <p className="font-medium">Investimentos chegam em breve</p>
            <p className="max-w-80 text-sm text-muted-foreground">
                Aqui você vai planejar quanto investir a cada mês, junto com o
                seu orçamento de gastos.
            </p>
        </div>
    );
}
