'use client';
// Botão "Instalar o app". No Chrome, Edge e Android abre a janela nativa; no
// iPhone e no iPad mostra o passo a passo do Safari. Some quando o app já
// está instalado ou quando o navegador não permite instalar.
import { pedirInstalacao, useInstalacao } from '@/shared/lib/pwa';
import { cn } from '@/shared/lib/utils';
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
} from '@/shared/ui/drawer';
import { useState } from 'react';

const PASSOS_IOS = [
    {
        icone: 'ph-export',
        texto: (
            <>
                Toque em <strong>Compartilhar</strong> na barra do Safari. Se
                não encontrar, toque antes em <strong>⋯</strong>.
            </>
        ),
    },
    {
        icone: 'ph-plus-square',
        texto: (
            <>
                Escolha <strong>Adicionar à Tela de Início</strong>. Talvez seja
                preciso rolar a lista para baixo.
            </>
        ),
    },
    {
        icone: 'ph-check-circle',
        texto: (
            <>
                Toque em <strong>Adicionar</strong>. O Pharus aparece na tela de
                início, como os outros apps.
            </>
        ),
    },
];

function PassoAPassoIos({
    aberto,
    aoMudar,
}: {
    aberto: boolean;
    aoMudar: (v: boolean) => void;
}) {
    return (
        <Drawer open={aberto} onOpenChange={aoMudar}>
            <DrawerContent className="bg-popover">
                <DrawerHeader className="px-0 text-left">
                    <DrawerTitle>Instalar o Pharus no iPhone</DrawerTitle>
                    <DrawerDescription>
                        Leva poucos segundos e o app abre em tela cheia, sem a
                        barra do navegador.
                    </DrawerDescription>
                </DrawerHeader>
                <ol className="flex flex-col gap-4 pb-8">
                    {PASSOS_IOS.map((p, i) => (
                        <li key={p.icone} className="flex items-start gap-3">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xl text-primary">
                                <i className={`ph ${p.icone}`} aria-hidden />
                            </span>
                            <p className="pt-2 text-sm text-pretty">
                                <span className="sr-only">Passo {i + 1}: </span>
                                {p.texto}
                            </p>
                        </li>
                    ))}
                </ol>
            </DrawerContent>
        </Drawer>
    );
}

export function BotaoInstalarApp({
    className,
    rotulo = 'Instalar o app',
}: {
    className?: string;
    rotulo?: string;
}) {
    const { podePedir, ios, instalado } = useInstalacao();
    const [passosAbertos, setPassosAbertos] = useState(false);

    if (instalado || (!podePedir && !ios)) return null;

    return (
        <>
            <button
                type="button"
                onClick={() =>
                    ios ? setPassosAbertos(true) : pedirInstalacao()
                }
                className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                    className,
                )}
            >
                <i className="ph ph-device-mobile" aria-hidden />
                {rotulo}
            </button>
            {ios && (
                <PassoAPassoIos
                    aberto={passosAbertos}
                    aoMudar={setPassosAbertos}
                />
            )}
        </>
    );
}
