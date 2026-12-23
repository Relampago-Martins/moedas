'use client';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const DURACAO_MS = 700;

/** Faz o número "contar" até o novo valor, em vez de pular. */
export function useNumeroAnimado(alvo: number) {
    const reduzirMovimento = useReducedMotion();
    const [valor, setValor] = useState(alvo);
    const atual = useRef(alvo);

    useEffect(() => {
        if (reduzirMovimento) {
            atual.current = alvo;
            return;
        }
        const inicio = atual.current;
        const comeco = performance.now();
        let quadro = 0;
        const passo = (agora: number) => {
            const t = Math.min((agora - comeco) / DURACAO_MS, 1);
            const suave = 1 - Math.pow(1 - t, 3);
            const proximo =
                Math.round((inicio + (alvo - inicio) * suave) * 100) / 100;
            atual.current = proximo;
            setValor(proximo);
            if (t < 1) quadro = requestAnimationFrame(passo);
        };
        quadro = requestAnimationFrame(passo);
        return () => cancelAnimationFrame(quadro);
    }, [alvo, reduzirMovimento]);

    return reduzirMovimento ? alvo : valor;
}
