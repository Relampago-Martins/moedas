'use client';
import { motion } from 'motion/react';

/** Sobe e aparece uma vez quando entra na tela. Com menos movimento, só aparece. */
export function Revelar({
    children,
    className,
    atraso = 0,
    comoItem = false,
}: {
    children: React.ReactNode;
    className?: string;
    atraso?: number;
    /** Renderiza um `<li>`, para listas. */
    comoItem?: boolean;
}) {
    const Elemento = comoItem ? motion.li : motion.div;
    return (
        <Elemento
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{
                duration: 0.6,
                delay: atraso,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </Elemento>
    );
}
