/**
 * Palavras que não identificam o banco: tipo de instituição, sigla jurídica
 * e preposições. "Banco Safra S.A." vira "Safra", "CECM Cooperforte" vira
 * "Cooperforte".
 */
const PALAVRAS_GENERICAS = new Set([
    'banco',
    'bco',
    'bm',
    'multiplo',
    'novo',
    'do',
    'da',
    'de',
    'dos',
    'das',
    'e',
    'sa',
    's',
    'a',
    'ltda',
    'me',
    'epp',
    'cfi',
    'scd',
    'scm',
    'dtvm',
    'ctvm',
    'cvm',
    'cvc',
    'cvmc',
    'cc',
    'ccr',
    'cecm',
    'coop',
    'cooperativa',
    'intl',
    'internacional',
    'international',
    'nv',
]);

function normalizar(palavra: string) {
    return palavra
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]/g, '')
        .toLowerCase();
}

/**
 * Duas letras para o avatar de um banco sem logo: a inicial das duas
 * primeiras palavras que importam, ou as duas primeiras letras quando sobra
 * uma só ("Nubank" → "NU", "Caixa Economica Federal" → "CE").
 */
export function iniciaisBanco(nome: string): string {
    const palavras = nome
        .split(/[\s\-/]+/)
        .map(normalizar)
        .filter(Boolean);
    const relevantes = palavras.filter((p) => !PALAVRAS_GENERICAS.has(p));
    const base = relevantes.length > 0 ? relevantes : palavras;

    const iniciais =
        base.length >= 2
            ? base[0][0] + base[1][0]
            : (base[0] ?? '').slice(0, 2);
    return iniciais.toUpperCase();
}
