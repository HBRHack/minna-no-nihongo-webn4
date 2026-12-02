/* Boot Watchdog — pemulihan otomatis bila shell/aplikasi gagal boot.
 *
 * Kenapa ada file ini?
 * Service Worker bisa menyajikan aset lama/rusak (mis. app.js versi sebelumnya)
 * sehingga halaman tampil kosong dan pengguna harus Ctrl+Shift+R. Watchdog ini
 * dimuat sebagai script klasik (bukan module) supaya tetap berjalan meski
 * app.js / mobile.js gagal dieksekusi. Bila aplikasi belum sempat menandai
 * window.__N4_BOOTED__ = true, watchdog membersihkan Service Worker + cache
 * lalu memuat ulang halaman satu kali secara otomatis.
 */
(function () {
  "use strict";
  if (window.__N4_BOOT_WATCHDOG__) return;
  window.__N4_BOOT_WATCHDOG__ = true;

  var GUARD_KEY = "mnn_n4_selfheal_at";
  var BOOT_TIMEOUT_MS = 15000;
  var GUARD_WINDOW_MS = 20000;

  function isBooted() {
    return window.__N4_BOOTED__ === true;
  }

  function alreadyHealedRecently() {
    try {
      var now = Date.now();
      var prev = Number(window.sessionStorage.getItem(GUARD_KEY) || 0);
      if (now - prev < GUARD_WINDOW_MS) return true;
      window.sessionStorage.setItem(GUARD_KEY, String(now));
    } catch (err) {
      // sessionStorage bisa diblokir; tetap izinkan satu kali reload.
    }
    return false;
  }

  function unregisterWorkers() {
    if (!navigator.serviceWorker || typeof navigator.serviceWorker.getRegistrations !== "function") {
      return Promise.resolve();
    }
    return navigator.serviceWorker
      .getRegistrations()
      .then(function (regs) {
        return Promise.all(regs.map(function (reg) { return reg.unregister(); }));
      })
      .catch(function () {});
  }

  function purgeCaches() {
    if (!window.caches || typeof window.caches.keys !== "function") return Promise.resolve();
    return window.caches
      .keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) { return window.caches.delete(key); }));
      })
      .catch(function () {});
  }

  function selfHeal() {
    if (isBooted() || alreadyHealedRecently()) return;
    window.__N4_SELF_HEALING__ = true;
    unregisterWorkers()
      .then(purgeCaches)
      .catch(function () {})
      .then(function () {
        window.location.reload();
      });
  }

  // Error resource (script/CSS gagal dimuat) atau error runtime sebelum boot.
  window.addEventListener(
    "error",
    function (event) {
      if (isBooted()) return;
      var target = event && event.target;
      var isResourceError = target && target !== window && (target.tagName === "SCRIPT" || target.tagName === "LINK");
      var isRuntimeError = !target || target === window;
      if (isResourceError || isRuntimeError) selfHeal();
    },
    true
  );

  window.addEventListener("unhandledrejection", function () {
    if (!isBooted()) selfHeal();
  });

  // Jaring pengaman terakhir: semua resource sudah selesai dimuat tetapi app
  // tetap tidak menandai boot (mis. module lama yang error saat evaluasi).
  window.setTimeout(function () {
    if (!isBooted() && document.readyState === "complete") selfHeal();
  }, BOOT_TIMEOUT_MS);
})();
