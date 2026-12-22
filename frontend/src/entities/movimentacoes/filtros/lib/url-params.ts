/** Params da URL agora, e não os do último render: cliques seguidos não se perdem. */
export function getUrlParams(): URLSearchParams {
    return new URLSearchParams(window.location.search);
}

/**
 * Troca os params da URL sem navegar, já que a página não muda no servidor.
 * Filtros e período usam esta mesma função: um `router.replace` ainda pendente
 * seria descartado pela troca do outro.
 */
export function replaceUrlParams(params: URLSearchParams) {
    window.history.replaceState(null, '', `?${params.toString()}`);
}
