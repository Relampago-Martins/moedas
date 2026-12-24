'use client';
// Estado da instalação do app (PWA), lido em qualquer componente.
// O evento `beforeinstallprompt` só existe no Chrome, Edge e Android; no
// iPhone e no iPad a instalação é manual, pelo menu Compartilhar do Safari.
import { useSyncExternalStore } from 'react';

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

export type EstadoInstalacao = {
    /** O navegador oferece a janela nativa de instalação. */
    podePedir: boolean;
    /** iPhone ou iPad, onde só dá para instalar com o passo a passo. */
    ios: boolean;
    /** Já está aberto como app instalado. */
    instalado: boolean;
};

type Navegador = {
    userAgent: string;
    platform: string;
    maxTouchPoints: number;
};

/** O iPadOS se apresenta como Mac; o toque denuncia que é um iPad. */
export function isIos({ userAgent, platform, maxTouchPoints }: Navegador) {
    if (/iPhone|iPad|iPod/i.test(userAgent)) return true;
    return platform === 'MacIntel' && maxTouchPoints > 1;
}

const SEM_INSTALACAO: EstadoInstalacao = {
    podePedir: false,
    ios: false,
    instalado: false,
};

let pedido: BeforeInstallPromptEvent | null = null;
let estado = SEM_INSTALACAO;
const ouvintes = new Set<() => void>();
let iniciado = false;

function atualizar(parcial: Partial<EstadoInstalacao>) {
    estado = { ...estado, ...parcial };
    ouvintes.forEach((o) => o());
}

function abertoComoApp() {
    const nav = navigator as Navigator & { standalone?: boolean };
    return (
        window.matchMedia('(display-mode: standalone)').matches ||
        nav.standalone === true
    );
}

/**
 * Começa a ouvir os eventos de instalação. Chamado uma vez, cedo, pelo
 * layout raiz, porque o navegador dispara o pedido uma vez só por página.
 */
export function iniciarInstalacao() {
    if (iniciado || typeof window === 'undefined') return;
    iniciado = true;
    estado = {
        podePedir: false,
        ios: isIos(navigator),
        instalado: abertoComoApp(),
    };
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        pedido = e as BeforeInstallPromptEvent;
        atualizar({ podePedir: true });
    });
    window.addEventListener('appinstalled', () => {
        pedido = null;
        atualizar({ podePedir: false, instalado: true });
    });
}

/** Abre a janela nativa. Devolve `true` se a pessoa aceitou instalar. */
export async function pedirInstalacao() {
    if (!pedido) return false;
    const atual = pedido;
    pedido = null;
    atualizar({ podePedir: false });
    await atual.prompt();
    const { outcome } = await atual.userChoice;
    return outcome === 'accepted';
}

function assinar(ouvinte: () => void) {
    iniciarInstalacao();
    ouvintes.add(ouvinte);
    return () => ouvintes.delete(ouvinte);
}

export function useInstalacao(): EstadoInstalacao {
    return useSyncExternalStore(
        assinar,
        () => estado,
        () => SEM_INSTALACAO,
    );
}
