// Service worker do Pharus. Só guarda a página "sem conexão": os dados
// financeiros nunca ficam em cache e toda navegação vai primeiro à rede.
const CACHE = 'pharus-offline-v1';
const PAGINA_OFFLINE = '/offline.html';

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE)
            .then((cache) =>
                cache.add(new Request(PAGINA_OFFLINE, { cache: 'reload' })),
            )
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((nomes) =>
                Promise.all(
                    nomes
                        .filter((n) => n !== CACHE)
                        .map((n) => caches.delete(n)),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

self.addEventListener('fetch', (event) => {
    // Só navegações (abrir uma página). Imagens, scripts e chamadas à API
    // seguem direto para a rede, sem passar por aqui.
    if (event.request.mode !== 'navigate') return;

    event.respondWith(
        fetch(event.request).catch(() =>
            caches.match(PAGINA_OFFLINE).then((r) => r ?? Response.error()),
        ),
    );
});
