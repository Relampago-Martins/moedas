// Monta os keyframes da luz do topo: ela percorre a linha, pausa em cada meta
// e, na última, entra no card. O CSS é gerado aqui porque os pontos saem da
// mesma curva que desenha a linha, e o percurso muda entre celular e desktop.

type Ponto = [x: number, y: number];
/** Bézier cúbica: início, dois controles e fim, em % do desenho. */
export type Trecho = [Ponto, Ponto, Ponto, Ponto];

/** Tempos em segundos. */
const ESPERA = 1.5; // a linha termina de aparecer
const VIAGEM = 1.15;
const PAUSA = 0.65;
const ABSORVER = 0.55;
const PASSOS = 12;

/** Largura do rastro e quanto ele passa à frente da luz, em % da linha. */
export const RASTRO = { largura: 26, folga: 4 };

const bezier = (t: number, [a, b, c, d]: Trecho, eixo: 0 | 1) =>
    (1 - t) ** 3 * a[eixo] +
    3 * (1 - t) ** 2 * t * b[eixo] +
    3 * (1 - t) * t ** 2 * c[eixo] +
    t ** 3 * d[eixo];

function alturaEm(x: number, curva: Trecho[]) {
    const trecho = curva.find((t) => x <= t[3][0]) ?? curva[curva.length - 1];
    let [de, ate] = [0, 1];
    for (let i = 0; i < 30; i++) {
        const meio = (de + ate) / 2;
        if (bezier(meio, trecho, 0) < x) de = meio;
        else ate = meio;
    }
    return bezier(de, trecho, 1);
}

const suavizar = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

/** Troca do card de "em andamento" para "conquistada". */
const virar = (s: number) => ({
    antes: `meta-antes 0.25s ease-in ${s.toFixed(2)}s both`,
    depois: `meta-depois 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${(s + 0.15).toFixed(2)}s both`,
    selo: `meta-selo 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${s.toFixed(2)}s both`,
});

/**
 * @param nome sufixo dos keyframes
 * @param metas `x` de cada parada, em ordem
 * @param centroDoCard do ponto da última meta até o centro do card dela
 */
export function montarPercurso(
    nome: string,
    curva: Trecho[],
    metas: number[],
    centroDoCard: { x: string; y: string },
) {
    const quadros: { t: number; x: number; rastro: number }[] = [];
    const chegadas: number[] = [];
    let [t, x] = [0, curva[0][0][0]];

    // A luz já está acesa na largada, antes de a viagem começar.
    quadros.push({ t, x, rastro: 0 });

    for (const meta of metas) {
        for (let i = 1; i <= PASSOS; i++) {
            const p = i / PASSOS;
            quadros.push({
                t: t + VIAGEM * p,
                x: x + (meta - x) * suavizar(p),
                // O rastro acende no meio da viagem e some na parada.
                rastro: Math.sin(Math.PI * p),
            });
        }
        t += VIAGEM;
        x = meta;
        chegadas.push(ESPERA + t);
        t += PAUSA;
        quadros.push({ t, x, rastro: 0 });
    }

    const entrada = t;
    const total = t + ABSORVER;
    const em = (s: number) => `${((s / total) * 100).toFixed(2)}%`;
    const pos = (q: { x: number }) =>
        `${q.x.toFixed(2)}cqw, ${alturaEm(q.x, curva).toFixed(2)}cqh`;
    const janela = (q: { x: number }) => q.x - RASTRO.largura + RASTRO.folga;
    const fim = quadros[quadros.length - 1];
    const yFim = alturaEm(fim.x, curva).toFixed(2);

    const css = `
@keyframes luz-${nome} {
${quadros.map((q) => `${em(q.t)} { transform: translate(${pos(q)}); }`).join('\n')}
100% { transform: translate(calc(${fim.x}cqw + ${centroDoCard.x}), calc(${yFim}cqh + ${centroDoCard.y})) scale(0.15); }
}
@keyframes rastro-${nome} {
${quadros.map((q) => `${em(q.t)} { transform: translateX(${janela(q).toFixed(2)}cqw); opacity: ${q.rastro.toFixed(2)}; }`).join('\n')}
100% { transform: translateX(${janela(fim).toFixed(2)}cqw); opacity: 0; }
}
@keyframes rastro-fixo-${nome} {
${quadros.map((q) => `${em(q.t)} { transform: translateX(${(-janela(q)).toFixed(2)}cqw); }`).join('\n')}
100% { transform: translateX(${(-janela(fim)).toFixed(2)}cqw); }
}`;

    return {
        css,
        animacao: (parte: 'luz' | 'rastro' | 'rastro-fixo') =>
            `${parte}-${nome} ${total.toFixed(2)}s linear ${ESPERA}s both`,
        /** Animações de cada parte da meta `x`, no tempo em que a luz chega. */
        meta: (x: number) => {
            const i = metas.indexOf(x);
            const chega = chegadas[i];
            const ponto = `meta-ponto 0.4s ease-out ${(chega - 0.15).toFixed(2)}s both`;
            if (i < metas.length - 1) {
                const inicio = `${(chega - 0.1).toFixed(2)}s both`;
                return {
                    ponto,
                    ...virar(chega + 0.1),
                    brilho: `meta-acender 2.4s ease-out ${inicio}`,
                    borda: `meta-acender 2.4s ease-out ${inicio}`,
                    salto: `meta-saltar 0.9s ease-in-out ${inicio}`,
                    carga: 'none',
                };
            }
            const absorve = ESPERA + entrada + ABSORVER * 0.6;
            const inicio = `${absorve.toFixed(2)}s both`;
            return {
                ponto,
                ...virar(absorve + 0.45),
                brilho: `meta-consumir 1.4s ease-out ${inicio}, meta-respirar 2.8s ease-in-out ${(absorve + 1.4).toFixed(2)}s infinite alternate`,
                borda: `meta-ponto 0.5s ease-out ${inicio}`,
                salto: `meta-engolir 0.9s ease-out ${inicio}`,
                carga: `meta-carga 1.4s ease-out ${inicio}`,
            };
        },
    };
}

const PARTES = [
    'ponto',
    'brilho',
    'borda',
    'salto',
    'carga',
    'antes',
    'depois',
    'selo',
];
const usar = (tela: string) =>
    PARTES.map((parte) => `--${parte}: var(--${parte}-${tela});`).join(' ');

/** Reações das metas; `.meta-da-luz` escolhe o percurso do celular ou do desktop. */
export const CSS_METAS = `
.meta-da-luz { ${usar('celular')} }
@media (width >= 40rem) { .meta-da-luz { ${usar('tela')} } }
@keyframes meta-antes { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(-60%); } }
@keyframes meta-depois { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }
@keyframes meta-selo { from { opacity: 0; transform: scale(0.4); } to { opacity: 1; transform: none; } }
@keyframes meta-ponto { from { opacity: 0; } to { opacity: 1; } }
@keyframes meta-acender { 0%, 100% { opacity: 0; } 12%, 40% { opacity: 1; } }
@keyframes meta-saltar { 0%, 100% { transform: none; } 35% { transform: translateY(-6px); } }
@keyframes meta-engolir { 0%, 100% { transform: none; } 18% { transform: scale(0.95); } 48% { transform: scale(1.08); } }
@keyframes meta-carga { 0% { transform: scaleX(0); opacity: 1; } 45% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1); opacity: 0; } }
@keyframes meta-consumir { 0% { opacity: 0; transform: scale(0.5); } 35% { opacity: 1; transform: scale(1.5); } 100% { opacity: 0.8; transform: scale(1.1); } }
@keyframes meta-respirar { from { opacity: 0.8; transform: scale(1.1); } to { opacity: 0.45; transform: scale(1); } }
`;
