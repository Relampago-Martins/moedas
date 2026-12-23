// Visual do topo da landing: uma única linha que sai deste mês e passa pelos
// planos de quem está começando. Ilustração, não uma tela do app.
import { cn } from '@/shared/lib/utils';

/** `x` e `y` em % do desenho; precisam cair em cima de `CURVA`. */
const PLANOS = [
    {
        nome: 'Reserva de emergência',
        // No celular, o nome inteiro não cabe à esquerda do ponto.
        nomeCurto: 'Reserva',
        quando: 'Em seis meses',
        icone: 'ph-lifebuoy',
        x: 38,
        y: 62,
        atraso: '[animation-delay:500ms]',
    },
    {
        nome: 'Viagem dos sonhos',
        quando: 'No próximo ano',
        icone: 'ph-airplane-tilt',
        x: 66,
        y: 40,
        atraso: '[animation-delay:800ms]',
    },
    {
        nome: 'Primeiro apartamento',
        quando: 'Em cinco anos',
        icone: 'ph-house-line',
        x: 90,
        y: 16,
        atraso: '[animation-delay:1100ms]',
    },
];

const INICIO = { x: 12, y: 82 };
const PASSADO = 'M0,88 C4,86.4 8,84.2 12,82';
const FUTURO =
    'C20.67,77.2 29.33,68.8 38,62 C47.33,54.7 56.67,48.4 66,40 C74,32.8 82,22.4 90,16 C93.33,13.3 96.67,11.7 100,10';

export function LinhaDoFuturo() {
    return (
        <div
            role="img"
            aria-label="Uma linha sai deste mês e passa por três planos: reserva de emergência em seis meses, viagem dos sonhos no próximo ano e primeiro apartamento em cinco anos."
            className="relative h-64 w-full select-none sm:h-80 lg:h-[22rem]"
        >
            <svg
                aria-hidden
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full motion-safe:animate-linha-revelar"
            >
                <defs>
                    <linearGradient id="linha-area" x1="0" y1="0" x2="0" y2="1">
                        <stop
                            offset="0%"
                            stopColor="var(--primary)"
                            stopOpacity="0.14"
                        />
                        <stop
                            offset="100%"
                            stopColor="var(--primary)"
                            stopOpacity="0"
                        />
                    </linearGradient>
                </defs>
                <path
                    d={`${PASSADO} ${FUTURO} L100,100 L0,100 Z`}
                    fill="url(#linha-area)"
                />
                <path
                    d={`${PASSADO} ${FUTURO}`}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>

            <div
                aria-hidden
                className="absolute"
                style={{ left: `${INICIO.x}%`, top: `${INICIO.y}%` }}
            >
                <span className="absolute size-5 -translate-1/2 rounded-full border-4 border-background bg-secondary" />
                <span className="absolute top-4 -translate-x-1/2 text-sm font-medium whitespace-nowrap">
                    Este mês
                </span>
            </div>

            {PLANOS.map((plano) => (
                <div
                    key={plano.nome}
                    aria-hidden
                    className={cn(
                        'absolute motion-safe:animate-plano-surgir',
                        plano.atraso,
                    )}
                    style={{ left: `${plano.x}%`, top: `${plano.y}%` }}
                >
                    <span className="absolute size-4 -translate-1/2 rounded-full border-[3px] border-primary bg-background" />
                    <span className="absolute right-0 bottom-4 flex flex-col items-end text-right whitespace-nowrap">
                        <span className="flex items-center gap-1.5 text-sm font-medium sm:text-base">
                            <i
                                className={`ph ${plano.icone} text-lg text-primary sm:text-xl`}
                            />
                            {plano.nomeCurto ? (
                                <>
                                    <span className="sm:hidden">
                                        {plano.nomeCurto}
                                    </span>
                                    <span className="hidden sm:inline">
                                        {plano.nome}
                                    </span>
                                </>
                            ) : (
                                plano.nome
                            )}
                        </span>
                        <span className="text-xs text-muted-foreground sm:text-sm">
                            {plano.quando}
                        </span>
                    </span>
                </div>
            ))}
        </div>
    );
}
