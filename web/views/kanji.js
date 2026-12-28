/* View Modul Kanji (Desktop N4) — Zero-Build Native ES Module.
 * Diekstrak dari web/app.js (Issue 03 modularisasi-app-js). 0 circular import.
 */
import { BAB_RANGE } from "../core/config.js";
import { escapeHtml, renderFuriganaHtml } from "../core/furigana.js";
import { ensureKanjiWriterAssets, createStrokeWriterSession } from "../core/kanji-writer.js";
import {
  buildKanjiDrillQuestion,
  buildLoopedDeck,
  evaluateMasteryRetry,
  queueRequeueItem,
  sanitizeLoopTarget
} from "../core/drill-engine.js";
import {
  buildCombinedN4KanjiCatalog,
  buildCoreN4KanjiWritePlaylist,
  buildKotobaKanjiWriteWordGroups,
  buildN4KanjiQuizDeck,
  extractUniqueWriteItemsFromWordGroups,
  filterN4KanjiQuizPool,
  isN4KanjiQuizInputCorrect,
  maskKanjiExampleForTest,
  matchesN4KanjiCategory,
  tagCoreN4KanjiEntries
} from "../core/study-engines.js";

export function createKanjiView(ctx) {
  const { state, data, storage, nav, ui } = ctx;
  const { getKotobaRawByBab, getAllKotobaByBabMap, extractKanjiChars } = data;
  const {
    getActiveProfile,
    saveStore,
    recordKanjiReadProgress,
    recordKanjiWriteProgress,
    recordProfileHistory,
    upsertBestScore
  } = storage;
  const { openView } = nav;
  const { $, renderWorkspace, renderQuestionExplainBox } = ui;

  // Helper kompatibel dengan signature asli app.js
  const persistProfileStore = (_ls, _store) => saveStore();
  const showQuotaBanner = () => {};

  let activeWriterInstance = null;

  function submitDesktopKanjiQuizAnswer(isOk, { pickedIdx = null, inputText = "" } = {}) {
    const kq = state.kanjiQuizSession;
    if (!kq || kq.finished || kq.results?.[kq.idx]) return;
    const curQ = kq.questions[kq.idx];
    kq.results = kq.results || {};
    kq.retryMap = kq.retryMap || {};
    kq.answers[kq.idx] = pickedIdx !== null ? pickedIdx : inputText;
    kq.results[kq.idx] = { ok: Boolean(isOk), pickedIdx, inputText };
    kq.lastRetryMsg = "";
    if (!curQ._requeued && isOk) {
      kq.firstTryCorrect = (kq.firstTryCorrect || 0) + 1;
    }
    if (!isOk) {
      kq.wrongItems = Array.isArray(kq.wrongItems) ? kq.wrongItems : [];
      if (curQ?.kanjiObj && !kq.wrongItems.some((w) => w.kanji === curQ.kanjiObj.kanji)) {
        kq.wrongItems.push(curQ.kanjiObj);
      }
    }
    if (kq.playMode === "hafalan") {
      const retryRes = evaluateMasteryRetry(kq.retryMap, curQ.itemKey || curQ.kanji, Boolean(isOk), { needClean: 2, maxRequeues: 5 });
      if (retryRes.shouldRequeue) {
        queueRequeueItem(kq.questions, kq.idx, { ...curQ, _retryConfirm: retryRes.stage === "confirm_retry" }, retryRes.gap);
        kq.lastRetryMsg = retryRes.stage === "wrong_retry"
          ? "🔁 Kanji ini akan muncul lagi sampai 2× benar beruntun biar matang!"
          : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi untuk konfirmasi matang!`;
      } else if (retryRes.stage === "graduated") {
        kq.graduatedCount = (kq.graduatedCount || 0) + 1;
        kq.lastRetryMsg = "🌟 Matang! Berhasil 2× benar beruntun.";
      }
    }
    if (curQ?.kanji) {
      recordKanjiReadProgress(getActiveProfile(), curQ.kanji, Boolean(isOk));
      persistProfileStore(window.localStorage, state.store);
    }
    renderWorkspace();
  }

  function clearKanjiWriteAutoNextTimer() {
    if (state.kanjiWriteAutoNextTimer) {
      clearTimeout(state.kanjiWriteAutoNextTimer);
      state.kanjiWriteAutoNextTimer = null;
    }
  }

  function getKanjiWritePool(dataset = state.kanjiWriteDataset, selectedBabs = state.kanjiWriteBabs) {
    const strokes = window.MNN_N4_KANJI_STROKES || {};
    const strokesLoaded = Object.keys(strokes).length > 0;
    if (state.kanjiWriteMode === "core_playlist") {
      const coreTagged = tagCoreN4KanjiEntries(window.MNN_N4_KANJI || []);
      return buildCoreN4KanjiWritePlaylist(coreTagged, state.kanjiWriteCoreBab, strokesLoaded ? strokes : null).filter((k) =>
        matchesN4KanjiCategory(k, state.kanjiWriteCoreCat || "all")
      );
    }
    if (!Array.isArray(selectedBabs) || selectedBabs.length === 0) return [];
    const wantedBabs = new Set(selectedBabs.map(Number));
    if (dataset === "kotoba") {
      const words = [];
      for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
        if (!wantedBabs.has(b)) continue;
        words.push(...getKotobaRawByBab(b));
      }
      const groups = buildKotobaKanjiWriteWordGroups(words, strokesLoaded ? strokes : null);
      return extractUniqueWriteItemsFromWordGroups(groups, [], strokesLoaded ? strokes : null);
    }
    const seenDek = new Set();
    const dekOut = [];
    for (const k of window.MNN_N4_KANJI || []) {
      if (!wantedBabs.has(Number(k.bab)) || seenDek.has(k.kanji)) continue;
      seenDek.add(k.kanji);
      dekOut.push({ ...k, hasStroke: strokesLoaded ? Boolean(strokes[k.kanji]) : true });
    }
    return dekOut;
  }

  function advanceKanjiWriteCard(nextIdxOffset = 1) {
    clearKanjiWriteAutoNextTimer();
    const ses = state.kanjiWriteSession;
    if (!ses) return;
    const nextIdx = ses.idx + nextIdxOffset;
    if (nextIdx < 0) return;
    if (nextIdx >= ses.deck.length) {
      if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
        ses.round = (ses.round || 1) + 1;
        ses.deck = buildLoopedDeck(ses.baseItems, 1, { order: ses.order || state.kanjiWriteOrder || "ordered" });
        ses.idx = 0;
        ses.charCompleted = false;
        ses.mistakes = 0;
        state.kanjiWriteStatus = `Putaran Infinite #${ses.round} dimulai!`;
        renderWorkspace();
        return;
      }
      ses.finished = true;
      const prof = getActiveProfile();
      recordProfileHistory(prof, {
        kind: "kanji_write",
        scope: state.kanjiWriteMode === "core_playlist" ? `core_${state.kanjiWriteCoreBab}` : `${state.kanjiWriteDataset}`,
        label: `Tulis Kanji N4 (${state.kanjiWriteMode === "core_playlist" ? "Core Playlist" : "Per-Bab"} · ${ses.deck.length} kartu · ${ses.practiceMode === "test" ? "Test" : "Hafalan"})`,
        correct: ses.passedCount || 0,
        total: ses.deck.length
      });
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
      return;
    }
    ses.idx = nextIdx;
    ses.charCompleted = false;
    ses.mistakes = 0;
    state.kanjiWriteStatus = "";
    renderWorkspace();
  }

  function renderKanjiWriteRevealHtml(cur, isTest, isRevealed) {
    const exArr = Array.isArray(cur?.examples) ? cur.examples : [];
    if (isTest && !isRevealed) {
      const maskedRows = exArr
        .map((ex) => {
          const m = maskKanjiExampleForTest(ex, cur.kanji);
          if (!m.maskedJp && !m.reading) return "";
          return `
            <div class="example-row" style="margin-top:8px;">
              <div class="toolbar-row">
                <span class="jp-main" style="font-size:16px;">${escapeHtml(m.maskedJp || "＿")}</span>
                ${m.speakText ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(m.speakText)}">🔊</button>` : ""}
              </div>
              ${m.reading ? `<div class="romaji">Bacaan: ${escapeHtml(m.reading)}${m.romaji ? ` (${escapeHtml(m.romaji)})` : ""}</div>` : ""}
              <div class="stat-lbl">${escapeHtml(m.arti)}</div>
            </div>
          `;
        })
        .join("");
      return `
        <div class="trap-box kw-locked-banner">🔒 Mode Uji Tulis Terkunci: Kanji target, demo goresan, &amp; outline disembunyikan agar bebas contekan.</div>
        <div class="stat-lbl" style="margin-top:8px;">On: ${escapeHtml(cur.on || "—")} · Kun: ${escapeHtml(cur.kun || "—")}</div>
        ${maskedRows}
      `;
    }
    const fullRows = exArr
      .map(
        (ex) => `
          <div class="example-row" style="margin-top:8px;">
            <div class="toolbar-row">
              <span class="jp-main" style="font-size:16px;">${renderFuriganaHtml(ex.jp)}</span>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
            </div>
            ${ex.romaji ? `<div class="romaji">${escapeHtml(ex.romaji)}</div>` : ""}
            <div class="stat-lbl">${escapeHtml(ex.arti || "")}</div>
          </div>
        `
      )
      .join("");
    return `
      <div class="kanji-char" style="font-size:48px;">${escapeHtml(cur.kanji)}</div>
      <div class="stat-lbl" style="margin-top:6px;">On: ${escapeHtml(cur.on || "—")} · Kun: ${escapeHtml(cur.kun || "—")}</div>
      ${fullRows}
    `;
  }

  async function mountActiveKanjiWriter(autoAnimate = false) {
    clearKanjiWriteAutoNextTimer();
    const stageEl = $("kanjiWriteStage");
    const ses = state.kanjiWriteSession;
    if (!stageEl || !ses || ses.finished) {
      activeWriterInstance = null;
      return;
    }
    const cur = ses.deck[ses.idx];
    if (!cur) return;
    const renderToken = (state.kanjiWriteRenderToken = (state.kanjiWriteRenderToken || 0) + 1);
    stageEl.innerHTML = `<div class="stat-lbl">Memuat data goresan ${ses.practiceMode === "test" && !ses.charCompleted ? "kanji target" : escapeHtml(cur.kanji)}...</div>`;
    try {
      const assets = await ensureKanjiWriterAssets({ basePath: "." });
      if ((state.kanjiWriteRenderToken || 0) !== renderToken || !$("kanjiWriteStage")) return;
      const charData = assets.strokes[cur.kanji];
      if (!charData) {
        stageEl.innerHTML = `<div class="trap-box">Data goresan untuk 「${escapeHtml(cur.kanji)}」 tidak tersedia offline.</div>`;
        return;
      }
      const isTest = ses.practiceMode === "test";
      const strokeTotal = charData?.strokes?.length || 0;
      const writer = createStrokeWriterSession(stageEl, cur.kanji, charData, {
        size: 250,
        showOutline: isTest ? false : state.kanjiWriteShowOutline,
        leniency: Number(state.kanjiWriteLeniency) || 1.3,
        showHintAfterMisses: 3
      });
      activeWriterInstance = writer;
      if (!writer) return;
      const liveEl = $("kanjiWriteLiveStatus");
      if (liveEl && !ses.charCompleted) {
        liveEl.textContent = isTest
          ? `⚡ Uji Tulis Terkunci (${strokeTotal} goresan resmi) · Tulis dari ingatan (3× salah baru petunjuk).`
          : `✍️ ${strokeTotal} goresan resmi · Tulis "${cur.kanji}" sesuai urutan goresan.`;
      }
      if (autoAnimate && (!isTest || ses.charCompleted)) {
        writer.animateCharacter({
          onComplete: () => {
            if ((state.kanjiWriteRenderToken || 0) === renderToken) {
              writer.quiz(buildQuizHandlers(cur, ses, charData, renderToken));
            }
          }
        });
      } else {
        writer.quiz(buildQuizHandlers(cur, ses, charData, renderToken));
      }
    } catch (err) {
      if ($("kanjiWriteStage")) {
        $("kanjiWriteStage").innerHTML = `<div class="trap-box">Gagal memuat hanzi-writer offline: ${escapeHtml(err?.message || "Unknown")}</div>`;
      }
    }
  }

  function buildQuizHandlers(cur, ses, charData, renderToken = state.kanjiWriteRenderToken) {
    return {
      onMistake: () => {
        ses.mistakes = (ses.mistakes || 0) + 1;
        const msgEl = $("kanjiWriteLiveStatus");
        if (msgEl) {
          msgEl.textContent = ses.mistakes >= 3
            ? `💡 Salah ${ses.mistakes}× — petunjuk arah goresan ditampilkan!`
            : `✕ Goresan kurang tepat (${ses.mistakes}/3 menuju petunjuk).`;
        }
      },
      onCorrectStroke: (sd) => {
        if ((state.kanjiWriteRenderToken || 0) !== renderToken) return;
        const total = charData?.strokes?.length || ((sd.strokeNum || 0) + (sd.strokesRemaining || 0) + 1);
        const msgEl = $("kanjiWriteLiveStatus");
        if (msgEl) {
          msgEl.textContent = `✓ Goresan ${(sd.strokeNum || 0) + 1}/${total} tepat! Lanjutkan...`;
        }
      },
      onComplete: () => {
        if ((state.kanjiWriteRenderToken || 0) !== renderToken) return;
        ses.charCompleted = true;
        ses.passedCount = (ses.passedCount || 0) + 1;
        const prof = getActiveProfile();
        const res = recordKanjiWriteProgress(prof, cur.kanji, ses.mistakes || 0);
        const strokeLen = charData?.strokes?.length || 0;
        const strokeNote = strokeLen ? `${strokeLen} goresan · ` : "";
        if (ses.practiceMode === "hafalan" && (ses.mistakes || 0) >= 3) {
          queueRequeueItem(ses.deck, ses.idx, cur, 2);
          state.kanjiWriteStatus = `✅ ${cur.kanji} selesai (${strokeNote}salah ${ses.mistakes}×, dijadwalkan ulang +2 langkah · ≤1 salah untuk ✓ Dikuasai).`;
        } else if (res?.mastered) {
          state.kanjiWriteStatus = `🎉 Mantap! ${cur.kanji} dikuasai (${strokeNote}salah ${ses.mistakes || 0}×)!`;
        } else {
          state.kanjiWriteStatus = `✅ ${cur.kanji} selesai (${strokeNote}salah ${ses.mistakes || 0}× · ≤1 salah untuk tanda ✓ Dikuasai).`;
        }
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        const msgEl = $("kanjiWriteLiveStatus");
        if (msgEl) msgEl.textContent = state.kanjiWriteStatus;
        if (ses.practiceMode === "test") {
          const revealEl = $("kanjiWriteRevealBox");
          if (revealEl) revealEl.innerHTML = renderKanjiWriteRevealHtml(cur, true, true);
        }
        if (res?.mastered) {
          document.querySelectorAll(`[data-kw-jump-char="${cur.kanji}"]`).forEach((btn) => {
            btn.classList.add("is-mastered");
            if (!btn.textContent.includes("✓")) btn.textContent = `${cur.kanji}✓`;
          });
        }
        const nextBtn = $("btnKanjiWriteNext");
        if (nextBtn) nextBtn.disabled = false;
        if (state.kanjiWriteAutoNext && (sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length)) {
          clearKanjiWriteAutoNextTimer();
          state.kanjiWriteAutoNextTimer = setTimeout(() => {
            if ((state.kanjiWriteRenderToken || 0) !== renderToken || !state.kanjiWriteSession || state.kanjiWriteSession.finished) return;
            if (state.view === "kanji" && state.kanjiViewMode === "write") {
              advanceKanjiWriteCard(1);
            }
          }, 750);
        }
      }
    };
  }

  function renderKanjiWriteSubView(profile) {
    const isCoreMode = state.kanjiWriteMode === "core_playlist";
    const isLockedSetup = state.kanjiWritePracticeMode === "test";
    const coreRawTagged = tagCoreN4KanjiEntries(window.MNN_N4_KANJI || []);
    const coreUniqueChars = new Set(coreRawTagged.map((k) => k.kanji));
    const kwMap = profile.kanjiWrite || {};
    const coreMasteredCount = [...coreUniqueChars].filter((ch) => kwMap[ch]?.mastered).length;
    const totalTrainedCount = Object.keys(kwMap).length;
    const pool = getKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs);
    const availPool = pool.filter((k) => k.hasStroke !== false);
    const selectedSet = new Set(state.kanjiWriteSelected || []);
    const targetItems = isCoreMode ? availPool : selectedSet.size > 0 ? availPool.filter((k) => selectedSet.has(k.kanji)) : availPool;
    const ses = state.kanjiWriteSession;
    const coreBabOptions = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .map((b) => `<option value="${b}" ${String(state.kanjiWriteCoreBab) === String(b) ? "selected" : ""}>Bab ${b} (10 Kanji Inti)</option>`)
      .join("");
    const coreCatMeta = [
      { id: "all", label: "📚 Semua" },
      { id: "kerja", label: "⚡ Kerja" },
      { id: "benda", label: "📦 Benda" },
      { id: "sifat", label: "🎨 Sifat" },
      { id: "lain", label: "🧭 Lainnya" },
      { id: "on_only", label: "📖 On-Only" },
      { id: "lintas_bab", label: "🔁 Lintas-Bab" }
    ];
    const coreBabPoolAllCats = buildCoreN4KanjiWritePlaylist(coreRawTagged, state.kanjiWriteCoreBab, null);

    const subHeader = `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <div>
            <div class="pill-row" style="margin-bottom:4px;">
              <span class="edition-pill">✍️ Koreksi Goresan &amp; Kuis Tulis Kanji Offline</span>
              <span class="edition-pill mastery-pill">✅ Dikuasai: ${coreMasteredCount}/${coreUniqueChars.size} Kanji Inti (≤1 salah)</span>
              <span class="edition-pill">Terlatih: ${totalTrainedCount}</span>
            </div>
            <h2 style="margin-top:4px;">${isCoreMode ? "Playlist Kanji Inti N4 (250 Dek, Core Only · 0 Non-Core)" : "Pilih Sumber Kanji, Bab, Karakter, Toleransi & Loop"}</h2>
          </div>
          <div class="filter-chips" role="group" aria-label="Mode Playlist Kanji Writer">
            <button type="button" class="filter-chip ${isCoreMode ? "is-active" : ""}" data-kw-mode="core_playlist">🎯 Core Only (250 Inti N4)</button>
            <button type="button" class="filter-chip ${!isCoreMode ? "is-active" : ""}" data-kw-mode="per_bab">📚 Per-Bab (Kosakata Bab 26–50)</button>
          </div>
        </div>

        ${
          isCoreMode
            ? `<div class="toolbar-row">
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  <label class="stat-lbl" for="selectKwCoreBab"><strong>Filter Core Playlist:</strong></label>
                  <select id="selectKwCoreBab" class="search-input" style="flex:0 0 auto;min-width:210px;">
                    <option value="all" ${state.kanjiWriteCoreBab === "all" ? "selected" : ""}>Semua Core (250 Entri · Bab 26–50)</option>
                    ${coreBabOptions}
                  </select>
                  <span class="edition-pill">${availPool.length} Kanji Core siap ditulis (0 non-core)</span>
                </div>
                <label class="stat-lbl" style="display:inline-flex;gap:6px;align-items:center;cursor:pointer;">
                  <input type="checkbox" id="chkKwAutoNext" ${state.kanjiWriteAutoNext ? "checked" : ""}>
                  Auto-lanjut (750ms) setelah selesai
                </label>
              </div>
              <div class="filter-chips" role="group" aria-label="Filter Kategori Core Playlist">
                <span class="stat-lbl" style="align-self:center;">Kategori:</span>
                ${coreCatMeta.map((c) => {
                  const cnt = coreBabPoolAllCats.filter((k) => matchesN4KanjiCategory(k, c.id)).length;
                  return `<button type="button" class="filter-chip ${(state.kanjiWriteCoreCat || "all") === c.id ? "is-active" : ""}" data-kw-core-cat="${c.id}">${escapeHtml(c.label)} (${cnt})</button>`;
                }).join("")}
              </div>
              ${
                !isLockedSetup
                  ? `<div>
                      <div class="stat-lbl" style="margin-bottom:6px;"><strong>Daftar Core Playlist (Klik huruf untuk langsung berlatih · ✓ = ≤1 salah):</strong></div>
                      <div class="kw-char-picker">
                        ${availPool.map((k, idx) => {
                          const prog = kwMap[k.kanji];
                          const isMast = Boolean(prog?.mastered);
                          return `<button type="button" class="kw-char-chip ${isMast ? "is-mastered" : prog ? "is-done" : ""}" data-kw-core-start-idx="${idx}" data-kw-jump-char="${escapeHtml(k.kanji)}" title="Bab ${k.bab}: ${escapeHtml(k.arti || "")}">${escapeHtml(k.kanji)}${isMast ? "✓" : prog ? `<sup>${prog.attempts}×</sup>` : ""}</button>`;
                        }).join("")}
                      </div>
                    </div>`
                  : `<div class="trap-box kw-locked-banner">🔒 Daftar huruf Core Playlist disembunyikan di Mode Uji Tulis Terkunci agar tidak jadi contekan. Klik <strong>Mulai Uji Tulis</strong> di bawah.</div>`
              }`
            : `<div class="toolbar-row">
                <span class="stat-lbl"><strong>Sumber Per-Bab:</strong></span>
                <div class="filter-chips">
                  <button type="button" class="filter-chip ${state.kanjiWriteDataset === "dek" ? "is-active" : ""}" data-kw-dataset="dek">📘 250 Dek Kanji</button>
                  <button type="button" class="filter-chip ${state.kanjiWriteDataset === "kotoba" ? "is-active" : ""}" data-kw-dataset="kotoba">🔤 Kanji Kotoba N4 (663)</button>
                </div>
              </div>
              <div>
                <div class="toolbar-row" style="margin-bottom:6px;">
                  <span class="stat-lbl"><strong>1. Pilih Bab (${state.kanjiWriteBabs.length}/25 dipilih):</strong></span>
                  <div class="filter-chips">
                    <button type="button" class="filter-chip" data-kw-bab-preset="all">Semua 25 Bab</button>
                    <button type="button" class="filter-chip" data-kw-bab-preset="26-30">26–30</button>
                    <button type="button" class="filter-chip" data-kw-bab-preset="31-35">31–35</button>
                    <button type="button" class="filter-chip" data-kw-bab-preset="36-40">36–40</button>
                    <button type="button" class="filter-chip" data-kw-bab-preset="41-45">41–45</button>
                    <button type="button" class="filter-chip" data-kw-bab-preset="46-50">46–50</button>
                  </div>
                </div>
                <div class="filter-chips">
                  ${Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => {
                    const on = state.kanjiWriteBabs.includes(b);
                    return `<button type="button" class="filter-chip ${on ? "is-active" : ""}" data-kw-bab="${b}">${b}</button>`;
                  }).join("")}
                </div>
              </div>
              <div>
                <div class="toolbar-row" style="margin-bottom:6px;">
                  <span class="stat-lbl"><strong>2. Multi-Pilih Kanji Satuan (${selectedSet.size ? `${selectedSet.size} dipilih` : `Semua ${availPool.length} karakter Bab`}):</strong></span>
                  <div class="filter-chips">
                    <button type="button" class="filter-chip" id="btnKwSelectAll">Pilih Semua Bab Ini</button>
                    <button type="button" class="filter-chip" id="btnKwClearChars">Reset (Pakai Semua)</button>
                  </div>
                </div>
                ${
                  state.kanjiWriteDataset === "kotoba"
                    ? (() => {
                        const strokesMap = window.MNN_N4_KANJI_STROKES || {};
                        const wantedSet = new Set((state.kanjiWriteBabs || []).map(Number));
                        const words = [];
                        for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
                          if (!wantedSet.has(b)) continue;
                          words.push(...getKotobaRawByBab(b));
                        }
                        const wordGroups = buildKotobaKanjiWriteWordGroups(words, Object.keys(strokesMap).length ? strokesMap : null);
                        return `
                          <div class="kw-word-grid">
                            ${wordGroups
                              .map(
                                (w) => `
                              <div class="kw-word-card">
                                <div class="jp-main" style="font-size:15px;">${renderFuriganaHtml(w.kanji)}</div>
                                <div class="stat-lbl">${escapeHtml(w.kana)}${w.romaji ? ` · ${escapeHtml(w.romaji)}` : ""}</div>
                                <div class="stat-lbl" style="font-weight:600;color:var(--color-ink);">${escapeHtml(w.arti)}</div>
                                <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;">
                                  ${w.chars
                                    .map((ch) => {
                                      const on = selectedSet.has(ch);
                                      const prog = kwMap[ch];
                                      const isMast = Boolean(prog?.mastered);
                                      return `<button type="button" class="kw-char-chip ${on ? "is-active" : ""} ${isMast ? "is-mastered" : prog ? "is-done" : ""}" data-kw-char="${escapeHtml(ch)}" data-kw-jump-char="${escapeHtml(ch)}" title="Bab ${w.bab}: ${escapeHtml(w.arti)}">${escapeHtml(ch)}${isMast ? "✓" : prog ? `<sup>${prog.attempts}×</sup>` : ""}</button>`;
                                    })
                                    .join("")}
                                </div>
                              </div>`
                              )
                              .join("")}
                          </div>`;
                      })()
                    : `<div class="kw-char-picker">
                        ${availPool.map((k) => {
                          const on = selectedSet.has(k.kanji);
                          const prog = kwMap[k.kanji];
                          const isMast = Boolean(prog?.mastered);
                          return `<button type="button" class="kw-char-chip ${on ? "is-active" : ""} ${isMast ? "is-mastered" : prog ? "is-done" : ""}" data-kw-char="${escapeHtml(k.kanji)}" data-kw-jump-char="${escapeHtml(k.kanji)}" title="${escapeHtml(k.arti || "")}">${escapeHtml(k.kanji)}${isMast ? "✓" : prog ? `<sup>${prog.attempts}×</sup>` : ""}</button>`;
                        }).join("")}
                      </div>`
                }
              </div>`
        }

        <div class="toolbar-row">
          <div class="filter-chips" style="align-items:center;">
            <span class="stat-lbl">Mode:</span>
            <button type="button" class="filter-chip ${!isLockedSetup ? "is-active" : ""}" data-kw-pmode="hafalan">📖 Mode Hafalan (Outline, Demo &amp; Ulang)</button>
            <button type="button" class="filter-chip ${isLockedSetup ? "is-active" : ""}" data-kw-pmode="test">🔒 Mode Uji Tulis Terkunci (Tanpa Contekan)</button>
            <button type="button" class="filter-chip ${Number(state.kanjiWriteLeniency) === 1.3 ? "is-active" : ""}" data-kw-leniency="1.3">Toleransi 1.3</button>
            <button type="button" class="filter-chip ${Number(state.kanjiWriteLeniency) === 1.0 ? "is-active" : ""}" data-kw-leniency="1.0">Ketat 1.0</button>
          </div>
          <div class="filter-chips" style="align-items:center;">
            <span class="stat-lbl">Urutan:</span>
            <button type="button" class="filter-chip ${state.kanjiWriteOrder === "ordered" ? "is-active" : ""}" data-kw-order="ordered">📋 Berurutan</button>
            <button type="button" class="filter-chip ${state.kanjiWriteOrder === "shuffle" ? "is-active" : ""}" data-kw-order="shuffle">🔀 Acak</button>
            ${
              isLockedSetup
                ? `<span class="edition-pill">🔒 Terkunci 1× Ujian</span>`
                : `<span class="stat-lbl">🔁 Loop:</span>
                   ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="filter-chip ${Number(state.kanjiWriteLoop) === v ? "is-active" : ""}" data-kw-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
                   <input type="number" id="inputKwCustomLoop" class="search-input" min="1" max="20" value="${state.kanjiWriteCustomLoop}" style="width:68px;min-width:68px;">
                   <button type="button" class="filter-chip" id="btnApplyKwCustomLoop">Set</button>`
            }
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiWrite" ${targetItems.length === 0 ? "disabled" : ""}>${isLockedSetup ? "🔒 Mulai Uji Tulis" : "✍️ Mulai Hafalan Tulis"} (${targetItems.length})</button>
          </div>
        </div>
        ${state.kanjiWriteStatus && !ses ? `<div class="trap-box">${escapeHtml(state.kanjiWriteStatus)}</div>` : ""}
      </section>
    `;

    if (!ses) return subHeader;

    if (ses.finished) {
      return `
        ${subHeader}
        <section class="hero-card">
          <div class="pill-row"><span class="edition-pill">Sesi Menulis Kanji Selesai</span></div>
          <h2 class="page-title">🎉 ${ses.passedCount || 0} / ${ses.deck.length} Kanji Ditulis dengan Benar!</h2>
          <p class="page-lead">Progres tulisan &amp; riwayat sesi sudah tersimpan ke profil N4.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnRestartKanjiWrite">Ulangi Sesi Tulis</button>
            <button type="button" class="pill-btn" id="btnCloseKanjiWrite">Tutup Canvas</button>
          </div>
        </section>
      `;
    }

    const cur = ses.deck[ses.idx];
    const isTest = ses.practiceMode === "test";
    const prog = kwMap[cur.kanji];
    return `
      <section class="block-card kanji-write-shell">
        <div class="toolbar-row">
          <div class="pill-row" style="margin:0;">
            <span class="edition-pill">Kartu ${ses.idx + 1} / ${sanitizeLoopTarget(ses.loopTarget) === 0 ? `♾️ (Putaran #${ses.round || 1})` : ses.deck.length}</span>
            <span class="edition-pill">Bab ${cur.bab} · ${isTest ? "🔒 Uji Tulis Terkunci" : "📖 Mode Hafalan"}</span>
            <span class="edition-pill">${ses.order === "shuffle" ? "🔀 Acak" : "📋 Berurutan"}</span>
            <span class="edition-pill">Toleransi ${state.kanjiWriteLeniency} · 3× Salah Auto Hint</span>
            ${prog?.mastered ? `<span class="edition-pill mastery-pill">✓ Dikuasai (${prog.attempts}×)</span>` : prog ? `<span class="edition-pill">Terlatih ${prog.attempts}×</span>` : ""}
          </div>
          <button type="button" class="pill-btn" id="btnCloseKanjiWrite">Tutup Canvas</button>
        </div>

        <div class="kanji-write-grid">
          <div class="kanji-write-canvas-col">
            <div id="kanjiWriteStage" class="kanji-write-stage"></div>
            <div class="stat-lbl" id="kanjiWriteLiveStatus">${escapeHtml(state.kanjiWriteStatus || "Tulis goresan di dalam kotak. Salah 3× memunculkan petunjuk otomatis.")}</div>
            <div class="filter-chips" style="justify-content:center;">
              ${!isTest || ses.charCompleted ? `<button type="button" class="pill-btn" id="btnKwDemo">👁️ Contoh Goresan</button>` : ""}
              <button type="button" class="pill-btn" id="btnKwClear">🧽 Ulangi Huruf Ini</button>
              ${!isTest ? `<button type="button" class="filter-chip ${state.kanjiWriteShowOutline ? "is-active" : ""}" id="btnKwToggleOutline">${state.kanjiWriteShowOutline ? "Outline: ON" : "Outline: OFF"}</button>` : ""}
            </div>
          </div>
          <div class="kanji-write-info-col">
            <div style="font-size:14px;color:var(--color-ink-muted);">Arti &amp; Target Menulis:</div>
            <div style="font-size:24px;font-weight:800;margin:4px 0;">${escapeHtml(cur.arti || "Kanji N4")}</div>
            <div id="kanjiWriteRevealBox">${renderKanjiWriteRevealHtml(cur, isTest, Boolean(ses.charCompleted))}</div>
            <div class="toolbar-row" style="margin-top:14px;">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="pill-btn" id="btnKwPrev" ${ses.idx <= 0 ? "disabled" : ""}>◀ Sebelumnya</button>
                <label class="stat-lbl" style="display:inline-flex;gap:6px;align-items:center;cursor:pointer;">
                  <input type="checkbox" id="chkKwAutoNext" ${state.kanjiWriteAutoNext ? "checked" : ""}>
                  Auto-lanjut 750ms
                </label>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="pill-btn" id="btnKanjiWriteSkip">Lewati →</button>
                <button type="button" class="pill-btn pill-btn-accent" id="btnKanjiWriteNext" ${!ses.charCompleted ? "disabled" : ""}>${
                  sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length ? "Berikutnya ▶" : "Selesaikan Sesi ✓"
                }</button>
              </div>
            </div>
          </div>
        </div>
        ${
          !isTest
            ? `<div style="margin-top:12px;">
                <div class="stat-lbl" style="margin-bottom:6px;"><strong>Loncat Cepat Daftar Playlist (${ses.deck.length} kartu · ✓ = Dikuasai):</strong></div>
                <div class="kw-char-picker">
                  ${ses.deck.map((item, di) => {
                    const p = kwMap[item.kanji];
                    const isMast = Boolean(p?.mastered);
                    return `<button type="button" class="kw-char-chip ${di === ses.idx ? "is-active" : ""} ${isMast ? "is-mastered" : p ? "is-done" : ""}" data-kw-jump-idx="${di}" data-kw-jump-char="${escapeHtml(item.kanji)}" title="#${di + 1} Bab ${item.bab}: ${escapeHtml(item.arti || "")}">${escapeHtml(item.kanji)}${isMast ? "✓" : ""}</button>`;
                  }).join("")}
                </div>
              </div>`
            : `<div class="trap-box kw-locked-banner" style="margin-top:10px;">🔒 Daftar loncat playlist disembunyikan selama Uji Tulis Terkunci.</div>`
        }
      </section>
    `;
  }

  function renderKanjiDrillSubView() {
    const all = window.MNN_N4_KANJI || [];
    const wantedBabs = new Set((state.kanjiDrillBabs || []).map(Number));
    const pool = wantedBabs.size === 0 ? [] : all.filter((k) => wantedBabs.has(Number(k.bab)));
    const ses = state.kanjiDrillSession;

    const picker = `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <div>
            <span class="edition-pill">🎯 Core Only (250 Inti N4) · Multi-Bab · Urutan / Acak · Mode Hafalan &amp; Terkunci</span>
            <h2 style="margin-top:6px;">Pilih Arah Uji Kanji, Bab Target, &amp; Mode</h2>
          </div>
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-kd-bab-preset="all">Semua 25 Bab</button>
            <button type="button" class="filter-chip" data-kd-bab-preset="26-37">26–37</button>
            <button type="button" class="filter-chip" data-kd-bab-preset="38-50">38–50</button>
          </div>
        </div>
        <div class="filter-chips">
          ${Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => `<button type="button" class="filter-chip ${state.kanjiDrillBabs.includes(b) ? "is-active" : ""}" data-kd-bab="${b}">${b}</button>`).join("")}
        </div>
        <div class="toolbar-row">
          <div class="filter-chips">
            <button type="button" class="filter-chip ${state.kanjiDrillMode === "kanji2arti" ? "is-active" : ""}" data-kd-mode="kanji2arti">Kanji → Arti</button>
            <button type="button" class="filter-chip ${state.kanjiDrillMode === "kanji2read" ? "is-active" : ""}" data-kd-mode="kanji2read">Kanji → On/Kun</button>
            <button type="button" class="filter-chip ${state.kanjiDrillMode === "arti2kanji" ? "is-active" : ""}" data-kd-mode="arti2kanji">Arti → Kanji</button>
          </div>
          <div class="filter-chips" style="align-items:center;">
            <span class="stat-lbl">Urutan:</span>
            <button type="button" class="filter-chip ${state.kanjiDrillOrder === "ordered" ? "is-active" : ""}" data-kd-order="ordered">📋 Berurutan</button>
            <button type="button" class="filter-chip ${state.kanjiDrillOrder === "shuffle" ? "is-active" : ""}" data-kd-order="shuffle">🔀 Acak</button>
            ${
              state.kanjiDrillHideClue
                ? `<span class="edition-pill">🔒 1× Ujian</span>`
                : `<span class="stat-lbl">🔁 Loop:</span>
                   ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="filter-chip ${Number(state.kanjiDrillLoop) === v ? "is-active" : ""}" data-kd-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
                   <input type="number" id="inputKdCustomLoop" class="search-input" min="1" max="20" value="${state.kanjiDrillCustomLoop}" style="width:68px;min-width:68px;">
                   <button type="button" class="filter-chip" id="btnApplyKdCustomLoop">Set</button>`
            }
            <button type="button" class="filter-chip ${state.kanjiDrillHideClue ? "is-active" : ""}" id="btnKdToggleClue">${state.kanjiDrillHideClue ? "🔒 Uji Terkunci (Tanpa Klu)" : "📖 Hafalan (Ada Klu + Ulang)"}</button>
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiDrill" ${pool.length === 0 ? "disabled" : ""}>Mulai Drill (${pool.length} Kanji)</button>
          </div>
        </div>
      </section>
    `;

    if (!ses) return picker;
    if (ses.finished) {
      const pct = ses.deck.length ? Math.round(((ses.correctCount || 0) / ses.deck.length) * 100) : 0;
      return `
        <section class="hero-card">
          <h2 class="page-title">Skor Drill Kanji: ${pct}% (${ses.correctCount || 0}/${ses.deck.length})</h2>
          <div style="display:flex;gap:8px;margin-top:12px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiDrill">Ulangi Drill</button>
            <button type="button" class="pill-btn" id="btnResetKanjiDrill">Kembali</button>
          </div>
        </section>
      `;
    }

    const q = ses.currentQ;
    const picked = ses.picked;
    const done = picked !== undefined;
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <span class="edition-pill">Kartu ${ses.idx + 1} / ${sanitizeLoopTarget(ses.loopTarget) === 0 ? `♾️ (Putaran #${ses.round || 1})` : ses.deck.length} · Bab ${q.item.bab}</span>
          <button type="button" class="pill-btn" id="btnResetKanjiDrill">Keluar</button>
        </div>
        <div class="jp-main" style="font-size:22px;">${escapeHtml(q.prompt)}</div>
        ${q.sub ? `<div class="stat-lbl">${escapeHtml(q.sub)}</div>` : ""}
        <div class="quiz-opt-list">
          ${q.options.map((opt, idx) => {
            let cls = "quiz-opt-btn";
            if (done) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-kd-opt="${idx}" ${done ? "disabled" : ""}><span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt.jp)}</span></button>`;
          }).join("")}
        </div>
        ${done ? renderQuestionExplainBox(q, picked, { showRomaji: false }) : ""}
        ${done ? `<div style="margin-top:8px;"><button type="button" class="pill-btn pill-btn-accent" id="btnNextKanjiDrill">${sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length ? "Soal Berikutnya →" : "Selesaikan & Simpan"}</button></div>` : ""}
      </section>
    `;
  }

  let _cachedCombinedKanji = null;
  function getCombinedN4KanjiCatalogMemo() {
    if (_cachedCombinedKanji && _cachedCombinedKanji.length > 0) return _cachedCombinedKanji;
    _cachedCombinedKanji = buildCombinedN4KanjiCatalog(window.MNN_N4_KANJI || [], getAllKotobaByBabMap());
    return _cachedCombinedKanji;
  }

  function renderKanjiView() {
    const coreKanji = window.MNN_N4_KANJI || [];
    const combinedKanji = getCombinedN4KanjiCatalogMemo();
    const isKotobaDataset = state.kanjiDataset === "kotoba";
    const all = isKotobaDataset ? combinedKanji : combinedKanji.filter((k) => k.isCore !== false);
    const profile = getActiveProfile();
    const scopeKey = `${state.kanjiDataset === "kotoba" ? "allk_" : ""}${state.kanjiFilterBab === "all" ? "all" : `bab_${state.kanjiFilterBab}`}`;
    const bestKanji = profile.kanji?.[scopeKey];
    const krMasteredCount = Object.values(profile.kanjiRead || {}).filter((v) => v?.mastered).length;
    const kwCount = Object.keys(profile.kanjiWrite || {}).length;

    const modeSwitcher = `
      <div class="tab-strip" style="margin-top:12px;">
        <button type="button" class="tab-btn ${state.kanjiViewMode === "deck" ? "is-active" : ""}" data-kanji-view-mode="deck">🃏 Deck &amp; Kuis Kanji (${all.length})</button>
        <button type="button" class="tab-btn ${state.kanjiViewMode === "write" ? "is-active" : ""}" data-kanji-view-mode="write">✍️ Tulis Goresan Kanji Offline (${kwCount} terlatih)</button>
        <button type="button" class="tab-btn ${state.kanjiViewMode === "drill" ? "is-active" : ""}" data-kanji-view-mode="drill">⚡ Drill Kanji Multi-Loop</button>
      </div>
    `;

    if (state.kanjiViewMode === "write") {
      return `
        <section class="hero-card">
          <div class="pill-row"><span class="edition-pill">Offline Stroke Correction · 663 Kanji N4 Tersedia</span></div>
          <h1 class="page-title">✍️ Latihan &amp; Kuis Menulis Kanji N4</h1>
          ${modeSwitcher}
        </section>
        ${renderKanjiWriteSubView(profile)}
      `;
    }

    if (state.kanjiViewMode === "drill") {
      return `
        <section class="hero-card">
          <div class="pill-row"><span class="edition-pill">Multi-Pilih Bab · Loop 1×..N× / ♾️</span></div>
          <h1 class="page-title">⚡ Drill Kanji N4 Fleksibel</h1>
          ${modeSwitcher}
        </section>
        ${renderKanjiDrillSubView()}
      `;
    }

    if (state.kanjiQuizSession) {
      const kq = state.kanjiQuizSession;
      if (kq.finished) {
        const initTotal = Math.max(1, kq.initialTotal || kq.questions.length);
        const firstTry = kq.firstTryCorrect !== undefined
          ? kq.firstTryCorrect
          : kq.questions.filter((q, i) => kq.answers[i] === q.answer).length;
        const pct = Math.round((firstTry / initTotal) * 100);
        const wrongCount = Array.isArray(kq.wrongItems) ? kq.wrongItems.length : 0;
        const gradCount = Number(kq.graduatedCount) || 0;
        const isLockedRes = kq.playMode === "locked";
        return `
          <section class="hero-card">
            <div class="pill-row">
              <span class="edition-pill">Kuis Kanji Selesai · ${escapeHtml(scopeKey)}</span>
              <span class="edition-pill">${isLockedRes ? "🔒 Uji Terkunci" : "📖 Mode Hafalan"}</span>
              <span class="edition-pill">${kq.order === "ordered" ? "📋 Berurutan" : "🔀 Acak"}</span>
            </div>
            <h1 class="page-title">Skor Awal: ${pct}% (${firstTry}/${initTotal})</h1>
            <p class="page-lead">${
              wrongCount > 0
                ? `${wrongCount} kanji sempat salah${gradCount > 0 ? ` · <strong>${gradCount}</strong> berhasil matang (2× benar beruntun)` : ""} — klik Latih Ulang di bawah.`
                : "Semua kanji di sesi ini terjawab benar di percobaan pertama!"
            }</p>
            <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
              ${wrongCount > 0 ? `<button type="button" class="pill-btn pill-btn-accent" id="btnKanjiQuizRetryWrong">🔁 Latih Ulang ${wrongCount} Kanji Salah</button>` : ""}
              <button type="button" class="pill-btn ${wrongCount > 0 ? "" : "pill-btn-accent"}" id="btnStartKanjiQuiz">Ulangi Kuis Kanji</button>
              <button type="button" class="pill-btn" id="btnCloseKanjiQuiz">Kembali ke Deck Kanji</button>
            </div>
          </section>
        `;
      }
      const q = kq.questions[kq.idx];
      const res = kq.results?.[kq.idx] || null;
      const picked = res ? res.pickedIdx : kq.answers[kq.idx];
      const done = Boolean(res) || picked !== undefined;
      const isOk = res ? res.ok : picked === q.answer;
      const isInputQ = q.qFormat === "input";
      const isLockedQ = kq.playMode === "locked";
      const modeLabelMap = { meaning: "Arti", read: "Bacaan", jukugo: "Jukugo/Kata", mix: "Campur" };
      const isSingleKanjiPrompt = Array.from(String(q.prompt || q.kanji || "")).length <= 2;
      const inputPlaceholder = q.mode === "meaning"
        ? "Ketik arti bahasa Indonesia..."
        : "Ketik bacaan Hiragana / Romaji...";
      return `
        <section class="block-card">
          <div class="toolbar-row" style="margin-bottom:10px;">
            <div class="pill-row" style="margin:0;">
              <span class="edition-pill">Kuis Kanji ${kq.idx + 1} / ${kq.questions.length} · Bab ${q.bab} · ${escapeHtml(modeLabelMap[q.mode] || "Kuis")}</span>
              <span class="edition-pill">${isLockedQ ? "🔒 Uji Terkunci" : "📖 Hafalan"}</span>
              ${q._retryConfirm ? `<span class="edition-pill mastery-pill">🔁 Konfirmasi Matang (2/2)</span>` : q._requeued ? `<span class="edition-pill" style="background:var(--zone-amber-bg);color:var(--zone-amber-fg);">🔁 Diulang (Hafalan)</span>` : ""}
            </div>
            <button type="button" class="pill-btn" id="btnCloseKanjiQuiz">Keluar</button>
          </div>
          <div style="text-align:center;padding:10px 0;">
            <span class="kanji-char" style="font-size:${isSingleKanjiPrompt ? "64px" : "36px"};">${escapeHtml(q.prompt || q.kanji)}</span>
            ${q.sub ? `<div class="stat-lbl" style="margin-top:6px;">${escapeHtml(q.sub)}</div>` : ""}
            ${(done || (!isLockedQ && q.speakText)) && q.mode !== "read" ? `<div style="margin-top:6px;"><button type="button" class="pill-btn" data-speak="${escapeHtml(q.speakText || q.kanji)}">🔊</button></div>` : ""}
            ${done && q.example ? `<div style="margin-top:6px;" class="jp-main">${renderFuriganaHtml(q.example.jp)} <button type="button" class="pill-btn" data-speak="${escapeHtml(q.example.jp)}">🔊</button></div>` : ""}
          </div>
          ${
            isInputQ
              ? `<form id="kanjiQuizInputForm" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                   <input type="text" id="kanjiQuizTextInput" class="search-input" style="flex:1;min-width:200px;" placeholder="${escapeHtml(inputPlaceholder)}" value="${escapeHtml(done ? (res?.inputText || "") : (state.kanjiQuizInput || ""))}" ${done ? "disabled" : ""} autocomplete="off">
                   <button type="submit" class="pill-btn pill-btn-accent" ${done ? "disabled" : ""}>Cek Jawaban</button>
                 </form>`
              : `<div class="quiz-opt-list">
                   ${q.options.map((opt, idx) => {
                     let cls = "quiz-opt-btn";
                     if (done) {
                       if (idx === q.answer) cls += " is-correct";
                       else if (idx === picked) cls += " is-wrong";
                     }
                     return `<button type="button" class="${cls}" data-kanji-opt="${idx}" ${done ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
                   }).join("")}
                 </div>`
          }
          ${done ? `<div class="trap-box" style="margin-top:10px;"><strong>${isOk ? "✓ Tepat!" : `✕ Kurang tepat · Jawaban: ${escapeHtml(q.displayAnswer || q.options[q.answer]?.text || "")}`}</strong>${kq.lastRetryMsg ? `<div style="margin-top:4px;font-weight:700;">${escapeHtml(kq.lastRetryMsg)}</div>` : ""}<div style="margin-top:4px;">${renderFuriganaHtml(q.explain)}</div></div>` : ""}
          ${done ? `<div style="margin-top:12px;"><button type="button" class="pill-btn pill-btn-accent" id="btnNextKanjiQuiz">${kq.idx + 1 < kq.questions.length ? "Soal Berikutnya →" : "Selesai & Simpan Skor"}</button></div>` : ""}
        </section>
      `;
    }

    const q = state.kanjiSearch.trim().toLowerCase();
    const catFilter = state.kanjiCategory || "all";
    const matchesCat = (k, c) => matchesN4KanjiCategory(k, c);
    const catMeta = [
      { id: "all", label: "📚 Semua" },
      { id: "kerja", label: "⚡ Kata Kerja" },
      { id: "benda", label: "📦 Kata Benda" },
      { id: "sifat", label: "🎨 Kata Sifat" },
      { id: "lain", label: "🧭 Lainnya" },
      { id: "on_only", label: "📖 Khusus On/Jukugo" },
      { id: "lintas_bab", label: "🔁 Lintas-Bab" }
    ];
    const catBadgeMap = { kerja: "Kata Kerja", benda: "Kata Benda", sifat: "Kata Sifat", lain: "Lainnya" };

    const babPool = all.filter((k) =>
      state.kanjiFilterBab === "all" ? true : Number(k.bab) === Number(state.kanjiFilterBab) || (Array.isArray(k.babs) && k.babs.includes(Number(state.kanjiFilterBab)))
    );
    const scopedPool = babPool.filter((k) => matchesCat(k, catFilter));
    const quizPool = filterN4KanjiQuizPool(combinedKanji, {
      scope: state.kanjiQuizScope,
      babFilter: state.kanjiFilterBab,
      selectedChars: state.kanjiQuizSelected
    }).filter((k) => matchesCat(k, catFilter));
    const filtered = scopedPool.filter((k) => {
      if (!q) return true;
      const exText = (k.examples || []).flatMap((e) => [e.jp, e.romaji, e.arti]);
      return [k.kanji, k.on, k.kun, k.arti, k.primaryWord, k.primaryReading, ...exText].some((f) => String(f || "").toLowerCase().includes(q));
    });

    const cards = filtered.map((k) => {
      const exArr = Array.isArray(k.examples) ? k.examples : [];
      const prog = profile.kanjiWrite?.[k.kanji];
      const readProg = profile.kanjiRead?.[k.kanji];
      const isQuizPicked = state.kanjiQuizSelected.includes(k.kanji);
      const readBadge = readProg?.mastered ? "📖 Hafal" : readProg?.attempts > 0 ? `📖 ${readProg.correct}/${readProg.attempts}` : "";
      const catLbl = k.cat ? catBadgeMap[k.cat] || "" : "";
      const exRowsHtml = exArr.map((ex, exIdx) => `
        <div class="example-row" style="${exIdx === 0 ? "margin-top:auto;" : "margin-top:6px;"}">
          <div class="toolbar-row">
            <span class="jp-main" style="font-size:15px;">${renderFuriganaHtml(ex.jp)}</span>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
          </div>
          <div class="romaji">${escapeHtml(ex.romaji || "")}</div>
          <div class="stat-lbl">${escapeHtml(ex.arti || "")}</div>
        </div>
      `).join("");
      return `
        <article class="kanji-tile">
          <div class="toolbar-row">
            <span class="kanji-char">${escapeHtml(k.kanji)}</span>
            <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">
              ${catLbl ? `<span class="edition-pill">${escapeHtml(catLbl)}</span>` : ""}
              ${readBadge ? `<span class="edition-pill ${readProg?.mastered ? "mastery-pill" : ""}">${escapeHtml(readBadge)}</span>` : ""}
              <span class="edition-pill">Bab ${k.bab}${k.isCore === false ? " · Kotoba" : ""}${Number(k.coreBabCount) > 1 ? ` · ${k.coreBabCount}×` : ""}</span>
              ${state.kanjiQuizScope === "custom" ? `<button type="button" class="filter-chip ${isQuizPicked ? "is-active" : ""}" data-kj-pick="${escapeHtml(k.kanji)}" title="Masukkan ke kuis manual">${isQuizPicked ? "✓" : "+"}</button>` : ""}
              <button type="button" class="pill-btn" data-write-word-chars="${escapeHtml(k.kanji)}" data-write-bab="${k.bab}" title="Latih tulis Kanji ini">✍️</button>
            </div>
          </div>
          <div style="font-weight:700;font-size:14px;">${escapeHtml(k.arti || "")}</div>
          <div class="stat-lbl">${k.on || k.kun ? `On: ${escapeHtml(k.on || "—")} · Kun: ${escapeHtml(k.kun || "—")}` : `Kata utama: ${escapeHtml(k.primaryWord || "")} (${escapeHtml(k.primaryReading || "—")})`}${prog ? ` · ✍️ ${prog.attempts}×` : ""}</div>
          ${exRowsHtml}
        </article>
      `;
    }).join("");

    const babOptions = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .map((b) => `<option value="${b}" ${String(state.kanjiFilterBab) === String(b) ? "selected" : ""}>Bab ${b}</option>`)
      .join("");
    const quizQtyLabel = state.kanjiQuizCount === "all" ? quizPool.length : Math.min(Number(state.kanjiQuizCount) || 15, quizPool.length);

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">${filtered.length} Kanji N4 Ditampilkan</span>
          <span class="edition-pill">📖 ${krMasteredCount} Kanji Hafal Baca</span>
          ${bestKanji ? `<span class="edition-pill mastery-pill">Skor Kuis Terbaik: ${bestKanji.bestPct}% (${bestKanji.correct}/${bestKanji.total})</span>` : ""}
        </div>
        <h1 class="page-title">Kanji Deck Minna no Nihongo II (Bab 26–50)</h1>
        ${modeSwitcher}
        <div class="filter-chips" style="margin-top:10px;" role="group" aria-label="Pilih Sumber Kanji">
          <button type="button" class="filter-chip ${!isKotobaDataset ? "is-active" : ""}" data-kanji-dataset="dek">📘 250 Inti N4 (${coreKanji.length})</button>
          <button type="button" class="filter-chip ${isKotobaDataset ? "is-active" : ""}" data-kanji-dataset="kotoba">📚 Semua Kanji Kotoba N4 (${combinedKanji.length})</button>
        </div>
        <div class="filter-chips" style="margin-top:8px;" role="group" aria-label="Filter Kategori Kanji">
          <span class="stat-lbl" style="align-self:center;">Kategori:</span>
          ${catMeta.map((c) => {
            const cnt = babPool.filter((k) => matchesCat(k, c.id)).length;
            return `<button type="button" class="filter-chip ${catFilter === c.id ? "is-active" : ""}" data-kanji-cat="${c.id}">${escapeHtml(c.label)} (${cnt})</button>`;
          }).join("")}
        </div>
        <div class="filter-chips" style="margin-top:8px;" role="group" aria-label="Cakupan Kuis Kanji">
          <span class="stat-lbl" style="align-self:center;">Cakupan Kuis:</span>
          <button type="button" class="filter-chip ${state.kanjiQuizScope === "core" ? "is-active" : ""}" data-kj-scope="core">🎯 Core Only · Inti N4 (0 Non-Core)</button>
          <button type="button" class="filter-chip ${state.kanjiQuizScope === "all" ? "is-active" : ""}" data-kj-scope="all">📚 Semua Kanji Kotoba</button>
          <button type="button" class="filter-chip ${state.kanjiQuizScope === "custom" ? "is-active" : ""}" data-kj-scope="custom">✅ Pilihan Manual (${state.kanjiQuizSelected.length})</button>
        </div>
        <div class="filter-chips" style="margin-top:8px;" role="group" aria-label="Mode Keteraturan Kuis Kanji">
          <span class="stat-lbl" style="align-self:center;">Mode:</span>
          <button type="button" class="filter-chip ${state.kanjiQuizPlayMode === "hafalan" ? "is-active" : ""}" data-kj-pmode="hafalan">📖 Hafalan (2× Benar Matang)</button>
          <button type="button" class="filter-chip ${state.kanjiQuizPlayMode === "locked" ? "is-active" : ""}" data-kj-pmode="locked">🔒 Uji Terkunci (Skor Murni)</button>
          <span class="stat-lbl" style="align-self:center;margin-left:6px;">Format:</span>
          <button type="button" class="filter-chip ${state.kanjiQuizFormat === "mcq" ? "is-active" : ""}" data-kj-fmt="mcq">🔤 ABCD</button>
          <button type="button" class="filter-chip ${state.kanjiQuizFormat === "input" ? "is-active" : ""}" data-kj-fmt="input">⌨️ Isian Murni</button>
          <button type="button" class="filter-chip ${state.kanjiQuizFormat === "mix" ? "is-active" : ""}" data-kj-fmt="mix">🔀 Campur</button>
          <span class="stat-lbl" style="align-self:center;margin-left:6px;">Urutan:</span>
          <button type="button" class="filter-chip ${state.kanjiQuizOrder === "ordered" ? "is-active" : ""}" data-kj-order="ordered">📋 Berurutan (Bab 26→50)</button>
          <button type="button" class="filter-chip ${state.kanjiQuizOrder === "shuffle" ? "is-active" : ""}" data-kj-order="shuffle">🔀 Acak</button>
          <span class="stat-lbl" style="align-self:center;margin-left:6px;">Opsi:</span>
          <button type="button" class="filter-chip ${state.kanjiQuizDistractorMode === "pool_first" ? "is-active" : ""}" data-kj-dist="pool_first">🎯 Opsi Pool Ini</button>
          <button type="button" class="filter-chip ${state.kanjiQuizDistractorMode === "catalog" ? "is-active" : ""}" data-kj-dist="catalog">🌐 Opsi Katalog</button>
        </div>
        <div class="toolbar-row" style="margin-top:10px;">
          <select id="selKanjiQuizBab" class="search-input" style="flex:0 0 auto;min-width:155px;" aria-label="Filter Bab Kanji & Kuis">
            <option value="all" ${state.kanjiFilterBab === "all" ? "selected" : ""}>Semua Bab 26–50</option>
            ${babOptions}
          </select>
          <select id="selectKanjiQuizMode" class="search-input" style="flex:0 0 auto;min-width:160px;" aria-label="Mode Kuis Kanji">
            <option value="mix" ${state.kanjiQuizMode === "mix" ? "selected" : ""}>🔀 Mode: Campur</option>
            <option value="read" ${state.kanjiQuizMode === "read" ? "selected" : ""}>📖 Mode: Bacaan On/Kun</option>
            <option value="meaning" ${state.kanjiQuizMode === "meaning" ? "selected" : ""}>🇮🇩 Mode: Arti Kanji</option>
            <option value="jukugo" ${state.kanjiQuizMode === "jukugo" ? "selected" : ""}>🧩 Mode: Jukugo/Kata</option>
          </select>
          <select id="selectKanjiQuizCount" class="search-input" style="flex:0 0 auto;min-width:120px;" aria-label="Jumlah Soal Kuis Kanji">
            ${[["10", "10 Soal"], ["15", "15 Soal"], ["20", "20 Soal"], ["all", `Semua (${quizPool.length})`]].map(([v, lbl]) => `<option value="${v}" ${String(state.kanjiQuizCount) === v ? "selected" : ""}>${lbl}</option>`).join("")}
          </select>
          <input type="search" id="inputKanjiSearch" class="search-input" placeholder="Cari kanji, bacaan, atau arti..." value="${escapeHtml(state.kanjiSearch)}">
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartKanjiQuiz" ${quizPool.length === 0 ? "disabled" : ""}>📝 Mulai Kuis Kanji (${quizQtyLabel})</button>
        </div>
      </section>
      <section class="kanji-grid">${cards}</section>
    `;
  }

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $("workspace")?.addEventListener("click", (e) => {
      const writeWordBtn = e.target.closest("[data-write-word-chars]");
      if (writeWordBtn) {
        const chars = extractKanjiChars(writeWordBtn.getAttribute("data-write-word-chars") || "");
        const babNum = Number(writeWordBtn.getAttribute("data-write-bab")) || state.activeBab;
        if (chars.length > 0) {
          clearKanjiWriteAutoNextTimer();
          state.kanjiWriteMode = "per_bab";
          const allK = [...(window.MNN_N4_KANJI || []), ...getKanjiWritePool("kotoba", [babNum])];
          const items = chars.map((ch) => allK.find((k) => k.kanji === ch) || { id: `direct_${ch}`, kanji: ch, bab: babNum, arti: "Latihan Kanji", on: "", kun: "" });
          state.kanjiViewMode = "write";
          state.kanjiWriteSelected = chars;
          if (!state.kanjiWriteBabs.includes(babNum)) state.kanjiWriteBabs = [babNum];
          state.kanjiWriteStatus = "";
          state.kanjiWriteSession = {
            baseItems: items,
            deck: buildLoopedDeck(items, 1),
            idx: 0,
            round: 1,
            loopTarget: 1,
            practiceMode: state.kanjiWritePracticeMode,
            mistakes: 0,
            charCompleted: false,
            passedCount: 0,
            finished: false
          };
          openView("kanji");
        }
        return;
      }
      const kCatBtn = e.target.closest("[data-kanji-cat]");
      if (kCatBtn) {
        state.kanjiCategory = kCatBtn.getAttribute("data-kanji-cat") || "all";
        state.kanjiQuizSession = null;
        renderWorkspace();
        return;
      }
      const kjScopeBtn = e.target.closest("[data-kj-scope]");
      if (kjScopeBtn) {
        const sc = kjScopeBtn.getAttribute("data-kj-scope");
        state.kanjiQuizScope = sc === "all" || sc === "custom" ? sc : "core";
        state.kanjiQuizSession = null;
        renderWorkspace();
        return;
      }
      const kjPickBtn = e.target.closest("[data-kj-pick]");
      if (kjPickBtn) {
        const ch = kjPickBtn.getAttribute("data-kj-pick");
        const set = new Set(state.kanjiQuizSelected || []);
        if (set.has(ch)) set.delete(ch);
        else set.add(ch);
        state.kanjiQuizSelected = [...set];
        renderWorkspace();
        return;
      }
      const kdSetBtn = e.target.closest("[data-kanji-dataset]");
      if (kdSetBtn) {
        state.kanjiDataset = kdSetBtn.getAttribute("data-kanji-dataset") === "kotoba" ? "kotoba" : "dek";
        state.kanjiQuizSession = null;
        renderWorkspace();
        return;
      }
      const kvModeBtn = e.target.closest("[data-kanji-view-mode]");
      if (kvModeBtn) {
        const m = kvModeBtn.getAttribute("data-kanji-view-mode");
        state.kanjiViewMode = m === "write" || m === "drill" ? m : "deck";
        if (state.kanjiViewMode === "write") {
          state.kanjiWriteStatus = "";
          ensureKanjiWriterAssets({ basePath: "." })
            .then(() => {
              if (state.view === "kanji" && state.kanjiViewMode === "write" && !state.kanjiWriteSession) {
                renderWorkspace();
              }
            })
            .catch((err) => {
              state.kanjiWriteStatus = `Gagal memuat aset tulis offline: ${err?.message || "Cek koneksi/refresh"}`;
              if (state.view === "kanji" && state.kanjiViewMode === "write") renderWorkspace();
            });
        }
        renderWorkspace();
        return;
      }
      const kwModeBtn = e.target.closest("[data-kw-mode]");
      if (kwModeBtn) {
        clearKanjiWriteAutoNextTimer();
        state.kanjiWriteMode = kwModeBtn.getAttribute("data-kw-mode") === "per_bab" ? "per_bab" : "core_playlist";
        state.kanjiWriteSelected = [];
        state.kanjiWriteSession = null;
        state.kanjiWriteStatus = "";
        ensureKanjiWriterAssets({ basePath: "." })
          .then(() => {
            if (state.view === "kanji" && state.kanjiViewMode === "write") renderWorkspace();
          })
          .catch(() => {});
        renderWorkspace();
        return;
      }
      const kwDsBtn = e.target.closest("[data-kw-dataset]");
      if (kwDsBtn) {
        state.kanjiWriteDataset = kwDsBtn.getAttribute("data-kw-dataset") === "kotoba" ? "kotoba" : "dek";
        state.kanjiWriteSelected = [];
        state.kanjiWriteSession = null;
        state.kanjiWriteStatus = "";
        ensureKanjiWriterAssets({ basePath: "." })
          .then(() => {
            if (state.view === "kanji" && state.kanjiViewMode === "write") renderWorkspace();
          })
          .catch((err) => {
            state.kanjiWriteStatus = `Gagal memuat aset tulis: ${err?.message || "Unknown"}`;
            if (state.view === "kanji" && state.kanjiViewMode === "write") renderWorkspace();
          });
        renderWorkspace();
        return;
      }
      const kwPreset = e.target.closest("[data-kw-bab-preset]");
      if (kwPreset) {
        const p = kwPreset.getAttribute("data-kw-bab-preset");
        if (p === "all") state.kanjiWriteBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
        else {
          const [a, b] = p.split("-").map(Number);
          state.kanjiWriteBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
        }
        state.kanjiWriteSelected = [];
        renderWorkspace();
        return;
      }
      const kwBabBtn = e.target.closest("[data-kw-bab]");
      if (kwBabBtn) {
        const b = Number(kwBabBtn.getAttribute("data-kw-bab"));
        const set = new Set(state.kanjiWriteBabs || []);
        if (set.has(b)) set.delete(b);
        else set.add(b);
        state.kanjiWriteBabs = [...set].sort((x, y) => x - y);
        state.kanjiWriteSelected = [];
        renderWorkspace();
        return;
      }
      const kwCharBtn = e.target.closest("[data-kw-char]");
      if (kwCharBtn) {
        const ch = kwCharBtn.getAttribute("data-kw-char");
        const set = new Set(state.kanjiWriteSelected || []);
        if (set.has(ch)) set.delete(ch);
        else set.add(ch);
        state.kanjiWriteSelected = [...set];
        renderWorkspace();
        return;
      }
      const kwPmodeBtn = e.target.closest("[data-kw-pmode]");
      if (kwPmodeBtn) {
        state.kanjiWritePracticeMode = kwPmodeBtn.getAttribute("data-kw-pmode") === "test" ? "test" : "hafalan";
        renderWorkspace();
        return;
      }
      const kwLenBtn = e.target.closest("[data-kw-leniency]");
      if (kwLenBtn) {
        state.kanjiWriteLeniency = Number(kwLenBtn.getAttribute("data-kw-leniency")) || 1.3;
        renderWorkspace();
        return;
      }
      const kwLoopBtn = e.target.closest("[data-kw-loop]");
      if (kwLoopBtn) {
        state.kanjiWriteLoop = sanitizeLoopTarget(kwLoopBtn.getAttribute("data-kw-loop"));
        renderWorkspace();
        return;
      }
      const kwOrderBtn = e.target.closest("[data-kw-order]");
      if (kwOrderBtn) {
        state.kanjiWriteOrder = kwOrderBtn.getAttribute("data-kw-order") === "shuffle" ? "shuffle" : "ordered";
        renderWorkspace();
        return;
      }
      const kwCoreCatBtn = e.target.closest("[data-kw-core-cat]");
      if (kwCoreCatBtn) {
        state.kanjiWriteCoreCat = kwCoreCatBtn.getAttribute("data-kw-core-cat") || "all";
        state.kanjiWriteSession = null;
        state.kanjiWriteStatus = "";
        renderWorkspace();
        return;
      }
      const kwCoreStartBtn = e.target.closest("[data-kw-core-start-idx]");
      if (kwCoreStartBtn) {
        const startIdx = Math.max(0, Number(kwCoreStartBtn.getAttribute("data-kw-core-start-idx")) || 0);
        const pool = getKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
        if (pool.length > 0) {
          const isLocked = state.kanjiWritePracticeMode === "test";
          const deck = buildLoopedDeck(pool, isLocked ? 1 : state.kanjiWriteLoop, { order: "ordered" });
          state.kanjiWriteStatus = "";
          state.kanjiWriteSession = {
            baseItems: pool,
            deck,
            idx: Math.min(startIdx, deck.length - 1),
            round: 1,
            order: "ordered",
            loopTarget: isLocked ? 1 : state.kanjiWriteLoop,
            practiceMode: state.kanjiWritePracticeMode,
            mistakes: 0,
            charCompleted: false,
            passedCount: 0,
            finished: false
          };
          renderWorkspace();
        }
        return;
      }
      const kwJumpBtn = e.target.closest("[data-kw-jump-idx]");
      if (kwJumpBtn && state.kanjiWriteSession && state.kanjiWriteSession.practiceMode !== "test") {
        clearKanjiWriteAutoNextTimer();
        const targetIdx = Math.max(0, Math.min(state.kanjiWriteSession.deck.length - 1, Number(kwJumpBtn.getAttribute("data-kw-jump-idx")) || 0));
        state.kanjiWriteSession.idx = targetIdx;
        state.kanjiWriteSession.charCompleted = false;
        state.kanjiWriteSession.mistakes = 0;
        state.kanjiWriteStatus = "";
        renderWorkspace();
        return;
      }
      const kjPmodeBtn = e.target.closest("[data-kj-pmode]");
      if (kjPmodeBtn) {
        state.kanjiQuizPlayMode = kjPmodeBtn.getAttribute("data-kj-pmode") === "locked" ? "locked" : "hafalan";
        renderWorkspace();
        return;
      }
      const kjOrderBtn = e.target.closest("[data-kj-order]");
      if (kjOrderBtn) {
        state.kanjiQuizOrder = kjOrderBtn.getAttribute("data-kj-order") === "ordered" ? "ordered" : "shuffle";
        renderWorkspace();
        return;
      }
      const kjDistBtn = e.target.closest("[data-kj-dist]");
      if (kjDistBtn) {
        state.kanjiQuizDistractorMode = kjDistBtn.getAttribute("data-kj-dist") === "catalog" ? "catalog" : "pool_first";
        renderWorkspace();
        return;
      }
      const kjFmtBtn = e.target.closest("[data-kj-fmt]");
      if (kjFmtBtn) {
        const f = kjFmtBtn.getAttribute("data-kj-fmt");
        state.kanjiQuizFormat = ["mcq", "input", "mix"].includes(f) ? f : "mcq";
        renderWorkspace();
        return;
      }
      const kdOrderBtn = e.target.closest("[data-kd-order]");
      if (kdOrderBtn) {
        state.kanjiDrillOrder = kdOrderBtn.getAttribute("data-kd-order") === "shuffle" ? "shuffle" : "ordered";
        renderWorkspace();
        return;
      }
      const kdPreset = e.target.closest("[data-kd-bab-preset]");
      if (kdPreset) {
        const p = kdPreset.getAttribute("data-kd-bab-preset");
        if (p === "all") state.kanjiDrillBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
        else {
          const [a, b] = p.split("-").map(Number);
          state.kanjiDrillBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
        }
        renderWorkspace();
        return;
      }
      const kdBabBtn = e.target.closest("[data-kd-bab]");
      if (kdBabBtn) {
        const b = Number(kdBabBtn.getAttribute("data-kd-bab"));
        const set = new Set(state.kanjiDrillBabs || []);
        if (set.has(b)) set.delete(b);
        else set.add(b);
        state.kanjiDrillBabs = [...set].sort((x, y) => x - y);
        renderWorkspace();
        return;
      }
      const kdModeBtn = e.target.closest("[data-kd-mode]");
      if (kdModeBtn) {
        state.kanjiDrillMode = kdModeBtn.getAttribute("data-kd-mode") || "kanji2arti";
        renderWorkspace();
        return;
      }
      const kdLoopBtn = e.target.closest("[data-kd-loop]");
      if (kdLoopBtn) {
        state.kanjiDrillLoop = sanitizeLoopTarget(kdLoopBtn.getAttribute("data-kd-loop"));
        renderWorkspace();
        return;
      }
      const kdOptBtn = e.target.closest("[data-kd-opt]");
      if (kdOptBtn && state.kanjiDrillSession && !state.kanjiDrillSession.finished) {
        const ses = state.kanjiDrillSession;
        if (ses.picked === undefined) {
          ses.picked = Number(kdOptBtn.getAttribute("data-kd-opt"));
          const isOk = ses.picked === ses.currentQ.answer;
          if (isOk) {
            ses.correctCount = (ses.correctCount || 0) + 1;
          } else if (!ses.hideClue) {
            queueRequeueItem(ses.deck, ses.idx, ses.deck[ses.idx], 2);
          }
          renderWorkspace();
        }
        return;
      }
      const kanjiOpt = e.target.closest("[data-kanji-opt]");
      if (kanjiOpt && state.kanjiQuizSession && !state.kanjiQuizSession.finished) {
        const kq = state.kanjiQuizSession;
        if (!kq.results?.[kq.idx] && kq.answers[kq.idx] === undefined) {
          const pickedIdx = Number(kanjiOpt.getAttribute("data-kanji-opt"));
          const curQ = kq.questions[kq.idx];
          submitDesktopKanjiQuizAnswer(pickedIdx === curQ.answer, { pickedIdx });
        }
        return;
      }

      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "btnStartKanjiQuiz" || tId === "btnKanjiQuizRetryWrong") {
        const fullCatalog = getCombinedN4KanjiCatalogMemo();
        const isRetryWrong = tId === "btnKanjiQuizRetryWrong" && Array.isArray(state.kanjiQuizSession?.wrongItems) && state.kanjiQuizSession.wrongItems.length > 0;
        const scope = (isRetryWrong && state.kanjiQuizSession?.scope) || state.kanjiQuizScope || "core";
        const babFilter = isRetryWrong && state.kanjiQuizSession?.babFilter !== undefined ? state.kanjiQuizSession.babFilter : (state.kanjiFilterBab || "all");
        const catFilter = state.kanjiCategory || "all";
        const scoped = isRetryWrong
          ? state.kanjiQuizSession.wrongItems.slice()
          : filterN4KanjiQuizPool(fullCatalog, {
              scope,
              babFilter,
              selectedChars: state.kanjiQuizSelected
            }).filter((k) => matchesN4KanjiCategory(k, catFilter));
        const distractorCatalog = scope === "core" ? fullCatalog.filter((k) => k.isCore === true || k.priority === "core") : fullCatalog;
        const playMode = isRetryWrong ? "hafalan" : (state.kanjiQuizPlayMode || "hafalan");
        const order = state.kanjiQuizOrder || "shuffle";
        const distractorMode = state.kanjiQuizDistractorMode || "pool_first";
        const questions = buildN4KanjiQuizDeck(
          scoped,
          distractorCatalog,
          state.kanjiQuizMode,
          isRetryWrong ? "all" : state.kanjiQuizCount,
          { order, distractorMode, practiceMode: playMode, answerFormat: state.kanjiQuizFormat || "mcq" }
        );
        if (questions.length > 0) {
          state.kanjiQuizInput = "";
          state.kanjiQuizSession = {
            questions,
            idx: 0,
            answers: {},
            results: {},
            retryMap: {},
            graduatedCount: 0,
            lastRetryMsg: "",
            wrongItems: [],
            initialTotal: questions.length,
            firstTryCorrect: 0,
            playMode,
            order,
            distractorMode,
            finished: false,
            scope,
            babFilter
          };
        }
        renderWorkspace();
      } else if (tId === "btnNextKanjiQuiz" && state.kanjiQuizSession) {
        const kq = state.kanjiQuizSession;
        state.kanjiQuizInput = "";
        kq.lastRetryMsg = "";
        if (kq.idx + 1 < kq.questions.length) {
          kq.idx += 1;
        } else {
          kq.finished = true;
          const initTotal = Math.max(1, kq.initialTotal || kq.questions.length);
          const ok = kq.firstTryCorrect !== undefined
            ? kq.firstTryCorrect
            : kq.questions.filter((q, i) => kq.answers[i] === q.answer).length;
          const scope = kq.scope || state.kanjiQuizScope || "core";
          const babF = kq.babFilter !== undefined ? kq.babFilter : state.kanjiFilterBab;
          const scopePrefix = scope === "core" ? "core_" : scope === "custom" ? "custom_" : "allk_";
          const scopeKey = `${scopePrefix}${babF === "all" ? "all" : `bab_${babF}`}`;
          const babLabel = babF === "all" ? "Bab 26–50" : `Bab ${babF}`;
          const scopeLabel = scope === "core" ? "Core Mudah" : scope === "custom" ? "Pilihan Manual" : "Semua Kotoba";
          const prof = getActiveProfile();
          prof.kanji = prof.kanji || {};
          prof.kanji[scopeKey] = upsertBestScore(prof.kanji[scopeKey], ok, initTotal);
          recordProfileHistory(prof, {
            kind: "kanji_quiz",
            scope: scopeKey,
            label: `Kuis Kanji N4 (${babLabel} · ${scopeLabel} · ${state.kanjiQuizMode})`,
            correct: ok,
            total: initTotal
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
      } else if (tId === "btnKwSelectAll") {
        const pool = getKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
        state.kanjiWriteSelected = pool.map((k) => k.kanji);
        renderWorkspace();
      } else if (tId === "btnKwClearChars") {
        state.kanjiWriteSelected = [];
        renderWorkspace();
      } else if (tId === "btnApplyKwCustomLoop") {
        const raw = $("inputKwCustomLoop")?.value ?? state.kanjiWriteCustomLoop;
        state.kanjiWriteCustomLoop = sanitizeLoopTarget(raw) || 1;
        state.kanjiWriteLoop = state.kanjiWriteCustomLoop;
        renderWorkspace();
      } else if (tId === "btnStartKanjiWrite" || tId === "btnRestartKanjiWrite") {
        const pool = getKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
        const sel = new Set(state.kanjiWriteSelected || []);
        const baseItems = state.kanjiWriteMode === "core_playlist" ? pool : sel.size > 0 ? pool.filter((k) => sel.has(k.kanji)) : pool;
        const isLocked = state.kanjiWritePracticeMode === "test";
        const effectiveLoop = isLocked ? 1 : state.kanjiWriteLoop;
        const order = state.kanjiWriteOrder || "ordered";
        const deck = buildLoopedDeck(baseItems, effectiveLoop, { order });
        if (deck.length > 0) {
          state.kanjiWriteStatus = "";
          state.kanjiWriteSession = {
            baseItems,
            deck,
            idx: 0,
            round: 1,
            order,
            loopTarget: effectiveLoop,
            practiceMode: state.kanjiWritePracticeMode,
            mistakes: 0,
            charCompleted: false,
            passedCount: 0,
            finished: false
          };
          renderWorkspace();
        } else {
          state.kanjiWriteStatus = "Pilih minimal 1 Bab/Kanji sebelum mulai menulis.";
          renderWorkspace();
        }
      } else if (tId === "btnCloseKanjiWrite") {
        clearKanjiWriteAutoNextTimer();
        state.kanjiWriteSession = null;
        activeWriterInstance = null;
        renderWorkspace();
      } else if (tId === "btnKwDemo") {
        if (state.kanjiWriteSession?.practiceMode === "test" && !state.kanjiWriteSession.charCompleted) return;
        mountActiveKanjiWriter(true);
      } else if (tId === "btnKwClear") {
        if (state.kanjiWriteSession) state.kanjiWriteSession.mistakes = 0;
        state.kanjiWriteStatus = "";
        mountActiveKanjiWriter(false);
      } else if (tId === "btnKwToggleOutline") {
        state.kanjiWriteShowOutline = !state.kanjiWriteShowOutline;
        renderWorkspace();
      } else if (tId === "btnKwPrev" && state.kanjiWriteSession) {
        advanceKanjiWriteCard(-1);
      } else if ((tId === "btnKanjiWriteSkip" || tId === "btnKanjiWriteNext") && state.kanjiWriteSession) {
        advanceKanjiWriteCard(1);
      } else if (tId === "btnApplyKdCustomLoop") {
        const raw = $("inputKdCustomLoop")?.value ?? state.kanjiDrillCustomLoop;
        state.kanjiDrillCustomLoop = sanitizeLoopTarget(raw) || 1;
        state.kanjiDrillLoop = state.kanjiDrillCustomLoop;
        renderWorkspace();
      } else if (tId === "btnKdToggleClue") {
        state.kanjiDrillHideClue = !state.kanjiDrillHideClue;
        renderWorkspace();
      } else if (tId === "btnStartKanjiDrill") {
        const allK = window.MNN_N4_KANJI || [];
        const wantedBabs = new Set((state.kanjiDrillBabs || []).map(Number));
        const baseItems = wantedBabs.size === 0 ? [] : allK.filter((k) => wantedBabs.has(Number(k.bab)));
        const effectiveLoop = state.kanjiDrillHideClue ? 1 : state.kanjiDrillLoop;
        const order = state.kanjiDrillOrder || "ordered";
        const deck = buildLoopedDeck(baseItems, effectiveLoop, { order });
        if (deck.length > 0) {
          state.kanjiDrillSession = {
            baseItems,
            deck,
            idx: 0,
            round: 1,
            order,
            loopTarget: effectiveLoop,
            mode: state.kanjiDrillMode,
            hideClue: state.kanjiDrillHideClue,
            currentQ: buildKanjiDrillQuestion(deck[0], allK, { mode: state.kanjiDrillMode, hideClue: state.kanjiDrillHideClue }),
            picked: undefined,
            correctCount: 0,
            finished: false
          };
          renderWorkspace();
        }
      } else if (tId === "btnNextKanjiDrill" && state.kanjiDrillSession) {
        const ses = state.kanjiDrillSession;
        const allK = window.MNN_N4_KANJI || [];
        if (ses.idx + 1 < ses.deck.length) {
          ses.idx += 1;
          ses.picked = undefined;
          ses.currentQ = buildKanjiDrillQuestion(ses.deck[ses.idx], allK, { mode: ses.mode, hideClue: ses.hideClue });
        } else if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
          ses.round = (ses.round || 1) + 1;
          ses.deck = buildLoopedDeck(ses.baseItems, 1, { order: ses.order || "ordered" });
          ses.idx = 0;
          ses.picked = undefined;
          ses.currentQ = buildKanjiDrillQuestion(ses.deck[0], allK, { mode: ses.mode, hideClue: ses.hideClue });
        } else {
          ses.finished = true;
          const prof = getActiveProfile();
          recordProfileHistory(prof, {
            kind: "kanji_drill",
            scope: `${state.kanjiDrillBabs.length}_bab`,
            label: `Drill Kanji (${ses.mode})`,
            correct: ses.correctCount || 0,
            total: ses.deck.length
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
      } else if (tId === "btnResetKanjiDrill") {
        state.kanjiDrillSession = null;
        renderWorkspace();
      } else if (tId === "btnCloseKanjiQuiz") {
        state.kanjiQuizSession = null;
        renderWorkspace();
      }
    });

    $("workspace")?.addEventListener("submit", (e) => {
      if (e.target.id === "kanjiQuizInputForm" && state.kanjiQuizSession && !state.kanjiQuizSession.finished) {
        e.preventDefault();
        const kq = state.kanjiQuizSession;
        if (kq.results?.[kq.idx]) return;
        const val = $("kanjiQuizTextInput")?.value || "";
        state.kanjiQuizInput = val;
        const curQ = kq.questions[kq.idx];
        submitDesktopKanjiQuizAnswer(isN4KanjiQuizInputCorrect(curQ, val), { inputText: val });
      }
    });

    $("workspace")?.addEventListener("input", (e) => {
      if (e.target.id === "inputKanjiSearch") {
        state.kanjiSearch = e.target.value;
        renderWorkspace();
        const inp = $("inputKanjiSearch");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      } else if (e.target.id === "inputKwCustomLoop") {
        state.kanjiWriteCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      } else if (e.target.id === "inputKdCustomLoop") {
        state.kanjiDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      }
    });

    $("workspace")?.addEventListener("change", (e) => {
      if (e.target.id === "selectKanjiBab" || e.target.id === "selKanjiQuizBab") {
        state.kanjiFilterBab = e.target.value;
        renderWorkspace();
      } else if (e.target.id === "selectKwCoreBab") {
        state.kanjiWriteCoreBab = e.target.value === "all" ? "all" : Number(e.target.value) || "all";
        state.kanjiWriteSession = null;
        renderWorkspace();
      } else if (e.target.id === "chkKwAutoNext") {
        state.kanjiWriteAutoNext = Boolean(e.target.checked);
      } else if (e.target.id === "selectKanjiQuizMode") {
        state.kanjiQuizMode = ["mix", "read", "meaning", "jukugo"].includes(e.target.value) ? e.target.value : "mix";
        renderWorkspace();
      } else if (e.target.id === "selectKanjiQuizCount") {
        state.kanjiQuizCount = e.target.value === "all" ? "all" : Math.max(5, Math.min(50, Number(e.target.value) || 15));
        renderWorkspace();
      } else if (e.target.id === "inputKwCustomLoop") {
        state.kanjiWriteCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
        state.kanjiWriteLoop = state.kanjiWriteCustomLoop;
        renderWorkspace();
      } else if (e.target.id === "inputKdCustomLoop") {
        state.kanjiDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
        state.kanjiDrillLoop = state.kanjiDrillCustomLoop;
        renderWorkspace();
      }
    });
  }

  return {
    renderKanjiView,
    mountActiveKanjiWriter,
    clearKanjiWriteAutoNextTimer,
    getKanjiWritePool,
    getCombinedN4KanjiCatalogMemo,
    bindEvents
  };
}
