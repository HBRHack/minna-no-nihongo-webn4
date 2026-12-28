/* Service Worker — Minna no Nihongo II (Bab 26–50, Edisi 2) + Mode Mobile PWA
 * Dual-shell routing (/ & /mobile/), precache JS & shell saja tanpa duplikasi file data JSON.
 */
const CACHE_VERSION = "20261228-n4-v39";
const CACHE_NAME = `mnn-n4-${CACHE_VERSION}`;

/* Daftar berkas bank JS Bab 26–45 yang dibangun dari sumber bank soal N4. */
const BANK_JS_ASSETS = [
  `./data/bank/bab-26.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-27.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-28.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-29.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-30.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-31.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-32.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-33.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-34.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-35.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-36.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-37.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-38.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-39.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-40.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-41.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-42.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-43.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-44.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-45.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-46.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-47.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-48.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-49.js?v=${CACHE_VERSION}`,
  `./data/bank/bab-50.js?v=${CACHE_VERSION}`
];

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./mobile/",
  "./mobile/index.html",
  `./mobile/manifest.webmanifest?v=${CACHE_VERSION}`,
  `./mobile/mobile.css?v=${CACHE_VERSION}`,
  `./mobile/mobile.js?v=${CACHE_VERSION}`,
  "./mobile/ujian-akhir/",
  "./mobile/ujian-akhir/index.html",
  `./mobile/ujian-akhir/ujian-akhir.css?v=${CACHE_VERSION}`,
  `./mobile/ujian-akhir/ujian-akhir-sampler.js?v=${CACHE_VERSION}`,
  `./mobile/ujian-akhir/ujian-akhir.js?v=${CACHE_VERSION}`,
  "./jft/",
  "./jft/index.html",
  `./jft/jft.css?v=${CACHE_VERSION}`,
  `./jft/jft-sampler.js?v=${CACHE_VERSION}`,
  `./jft/jft-pdf.js?v=${CACHE_VERSION}`,
  `./jft/jft.js?v=${CACHE_VERSION}`,
  "./irodori/",
  "./irodori/index.html",
  `./irodori/manifest.webmanifest?v=${CACHE_VERSION}`,
  `./irodori/icon-irodori.svg?v=${CACHE_VERSION}`,
  `./irodori/irodori.css?v=${CACHE_VERSION}`,
  `./irodori/irodori-audio.js?v=${CACHE_VERSION}`,
  `./irodori/irodori-tools.js?v=${CACHE_VERSION}`,
  `./irodori/irodori.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-meta.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-pocket.js?v=${CACHE_VERSION}`,
  `./irodori/data/irodori-emoji.js?v=${CACHE_VERSION}`,
  `./irodori/data/s1-vocab.js?v=${CACHE_VERSION}`,
  `./irodori/data/s1-bab-01-06.js?v=${CACHE_VERSION}`,
  `./irodori/data/s1-cando-tests-01-06.js?v=${CACHE_VERSION}`,
  `./irodori/data/s1-bab-07-12.js?v=${CACHE_VERSION}`,
  `./irodori/data/s1-cando-tests-07-12.js?v=${CACHE_VERSION}`,
  `./irodori/data/s1-bab-13-18.js?v=${CACHE_VERSION}`,
  `./irodori/data/s1-cando-tests-13-18.js?v=${CACHE_VERSION}`,
  `./irodori/data/s2-vocab.js?v=${CACHE_VERSION}`,
  `./irodori/data/s2-bab-01-06.js?v=${CACHE_VERSION}`,
  `./irodori/data/s2-cando-tests-01-06.js?v=${CACHE_VERSION}`,
  `./irodori/data/s2-bab-07-12.js?v=${CACHE_VERSION}`,
  `./irodori/data/s2-cando-tests-07-12.js?v=${CACHE_VERSION}`,
  `./irodori/data/s2-bab-13-18.js?v=${CACHE_VERSION}`,
  `./irodori/data/s2-cando-tests-13-18.js?v=${CACHE_VERSION}`,
  `./manifest.webmanifest?v=${CACHE_VERSION}`,
  `./styles.css?v=${CACHE_VERSION}`,
  `./app.js?v=${CACHE_VERSION}`,
  `./views/overview.js?v=${CACHE_VERSION}`,
  `./views/chapter.js?v=${CACHE_VERSION}`,
  `./views/final-exam.js?v=${CACHE_VERSION}`,
  `./views/kotoba.js?v=${CACHE_VERSION}`,
  `./views/kanji.js?v=${CACHE_VERSION}`,
  `./views/refs-stats.js?v=${CACHE_VERSION}`,
  `./views/modals.js?v=${CACHE_VERSION}`,
  `./core/boot-watchdog.js?v=${CACHE_VERSION}`,
  `./icons/icon.svg?v=${CACHE_VERSION}`,
  `./icons/icon-192.png?v=${CACHE_VERSION}`,
  `./icons/icon-512.png?v=${CACHE_VERSION}`,
  `./icons/icon-maskable-512.png?v=${CACHE_VERSION}`,
  `./icons/apple-touch-icon.png?v=${CACHE_VERSION}`,
  `./core/master-rumus-n4.js?v=${CACHE_VERSION}`,
  `./data/bootstrap.js?v=${CACHE_VERSION}`,
  `./data/modul-26-30.js?v=${CACHE_VERSION}`,
  `./data/modul-31-35.js?v=${CACHE_VERSION}`,
  `./data/modul-36-40.js?v=${CACHE_VERSION}`,
  `./data/modul-41-45.js?v=${CACHE_VERSION}`,
  `./data/modul-46-50.js?v=${CACHE_VERSION}`,
  `./data/kotoba-26-30.js?v=${CACHE_VERSION}`,
  `./data/kotoba-31-35.js?v=${CACHE_VERSION}`,
  `./data/kotoba-36-40.js?v=${CACHE_VERSION}`,
  `./data/kotoba-41-45.js?v=${CACHE_VERSION}`,
  `./data/kotoba-46-50.js?v=${CACHE_VERSION}`,
  `./data/kotoba-tambahan-42-46.js?v=${CACHE_VERSION}`,
  `./data/kotoba-tambahan-47-50.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-26-30.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-31-35.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-36-40.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-41-45.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-46-50.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-casual-26-50.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-quiz-26-50.js?v=${CACHE_VERSION}`,
  `./data/kaiwa-situasi-n4.js?v=${CACHE_VERSION}`,
  `./data/choukai-26-30.js?v=${CACHE_VERSION}`,
  `./data/choukai-31-35.js?v=${CACHE_VERSION}`,
  `./data/choukai-36-40.js?v=${CACHE_VERSION}`,
  `./data/choukai-41-45.js?v=${CACHE_VERSION}`,
  `./data/choukai-46-50.js?v=${CACHE_VERSION}`,
  `./data/dokkai-26-30.js?v=${CACHE_VERSION}`,
  `./data/dokkai-31-35.js?v=${CACHE_VERSION}`,
  `./data/dokkai-36-40.js?v=${CACHE_VERSION}`,
  `./data/dokkai-41-45.js?v=${CACHE_VERSION}`,
  `./data/dokkai-46-50.js?v=${CACHE_VERSION}`,
  `./data/kanji-26-30.js?v=${CACHE_VERSION}`,
  `./data/kanji-31-35.js?v=${CACHE_VERSION}`,
  `./data/kanji-36-40.js?v=${CACHE_VERSION}`,
  `./data/kanji-41-45.js?v=${CACHE_VERSION}`,
  `./data/kanji-46-50.js?v=${CACHE_VERSION}`,
  `./data/kanji-strokes-n4.js?v=${CACHE_VERSION}`,
  `./data/fondasi-n4.js?v=${CACHE_VERSION}`,
  `./data/mensetsu-n4.js?v=${CACHE_VERSION}`,
  `./data/referensi-n4.js?v=${CACHE_VERSION}`,
  `./vendor/hanzi-writer.min.js?v=${CACHE_VERSION}`,
  `./core/analytics-engine.js?v=${CACHE_VERSION}`,
  `./core/config.js?v=${CACHE_VERSION}`,
  `./core/device.js?v=${CACHE_VERSION}`,
  `./core/drill-engine.js?v=${CACHE_VERSION}`,
  `./core/edition.js?v=${CACHE_VERSION}`,
  `./core/emot-visual.js?v=${CACHE_VERSION}`,
  `./core/final-exam.js?v=${CACHE_VERSION}`,
  `./core/furigana.js?v=${CACHE_VERSION}`,
  `./core/kanji-writer.js?v=${CACHE_VERSION}`,
  `./core/navigation-lab.js?v=${CACHE_VERSION}`,
  `./core/prereq-gate.js?v=${CACHE_VERSION}`,
  `./core/question-explain.js?v=${CACHE_VERSION}`,
  `./core/route-guard.js?v=${CACHE_VERSION}`,
  `./core/router.js?v=${CACHE_VERSION}`,
  `./core/store.js?v=${CACHE_VERSION}`,
  `./core/study-engines.js?v=${CACHE_VERSION}`,
  `./core/theme-boot.js?v=${CACHE_VERSION}`,
  `./core/voice-router.js?v=${CACHE_VERSION}`,
  ...BANK_JS_ASSETS
];

/* Precache toleran: satu aset yang gagal (404/jaringan) TIDAK boleh menggagalkan
 * seluruh instalasi SW. Dulu `cache.addAll` membuat SW baru batal terpasang,
 * sehingga SW lama terus menyajikan app.js basi dan pengguna harus Ctrl+Shift+R. */
async function precacheShell() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.allSettled(
    PRECACHE_URLS.map((url) => cache.add(new Request(url, { cache: "reload" })))
  );
}

self.addEventListener("install", (event) => {
  // Tanpa paksa-aktif: SW baru menunggu sampai semua tab lama ditutup,
  // sehingga tidak ada pergantian aset di tengah sesi dan tidak memicu reload.
  event.waitUntil(precacheShell());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (!req || req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isMobileFinalPage =
    url.pathname === "/mobile/ujian-akhir" ||
    url.pathname === "/mobile/ujian-akhir/" ||
    url.pathname.endsWith("/mobile/ujian-akhir/index.html");
  const isJftPage =
    url.pathname === "/jft" ||
    url.pathname === "/jft/" ||
    url.pathname.endsWith("/jft/index.html");
  const isIrodoriPage =
    url.pathname === "/irodori" ||
    url.pathname === "/irodori/" ||
    url.pathname.endsWith("/irodori/index.html");
  const isMobilePage =
    !isMobileFinalPage &&
    (url.pathname === "/mobile" ||
      url.pathname === "/mobile/" ||
      url.pathname.endsWith("/mobile/index.html"));
  const isRootPage = url.pathname === "/" || url.pathname.endsWith("/index.html");
  const isNavigation = req.mode === "navigate" || isRootPage || isMobilePage || isMobileFinalPage || isJftPage || isIrodoriPage;
  /* Shell/app code: selalu utamakan jaringan supaya rilis baru langsung tampil
   * walau CACHE_VERSION lupa dinaikkan. Data materi tetap SWR agar hemat kuota. */
  const isShellAsset =
    url.pathname.endsWith("/app.js") ||
    url.pathname.endsWith("/mobile/mobile.js") ||
    url.pathname.endsWith("/styles.css") ||
    url.pathname.endsWith("/mobile/mobile.css") ||
    url.pathname.includes("/mobile/ujian-akhir/") ||
    url.pathname.includes("/jft/") ||
    (url.pathname.includes("/irodori/") && !url.pathname.includes("/irodori/data/")) ||
    url.pathname.includes("/core/") ||
    url.pathname.includes("/views/");
  const matchShellCache = (request, pathname) =>
    caches.match(request).then((hit) => {
      if (hit) return hit;
      if (pathname.includes("/core/") || pathname.includes("/views/")) {
        return caches.match(request, { ignoreSearch: true });
      }
      return hit;
    });
  const isLocalDev =
    url.hostname === "localhost" ||
    url.hostname === "127.0.0.1" ||
    url.hostname.endsWith(".local");

  if (isNavigation) {
    const shellKey = isMobileFinalPage
      ? "./mobile/ujian-akhir/index.html"
      : isJftPage
      ? "./jft/index.html"
      : isIrodoriPage
      ? "./irodori/index.html"
      : isMobilePage
      ? "./mobile/index.html"
      : "./index.html";
    const fallbackDir = isMobileFinalPage
      ? "./mobile/ujian-akhir/"
      : isJftPage
      ? "./jft/"
      : isIrodoriPage
      ? "./irodori/"
      : isMobilePage
      ? "./mobile/"
      : "./";
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(shellKey, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(shellKey).then((cached) => cached || caches.match(fallbackDir))
        )
    );
    return;
  }

  // Di server lokal (localhost/127.0.0.1), selalu utamakan jaringan agar perubahan langsung tampil tanpa Ctrl+Shift+R
  if (isLocalDev) {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => matchShellCache(req, url.pathname))
    );
    return;
  }

  // Shell/app code: network-first dengan fallback cache (anti-basi setelah rilis).
  if (isShellAsset) {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => matchShellCache(req, url.pathname))
    );
    return;
  }

  // Produksi/LAN: Stale-While-Revalidate agar tetap cepat offline namun diam-diam menyegarkan aset baru
  event.respondWith(
    caches.match(req).then((cached) => {
      const netFetch = fetch(req, { cache: "no-cache" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || netFetch;
    })
  );
});
