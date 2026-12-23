// Visual do topo da landing: uma única linha que sai de hoje e passa pelas
// metas de quem está começando, com um aviso em cada uma. O aviso imita um
// componente do app que ainda não existe.
import { cn } from '@/shared/lib/utils';
import {
    CSS_METAS,
    montarPercurso,
    RASTRO,
    type Trecho,
} from '../lib/percurso-da-luz';

type Meta = {
    nome: string;
    icone: string;
    submeta?: boolean;
    /** Giro dos dois cards de trás; muda em cada pilha para parecerem jogados. */
    fundo: [string, string];
};

/** `x` e `y` em % do desenho; precisam cair em cima da curva. */
const METAS: (Meta & {
    x: number;
    y: number;
    atraso: string;
    /**
     * No celular cabem só duas metas: a primeira com o aviso abaixo do ponto
     * e a segunda mais adiante na curva, para dar respiro.
     */
    celular: { x: number; y: number; abaixo?: boolean } | null;
})[] = [
    {
        nome: 'Reserva de emergência',
        icone: 'ph-lifebuoy',
        fundo: [
            'rotate-[5deg] translate-x-1 translate-y-0.5',
            '-rotate-[3.5deg] -translate-x-1 translate-y-1',
        ],
        x: 38,
        y: 62,
        atraso: '[animation-delay:500ms]!',
        celular: { x: 38, y: 62, abaixo: true },
    },
    {
        // Um passo da meta seguinte: mostra que uma meta tem etapas.
        nome: 'Entrada do apartamento',
        icone: 'ph-key',
        fundo: [
            '-rotate-[5.5deg] translate-x-0.5 translate-y-0.5',
            'rotate-[2.5deg] translate-x-1.5 translate-y-1',
        ],
        submeta: true,
        x: 66,
        y: 40,
        atraso: '[animation-delay:800ms]!',
        celular: { x: 78, y: 27.7 },
    },
    {
        nome: 'Primeiro apartamento',
        icone: 'ph-house-line',
        fundo: [
            'rotate-[3deg] -translate-x-1.5 translate-y-1',
            '-rotate-[5deg] translate-x-1 translate-y-0.5',
        ],
        x: 90,
        y: 16,
        atraso: '[animation-delay:1100ms]!',
        celular: null,
    },
];

const INICIO = { x: 12, y: 82 };
const PASSADO = 'M0,88 C4,86.4 8,84.2 12,82';
const CURVA: Trecho[] = [
    [
        [12, 82],
        [20.67, 77.2],
        [29.33, 68.8],
        [38, 62],
    ],
    [
        [38, 62],
        [47.33, 54.7],
        [56.67, 48.4],
        [66, 40],
    ],
    [
        [66, 40],
        [74, 32.8],
        [82, 22.4],
        [90, 16],
    ],
    [
        [90, 16],
        [93.33, 13.3],
        [96.67, 11.7],
        [100, 10],
    ],
];
const FUTURO = CURVA.map(([, a, b, c]) => `C${a} ${b} ${c}`).join(' ');

const PERCURSO = {
    tela: montarPercurso(
        'tela',
        CURVA,
        METAS.map((meta) => meta.x),
        { x: '-8.25rem', y: '-3.5rem' },
    ),
    celular: montarPercurso(
        'celular',
        CURVA,
        METAS.flatMap((meta) => (meta.celular ? [meta.celular.x] : [])),
        { x: '-7rem', y: '-2.625rem' },
    ),
};

/** Animações da meta em variáveis, para trocar entre celular e desktop no CSS. */
function animacoesDaMeta({ x, celular }: (typeof METAS)[number]) {
    const variaveis: Record<string, string> = {};
    for (const [parte, valor] of Object.entries(PERCURSO.tela.meta(x)))
        variaveis[`--${parte}-tela`] = valor;
    if (celular)
        for (const [parte, valor] of Object.entries(
            PERCURSO.celular.meta(celular.x),
        ))
            variaveis[`--${parte}-celular`] = valor;
    return variaveis;
}

/** Ponto de luz que percorre a linha, com um rastro que ilumina a área abaixo. */
function Cometa() {
    return (
        <div
            aria-hidden
            className="[container-type:size] pointer-events-none absolute inset-0 motion-reduce:hidden"
            style={
                {
                    '--rastro': `${RASTRO.largura}cqw`,
                    '--luz-tela': PERCURSO.tela.animacao('luz'),
                    '--luz-celular': PERCURSO.celular.animacao('luz'),
                    '--rastro-tela': PERCURSO.tela.animacao('rastro'),
                    '--rastro-celular': PERCURSO.celular.animacao('rastro'),
                    '--fixo-tela': PERCURSO.tela.animacao('rastro-fixo'),
                    '--fixo-celular': PERCURSO.celular.animacao('rastro-fixo'),
                } as React.CSSProperties
            }
        >
            <div className="absolute inset-y-0 left-0 w-(--rastro) [animation:var(--rastro-celular)] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_82%,transparent)] sm:[animation:var(--rastro-tela)]">
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="absolute inset-y-0 left-0 h-full w-[100cqw] [animation:var(--fixo-celular)] sm:[animation:var(--fixo-tela)]"
                >
                    <defs>
                        <linearGradient
                            id="rastro-area"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                stopColor="var(--secondary)"
                                stopOpacity="0.45"
                            />
                            <stop
                                offset="85%"
                                stopColor="var(--secondary)"
                                stopOpacity="0"
                            />
                        </linearGradient>
                    </defs>
                    <path
                        d={`${PASSADO} ${FUTURO} L100,100 L0,100 Z`}
                        fill="url(#rastro-area)"
                    />
                    <path
                        d={`${PASSADO} ${FUTURO}`}
                        fill="none"
                        stroke="var(--secondary)"
                        strokeWidth="4"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </div>
            <div className="absolute top-0 left-0 size-0 [animation:var(--luz-celular)] sm:[animation:var(--luz-tela)]">
                <span className="absolute size-32 -translate-1/2 rounded-full bg-[radial-gradient(closest-side,var(--secondary),transparent)] opacity-35 sm:size-48 sm:opacity-50" />
                <span className="absolute size-3 -translate-1/2 rounded-full bg-white shadow-[0_0_0_3px_var(--secondary),0_0_18px_4px_var(--secondary)]" />
            </div>
        </div>
    );
}

/** Aviso no topo de uma pilha de cards: por trás de cada meta há outras etapas. */
function AvisoMeta({ nome, icone, submeta, fundo }: Meta) {
    const tipo = submeta ? 'Submeta' : 'Meta';
    return (
        <div className="relative isolate motion-safe:[animation:var(--salto)]">
            <span className="absolute -inset-x-10 -inset-y-14 -z-20 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--secondary)_60%,transparent),transparent)] opacity-0 motion-safe:[animation:var(--brilho)] sm:bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--secondary)_80%,transparent),transparent)]" />
            {fundo.map((giro) => (
                <span
                    key={giro}
                    className={cn(
                        'absolute inset-0 -z-10 rounded-xl border bg-card shadow-sm',
                        giro,
                    )}
                />
            ))}
            <div className="relative flex items-center gap-2 overflow-hidden rounded-xl border bg-card py-1.5 pr-3 pl-2 whitespace-nowrap text-card-foreground shadow-sm sm:gap-3 sm:py-3 sm:pr-5 sm:pl-3">
                {/* A luz enche o último card, vinda do lado do ponto. */}
                <span className="absolute inset-0 origin-right bg-linear-to-l from-secondary/60 to-secondary/25 opacity-0 motion-safe:[animation:var(--carga)]" />
                <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground sm:size-10">
                    <i className={`ph ${icone} text-lg sm:text-xl`} />
                    <span className="absolute inset-0 flex items-center justify-center rounded-full bg-success text-success-foreground motion-safe:[animation:var(--selo)]">
                        <i className={`ph ${icone} text-lg sm:text-xl`} />
                    </span>
                </span>
                <span className="relative flex flex-col text-left">
                    {/* Os dois estados ocupam a mesma célula; a luz troca um pelo outro. */}
                    <span className="grid text-[0.6875rem] font-medium *:col-start-1 *:row-start-1 *:flex *:items-center *:gap-1 sm:text-xs">
                        <span className="text-muted-foreground opacity-0 motion-safe:[animation:var(--antes)]">
                            {tipo} em andamento
                        </span>
                        <span className="text-success-foreground motion-safe:[animation:var(--depois)]">
                            {tipo} conquistada
                            <i className="ph-bold ph-check" />
                        </span>
                    </span>
                    <span className="text-sm leading-tight font-medium sm:text-base sm:leading-normal">
                        {nome}
                    </span>
                </span>
            </div>
            <span className="absolute inset-0 rounded-xl border-2 border-secondary opacity-0 motion-safe:[animation:var(--borda)]" />
        </div>
    );
}

export function LinhaDoFuturo() {
    return (
        <div
            role="img"
            aria-label="Uma linha sai deste mês e sobe passando por avisos de metas conquistadas, como a reserva de emergência e a entrada do apartamento."
            className="absolute inset-0 select-none sm:relative sm:h-96 lg:h-[22rem]"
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

            <style>
                {PERCURSO.tela.css + PERCURSO.celular.css + CSS_METAS}
            </style>
            <Cometa />

            <div
                aria-hidden
                className="absolute"
                style={{ left: `${INICIO.x}%`, top: `${INICIO.y}%` }}
            >
                <span className="absolute flex size-7 -translate-1/2 items-center justify-center rounded-full border-2 border-background bg-secondary text-white sm:size-9">
                    <i className="ph-bold ph-flag text-xs sm:text-base" />
                </span>
                <span className="absolute top-4 -left-6 text-sm font-medium whitespace-nowrap max-[359px]:-left-8 max-[359px]:text-xs sm:top-6 sm:left-0 sm:-translate-x-1/2">
                    Este mês
                </span>
            </div>

            {METAS.map((meta) => (
                <div
                    key={meta.nome}
                    aria-hidden
                    className={cn(
                        'meta-da-luz absolute inset-0 [--x:var(--x-celular)] [--y:var(--y-celular)] motion-safe:animate-plano-surgir sm:[--x:var(--x-tela)] sm:[--y:var(--y-tela)]',
                        !meta.celular && 'hidden sm:block',
                        meta.atraso,
                    )}
                    style={
                        {
                            '--x-tela': `${meta.x}%`,
                            '--y-tela': `${meta.y}%`,
                            ...animacoesDaMeta(meta),
                            '--x-celular': `${meta.celular?.x ?? meta.x}%`,
                            '--y-celular': `${meta.celular?.y ?? meta.y}%`,
                        } as React.CSSProperties
                    }
                >
                    <span className="absolute top-(--y) left-(--x) size-4 -translate-1/2 rounded-full border-[3px] border-primary bg-background">
                        {/* Fica aceso depois que a luz passa. */}
                        <span className="absolute -inset-[3px] rounded-full border-[3px] border-secondary bg-white opacity-0 motion-safe:[animation:var(--ponto)]" />
                    </span>
                    {/* O `min` impede o aviso de sair pela esquerda em telas estreitas. */}
                    <div
                        className={cn(
                            'absolute',
                            meta.celular?.abaixo
                                ? 'top-[calc(var(--y)+1.125rem)] right-4 max-[359px]:right-2 sm:top-auto sm:right-[min(100%-var(--x),100%-18rem)] sm:bottom-[calc(100%-var(--y)+1.5rem)]'
                                : 'right-[min(100%-var(--x),100%-16.25rem)] bottom-[calc(100%-var(--y)+1.125rem)] sm:bottom-[calc(100%-var(--y)+1.5rem)]',
                        )}
                    >
                        <AvisoMeta
                            nome={meta.nome}
                            icone={meta.icone}
                            submeta={meta.submeta}
                            fundo={meta.fundo}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
