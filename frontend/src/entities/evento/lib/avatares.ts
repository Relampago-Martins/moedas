/** Quantos avatares de Integrante existem em `public/avatares`. */
export const QUANTIDADE_AVATARES = 6;

export const AVATARES = Array.from(
    { length: QUANTIDADE_AVATARES },
    (_, i) => i + 1,
);

export function urlAvatar(avatar: number) {
    return `/avatares/integrante-${avatar}.svg`;
}

/** Sugere o próximo avatar, girando pelos seis, para integrantes novos não nascerem iguais. */
export function proximoAvatar(quantidadeIntegrantes: number) {
    return (quantidadeIntegrantes % QUANTIDADE_AVATARES) + 1;
}
