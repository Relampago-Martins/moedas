'use client';
import { cn, numberToCurrency } from '@/shared/lib/utils';
import { useRef, useState } from 'react';
import { type Projecao, type Ritmo } from '../lib/ritmo';

type CarrosselRitmoProps = {
    ritmo: Ritmo;
    projecao: Projecao;
};

/**
 * Card de estatísticas do mês atual, de arrastar para o lado: quanto dá pra
 * gastar por dia e onde o mês fecha se o ritmo de gasto continuar.
 */
export function CarrosselRitmo({ ritmo, projecao }: CarrosselRitmoProps) {
    const trilho = useRef<HTMLDivElement>(null);
    const [atual, setAtual] = useState(0);
    const slides = [
        <SlideDias key="dias" ritmo={ritmo} />,
        <SlideProjecao key="projecao" projecao={projecao} />,
    ];

    function irPara(indice: number) {
        const el = trilho.current;
        el?.scrollTo({ left: indice * el.clientWidth, behavior: 'smooth' });
    }

    return (
        <section
            aria-roledescription="carrossel"
            aria-label="Ritmo do mês"
            className="flex flex-col gap-2 rounded-lg border bg-card shadow-xs"
        >
            <div
                ref={trilho}
                onScroll={(e) => {
                    const el = e.currentTarget;
                    setAtual(Math.round(el.scrollLeft / el.clientWidth));
                }}
                className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
            >
                {slides.map((slide, i) => (
                    <div
                        key={i}
                        aria-roledescription="slide"
                        aria-label={`${i + 1} de ${slides.length}`}
                        className="w-full shrink-0 snap-start"
                    >
                        {slide}
                    </div>
                ))}
            </div>
            <div className="flex justify-center gap-1.5 pb-3">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        type="button"
                        aria-label={`Ver ${i + 1} de ${slides.length}`}
                        aria-current={i === atual}
                        onClick={() => irPara(i)}
                        className={cn(
                            'h-1.5 rounded-full transition-all',
                            i === atual
                                ? 'w-4 bg-primary'
                                : 'w-1.5 bg-muted-foreground/30',
                        )}
                    />
                ))}
            </div>
        </section>
    );
}

type SlideProps = {
    icone: string;
    corIcone?: string;
    titulo: string;
    children: React.ReactNode;
};

function Slide({ icone, corIcone, titulo, children }: SlideProps) {
    return (
        <div className="flex h-full items-center gap-4 px-5 pt-4 sm:px-6">
            <i aria-hidden className={cn('ph text-3xl', icone, corIcone)} />
            <div className="flex flex-col gap-0.5 border-l pl-4">
                <span className="font-semibold">{titulo}</span>
                <span className="text-sm text-muted-foreground">
                    {children}
                </span>
            </div>
        </div>
    );
}

function SlideDias({ ritmo }: { ritmo: Ritmo }) {
    const { diasRestantes, porDia } = ritmo;
    return (
        <Slide
            icone="ph-calendar-dots"
            titulo={
                diasRestantes === 1
                    ? 'Último dia do mês'
                    : `Faltam ${diasRestantes} dias`
            }
        >
            {porDia > 0 ? (
                <>
                    Dá pra gastar{' '}
                    <span className="font-medium text-foreground tabular-nums">
                        {numberToCurrency(porDia)}
                    </span>{' '}
                    por dia.
                </>
            ) : (
                'O limite do mês já foi todo usado.'
            )}
        </Slide>
    );
}

function SlideProjecao({ projecao }: { projecao: Projecao }) {
    const positivo = projecao.saldo >= 0;
    return (
        <Slide
            icone={positivo ? 'ph-trend-up' : 'ph-trend-down'}
            corIcone={
                positivo
                    ? 'text-success-foreground'
                    : 'text-destructive-foreground'
            }
            titulo={
                positivo
                    ? 'Nesse ritmo, você fecha no positivo'
                    : 'Nesse ritmo, você fecha no negativo'
            }
        >
            {positivo ? 'Devem sobrar ' : 'Deve passar '}
            <span className="font-medium text-foreground tabular-nums">
                {numberToCurrency(Math.abs(projecao.saldo))}
            </span>
            {positivo ? ' do limite.' : ' do limite.'}
        </Slide>
    );
}
