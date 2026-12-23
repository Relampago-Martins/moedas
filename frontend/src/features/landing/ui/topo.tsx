import { BotaoPrincipal } from './botao-principal';
import { VitrineTopo } from './vitrine-topo';

export const SUBTITULO =
    'Registre o que entra e o que sai, defina limites para cada categoria e planeje os próximos meses. Feito para quem está começando a cuidar do próprio dinheiro.';

export function Topo() {
    return (
        <section className="relative overflow-hidden">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -top-16 h-[28rem] bg-[radial-gradient(ellipse_at_top,var(--color-primary)_0%,transparent_65%)] opacity-[0.07]"
            />
            <div className="relative mx-auto grid max-w-6xl gap-6 px-4 pt-4 pb-16 sm:px-6 sm:pt-10 lg:grid-cols-[0.85fr_1.3fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:pt-20 lg:pb-28">
                <div className="flex flex-col gap-5 lg:self-end">
                    <h1 className="font-display text-[2.4rem] leading-[1.05] tracking-[-0.01em] text-balance text-primary sm:text-5xl lg:text-[4rem]">
                        Saiba quanto ainda pode gastar este mês
                    </h1>
                    <p className="hidden max-w-[46ch] text-lg text-pretty text-muted-foreground sm:block">
                        {SUBTITULO}
                    </p>
                </div>

                <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
                    <VitrineTopo />
                </div>

                <div className="flex flex-col gap-3 sm:items-start lg:self-start">
                    <BotaoPrincipal className="w-full sm:w-auto" />
                    <p className="text-center text-sm text-muted-foreground sm:text-left">
                        Gratuito. Entre com Google ou e-mail.
                    </p>
                    <p className="mt-3 text-pretty text-muted-foreground sm:hidden">
                        {SUBTITULO}
                    </p>
                </div>
            </div>
        </section>
    );
}
