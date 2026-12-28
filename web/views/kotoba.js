/* View Modul Kotoba (Desktop N4) — Zero-Build Native ES Module.
 * Diekstrak dari web/app.js (Issue 03 modularisasi-app-js). 0 circular import.
 */
import { isLegacyOnlyItem } from "../core/edition.js";
import { inferKotobaEmoji } from "../core/emot-visual.js";
import { editionBadgeHtml, escapeHtml, renderFuriganaHtml } from "../core/furigana.js";
import { filterKotobaPool, sanitizeKotobaPoolFilter } from "../core/drill-engine.js";
import {
  buildKotobaHintState,
  buildKotobaKanaBlocks,
  buildKotobaQuizQuestions,
  buildRepeatNotice,
  clampKotobaQuizCount,
  convertLiveRomajiInput,
  createFlashcardSession,
  createKotobaRetryRecord,
  evaluateKotobaAttempt,
  gradeFlashcard,
  insertKotobaRetryOffset,
  isRecallAnswerCorrect,
  orderKotobaEd2First,
  sanitizeKotobaRecallCount,
  sanitizeKotobaSearchDir,
  searchGlobalKotobaN4,
  shouldShowKotobaPromptEmoji,
  summarizeKotobaRecallAchievements,
  summarizeSeenCounts
} from "../core/study-engines.js";

export function createKotobaView(ctx) {
  const { state, data, storage, audio, ui } = ctx;
  const {
    getKotobaRawByBab,
    getAllKotobaRaw,
    getKotobaByBab,
    getAllKotobaByBabMap,
    resolveScopedKotobaQuizPool,
    getKotobaWrongPool,
    getAllKotobaForGlobalSearch,
    extractKanjiChars
  } = data;
  const {
    getActiveProfile,
    ensureKotobaProfile,
    getActiveKotobaSeenBucket,
    syncKotobaWrongBucket,
    saveStore,
    savePrefs,
    incrementSeenCount,
    upsertBestScore,
    recordProfileHistory
  } = storage;
  const { speakJapanese } = audio;
  const {
    $,
    renderWorkspace,
    getKotobaEmojiSize,
    kotobaEmojiHtml,
    setKotobaEmojiSize,
    toggleQuickKotobaEmoji,
    renderEmojiSizeChipsHtml
  } = ui;

  // Helper kompatibel dengan signature asli app.js
  const persistProfileStore = (_ls, _store) => saveStore();
  const persistPrefs = (_ls, _prefs) => savePrefs();
  const showQuotaBanner = () => {};

  function applyLiveAutoImeToInput(inputEl, isComposing, enabled, dir) {
    let nextVal = inputEl.value;
    if (!isComposing && enabled && dir === "id2jp") {
      const selStart = typeof inputEl.selectionStart === "number" ? inputEl.selectionStart : nextVal.length;
      const converted = convertLiveRomajiInput(nextVal);
      if (converted !== nextVal) {
        const leftLen = convertLiveRomajiInput(nextVal.slice(0, selStart)).length;
        const nextPos = Math.min(converted.length, leftLen);
        inputEl.value = converted;
        if (typeof inputEl.setSelectionRange === "function") {
          inputEl.setSelectionRange(nextPos, nextPos);
        }
        nextVal = converted;
      }
    }
    return nextVal;
  }

  function isKQuizCopyLockBlocked(kq) {
    if (!kq || kq.finished || kq.scope === "all") return false;
    if (state.prefs?.kotobaRecallCopyLock === false) return false;
    const q = kq.questions?.[kq.idx];
    const res = kq.results?.[kq.idx];
    if (!q || q.kind !== "recall" || !res || res.correct) return false;
    return !kq.copyLockPassedByIdx?.[kq.idx];
  }

  function isKQuizBlocksOpen(kq, idx, q) {
    if (!kq || kq.scope === "all" || !q || q.kind !== "recall" || q.dir !== "id2jp") return false;
    if (kq.blocksOpenByIdx && kq.blocksOpenByIdx[idx] !== undefined) {
      return Boolean(kq.blocksOpenByIdx[idx]);
    }
    const consecutiveMisses = kq.retryRecords?.[q.card.id]?.consecutiveMisses || 0;
    return consecutiveMisses >= 2;
  }

  function ensureKQuizBlocks(kq, idx, q) {
    if (!kq.blocksDataByIdx) kq.blocksDataByIdx = {};
    if (!kq.blocksDataByIdx[idx]) {
      const extraPool = getKotobaByBab(q.bab || kq.bab || state.activeBab);
      kq.blocksDataByIdx[idx] = buildKotobaKanaBlocks(q.card, extraPool);
    }
    if (!kq.selectedBlocksByIdx) kq.selectedBlocksByIdx = {};
    if (!Array.isArray(kq.selectedBlocksByIdx[idx])) kq.selectedBlocksByIdx[idx] = [];
    return kq.blocksDataByIdx[idx];
  }

  function applyKQuizBlocksToDraft(kq, idx) {
    const data = kq.blocksDataByIdx?.[idx];
    const selectedIds = kq.selectedBlocksByIdx?.[idx] || [];
    if (!data) return;
    const map = new Map(data.blocks.map((b) => [b.id, b.text]));
    kq.recallDraft = selectedIds.map((id) => map.get(id) || "").join("");
  }

  function startDesktopKotobaQuiz(scopeOverride = null, countOverride = null) {
    const scope = scopeOverride || state.kquizScope || "chapter";
    state.kquizScope = scope;
    if (countOverride !== null && countOverride !== undefined) {
      state.kquizCount = state.kquizMode === "recall"
        ? sanitizeKotobaRecallCount(countOverride, 10)
        : clampKotobaQuizCount(countOverride);
    }
    const prof = getActiveProfile();
    const kStats = ensureKotobaProfile(prof);
    const { pool, sameBabPool } = resolveScopedKotobaQuizPool(prof, scope, state.activeBab);
    if (!pool || pool.length === 0) return false;

    const isRecallAll = state.kquizMode === "recall" && String(state.kquizCount) === "all";
    const effectiveCount = isRecallAll
      ? "all"
      : scopeOverride === "unmastered" && countOverride === null
      ? Math.min(clampKotobaQuizCount(state.kquizCount), Math.max(1, pool.length))
      : clampKotobaQuizCount(state.kquizCount);
    const seenBucket = getActiveKotobaSeenBucket(scope, state.kquizMode);
    const activeSeenMap = kStats.seenCounts?.[seenBucket] || {};
    const preferRare = state.prefs?.kotobaPreferRare !== false;

    const questions = buildKotobaQuizQuestions(pool, {
      count: effectiveCount,
      mode: state.kquizMode,
      dir: state.kquizDir,
      includeLegacyEdition: state.prefs.includeLegacyEdition,
      distractorPool: getAllKotobaRaw(),
      sameBabPool,
      seenMap: activeSeenMap,
      preferRare
    });
    if (!questions.length) return false;
    state.kquizSession = {
      scope,
      bab: state.activeBab,
      dir: state.kquizDir,
      mode: state.kquizMode,
      seenBucket,
      autoRequeue: scope !== "all" && state.prefs?.kotobaAutoRequeue !== false,
      questions,
      idx: 0,
      results: {},
      sessionStreak: 0,
      recallDraft: "",
      hintClicksByIdx: {},
      usedHintsByIdx: {},
      blocksOpenByIdx: {},
      blocksDataByIdx: {},
      selectedBlocksByIdx: {},
      retryRecords: {},
      copyLockDraft: "",
      copyLockPassedByIdx: {},
      copyLockError: "",
      finished: false
    };
    return true;
  }

  function handleKQuizAnswerResult(kq, curQ, ok, pickedValue) {
    const isPractice = kq.scope !== "all";
    const usedHint = isPractice && curQ.kind === "recall" ? Boolean(kq.usedHintsByIdx?.[kq.idx]) : false;
    const allowRequeue = isPractice && kq.autoRequeue !== false;
    let retryInfo = null;

    if (allowRequeue) {
      if (!kq.retryRecords) kq.retryRecords = {};
      const cardId = curQ.card.id;
      const prevRec = kq.retryRecords[cardId] || createKotobaRetryRecord();
      const evalRes = evaluateKotobaAttempt(prevRec, { isCorrect: ok, usedHint, maxRetry: 3 });
      kq.retryRecords[cardId] = evalRes.record;
      if (evalRes.shouldQueueRetry) {
        kq.questions = insertKotobaRetryOffset(kq.questions, kq.idx, curQ, evalRes.offset);
      }
      retryInfo = {
        queued: evalRes.shouldQueueRetry,
        offset: evalRes.offset,
        retriesQueued: evalRes.record.retriesQueued,
        maxReached: (!ok || usedHint) && !evalRes.shouldQueueRetry,
        autoOpenBlocksNext: evalRes.shouldAutoOpenBlocks && curQ.kind === "recall" && curQ.dir === "id2jp",
        usedHint
      };
    }

    kq.results[kq.idx] = {
      picked: pickedValue,
      correct: ok,
      usedHint,
      retryInfo
    };
    kq.copyLockDraft = "";
    kq.copyLockError = "";
    kq.sessionStreak = ok ? kq.sessionStreak + 1 : 0;

    const prof = getActiveProfile();
    const kStats = ensureKotobaProfile(prof);
    kStats.totalPlayed = (kStats.totalPlayed || 0) + 1;

    if (!curQ._isRetry && curQ.card?.id) {
      const bucket = kq.seenBucket || getActiveKotobaSeenBucket(kq.scope, kq.mode);
      incrementSeenCount(kStats.seenCounts[bucket], curQ.card.id);
    }

    if (kq.mode === "recall") {
      kStats.recallBestStreak = Math.max(kStats.recallBestStreak || 0, kq.sessionStreak);
      if (ok && !usedHint && curQ.card?.id) {
        if (!kStats.recallMasteredIds.includes(curQ.card.id)) {
          kStats.recallMasteredIds.push(curQ.card.id);
        }
        kStats.recallTotalClean = (kStats.recallTotalClean || 0) + 1;
      }
    } else {
      kStats.bestStreak = Math.max(kStats.bestStreak || 0, kq.sessionStreak);
    }

    syncKotobaWrongBucket(prof, kq.scope, curQ.card, ok, usedHint);
    showQuotaBanner(persistProfileStore(window.localStorage, state.store));
  }

  function getOrderedKotobaList(visibleList) {
    if (!Array.isArray(state.kotobaShuffledOrder) || state.kotobaShuffledOrder.length === 0) return visibleList;
    const orderMap = new Map(state.kotobaShuffledOrder.map((id, i) => [id, i]));
    return [...visibleList].sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
  }

  function getFilteredKotobaGridPool(bab) {
    const rawList = orderKotobaEd2First(getKotobaRawByBab(bab));
    const testablePool = getKotobaByBab(bab);
    const visibleList = getOrderedKotobaList(state.kotobaShowLegacy ? rawList : testablePool);
    const profile = getActiveProfile();
    const kStats = profile.kotoba || {};
    const masteredSet = new Set(kStats.masteredIds || []);
    const reviewSet = new Set(kStats.reviewIds || []);
    const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, masteredSet, reviewSet);
    const q = state.kotobaSearch.trim().toLowerCase();
    const filtered = q
      ? poolStats.filtered.filter((w) =>
          [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q))
        )
      : poolStats.filtered;
    const batchRaw = String(state.kotobaBatchSize || "10");
    const batchNum = batchRaw === "all" ? Math.max(1, filtered.length) : Math.max(5, Number(batchRaw) || 10);
    const totalPages = Math.max(1, Math.ceil(filtered.length / batchNum));
    const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
    state.kotobaGridPage = page;
    const visible = filtered.slice(page * batchNum, (page + 1) * batchNum);
    return { rawList, testablePool, visibleList, poolStats, filtered, visible, page, totalPages, batchNum };
  }

  function renderKotobaTab(bab) {
    const rawList = orderKotobaEd2First(getKotobaRawByBab(bab));
    const testablePool = getKotobaByBab(bab);
    const legacyCount = Math.max(0, rawList.length - testablePool.length);
    const visibleList = getOrderedKotobaList(state.kotobaShowLegacy ? rawList : testablePool);
    const profile = getActiveProfile();
    const kStats = profile.kotoba || {};
    const masteredSet = new Set(kStats.masteredIds || []);
    const reviewSet = new Set(kStats.reviewIds || []);
    const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, masteredSet, reviewSet);
    const scopeKey = state.kquizScope === "all" ? "all" : `bab_${bab}`;
    const bestScore = kStats.chapterScores?.[scopeKey];
    const subMode = state.kotobaSubMode === "flash" ? "flip" : state.kotobaSubMode;
    const masteredInVisible = visibleList.filter((w) => masteredSet.has(w.id)).length;
    const progressPct = visibleList.length > 0 ? Math.round((masteredInVisible / visibleList.length) * 100) : 0;

    const emojiActive = getKotobaEmojiSize() !== "off";
    const quickEmojiBtnHtml = `<button type="button" class="pill-btn ${emojiActive ? "" : "pill-btn-accent"}" id="btnQuickToggleKotobaEmoji" aria-pressed="${!emojiActive}">${emojiActive ? "🙈 Sembunyikan Gambar" : "🖼️ Tampilkan Gambar"}</button>`;

    const modeBar = `
      <div class="tab-strip" style="margin-bottom:10px;">
        <button type="button" class="tab-btn ${subMode === "flip" ? "is-active" : ""}" data-kmode="flip">🃏 Flip Kartu 5/10/15 (${testablePool.length})</button>
        <button type="button" class="tab-btn ${subMode === "list" ? "is-active" : ""}" data-kmode="list">📋 Tabel Daftar (${visibleList.length})</button>
        <button type="button" class="tab-btn ${subMode === "kquiz" ? "is-active" : ""}" data-kmode="kquiz">⚡ Kuis Kotoba &amp; Recall</button>
      </div>
      <div class="kotoba-progress-box">
        <div class="toolbar-row">
          <span style="font-size:13px;font-weight:700;">Progres Bab ${bab}: <span style="color:var(--zone-green-fg);">${masteredInVisible}/${visibleList.length} hafal (${progressPct}%)</span> · 🔥 Streak: ${kStats.bestStreak || 0}</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${poolStats.counts.unmastered > 0 ? `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizUnmasteredBab">🎯 Uji ${poolStats.counts.unmastered} Belum Hafal</button>` : ""}
            ${legacyCount > 0 ? `<button type="button" class="filter-chip ${state.kotobaShowLegacy ? "is-active" : ""}" data-kotoba-legacy="1" aria-pressed="${state.kotobaShowLegacy}">${state.kotobaShowLegacy ? "🙈 Tutup Arsip Ed.1" : `📦 Arsip Ed.1 (${legacyCount})`}</button>` : ""}
          </div>
        </div>
        <div class="progress-track" style="margin-top:6px;"><div class="progress-fill" style="width:${progressPct}%"></div></div>
      </div>
      ${subMode !== "kquiz" ? `
      <div class="toolbar-row kotoba-options-bar" style="margin-top:10px;">
        <div class="filter-chips" role="group" aria-label="Filter Hafalan Kotoba">
          <button type="button" class="filter-chip ${poolStats.mode === "all" ? "is-active" : ""}" data-kpool-filter="all">Semua (${poolStats.counts.all})</button>
          <button type="button" class="filter-chip ${poolStats.mode === "unmastered" ? "is-active" : ""}" data-kpool-filter="unmastered">🎯 Belum Hafal (${poolStats.counts.unmastered})</button>
          <button type="button" class="filter-chip ${poolStats.mode === "mastered" ? "is-active" : ""}" data-kpool-filter="mastered">✅ Sudah Hafal (${poolStats.counts.mastered || 0})</button>
          <button type="button" class="filter-chip ${poolStats.mode === "review" ? "is-active" : ""}" data-kpool-filter="review">🔁 Ulang (${poolStats.counts.review})</button>
        </div>
        <div class="filter-chips" role="group" aria-label="Pengaturan Tampilan Kartu">
          <span class="stat-lbl" style="align-self:center;">😀 Emot:</span>
          ${renderEmojiSizeChipsHtml()}
          ${quickEmojiBtnHtml}
          <span class="stat-lbl" style="align-self:center;margin-left:4px;">Romaji:</span>
          ${[["on", "ON"], ["back", "Intip"], ["off", "OFF"]].map(([m, lbl]) => `<button type="button" class="filter-chip ${state.kotobaRomajiMode === m ? "is-active" : ""}" data-kromaji="${m}">${lbl}</button>`).join("")}
        </div>
      </div>
      ` : ""}
    `;

    if (subMode === "flip") {
      const q = state.kotobaSearch.trim();
      const allGlobal = getAllKotobaForGlobalSearch();
      const searchBase = (state.kotobaSearchGlobal && q)
        ? filterKotobaPool(allGlobal, state.kotobaPoolFilter, masteredSet, reviewSet).filtered
        : poolStats.filtered;
      const filtered = q
        ? searchGlobalKotobaN4(searchBase, q, { dir: state.kotobaSearchDir, limit: 0 }).results
        : searchBase;
      const crossBabHits = (filtered.length === 0 && q && !state.kotobaSearchGlobal)
        ? searchGlobalKotobaN4(allGlobal, q, { dir: state.kotobaSearchDir, limit: 0 }).total
        : 0;
      const batchRaw = String(state.kotobaBatchSize || "10");
      const batchNum = batchRaw === "all" ? Math.max(1, filtered.length) : Math.max(5, Number(batchRaw) || 10);
      const totalPages = Math.max(1, Math.ceil(filtered.length / batchNum));
      const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
      state.kotobaGridPage = page;
      const visible = filtered.slice(page * batchNum, (page + 1) * batchNum);
      const frontIsJp = state.kotobaFlipDir !== "id2jp";
      const showFrontRomaji = state.kotobaRomajiMode === "on";
      const showBackRomaji = state.kotobaRomajiMode !== "off";
      const allOpenOnPage = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
      const waveAllMastered = visible.length > 0 && visible.every((w) => masteredSet.has(w.id));
      const nextWaveCount = Math.min(batchNum, Math.max(0, filtered.length - (page + 1) * batchNum));

      const waveToolbarHtml = `
        <div class="kotoba-grid-toolbar">
          <div class="filter-chips" role="group" aria-label="Jumlah Kartu Per Gelombang">
            <span class="stat-lbl" style="align-self:center;">Tampil:</span>
            ${[["5", "🎯 5 Kartu"], ["10", "10 Kartu"], ["15", "15 Kartu"], ["all", `🗂️ Semua (${filtered.length})`]].map(([sz, lbl]) => `
              <button type="button" class="filter-chip ${batchRaw === sz ? "is-active" : ""}" data-kbatch="${sz}">${lbl}</button>
            `).join("")}
          </div>
          <div class="filter-chips">
            <button type="button" class="filter-chip ${frontIsJp ? "is-active" : ""}" data-kflip-dir="jp2id">🇯🇵→🇮🇩</button>
            <button type="button" class="filter-chip ${!frontIsJp ? "is-active" : ""}" data-kflip-dir="id2jp">🇮🇩→🇯🇵</button>
            <button type="button" class="pill-btn" id="btnKotobaFlipAllOpen">${allOpenOnPage ? "🙈 Tutup Semua" : "👀 Buka Semua"}</button>
            <button type="button" class="pill-btn" id="btnKotobaFlipAllClose">🙈 Reset Balik</button>
            <button type="button" class="pill-btn" id="btnKotobaShuffleGrid">🔀 Acak</button>
            ${state.kotobaShuffledOrder ? `<button type="button" class="pill-btn" id="btnKotobaResetOrder">📋 Urut Buku</button>` : ""}
            <button type="button" class="filter-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnKotobaAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
          </div>
          <div class="kotoba-search-row">
            <input type="search" class="kotoba-search-input" id="inputKotobaSearch" placeholder="🔍 Cari kana / kanji / romaji / arti..." value="${escapeHtml(state.kotobaSearch)}" aria-label="Cari kosakata">
            <button type="button" class="filter-chip ${state.kotobaSearchGlobal ? "is-active" : ""}" data-kotoba-global-toggle="1" aria-pressed="${state.kotobaSearchGlobal}">🌐 Cari Semua Bab</button>
            <div class="filter-chips" role="group" aria-label="Arah pencarian kotoba">
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "all" ? "is-active" : ""}" data-ksearch-dir="all">Semua</button>
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "jp-id" ? "is-active" : ""}" data-ksearch-dir="jp-id">JP → ID</button>
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "id-jp" ? "is-active" : ""}" data-ksearch-dir="id-jp">ID → JP</button>
            </div>
          </div>
        </div>
      `;

      const waveBannerHtml = waveAllMastered
        ? `
          <div class="kotoba-wave-banner">
            <span>🎉 Mantap! Semua <strong>${visible.length} kartu</strong> di kelompok ini sudah ditandai hafal.</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${page + 1 < totalPages ? `<button type="button" class="pill-btn pill-btn-accent" id="btnKotobaNextWaveBanner">⏭️ Lanjut ${nextWaveCount} Kartu Berikutnya →</button>` : ""}
              <button type="button" class="pill-btn" id="btnKotobaDoneGoQuiz">🏆 Uji di Kuis Kotoba →</button>
            </div>
          </div>
        `
        : "";

      let gridBodyHtml = "";
      if (filtered.length === 0) {
        gridBodyHtml = `
          <div class="example-row" style="margin-top:14px;text-align:center;padding:24px;">
            <h3>${poolStats.mode === "unmastered" ? `Semua kata di Bab ${bab} sudah hafal!` : "Tidak ada kata cocok pada filter aktif."}</h3>
            <p class="stat-lbl" style="margin-top:4px;">${crossBabHits > 0 ? `Ditemukan <strong>${crossBabHits} kata</strong> di bab lain untuk "<strong>${escapeHtml(q)}</strong>".` : 'Ubah filter ke "Semua" atau hapus kata kunci pencarian untuk melihat kembali seluruh kartu.'}</p>
            <div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              ${crossBabHits > 0 ? `<button type="button" class="pill-btn pill-btn-accent" data-enable-kotoba-global="1">🌐 Tampilkan ${crossBabHits} Hasil Lintas Bab</button>` : ""}
              <button type="button" class="pill-btn" id="btnKotobaResetFilter">Tampilkan Semua Kata (${poolStats.counts.all})</button>
            </div>
          </div>
        `;
      } else {
        const cardsHtml = visible.map((w) => {
          const isFlipped = Boolean(state.kotobaFlippedMap[w.id]);
          const isMastered = masteredSet.has(w.id);
          const isReview = !isMastered && reviewSet.has(w.id);
          const jpDisplay = w.kanji || w.kana;
          const kChars = extractKanjiChars(w.kanji || "");
          const emojiChar = getKotobaEmojiSize() !== "off" ? inferKotobaEmoji(w) : "";
          const emojiCls = getKotobaEmojiSize() === "large" ? "kotoba-card-emoji-lg" : "kotoba-card-emoji-md";
          const emojiHtml = emojiChar ? `<div class="${emojiCls}" aria-hidden="true">${emojiChar}</div>` : "";
          const badgeStatus = state.kotobaSearchGlobal
            ? `Bab ${w.bab}${isMastered ? " · ✅" : isReview ? " · 🔁" : ""}`
            : (isMastered ? "✅ Hafal" : isReview ? "🔁 Ulang" : `Bab ${w.bab}`);
          const edBadge = isLegacyOnlyItem(w) ? ` <span class="edition-pill is-legacy">Ed.1</span>` : "";
          const isFocus = state.kotobaFocusId && state.kotobaFocusId === w.id;

          return `
            <article data-kcard-wrap="${escapeHtml(w.id)}" class="kotoba-multi-card ${isFlipped ? "is-flipped" : ""} ${isMastered ? "is-mastered" : isReview ? "is-review" : ""} ${isLegacyOnlyItem(w) ? "is-ed1-archive" : ""} ${isFocus ? "is-search-highlight" : ""}">
              <div class="kotoba-card-face" role="button" tabindex="0" data-kcard-flip="${escapeHtml(w.id)}" aria-pressed="${isFlipped}">
                <div class="kotoba-card-top">
                  <span class="kotoba-card-badge">${badgeStatus}${edBadge}</span>
                  <span style="display:flex;align-items:center;gap:6px;">
                    <span>${isFlipped ? "JAWABAN" : frontIsJp ? "🇯🇵→🇮🇩" : "🇮🇩→🇯🇵"}</span>
                    <button type="button" class="pill-btn tts-btn-sm" data-speak="${escapeHtml(jpDisplay)}" title="Putar suara" aria-label="Putar audio">🔊</button>
                  </span>
                </div>
                <div class="kotoba-card-body">
                  ${emojiHtml}
                  ${
                    !isFlipped
                      ? frontIsJp
                        ? `
                          <div class="kotoba-card-jp">${renderFuriganaHtml(jpDisplay)}</div>
                          ${w.kanji && w.kanji !== w.kana ? `<div class="kotoba-card-kanji">${escapeHtml(w.kana)}</div>` : ""}
                          ${showFrontRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                        `
                        : `
                          <div class="kotoba-card-arti" style="font-size:16.5px;">${escapeHtml(w.arti || "")}</div>
                        `
                      : `
                        <div class="kotoba-card-jp">${renderFuriganaHtml(jpDisplay)}</div>
                        ${w.kanji && w.kanji !== w.kana ? `<div class="kotoba-card-kanji">${escapeHtml(w.kana)}</div>` : ""}
                        ${showBackRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                        <div class="kotoba-card-arti">${escapeHtml(w.arti || "")}</div>
                      `
                  }
                </div>
                <div class="kotoba-card-hint">${isFlipped ? "Klik untuk tutup kembali" : "Klik kartu untuk flip arti"}</div>
              </div>
              <div class="kotoba-card-actions ${kChars.length ? "has-write" : ""}">
                <button type="button" class="kotoba-act-btn is-known ${isMastered ? "is-active" : ""}" data-km-toggle="${escapeHtml(w.id)}">✅ Sudah Hafal</button>
                <button type="button" class="kotoba-act-btn is-review ${isReview ? "is-active" : ""}" data-kr-toggle="${escapeHtml(w.id)}">🔁 Belum</button>
                ${kChars.length ? `<button type="button" class="kotoba-act-btn is-write" data-write-word-chars="${escapeHtml(kChars.join(""))}" data-write-bab="${bab}" title="Latih tulis Kanji kata ini">✍️</button>` : ""}
              </div>
            </article>
          `;
        }).join("");

        const rangeStart = page * batchNum + 1;
        const rangeEnd = page * batchNum + visible.length;
        const waveNavHtml = totalPages > 1
          ? `
            <div class="kotoba-wave-nav">
              <button type="button" class="pill-btn" id="btnKotobaPrevWave" ${page <= 0 ? "disabled" : ""}>← Sebelumnya</button>
              <span class="kotoba-wave-info">Gelombang <strong>${page + 1}</strong> / ${totalPages} · Tampil ${rangeStart}–${rangeEnd} dari ${filtered.length} kata</span>
              <button type="button" class="pill-btn pill-btn-accent" id="btnKotobaNextWave" ${page + 1 >= totalPages ? "disabled" : ""}>Berikutnya →</button>
            </div>
          `
          : `<div class="stat-lbl" style="margin-top:12px;">Menampilkan semua ${filtered.length} kartu pada gelombang ini.</div>`;

        gridBodyHtml = `
          ${waveBannerHtml}
          <div class="kotoba-multi-grid">${cardsHtml}</div>
          ${waveNavHtml}
        `;
      }

      return `<section class="block-card">${modeBar}${waveToolbarHtml}${gridBodyHtml}</section>`;
    }

    if (subMode === "kquiz") {
      const kq = state.kquizSession;
      const wrongInfo = getKotobaWrongPool(profile, bab);
      const kStatsFull = ensureKotobaProfile(profile);
      let bodyHtml = "";
      if (!kq) {
        const isExamScope = state.kquizScope === "all";
        const isRecallMode = state.kquizMode === "recall";
        const isWrongEmpty = state.kquizScope === "wrong" && wrongInfo.pool.length === 0;
        const wrongScopeLabel = wrongInfo.babCount > 0
          ? `🔄 Ulangi Kotoba Salah (Bab ${bab}: ${wrongInfo.babCount})`
          : `🔄 Ulangi Kotoba Salah (${wrongInfo.totalCount})`;
        const emojiQuizOn = Boolean(state.prefs?.kotobaQuizEmojiOnId2Jp);
        const copyLockOn = state.prefs?.kotobaRecallCopyLock !== false;
        const autoImeOn = Boolean(state.prefs?.kotobaRecallAutoIme);
        const preferRareOn = state.prefs?.kotobaPreferRare !== false;
        const autoRequeueOn = state.prefs?.kotobaAutoRequeue !== false;
        const { pool: setupPool } = resolveScopedKotobaQuizPool(profile, state.kquizScope, bab);
        const seenBucket = getActiveKotobaSeenBucket(state.kquizScope, state.kquizMode);
        const seenSummary = summarizeSeenCounts(setupPool, kStatsFull.seenCounts?.[seenBucket] || {});
        const recallBestScore = kStatsFull.recallChapterScores?.[scopeKey];
        const recallAch = isRecallMode
          ? summarizeKotobaRecallAchievements(kStatsFull, getAllKotobaRaw(), getAllKotobaByBabMap())
          : null;
        const countPresets = isRecallMode ? [5, 10, 20, 30, 50, "all"] : [5, 10, 20, 30, 50];
        const currentCountVal = isRecallMode ? state.kquizCount : clampKotobaQuizCount(state.kquizCount);

        bodyHtml = `
          <div class="toolbar-row" style="margin-bottom:10px;">
            <div class="pill-row" style="margin:0;">
              <span class="edition-pill">Streak ${isRecallMode ? "Isian" : "MCQ"}: ${isRecallMode ? (kStatsFull.recallBestStreak || 0) : (kStatsFull.bestStreak || 0)}</span>
              <span class="edition-pill">Total Dijawab: ${kStatsFull.totalPlayed || 0}</span>
              <span class="edition-pill">🔄 Ronde ${seenSummary.currentRound} · Sisa ${seenSummary.remainingInRound}/${seenSummary.total}</span>
              ${isRecallMode && recallBestScore ? `<span class="edition-pill mastery-pill">Skor Isian (${scopeKey}): ${recallBestScore.bestPct}%</span>` : bestScore ? `<span class="edition-pill">Skor Terbaik (${scopeKey}): ${bestScore.bestPct}%</span>` : ""}
              ${wrongInfo.totalCount > 0 ? `<span class="edition-pill">🔄 Kotoba Salah: ${wrongInfo.babCount > 0 ? `${wrongInfo.babCount} Bab ${bab}` : `${wrongInfo.totalCount} Total`}</span>` : ""}
            </div>
            ${seenSummary.seenAtLeastOnce > 0 ? `<button type="button" class="pill-btn" id="btnResetDesktopKQuizSeen">🔄 Reset Ronde</button>` : ""}
          </div>
          <div class="kquiz-setup-grid">
            <div class="toolbar-row">
              <select id="selectKQuizScope" class="search-input" style="flex:0 0 auto;min-width:190px;" aria-label="Pilih cakupan kuis kotoba">
                <option value="chapter" ${state.kquizScope === "chapter" ? "selected" : ""}>Bab ${bab} Saja (${testablePool.length})</option>
                <option value="unmastered" ${state.kquizScope === "unmastered" ? "selected" : ""}>🎯 Belum Hafal Bab ${bab} (${poolStats.counts.unmastered})</option>
                <option value="review" ${state.kquizScope === "review" ? "selected" : ""}>🔁 Ditandai Ulang Bab ${bab} (${poolStats.counts.review})</option>
                <option value="wrong" ${state.kquizScope === "wrong" ? "selected" : ""}>${wrongScopeLabel}</option>
                <option value="all" ${state.kquizScope === "all" ? "selected" : ""}>Kuis Akhir Kotoba 26–50</option>
              </select>
              <select id="selectKQuizDir" class="search-input" style="flex:0 0 auto;min-width:195px;" aria-label="Pilih arah kuis kotoba">
                <option value="jp2id" ${state.kquizDir === "jp2id" ? "selected" : ""}>🇯🇵→🇮🇩 Arti Indonesia</option>
                <option value="id2jp" ${state.kquizDir === "id2jp" ? "selected" : ""}>🇮🇩→🇯🇵 Ketik / Pilih Jepang</option>
                <option value="mix" ${state.kquizDir === "mix" ? "selected" : ""}>🔀 Campur 2 Arah</option>
                ${!isRecallMode ? `<option value="emoji" ${state.kquizDir === "emoji" ? "selected" : ""}>😀 Tebak Emot (MCQ)</option>` : ""}
              </select>
              <select id="selectKQuizMode" class="search-input" style="flex:0 0 auto;min-width:180px;" aria-label="Pilih mode soal kuis kotoba">
                <option value="mcq" ${state.kquizMode === "mcq" ? "selected" : ""}>Pilihan Ganda (MCQ)</option>
                <option value="recall" ${state.kquizMode === "recall" ? "selected" : ""}>Recall (Ketik Kana/Kanji)</option>
                <option value="mixed" ${state.kquizMode === "mixed" ? "selected" : ""}>Campuran MCQ + Recall</option>
              </select>
            </div>
            <div class="toolbar-row kquiz-micro-row">
              <div class="filter-chips" role="group" aria-label="Preset Micro-Batch Jumlah Soal">
                <span class="stat-lbl" style="align-self:center;">Batch:</span>
                ${countPresets.map((n) => `
                  <button type="button" class="filter-chip ${String(currentCountVal) === String(n) ? "is-active" : ""}" data-kquiz-count="${n}">${n === "all" ? `🗂️ Semua (${setupPool.length})` : `${n} Soal`}</button>
                `).join("")}
                <label style="display:flex;align-items:center;gap:6px;font-size:13px;margin-left:4px;">
                  <span>Custom (1–50):</span>
                  <input type="number" id="inputKQuizCount" class="search-input" min="1" max="50" value="${currentCountVal === "all" ? Math.min(50, setupPool.length || 20) : currentCountVal}" style="width:74px;min-width:74px;">
                </label>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="pill-btn" id="btnQuickMicroKQuiz5" data-kquiz-quick="5" ${isWrongEmpty ? "disabled" : ""}>⚡ Micro-Batch 5</button>
                <button type="button" class="pill-btn" id="btnQuickMicroKQuiz10" data-kquiz-quick="10" ${isWrongEmpty ? "disabled" : ""}>⚡ Quick 10</button>
                <button type="button" class="pill-btn pill-btn-accent" id="btnStartDesktopKQuiz" ${isWrongEmpty ? "disabled" : ""}>Mulai Kuis Kotoba</button>
              </div>
            </div>
            ${
              !isExamScope
                ? `
                  <div class="kquiz-helper-toggles" role="group" aria-label="Pengaturan Bantu Hafal Latihan">
                    <button type="button" class="filter-chip ${preferRareOn ? "is-active" : ""}" id="btnToggleKQuizPreferRare" aria-pressed="${preferRareOn}">🎯 Jarang Keluar (0/N): ${preferRareOn ? "ON" : "OFF"}</button>
                    <button type="button" class="filter-chip ${autoRequeueOn ? "is-active" : ""}" id="btnToggleKQuizAutoRequeue" aria-pressed="${autoRequeueOn}">🔁 Auto-Retry Salah: ${autoRequeueOn ? "ON" : "OFF"}</button>
                    <button type="button" class="filter-chip ${emojiQuizOn ? "is-active" : ""}" id="btnToggleKQuizEmoji" aria-pressed="${emojiQuizOn}">🖼️ Emoji Petunjuk (🇮🇩→🇯🇵): ${emojiQuizOn ? "ON" : "OFF"}</button>
                    <button type="button" class="filter-chip ${copyLockOn ? "is-active" : ""}" id="btnToggleKQuizCopyLock" aria-pressed="${copyLockOn}">🔒 Tulis Ulang Saat Salah: ${copyLockOn ? "ON" : "OFF"}</button>
                    <button type="button" class="filter-chip ${autoImeOn ? "is-active" : ""}" id="btnToggleKQuizAutoIme" aria-pressed="${autoImeOn}">⌨️ Auto-IME Romaji→Kana: ${autoImeOn ? "ON" : "OFF"}</button>
                  </div>
                `
                : `
                  <div class="kquiz-exam-notice">🎓 Mode Ujian Akhir Kotoba 26–50 aktif: murni tanpa emoji petunjuk, tanpa 💡 Petunjuk, tanpa 🧩 Blok Kana, tanpa Copy-Lock, dan tanpa Auto-Retry.</div>
                `
            }
            ${recallAch ? `
              <div class="example-row" style="margin-top:4px;">
                <div class="toolbar-row" style="margin-bottom:6px;">
                  <strong>✍️ Achievement Isian Terpisah (${recallAch.unlockedCount}/${recallAch.totalCount})</strong>
                  <span class="stat-lbl">${recallAch.totalMastered} kata hafal ketik · ${recallAch.passedBabs}/25 bab tuntas</span>
                </div>
                <div class="recall-ach-grid">
                  ${recallAch.achievements.map((a) => `
                    <span class="recall-ach-chip ${a.unlocked ? "is-unlocked" : ""}" title="${escapeHtml(a.desc)}">
                      ${a.icon} ${escapeHtml(a.title)} (${escapeHtml(a.progressText)})
                    </span>
                  `).join("")}
                </div>
              </div>
            ` : ""}
            ${isWrongEmpty ? `<div class="trap-box">Belum ada kotoba salah yang tersimpan. Kerjakan kuis terlebih dahulu atau pilih cakupan lain.</div>` : ""}
          </div>
        `;
      } else if (kq.finished) {
        let ok = 0;
        kq.questions.forEach((q, i) => {
          const ans = kq.results[i];
          if (ans?.correct) ok += 1;
        });
        const pct = kq.questions.length ? Math.round((ok / kq.questions.length) * 100) : 0;
        const retryCount = kq.questions.filter((q) => q?._isRetry).length;
        const wrongAfterCount = getKotobaWrongPool(profile, bab).babCount;
        const missedSeen = new Set();
        const missedCards = [];
        kq.questions.forEach((q, i) => {
          if (!kq.results[i]?.correct && q?.card && !missedSeen.has(q.card.id)) {
            missedSeen.add(q.card.id);
            missedCards.push(q.card);
          }
        });
        const scopeLabel = kq.scope === "all"
          ? "Gabungan Bab 26–50"
          : kq.scope === "wrong"
            ? `Ulangi Kotoba Salah (Bab ${bab})`
            : `Bab ${bab}`;
        bodyHtml = `
          <div class="example-row" style="display:flex;flex-direction:column;gap:10px;">
            <div>
              <h2>Hasil Kuis Kotoba (${scopeLabel}): ${pct}% (${ok}/${kq.questions.length})</h2>
              <p class="stat-lbl">Tersimpan ke profil · Streak sesi: ${kq.sessionStreak}${retryCount > 0 ? ` · ${retryCount} ulang otomatis` : ""}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${kq.scope !== "all" && wrongAfterCount > 0 ? `<button type="button" class="pill-btn pill-btn-accent" id="btnDesktopRetryWrongKQuiz">🔄 Ulangi ${wrongAfterCount} Kotoba Salah</button>` : ""}
              <button type="button" class="pill-btn ${kq.scope !== "all" && wrongAfterCount > 0 ? "" : "pill-btn-accent"}" id="btnStartDesktopKQuiz">Main Lagi</button>
              <button type="button" class="pill-btn" id="btnResetDesktopKQuiz">Ubah Pengaturan</button>
            </div>
            ${missedCards.length > 0 ? `
              <div style="margin-top:4px;border-top:1px solid var(--color-border);padding-top:10px;">
                <strong style="font-size:13px;">📌 Rekap Kata Salah Sesi Ini (${missedCards.length}):</strong>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;margin-top:6px;">
                  ${missedCards.map((mc) => `
                    <div class="example-row" style="padding:8px 10px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <div style="min-width:0;">
                        <div class="jp-main" style="font-size:15px;">${renderFuriganaHtml(mc.kanji || mc.kana)}</div>
                        <div class="romaji" style="font-size:11.5px;">${escapeHtml(mc.romaji || "")}</div>
                        <div class="stat-lbl">${escapeHtml(mc.arti || "")}</div>
                      </div>
                      <button type="button" class="pill-btn" data-speak="${escapeHtml(mc.kanji || mc.kana)}">🔊</button>
                    </div>
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </div>
        `;
      } else {
        const q = kq.questions[kq.idx];
        const res = kq.results[kq.idx];
        const jpSpeak = q.card.kanji || q.card.kana;
        const isPractice = kq.scope !== "all";
        const showPromptEmoji = shouldShowKotobaPromptEmoji({
          scope: kq.scope,
          mode: q.kind,
          dir: q.dir,
          emojiSize: state.prefs?.kotobaEmojiSize,
          quizEmojiOnId2Jp: state.prefs?.kotobaQuizEmojiOnId2Jp
        });
        const promptEmojiHtml = showPromptEmoji ? kotobaEmojiHtml(q.card) : "";
        const hintClicks = isPractice ? Number(kq.hintClicksByIdx?.[kq.idx] || 0) : 0;
        const hintState = isPractice && q.kind === "recall" ? buildKotobaHintState(q.card, hintClicks, q.dir) : null;
        const blocksOpen = isPractice && !res && isKQuizBlocksOpen(kq, kq.idx, q);
        const blocksData = blocksOpen ? ensureKQuizBlocks(kq, kq.idx, q) : null;
        const selectedBlockIds = blocksOpen ? (kq.selectedBlocksByIdx?.[kq.idx] || []) : [];
        const selectedBlockSet = new Set(selectedBlockIds);
        const consecutiveMisses = kq.retryRecords?.[q.card.id]?.consecutiveMisses || 0;
        const blocksAutoOpened = blocksOpen && kq.blocksOpenByIdx?.[kq.idx] === undefined && consecutiveMisses >= 2;
        const copyLockActive = isPractice && state.prefs?.kotobaRecallCopyLock !== false && q.kind === "recall" && Boolean(res && !res.correct);
        const copyLockPassed = Boolean(kq.copyLockPassedByIdx?.[kq.idx]);
        const copyLockBlocked = isKQuizCopyLockBlocked(kq);
        const copyTarget = q.dir === "jp2id" ? q.card.arti : (q.card.kana || q.card.kanji || "");
        const dirBadge = q.dir === "emoji" ? "😀 Tebak Emot" : q.dir === "id2jp" ? "🇮🇩→🇯🇵" : "🇯🇵→🇮🇩";
        const repeatNotice = buildRepeatNotice({
          seenBefore: q.seenBefore,
          roundNumber: (q.seenBefore || 0) + 1,
          isRetry: Boolean(q._isRetry)
        });

        let questionHtml = "";
        if (q.kind === "mcq") {
          if (q.dir === "emoji") {
            questionHtml = `
              <div class="toolbar-row">
                <div class="stat-lbl">Pilih kata Jepang yang paling sesuai dengan emoji berikut:</div>
                ${res ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(jpSpeak)}">🔊</button>` : ""}
              </div>
              <div class="kquiz-emoji-prompt" aria-label="Emoji petunjuk">${escapeHtml(q.emoji || q.prompt)}</div>
              <div class="quiz-opt-list">
                ${q.options.map((opt, i) => {
                  let cls = "quiz-opt-btn";
                  if (res) {
                    if (i === q.answer) cls += " is-correct";
                    else if (i === res.picked) cls += " is-wrong";
                  }
                  return `
                    <button type="button" class="${cls}" data-kquiz-opt="${i}" ${res ? "disabled" : ""}>
                      <span class="kquiz-opt-main">
                        <span class="jp-main" style="font-size:17px;line-height:1.5;">${renderFuriganaHtml(opt.text)}</span>
                        ${opt.sub ? `<span class="kquiz-opt-sub">${escapeHtml(opt.sub)}</span>` : ""}
                      </span>
                    </button>
                  `;
                }).join("")}
              </div>
            `;
          } else if (q.dir === "id2jp") {
            questionHtml = `
              <div class="toolbar-row">
                <div class="kquiz-prompt-id">${promptEmojiHtml}${escapeHtml(q.prompt)}</div>
                ${res ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(jpSpeak)}">🔊</button>` : ""}
              </div>
              <div class="quiz-opt-list">
                ${q.options.map((opt, i) => {
                  let cls = "quiz-opt-btn";
                  if (res) {
                    if (i === q.answer) cls += " is-correct";
                    else if (i === res.picked) cls += " is-wrong";
                  }
                  return `
                    <button type="button" class="${cls}" data-kquiz-opt="${i}" ${res ? "disabled" : ""}>
                      <span class="kquiz-opt-main">
                        <span class="jp-main" style="font-size:17px;line-height:1.5;">${renderFuriganaHtml(opt.text)}</span>
                        ${opt.sub ? `<span class="kquiz-opt-sub">${escapeHtml(opt.sub)}</span>` : ""}
                      </span>
                    </button>
                  `;
                }).join("")}
              </div>
            `;
          } else {
            questionHtml = `
              <div class="toolbar-row">
                <div class="jp-main" style="font-size:24px;">${promptEmojiHtml}${renderFuriganaHtml(q.prompt)}</div>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(jpSpeak)}">🔊</button>
              </div>
              ${q.romaji ? `<div class="romaji">${escapeHtml(q.romaji)}</div>` : ""}
              <div class="quiz-opt-list">
                ${q.options.map((opt, i) => {
                  let cls = "quiz-opt-btn";
                  if (res) {
                    if (i === q.answer) cls += " is-correct";
                    else if (i === res.picked) cls += " is-wrong";
                  }
                  return `<button type="button" class="${cls}" data-kquiz-opt="${i}" ${res ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
                }).join("")}
              </div>
            `;
          }
        } else {
          const recallPromptHtml = q.dir === "jp2id"
            ? `
              <div class="toolbar-row" style="margin-top:4px;">
                <div>
                  <div class="jp-main" style="font-size:24px;">${renderFuriganaHtml(q.prompt)}</div>
                  ${q.kanaSub ? `<div class="kotoba-card-kanji">${escapeHtml(q.kanaSub)}</div>` : ""}
                </div>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(jpSpeak)}">🔊</button>
              </div>
            `
            : `<div class="kquiz-prompt-id" style="margin-top:4px;">${promptEmojiHtml}"${escapeHtml(q.prompt)}"</div>`;

          const practiceControlsHtml = isPractice && !res
            ? `
              <div class="kquiz-practice-bar">
                <button type="button" class="pill-btn" id="btnKQuizHint" ${!hintState || hintState.maxReveal === 0 || !hintState.hasMore ? "disabled" : ""}>
                  💡 Petunjuk${hintClicks > 0 && hintState ? ` (${hintState.revealedCount}/${hintState.maxReveal})` : ""}
                </button>
                ${q.dir === "id2jp" ? `
                  <button type="button" class="pill-btn ${blocksOpen ? "pill-btn-accent" : ""}" id="btnKQuizToggleBlocks">🧩 Susun Blok Kana</button>
                  <button type="button" class="filter-chip ${state.prefs?.kotobaRecallAutoIme ? "is-active" : ""}" id="btnToggleKQuizAutoImeLive" aria-pressed="${Boolean(state.prefs?.kotobaRecallAutoIme)}">⌨️ Auto-IME: ${state.prefs?.kotobaRecallAutoIme ? "ON" : "OFF"}</button>
                ` : ""}
              </div>
              ${hintState && hintState.revealedCount > 0 ? `
                <div class="kquiz-hint-box">
                  💡 Petunjuk (${hintState.revealedCount}/${hintState.maxReveal}): <strong>${escapeHtml(hintState.masked)}</strong>
                  <span class="stat-lbl">· memakai petunjuk akan mengulang kata ini +3–5 soal lagi</span>
                </div>
              ` : ""}
              ${blocksOpen && blocksData ? `
                <div class="kquiz-blocks-wrap">
                  <div class="toolbar-row" style="margin-bottom:6px;">
                    <span style="font-size:12.5px;font-weight:700;">🧩 Susun Blok Kana${blocksAutoOpened ? " (Otomatis aktif setelah 2× salah)" : ""}</span>
                    <div style="display:flex;gap:6px;">
                      <button type="button" class="pill-btn" id="btnKQuizBlockUndo" ${selectedBlockIds.length === 0 ? "disabled" : ""}>⌫ Hapus 1</button>
                      <button type="button" class="pill-btn" id="btnKQuizBlockClear" ${selectedBlockIds.length === 0 ? "disabled" : ""}>🗑️ Reset Blok</button>
                    </div>
                  </div>
                  <div class="kquiz-blocks-pool">
                    ${blocksData.blocks.map((blk) => {
                      const isUsed = selectedBlockSet.has(blk.id);
                      return `<button type="button" class="kquiz-kana-block ${isUsed ? "is-used" : ""}" data-kquiz-block-id="${escapeHtml(blk.id)}" aria-pressed="${isUsed}">${escapeHtml(blk.text)}</button>`;
                    }).join("")}
                  </div>
                </div>
              ` : ""}
            `
            : "";

          questionHtml = `
            <div>
              <div class="stat-lbl">${escapeHtml(q.hint)}</div>
              ${recallPromptHtml}
              <div class="recall-row">
                <input type="text" id="inputDesktopRecall" class="search-input" placeholder="${escapeHtml(q.placeholder || (q.dir === "jp2id" ? "Ketik arti Bahasa Indonesia..." : "Ketik Kana / Kanji / Romaji..."))}" value="${escapeHtml(kq.recallDraft || "")}" ${res ? "disabled" : ""}>
                <button type="button" class="pill-btn pill-btn-accent" id="btnCheckDesktopRecall" ${res ? "disabled" : ""}>Cek Jawaban</button>
              </div>
              ${kq.recallError && !res ? `<div class="stat-lbl" role="alert" style="color:var(--zone-amber-fg);margin-top:4px;font-weight:700;">${escapeHtml(kq.recallError)}</div>` : ""}
              ${practiceControlsHtml}
            </div>
          `;
        }

        const feedbackHtml = res
          ? `
            <div class="kquiz-feedback-box ${res.correct ? "is-correct" : "is-wrong"}">
              <div>
                <strong>${res.correct ? "✅ Benar!" : "❌ Kurang tepat."}</strong>
                Jawaban: ${kotobaEmojiHtml(q.card)}<span class="jp-main" style="font-size:16px;">${renderFuriganaHtml(jpSpeak)}</span> (${escapeHtml(q.card.romaji || "")}) — ${escapeHtml(q.card.arti)}
                <button type="button" class="pill-btn" style="margin-left:8px;" data-speak="${escapeHtml(jpSpeak)}">🔊</button>
              </div>
              ${res.retryInfo?.queued ? `<div class="kquiz-retry-note">🔁 Kata ini dijadwalkan ulang +${res.retryInfo.offset} soal lagi (${res.retryInfo.retriesQueued}/3)${res.retryInfo.usedHint && res.correct ? " karena memakai petunjuk" : ""}.</div>` : ""}
              ${res.retryInfo?.maxReached ? `<div class="kquiz-retry-note">⚠️ Batas ulang sesi (3×) untuk kata ini sudah tercapai.</div>` : ""}
              ${res.retryInfo?.autoOpenBlocksNext ? `<div class="kquiz-retry-note">🧩 Susun Blok Kana akan otomatis terbuka saat kata ini muncul lagi.</div>` : ""}
            </div>
            ${
              copyLockActive
                ? !copyLockPassed
                  ? `
                    <div class="kquiz-copylock-box">
                      <div class="kquiz-copylock-title">🔒 Copy-Lock Aktif — Tulis ulang jawaban benar 1× untuk membuka tombol lanjut:</div>
                      <div class="kquiz-copylock-target">Target: <strong>${escapeHtml(copyTarget)}</strong></div>
                      <div class="recall-row">
                        <input type="text" id="inputKQuizCopyLock" class="search-input" placeholder="${escapeHtml(q.placeholder || "")}" value="${escapeHtml(kq.copyLockDraft || "")}">
                        <button type="button" class="pill-btn pill-btn-accent" id="btnKQuizVerifyCopyLock">✓ Verifikasi</button>
                      </div>
                      ${kq.copyLockError ? `<div class="kquiz-copylock-err">${escapeHtml(kq.copyLockError)}</div>` : ""}
                    </div>
                  `
                  : `<div class="kquiz-copylock-box is-unlocked">🔓 Terbuka! Jawaban ulang sudah benar — silakan lanjut ke soal berikutnya.</div>`
                : ""
            }
            <div style="margin-top:10px;">
              <button type="button" class="pill-btn pill-btn-accent" id="btnNextDesktopKQuiz" ${copyLockBlocked ? "disabled" : ""}>${kq.idx + 1 < kq.questions.length ? "Soal Berikutnya →" : "Selesaikan & Simpan"}</button>
            </div>
          `
          : "";

        bodyHtml = `
          <div class="toolbar-row" style="margin-bottom:8px;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="edition-pill">Soal ${kq.idx + 1} / ${kq.questions.length} · ${q.kind === "recall" ? "Recall Ketik" : "MCQ"} · ${dirBadge}</span>
              ${repeatNotice ? `<span class="edition-pill repeat-notice-pill">${escapeHtml(repeatNotice)}</span>` : ""}
              ${!isPractice ? `<span class="edition-pill">🎓 Ujian Akhir</span>` : ""}
            </div>
            <button type="button" class="pill-btn" id="btnResetDesktopKQuiz">Keluar</button>
          </div>
          <div class="kquiz-prompt-card">
            ${questionHtml}
          </div>
          ${feedbackHtml}
        `;
      }
      return `<section class="block-card">${modeBar}${bodyHtml}</section>`;
    }

    const q = state.kotobaSearch.trim();
    const allGlobal = getAllKotobaForGlobalSearch();
    const baseFiltered = (state.kotobaSearchGlobal && q)
      ? filterKotobaPool(allGlobal, state.kotobaPoolFilter, masteredSet, reviewSet).filtered
      : poolStats.filtered;
    const filtered = q
      ? searchGlobalKotobaN4(baseFiltered, q, { dir: state.kotobaSearchDir, limit: 0 }).results
      : baseFiltered;
    const crossBabHits = (filtered.length === 0 && q && !state.kotobaSearchGlobal)
      ? searchGlobalKotobaN4(allGlobal, q, { dir: state.kotobaSearchDir, limit: 0 }).total
      : 0;
    const hideMeaning = Boolean(state.kotobaTableHideMeaning);

    const rows = filtered.map((w) => {
      const jpText = w.kanji || w.kana;
      const isMastered = masteredSet.has(w.id);
      const isReview = reviewSet.has(w.id);
      const kChars = extractKanjiChars(w.kanji || "");
      const artiHidden = hideMeaning && !state.kotobaTableRevealed?.[w.id];
      const isFocus = state.kotobaFocusId && state.kotobaFocusId === w.id;
      return `
        <tr data-ktable-wrap="${escapeHtml(w.id)}" class="kotoba-table-row ${isMastered ? "is-mastered" : ""} ${isFocus ? "is-search-highlight" : ""}" data-ktable-reveal="${escapeHtml(w.id)}">
          <td style="font-family:var(--font-jp);font-weight:600;">${kotobaEmojiHtml(w)}${escapeHtml(w.kana || "")}${state.kotobaSearchGlobal ? ` <span class="gkb-badge gkb-badge-minna">Bab ${w.bab}</span>` : ""}</td>
          <td>
            <div class="jp-main">${renderFuriganaHtml(jpText)}</div>
            ${state.kotobaRomajiMode !== "off" ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
          </td>
          <td>
            <div class="kotoba-table-arti ${artiHidden ? "is-masked" : ""}">
              ${artiHidden ? `<span class="kotoba-arti-masked">👁️ Ketuk baris untuk intip arti...</span>` : escapeHtml(w.arti || "")}
            </div>
            <div style="margin-top:6px;display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
              ${editionBadgeHtml(w)}
              <button type="button" class="filter-chip ${isMastered ? "is-active" : ""}" data-km-toggle="${escapeHtml(w.id)}" title="Tandai Sudah Hafal">${isMastered ? "✓ Hafal" : "Belum Hafal"}</button>
              <button type="button" class="filter-chip ${isReview ? "is-active" : ""}" data-kr-toggle="${escapeHtml(w.id)}" title="Tandai Perlu Diulang">${isReview ? "🔁 Ditandai" : "🔁"}</button>
              ${kChars.length ? `<button type="button" class="pill-btn" data-write-word-chars="${escapeHtml(kChars.join(""))}" data-write-bab="${w.bab || bab}" title="Latih tulis Kanji kata ini">✍️ Tulis</button>` : ""}
            </div>
          </td>
          <td><button type="button" class="pill-btn" data-speak="${escapeHtml(jpText)}">🔊</button></td>
        </tr>
      `;
    }).join("");

    return `
      <section class="block-card">
        ${modeBar}
        <div class="toolbar-row" style="margin:12px 0;">
          <div>
            <h2>${state.kotobaSearchGlobal && q ? `Pencarian Lintas Bab 26–50 (${filtered.length} hasil)` : `Tabel Kotoba Bab ${bab} (${filtered.length} tampil · ${poolStats.counts.unmastered} belum hafal)`}</h2>
            <p class="stat-lbl">${legacyCount > 0 ? `${legacyCount} entri Arsip Edisi 1 tersembunyi (bisa dibuka lewat tombol 📦 Arsip Ed.1).` : "Semua entri valid untuk Edisi 2."}</p>
          </div>
          <div class="kotoba-search-row" style="justify-content:flex-end;">
            <button type="button" class="pill-btn ${hideMeaning ? "pill-btn-accent" : ""}" id="btnKotobaToggleHideMeaning">${hideMeaning ? "👀 Buka Semua Arti" : "🙈 Tutup Arti (Tes Tabel)"}</button>
            <input type="search" class="search-input" id="inputKotobaSearch" placeholder="Cari kana, romaji, atau arti..." value="${escapeHtml(state.kotobaSearch)}">
            <button type="button" class="filter-chip ${state.kotobaSearchGlobal ? "is-active" : ""}" data-kotoba-global-toggle="1" aria-pressed="${state.kotobaSearchGlobal}">🌐 Cari Semua Bab</button>
            <div class="filter-chips" role="group" aria-label="Arah pencarian kotoba">
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "all" ? "is-active" : ""}" data-ksearch-dir="all">Semua</button>
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "jp-id" ? "is-active" : ""}" data-ksearch-dir="jp-id">JP → ID</button>
              <button type="button" class="filter-chip ${state.kotobaSearchDir === "id-jp" ? "is-active" : ""}" data-ksearch-dir="id-jp">ID → JP</button>
            </div>
          </div>
        </div>
        <div class="table-wrap">
          <table class="n4-table">
            <thead><tr><th>Kana</th><th>Kanji / Furigana</th><th>Arti, Status &amp; Kanji</th><th>TTS</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="4">Tidak ada kosakata cocok pada filter aktif.${crossBabHits > 0 ? ` <button type="button" class="pill-btn pill-btn-accent" data-enable-kotoba-global="1" style="margin-left:8px;">🌐 Tampilkan ${crossBabHits} Hasil Lintas Bab</button>` : ""}</td></tr>`}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $("workspace")?.addEventListener("click", (e) => {
      if (e.target.closest("[data-kotoba-global-toggle]")) {
        state.kotobaSearchGlobal = !state.kotobaSearchGlobal;
        state.kotobaGridPage = 0;
        renderWorkspace();
        return;
      }
      if (e.target.closest("[data-enable-kotoba-global]")) {
        state.kotobaSearchGlobal = true;
        state.kotobaGridPage = 0;
        renderWorkspace();
        return;
      }
      const kDirBtn = e.target.closest("[data-ksearch-dir]");
      if (kDirBtn) {
        state.kotobaSearchDir = sanitizeKotobaSearchDir(kDirBtn.getAttribute("data-ksearch-dir"));
        state.kotobaGridPage = 0;
        renderWorkspace();
        return;
      }
      const kpoolBtn = e.target.closest("[data-kpool-filter]");
      if (kpoolBtn) {
        state.kotobaPoolFilter = sanitizeKotobaPoolFilter(kpoolBtn.getAttribute("data-kpool-filter"));
        state.kotobaGridPage = 0;
        state.kotobaFlippedMap = {};
        state.flashSession = null;
        renderWorkspace();
        return;
      }
      const kromBtn = e.target.closest("[data-kromaji]");
      if (kromBtn) {
        const m = kromBtn.getAttribute("data-kromaji");
        state.kotobaRomajiMode = m === "off" || m === "back" ? m : "on";
        state.prefs.kotobaRomajiMode = state.kotobaRomajiMode;
        persistPrefs(window.localStorage, state.prefs);
        renderWorkspace();
        return;
      }
      const kbatchBtn = e.target.closest("[data-kbatch]");
      if (kbatchBtn) {
        const b = kbatchBtn.getAttribute("data-kbatch");
        state.kotobaBatchSize = ["5", "10", "15", "all"].includes(b) ? b : "10";
        state.prefs.kotobaBatchByScope = state.prefs.kotobaBatchByScope || {};
        state.prefs.kotobaBatchByScope[`bab_${state.activeBab}`] = state.kotobaBatchSize;
        persistPrefs(window.localStorage, state.prefs);
        state.kotobaGridPage = 0;
        state.kotobaFlippedMap = {};
        renderWorkspace();
        return;
      }
      const kdirBtn = e.target.closest("[data-kflip-dir]");
      if (kdirBtn) {
        state.kotobaFlipDir = kdirBtn.getAttribute("data-kflip-dir") === "id2jp" ? "id2jp" : "jp2id";
        state.kotobaFlippedMap = {};
        renderWorkspace();
        return;
      }
      const kcardFlip = e.target.closest("[data-kcard-flip]");
      if (kcardFlip && !e.target.closest("button, a, input, select")) {
        const wid = kcardFlip.getAttribute("data-kcard-flip");
        state.kotobaFlippedMap[wid] = !state.kotobaFlippedMap[wid];
        if (state.kotobaAutoAudio && state.kotobaFlippedMap[wid]) {
          const found = getKotobaRawByBab(state.activeBab).find((w) => w.id === wid);
          if (found) speakJapanese(found.kanji || found.kana);
        }
        renderWorkspace();
        return;
      }
      const ktableRow = e.target.closest("[data-ktable-reveal]");
      if (ktableRow && state.kotobaTableHideMeaning && !e.target.closest("button, a, input, select")) {
        const wid = ktableRow.getAttribute("data-ktable-reveal");
        state.kotobaTableRevealed[wid] = !state.kotobaTableRevealed[wid];
        renderWorkspace();
        return;
      }
      const kmToggle = e.target.closest("[data-km-toggle]");
      if (kmToggle) {
        const wid = kmToggle.getAttribute("data-km-toggle");
        const prof = getActiveProfile();
        prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
        const mSet = new Set(prof.kotoba.masteredIds || []);
        const rSet = new Set(prof.kotoba.reviewIds || []);
        if (mSet.has(wid)) {
          mSet.delete(wid);
        } else {
          mSet.add(wid);
          rSet.delete(wid);
        }
        prof.kotoba.masteredIds = [...mSet];
        prof.kotoba.reviewIds = [...rSet];
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderWorkspace();
        return;
      }
      const krToggle = e.target.closest("[data-kr-toggle]");
      if (krToggle) {
        const wid = krToggle.getAttribute("data-kr-toggle");
        const prof = getActiveProfile();
        prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
        const rSet = new Set(prof.kotoba.reviewIds || []);
        if (rSet.has(wid)) rSet.delete(wid);
        else rSet.add(wid);
        prof.kotoba.reviewIds = [...rSet];
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderWorkspace();
        return;
      }
      const kmodeBtn = e.target.closest("[data-kmode]");
      if (kmodeBtn) {
        const m = kmodeBtn.getAttribute("data-kmode");
        state.kotobaSubMode = m === "flash" ? "flip" : m;
        renderWorkspace();
        return;
      }
      const kqOpt = e.target.closest("[data-kquiz-opt]");
      if (kqOpt && state.kquizSession && !state.kquizSession.finished) {
        const kq = state.kquizSession;
        if (kq.results[kq.idx]) return;
        const picked = Number(kqOpt.getAttribute("data-kquiz-opt"));
        const curQ = kq.questions[kq.idx];
        const ok = picked === curQ.answer;
        handleKQuizAnswerResult(kq, curQ, ok, picked);
        renderWorkspace();
        return;
      }
      const kqCountBtn = e.target.closest("[data-kquiz-count]");
      if (kqCountBtn) {
        const rawCnt = kqCountBtn.getAttribute("data-kquiz-count");
        state.kquizCount = state.kquizMode === "recall"
          ? sanitizeKotobaRecallCount(rawCnt, 10)
          : clampKotobaQuizCount(rawCnt);
        renderWorkspace();
        return;
      }
      const kqQuickBtn = e.target.closest("[data-kquiz-quick]");
      if (kqQuickBtn) {
        const quickCount = clampKotobaQuizCount(kqQuickBtn.getAttribute("data-kquiz-quick"));
        if (startDesktopKotobaQuiz(state.kquizScope, quickCount)) {
          renderWorkspace();
        }
        return;
      }
      const kqBlockBtn = e.target.closest("[data-kquiz-block-id]");
      if (kqBlockBtn && state.kquizSession && !state.kquizSession.finished) {
        const kq = state.kquizSession;
        if (kq.scope !== "all" && !kq.results[kq.idx]) {
          const curQ = kq.questions[kq.idx];
          ensureKQuizBlocks(kq, kq.idx, curQ);
          const bid = kqBlockBtn.getAttribute("data-kquiz-block-id");
          const list = kq.selectedBlocksByIdx[kq.idx];
          const pos = list.indexOf(bid);
          if (pos >= 0) list.splice(pos, 1);
          else list.push(bid);
          applyKQuizBlocksToDraft(kq, kq.idx);
          renderWorkspace();
        }
        return;
      }
      const emojiBtn = e.target.closest("[data-emoji-size]");
      if (emojiBtn) {
        setKotobaEmojiSize(emojiBtn.getAttribute("data-emoji-size"));
        return;
      }
      const legacyBtn = e.target.closest("[data-kotoba-legacy]");
      if (legacyBtn) {
        state.kotobaShowLegacy = !state.kotobaShowLegacy;
        renderWorkspace();
        return;
      }

      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "btnKotobaFlipAllOpen") {
        const { visible } = getFilteredKotobaGridPool(state.activeBab);
        const allOpen = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
        visible.forEach((w) => {
          state.kotobaFlippedMap[w.id] = !allOpen;
        });
        renderWorkspace();
      } else if (tId === "btnKotobaFlipAllClose") {
        state.kotobaFlippedMap = {};
        renderWorkspace();
      } else if (tId === "btnKotobaShuffleGrid") {
        const ids = getKotobaRawByBab(state.activeBab).map((w) => w.id);
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        state.kotobaShuffledOrder = ids;
        state.kotobaGridPage = 0;
        state.kotobaFlippedMap = {};
        renderWorkspace();
      } else if (tId === "btnKotobaResetOrder") {
        state.kotobaShuffledOrder = null;
        state.kotobaGridPage = 0;
        state.kotobaFlippedMap = {};
        renderWorkspace();
      } else if (tId === "btnDesktopRetryWrongKQuiz") {
        if (startDesktopKotobaQuiz("wrong")) {
          renderWorkspace();
        }
      } else if (tId === "btnKotobaAutoAudio") {
        state.kotobaAutoAudio = !state.kotobaAutoAudio;
        renderWorkspace();
      } else if (tId === "btnKotobaPrevWave") {
        state.kotobaGridPage = Math.max(0, (state.kotobaGridPage || 0) - 1);
        state.kotobaFlippedMap = {};
        renderWorkspace();
      } else if (tId === "btnKotobaNextWave" || tId === "btnKotobaNextWaveBanner") {
        state.kotobaGridPage = (state.kotobaGridPage || 0) + 1;
        state.kotobaFlippedMap = {};
        renderWorkspace();
      } else if (tId === "btnKotobaDoneGoQuiz") {
        state.kotobaSubMode = "kquiz";
        renderWorkspace();
      } else if (tId === "btnKotobaResetFilter") {
        state.kotobaPoolFilter = "all";
        state.kotobaSearch = "";
        state.kotobaGridPage = 0;
        renderWorkspace();
      } else if (tId === "btnKotobaToggleHideMeaning") {
        state.kotobaTableHideMeaning = !state.kotobaTableHideMeaning;
        state.kotobaTableRevealed = {};
        renderWorkspace();
      } else if (tId === "btnStartDesktopFlash") {
        const prof = getActiveProfile();
        const rawBab = getKotobaRawByBab(state.activeBab);
        const { filtered } = filterKotobaPool(rawBab, state.kotobaPoolFilter, prof.kotoba?.masteredIds, prof.kotoba?.reviewIds);
        const sourcePool = state.kotobaPoolFilter !== "all" && filtered.length > 0 ? filtered : rawBab;
        state.flashSession = createFlashcardSession(sourcePool, {
          waveSize: state.kotobaWaveSize,
          includeLegacyEdition: state.prefs.includeLegacyEdition
        });
        renderWorkspace();
      } else if (tId === "btnQuickToggleKotobaEmoji") {
        toggleQuickKotobaEmoji();
      } else if (tId === "btnToggleKQuizPreferRare") {
        state.prefs.kotobaPreferRare = !(state.prefs.kotobaPreferRare !== false);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderWorkspace();
      } else if (tId === "btnToggleKQuizAutoRequeue") {
        state.prefs.kotobaAutoRequeue = !(state.prefs.kotobaAutoRequeue !== false);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderWorkspace();
      } else if (tId === "btnResetDesktopKQuizSeen") {
        const prof = getActiveProfile();
        const kStats = ensureKotobaProfile(prof);
        const bucket = getActiveKotobaSeenBucket(state.kquizScope, state.kquizMode);
        const { pool } = resolveScopedKotobaQuizPool(prof, state.kquizScope, state.activeBab);
        if (kStats.seenCounts?.[bucket]) {
          pool.forEach((w) => {
            if (w?.id) delete kStats.seenCounts[bucket][w.id];
          });
        }
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderWorkspace();
      } else if (tId === "btnToggleKQuizEmoji") {
        state.prefs.kotobaQuizEmojiOnId2Jp = !Boolean(state.prefs.kotobaQuizEmojiOnId2Jp);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderWorkspace();
      } else if (tId === "btnToggleKQuizCopyLock") {
        state.prefs.kotobaRecallCopyLock = !(state.prefs.kotobaRecallCopyLock !== false);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderWorkspace();
      } else if (tId === "btnToggleKQuizAutoIme" || tId === "btnToggleKQuizAutoImeLive") {
        state.prefs.kotobaRecallAutoIme = !Boolean(state.prefs.kotobaRecallAutoIme);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderWorkspace();
      } else if (tId === "btnKQuizHint" && state.kquizSession && !state.kquizSession.finished) {
        const kq = state.kquizSession;
        const curQ = kq.questions[kq.idx];
        if (kq.scope !== "all" && !kq.results[kq.idx] && curQ?.kind === "recall") {
          kq.hintClicksByIdx = kq.hintClicksByIdx || {};
          kq.usedHintsByIdx = kq.usedHintsByIdx || {};
          const prev = Number(kq.hintClicksByIdx[kq.idx] || 0);
          const h = buildKotobaHintState(curQ.card, prev, curQ.dir);
          if (h.hasMore && h.maxReveal > 0) {
            kq.hintClicksByIdx[kq.idx] = prev + 1;
            kq.usedHintsByIdx[kq.idx] = true;
            renderWorkspace();
          }
        }
      } else if (tId === "btnKQuizToggleBlocks" && state.kquizSession && !state.kquizSession.finished) {
        const kq = state.kquizSession;
        const curQ = kq.questions[kq.idx];
        if (kq.scope !== "all" && !kq.results[kq.idx] && curQ?.kind === "recall" && curQ?.dir === "id2jp") {
          kq.blocksOpenByIdx = kq.blocksOpenByIdx || {};
          const nextOpen = !isKQuizBlocksOpen(kq, kq.idx, curQ);
          kq.blocksOpenByIdx[kq.idx] = nextOpen;
          if (nextOpen) ensureKQuizBlocks(kq, kq.idx, curQ);
          renderWorkspace();
        }
      } else if (tId === "btnKQuizBlockUndo" && state.kquizSession && !state.kquizSession.finished) {
        const kq = state.kquizSession;
        const list = kq.selectedBlocksByIdx?.[kq.idx];
        if (Array.isArray(list) && list.length > 0) {
          list.pop();
          applyKQuizBlocksToDraft(kq, kq.idx);
          renderWorkspace();
        }
      } else if (tId === "btnKQuizBlockClear" && state.kquizSession && !state.kquizSession.finished) {
        const kq = state.kquizSession;
        if (kq.selectedBlocksByIdx) kq.selectedBlocksByIdx[kq.idx] = [];
        kq.recallDraft = "";
        renderWorkspace();
      } else if (tId === "btnKQuizVerifyCopyLock" && state.kquizSession && !state.kquizSession.finished) {
        const kq = state.kquizSession;
        const curQ = kq.questions[kq.idx];
        if (curQ) {
          const okCopy = isRecallAnswerCorrect(curQ.card, kq.copyLockDraft || "", curQ.dir);
          if (okCopy) {
            kq.copyLockPassedByIdx = kq.copyLockPassedByIdx || {};
            kq.copyLockPassedByIdx[kq.idx] = true;
            kq.copyLockError = "";
          } else {
            kq.copyLockError = "Belum tepat — ketik ulang jawaban benar 1× sesuai target di atas.";
          }
          renderWorkspace();
        }
      } else if (tId === "btnQuizUnmasteredBab") {
        state.kotobaSubMode = "kquiz";
        startDesktopKotobaQuiz("unmastered");
        renderWorkspace();
      } else if ((tId === "desktopFlashCard" || e.target.closest("#desktopFlashCard")) && !e.target.closest("button, a, input, select")) {
        if (state.flashSession && !state.flashSession.finished) {
          state.flashSession.flipped = !state.flashSession.flipped;
          renderWorkspace();
        }
      } else if ((tId === "btnFlashHit" || tId === "btnFlashMiss") && state.flashSession) {
        state.flashSession = gradeFlashcard(state.flashSession, tId === "btnFlashHit");
        if (state.flashSession.finished) {
          const prof = getActiveProfile();
          prof.kotoba.masteredIds = [...new Set([...(prof.kotoba.masteredIds || []), ...state.flashSession.masteredIds])];
          prof.kotoba.reviewIds = [...new Set(state.flashSession.reviewIds)];
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
      } else if (tId === "btnResetDesktopFlash") {
        state.flashSession = null;
        renderWorkspace();
      } else if (tId === "btnStartDesktopKQuiz") {
        if (startDesktopKotobaQuiz(state.kquizScope)) {
          renderWorkspace();
        }
      } else if (tId === "btnCheckDesktopRecall" && state.kquizSession) {
        const kq = state.kquizSession;
        if (!kq.results[kq.idx]) {
          const draft = String(kq.recallDraft || "").trim();
          if (!draft) {
            kq.recallError = "Ketik jawaban terlebih dahulu sebelum memeriksa.";
            renderWorkspace();
            $("inputDesktopRecall")?.focus();
            return;
          }
          kq.recallError = "";
          const curQ = kq.questions[kq.idx];
          const ok = isRecallAnswerCorrect(curQ.card, draft, curQ.dir);
          handleKQuizAnswerResult(kq, curQ, ok, draft);
          renderWorkspace();
        }
      } else if (tId === "btnNextDesktopKQuiz" && state.kquizSession) {
        const kq = state.kquizSession;
        if (isKQuizCopyLockBlocked(kq)) return;
        if (kq.idx + 1 < kq.questions.length) {
          kq.idx += 1;
          kq.recallDraft = "";
          kq.recallError = "";
          kq.copyLockDraft = "";
          kq.copyLockError = "";
        } else {
          kq.finished = true;
          const ok = kq.questions.filter((_, i) => kq.results[i]?.correct).length;
          const scopeKey = kq.scope === "all" ? "all" : `bab_${kq.bab}`;
          const prof = getActiveProfile();
          const kStats = ensureKotobaProfile(prof);
          if (kq.scope !== "wrong") {
            if (kq.mode === "recall") {
              kStats.recallChapterScores = kStats.recallChapterScores || {};
              kStats.recallChapterScores[scopeKey] = upsertBestScore(kStats.recallChapterScores[scopeKey], ok, kq.questions.length);
            } else {
              kStats.chapterScores[scopeKey] = upsertBestScore(kStats.chapterScores[scopeKey], ok, kq.questions.length);
            }
          }
          recordProfileHistory(prof, {
            kind: kq.mode === "recall" ? "kotoba_recall" : "kotoba",
            scope: scopeKey,
            label: `Kuis Kotoba${kq.mode === "recall" ? " Isian" : ""} ${kq.scope === "all" ? "Gabungan 26–50" : kq.scope === "wrong" ? `Ulangi Salah Bab ${kq.bab}` : `Bab ${kq.bab}`}`,
            correct: ok,
            total: kq.questions.length
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
      } else if (tId === "btnResetDesktopKQuiz") {
        state.kquizSession = null;
        renderWorkspace();
      }
    });

    $("workspace")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.id === "inputDesktopRecall" && state.kquizSession && !state.kquizSession.finished) {
        if (!state.kquizSession.results[state.kquizSession.idx]) {
          e.preventDefault();
          $("btnCheckDesktopRecall")?.click();
        }
        return;
      }
      if (e.key === "Enter" && e.target.id === "inputKQuizCopyLock" && state.kquizSession && !state.kquizSession.finished) {
        e.preventDefault();
        $("btnKQuizVerifyCopyLock")?.click();
        return;
      }
      if (e.key !== "Enter" && e.key !== " ") return;
      const cardFace = e.target.closest("[data-kcard-flip]");
      if (!cardFace) return;
      e.preventDefault();
      const wid = cardFace.getAttribute("data-kcard-flip");
      state.kotobaFlippedMap[wid] = !state.kotobaFlippedMap[wid];
      if (state.kotobaAutoAudio && state.kotobaFlippedMap[wid]) {
        const found = getKotobaRawByBab(state.activeBab).find((w) => w.id === wid);
        if (found) speakJapanese(found.kanji || found.kana);
      }
      renderWorkspace();
    });

    $("workspace")?.addEventListener("input", (e) => {
      if (e.target.id === "inputKotobaSearch") {
        state.kotobaSearch = e.target.value;
        state.kotobaFocusId = "";
        state.kotobaGridPage = 0;
        renderWorkspace();
        const inp = $("inputKotobaSearch");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      } else if (e.target.id === "inputDesktopRecall" && state.kquizSession) {
        const kq = state.kquizSession;
        const curQ = kq.questions?.[kq.idx];
        kq.recallDraft = applyLiveAutoImeToInput(
          e.target,
          e.isComposing,
          Boolean(state.prefs?.kotobaRecallAutoIme && curQ?.kind === "recall"),
          curQ?.dir
        );
      } else if (e.target.id === "inputKQuizCopyLock" && state.kquizSession) {
        const kq = state.kquizSession;
        const curQ = kq.questions?.[kq.idx];
        const nextVal = applyLiveAutoImeToInput(
          e.target,
          e.isComposing,
          Boolean(state.prefs?.kotobaRecallAutoIme && curQ?.kind === "recall"),
          curQ?.dir
        );
        kq.copyLockDraft = nextVal;
        kq.copyLockError = "";
        if (curQ && isRecallAnswerCorrect(curQ.card, nextVal, curQ.dir)) {
          kq.copyLockPassedByIdx = kq.copyLockPassedByIdx || {};
          kq.copyLockPassedByIdx[kq.idx] = true;
          renderWorkspace();
        }
      }
    });

    $("workspace")?.addEventListener("change", (e) => {
      if (e.target.id === "selectWaveSize") {
        state.kotobaWaveSize = e.target.value;
      } else if (e.target.id === "selectKQuizScope") {
        state.kquizScope = e.target.value;
        renderWorkspace();
      } else if (e.target.id === "selectKQuizDir") {
        state.kquizDir = ["jp2id", "id2jp", "mix", "emoji"].includes(e.target.value) ? e.target.value : "jp2id";
        if (state.kquizDir !== "emoji") {
          state.prefs.kotobaRecallDir = state.kquizDir;
          persistPrefs(window.localStorage, state.prefs);
        }
        renderWorkspace();
      } else if (e.target.id === "selectKQuizMode") {
        state.kquizMode = ["mcq", "recall", "mixed"].includes(e.target.value) ? e.target.value : "mcq";
        if (state.kquizMode === "recall" && state.kquizDir === "emoji") {
          state.kquizDir = state.prefs.kotobaRecallDir || "id2jp";
        }
        if (state.kquizMode !== "recall" && state.kquizCount === "all") {
          state.kquizCount = 20;
        }
        renderWorkspace();
      } else if (e.target.id === "inputKQuizCount") {
        state.kquizCount = clampKotobaQuizCount(e.target.value);
        e.target.value = String(state.kquizCount);
        renderWorkspace();
      }
    });
  }

  return {
    renderKotobaTab,
    startDesktopKotobaQuiz,
    getFilteredKotobaGridPool,
    bindEvents
  };
}
