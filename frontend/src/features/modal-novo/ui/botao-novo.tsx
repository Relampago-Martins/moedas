'use client';
import { useSidebarStore } from '@/features/side-bar/lib/sidebar-store';
import { Logo } from '@/shared/ui/custom/logo';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useModalNovoStore } from '../lib/modal-novo-store';
import { OPCOES_NOVO } from '../lib/opcoes-novo';
import { ModalNovoOrigin } from './modal-novo-origin';

const ORIGEM_ID = 'botao-novo';
/** Raio da bolinha, em pixels, para o morph botão → modal (size-14 = 56px). */
const RAIO_BOTAO = 28;

/**
 * Bolinha com o logo do Pharus no canto inferior direito. Ao tocar, abre os
 * atalhos de criação em coluna, de baixo para cima, cada um com o nome ao lado.
 * O modal Novo sai da própria bolinha no desktop.
 *
 * Fica à direita para não cobrir o rodapé da sidebar (onde está o usuário) e
 * some enquanto a sidebar está aberta no celular.
 */
export function BotaoNovo() {
    const [aberto, setAberto] = useState(false);
    const abrir = useModalNovoStore((state) => state.abrir);
    const sidebarAberta = useSidebarStore((state) => state.isToggled);

    useEffect(() => {
        if (!aberto) return;
        const fecharNoEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setAberto(false);
        };
        window.addEventListener('keydown', fecharNoEsc);
        return () => window.removeEventListener('keydown', fecharNoEsc);
    }, [aberto]);

    // Com os atalhos abertos o fundo cobre o menu, então a sidebar só abre
    // com eles fechados.
    if (sidebarAberta) return null;

    return (
        <>
            <AnimatePresence>
                {aberto && (
                    <motion.div
                        key="fundo"
                        aria-hidden
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        onClick={() => setAberto(false)}
                        className="fixed inset-0 z-40 bg-background/60 backdrop-blur-[2px]"
                    />
                )}
            </AnimatePresence>

            <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
                <AnimatePresence>
                    {aberto && (
                        <motion.ul
                            id="atalhos-novo"
                            aria-label="Criar movimentação"
                            className="flex flex-col items-end gap-3 pr-1"
                        >
                            {OPCOES_NOVO.map(
                                ({ step, label, phosphor, className }, i) => {
                                    // O mais perto da bolinha entra primeiro.
                                    const ordem = OPCOES_NOVO.length - 1 - i;
                                    return (
                                        <motion.li
                                            key={step}
                                            initial={{ opacity: 0, y: 16 }}
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                                transition: {
                                                    delay: ordem * 0.04,
                                                },
                                            }}
                                            exit={{
                                                opacity: 0,
                                                y: 16,
                                                transition: {
                                                    duration: 0.12,
                                                },
                                            }}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setAberto(false);
                                                    abrir(ORIGEM_ID, {
                                                        name: step,
                                                        level: 1,
                                                    });
                                                }}
                                                className="group flex cursor-pointer items-center gap-3"
                                            >
                                                <span className="rounded-lg border bg-popover px-3 py-1.5 text-sm font-medium text-popover-foreground shadow-md">
                                                    {label}
                                                </span>
                                                <span className="flex size-12 items-center justify-center rounded-full border bg-popover shadow-md transition-transform group-hover:scale-105 group-active:scale-95">
                                                    <i
                                                        aria-hidden
                                                        className={`ph ${phosphor} text-2xl ${className}`}
                                                    />
                                                </span>
                                            </button>
                                        </motion.li>
                                    );
                                },
                            )}
                        </motion.ul>
                    )}
                </AnimatePresence>

                <button
                    type="button"
                    aria-label={
                        aberto ? 'Fechar atalhos' : 'Criar movimentação'
                    }
                    aria-expanded={aberto}
                    aria-controls="atalhos-novo"
                    onClick={() => setAberto((valor) => !valor)}
                    style={{ borderRadius: RAIO_BOTAO }}
                    className="relative flex size-14 cursor-pointer items-center justify-center border bg-popover shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                    <AnimatePresence initial={false} mode="wait">
                        {aberto ? (
                            <motion.span
                                key="fechar"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="flex"
                            >
                                <X className="size-6 text-foreground" />
                            </motion.span>
                        ) : (
                            <motion.span
                                key="logo"
                                initial={{ scale: 0.6, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.6, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="flex"
                            >
                                <Logo className="size-9" />
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <ModalNovoOrigin id={ORIGEM_ID} radius={RAIO_BOTAO} />
                </button>
            </div>
        </>
    );
}
