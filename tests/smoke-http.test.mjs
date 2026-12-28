import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { listDesktopViewFiles } from "./lib/read-desktop-src.mjs";

const n4Root = fileURLToPath(new URL("..", import.meta.url));
const PORT = 18766;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function waitForServer(url, timeoutMs = 5000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { headers: { connection: "close" } });
      if (res.ok) return res;
      await res.body?.cancel?.();
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 80));
  }
  throw new Error(`Server N4 di ${url} tidak merespons dalam ${timeoutMs}ms`);
}

test("Seam 3 HTTP & Dual-Shell PWA Smoke: Desktop + /mobile/, strict route-guard, limitasi 6 tab & SW dual-shell", async () => {
  const proc = spawn("python3", ["serve.py", String(PORT)], {
    cwd: n4Root,
    stdio: ["ignore", "pipe", "pipe"]
  });

  try {
    const htmlRes = await waitForServer(`${BASE_URL}/`);
    assert.equal(htmlRes.status, 200);
    assert.match(htmlRes.headers.get("cache-control") || "", /no-store/i);
    const html = await htmlRes.text();
    assert.match(html, /Minna no Nihongo II/);
    assert.match(html, /route-guard\.js/);
    assert.match(html, /boot-watchdog\.js/);
    assert.match(html, /id="btnOpenCheatModal"/);
    assert.match(html, /id="cheatModalBackdrop"/);
    assert.match(html, /id="btnOpenProfileModal"/);
    assert.match(html, /id="profileModalBackdrop"/);
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), false, "index.html tidak boleh punya inline <script>");

    const mobHtmlRes = await fetch(`${BASE_URL}/mobile/`, { headers: { connection: "close" } });
    assert.equal(mobHtmlRes.status, 200);
    assert.match(mobHtmlRes.headers.get("cache-control") || "", /no-store/i);
    const mobHtml = await mobHtmlRes.text();
    assert.match(mobHtml, /Mode Mobile/);
    assert.match(mobHtml, /Limitasi Fokus Mode Mobile/);
    assert.match(mobHtml, /id="linkMobGoN5"/);
    assert.match(mobHtml, /boot-watchdog\.js/);
    assert.match(mobHtml, /id="btnMobN3N2Soon"/);
    assert.match(mobHtml, /id="linkMobUjianAkhir"/);
    assert.equal(/\/jft|jft-surface|jft-sampler|jft-pdf/.test(mobHtml), false, "Mobile dilarang memuat tautan atau aset JFT");
    assert.equal(/modul-|navigation-lab\.js/.test(mobHtml), false, "Mobile dilarang memuat modul materi atau lab konjugasi");
    for (const tab of ["kotoba", "kquiz", "mquiz", "kaiwa", "choukai", "refs", "kanji"]) {
      assert.match(mobHtml, new RegExp(`data-mtab="${tab}"`));
    }
    assert.equal(
      /<script(?![^>]*\bsrc=)[^>]*>/i.test(mobHtml),
      false,
      "mobile/index.html tidak boleh punya inline <script>"
    );

    const desktopHttpParts = [];
    for (const jsPath of [
      "/app.js",
      ...listDesktopViewFiles().map((rel) => rel.slice(1)),
      "/core/store.js",
      "/core/device.js",
      "/core/edition.js",
      "/core/emot-visual.js",
      "/core/final-exam.js",
      "/core/furigana.js",
      "/core/kanji-writer.js",
      "/core/drill-engine.js",
      "/core/question-explain.js",
      "/core/navigation-lab.js",
      "/core/prereq-gate.js",
      "/core/route-guard.js",
      "/core/boot-watchdog.js",
      "/core/study-engines.js",
      "/core/theme-boot.js",
      "/core/voice-router.js",
      "/core/analytics-engine.js",
      "/vendor/hanzi-writer.min.js",
      "/data/kanji-strokes-n4.js",
      "/data/fondasi-n4.js",
      "/data/mensetsu-n4.js",
      "/data/kaiwa-quiz-26-50.js",
      "/data/kaiwa-situasi-n4.js",
      "/data/kaiwa-casual-26-50.js",
      "/data/choukai-26-30.js",
      "/data/choukai-31-35.js",
      "/data/choukai-36-40.js",
      "/data/choukai-41-45.js",
      "/data/choukai-46-50.js",
      "/data/kotoba-tambahan-42-46.js",
      "/data/kotoba-tambahan-47-50.js",
      "/data/dokkai-26-30.js",
      "/data/dokkai-46-50.js",
      "/mobile/mobile.js",
      "/mobile/ujian-akhir/ujian-akhir-sampler.js",
      "/mobile/ujian-akhir/ujian-akhir.js",
      "/jft/jft-sampler.js",
      "/jft/jft-pdf.js",
      "/jft/jft.js",
      "/jft/data/n5-jft-pack.js"
    ]) {
      const res = await fetch(`${BASE_URL}${jsPath}`, { headers: { connection: "close" } });
      assert.equal(res.status, 200, `${jsPath} harus 200`);
      assert.match(res.headers.get("content-type") || "", /text\/javascript/, `${jsPath} MIME harus JS`);
      const bodyText = await res.text();
      if (jsPath === "/core/boot-watchdog.js") {
        assert.match(bodyText, /n4RecoveryBtn/, "Watchdog wajib menyediakan tombol pemulihan manual");
        assert.match(bodyText, /Tidak ada reload otomatis/, "Watchdog tidak boleh reload otomatis");
      }
      if (jsPath === "/mobile/mobile.js") {
        assert.match(bodyText, /meta\.subtitle/);
        assert.match(bodyText, /btnMobToggleIntro/);
        assert.match(bodyText, /data-memoji/);
        assert.match(bodyText, /data-mkstyle/);
        assert.equal(/controllerchange|location\.reload\(/.test(bodyText), false, "Mobile tidak boleh auto-reload");
        assert.match(bodyText, /renderMobileExplainBox/);
        assert.match(bodyText, /mountMobileKanjiWriter/);
        assert.match(bodyText, /strokesLoaded/);
        assert.match(bodyText, /MNN_N4_MENSETSU/);
        assert.match(bodyText, /MNN_N4_KAIWA_SITUASI/);
        assert.match(bodyText, /m-multi-grid/);
        assert.match(bodyText, /data-mkcard-flip/);
        assert.match(bodyText, /data-mkbatch/);
        assert.match(bodyText, /assessAudioSupport/);
        assert.match(bodyText, /btnMobPlayChoukai/);
        assert.match(bodyText, /evaluateN4Achievements/);
        assert.match(bodyText, /buildN4KanjiQuizDeck/);
        assert.match(bodyText, /summarizeKotobaRecallAchievements/);
        assert.match(bodyText, /btnMobStartQuizWrong/);
        assert.match(bodyText, /seenBankCounts/);
        assert.match(bodyText, /__N4_BOOTED__/);
        assert.equal(/SKIP_WAITING|skipWaiting/.test(bodyText), false, "Mobile tidak boleh memaksa SW langsung aktif");
        assert.match(bodyText, /buildN4RefQuizDeck/);
        assert.match(bodyText, /data-mref-quiz-start/);
        assert.equal(/Uji Cepat Referensi/.test(bodyText), false, "Nama kuis Referensi lama tidak boleh tersisa");
        assert.equal(/\[10,\s*20,\s*50,\s*100\]/.test(bodyText), false, "Mobile Kuis Modul tidak boleh menyertakan 50 atau 100");
      }
      if (jsPath === "/app.js" || jsPath.startsWith("/views/")) {
        desktopHttpParts.push(bodyText);
        assert.equal(/controllerchange|location\.reload\(/.test(bodyText), false, `Desktop (${jsPath}) tidak boleh auto-reload`);
        assert.equal(/SKIP_WAITING|skipWaiting/.test(bodyText), false, `Desktop (${jsPath}) tidak boleh memaksa SW langsung aktif`);
      }
    }

    const desktopHttpSrc = desktopHttpParts.join("\n");
    assert.match(desktopHttpSrc, /btnKaiwaToggleIntro/);
    assert.match(desktopHttpSrc, /finalSetupWarnings/);
    assert.match(desktopHttpSrc, /examBadgeLabel\(q\)/);
    assert.match(desktopHttpSrc, /data-emoji-size/);
    assert.match(desktopHttpSrc, /data-kotoba-legacy/);
    assert.match(desktopHttpSrc, /data-kstyle/);
    assert.match(desktopHttpSrc, /linkGoN5/);
    assert.match(desktopHttpSrc, /linkOpenJft/);
    assert.match(desktopHttpSrc, /jftHistory/);
    assert.match(desktopHttpSrc, /btnN3N2ComingSoon/);
    assert.match(desktopHttpSrc, /btnRenameProfile/);
    assert.match(desktopHttpSrc, /selProfVoiceMale/);
    assert.match(desktopHttpSrc, /renderQuestionExplainBox/);
    assert.match(desktopHttpSrc, /mountActiveKanjiWriter/);
    assert.match(desktopHttpSrc, /strokesLoaded/);
    assert.match(desktopHttpSrc, /MNN_N4_FONDASI/);
    assert.match(desktopHttpSrc, /MNN_N4_MENSETSU/);
    assert.match(desktopHttpSrc, /MNN_N4_KAIWA_SITUASI/);
    assert.match(desktopHttpSrc, /kotoba-multi-grid/);
    assert.match(desktopHttpSrc, /data-kcard-flip/);
    assert.match(desktopHttpSrc, /data-kbatch/);
    assert.match(desktopHttpSrc, /data-dk-peek-line/);
    assert.match(desktopHttpSrc, /data-dk-peek-q/);
    assert.match(desktopHttpSrc, /optionsId/);
    assert.match(desktopHttpSrc, /assessAudioSupport/);
    assert.match(desktopHttpSrc, /btnPlayChoukaiQ/);
    assert.match(desktopHttpSrc, /evaluateN4Achievements/);
    assert.match(desktopHttpSrc, /buildN4KanjiQuizDeck/);
    assert.match(desktopHttpSrc, /summarizeKotobaRecallAchievements/);
    assert.match(desktopHttpSrc, /seenBankCounts/);
    assert.match(desktopHttpSrc, /__N4_BOOTED__/);
    assert.match(desktopHttpSrc, /buildN4RefQuizDeck/);
    assert.match(desktopHttpSrc, /data-ref-quiz-start/);
    assert.equal(/Uji Cepat Referensi/.test(desktopHttpSrc), false, "Nama kuis Referensi lama tidak boleh tersisa");
    assert.equal(/\[15,\s*25,\s*50,\s*100\]/.test(desktopHttpSrc), false, "Desktop Kuis Bab tidak boleh menyertakan 50 atau 100");

    const cssRes = await fetch(`${BASE_URL}/styles.css`, { headers: { connection: "close" } });
    assert.equal(cssRes.status, 200);
    assert.match(cssRes.headers.get("content-type") || "", /text\/css/);
    const cssText = await cssRes.text();
    assert.match(cssText, /\.kotoba-multi-grid/);
    assert.match(cssText, /\.dokkai-id-text/);
    assert.match(cssText, /\.audio-support-banner/);
    assert.match(cssText, /\.achievement-card/);

    const mobCssRes = await fetch(`${BASE_URL}/mobile/mobile.css`, { headers: { connection: "close" } });
    assert.equal(mobCssRes.status, 200);
    assert.match(mobCssRes.headers.get("content-type") || "", /text\/css/);
    const mobCssText = await mobCssRes.text();
    assert.match(mobCssText, /\.m-multi-grid/);
    assert.match(mobCssText, /\.m-audio-banner/);

    const mobMfRes = await fetch(`${BASE_URL}/mobile/manifest.webmanifest`, { headers: { connection: "close" } });
    assert.equal(mobMfRes.status, 200);
    const mobMf = await mobMfRes.json();
    assert.equal(mobMf.start_url, "/mobile/");
    assert.equal(mobMf.short_name, "Minna N4 Mobile");

    const redirRes = await fetch(`${BASE_URL}/_redirects`, { headers: { connection: "close" } });
    assert.equal(redirRes.status, 200);
    const redirText = await redirRes.text();
    assert.match(redirText, /\/MOBILE \/mobile\/ 301!/);

    const upperRedir = await fetch(`${BASE_URL}/MOBILE`, { redirect: "manual", headers: { connection: "close" } });
    assert.equal(upperRedir.status, 301);
    assert.equal(upperRedir.headers.get("location"), "/mobile/");

    const notFoundRes = await fetch(`${BASE_URL}/halaman-tidak-ada`, { headers: { connection: "close" } });
    assert.equal(notFoundRes.status, 404);
    assert.match(notFoundRes.headers.get("content-type") || "", /text\/html/);
    const notFoundHtml = await notFoundRes.text();
    assert.match(notFoundHtml, /Halaman tidak ditemukan/);
    assert.match(notFoundHtml, /Peta Bab 26–50/);
    assert.match(notFoundHtml, /Mode Mobile/);

    // Folder mentah tidak boleh menampilkan directory listing.
    for (const dirPath of ["/data/", "/core/", "/vendor/"]) {
      const dirRes = await fetch(`${BASE_URL}${dirPath}`, { headers: { connection: "close" } });
      assert.equal(dirRes.status, 404, `${dirPath} harus 404, bukan listing folder`);
      assert.match(await dirRes.text(), /Halaman tidak ditemukan/, `${dirPath} harus memakai 404.html`);
    }

    const swRes = await fetch(`${BASE_URL}/sw.js`, { headers: { connection: "close" } });
    assert.equal(swRes.status, 200);
    const swText = await swRes.text();
    const swCodeHeader = swText
      .split("self.addEventListener")[0]
      .replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    assert.equal(/\.json\b/i.test(swCodeHeader), false, "sw.js dilarang precache .json");
    assert.match(swText, /isMobilePage/);
    assert.match(swText, /isMobileFinalPage/);
    assert.match(swText, /isJftPage/);
    assert.match(swText, /ujian-akhir\.js/);
    assert.match(swText, /jft\.js/);
    assert.match(swText, /jft-sampler\.js/);
    assert.match(swText, /jft-pdf\.js/);
    assert.equal(/n5-jft-pack\.js/.test(swCodeHeader), false, "sw.js tidak boleh mem-precache n5-jft-pack.js agar lazy/on-demand saja");

    // Verifikasi shell /mobile/ujian-akhir/ & CAT terisolasi /jft/
    const uaHtmlRes = await fetch(`${BASE_URL}/mobile/ujian-akhir/`, { headers: { connection: "close" } });
    assert.equal(uaHtmlRes.status, 200);
    const uaHtml = await uaHtmlRes.text();
    assert.match(uaHtml, /Ujian Akhir N4/);
    assert.equal(/modul-|navigation-lab\.js|\/jft/.test(uaHtml), false, "Mobile Ujian Akhir dilarang memuat modul atau JFT");
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(uaHtml), false, "mobile/ujian-akhir/index.html tidak boleh punya inline <script>");

    const jftHtmlRes = await fetch(`${BASE_URL}/jft/`, { headers: { connection: "close" } });
    assert.equal(jftHtmlRes.status, 200);
    const jftHtml = await jftHtmlRes.text();
    assert.match(jftHtml, /id="jftRoot"/);
    assert.equal(/id="chapterList"|modul-|n5-jft-pack\.js/.test(jftHtml), false, "JFT harus terisolasi bebas sidebar/modul & n5-jft-pack wajib lazy-load");
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(jftHtml), false, "jft/index.html tidak boleh punya inline <script>");

    // Verifikasi shell mandiri /irodori/ (ADR-0004, ZERO inline script, ZERO Google Fonts CDN)
    const irHtmlRes = await fetch(`${BASE_URL}/irodori/`, { headers: { connection: "close" } });
    assert.equal(irHtmlRes.status, 200);
    const irHtml = await irHtmlRes.text();
    assert.match(irHtml, /id="irodoriRoot"/);
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(irHtml), false, "irodori/index.html tidak boleh punya inline <script>");
    assert.equal(/fonts\.googleapis\.com/i.test(irHtml), false, "irodori/index.html harus bebas CDN Google Fonts wajib");
    assert.match(mobHtml, /id="linkMobIrodori"[^>]*href="\.\.\/irodori\/"/);
    assert.equal(/id="linkMobIrodori"[^>]*data-mtab=/.test(mobHtml), false, "Tautan Irodori Mobile (tab ke-8 visual ADR-0004) dilarang memakai data-mtab");
    assert.match(swText, /isIrodoriPage/);
    assert.match(swText, /irodori-meta\.js/);

    for (const cssPath of ["/mobile/ujian-akhir/ujian-akhir.css", "/jft/jft.css"]) {
      const cRes = await fetch(`${BASE_URL}${cssPath}`, { headers: { connection: "close" } });
      assert.equal(cRes.status, 200, `${cssPath} harus 200`);
      assert.match(cRes.headers.get("content-type") || "", /text\/css/);
    }
    assert.match(swText, /isLocalDev/);
    assert.match(swText, /\.\/mobile\/index\.html/);
    assert.match(swText, /emot-visual\.js/);
    assert.match(swText, /kaiwa-casual-26-50\.js/);
    assert.match(swText, /dokkai-26-30\.js/);
    assert.match(swText, /kotoba-tambahan-47-50\.js/);
    assert.match(swText, /hanzi-writer\.min\.js/);
    assert.match(swText, /kanji-strokes-n4\.js/);
    assert.match(swText, /fondasi-n4\.js/);
    assert.match(swText, /mensetsu-n4\.js/);
    assert.match(swText, /kaiwa-quiz-26-50\.js/);
    assert.match(swText, /kaiwa-situasi-n4\.js/);
    assert.match(swText, /boot-watchdog\.js/);
    assert.match(swText, /Promise\.allSettled/, "precache SW harus toleran agar update tidak batal karena 1 aset hilang");
    assert.equal(/skipWaiting|SKIP_WAITING/.test(swText), false, "SW tidak boleh skipWaiting agar tidak memicu pergantian di tengah sesi");
    assert.match(swText, /isShellAsset/);
  } finally {
    proc.kill("SIGTERM");
    await new Promise((resolve) => {
      proc.once("exit", resolve);
      setTimeout(() => {
        if (!proc.killed) proc.kill("SIGKILL");
        resolve();
      }, 1000);
    });
  }
});
