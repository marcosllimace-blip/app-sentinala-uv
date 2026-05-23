// sw.js - Gerenciador de segundo plano do aplicativo UV
const NOME_CACHE = "app-prevencao-uv-v1";
const ARQUIVOS_ESSENCIAIS = [
  "index.html",
  "manifest.json"
];

// Instalação do aplicativo na memória interna do smartphone
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(NOME_CACHE).then((cache) => {
      return cache.addAll(ARQUIVOS_ESSENCIAIS);
    })
  );
});

// Intercepta as requisições para garantir o funcionamento do app
self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    caches.match(evento.request).then((resposta) => {
      return resposta || fetch(evento.request);
    })
  );
});