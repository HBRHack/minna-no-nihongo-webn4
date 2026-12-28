/* View Modul Overview & Global Kotoba Search (Desktop N4).
 * Zero-Build Native ES Module. Diekstrak dari web/app.js (Issue 05 modularisasi-app-js).
 * 0 circular import & 0 cross-view import.
 */
import { ASSET_VERSION, BAB_RANGE, CHAPTER_QUIZ_MAX, N4_SYLLABUS_BLOCKS } from "../core/config.js";
import { inferKotobaEmoji } from "../core/emot-visual.js";
import { escapeHtml, renderFuriganaHtml } from "../core/furigana.js";
import {
  N4_CONJUGATION_LABS,
  filterAndSortChapters,
  getLabByBab,
  getNextRecommendedChapter,
  isChapterMastered
} from "../core/navigation-lab.js";
import {
  orderKotobaEd2First,
  sanitizeKotobaSearchDir,
  searchGlobalKotobaN4
} from "../core/study-engines.js";

export function createOverviewView(ctx) {
  const { state, data, storage, nav, ui } = ctx;
  const { getAllModules, getKotobaRawByBab, getKotobaByBab, getBankByBab } = data;
  const { getActiveProfile } = storage;
  const { openView } = nav;
  const {
    $,
    getKotobaEmojiSize,
    renderFilterChipsHtml,
    renderSidebar,
    openProfileModal,
    renderWorkspace
  } = ui;

  function renderOverview() {
    const profile = getActiveProfile();
    const chaptersScore = profile.chapters || {};
    const allMods = getAllModules();
    const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
    const totalMods = allMods.length;
    const totalKanji = (window.MNN_N4_KANJI || []).length;
    const totalRefs = allRefs.length;
    const masteredCount = allMods.filter((m) => isChapterMastered(chaptersScore, m.num)).length;
    const kStats = profile.kotoba || {};
    const kotobaTuntas = allMods.filter((m) => (kStats.chapterScores?.[`bab_${m.num}`]?.bestPct || 0) >= 80).length;
    const finalBest = profile.finalExam?.bestPct != null ? `${profile.finalExam.bestPct}%` : "250 maks";

    let totalQuestions = 0;
    let totalKotoba = 0;
    for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
      totalQuestions += getBankByBab(b).length;
      totalKotoba += getKotobaByBab(b).length;
    }

    const nextRec = getNextRecommendedChapter(allMods, chaptersScore, state.activeBab);
    const filteredMods = filterAndSortChapters(allMods, {
      filter: state.chapterFilter,
      sort: state.chapterSort,
      chapterScores: chaptersScore
    });
    const shownMap = new Map(filteredMods.map((m) => [m.num, m]));

    const sectionsHtml = N4_SYLLABUS_BLOCKS.map((blk, idx) => {
      const [start, end] = blk.range;
      const modsInBlk = allMods
        .filter((m) => m.num >= start && m.num <= end && shownMap.has(m.num));
      const ordered = state.chapterSort === "todo_first"
        ? filterAndSortChapters(modsInBlk, { filter: "all", sort: "todo_first", chapterScores: chaptersScore })
        : modsInBlk;
      if (ordered.length === 0) return "";

      const cardsHtml = ordered.map((mod) => {
        const bab = mod.num;
        const scoreObj = chaptersScore?.[String(bab)];
        const mastered = isChapterMastered(chaptersScore, bab);
        const lab = getLabByBab(bab);
        const kSc = kStats.chapterScores?.[`bab_${bab}`];
        const statusLabel = mastered
          ? `✓ Tuntas (${scoreObj.bestPct}%)`
          : scoreObj
          ? `Skor: ${scoreObj.bestPct}%`
          : "Belum diuji";
        return `
          <article class="chapter-card ${mastered ? "is-mastered" : ""}" data-card-bab="${bab}">
            <div class="chapter-card-top">
              <span class="edition-pill ${mastered ? "mastery-pill" : ""}">${escapeHtml(statusLabel)}</span>
              <span class="edition-pill">${kSc ? `🃏 ${kSc.bestPct}%` : `${getKotobaByBab(bab).length} kata`}</span>
            </div>
            <h3>Bab ${bab}: ${renderFuriganaHtml(mod.title || `Bab ${bab}`)}</h3>
            <p class="chapter-card-summary">${renderFuriganaHtml(mod.shortSummary || "")}</p>
            <div class="filter-chips" style="margin-top:auto;">
              <button type="button" class="filter-chip is-active" data-open-bab="${bab}">📖 Materi</button>
              <button type="button" class="filter-chip" data-open-cheat="${bab}">⚡ Rumus</button>
              ${lab ? `<button type="button" class="filter-chip" data-open-bab-lab="${bab}">🧪 Lab</button>` : ""}
              <button type="button" class="filter-chip" data-open-bab-quiz="${bab}">📝 Kuis</button>
            </div>
          </article>
        `;
      }).join("");

      return `
        <section class="zone-section">
          <div class="zone-section-head">
            <div>
              <h2>Bagian ${idx + 1} · ${escapeHtml(blk.label)}</h2>
              <div class="zone-section-sub">${escapeHtml(blk.focus)}</div>
            </div>
            <span class="edition-pill">${ordered.length} bab</span>
          </div>
          <div class="zone-grid">${cardsHtml}</div>
        </section>
      `;
    }).join("");

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">MINNA NO NIHONGO II · BAB 26–50 · EDISI 2 (第2版)</span>
          ${
            state.prefs.includeLegacyEdition
              ? `<span class="edition-legacy-pill">Mode Materi Lama Tes: AKTIF (Ed. 1 + Ed. 2)</span>`
              : `<span class="edition-pill">Referensi Ed. 1 Terisolasi (Default Aman)</span>`
          }
          <button type="button" class="pill-btn" id="btnOverviewProfile" style="margin-left:auto;">👤 Profil: ${escapeHtml(profile.name)}</button>
        </div>
        <h1 class="page-title">Studio Belajar JLPT N4 Lengkap — Materi, Lab, Kotoba, Kaiwa, &amp; Tes Akhir</h1>
        <p class="page-lead">
          Tersimpan otomatis per profil di <code>mnn_n4_*</code>. Dilengkapi <strong>${totalKotoba} Kotoba Flashcard &amp; Recall</strong>, <strong>7 Lab Konjugasi N4</strong>, <strong>250 Kanji</strong>, <strong>${totalRefs} Panduan Survive &amp; Tips Jepang</strong>, serta <strong>${totalQuestions} soal bank</strong> (kuis per bab maks ${CHAPTER_QUIZ_MAX} soal/sesi).
        </p>
        <div class="dashboard-summary">
          <div class="summary-card">
            <span class="summary-num">${masteredCount}/${totalMods}</span>
            <span class="summary-label">Bab Tuntas (≥80%)</span>
            <span class="summary-note">25 Rumus Cepat unik</span>
          </div>
          <div class="summary-card">
            <span class="summary-num">${kotobaTuntas}/25</span>
            <span class="summary-label">Kuis Kotoba Tuntas</span>
            <span class="summary-note">Hafal ${(kStats.masteredIds || []).length}/${totalKotoba} kata · 🔥${kStats.bestStreak || 0}</span>
          </div>
          <div class="summary-card">
            <span class="summary-num">${totalQuestions}</span>
            <span class="summary-label">Total Soal Bank</span>
            <span class="summary-note">≤25/sesi · ${totalKanji} Kanji · ${totalRefs} Panduan JP</span>
          </div>
          <div class="summary-card">
            <span class="summary-num">${escapeHtml(finalBest)}</span>
            <span class="summary-label">Tes Akhir (Bab 26–50)</span>
            <span class="summary-note">Atur Bab, Timer &amp; Koreksi</span>
          </div>
        </div>
      </section>

      <section class="cta-banner">
        <div>
          <h2>Lanjut Belajar: Bab ${nextRec ? nextRec.num : 26}${nextRec ? ` — ${renderFuriganaHtml(nextRec.title)}` : ""}</h2>
          <p>${renderFuriganaHtml(nextRec?.shortSummary || "Pilih bab di bawah atau mulai Tes Akhir Gabungan Bab 26–50 sesuai setelan Anda.")}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="pill-btn pill-btn-accent" data-open-bab="${nextRec ? nextRec.num : 26}">Lanjut Bab ${nextRec ? nextRec.num : 26} →</button>
          <button type="button" class="pill-btn" data-open-view="fondasi">🧱 Fondasi N4</button>
          <button type="button" class="pill-btn" data-open-view="final_exam">🏆 Atur Tes Akhir (26–50)</button>
          <button type="button" class="pill-btn" data-open-view="lab">🧪 Lab &amp; Drill Konjugasi (${N4_CONJUGATION_LABS.length})</button>
          <button type="button" class="pill-btn" data-open-refs-cat="mensetsu">🎤 Simulasi Mensetsu N4</button>
          <button type="button" class="pill-btn" data-open-view="kanji">✍️ Kanji &amp; Tulis (${totalKanji})</button>
          <button type="button" class="pill-btn" data-open-view="stats">📊 Statistik</button>
          <button type="button" class="pill-btn" data-open-cheat="${nextRec ? nextRec.num : 26}">⚡ Rumus Cepat</button>
          <a class="pill-btn pill-btn-accent" id="linkOverviewIrodori" href="./irodori/">🎨 Irodori A2 (147 Can-do) →</a>
        </div>
      </section>

      <section class="block-card global-kotoba-card" aria-label="Pencarian Global Kotoba N4">
        <div class="global-kotoba-head">
          <div>
            <strong>🔍 Global Search Kotoba N4</strong>
            <span class="stat-lbl" style="display:block;">Cari cepat di <strong>Minna N4 (Bab 26–50)</strong> atau aktifkan <strong>+ Irodori A2 (Shokyuu 1 &amp; 2)</strong>.</span>
          </div>
          <div class="filter-chips" role="group" aria-label="Sumber Pencarian Kotoba">
            <button type="button" class="filter-chip ${state.overviewSrcMinna ? "is-active" : ""}" id="btnOverviewSrcMinna" aria-pressed="${state.overviewSrcMinna}">📘 Minna N4 (26–50)</button>
            <button type="button" class="filter-chip chip-irodori ${state.overviewSrcIrodori ? "is-active" : ""}" id="btnOverviewSrcIrodori" aria-pressed="${state.overviewSrcIrodori}">🎨 + Irodori A2 (S1 &amp; S2)</button>
          </div>
        </div>
        <div class="global-kotoba-controls">
          <div class="global-kotoba-input-wrap">
            <input type="search" class="kotoba-search-input" id="inputOverviewKotobaSearch" placeholder="🔍 Cari kanji / kana / romaji / arti Indonesia..." value="${escapeHtml(state.overviewKotobaQuery)}" aria-label="Cari global kotoba N4">
            <button type="button" class="global-kotoba-clear" id="btnClearOverviewKotoba" title="Hapus pencarian" ${state.overviewKotobaQuery ? "" : "hidden"}>×</button>
          </div>
          <div class="filter-chips" role="group" aria-label="Arah Pencarian">
            <button type="button" class="filter-chip ${state.overviewKotobaDir === "all" ? "is-active" : ""}" data-overview-kdir="all">Semua</button>
            <button type="button" class="filter-chip ${state.overviewKotobaDir === "jp-id" ? "is-active" : ""}" data-overview-kdir="jp-id">JP → ID</button>
            <button type="button" class="filter-chip ${state.overviewKotobaDir === "id-jp" ? "is-active" : ""}" data-overview-kdir="id-jp">ID → JP</button>
          </div>
        </div>
        <div id="overviewKotobaResults">${renderOverviewKotobaResultsHtml()}</div>
      </section>

      <section class="block-card" style="padding:14px 18px;">
        <div class="toolbar-row">
          <div>
            <strong>Peta Silabus Bab 26–50 (${filteredMods.length}/25 bab tampil)</strong>
            <div class="stat-lbl">Dikelompokkan rapi per 5 bab silabus N4. Klik kartu atau tombol tab di dalamnya.</div>
          </div>
          <div class="filter-chips">
            <button type="button" class="filter-chip ${state.chapterSort === "todo_first" ? "is-active" : ""}" data-ch-sort="${state.chapterSort === "todo_first" ? "book" : "todo_first"}">
              ${state.chapterSort === "todo_first" ? "Urut: Belum Tuntas ↑" : "Urut: Sesuai Buku"}
            </button>
            ${renderFilterChipsHtml(state.chapterFilter)}
          </div>
        </div>
      </section>

      ${sectionsHtml || `<section class="block-card"><p class="stat-lbl">Tidak ada bab yang cocok dengan filter aktif.</p></section>`}
    `;
  }

  function flattenIrodoriA2Vocab() {
    const rootObj = window.MNN_IRODORI_A2_VOCAB;
    if (!rootObj || typeof rootObj !== "object") return [];
    const out = [];
    for (const vol of ["s1", "s2"]) {
      const volData = rootObj[vol];
      if (!volData || typeof volData !== "object") continue;
      for (let bab = 1; bab <= 18; bab++) {
        const groups = Array.isArray(volData[bab]) ? volData[bab] : [];
        groups.forEach((g, gi) => {
          const items = Array.isArray(g && g.items) ? g.items : [];
          items.forEach((it, ii) => {
            if (!it || !it.jp) return;
            out.push({
              uid: `ir-a2-${vol}-${bab}-${gi}-${ii}`,
              vol,
              bab,
              jp: String(it.jp),
              romaji: String(it.romaji || ""),
              arti: String(it.id || ""),
              audio: String(it.audio || it.jp),
              emoji: String(it.emoji || ""),
              kind: it.kind === "statement" ? "Ungkapan" : "Kata"
            });
          });
        });
      }
    }
    return out;
  }

  function loadScriptOnceN4(src) {
    return new Promise((resolve) => {
      const existing = document.querySelector(`script[data-lazy-src="${src}"]`);
      if (existing) {
        resolve(existing.dataset.lazyOk === "1");
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.dataset.lazySrc = src;
      s.onload = () => { s.dataset.lazyOk = "1"; resolve(true); };
      s.onerror = () => { s.dataset.lazyOk = "0"; resolve(false); };
      document.body.appendChild(s);
    });
  }

  function ensureOverviewIrodoriA2Vocab() {
    const v = window.MNN_IRODORI_A2_VOCAB;
    const hasS1 = v && v.s1 && Object.keys(v.s1).length > 0;
    const hasS2 = v && v.s2 && Object.keys(v.s2).length > 0;
    if (hasS1 && hasS2) {
      state.irodoriA2VocabLoaded = true;
      state.irodoriA2VocabLoading = false;
      state.irodoriA2VocabError = false;
      return;
    }
    if (state.irodoriA2VocabLoading) return;
    state.irodoriA2VocabLoading = true;
    state.irodoriA2VocabError = false;
    const qv = encodeURIComponent(ASSET_VERSION || "");
    Promise.all([
      hasS1 ? Promise.resolve(true) : loadScriptOnceN4(`./irodori/data/s1-vocab.js?v=${qv}`),
      hasS2 ? Promise.resolve(true) : loadScriptOnceN4(`./irodori/data/s2-vocab.js?v=${qv}`)
    ])
      .then(([ok1, ok2]) => {
        state.irodoriA2VocabLoading = false;
        state.irodoriA2VocabLoaded = ok1 || ok2;
        state.irodoriA2VocabError = !ok1 && !ok2;
        updateOverviewKotobaResultsDom();
      })
      .catch(() => {
        state.irodoriA2VocabLoading = false;
        state.irodoriA2VocabError = true;
        updateOverviewKotobaResultsDom();
      });
  }

  function getAllKotobaForGlobalSearch() {
    const out = [];
    for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
      const raw = state.kotobaShowLegacy ? getKotobaRawByBab(b) : getKotobaByBab(b);
      for (const w of raw) out.push(w);
    }
    return orderKotobaEd2First(out);
  }

  function renderOverviewKotobaResultsHtml() {
    const q = (state.overviewKotobaQuery || "").trim();
    const dir = sanitizeKotobaSearchDir(state.overviewKotobaDir);
    const limitVal = state.overviewKotobaShowAll ? 0 : 20;
    if (!q) {
      if (state.overviewSrcIrodori && state.irodoriA2VocabLoading) {
        return `<div class="global-kotoba-status">⏳ Memuat kosakata Irodori A2 (Shokyuu 1 &amp; 2)…</div>`;
      }
      if (state.overviewSrcIrodori && state.irodoriA2VocabError) {
        return `<div class="global-kotoba-status is-error">⚠️ Gagal memuat data Irodori A2 (periksa koneksi / cache offline).</div>`;
      }
      return "";
    }
    const sections = [];
    let totalAll = 0;
    let anyMore = false;

    if (state.overviewSrcMinna) {
      const res = searchGlobalKotobaN4(getAllKotobaForGlobalSearch(), q, { dir, limit: limitVal });
      totalAll += res.total;
      if (res.hasMore) anyMore = true;
      const dirLbl = dir === "jp-id" ? "JP → ID" : dir === "id-jp" ? "ID → JP" : "Semua";
      sections.push(`
        <div class="global-kotoba-group">
          <div class="global-kotoba-group-head">
            <span>📘 Minna N4 · Bab 26–50</span>
            <span class="edition-pill">${res.total} hasil</span>
          </div>
          ${res.total === 0 ? `<div class="global-kotoba-empty">Tidak ditemukan di Minna N4 untuk arah <strong>${dirLbl}</strong>.</div>` : `
            <div class="global-kotoba-grid">
              ${res.results.map((w) => {
                const jpDisp = w.kanji || w.kana;
                return `
                  <article class="global-kotoba-item">
                    <div class="global-kotoba-item-top">
                      <span class="gkb-badge gkb-badge-minna">📘 Minna N4 · Bab ${w.bab}</span>
                      <button type="button" class="pill-btn tts-btn-sm" data-speak="${escapeHtml(jpDisp)}" aria-label="Putar audio">🔊</button>
                    </div>
                    <div class="global-kotoba-jp">${getKotobaEmojiSize() !== "off" ? `${inferKotobaEmoji(w)} ` : ""}${renderFuriganaHtml(jpDisp)}</div>
                    ${w.romaji ? `<div class="global-kotoba-romaji">${escapeHtml(w.romaji)}</div>` : ""}
                    <div class="global-kotoba-arti">${escapeHtml(w.arti || "")}</div>
                    <button type="button" class="global-kotoba-link" data-open-kotoba-bab="${w.bab}" data-focus-kotoba="${escapeHtml(w.id)}">Buka di Kotoba Bab ${w.bab} →</button>
                  </article>
                `;
              }).join("")}
            </div>
          `}
        </div>
      `);
    }

    if (state.overviewSrcIrodori) {
      if (state.irodoriA2VocabLoading) {
        sections.push(`<div class="global-kotoba-status">⏳ Memuat kosakata Irodori A2 (Shokyuu 1 &amp; 2)…</div>`);
      } else if (state.irodoriA2VocabError) {
        sections.push(`<div class="global-kotoba-status is-error">⚠️ Gagal memuat data Irodori A2.</div>`);
      } else {
        const res = searchGlobalKotobaN4(flattenIrodoriA2Vocab(), q, { dir, limit: limitVal });
        totalAll += res.total;
        if (res.hasMore) anyMore = true;
        const dirLbl = dir === "jp-id" ? "JP → ID" : dir === "id-jp" ? "ID → JP" : "Semua";
        sections.push(`
          <div class="global-kotoba-group">
            <div class="global-kotoba-group-head">
              <span>🎨 Irodori A2 · Shokyuu 1 &amp; 2</span>
              <span class="edition-pill">${res.total} hasil</span>
            </div>
            ${res.total === 0 ? `<div class="global-kotoba-empty">Tidak ditemukan di Irodori A2 untuk arah <strong>${dirLbl}</strong>.</div>` : `
              <div class="global-kotoba-grid">
                ${res.results.map((it) => {
                  const volLbl = it.vol === "s2" ? "A2-2" : "A2-1";
                  return `
                    <article class="global-kotoba-item is-irodori">
                      <div class="global-kotoba-item-top">
                        <span class="gkb-badge gkb-badge-irodori">🎨 Irodori ${volLbl} · Bab ${String(it.bab).padStart(2, "0")}</span>
                        <span class="gkb-kind">${escapeHtml(it.kind)}</span>
                        <button type="button" class="pill-btn tts-btn-sm" data-speak="${escapeHtml(it.audio || it.jp)}" aria-label="Putar audio">🔊</button>
                      </div>
                      <div class="global-kotoba-jp">${getKotobaEmojiSize() !== "off" && it.emoji ? `${escapeHtml(it.emoji)} ` : ""}${renderFuriganaHtml(it.jp)}</div>
                      ${it.romaji ? `<div class="global-kotoba-romaji">${escapeHtml(it.romaji)}</div>` : ""}
                      <div class="global-kotoba-arti">${escapeHtml(it.arti)}</div>
                      <a class="global-kotoba-link" href="./irodori/#/bab/${it.vol}/${it.bab}/vocab">Buka Irodori ${volLbl} Bab ${it.bab} →</a>
                    </article>
                  `;
                }).join("")}
              </div>
            `}
          </div>
        `);
      }
    }

    const moreHtml = anyMore && !state.overviewKotobaShowAll
      ? `<div class="global-kotoba-more-wrap"><button type="button" class="pill-btn" id="btnOverviewKotobaShowAll">Tampilkan semua (${totalAll} hasil)</button></div>`
      : "";
    return sections.join("") + moreHtml;
  }

  function updateOverviewKotobaResultsDom() {
    const el = $("overviewKotobaResults");
    if (el) el.innerHTML = renderOverviewKotobaResultsHtml();
    const clr = $("btnClearOverviewKotoba");
    if (clr) clr.hidden = !state.overviewKotobaQuery;
  }

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $("workspace")?.addEventListener("click", (e) => {
      const filterBtn = e.target.closest("[data-ch-filter]");
      if (filterBtn) {
        state.chapterFilter = filterBtn.getAttribute("data-ch-filter");
        renderSidebar();
        renderWorkspace();
        return;
      }
      const openKotobaBabBtn = e.target.closest("[data-open-kotoba-bab]");
      if (openKotobaBabBtn) {
        const targetBab = Number(openKotobaBabBtn.getAttribute("data-open-kotoba-bab")) || 26;
        const focusId = openKotobaBabBtn.getAttribute("data-focus-kotoba") || "";
        state.kotobaFocusId = focusId;
        state.kotobaPoolFilter = "all";
        state.kotobaSearchGlobal = false;
        state.kotobaSubMode = "list";
        openView("chapter", targetBab, "kotoba");
        setTimeout(() => {
          const safeId = CSS && CSS.escape ? CSS.escape(focusId) : focusId;
          const el = document.querySelector(`[data-ktable-wrap="${safeId}"], [data-kcard-wrap="${safeId}"]`);
          if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 40);
        return;
      }
      if (e.target.closest("#btnClearOverviewKotoba")) {
        state.overviewKotobaQuery = "";
        state.overviewKotobaShowAll = false;
        const inp = $("inputOverviewKotobaSearch");
        if (inp) { inp.value = ""; inp.focus(); }
        updateOverviewKotobaResultsDom();
        return;
      }
      if (e.target.closest("#btnOverviewSrcMinna")) {
        if (state.overviewSrcMinna && !state.overviewSrcIrodori) {
          state.overviewSrcMinna = false;
          state.overviewSrcIrodori = true;
          ensureOverviewIrodoriA2Vocab();
        } else {
          state.overviewSrcMinna = !state.overviewSrcMinna;
        }
        state.overviewKotobaShowAll = false;
        renderWorkspace();
        return;
      }
      if (e.target.closest("#btnOverviewSrcIrodori")) {
        if (state.overviewSrcIrodori && !state.overviewSrcMinna) {
          state.overviewSrcIrodori = false;
          state.overviewSrcMinna = true;
        } else {
          state.overviewSrcIrodori = !state.overviewSrcIrodori;
        }
        state.overviewKotobaShowAll = false;
        if (state.overviewSrcIrodori) ensureOverviewIrodoriA2Vocab();
        renderWorkspace();
        return;
      }
      const ovDirBtn = e.target.closest("[data-overview-kdir]");
      if (ovDirBtn) {
        state.overviewKotobaDir = sanitizeKotobaSearchDir(ovDirBtn.getAttribute("data-overview-kdir"));
        state.overviewKotobaShowAll = false;
        document.querySelectorAll("[data-overview-kdir]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-overview-kdir") === state.overviewKotobaDir);
        });
        updateOverviewKotobaResultsDom();
        return;
      }
      if (e.target.closest("#btnOverviewKotobaShowAll")) {
        state.overviewKotobaShowAll = true;
        updateOverviewKotobaResultsDom();
        return;
      }
      const cardBabEl = e.target.closest("[data-card-bab]");
      if (cardBabEl && !e.target.closest("button")) {
        openView("chapter", Number(cardBabEl.getAttribute("data-card-bab")));
        return;
      }

      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "btnOverviewProfile") {
        openProfileModal();
      }
    });

    $("workspace")?.addEventListener("input", (e) => {
      if (e.target.id === "inputOverviewKotobaSearch") {
        state.overviewKotobaQuery = e.target.value;
        state.overviewKotobaShowAll = false;
        updateOverviewKotobaResultsDom();
      }
    });
  }

  return {
    renderOverview,
    flattenIrodoriA2Vocab,
    loadScriptOnceN4,
    ensureOverviewIrodoriA2Vocab,
    getAllKotobaForGlobalSearch,
    updateOverviewKotobaResultsDom,
    bindEvents
  };
}
