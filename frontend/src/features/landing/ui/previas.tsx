// Prévias de Caixinhas e Anotações, que ainda não existem no app.
import { numberToCurrency } from '@/shared/lib/utils';
import { Progress } from '@/shared/ui/progress';

const CAIXINHAS = [
    {
        nome: 'Viagem de fim de ano',
        icone: 'ph-airplane-tilt',
        guardado: 1240,
        meta: 3000,
    },
    {
        nome: 'Reserva de emergência',
        icone: 'ph-lifebuoy',
        guardado: 4500,
        meta: 9000,
    },
];

export function PreviaCaixinhas() {
    return (
        <div className="relative grid w-full max-w-md gap-3">
            {CAIXINHAS.map((c) => (
                <div
                    key={c.nome}
                    className="flex flex-col gap-3 rounded-xl border bg-card p-4"
                >
                    <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                            <i
                                className={`ph ${c.icone} text-lg`}
                                aria-hidden
                            />
                        </span>
                        <span className="flex-1 font-medium">{c.nome}</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                        <span className="text-lg font-semibold tabular-nums">
                            {numberToCurrency(c.guardado)}
                        </span>
                        <span className="text-sm text-muted-foreground tabular-nums">
                            de {numberToCurrency(c.meta)}
                        </span>
                    </div>
                    <Progress
                        value={(c.guardado / c.meta) * 100}
                        className="h-2 bg-muted"
                        indicatorClassName="rounded-full bg-secondary"
                    />
                </div>
            ))}
        </div>
    );
}

export function PreviaAnotacao() {
    return (
        <div className="relative w-full max-w-md rotate-[-1.5deg] rounded-xl border bg-card p-5 shadow-[0_16px_40px_-24px_rgba(0,22,117,0.4)]">
            <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                <i className="ph ph-note-pencil" aria-hidden /> Planos para
                março
            </div>
            <ul className="flex flex-col gap-2 text-sm">
                <li className="flex gap-2">
                    <i
                        className="ph ph-check-circle text-success-foreground"
                        aria-hidden
                    />
                    Pagar o IPVA à vista e guardar o desconto
                </li>
                <li className="flex gap-2">
                    <i
                        className="ph ph-circle text-muted-foreground"
                        aria-hidden
                    />
                    Reduzir Lazer para {numberToCurrency(200)}
                </li>
                <li className="flex gap-2">
                    <i
                        className="ph ph-circle text-muted-foreground"
                        aria-hidden
                    />
                    Começar a caixinha do intercâmbio
                </li>
            </ul>
        </div>
    );
}
