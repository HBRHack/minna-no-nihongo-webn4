import {
  ASSET_VERSION,
  BAB_RANGE,
  CHAPTER_QUIZ_MAX,
  MOBILE_TAB_META,
  N5_PREREQ_URL,
  READING_AID_MODES
} from "../core/config.js";
import { canSwitchToDesktop, detectDeviceProfile, isMobileTabAllowed } from "../core/device.js";
import { filterTestablePool, isLegacyOnlyItem } from "../core/edition.js";
import { inferKotobaEmoji, KOTOBA_EMOJI_SIZES } from "../core/emot-visual.js";
import { buildProfileBackupJson, clampChapterQuizCount, sampleChapterQuizQuestions } from "../core/final-exam.js";
import { editionBadgeHtml, escapeHtml, jpFuriganaToRomaji, renderFuriganaHtml, stripFuriganaForTts } from "../core/furigana.js";
import { mountN5PrereqGate } from "../core/prereq-gate.js";
import {
  build as buildRoute,
  current as currentRoute,
  init as initRoute,
  onChange as onRouteChange,
  push as pushRoute,
  replace as replaceRoute
} from "../core/router.js";
import {
  generateProfileId,
  incrementSeenCount,
  loadPrefs,
  loadProfileStore,
  loadTheme,
  persistPrefs,
  persistProfileStore,
  persistTheme,
  recordKanjiReadProgress,
  recordKanjiWriteProgress,
  recordProfileHistory,
  upsertBestScore,
  validateImportPayload
} from "../core/store.js";
import { ensureKanjiWriterAssets, createStrokeWriterSession } from "../core/kanji-writer.js";
import {
  buildKanjiDrillQuestion,
  buildLoopedDeck,
  evaluateMasteryRetry,
  filterKotobaPool,
  queueRequeueItem,
  sanitizeKotobaPoolFilter,
  sanitizeLoopTarget
} from "../core/drill-engine.js";
import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "../core/question-explain.js";
import {
  MAX_FLASHCARD_REQUEUE,
  buildCombinedN4KanjiCatalog,
  buildCoreN4KanjiWritePlaylist,
  buildKanjiQuizQuestions,
  buildKotobaHintState,
  buildKotobaKanaBlocks,
  buildKotobaKanjiWriteWordGroups,
  buildKotobaQuizQuestions,
  buildN4KanjiQuizDeck,
  buildN4RefQuizDeck,
  buildRepeatNotice,
  clampKotobaQuizCount,
  convertLiveRomajiInput,
  createFlashcardSession,
  createKotobaRetryRecord,
  evaluateKotobaAttempt,
  extractUniqueWriteItemsFromWordGroups,
  filterN4KanjiQuizPool,
  getSkillSessions,
  gradeFlashcard,
  tagCoreN4KanjiEntries,
  insertKotobaRetryOffset,
  isN4KanjiQuizInputCorrect,
  isRecallAnswerCorrect,
  maskKanjiExampleForTest,
  matchesN4KanjiCategory,
  orderKotobaEd2First,
  recordSkillSessionScore,
  sanitizeKotobaRecallCount,
  sanitizeKotobaSearchDir,
  searchGlobalKotobaN4,
  shouldShowKotobaPromptEmoji,
  summarizeKotobaRecallAchievements,
  summarizeSeenCounts,
  summarizeSkillBabProgress
} from "../core/study-engines.js";
import {
  KAIWA_TIMING,
  assessAudioSupport,
  computeSafetyTimeoutMs,
  describeVoiceRouterStatus,
  extractKaiwaTtsText,
  isFatalSpeechError,
  resolveJapaneseVoice
} from "../core/voice-router.js";
import {
  computeN4SkillPillars,
  computeN4Trend,
  detectN4Weaknesses,
  evaluateN4Achievements
} from "../core/analytics-engine.js";
import { MASTER_RUMUS_N4, filterMasterRumusTables } from "../core/master-rumus-n4.js";

const ACTIVE_MAX_BAB = 50;
const AID_SHORT = { furigana: "あ", kanji_only: "漢", romaji: "Ab" };

const state = {
  theme: "dark",
  prefs: null,
  store: null,
  tab: "kotoba",
  bab: BAB_RANGE.MIN,
  kotobaSearch: "",
  kotobaSearchDir: "all",
  kotobaSearchGlobal: false,
  kotobaFocusId: "",
  globalPanelOpen: false,
  globalQuery: "",
  globalDir: "all",
  globalSrcMinna: true,
  globalSrcIrodori: false,
  globalShowAll: false,
  irodoriA2VocabLoading: false,
  irodoriA2VocabError: false,
  kotobaShowLegacy: false,
  kotobaPoolFilter: "all", // "all" | "unmastered" | "mastered" | "review"
  kotobaMode: "flip", // "flip" | "list" | "flash"
  kotobaWave: "10",
  kotobaBatchSize: "10", // "5" | "10" | "15" | "all"
  kotobaGridPage: 0,
  kotobaFlippedMap: {},
  kotobaFlipDir: "jp2id", // "jp2id" | "id2jp"
  kotobaAutoAudio: false,
  kotobaRomajiMode: "on", // "on" | "back" | "off"
  kotobaSettingsOpen: false,
  kotobaShuffledOrder: null,
  kotobaTableHideMeaning: false,
  kotobaTableRevealed: {},
  prevKotobaEmojiSize: "large",
  flashSession: null,
  backupMsg: "",
  backupMsgErr: false,
  kquizScope: "chapter", // "chapter" | "unmastered" | "review" | "wrong" | "all"
  kquizCount: 10,
  kquizMode: "mcq", // "mcq" | "recall" | "mixed"
  kquizDir: "jp2id", // "jp2id" | "id2jp" | "mix"
  kquizError: "",
  kquiz: null,
  mquiz: null,
  mquizModeTag: "flash", // "flash" (10-15) | "rapid" (20-25)
  mquizLimit: 15,
  kanjiBab: "all",
  kanjiCategory: "all", // "all" | "kerja" | "benda" | "sifat" | "lain" | "on_only" | "lintas_bab"
  kanjiDataset: "dek", // "dek" | "kotoba"
  kanjiQuizMode: "mix", // "mix" | "read" | "meaning" | "jukugo"
  kanjiQuizScope: "core", // "core" | "all" | "custom"
  kanjiQuizSelected: [],
  kanjiQuizCount: 10, // 10 | 15 | 20 | "all"
  kanjiQuizOrder: "shuffle", // "ordered" | "shuffle"
  kanjiQuizPlayMode: "hafalan", // "hafalan" | "locked"
  kanjiQuizDistractorMode: "pool_first", // "pool_first" | "catalog"
  kanjiQuizFormat: "mcq", // "mcq" | "input" | "mix"
  kanjiQuizInput: "",
  kanjiSubMode: "cards", // "cards" | "write" | "drill"
  kanjiQuiz: null,
  kanjiRevealed: new Set(),
  kanjiWriteMode: "core_playlist", // "core_playlist" | "per_bab"
  kanjiWriteCoreBab: "all", // "all" | 26..50
  kanjiWriteCoreCat: "all", // "all" | "kerja" | "benda" | "sifat" | "lain" | "on_only" | "lintas_bab"
  kanjiWriteOrder: "ordered", // "ordered" | "shuffle"
  kanjiWriteAutoNext: true,
  kanjiWriteAutoNextTimer: null,
  kanjiWriteDataset: "dek", // "dek" | "kotoba"
  kanjiWriteBabs: [26],
  kanjiWriteSelected: [],
  kanjiWritePracticeMode: "hafalan", // "hafalan" | "test"
  kanjiWriteLoop: 1,
  kanjiWriteCustomLoop: 2,
  kanjiWriteShowOutline: true,
  kanjiWriteLeniency: 1.3,
  kanjiWriteSession: null,
  kanjiWriteStatus: "",
  kanjiWriteRenderToken: 0,
  kanjiDrillMode: "kanji2arti",
  kanjiDrillBabs: [26],
  kanjiDrillOrder: "ordered", // "ordered" | "shuffle"
  kanjiDrillLoop: 1,
  kanjiDrillCustomLoop: 3,
  kanjiDrillHideClue: false,
  kanjiDrillSession: null,
  refCategory: "all", // "all" | "buku_hidup" | "buku_lampiran" | "rambu" | "administrasi" | "komunikasi" | "survive" | "mensetsu"
  fondasiCategory: "all",
  cheatMasterQuery: "",
  cheatMasterTableIdx: "all",
  refQuiz: null,
  refSubView: "list", // "list" | "fondasi" | "rumus" | "stats"
  mensetsuCategory: "all",
  refSearch: "",
  kaiwaStyle: "formal", // "formal" | "casual" | "situasi"
  kaiwaSituasiIdx: 0,
  kaiwaSituasiFilter: "all", // "all" | "formal" | "casual"
  kaiwaCasualExtraIdx: null,
  kaiwaQuiz: null,
  choukaiSession: null,
  choukaiSessionNo: 1,
  choukaiAudioVerified: false,
  choukaiAudioTested: false,
  choukaiAudioWarned: false,
  choukaiForceTranscript: false,
  choukaiTestStatusText: "",
  kaiwaListenRepeat: false,
  kaiwaMuteGender: "off",
  kaiwaHideId: false,
  kaiwaActiveId: null,
  kaiwaStatus: "",
  kaiwaTimer: null,
  kaiwaToken: 0,
  deferredPrompt: null
};

const $ = (id) => document.getElementById(id);

// ===== URL ROUTING (hash) =====
// Rute Mobile:
//   #/kotoba/26 · #/kquiz/26 · #/modul/26 · #/kaiwa/26 · #/choukai/26
//   #/refs[/<kategori>] · #/kanji[/26]
// Rute PC (#/bab/26/quiz, #/lab, #/tes-akhir) tetap diterima dan dipetakan ke
// tab terdekat, supaya deep link yang dibuka di HP tidak nyasar.
let applyingRoute = true;
const REF_CATEGORIES = ["all", "buku_hidup", "buku_lampiran", "rambu", "administrasi", "komunikasi", "survive", "mensetsu"];

function clampRouteBab(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return BAB_RANGE.MIN;
  return Math.max(BAB_RANGE.MIN, Math.min(BAB_RANGE.MAX, Math.round(num)));
}

function buildRouteFromState() {
  if (state.tab === "mquiz") return buildRoute(["modul", state.bab]);
  if (state.tab === "kaiwa") return buildRoute(["kaiwa", state.bab]);
  if (state.tab === "choukai") return buildRoute(["choukai", state.bab]);
  if (state.tab === "refs") {
    return buildRoute(state.refCategory && state.refCategory !== "all" ? ["refs", state.refCategory] : ["refs"]);
  }
  if (state.tab === "kanji") {
    return buildRoute(state.kanjiBab && state.kanjiBab !== "all" ? ["kanji", state.kanjiBab] : ["kanji"]);
  }
  if (state.tab === "kquiz") return buildRoute(["kquiz", state.bab]);
  return buildRoute(["kotoba", state.bab]);
}

function syncRoute(opts) {
  const hash = buildRouteFromState();
  if (!hash) return;
  if (applyingRoute) {
    replaceRoute(hash);
    return;
  }
  if (opts && opts.replace) replaceRoute(hash);
  else pushRoute(hash);
}

/** Ganti bab + bersihkan sesi, sama seperti select bab manual. */
function setBabRoute(value) {
  const next = clampRouteBab(value);
  if (state.bab === next) return;
  stopSpeech();
  state.bab = next;
  const savedBatch = state.prefs?.kotobaBatchByScope?.[`bab_${next}`];
  state.kotobaBatchSize = ["5", "10", "15", "all"].includes(savedBatch) ? savedBatch : state.kotobaBatchSize;
  state.flashSession = null;
  state.kquiz = null;
  state.mquiz = null;
  state.kaiwaQuiz = null;
  state.choukaiSession = null;
  state.kotobaShowLegacy = false;
  state.kotobaSearch = "";
  state.kotobaGridPage = 0;
  state.kotobaFlippedMap = {};
  state.kotobaShuffledOrder = null;
  state.kotobaTableRevealed = {};
}

/** Pindah tab tanpa membangun ulang tampilan bila tab-nya sudah aktif. */
function goTab(tab) {
  if (state.tab === tab) {
    renderTab();
    return;
  }
  switchTab(tab);
}

function applyRoute(parts) {
  const p = Array.isArray(parts) ? parts : [];
  const head = String(p[0] || "").toLowerCase();
  applyingRoute = true;
  try {
    if (head === "modul") {
      setBabRoute(p[1]);
      goTab("mquiz");
    } else if (head === "kaiwa") {
      setBabRoute(p[1]);
      goTab("kaiwa");
    } else if (head === "choukai") {
      setBabRoute(p[1]);
      goTab("choukai");
    } else if (head === "kotoba") {
      setBabRoute(p[1]);
      goTab("kotoba");
    } else if (head === "kquiz") {
      setBabRoute(p[1]);
      goTab("kquiz");
    } else if (head === "bab") {
      // Padanan rute PC: materi/lab/dokkai tidak ada di Mobile -> tab Kotoba.
      setBabRoute(p[1]);
      if (p[2] === "kaiwa") goTab("kaiwa");
      else if (p[2] === "choukai") goTab("choukai");
      else if (p[2] === "quiz") goTab("mquiz");
      else goTab("kotoba");
    } else if (head === "refs") {
      state.refSubView = "list";
      state.refCategory = REF_CATEGORIES.includes(p[1]) ? p[1] : "all";
      goTab("refs");
    } else if (head === "fondasi") {
      state.refSubView = "fondasi";
      goTab("refs");
    } else if (head === "stats") {
      state.refSubView = "stats";
      goTab("refs");
    } else if (head === "kanji") {
      const raw = p[1];
      const num = Number(raw);
      state.kanjiBab =
        raw === undefined || raw === "all" || !Number.isFinite(num) ? "all" : String(clampRouteBab(num));
      state.kanjiQuiz = null;
      goTab("kanji");
    } else {
      // Termasuk #/lab & #/tes-akhir (khusus PC) -> tab Kotoba.
      goTab("kotoba");
    }
  } finally {
    applyingRoute = false;
    syncRoute({ replace: true });
  }
}


function getActiveProfile() {
  const profiles = state.store?.profiles || {};
  return profiles[state.store?.activeId] || Object.values(profiles)[0];
}

function getKotobaRaw(bab) {
  return (window.MNN_N4_KOTOBA && window.MNN_N4_KOTOBA[String(bab)]) || [];
}

function getAllKotobaRaw() {
  const out = [];
  for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) out.push(...getKotobaRaw(b));
  return out;
}

function getKotoba(bab) {
  return filterTestablePool(getKotobaRaw(bab), { includeLegacyEdition: state.prefs.includeLegacyEdition });
}

function getBank(bab) {
  const raw = (window.MNN_N4_BANK && window.MNN_N4_BANK[String(bab)]) || [];
  return filterTestablePool(raw, { includeLegacyEdition: state.prefs.includeLegacyEdition });
}

function renderMobileExplainBox(q, pickedIdx, { showRomaji = true } = {}) {
  if (!q) return "";
  const hasPicked = pickedIdx !== undefined && pickedIdx !== null;
  const isWrong = hasPicked && pickedIdx !== q.answer;
  const qa = getQuestionQuickAnswer(q);
  const breakdown = renderOptionBreakdownHtml(q, pickedIdx, { clsPrefix: "m-opt-exp", showRomaji });
  return `
    <div class="m-explain ${isWrong ? "is-wrong-state" : ""}">
      ${qa ? `<div class="m-quick-answer">⚡ <strong>Jawaban Cepat:</strong> ${renderFuriganaHtml(qa)}</div>` : ""}
      <div style="margin-top:4px;"><strong>Pembahasan:</strong> ${renderFuriganaHtml(q.explain || "")}</div>
      ${
        breakdown
          ? `<details class="m-explain-breakdown" ${isWrong ? "open" : ""}>
              <summary>${isWrong ? "🔍 Analisis A / B / C / D (dibuka otomatis)" : "🔍 Lihat Analisis Opsi A / B / C / D"}</summary>
              ${breakdown}
            </details>`
          : ""
      }
    </div>
  `;
}

function extractKanjiChars(text) {
  const hits = String(text || "").match(/[\u4e00-\u9faf\u3400-\u4dbf]/g) || [];
  return [...new Set(hits)];
}

function submitMobileKanjiQuizAnswer(isOk, { pickedIdx = null, inputText = "" } = {}) {
  const kq = state.kanjiQuiz;
  if (!kq || kq.finished || kq.results?.[kq.idx]) return;
  const curQ = kq.qs[kq.idx];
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
      queueRequeueItem(kq.qs, kq.idx, { ...curQ, _retryConfirm: retryRes.stage === "confirm_retry" }, retryRes.gap);
      kq.lastRetryMsg = retryRes.stage === "wrong_retry"
        ? "🔁 Akan muncul lagi sampai 2× benar beruntun!"
        : `✓ Lolos ${retryRes.cleanCount}/${retryRes.needClean} — muncul 1× lagi!`;
    } else if (retryRes.stage === "graduated") {
      kq.graduatedCount = (kq.graduatedCount || 0) + 1;
      kq.lastRetryMsg = "🌟 Matang! 2× benar beruntun.";
    }
  }
  if (curQ?.kanji) {
    recordKanjiReadProgress(getActiveProfile(), curQ.kanji, Boolean(isOk));
    saveProfile();
  }
  renderTab();
}

function clearMobileKanjiWriteAutoNextTimer() {
  if (state.kanjiWriteAutoNextTimer) {
    clearTimeout(state.kanjiWriteAutoNextTimer);
    state.kanjiWriteAutoNextTimer = null;
  }
}

function getMobileKanjiWritePool(dataset = state.kanjiWriteDataset, selectedBabs = state.kanjiWriteBabs) {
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
    for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) {
      if (!wantedBabs.has(b)) continue;
      words.push(...getKotobaRaw(b));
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

function advanceMobileKanjiWriteCard(offset = 1) {
  clearMobileKanjiWriteAutoNextTimer();
  const ses = state.kanjiWriteSession;
  if (!ses) return;
  const nextIdx = ses.idx + offset;
  if (nextIdx < 0) return;
  if (nextIdx >= ses.deck.length) {
    if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
      ses.round = (ses.round || 1) + 1;
      ses.deck = buildLoopedDeck(ses.baseItems, 1, { order: ses.order || state.kanjiWriteOrder || "ordered" });
      ses.idx = 0;
      ses.charCompleted = false;
      ses.mistakes = 0;
      state.kanjiWriteStatus = `Putaran Infinite #${ses.round}!`;
      renderTab();
      return;
    }
    ses.finished = true;
    const prof = getActiveProfile();
    recordProfileHistory(prof, {
      kind: "kanji_write",
      scope: state.kanjiWriteMode === "core_playlist" ? `core_${state.kanjiWriteCoreBab}` : `${state.kanjiWriteDataset}`,
      label: `Tulis Kanji Mobile (${state.kanjiWriteMode === "core_playlist" ? "Core Playlist" : "Per-Bab"} · ${ses.deck.length} kartu)`,
      correct: ses.passedCount || 0,
      total: ses.deck.length
    });
    showQuotaBanner(persistProfileStore(window.localStorage, state.store));
    renderTab();
    return;
  }
  ses.idx = nextIdx;
  ses.charCompleted = false;
  ses.mistakes = 0;
  state.kanjiWriteStatus = "";
  renderTab();
}

function renderMobileKanjiWriteRevealHtml(cur, isTest, isRevealed) {
  const exArr = Array.isArray(cur?.examples) ? cur.examples : [];
  if (isTest && !isRevealed) {
    const maskedRows = exArr
      .map((ex) => {
        const m = maskKanjiExampleForTest(ex, cur.kanji);
        if (!m.maskedJp && !m.reading) return "";
        return `
          <div class="m-preview-box" style="margin-top:6px;width:100%;">
            <div class="m-row-between">
              <div class="m-jp" style="font-size:15px;">${escapeHtml(m.maskedJp || "＿")}</div>
              ${m.speakText ? `<button type="button" class="m-top-pill" data-mspeak="${escapeHtml(m.speakText)}">🔊</button>` : ""}
            </div>
            ${m.reading ? `<div class="romaji">Bacaan: ${escapeHtml(m.reading)}</div>` : ""}
            <div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(m.arti)}</div>
          </div>
        `;
      })
      .join("");
    return `
      <div class="m-explain kw-locked-banner" style="width:100%;">🔒 Mode Uji Tulis Terkunci: Kanji target, demo &amp; outline disembunyikan.</div>
      <div class="romaji" style="text-align:center;">On: ${escapeHtml(cur.on || "—")} · Kun: ${escapeHtml(cur.kun || "—")}</div>
      ${maskedRows}
    `;
  }
  const fullRows = exArr
    .map(
      (ex) => `
        <div class="m-preview-box" style="margin-top:6px;width:100%;">
          <div class="m-row-between">
            <div class="m-jp" style="font-size:15px;">${renderFuriganaHtml(ex.jp)}</div>
            <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(ex.jp)}">🔊</button>
          </div>
          ${ex.romaji ? `<div class="romaji">${escapeHtml(ex.romaji)}</div>` : ""}
          <div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(ex.arti || "")}</div>
        </div>
      `
    )
    .join("");
  return `
    <span class="m-kanji-big" style="display:block;text-align:center;">${escapeHtml(cur.kanji)}</span>
    <div class="romaji" style="text-align:center;">On: ${escapeHtml(cur.on || "—")} · Kun: ${escapeHtml(cur.kun || "—")}</div>
    ${fullRows}
  `;
}

function buildMobileQuizHandlers(cur, ses, charData, token = state.kanjiWriteRenderToken) {
  return {
    onMistake: () => {
      ses.mistakes = (ses.mistakes || 0) + 1;
      const el = $("mKanjiWriteStatus");
      if (el) {
        el.textContent = ses.mistakes >= 3
          ? `💡 Salah ${ses.mistakes}× — petunjuk goresan aktif!`
          : `✕ Goresan kurang pas (${ses.mistakes}/3 hint)`;
      }
    },
    onCorrectStroke: (sd) => {
      if (state.kanjiWriteRenderToken !== token) return;
      const total = charData?.strokes?.length || ((sd.strokeNum || 0) + (sd.strokesRemaining || 0) + 1);
      const el = $("mKanjiWriteStatus");
      if (el) {
        el.textContent = `✓ Goresan ${(sd.strokeNum || 0) + 1}/${total} tepat! Lanjutkan...`;
      }
    },
    onComplete: () => {
      if (state.kanjiWriteRenderToken !== token) return;
      ses.charCompleted = true;
      ses.passedCount = (ses.passedCount || 0) + 1;
      const prof = getActiveProfile();
      const res = recordKanjiWriteProgress(prof, cur.kanji, ses.mistakes || 0);
      const strokeLen = charData?.strokes?.length || 0;
      const strokeNote = strokeLen ? `${strokeLen} goresan · ` : "";
      if (ses.practiceMode === "hafalan" && (ses.mistakes || 0) >= 3) {
        queueRequeueItem(ses.deck, ses.idx, cur, 2);
        state.kanjiWriteStatus = `✅ ${cur.kanji} selesai (${strokeNote}salah ${ses.mistakes}×, diulang +2 kartu).`;
      } else if (res?.mastered) {
        state.kanjiWriteStatus = `🎉 Mantap! ${cur.kanji} dikuasai (${strokeNote}salah ${ses.mistakes || 0}×)!`;
      } else {
        state.kanjiWriteStatus = `✅ ${cur.kanji} selesai (${strokeNote}salah ${ses.mistakes || 0}× · ≤1 salah = ✓).`;
      }
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      const el = $("mKanjiWriteStatus");
      if (el) el.textContent = state.kanjiWriteStatus;
      if (ses.practiceMode === "test") {
        const revEl = $("mKanjiWriteRevealBox");
        if (revEl) revEl.innerHTML = renderMobileKanjiWriteRevealHtml(cur, true, true);
      }
      if (res?.mastered) {
        document.querySelectorAll(`[data-mkw-jump-char="${cur.kanji}"]`).forEach((btn) => {
          btn.classList.add("is-mastered");
          if (!btn.textContent.includes("✓")) btn.textContent = `${cur.kanji}✓`;
        });
      }
      const nextBtn = $("btnMobKanjiWriteNext");
      if (nextBtn) nextBtn.disabled = false;
      if (state.kanjiWriteAutoNext && (sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length)) {
        clearMobileKanjiWriteAutoNextTimer();
        state.kanjiWriteAutoNextTimer = setTimeout(() => {
          if (state.kanjiWriteRenderToken !== token || !state.kanjiWriteSession || state.kanjiWriteSession.finished) return;
          if (state.tab === "kanji" && state.kanjiSubMode === "write") advanceMobileKanjiWriteCard(1);
        }, 750);
      }
    }
  };
}

async function mountMobileKanjiWriter(autoAnimate = false) {
  clearMobileKanjiWriteAutoNextTimer();
  const stageEl = $("mKanjiWriteStage");
  const ses = state.kanjiWriteSession;
  if (!stageEl || !ses || ses.finished) return;
  const cur = ses.deck[ses.idx];
  if (!cur) return;
  const token = (state.kanjiWriteRenderToken = (state.kanjiWriteRenderToken || 0) + 1);
  stageEl.innerHTML = `<div style="font-size:12px;">Memuat goresan ${ses.practiceMode === "test" && !ses.charCompleted ? "kanji target" : escapeHtml(cur.kanji)}...</div>`;
  try {
    const assets = await ensureKanjiWriterAssets({ basePath: ".." });
    if (state.kanjiWriteRenderToken !== token || !$("mKanjiWriteStage")) return;
    const charData = assets.strokes[cur.kanji];
    if (!charData) {
      stageEl.innerHTML = `<div class="m-explain">Data goresan 「${escapeHtml(cur.kanji)}」 tidak ada offline.</div>`;
      return;
    }
    const isTest = ses.practiceMode === "test";
    const strokeTotal = charData?.strokes?.length || 0;
    const writer = createStrokeWriterSession(stageEl, cur.kanji, charData, {
      size: 220,
      showOutline: isTest ? false : state.kanjiWriteShowOutline,
      leniency: Number(state.kanjiWriteLeniency) || 1.3,
      showHintAfterMisses: 3
    });
    if (!writer) return;
    const statusEl = $("mKanjiWriteStatus");
    if (statusEl && !ses.charCompleted) {
      statusEl.textContent = isTest
        ? `⚡ Uji Terkunci (${strokeTotal} goresan resmi) · 3× salah hint.`
        : `✍️ ${strokeTotal} goresan resmi · Tulis "${cur.kanji}" berurutan.`;
    }
    if (autoAnimate && (!isTest || ses.charCompleted)) {
      writer.animateCharacter({
        onComplete: () => {
          if (state.kanjiWriteRenderToken === token) writer.quiz(buildMobileQuizHandlers(cur, ses, charData, token));
        }
      });
    } else {
      writer.quiz(buildMobileQuizHandlers(cur, ses, charData, token));
    }
  } catch (err) {
    if ($("mKanjiWriteStage")) {
      $("mKanjiWriteStage").innerHTML = `<div class="m-explain">Gagal memuat hanzi-writer: ${escapeHtml(err?.message || "")}</div>`;
    }
  }
}

function stopSpeech() {
  state.kaiwaToken += 1;
  if (state.kaiwaTimer) {
    clearTimeout(state.kaiwaTimer);
    state.kaiwaTimer = null;
  }
  state.kaiwaActiveId = null;
  state.kaiwaStatus = "";
  let wasBusy = false;
  if ("speechSynthesis" in window) {
    try {
      wasBusy = Boolean(window.speechSynthesis.speaking || window.speechSynthesis.pending);
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  return wasBusy;
}

function speakMobUtteranceSafely(utter, token, needsDelay, onErrorCb) {
  const synth = window.speechSynthesis;
  const invoke = () => {
    if (state.kaiwaToken !== token) return;
    try {
      if (typeof synth.resume === "function") synth.resume();
      synth.speak(utter);
    } catch (err) {
      onErrorCb?.(err);
    }
  };
  if (needsDelay) {
    setTimeout(invoke, 50);
  } else {
    invoke();
  }
}

function renderMobAudioSupportBannerHtml(support, { showChoukaiHint = false } = {}) {
  const s = support || assessAudioSupport(window);
  const cls = s.tone === "danger" ? "is-danger" : s.tone === "warn" ? "is-warn" : "is-ok";
  const extra =
    !s.canPlay && showChoukaiHint
      ? `<div style="margin-top:4px;font-weight:700;">💡 Ketuk <strong>👀 Transkrip</strong> supaya Choukai tetap bisa dikerjakan tanpa audio.</div>`
      : "";
  return `
    <div class="m-audio-banner ${cls}" role="status">
      <div style="font-weight:700;font-size:12.5px;">${escapeHtml(s.title)}</div>
      <div style="font-size:11.5px;margin-top:2px;">${escapeHtml(s.message)}</div>
      ${extra}
    </div>
  `;
}

function speakJa(text, { gender = "neutral", slot = 0, tempo = "normal", onStart, onEnd, onError } = {}) {
  const support = assessAudioSupport(window);
  if (!support.canPlay) {
    stopSpeech();
    state.kaiwaStatus = `${support.title} — ${support.message}`;
    if (state.tab === "kaiwa" || state.tab === "choukai") renderTab();
    onError?.("unsupported");
    return;
  }
  const wasBusy = stopSpeech();
  const clean = extractKaiwaTtsText(text);
  if (!clean) {
    onEnd?.();
    return;
  }
  const token = state.kaiwaToken;
  const voices = window.speechSynthesis.getVoices?.() || [];
  const resolved = resolveJapaneseVoice(voices, {
    gender,
    slot,
    tempo,
    baseRate: state.prefs?.speechRate,
    swapGender: Boolean(state.prefs?.voiceSwapGender),
    manualMaleURI: state.prefs?.voiceMaleURI || "",
    manualFemaleURI: state.prefs?.voiceFemaleURI || ""
  });
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = resolved.rate;
  utter.pitch = resolved.pitch;
  if (resolved.voice) utter.voice = resolved.voice;
  let settled = false;
  let started = false;
  let startWatchdog = null;
  const cleanupTimers = () => {
    if (state.kaiwaTimer) {
      clearTimeout(state.kaiwaTimer);
      state.kaiwaTimer = null;
    }
    if (startWatchdog) {
      clearTimeout(startWatchdog);
      startWatchdog = null;
    }
  };
  const done = (isError = false, errCode = "") => {
    if (settled || state.kaiwaToken !== token) return;
    settled = true;
    cleanupTimers();
    if (isError) {
      state.kaiwaStatus = `⚠️ Gagal memutar audio (${errCode || "TTS error"}). Pastikan suara ja-JP aktif.`;
      if (state.tab === "kaiwa" || state.tab === "choukai") renderTab();
      onError?.(errCode || "error");
    } else {
      onEnd?.();
    }
  };
  utter.onstart = () => {
    started = true;
    if (startWatchdog) {
      clearTimeout(startWatchdog);
      startWatchdog = null;
    }
    onStart?.();
  };
  startWatchdog = setTimeout(() => {
    if (!started && !window.speechSynthesis?.speaking && state.kaiwaToken === token) {
      settled = true;
      stopSpeech();
      state.kaiwaStatus = "⚠️ Mesin audio browser tidak merespons. Pemutaran dihentikan agar tidak macet.";
      if (state.tab === "kaiwa" || state.tab === "choukai") renderTab();
      onError?.("watchdog");
    }
  }, KAIWA_TIMING.STARTUP_WATCHDOG_MS);
  state.kaiwaTimer = setTimeout(() => done(false), computeSafetyTimeoutMs(clean, resolved.rate));
  utter.onend = () => done(false);
  utter.onerror = (ev) => {
    if (isFatalSpeechError(ev?.error)) done(true, ev?.error || "error");
    else cleanupTimers();
  };
  speakMobUtteranceSafely(utter, token, wasBusy, (err) => {
    done(true, err?.message || "speak_exception");
  });
}

function playMobileSpeechQueue(queue, { listenRepeat = false } = {}) {
  const support = assessAudioSupport(window);
  if (!support.canPlay) {
    stopSpeech();
    state.kaiwaStatus = `${support.title} — ${support.message}`;
    renderTab();
    return false;
  }
  const initialWasBusy = stopSpeech();
  const token = state.kaiwaToken;
  let cursor = 0;

  const step = () => {
    const isFirstStep = cursor === 0;
    if (state.kaiwaToken !== token) return;
    if (cursor >= queue.length) {
      stopSpeech();
      renderTab();
      return;
    }
    const item = queue[cursor++];
    state.kaiwaActiveId = item.id;
    const isMuted = Boolean(item.muted);
    const clean = extractKaiwaTtsText(item.entry);

    const next = () => {
      if (state.kaiwaToken !== token) return;
      if (item.isDialog && listenRepeat) {
        state.kaiwaStatus = "🔁 Tirukan (4 detik)...";
        renderTab();
        state.kaiwaTimer = setTimeout(step, KAIWA_TIMING.LISTEN_REPEAT_PAUSE_MS);
      } else {
        const gap = Number(item.gapAfterMs) || KAIWA_TIMING.NORMAL_GAP_MS;
        state.kaiwaTimer = setTimeout(step, gap);
      }
    };

    if (isMuted) {
      state.kaiwaStatus = "🎭 Giliran Anda membaca (hening 2,6 dtk)...";
      renderTab();
      state.kaiwaTimer = setTimeout(step, KAIWA_TIMING.MUTED_GENDER_SILENCE_MS);
      return;
    }

    if (!clean) {
      state.kaiwaTimer = setTimeout(step, 50);
      return;
    }

    const voices = window.speechSynthesis.getVoices?.() || [];
    const resolved = resolveJapaneseVoice(voices, {
      gender: item.gender,
      slot: item.slot,
      tempo: item.tempo || "normal",
      baseRate: state.prefs?.speechRate,
      swapGender: Boolean(state.prefs?.voiceSwapGender),
      manualMaleURI: state.prefs?.voiceMaleURI || "",
      manualFemaleURI: state.prefs?.voiceFemaleURI || ""
    });
    state.kaiwaStatus = `🔊 ${item.label || item.id} · ${resolved.label}`;
    renderTab();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "ja-JP";
    utter.rate = resolved.rate;
    utter.pitch = resolved.pitch;
    if (resolved.voice) utter.voice = resolved.voice;
    let settled = false;
    let started = false;
    let startWatchdog = null;
    const cleanupTimers = () => {
      if (state.kaiwaTimer) {
        clearTimeout(state.kaiwaTimer);
        state.kaiwaTimer = null;
      }
      if (startWatchdog) {
        clearTimeout(startWatchdog);
        startWatchdog = null;
      }
    };
    const finishLine = () => {
      if (settled || state.kaiwaToken !== token) return;
      settled = true;
      cleanupTimers();
      next();
    };
    const abortPlayback = (reason) => {
      if (settled || state.kaiwaToken !== token) return;
      settled = true;
      stopSpeech();
      state.kaiwaStatus = reason;
      renderTab();
    };
    utter.onstart = () => {
      started = true;
      if (startWatchdog) {
        clearTimeout(startWatchdog);
        startWatchdog = null;
      }
    };
    startWatchdog = setTimeout(() => {
      if (!started && !window.speechSynthesis?.speaking && state.kaiwaToken === token) {
        abortPlayback("⚠️ Audio tidak keluar / tidak didukung di perangkat ini. Pemutaran dihentikan otomatis agar dialog tidak bergerak paksa.");
      }
    }, KAIWA_TIMING.STARTUP_WATCHDOG_MS);
    state.kaiwaTimer = setTimeout(finishLine, computeSafetyTimeoutMs(clean, resolved.rate));
    utter.onend = finishLine;
    utter.onerror = (ev) => {
      if (isFatalSpeechError(ev?.error)) {
        abortPlayback(`⚠️ Pemutaran gagal (${ev?.error || "TTS error"}). Pemutaran dihentikan.`);
      } else {
        cleanupTimers();
      }
    };
    speakMobUtteranceSafely(utter, token, isFirstStep && initialWasBusy, (err) => {
      abortPlayback(`⚠️ Gagal memanggil TTS browser: ${err?.message || "TTS error"}.`);
    });
  };
  step();
  return true;
}

function playMobileKaiwa(kaiwa) {
  if (!kaiwa) return;
  const roleMap = new Map();
  const slots = { male: 0, female: 0, neutral: 0 };
  (kaiwa.roles || []).forEach((r) => {
    const g = r.gender === "male" || r.gender === "female" ? r.gender : "neutral";
    roleMap.set(r.id, { ...r, slot: slots[g]++ });
  });
  const withIntro = state.prefs?.kaiwaWithIntro !== false;
  const queue = [];
  if (withIntro && kaiwa.intro) {
    queue.push({ id: "intro", label: "Intro CD", isDialog: false, entry: kaiwa.intro, gender: "female", slot: 0, tempo: "tenang" });
  }
  (kaiwa.lines || []).forEach((l, i) => {
    const r = roleMap.get(l.speakerId);
    const gender = l.gender || r?.gender || "neutral";
    queue.push({
      id: `line-${i}`,
      label: `Baris ${i + 1}`,
      isDialog: true,
      muted: state.kaiwaMuteGender !== "off" && gender === state.kaiwaMuteGender,
      entry: l,
      gender,
      slot: r?.slot || 0,
      tempo: r?.tempo || "normal"
    });
  });
  if (withIntro && kaiwa.outro) {
    queue.push({ id: "outro", label: "Penutup CD", isDialog: false, entry: kaiwa.outro, gender: "female", slot: 0, tempo: "tenang" });
  }
  playMobileSpeechQueue(queue, { listenRepeat: state.kaiwaListenRepeat });
}

function playMobileChoukaiQuestion(q) {
  if (!q || !Array.isArray(q.audioLines)) return;
  const queue = q.audioLines.map((l, idx) => ({
    id: `m-choukai-${idx}`,
    label: `Dialog ${idx + 1}/${q.audioLines.length}`,
    isDialog: true,
    muted: false,
    entry: l,
    gender: l.gender || "neutral",
    slot: Number(l.slot) || 0,
    tempo: "normal",
    gapAfterMs: idx === q.audioLines.length - 1 ? 1000 : undefined
  }));
  if (q.prompt) {
    queue.push({
      id: "m-choukai-prompt",
      label: "Pertanyaan",
      isDialog: false,
      muted: false,
      entry: q.prompt,
      gender: "female",
      slot: 0,
      tempo: "normal"
    });
  }
  playMobileSpeechQueue(queue, { listenRepeat: false });
}

function shuffleCopy(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showQuotaBanner(res) {
  const banner = $("mQuotaBanner");
  if (!banner) return;
  if (!res || res.ok) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }
  banner.hidden = false;
  banner.textContent = res.message || "Gagal menyimpan progres lokal.";
}

function savePrefs() {
  showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
}

function saveProfile() {
  showQuotaBanner(persistProfileStore(window.localStorage, state.store));
}

function getWrongIdsMap(prof) {
  if (!prof) return {};
  prof.kotoba = prof.kotoba || {
    masteredIds: [],
    reviewIds: [],
    bestStreak: 0,
    totalPlayed: 0,
    chapterScores: {},
    wrongIdsByScope: {}
  };
  if (
    !prof.kotoba.wrongIdsByScope ||
    typeof prof.kotoba.wrongIdsByScope !== "object" ||
    Array.isArray(prof.kotoba.wrongIdsByScope)
  ) {
    prof.kotoba.wrongIdsByScope = {};
  }
  return prof.kotoba.wrongIdsByScope;
}

function getWrongKotobaIds(prof, scopeKey) {
  const map = getWrongIdsMap(prof);
  const list = map[scopeKey];
  return Array.isArray(list) ? [...new Set(list)] : [];
}

function addWrongKotobaId(prof, scopeKey, cardId) {
  if (!prof || !scopeKey || !cardId) return;
  const map = getWrongIdsMap(prof);
  const set = new Set(Array.isArray(map[scopeKey]) ? map[scopeKey] : []);
  set.add(cardId);
  map[scopeKey] = [...set];
}

function removeWrongKotobaId(prof, scopeKey, cardId) {
  if (!prof || !scopeKey || !cardId) return;
  const map = getWrongIdsMap(prof);
  if (!Array.isArray(map[scopeKey])) return;
  const next = map[scopeKey].filter((id) => id !== cardId);
  if (next.length > 0) map[scopeKey] = next;
  else delete map[scopeKey];
}

function babOptionsHtml(selectedBab) {
  const opts = [];
  for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) {
    opts.push(`<option value="${b}" ${Number(selectedBab) === b ? "selected" : ""}>Bab ${b}</option>`);
  }
  return opts.join("");
}

function syncChrome() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const metaTheme = document.querySelector?.('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#141923" : "#f6f4ef");
  document.body.setAttribute("data-reading-aid", state.prefs.readingAid);

  const btnTheme = $("btnMobTheme");
  if (btnTheme) btnTheme.textContent = state.theme === "dark" ? "🌙" : "☀️";
  const btnAid = $("btnMobReadingAid");
  if (btnAid) btnAid.textContent = AID_SHORT[state.prefs.readingAid] || "あ";
  const btnEd = $("btnMobLegacyEdition");
  if (btnEd) {
    btnEd.textContent = state.prefs.includeLegacyEdition ? "Ed1+2" : "Ed2";
    btnEd.setAttribute("aria-pressed", String(state.prefs.includeLegacyEdition));
    btnEd.classList.toggle("m-top-pill-warn", state.prefs.includeLegacyEdition);
  }
  const meta = MOBILE_TAB_META[state.tab];
  const sub = $("mHeaderSub");
  if (sub) {
    sub.textContent = meta ? meta.subtitle || "" : state.tab === "choukai" ? "Choukai · Mode Dengar Murni & Transkrip" : "";
  }

  const hardPhone = detectDeviceProfile().isHardPhone;
  const btnPc = $("btnMobPcMode");
  if (btnPc) btnPc.hidden = hardPhone;
  const btnBannerPc = $("btnBannerGoPc");
  if (btnBannerPc) btnBannerPc.hidden = hardPhone;

  document.querySelectorAll("[data-mtab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-mtab") === state.tab);
  });
}

function mobEmojiSize() {
  const s = state.prefs?.kotobaEmojiSize;
  return KOTOBA_EMOJI_SIZES.includes(s) ? s : "large";
}

function mobEmojiHtml(card, extraClass = "") {
  const size = mobEmojiSize();
  if (size === "off") return "";
  const emoji = inferKotobaEmoji(card);
  if (!emoji) return "";
  const cls = size === "large" ? "m-emoji-lg" : "m-emoji-md";
  return `<span class="m-emoji ${cls} ${extraClass}" aria-hidden="true">${emoji}</span>`;
}

function mobEmojiChipsHtml() {
  const active = mobEmojiSize();
  return KOTOBA_EMOJI_SIZES.map((s) => `<button type="button" class="m-chip ${active === s ? "is-active" : ""}" data-memoji="${s}">${s === "large" ? "😀 Gede" : s === "normal" ? "🙂 Normal" : "🚫 OFF"}</button>`).join("");
}

function getMobOrderedKotobaList(visibleList) {
  if (!Array.isArray(state.kotobaShuffledOrder) || state.kotobaShuffledOrder.length === 0) return visibleList;
  const orderMap = new Map(state.kotobaShuffledOrder.map((id, i) => [id, i]));
  return [...visibleList].sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
}

function getMobFilteredGridPool() {
  const rawList = orderKotobaEd2First(getKotobaRaw(state.bab));
  const testable = getKotoba(state.bab);
  const visibleList = getMobOrderedKotobaList(state.kotobaShowLegacy ? rawList : testable);
  const prof = getActiveProfile();
  const mSet = new Set(prof.kotoba?.masteredIds || []);
  const rSet = new Set(prof.kotoba?.reviewIds || []);
  const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, mSet, rSet);
  const q = state.kotobaSearch.trim().toLowerCase();
  const filtered = q
    ? poolStats.filtered.filter((w) => [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q)))
    : poolStats.filtered;
  const batchRaw = String(state.kotobaBatchSize || "10");
  const perPage = batchRaw === "all" ? Math.max(1, filtered.length) : Math.max(5, Number(batchRaw) || 10);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
  state.kotobaGridPage = page;
  const visible = filtered.slice(page * perPage, page * perPage + perPage);
  return { rawList, testable, visibleList, poolStats, filtered, visible, page, totalPages, perPage };
}

function renderKotobaTab() {
  const rawList = orderKotobaEd2First(getKotobaRaw(state.bab));
  const testable = getKotoba(state.bab);
  const legacyCount = Math.max(0, rawList.length - testable.length);
  const visibleList = getMobOrderedKotobaList(state.kotobaShowLegacy ? rawList : testable);
  const prof = getActiveProfile();
  const kStats = prof.kotoba || {};
  const masteredSet = new Set(kStats.masteredIds || []);
  const reviewSet = new Set(kStats.reviewIds || []);
  const poolStats = filterKotobaPool(visibleList, state.kotobaPoolFilter, masteredSet, reviewSet);
  const masteredInBab = visibleList.filter((w) => masteredSet.has(w.id)).length;
  const pct = visibleList.length ? Math.round((masteredInBab / visibleList.length) * 100) : 0;
  const activeMode = state.kotobaMode || "flip";

  const settingsDrawerHtml = state.kotobaSettingsOpen
    ? `
      <div class="m-settings-grid">
        <div class="m-setting-group">
          <span class="m-setting-label">😀 Emot Visual</span>
          <div class="m-chip-row">
            ${mobEmojiChipsHtml()}
          </div>
        </div>
        <div class="m-setting-group">
          <span class="m-setting-label">Romaji &amp; Audio</span>
          <div class="m-chip-row">
            ${[["on", "Romaji: ON"], ["back", "Intip"], ["off", "OFF"]].map(([m, l]) => `<button type="button" class="m-chip ${state.kotobaRomajiMode === m ? "is-active" : ""}" data-mkromaji="${m}">${l}</button>`).join("")}
            <button type="button" class="m-chip ${state.kotobaAutoAudio ? "is-active" : ""}" id="btnMobAutoAudio">🔊 Auto: ${state.kotobaAutoAudio ? "ON" : "OFF"}</button>
            ${legacyCount > 0 ? `<button type="button" class="m-chip ${state.kotobaShowLegacy ? "is-active" : ""}" id="btnMobToggleLegacy">${state.kotobaShowLegacy ? "🙈 Tutup Ed.1" : `📦 Ed.1 (${legacyCount})`}</button>` : ""}
          </div>
        </div>
      </div>
    `
    : "";

  const headerHtml = `
    <article class="m-controls-card">
      <div class="m-row-between">
        <select id="mSelectBab" class="m-select" aria-label="Pilih Bab Kotoba">${babOptionsHtml(state.bab)}</select>
        <button type="button" class="m-btn-soft" id="btnMobShuffleKotoba" style="min-height:38px;padding:6px 10px;">🔀 Acak</button>
        ${state.kotobaShuffledOrder ? `<button type="button" class="m-btn-soft" id="btnMobResetKotobaOrder" style="min-height:38px;padding:6px 10px;">📋 Urut</button>` : ""}
        <button type="button" class="m-btn-soft ${state.kotobaSettingsOpen ? "is-active" : ""}" id="btnMobKotobaSettings" style="min-height:38px;padding:6px 10px;">⚙️</button>
      </div>

      <div class="m-progress-wrap">
        <div class="m-row-between" style="font-size:12px;font-weight:700;">
          <span>Hafal Bab ${state.bab}: ${masteredInBab}/${visibleList.length} kata (${pct}%)</span>
          <span>🔥 ${kStats.bestStreak || 0}</span>
        </div>
        <div class="m-progress-track"><div class="m-progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="m-mode-rail" role="tablist" aria-label="Mode Hafalan Kotoba">
        <button type="button" class="m-mode-btn ${activeMode === "flip" ? "is-active" : ""}" data-mkotoba-mode="flip">🃏 Flip Grid</button>
        <button type="button" class="m-mode-btn ${activeMode === "list" ? "is-active" : ""}" data-mkotoba-mode="list">📋 Daftar</button>
        <button type="button" class="m-mode-btn ${activeMode === "flash" ? "is-active" : ""}" data-mkotoba-mode="flash">👆 1-Kartu</button>
      </div>

      <div class="m-chip-row" aria-label="Filter Status Kotoba">
        <button type="button" class="m-chip ${poolStats.mode === "all" ? "is-active" : ""}" data-mkpool="all">Semua (${poolStats.counts.all})</button>
        <button type="button" class="m-chip ${poolStats.mode === "unmastered" ? "is-active" : ""}" data-mkpool="unmastered">🎯 Belum (${poolStats.counts.unmastered})</button>
        <button type="button" class="m-chip ${poolStats.mode === "mastered" ? "is-active" : ""}" data-mkpool="mastered">✅ Hafal (${poolStats.counts.mastered || 0})</button>
        <button type="button" class="m-chip ${poolStats.mode === "review" ? "is-active" : ""}" data-mkpool="review">🔁 Ulang (${poolStats.counts.review})</button>
      </div>

      ${settingsDrawerHtml}
    </article>
  `;

  if (activeMode === "flash") {
    const fs = state.flashSession;
    if (!fs) {
      const flashSourceCount = poolStats.mode !== "all" && poolStats.filtered.length ? poolStats.filtered.length : testable.length;
      return `
        ${headerHtml}
        <article class="m-card">
          <div class="m-row-between" style="margin-bottom:10px;">
            <select id="mSelectWave" class="m-select">
              ${["5", "10", "15", "all"].map((w) => `<option value="${w}" ${state.kotobaWave === w ? "selected" : ""}>${w === "all" ? `Semua (${flashSourceCount})` : `${w} Kartu`}</option>`).join("")}
            </select>
          </div>
          <p style="font-size:12.5px;">Mode 1-Kartu bergiliran (ulang maks ${MAX_FLASHCARD_REQUEUE}× bila Belum Hafal). Gunakan tab <strong>🃏 Flip Grid</strong> di atas untuk belajar 5/10/15 kartu sekaligus.</p>
          <button type="button" class="m-btn-primary" id="btnStartMobileFlash" style="margin-top:10px;width:100%;">Mulai 1-Kartu Bab ${state.bab}</button>
        </article>
      `;
    }
    if (fs.finished) {
      return `
        ${headerHtml}
        <article class="m-card">
          <h2>Gelombang Selesai!</h2>
          <p>Hafal: ${fs.masteredIds.length} · Perlu ulang: ${fs.reviewIds.length}</p>
          <button type="button" class="m-btn-primary" id="btnStartMobileFlash" style="margin-top:12px;width:100%;">Gelombang Baru</button>
        </article>
      `;
    }
    const card = fs.queue[fs.cursor];
    const jp = card.kanji || card.kana;
    const req = fs.requeueCounts[card.id] || 0;
    return `
      <article class="m-card">
        <div class="m-row-between" style="margin-bottom:8px;">
          <span class="m-ed-pill is-ed2">${fs.cursor + 1}/${fs.queue.length}${req > 0 ? ` · Ulang #${req}` : ""}</span>
          <button type="button" class="m-top-pill" id="btnResetMobileFlash">Tutup</button>
        </div>
        <div class="m-flash-card" id="mobileFlashCard">
          <span class="m-stamp-ok" aria-hidden="true">HAFAL ✓</span>
          <span class="m-stamp-again" aria-hidden="true">ULANG ↺</span>
          ${
            fs.flipped
              ? `${mobEmojiHtml(card, "m-emoji-flash")}
                 <div style="font-size:18px;font-weight:700;">${escapeHtml(card.arti)}</div>
                 <div class="m-jp">${renderFuriganaHtml(jp)}</div>
                 <div class="romaji">${escapeHtml(card.romaji || "")}</div>`
              : `${mobEmojiHtml(card, "m-emoji-flash")}
                 <div class="m-jp" style="font-size:26px;">${renderFuriganaHtml(jp)}</div>
                 <div class="romaji">${escapeHtml(card.romaji || "")}</div>
                 <p style="font-size:12px;">Ketuk untuk balik · geser kanan = Hafal, kiri = Ulang</p>`
          }
        </div>
        <div class="m-row-between" style="margin-top:10px;">
          <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jp)}">🔊</button>
          <div style="display:flex;gap:6px;">
            <button type="button" class="m-btn-soft" id="btnMobFlashMiss">Belum Hafal</button>
            <button type="button" class="m-btn-primary" id="btnMobFlashHit">Hafal ✓</button>
          </div>
        </div>
      </article>
    `;
  }

  const q = state.kotobaSearch.trim();
  const allGlobal = getAllKotobaRaw();
  const allGlobalFiltered = orderKotobaEd2First(state.kotobaShowLegacy ? allGlobal : filterTestablePool(allGlobal, false));
  const searchBase = (state.kotobaSearchGlobal && q)
    ? filterKotobaPool(allGlobalFiltered, state.kotobaPoolFilter, masteredSet, reviewSet).filtered
    : poolStats.filtered;
  const list = q
    ? searchGlobalKotobaN4(searchBase, q, { dir: state.kotobaSearchDir, limit: 0 }).results
    : searchBase;
  const crossBabHits = (list.length === 0 && q && !state.kotobaSearchGlobal)
    ? searchGlobalKotobaN4(allGlobalFiltered, q, { dir: state.kotobaSearchDir, limit: 0 }).total
    : 0;

  if (activeMode === "flip") {
    const batchRaw = String(state.kotobaBatchSize || "10");
    const perPage = batchRaw === "all" ? Math.max(1, list.length) : Math.max(5, Number(batchRaw) || 10);
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    const page = Math.max(0, Math.min(totalPages - 1, state.kotobaGridPage || 0));
    state.kotobaGridPage = page;
    const visible = list.slice(page * perPage, page * perPage + perPage);
    const frontIsJp = state.kotobaFlipDir !== "id2jp";
    const showFrontRomaji = state.kotobaRomajiMode === "on";
    const showBackRomaji = state.kotobaRomajiMode !== "off";
    const allOpen = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
    const waveMastered = visible.length > 0 && visible.every((w) => masteredSet.has(w.id));
    const nextWaveCount = Math.min(perPage, Math.max(0, list.length - (page + 1) * perPage));

    const emojiOff = mobEmojiSize() === "off";
    const gridControls = `
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="m-chip-row" aria-label="Pilih Jumlah Kartu">
          ${[["5", "🎯 5"], ["10", "10 Kartu"], ["15", "15 Kartu"], ["all", `Semua (${list.length})`]].map(([v, l]) => `
            <button type="button" class="m-chip ${batchRaw === v ? "is-active" : ""}" data-mkbatch="${v}">${l}</button>
          `).join("")}
        </div>
        <div class="m-chip-row">
          <button type="button" class="m-chip ${frontIsJp ? "is-active" : ""}" data-mkflip-dir="jp2id">🇯🇵→🇮🇩</button>
          <button type="button" class="m-chip ${!frontIsJp ? "is-active" : ""}" data-mkflip-dir="id2jp">🇮🇩→🇯🇵</button>
          <button type="button" class="m-chip" id="btnMobFlipAllOpen">${allOpen ? "🙈 Tutup Semua" : "👀 Buka Semua"}</button>
          <button type="button" class="m-chip" id="btnMobFlipAllClose">↺ Balik</button>
          <button type="button" class="m-chip m-quick-emoji-btn ${emojiOff ? "" : "is-active"}" id="btnMobQuickToggleEmoji" aria-pressed="${!emojiOff}">${emojiOff ? "🖼️ Tampilkan Gambar" : "🙈 Sembunyikan Gambar"}</button>
        </div>
        <input type="search" id="mSearchKotoba" class="m-search" placeholder="🔍 Cari kana / kanji / romaji / arti..." value="${escapeHtml(state.kotobaSearch)}">
        <div class="m-chip-row">
          <button type="button" class="m-chip ${state.kotobaSearchGlobal ? "is-active" : ""}" id="btnMobKotobaGlobal" aria-pressed="${state.kotobaSearchGlobal}">🌐 Semua Bab</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "all" ? "is-active" : ""}" data-mksearch-dir="all">Semua</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "jp-id" ? "is-active" : ""}" data-mksearch-dir="jp-id">JP → ID</button>
          <button type="button" class="m-chip ${state.kotobaSearchDir === "id-jp" ? "is-active" : ""}" data-mksearch-dir="id-jp">ID → JP</button>
        </div>
        ${poolStats.counts.unmastered > 0 ? `<button type="button" class="m-btn-primary" id="btnMobQuizUnmastered" style="width:100%;">🎯 Uji ${poolStats.counts.unmastered} Kata Belum Hafal</button>` : ""}
      </article>
    `;

    const waveBanner = waveMastered
      ? `
        <div class="m-wave-banner">
          <span>🎉 Mantap! Semua ${visible.length} kartu di kelompok ini sudah hafal.</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${page + 1 < totalPages ? `<button type="button" class="m-btn-primary" id="btnMobNextWaveBanner">⏭️ Lanjut ${nextWaveCount} Berikutnya →</button>` : ""}
            <button type="button" class="m-btn-soft" id="btnMobDoneGoQuiz">⚡ Uji di Kuis Kotoba</button>
          </div>
        </div>
      `
      : "";

    const multiCards = visible.length === 0
      ? `<article class="m-card" style="text-align:center;"><p>${crossBabHits > 0 ? `Tidak ditemukan di Bab ${state.bab}. Ditemukan <strong>${crossBabHits} kata</strong> di bab lain.` : "Tidak ada kartu cocok pada filter ini."}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px;">${crossBabHits > 0 ? `<button type="button" class="m-btn-primary" id="btnMobEnableGlobalSearch">🌐 Tampilkan ${crossBabHits} Hasil Lintas Bab</button>` : ""}<button type="button" class="m-btn-soft" id="btnMobResetKotobaFilter">Tampilkan Semua (${poolStats.counts.all})</button></div></article>`
      : `<div class="m-multi-grid">
          ${visible.map((w) => {
            const flipped = Boolean(state.kotobaFlippedMap[w.id]);
            const isM = masteredSet.has(w.id);
            const isR = !isM && reviewSet.has(w.id);
            const jp = w.kanji || w.kana;
            const kChars = extractKanjiChars(w.kanji || "");
            const isFocus = state.kotobaFocusId && state.kotobaFocusId === w.id;
            return `
              <article data-mcard-wrap="${escapeHtml(w.id)}" class="m-multi-card ${flipped ? "is-flipped" : ""} ${isM ? "is-mastered" : isR ? "is-review" : ""} ${isLegacyOnlyItem(w) ? "is-ed1-archive" : ""} ${isFocus ? "is-search-highlight" : ""}">
                <div class="m-multi-face" role="button" tabindex="0" data-mkcard-flip="${escapeHtml(w.id)}" aria-pressed="${flipped}">
                  <div class="m-multi-top">
                    <span>${isM ? "✅ Hafal" : isR ? "🔁 Ulang" : `Bab ${w.bab}`} ${editionBadgeHtml(w, "m-ed-pill")}</span>
                    <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jp)}" aria-label="Audio">🔊</button>
                  </div>
                  ${mobEmojiHtml(w)}
                  ${
                    !flipped
                      ? frontIsJp
                        ? `
                          <div class="m-multi-jp">${renderFuriganaHtml(jp)}</div>
                          ${w.kanji && w.kanji !== w.kana ? `<div style="font-size:12.5px;color:var(--color-ink-muted);">${escapeHtml(w.kana)}</div>` : ""}
                          ${showFrontRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                        `
                        : `<div class="m-multi-arti">${escapeHtml(w.arti || "")}</div>`
                      : `
                        <div class="m-multi-jp">${renderFuriganaHtml(jp)}</div>
                        ${w.kanji && w.kanji !== w.kana ? `<div style="font-size:12.5px;color:var(--color-ink-muted);">${escapeHtml(w.kana)}</div>` : ""}
                        ${showBackRomaji ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
                        <div class="m-multi-arti">${escapeHtml(w.arti || "")}</div>
                      `
                  }
                  <div class="m-multi-hint">${flipped ? "Ketuk untuk tutup" : "Ketuk kartu untuk flip"}</div>
                </div>
                <div class="m-multi-actions ${kChars.length ? "has-write" : ""}">
                  <button type="button" class="m-multi-act is-known ${isM ? "is-active" : ""}" data-mkm-toggle="${escapeHtml(w.id)}">✅ Hafal</button>
                  <button type="button" class="m-multi-act is-review ${isR ? "is-active" : ""}" data-mkr-toggle="${escapeHtml(w.id)}">🔁 Belum</button>
                  ${kChars.length ? `<button type="button" class="m-multi-act is-write" data-mwrite-word="${escapeHtml(kChars.join(""))}" data-mwrite-bab="${state.bab}">✍️</button>` : ""}
                </div>
              </article>
            `;
          }).join("")}
        </div>`;

    const waveNav = totalPages > 1
      ? `
        <div class="m-wave-nav">
          <button type="button" class="m-btn-soft" id="btnMobPrevWave" ${page <= 0 ? "disabled" : ""}>← Sebelumnya</button>
          <span style="font-size:12.5px;font-weight:700;">Gel. ${page + 1}/${totalPages} (${list.length})</span>
          <button type="button" class="m-btn-primary" id="btnMobNextWave" ${page + 1 >= totalPages ? "disabled" : ""}>Berikutnya →</button>
        </div>
      `
      : "";

    return `${headerHtml}${gridControls}${waveBanner}${multiCards}${waveNav}`;
  }

  const hideMeaning = Boolean(state.kotobaTableHideMeaning);
  const cards = list.map((w) => {
    const jp = w.kanji || w.kana;
    const isM = masteredSet.has(w.id);
    const isR = reviewSet.has(w.id);
    const kChars = extractKanjiChars(w.kanji || "");
    const masked = hideMeaning && !state.kotobaTableRevealed?.[w.id];
    const isFocus = state.kotobaFocusId && state.kotobaFocusId === w.id;
    return `
      <article data-mitem-wrap="${escapeHtml(w.id)}" class="m-item-card ${isM ? "is-mastered" : ""} ${isFocus ? "is-search-highlight" : ""}" data-mktable-reveal="${escapeHtml(w.id)}">
        <div class="m-row-between">
          <div>
            <div class="m-jp">${mobEmojiHtml(w)}${renderFuriganaHtml(jp)}${state.kotobaSearchGlobal ? ` <span class="m-gkb-badge m-gkb-minna">Bab ${w.bab}</span>` : ""}</div>
            ${state.kotobaRomajiMode !== "off" ? `<div class="romaji">${escapeHtml(w.romaji || "")}</div>` : ""}
          </div>
          <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jp)}">🔊</button>
        </div>
        <div class="m-item-arti ${masked ? "is-masked" : ""}">${masked ? `<span class="m-arti-masked">👁️ Ketuk baris untuk intip arti...</span>` : escapeHtml(w.arti || "")}</div>
        <div class="m-row-between" style="margin-top:4px;">
          ${editionBadgeHtml(w, "m-ed-pill")}
          <div class="m-chip-row">
            <button type="button" class="m-chip ${isM ? "is-active" : ""}" data-mkm-toggle="${escapeHtml(w.id)}">${isM ? "✓ Hafal" : "Belum"}</button>
            <button type="button" class="m-chip ${isR ? "is-active" : ""}" data-mkr-toggle="${escapeHtml(w.id)}">🔁</button>
            ${kChars.length ? `<button type="button" class="m-chip" data-mwrite-word="${escapeHtml(kChars.join(""))}" data-mwrite-bab="${w.bab || state.bab}">✍️</button>` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");

  const emojiOff = mobEmojiSize() === "off";
  return `
    ${headerHtml}
    <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
      <div class="m-row-between">
        <input type="search" id="mSearchKotoba" class="m-search" style="flex:1 1 160px;" placeholder="🔍 Cari kata..." value="${escapeHtml(state.kotobaSearch)}">
        <button type="button" class="m-btn-soft ${hideMeaning ? "is-active" : ""}" id="btnMobHideMeaning">${hideMeaning ? "👀 Buka Arti" : "🙈 Tutup Arti"}</button>
      </div>
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.kotobaSearchGlobal ? "is-active" : ""}" id="btnMobKotobaGlobal" aria-pressed="${state.kotobaSearchGlobal}">🌐 Semua Bab</button>
        <button type="button" class="m-chip ${state.kotobaSearchDir === "all" ? "is-active" : ""}" data-mksearch-dir="all">Semua</button>
        <button type="button" class="m-chip ${state.kotobaSearchDir === "jp-id" ? "is-active" : ""}" data-mksearch-dir="jp-id">JP → ID</button>
        <button type="button" class="m-chip ${state.kotobaSearchDir === "id-jp" ? "is-active" : ""}" data-mksearch-dir="id-jp">ID → JP</button>
      </div>
      <div class="m-chip-row">
        <button type="button" class="m-chip m-quick-emoji-btn ${emojiOff ? "" : "is-active"}" id="btnMobQuickToggleEmoji" aria-pressed="${!emojiOff}">${emojiOff ? "🖼️ Tampilkan Gambar" : "🙈 Sembunyikan Gambar"}</button>
      </div>
      ${poolStats.counts.unmastered > 0 ? `<button type="button" class="m-btn-primary" id="btnMobQuizUnmastered" style="width:100%;">🎯 Uji ${poolStats.counts.unmastered} Kata Belum Hafal</button>` : ""}
      <p style="font-size:12px;">${state.kotobaSearchGlobal && q ? `Menampilkan ${list.length} hasil lintas Bab 26–50.` : `Menampilkan ${list.length} kotoba Bab ${state.bab} (${poolStats.counts.unmastered} belum hafal).`}</p>
    </article>
    <div class="m-item-list">${cards || `<article class="m-card" style="text-align:center;"><p>${crossBabHits > 0 ? `Tidak ditemukan di Bab ${state.bab}. Ditemukan <strong>${crossBabHits} kata</strong> di bab lain.` : "Tidak ada kotoba cocok."}</p>${crossBabHits > 0 ? `<button type="button" class="m-btn-primary" id="btnMobEnableGlobalSearch" style="margin-top:8px;">🌐 Tampilkan ${crossBabHits} Hasil Lintas Bab</button>` : ""}</article>`}</div>
  `;
}

function toggleQuickKotobaEmoji() {
  const curSize = mobEmojiSize();
  if (curSize === "off") {
    state.prefs.kotobaEmojiSize =
      state.prevKotobaEmojiSize && state.prevKotobaEmojiSize !== "off"
        ? state.prevKotobaEmojiSize
        : "large";
  } else {
    state.prevKotobaEmojiSize = curSize;
    state.prefs.kotobaEmojiSize = "off";
  }
  savePrefs();
  renderTab();
}

function prepareCurrentKQuizQuestion() {
  const qz = state.kquiz;
  if (!qz || qz.finished) return;
  const cur = qz.qs[qz.idx];
  qz.recallDraft = "";
  qz.hintClicks = 0;
  qz.copyLockDraft = "";
  qz.copyLockError = "";
  qz.kanaBlocksState = null;
  if (
    !qz.isExam &&
    cur &&
    cur.kind === "recall" &&
    cur.dir === "id2jp" &&
    qz.autoOpenBlocksCardIds?.has(cur.card?.id)
  ) {
    const built = buildKotobaKanaBlocks(cur.card, getAllKotobaRaw());
    qz.kanaBlocksState = {
      open: true,
      autoOpened: true,
      units: built.units,
      blocks: built.blocks,
      pickedIds: []
    };
  }
}

function syncDraftFromKanaBlocks(qz) {
  const st = qz?.kanaBlocksState;
  if (!st) return;
  const map = new Map(st.blocks.map((b) => [b.id, b.text]));
  qz.recallDraft = st.pickedIds.map((bid) => map.get(bid) || "").join("");
}

function toggleMobileKanaBlocks() {
  const qz = state.kquiz;
  if (!qz || qz.isExam || qz.finished) return;
  const cur = qz.qs[qz.idx];
  if (!cur || cur.kind !== "recall" || cur.dir !== "id2jp" || qz.results[qz.idx]) return;
  if (!qz.kanaBlocksState) {
    const built = buildKotobaKanaBlocks(cur.card, getAllKotobaRaw());
    qz.kanaBlocksState = {
      open: true,
      autoOpened: false,
      units: built.units,
      blocks: built.blocks,
      pickedIds: []
    };
  } else {
    qz.kanaBlocksState.open = !qz.kanaBlocksState.open;
  }
  renderTab();
}

function ensureMobKotobaProfile(prof) {
  if (!prof) return null;
  if (!prof.kotoba || typeof prof.kotoba !== "object") {
    prof.kotoba = {
      masteredIds: [],
      reviewIds: [],
      bestStreak: 0,
      totalPlayed: 0,
      chapterScores: {},
      wrongIdsByScope: {},
      seenCounts: { quiz: {}, recall: {}, final: {} },
      recallMasteredIds: [],
      recallChapterScores: {},
      recallBestStreak: 0,
      recallTotalClean: 0
    };
  }
  if (!Array.isArray(prof.kotoba.masteredIds)) prof.kotoba.masteredIds = [];
  if (!Array.isArray(prof.kotoba.reviewIds)) prof.kotoba.reviewIds = [];
  if (!prof.kotoba.chapterScores || typeof prof.kotoba.chapterScores !== "object") prof.kotoba.chapterScores = {};
  if (!prof.kotoba.wrongIdsByScope || typeof prof.kotoba.wrongIdsByScope !== "object") prof.kotoba.wrongIdsByScope = {};
  if (!prof.kotoba.seenCounts || typeof prof.kotoba.seenCounts !== "object") {
    prof.kotoba.seenCounts = { quiz: {}, recall: {}, final: {} };
  }
  for (const b of ["quiz", "recall", "final"]) {
    if (!prof.kotoba.seenCounts[b] || typeof prof.kotoba.seenCounts[b] !== "object") prof.kotoba.seenCounts[b] = {};
  }
  if (!Array.isArray(prof.kotoba.recallMasteredIds)) prof.kotoba.recallMasteredIds = [];
  if (!prof.kotoba.recallChapterScores || typeof prof.kotoba.recallChapterScores !== "object") prof.kotoba.recallChapterScores = {};
  if (typeof prof.kotoba.recallBestStreak !== "number") prof.kotoba.recallBestStreak = 0;
  if (typeof prof.kotoba.recallTotalClean !== "number") prof.kotoba.recallTotalClean = 0;
  return prof.kotoba;
}

function getMobKotobaSeenBucket(scope = state.kquizScope, mode = state.kquizMode) {
  if (scope === "all") return "final";
  return mode === "recall" ? "recall" : "quiz";
}

function resolveMobKotobaQuizPool(prof, scope, bab) {
  ensureMobKotobaProfile(prof);
  const mSet = new Set(prof.kotoba?.masteredIds || []);
  const rSet = new Set(prof.kotoba?.reviewIds || []);
  const wSet = new Set(getWrongKotobaIds(prof, `bab_${bab}`));
  const basePool = scope === "all" ? getAllKotobaRaw() : getKotobaRaw(bab);
  let pool = basePool;
  if (scope === "unmastered") {
    const sub = basePool.filter((w) => !mSet.has(w.id));
    if (sub.length) pool = sub;
  } else if (scope === "review") {
    const sub = basePool.filter((w) => rSet.has(w.id));
    if (sub.length) pool = sub;
  } else if (scope === "wrong") {
    pool = basePool.filter((w) => wSet.has(w.id));
  }
  return { pool, sameBabPool: getKotobaRaw(bab) };
}

function getMobKotobaByBabMap() {
  const map = {};
  for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) {
    map[b] = getKotoba(b);
  }
  return map;
}

function recordKotobaQuizAttempt(cur, ok, pickedValue, usedHint = false) {
  const qz = state.kquiz;
  if (!qz || !cur) return;
  const cardId = cur.card?.id;
  const prof = getActiveProfile();
  const kStats = ensureMobKotobaProfile(prof);
  kStats.totalPlayed = (kStats.totalPlayed || 0) + 1;
  qz.streak = ok ? qz.streak + 1 : 0;

  if (!cur._isRetry && cardId) {
    const bucket = qz.seenBucket || getMobKotobaSeenBucket(qz.scope, qz.mode);
    incrementSeenCount(kStats.seenCounts[bucket], cardId);
  }

  if (qz.mode === "recall") {
    kStats.recallBestStreak = Math.max(kStats.recallBestStreak || 0, qz.streak);
    if (ok && !usedHint && cardId) {
      if (!kStats.recallMasteredIds.includes(cardId)) kStats.recallMasteredIds.push(cardId);
      kStats.recallTotalClean = (kStats.recallTotalClean || 0) + 1;
    }
  } else {
    kStats.bestStreak = Math.max(kStats.bestStreak || 0, qz.streak);
  }

  let retryQueued = false;
  let retryOffset = 0;
  let shouldAutoOpenBlocks = false;
  let copyLocked = false;

  if (!qz.isExam && cardId) {
    const prevRec = qz.retryByCardId[cardId] || createKotobaRetryRecord();
    const evalRes = evaluateKotobaAttempt(prevRec, { isCorrect: ok, usedHint, maxRetry: 3 });
    qz.retryByCardId[cardId] = evalRes.record;
    shouldAutoOpenBlocks = Boolean(evalRes.shouldAutoOpenBlocks);

    if (evalRes.shouldAutoOpenBlocks) {
      qz.autoOpenBlocksCardIds.add(cardId);
    } else if (ok && !usedHint) {
      qz.autoOpenBlocksCardIds.delete(cardId);
    }

    if (evalRes.shouldQueueRetry && qz.autoRequeue !== false) {
      qz.qs = insertKotobaRetryOffset(qz.qs, qz.idx, cur, evalRes.offset);
      retryQueued = true;
      retryOffset = evalRes.offset;
    }

    const wrongScopeKey = `bab_${cur.card?.bab || qz.bab}`;
    if (!ok || usedHint) {
      qz.sessionMissedIds.add(cardId);
      addWrongKotobaId(prof, wrongScopeKey, cardId);
    } else if (!qz.sessionMissedIds.has(cardId)) {
      removeWrongKotobaId(prof, wrongScopeKey, cardId);
    }

    if (!ok && cur.kind === "recall" && Boolean(state.prefs?.kotobaRecallCopyLock)) {
      copyLocked = true;
    }
  } else if (qz.isExam && cardId && !ok) {
    const wrongScopeKey = `bab_${cur.card?.bab || qz.bab}`;
    addWrongKotobaId(prof, wrongScopeKey, cardId);
  }

  qz.results[qz.idx] = {
    picked: pickedValue,
    correct: ok,
    usedHint: Boolean(usedHint),
    retryQueued,
    retryOffset,
    shouldAutoOpenBlocks,
    copyLocked,
    copyPassed: false
  };
  saveProfile();
}

function submitMobileKotobaRecall() {
  const qz = state.kquiz;
  if (!qz || qz.finished || qz.results[qz.idx]) return;
  const cur = qz.qs[qz.idx];
  if (!cur || cur.kind !== "recall") return;
  const rawInput = String(qz.recallDraft || "").trim();
  if (!rawInput) {
    qz.recallError = "Ketik jawaban terlebih dahulu sebelum memeriksa.";
    renderTab();
    $("mInputRecallAnswer")?.focus();
    return;
  }
  qz.recallError = "";
  const ok = isRecallAnswerCorrect(cur.card, rawInput, cur.dir);
  const usedHint = !qz.isExam && (qz.hintClicks || 0) > 0;
  recordKotobaQuizAttempt(cur, ok, rawInput, usedHint);
  renderTab();
}

function verifyMobileKotobaCopyLock() {
  const qz = state.kquiz;
  if (!qz || qz.isExam || qz.finished) return;
  const cur = qz.qs[qz.idx];
  const res = qz.results[qz.idx];
  if (!cur || !res || !res.copyLocked) return;
  const ok = isRecallAnswerCorrect(cur.card, qz.copyLockDraft || "", cur.dir);
  if (ok) {
    res.copyLocked = false;
    res.copyPassed = true;
    qz.copyLockError = "";
  } else {
    qz.copyLockError = "Belum cocok — ketik persis sesuai jawaban benar di atas.";
  }
  renderTab();
}

function buildKotobaQuiz(bab) {
  state.kquizError = "";
  const prof = getActiveProfile();
  const kStats = ensureMobKotobaProfile(prof);
  const { pool, sameBabPool } = resolveMobKotobaQuizPool(prof, state.kquizScope, bab);
  if (state.kquizScope === "wrong" && pool.length === 0) {
    state.kquiz = null;
    state.kquizError = `Belum ada kotoba salah tercatat di Bab ${bab}.`;
    return;
  }
  const seenBucket = getMobKotobaSeenBucket(state.kquizScope, state.kquizMode);
  const seenMap = kStats.seenCounts?.[seenBucket] || {};
  const preferRare = state.prefs?.kotobaPreferRare !== false;
  const effectiveCount = state.kquizMode === "recall" && String(state.kquizCount) === "all"
    ? "all"
    : clampKotobaQuizCount(state.kquizCount);
  const qs = buildKotobaQuizQuestions(pool, {
    count: effectiveCount,
    mode: state.kquizMode,
    dir: state.kquizDir,
    includeLegacyEdition: state.prefs.includeLegacyEdition,
    distractorPool: getAllKotobaRaw(),
    sameBabPool,
    seenMap,
    preferRare
  });
  if (qs.length === 0) {
    state.kquiz = null;
    state.kquizError = "Tidak ada soal yang tersedia untuk pilihan ini.";
    return;
  }
  state.kquiz = {
    bab,
    scope: state.kquizScope,
    dir: state.kquizDir,
    mode: state.kquizMode,
    seenBucket,
    autoRequeue: state.kquizScope !== "all" && state.prefs?.kotobaAutoRequeue !== false,
    isExam: state.kquizScope === "all",
    qs,
    idx: 0,
    results: {},
    streak: 0,
    recallDraft: "",
    hintClicks: 0,
    kanaBlocksState: null,
    retryByCardId: {},
    sessionMissedIds: new Set(),
    autoOpenBlocksCardIds: new Set(),
    copyLockDraft: "",
    copyLockError: "",
    finished: false
  };
  prepareCurrentKQuizQuestion();
}

function renderKotobaQuizTab() {
  const prof = getActiveProfile();
  const kStats = ensureMobKotobaProfile(prof);
  const scopeKey = state.kquizScope === "all" ? "all" : `bab_${state.bab}`;
  const best = kStats.chapterScores?.[scopeKey];
  const recallBest = kStats.recallChapterScores?.[scopeKey];
  const wrongSet = new Set(getWrongKotobaIds(prof, `bab_${state.bab}`));
  const wrongCount = getKotoba(state.bab).filter((w) => wrongSet.has(w.id)).length;

  if (!state.kquiz || (state.kquiz.scope !== "all" && state.kquiz.bab !== state.bab)) {
    const isExamScope = state.kquizScope === "all";
    const isRecallMode = state.kquizMode === "recall";
    const quizEmojiOn = Boolean(state.prefs?.kotobaQuizEmojiOnId2Jp);
    const copyLockOn = state.prefs?.kotobaRecallCopyLock !== false;
    const autoImeOn = Boolean(state.prefs?.kotobaRecallAutoIme);
    const preferRareOn = state.prefs?.kotobaPreferRare !== false;
    const autoRequeueOn = state.prefs?.kotobaAutoRequeue !== false;
    const { pool: setupPool } = resolveMobKotobaQuizPool(prof, state.kquizScope, state.bab);
    const seenBucket = getMobKotobaSeenBucket(state.kquizScope, state.kquizMode);
    const seenSum = summarizeSeenCounts(setupPool, kStats.seenCounts?.[seenBucket] || {});
    const countPresets = isRecallMode ? [5, 10, 20, 30, 50, "all"] : [5, 10, 20, 30, 50];
    const currentCountVal = isRecallMode ? state.kquizCount : clampKotobaQuizCount(state.kquizCount);
    const wrongEmpty = state.kquizScope === "wrong" && wrongCount === 0;
    const recallAch = isRecallMode
      ? summarizeKotobaRecallAchievements(kStats, getAllKotobaRaw(), getMobKotobaByBabMap())
      : null;
    return `
      <article class="m-card m-kquiz-setup">
        <div class="m-ed-row">
          <span class="m-ed-pill is-ed2">Streak: ${isRecallMode ? (kStats.recallBestStreak || 0) : (kStats.bestStreak || 0)}</span>
          <span class="m-ed-pill is-ed2">🔄 Ronde ${seenSum.currentRound} · ${seenSum.remainingInRound}/${seenSum.total}</span>
          ${isRecallMode && recallBest ? `<span class="m-ed-pill is-ed2">Isian: ${recallBest.bestPct}%</span>` : best ? `<span class="m-ed-pill is-ed2">Terbaik: ${best.bestPct}%</span>` : ""}
          ${wrongCount > 0 ? `<span class="m-ed-pill is-ed1">Salah: ${wrongCount}</span>` : ""}
          ${seenSum.seenAtLeastOnce > 0 ? `<button type="button" class="m-chip" id="btnMobResetKQuizSeen">🔄 Reset Ronde</button>` : ""}
        </div>
        <div class="m-row-between" style="margin-bottom:8px;">
          <select id="mSelectKQuizScope" class="m-select" aria-label="Pilih cakupan soal kuis">
            <option value="chapter" ${state.kquizScope === "chapter" ? "selected" : ""}>Bab ${state.bab}</option>
            <option value="unmastered" ${state.kquizScope === "unmastered" ? "selected" : ""}>🎯 Belum Hafal Bab ${state.bab}</option>
            <option value="review" ${state.kquizScope === "review" ? "selected" : ""}>🔁 Ditandai Bab ${state.bab}</option>
            <option value="wrong" ${state.kquizScope === "wrong" ? "selected" : ""}>🔄 Ulangi Kotoba Salah (${wrongCount})</option>
            <option value="all" ${state.kquizScope === "all" ? "selected" : ""}>Kuis Akhir Kotoba 26–50 (Ujian)</option>
          </select>
          <select id="mSelectBab" class="m-select" aria-label="Pilih Bab" ${isExamScope ? "disabled" : ""}>${babOptionsHtml(state.bab)}</select>
        </div>
        <div class="m-row-between" style="margin-bottom:8px;">
          <select id="mSelectKQuizMode" class="m-select" aria-label="Pilih mode kuis">
            <option value="mcq" ${state.kquizMode === "mcq" ? "selected" : ""}>Pilihan Ganda</option>
            <option value="recall" ${state.kquizMode === "recall" ? "selected" : ""}>Recall Ketik</option>
            <option value="mixed" ${state.kquizMode === "mixed" ? "selected" : ""}>Campuran</option>
          </select>
          <select id="mSelectKQuizDir" class="m-select" aria-label="Pilih arah soal">
            <option value="jp2id" ${state.kquizDir === "jp2id" ? "selected" : ""}>🇯🇵→🇮🇩 Arti Indonesia</option>
            <option value="id2jp" ${state.kquizDir === "id2jp" ? "selected" : ""}>🇮🇩→🇯🇵 Ketik / Pilih Jepang</option>
            <option value="mix" ${state.kquizDir === "mix" ? "selected" : ""}>🔀 Campur 2 Arah</option>
            ${!isRecallMode ? `<option value="emoji" ${state.kquizDir === "emoji" ? "selected" : ""}>😀 Tebak Emot (MCQ)</option>` : ""}
          </select>
        </div>
        <div class="m-kquiz-count-row">
          <div class="m-chip-row" aria-label="Preset jumlah soal">
            ${countPresets.map((n) => `<button type="button" class="m-chip m-kquiz-preset ${String(currentCountVal) === String(n) ? "is-active" : ""}" data-mkquiz-count="${n}">${n === "all" ? `Semua (${setupPool.length})` : n}</button>`).join("")}
          </div>
          <input type="number" id="mInputKQuizCount" class="m-select m-kquiz-count-input" min="1" max="50" value="${currentCountVal === "all" ? Math.min(50, setupPool.length || 20) : currentCountVal}" aria-label="Jumlah soal 1 sampai 50" title="Jumlah soal 1..50">
        </div>
        ${
          !isExamScope
            ? `
          <div class="m-kquiz-prefs">
            <div class="m-setting-label">Opsi Bantu Latihan</div>
            <div class="m-chip-row">
              <button type="button" class="m-chip m-kquiz-toggle ${preferRareOn ? "is-active" : ""}" id="btnMobTogglePreferRare" aria-pressed="${preferRareOn}">🎯 Jarang Keluar</button>
              <button type="button" class="m-chip m-kquiz-toggle ${autoRequeueOn ? "is-active" : ""}" id="btnMobToggleAutoRequeue" aria-pressed="${autoRequeueOn}">🔁 Auto-Retry</button>
              <button type="button" class="m-chip m-kquiz-toggle ${quizEmojiOn ? "is-active" : ""}" id="btnMobToggleQuizEmoji" aria-pressed="${quizEmojiOn}">🖼️ Emoji (🇮🇩→🇯🇵)</button>
              <button type="button" class="m-chip m-kquiz-toggle ${copyLockOn ? "is-active" : ""}" id="btnMobToggleCopyLock" aria-pressed="${copyLockOn}">🔒 Copy-Lock</button>
              <button type="button" class="m-chip m-kquiz-toggle ${autoImeOn ? "is-active" : ""}" id="btnMobToggleAutoIme" aria-pressed="${autoImeOn}">⌨️ Auto-IME</button>
            </div>
          </div>
        `
            : `<div class="m-kquiz-exam-note">📝 Mode Ujian Murni (Bab 26–50): tanpa emoji prompt, tanpa petunjuk, tanpa blok kana, tanpa Copy-Lock, dan tanpa auto-retry.</div>`
        }
        ${recallAch ? `
          <div class="m-explain" style="margin-top:8px;">
            <strong>✍️ Achievement Isian (${recallAch.unlockedCount}/${recallAch.totalCount})</strong> · ${recallAch.totalMastered} hafal ketik · ${recallAch.passedBabs}/25 bab tuntas
            <div class="m-chip-row" style="margin-top:6px;">
              ${recallAch.achievements.map((a) => `<span class="m-ed-pill ${a.unlocked ? "is-ed2" : ""}">${a.icon} ${escapeHtml(a.progressText)}</span>`).join("")}
            </div>
          </div>
        ` : ""}
        ${state.kquizError ? `<div class="m-kquiz-warn" role="alert">${escapeHtml(state.kquizError)}</div>` : ""}
        ${wrongEmpty ? `<div class="m-kquiz-warn" role="status">Belum ada kotoba salah tercatat di Bab ${state.bab}. Jawab kuis latihan dulu untuk mengisi daftar ulangi salah.</div>` : ""}
        <h2>⚡ Kuis Kotoba (${isExamScope ? "Kuis Akhir 26–50" : `Bab ${state.bab}`})</h2>
        <button type="button" class="m-btn-primary" id="btnStartMobileKQuiz" style="margin-top:12px;width:100%;" ${wrongEmpty ? "disabled" : ""}>Mulai ${currentCountVal === "all" ? setupPool.length : currentCountVal} Soal</button>
      </article>
    `;
  }

  const qz = state.kquiz;
  if (qz.finished) {
    const ok = qz.qs.filter((_, i) => qz.results[i]?.correct).length;
    const pct = qz.qs.length ? Math.round((ok / qz.qs.length) * 100) : 0;
    const retryCount = qz.qs.filter((q) => q?._isRetry).length;
    const wrongAfterSet = new Set(getWrongKotobaIds(prof, `bab_${qz.bab}`));
    const wrongAfterCount = getKotoba(qz.bab).filter((w) => wrongAfterSet.has(w.id)).length;
    const missedSeen = new Set();
    const missedCards = [];
    qz.qs.forEach((q, i) => {
      if (!qz.results[i]?.correct && q?.card && !missedSeen.has(q.card.id)) {
        missedSeen.add(q.card.id);
        missedCards.push(q.card);
      }
    });
    return `
      <article class="m-card">
        <h2>Skor Kotoba: ${pct}% (${ok} / ${qz.qs.length})</h2>
        <p>Streak sesi: ${qz.streak}${retryCount > 0 ? ` · ${retryCount} ulang otomatis` : ""} · Tersimpan ke profil aktif.</p>
        <button type="button" class="m-btn-primary" id="btnStartMobileKQuiz" style="margin-top:12px;width:100%;">Ulangi Lagi</button>
        ${!qz.isExam && wrongAfterCount > 0 ? `<button type="button" class="m-btn-soft" id="btnMobRetryWrongKQuiz" style="margin-top:8px;width:100%;">🔄 Ulangi ${wrongAfterCount} Kotoba Salah</button>` : ""}
        <button type="button" class="m-btn-soft" id="btnResetMobileKQuiz" style="margin-top:8px;width:100%;">Pengaturan</button>
        ${missedCards.length > 0 ? `
          <div style="margin-top:12px;border-top:1px solid var(--color-border);padding-top:10px;">
            <strong style="font-size:12.5px;">📌 Rekap Kata Salah Sesi Ini (${missedCards.length}):</strong>
            <div class="m-item-list" style="margin-top:6px;">
              ${missedCards.map((mc) => `
                <div class="m-item-card" style="padding:8px 10px;">
                  <div class="m-row-between">
                    <div style="min-width:0;">
                      <div class="m-jp" style="font-size:15px;">${renderFuriganaHtml(mc.kanji || mc.kana)}</div>
                      <div class="romaji" style="font-size:11.5px;">${escapeHtml(mc.romaji || "")}</div>
                      <div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(mc.arti || "")}</div>
                    </div>
                    <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(mc.kanji || mc.kana)}">🔊</button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </article>
    `;
  }

  const cur = qz.qs[qz.idx];
  const res = qz.results[qz.idx];
  const jpSpeak = cur.card.kanji || cur.card.kana;
  const showPromptEmoji = shouldShowKotobaPromptEmoji({
    scope: qz.scope,
    mode: cur.kind,
    dir: cur.dir,
    emojiSize: mobEmojiSize(),
    quizEmojiOnId2Jp: Boolean(state.prefs?.kotobaQuizEmojiOnId2Jp)
  });
  const canSpeakNow = (cur.dir !== "id2jp" && cur.dir !== "emoji") || Boolean(res);
  const hintState =
    !qz.isExam && cur.kind === "recall"
      ? buildKotobaHintState(cur.card, qz.hintClicks || 0, cur.dir)
      : null;
  const blocksOpen = Boolean(!qz.isExam && cur.kind === "recall" && cur.dir === "id2jp" && qz.kanaBlocksState?.open);
  const pickedBlockSet = new Set(qz.kanaBlocksState?.pickedIds || []);
  const autoImeOn = Boolean(!qz.isExam && state.prefs?.kotobaRecallAutoIme);
  const dirLabel = cur.dir === "emoji" ? "😀 Tebak Emot" : cur.dir === "id2jp" ? "🇮🇩→🇯🇵" : "🇯🇵→🇮🇩";
  const repeatNotice = buildRepeatNotice({
    seenBefore: cur.seenBefore,
    roundNumber: (cur.seenBefore || 0) + 1,
    isRetry: Boolean(cur._isRetry)
  });

  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <div class="m-chip-row" style="align-items:center;">
          <span class="m-ed-pill is-ed2">${qz.idx + 1}/${qz.qs.length} · ${cur.kind === "recall" ? "Recall" : "MCQ"} · ${dirLabel}</span>
          ${repeatNotice ? `<span class="m-ed-pill is-ed1">${escapeHtml(repeatNotice)}</span>` : ""}
          ${qz.isExam ? `<span class="m-ed-pill is-ed1">Ujian</span>` : ""}
        </div>
        <div class="m-chip-row" style="align-items:center;">
          ${canSpeakNow ? `<button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jpSpeak)}" aria-label="Putar audio">🔊</button>` : ""}
          <button type="button" class="m-top-pill" id="btnResetMobileKQuiz">Tutup</button>
        </div>
      </div>
      ${
        cur.kind === "mcq"
          ? cur.dir === "emoji"
            ? `<p class="m-kquiz-hint-lbl">Pilih kata Jepang sesuai emoji ini:</p>
               <div class="m-kquiz-emoji-prompt" aria-label="Emoji petunjuk">${escapeHtml(cur.emoji || cur.prompt)}</div>
               <div class="m-opt-list">
                 ${cur.options.map((opt, idx) => {
                   let cls = "m-opt-btn";
                   if (res) {
                     if (idx === cur.answer) cls += " is-correct";
                     else if (idx === res.picked) cls += " is-wrong";
                   }
                   return `<button type="button" class="${cls}" data-mkquiz-opt="${idx}" ${res ? "disabled" : ""}>
                     <span class="m-jp">${renderFuriganaHtml(opt.text)}</span>
                     ${opt.sub ? `<span class="m-opt-sub">${escapeHtml(opt.sub)}</span>` : ""}
                   </button>`;
                 }).join("")}
               </div>`
            : cur.dir === "id2jp"
            ? `<div class="m-kquiz-prompt-id">${showPromptEmoji ? mobEmojiHtml(cur.card) : ""}${escapeHtml(cur.prompt)}</div>
               <div class="m-opt-list">
                 ${cur.options.map((opt, idx) => {
                   let cls = "m-opt-btn";
                   if (res) {
                     if (idx === cur.answer) cls += " is-correct";
                     else if (idx === res.picked) cls += " is-wrong";
                   }
                   return `<button type="button" class="${cls}" data-mkquiz-opt="${idx}" ${res ? "disabled" : ""}>
                     <span class="m-jp">${renderFuriganaHtml(opt.text)}</span>
                     ${opt.sub ? `<span class="m-opt-sub">${escapeHtml(opt.sub)}</span>` : ""}
                   </button>`;
                 }).join("")}
               </div>`
            : `<div class="m-jp">${showPromptEmoji ? mobEmojiHtml(cur.card) : ""}${renderFuriganaHtml(cur.prompt)}</div>
               ${cur.romaji ? `<div class="romaji">${escapeHtml(cur.romaji)}</div>` : ""}
               <div class="m-opt-list">
                 ${cur.options.map((opt, idx) => {
                   let cls = "m-opt-btn";
                   if (res) {
                     if (idx === cur.answer) cls += " is-correct";
                     else if (idx === res.picked) cls += " is-wrong";
                   }
                   return `<button type="button" class="${cls}" data-mkquiz-opt="${idx}" ${res ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
                 }).join("")}
               </div>`
          : `<p class="m-kquiz-hint-lbl">${escapeHtml(cur.hint || "")}</p>
             ${
               cur.dir === "jp2id"
                 ? `<div class="m-jp m-kquiz-prompt-jp">${renderFuriganaHtml(cur.prompt)}</div>
                    ${cur.kanaSub ? `<div class="m-kquiz-kanasub">${escapeHtml(cur.kanaSub)}</div>` : ""}`
                 : `<h2 class="m-kquiz-prompt-id">${showPromptEmoji ? mobEmojiHtml(cur.card) : ""}"${escapeHtml(cur.prompt)}"</h2>`
             }
             ${
               !qz.isExam && !res
                 ? `
               <div class="m-kquiz-aid-row">
                 <button type="button" class="m-chip m-kquiz-aid-btn" id="btnMobKQuizHint" ${!hintState || !hintState.hasMore || hintState.maxReveal === 0 ? "disabled" : ""}>${
                   hintState && hintState.maxReveal === 0
                     ? "💡 Kata Pendek"
                     : `💡 Petunjuk (${hintState?.revealedCount || 0}/${hintState?.maxReveal || 0})`
                 }</button>
                 ${
                   cur.dir === "id2jp"
                     ? `<button type="button" class="m-chip m-kquiz-aid-btn ${blocksOpen ? "is-active" : ""}" id="btnMobToggleKanaBlocks" aria-pressed="${blocksOpen}">🧩 Susun Blok Kana</button>
                        <button type="button" class="m-chip m-kquiz-aid-btn ${autoImeOn ? "is-active" : ""}" id="btnMobToggleAutoImeInline" aria-pressed="${autoImeOn}">⌨️ IME: ${autoImeOn ? "ON" : "OFF"}</button>`
                     : ""
                 }
               </div>
               ${
                 hintState && hintState.revealedCount > 0
                   ? `<div class="m-kquiz-hint-box">💡 Petunjuk (${hintState.revealedCount}/${hintState.maxReveal}): <strong class="m-kquiz-hint-masked">${escapeHtml(hintState.masked)}</strong></div>`
                   : ""
               }
               ${
                 blocksOpen && qz.kanaBlocksState
                   ? `
                 <div class="m-kblocks-panel">
                   <div class="m-kblocks-head">
                     <span>${qz.kanaBlocksState.autoOpened ? "🧩 Terbuka otomatis (2× salah beruntun) — susun kana:" : "🧩 Ketuk blok kana secara berurutan:"}</span>
                   </div>
                   <div class="m-kblocks-grid">
                     ${(qz.kanaBlocksState.blocks || []).map((b) => `
                       <button type="button" class="m-kblock-btn ${pickedBlockSet.has(b.id) ? "is-picked" : ""}" data-mkblock-id="${escapeHtml(b.id)}">${escapeHtml(b.text)}</button>
                     `).join("")}
                   </div>
                   <div class="m-kblocks-actions">
                     <button type="button" class="m-chip m-kquiz-aid-btn" id="btnMobKanaBlockBack" ${(qz.kanaBlocksState.pickedIds || []).length === 0 ? "disabled" : ""}>⌫ Hapus 1</button>
                     <button type="button" class="m-chip m-kquiz-aid-btn" id="btnMobKanaBlockClear" ${(qz.kanaBlocksState.pickedIds || []).length === 0 ? "disabled" : ""}>🗑️ Reset Blok</button>
                   </div>
                 </div>
               `
                   : ""
               }
             `
                 : ""
             }
             <input type="text" id="mInputRecallAnswer" class="m-select m-kquiz-input" style="width:100%;margin-top:8px;" placeholder="${escapeHtml(cur.placeholder || (cur.dir === "jp2id" ? "Ketik arti Bahasa Indonesia..." : "Ketik hiragana/kanji/romaji..."))}" value="${escapeHtml(qz.recallDraft || "")}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" ${res ? "disabled" : ""}>
             ${qz.recallError && !res ? `<div class="m-kquiz-warn" role="alert" style="margin-top:6px;">${escapeHtml(qz.recallError)}</div>` : ""}
             <button type="button" class="m-btn-primary m-kquiz-submit" id="btnCheckMobileRecall" style="margin-top:8px;width:100%;" ${res ? "disabled" : ""}>Cek Jawaban</button>`
      }
      ${
        res
          ? `<div class="m-explain ${res.correct ? "is-correct-state" : "is-wrong-state"}">
               <strong>${res.correct ? "✅ Benar!" : "❌ Belum tepat."}</strong> ${mobEmojiHtml(cur.card)}${renderFuriganaHtml(jpSpeak)} (${escapeHtml(cur.card.romaji || "")}) = ${escapeHtml(cur.card.arti)}
               ${res.retryQueued ? `<div class="m-kquiz-retry-note">🔁 Dijadwalkan ulang +${res.retryOffset} soal lagi${res.usedHint ? " (pakai petunjuk)" : ""}.</div>` : ""}
               ${res.shouldAutoOpenBlocks && cur.dir === "id2jp" ? `<div class="m-kquiz-retry-note">🧩 Susun Blok Kana akan otomatis terbuka saat kata ini muncul lagi!</div>` : ""}
             </div>
             ${
               !qz.isExam && cur.kind === "recall" && !res.correct && res.copyLocked
                 ? `
               <div class="m-copylock-box">
                 <div class="m-copylock-title">🔒 <strong>Copy-Lock Aktif:</strong> Ketik ulang jawaban yang benar 1× untuk membuka tombol Lanjut.</div>
                 ${
                   cur.dir === "id2jp"
                     ? `<div class="m-copylock-target m-jp">${renderFuriganaHtml(jpSpeak)} <span class="m-kquiz-kanasub">(${escapeHtml(cur.card.kana || "")}${cur.card.romaji ? ` · ${escapeHtml(cur.card.romaji)}` : ""})</span></div>`
                     : `<div class="m-copylock-target">${escapeHtml(cur.card.arti || "")}</div>`
                 }
                 <input type="text" id="mInputCopyLock" class="m-select m-kquiz-input" style="width:100%;margin-top:6px;" placeholder="${cur.dir === "jp2id" ? "Ketik ulang arti yang benar..." : "Ketik ulang kana/kanji/romaji..."}" value="${escapeHtml(qz.copyLockDraft || "")}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
                 ${qz.copyLockError ? `<div class="m-copylock-err" role="alert">${escapeHtml(qz.copyLockError)}</div>` : ""}
                 <button type="button" class="m-btn-primary m-kquiz-submit" id="btnMobVerifyCopyLock" style="margin-top:8px;width:100%;">🔓 Cek &amp; Buka Tombol Lanjut</button>
               </div>
             `
                 : ""
             }
             <button type="button" class="m-btn-primary m-kquiz-submit" id="btnNextMobileKQuiz" style="margin-top:10px;width:100%;" ${res.copyLocked ? "disabled" : ""}>${
               res.copyLocked
                 ? "🔒 Selesaikan Copy-Lock Dulu"
                 : qz.idx + 1 < qz.qs.length
                 ? "Soal Berikutnya →"
                 : "Simpan & Lihat Hasil"
             }</button>`
          : ""
      }
    </article>
  `;
}

function buildModuleQuiz(bab, mode = "normal") {
  const pool = getBank(bab);
  const profile = getActiveProfile();
  const babKey = String(bab);
  const wrongIds = new Set(profile.wrongBank?.[babKey] || []);
  const seenCountsOrIds = profile.seenBankCounts?.[babKey] || profile.seenBankIds?.[babKey] || {};
  const seenSet = new Set(profile.seenBankIds?.[babKey] || []);
  const cap = clampChapterQuizCount(state.mquizLimit);
  let qs;
  if (mode === "wrong" && wrongIds.size > 0) {
    const wrongPool = pool.filter((q) => wrongIds.has(q.id));
    qs = sampleChapterQuizQuestions(wrongPool, [], Math.min(CHAPTER_QUIZ_MAX, wrongPool.length), { shuffle: true });
  } else if (mode === "unseen") {
    const unseenPool = pool.filter((q) => !q?.id || !seenSet.has(q.id));
    qs = sampleChapterQuizQuestions(unseenPool.length ? unseenPool : pool, seenCountsOrIds, cap, { shuffle: true });
  } else {
    qs = sampleChapterQuizQuestions(pool, seenCountsOrIds, cap, { shuffle: true });
  }
  state.mquiz = { bab, mode, qs, idx: 0, answers: {}, finished: false };
}

function finishMobileModuleQuiz() {
  const qz = state.mquiz;
  if (!qz) return;
  qz.finished = true;
  let ok = 0;
  const profile = getActiveProfile();
  const babKey = String(qz.bab);
  const newWrong = new Set(profile.wrongBank?.[babKey] || []);
  const prevSeen = new Set(profile.seenBankIds?.[babKey] || []);
  profile.seenBankCounts = profile.seenBankCounts || {};
  profile.seenBankCounts[babKey] = profile.seenBankCounts[babKey] || {};
  qz.qs.forEach((q, i) => {
    if (q?.id) {
      prevSeen.add(q.id);
      incrementSeenCount(profile.seenBankCounts[babKey], q.id);
    }
    if (qz.answers[i] === q.answer) {
      ok += 1;
      if (q?.id) newWrong.delete(q.id);
    } else if (q?.id) {
      newWrong.add(q.id);
    }
  });
  profile.chapters = profile.chapters || {};
  profile.chapters[babKey] = upsertBestScore(profile.chapters[babKey], ok, qz.qs.length);
  profile.wrongBank = profile.wrongBank || {};
  profile.wrongBank[babKey] = [...newWrong];
  profile.seenBankIds = profile.seenBankIds || {};
  profile.seenBankIds[babKey] = [...prevSeen];
  recordProfileHistory(profile, {
    kind: "modul",
    scope: babKey,
    label: `Kuis Modul Mobile Bab ${qz.bab} (${qz.mode || "normal"})`,
    correct: ok,
    total: qz.qs.length
  });
  showQuotaBanner(persistProfileStore(window.localStorage, state.store));
  renderTab();
}

function renderModuleQuizTab() {
  const pool = getBank(state.bab);
  const profile = getActiveProfile();
  const babKey = String(state.bab);
  const saved = profile.chapters?.[babKey];
  const wrongList = profile.wrongBank?.[babKey] || [];
  const seenSum = summarizeSeenCounts(pool, profile.seenBankCounts?.[babKey] || {});
  const seenSet = new Set(profile.seenBankIds?.[babKey] || []);
  const seenCount = seenSum.seenAtLeastOnce || pool.filter((q) => q?.id && seenSet.has(q.id)).length;
  const unseenCount = Math.max(0, pool.length - seenCount);
  const isRapid = state.mquizModeTag === "rapid";
  const countChoices = isRapid ? [20, 25] : [10, 15];
  if (!countChoices.includes(state.mquizLimit)) state.mquizLimit = countChoices[0];
  const hardPhone = detectDeviceProfile().isHardPhone;

  if (!state.mquiz || state.mquiz.bab !== state.bab) {
    return `
      <article class="m-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="m-ed-row">
          <span class="m-ed-pill is-ed2">Bab ${state.bab} · ${pool.length} soal</span>
          <span class="m-ed-pill is-ed2">🔄 Ronde ${seenSum.currentRound} · Sisa ${seenSum.remainingInRound}/${seenSum.total}</span>
          <span class="m-ed-pill is-ed2">${saved ? `Rekor: ${saved.bestPct}%` : "Belum dicoba"}</span>
          ${wrongList.length > 0 ? `<span class="m-ed-pill is-ed1">Salah: ${wrongList.length}</span>` : ""}
        </div>
        <select id="mSelectBab" class="m-select">${babOptionsHtml(state.bab)}</select>
        ${
          !hardPhone
            ? `<button type="button" class="m-btn-soft" id="btnModulGoPc" style="width:100%;">💻 Buka Materi Pembahasan Bab ${state.bab} di Versi PC</button>`
            : ""
        }
        <div class="m-seg" role="tablist" aria-label="Mode Kuis Modul">
          <button type="button" class="m-seg-btn ${!isRapid ? "is-active" : ""}" data-mmqmode="flash">⚡ Flash (10–15)</button>
          <button type="button" class="m-seg-btn ${isRapid ? "is-active" : ""}" data-mmqmode="rapid">🚀 Rapid (20–${CHAPTER_QUIZ_MAX})</button>
        </div>
        <div class="m-chip-row" style="align-items:center;">
          <span style="font-size:12px;font-weight:700;">Jumlah Soal:</span>
          ${countChoices.map((cnt) => `<button type="button" class="m-chip ${state.mquizLimit === cnt ? "is-active" : ""}" data-mmqcount="${cnt}">${cnt} Soal</button>`).join("")}
        </div>
        <p style="font-size:12.5px;">Round-Robin: soal yang paling jarang keluar diprioritaskan lebih dulu sebelum masuk ronde berikutnya (maks ${CHAPTER_QUIZ_MAX} soal/sesi).</p>
        <button type="button" class="m-btn-primary" id="btnStartMobileMQuiz" style="width:100%;">Mulai ${Math.min(state.mquizLimit, pool.length)} Soal (Bab ${state.bab})</button>
        ${unseenCount > 0 && unseenCount < pool.length ? `<button type="button" class="m-btn-soft" id="btnMobStartQuizUnseen" style="width:100%;">🎯 Kuras ${unseenCount} Soal Baru</button>` : ""}
        ${wrongList.length > 0 ? `<button type="button" class="m-btn-soft" id="btnMobStartQuizWrong" style="width:100%;">🔁 Ulangi Soal Salah (${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)})</button>` : ""}
        ${seenCount > 0 ? `<button type="button" class="m-btn-soft" id="btnMobResetSeenBank" style="width:100%;">🔄 Reset Ronde Soal Terlihat</button>` : ""}
      </article>
    `;
  }

  const qz = state.mquiz;
  if (qz.finished) {
    let ok = 0;
    qz.qs.forEach((q, i) => {
      if (qz.answers[i] === q.answer) ok += 1;
    });
    const pct = qz.qs.length ? Math.round((ok / qz.qs.length) * 100) : 0;
    return `
      <article class="m-card">
        <h2>Skor Modul Bab ${qz.bab}: ${pct}% (${ok}/${qz.qs.length})</h2>
        <p>${pct >= 80 ? "Tuntas! Tersimpan ke progres N4." : "Ayo ulangi sampai mencapai ≥80%."}</p>
        ${wrongList.length > 0 ? `<button type="button" class="m-btn-soft" id="btnMobStartQuizWrong" style="margin-top:10px;width:100%;">🔁 Ulangi ${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)} Soal Salah</button>` : ""}
        <button type="button" class="m-btn-primary" id="btnResetMobileMQuiz" style="margin-top:8px;width:100%;">Selesai / Kuis Baru</button>
      </article>
    `;
  }

  const q = qz.qs[qz.idx];
  const chosen = qz.answers[qz.idx];
  const done = chosen !== undefined;
  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <span class="m-ed-pill is-ed2">${qz.idx + 1}/${qz.qs.length} · ${renderFuriganaHtml(q.badge || `Bab ${qz.bab}`)}</span>
        <button type="button" class="m-top-pill" id="btnResetMobileMQuiz">Tutup</button>
      </div>
      <div class="m-jp">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
      <div class="m-opt-list">
        ${(q.options || []).map((opt, idx) => {
          let cls = "m-opt-btn";
          if (done) {
            if (idx === q.answer) cls += " is-correct";
            else if (idx === chosen) cls += " is-wrong";
          }
          return `<button type="button" class="${cls}" data-mmquiz-opt="${idx}" ${done ? "disabled" : ""}>${renderFuriganaHtml(opt.jp || "")}</button>`;
        }).join("")}
      </div>
      ${done ? renderMobileExplainBox(q, chosen) : ""}
      ${
        done
          ? `<button type="button" class="m-btn-primary" id="btnNextMobileMQuiz" style="margin-top:12px;width:100%;">${
              qz.idx + 1 < qz.qs.length ? "Soal Berikutnya →" : "Simpan Skor"
            }</button>`
          : ""
      }
    </article>
  `;
}

function getMobileKaiwa(bab) {
  const formal = window.MNN_N4_KAIWA?.[String(bab)] || null;
  if (state.kaiwaStyle === "situasi") {
    const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
    return list[Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, list.length - 1)))] || formal;
  }
  if (state.kaiwaStyle === "casual") {
    if (Number.isInteger(state.kaiwaCasualExtraIdx)) {
      const extraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
      if (extraList[state.kaiwaCasualExtraIdx]) return extraList[state.kaiwaCasualExtraIdx];
    }
    return window.MNN_N4_KAIWA_CASUAL?.[String(bab)] || formal;
  }
  return formal;
}

function renderMobChoukaiAudioGateHtml(bab, chData, support) {
  const s = support || assessAudioSupport(window);
  const hardWarn = Boolean(state.choukaiAudioWarned) || !s.canPlay;
  const statusCls = s.tone === "danger" ? "is-danger" : s.tone === "warn" ? "is-warn" : "is-ok";
  const statusText = state.choukaiTestStatusText || "Memutar contoh: 「こんにちは。テストです。」";

  return `
    <article class="m-card m-choukai-gate">
      <div class="m-row-between">
        <select id="mSelectBab" class="m-select" aria-label="Pilih Bab Choukai">${babOptionsHtml(bab)}</select>
        <span class="m-ed-pill is-ed2">${(chData?.questions || []).length} Soal</span>
      </div>
      <div class="m-choukai-gate-head">
        <span class="m-choukai-gate-icon" aria-hidden="true">🎧</span>
        <div>
          <h2>Pastikan Suara Jepang Terdengar Dulu</h2>
          <p>${renderFuriganaHtml(chData?.title || `聴解 Bab ${bab}`)}</p>
        </div>
      </div>
      <div class="m-choukai-gate-status ${statusCls}" role="status">
        <strong>${escapeHtml(s.title)}</strong>
        <div>${escapeHtml(s.message)}</div>
      </div>
      ${
        hardWarn
          ? `
        <div class="m-choukai-gate-warn" role="alert">
          <strong>⚠️ Audio Tidak Terdeteksi — Choukai Tidak Disarankan</strong>
          <p>Choukai dirancang untuk melatih pendengaran tanpa bantuan teks sebelum menjawab.</p>
          <ul>
            <li>Periksa volume media perangkat dan pastikan tidak sedang mode senyap.</li>
            <li>Aktifkan paket suara TTS Bahasa Jepang (<code>ja-JP</code>) di setelan perangkat.</li>
            <li>Gunakan Chrome, Edge, atau Safari terbaru untuk dukungan suara Jepang yang stabil.</li>
          </ul>
        </div>
      `
          : ""
      }
      <button type="button" class="m-btn-primary" id="btnMobChoukaiTestAudio" style="width:100%;">🔊 Tes Bunyi Audio Sekarang</button>
      <p id="mChoukaiTestStatus" style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(statusText)}</p>
      ${
        state.choukaiAudioTested
          ? `
        <div class="m-choukai-gate-actions">
          <button type="button" class="m-btn-primary m-btn-ok" id="btnMobChoukaiAudioOk">✓ Suara Terdengar Jelas → Masuk Choukai</button>
          <button type="button" class="m-btn-soft m-btn-danger" id="btnMobChoukaiAudioFail">✕ Tidak Bunyi / Patah-Patah</button>
        </div>
      `
          : ""
      }
      <div class="m-choukai-gate-fallback">
        <button type="button" class="m-btn-soft" id="btnMobChoukaiGoKaiwa">💬 Buka Kaiwa Teks</button>
        <button type="button" class="m-btn-soft" id="btnMobChoukaiForceTranscript">📜 Tetap Lanjut Mode Transkrip</button>
        ${hardWarn ? `<button type="button" class="m-btn-soft" id="btnMobChoukaiRetryAudio">🔄 Tes Ulang Deteksi Audio</button>` : ""}
      </div>
    </article>
  `;
}

function renderMobChoukaiTab() {
  const support = assessAudioSupport(window);
  const bab = state.bab;
  const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(bab)];
  const sessions = chData ? getSkillSessions(chData) : [];
  if (!chData || sessions.length === 0 || sessions.every((s) => !s.questions || s.questions.length === 0)) {
    return `<article class="m-card"><select id="mSelectBab" class="m-select">${babOptionsHtml(bab)}</select><p style="margin-top:10px;">Soal Choukai Bab ${bab} belum tersedia.</p></article>`;
  }

  const activeSes = sessions.find((s) => s.session === (state.choukaiSessionNo || 1)) || sessions[0];
  state.choukaiSessionNo = activeSes.session;
  const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
  const saved = getActiveProfile().choukai?.[String(bab)];
  const sum = summarizeSkillBabProgress(saved, sessions);
  const sesProg = sum.bySession[String(activeSes.session)];
  const qs = activeSes.questions || [];

  if (!state.choukaiSession || state.choukaiSession.bab !== bab || state.choukaiSession.sessionNo !== activeSes.session) {
    state.choukaiSession = {
      bab,
      sessionNo: activeSes.session,
      questions: qs,
      idx: 0,
      answers: {},
      peekTranscript: Boolean(state.choukaiForceTranscript),
      finished: false
    };
  }
  const ses = state.choukaiSession;
  if (!ses.finished && !state.choukaiAudioVerified) {
    return renderMobChoukaiAudioGateHtml(bab, chData, support);
  }
  const isPlaying = Boolean(state.kaiwaActiveId && state.kaiwaActiveId.startsWith("m-choukai-"));
  const sessionChipsHtml = sessions.length > 1
    ? `<div class="m-chip-row" style="margin-bottom:8px;">
        ${sessions.map((s) => {
          const sp = sum.bySession[String(s.session)];
          const isAct = s.session === activeSes.session;
          const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length}s`;
          return `<button type="button" class="m-chip ${isAct ? "is-active" : ""}" data-mckses="${s.session}">S${s.session} (${escapeHtml(badge)})</button>`;
        }).join("")}
      </div>`
    : "";

  if (ses.finished) {
    const ok = ses.questions.filter((q, i) => ses.answers[i] === q.answer).length;
    const pct = ses.questions.length ? Math.round((ok / ses.questions.length) * 100) : 0;
    const recapHtml = ses.questions.map((rq, qi) => {
      const userIdx = ses.answers[qi];
      const isRight = userIdx === rq.answer;
      const correctText = rq.options?.[rq.answer] || "";
      const correctId = Array.isArray(rq.optionsId) && rq.optionsId[rq.answer] ? rq.optionsId[rq.answer] : "";
      const userText = userIdx !== undefined && rq.options?.[userIdx] ? rq.options[userIdx] : "—";
      return `
        <div class="m-item-card" style="padding:8px 10px;border-left:3px solid ${isRight ? "var(--zone-green-border)" : "var(--zone-red-border)"};">
          <div class="m-row-between" style="align-items:flex-start;gap:6px;">
            <div style="flex:1;min-width:0;">
              <div style="font-size:11.5px;font-weight:700;">${isRight ? "✅" : "❌"} Soal ${qi + 1}</div>
              <div class="m-jp" style="font-size:14.5px;">${renderFuriganaHtml(rq.prompt || "")}</div>
              ${rq.promptId ? `<div style="font-size:11.5px;color:var(--color-ink-muted);">🇮🇩 ${renderFuriganaHtml(rq.promptId)}</div>` : ""}
              <div style="font-size:12px;margin-top:3px;">Benar: <strong>${renderFuriganaHtml(correctText)}</strong>${correctId ? ` (${escapeHtml(correctId)})` : ""}${!isRight ? ` · Kamu: ${renderFuriganaHtml(userText)}` : ""}</div>
              ${rq.explain ? `<div style="font-size:11.5px;color:var(--color-ink-muted);margin-top:2px;">💡 ${renderFuriganaHtml(rq.explain)}</div>` : ""}
            </div>
            <button type="button" class="m-top-pill" data-mchoukai-replay-q="${qi}" ${!support.canPlay ? "disabled" : ""}>🔊</button>
          </div>
        </div>
      `;
    }).join("");
    return `
      <article class="m-card">
        <div class="m-row-between">
          <select id="mSelectBab" class="m-select">${babOptionsHtml(bab)}</select>
          <span class="m-ed-pill is-ed2">${sum.doneSessions}/${sum.sessionCount} sesi (${sum.totalPct}%)</span>
        </div>
        ${sessionChipsHtml}
      </article>
      ${renderMobAudioSupportBannerHtml(support, { showChoukaiHint: false })}
      <article class="m-card">
        <h2>🎧 Skor Choukai Bab ${bab} (Sesi ${activeSes.session}): ${pct}% (${ok}/${ses.questions.length})</h2>
        <p style="font-size:12.5px;">Tersimpan ke Riwayat &amp; Achievement profil aktif.${sesProg && sesProg.done ? ` Terbaik S${activeSes.session}: ${sesProg.bestPct}%.` : ""}</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
          ${nextSes ? `<button type="button" class="m-btn-primary" id="btnMobChoukaiNextSes" style="width:100%;">Lanjut ke Sesi ${nextSes.session} →</button>` : bab < ACTIVE_MAX_BAB ? `<button type="button" class="m-btn-primary" id="btnMobChoukaiNextBab" style="width:100%;">Lanjut Choukai Bab ${bab + 1} →</button>` : ""}
          <button type="button" class="${nextSes || bab < ACTIVE_MAX_BAB ? "m-btn-soft" : "m-btn-primary"}" id="btnMobRestartChoukai" style="width:100%;">🔁 Ulangi Sesi ${activeSes.session}</button>
        </div>
        <div style="margin-top:12px;">
          <strong style="font-size:12.5px;">📋 Rekap &amp; Pembahasan Sesi ${activeSes.session}:</strong>
          <div class="m-item-list" style="margin-top:6px;">${recapHtml}</div>
        </div>
      </article>
    `;
  }

  const q = ses.questions[ses.idx];
  const picked = ses.answers[ses.idx];
  const answered = picked !== undefined;
  const revealQuestion = Boolean(answered || state.choukaiForceTranscript);
  const showTranscript = Boolean(answered || ses.peekTranscript || state.choukaiForceTranscript);
  const letters = ["A", "B", "C", "D"];

  const transcriptHtml = showTranscript
    ? `
      <div class="m-item-list" style="margin-top:8px;">
        ${(q.audioLines || []).map((l, li) => {
          const lineRomaji = l.romaji || jpFuriganaToRomaji(l.jp || "");
          return `
          <div class="m-item-card">
            <div class="m-row-between">
              <strong style="font-size:12px;color:var(--color-accent);">${renderFuriganaHtml(l.speaker || "")}</strong>
              <button type="button" class="m-top-pill" data-mchoukai-speak="${li}" ${!support.canPlay ? "disabled" : ""}>🔊</button>
            </div>
            <div class="m-jp" style="font-size:15px;">${renderFuriganaHtml(l.jp || "")}</div>
            ${lineRomaji ? `<div class="romaji" style="font-size:12px;">${escapeHtml(lineRomaji)}</div>` : ""}
            <div style="font-size:12px;color:var(--color-ink-muted);">🇮🇩 ${escapeHtml(l.id || "")}</div>
          </div>
        `;
        }).join("")}
      </div>
    `
    : `<p style="font-size:11.5px;color:var(--color-ink-muted);margin-top:6px;">🙈 Transkrip disembunyikan selama menjawab. Dengarkan dialog &amp; pertanyaan di bawah.</p>`;

  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:6px;">
        <select id="mSelectBab" class="m-select">${babOptionsHtml(bab)}</select>
        <span class="m-ed-pill is-ed2">S${activeSes.session} · ${ses.idx + 1}/${ses.questions.length} · ${escapeHtml(q.mondaiType)}</span>
      </div>
      ${sessionChipsHtml}
      <h2>${renderFuriganaHtml(activeSes.title || chData.title || `聴解 Bab ${bab}`)}</h2>
      ${
        !revealQuestion
          ? `<p style="font-size:12.5px;margin-top:6px;color:var(--color-ink-muted);">🎧 Mode Uji Dengar Murni — Situasi &amp; pertanyaan dibacakan lewat audio, teks terbuka setelah kamu menjawab.</p>`
          : ""
      }
      <div class="m-chip-row" style="margin-top:8px;">
        <select id="mSelectChoukaiRate" class="m-select" aria-label="Kecepatan audio Choukai" style="max-width:86px;">
          ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${(Number(state.prefs?.speechRate) || 1.0) === r ? "selected" : ""}>${r}×</option>`).join("")}
        </select>
        ${
          isPlaying
            ? `<button type="button" class="m-btn-soft" id="btnMobStopKaiwa">⏹ Hentikan Audio</button>`
            : `<button type="button" class="m-btn-primary" id="btnMobPlayChoukai" ${!support.canPlay ? "disabled" : ""}>▶ Putar Audio (${(q.audioLines || []).length}${q.prompt ? "+1" : ""})</button>`
        }
        ${!answered ? `<button type="button" class="m-btn-soft" id="btnMobChoukaiTranscript">${ses.peekTranscript ? "🙈 Tutup Transkrip" : "👀 Mode Transkrip"}</button>` : ""}
        <button type="button" class="m-btn-soft" id="btnMobChoukaiOpenGate">${state.choukaiForceTranscript ? "🎧 Mode Dengar" : "🎧 Tes Audio"}</button>
      </div>
      ${state.kaiwaStatus ? `<p style="font-size:11.5px;margin-top:6px;color:var(--zone-amber-fg);">${escapeHtml(state.kaiwaStatus)}</p>` : ""}
      ${transcriptHtml}
    </article>

    <article class="m-card">
      ${
        !revealQuestion
          ? `
        <div class="m-choukai-listen-card">
          <p>Pertanyaan dibacakan melalui audio — dengarkan dialog &amp; pertanyaan sebelum memilih A/B/C/D.</p>
          <button type="button" class="m-btn-soft" id="btnMobPlayChoukaiPrompt" ${!support.canPlay ? "disabled" : ""}>🔊 Putar Ulang Pertanyaan</button>
        </div>
      `
          : `
        ${q.situation ? `<div class="m-choukai-situation-box"><strong>Situasi:</strong> ${renderFuriganaHtml(q.situation)}</div>` : ""}
        <div class="m-row-between" style="align-items:flex-start;gap:8px;">
          <div style="flex:1;min-width:0;">
            <div class="m-jp" style="font-size:16.5px;">${renderFuriganaHtml(q.prompt || "")}</div>
            <div class="romaji" style="font-size:12.5px;margin-top:2px;">${escapeHtml(q.promptRomaji || jpFuriganaToRomaji(q.prompt || ""))}</div>
          </div>
          <button type="button" class="m-top-pill" id="btnMobPlayChoukaiPrompt" title="Putar ulang pertanyaan" ${!support.canPlay ? "disabled" : ""}>🔊</button>
        </div>
        ${answered && q.promptId ? `<div style="font-size:12.5px;color:var(--color-accent);margin-top:4px;">🇮🇩 ${renderFuriganaHtml(q.promptId)}</div>` : ""}
      `
      }
      <div class="m-opt-list">
        ${(q.options || []).map((opt, idx) => {
          let cls = "m-opt-btn";
          if (answered) {
            if (idx === q.answer) cls += " is-correct";
            else if (idx === picked) cls += " is-wrong";
          }
          const optId = answered && Array.isArray(q.optionsId) && q.optionsId[idx] ? q.optionsId[idx] : "";
          const optRomaji = (Array.isArray(q.optionsRomaji) && q.optionsRomaji[idx]) || jpFuriganaToRomaji(opt);
          return `
            <button type="button" class="${cls}" data-mch-opt="${idx}" ${answered ? "disabled" : ""}>
              <div><strong>${letters[idx] || idx + 1}.</strong> ${renderFuriganaHtml(opt)}</div>
              ${optRomaji ? `<div class="romaji" style="font-size:12.5px;margin-top:2px;">${escapeHtml(optRomaji)}</div>` : ""}
              ${optId ? `<div style="font-size:12px;color:var(--color-ink-muted);margin-top:2px;">🇮🇩 ${renderFuriganaHtml(optId)}</div>` : ""}
            </button>
          `;
        }).join("")}
      </div>
      ${answered ? renderMobileExplainBox(q, picked, { showRomaji: state.prefs?.readingAid === "romaji" }) : ""}
      ${answered ? `<button type="button" class="m-btn-primary" id="btnMobNextChoukai" style="margin-top:10px;width:100%;">${ses.idx + 1 < ses.questions.length ? "Soal Berikutnya →" : "Simpan Skor Choukai"}</button>` : ""}
    </article>
  `;
}

function renderKaiwaTab() {
  const audioSupport = assessAudioSupport(window);
  const kaiwa = getMobileKaiwa(state.bab);
  if (!kaiwa) return `<article class="m-card"><p>Kaiwa Bab ${state.bab} belum ada.</p></article>`;

  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
  const routerStatus = describeVoiceRouterStatus(voices, {
    baseRate: Number(state.prefs?.speechRate) || 1.0,
    swapGender: Boolean(state.prefs?.voiceSwapGender),
    manualMaleURI: state.prefs?.voiceMaleURI || "",
    manualFemaleURI: state.prefs?.voiceFemaleURI || ""
  });
  const withIntro = state.prefs?.kaiwaWithIntro !== false;
  const isCasual = state.kaiwaStyle === "casual";
  const isSituasi = state.kaiwaStyle === "situasi";
  const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
  const casualExtraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
  const casualExtraObj = isCasual && Number.isInteger(state.kaiwaCasualExtraIdx)
    ? casualExtraList[state.kaiwaCasualExtraIdx] || null
    : null;
  const sitObj = situasiList[Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, situasiList.length - 1)))];
  const bookQuiz = isCasual
    ? (casualExtraObj ? (casualExtraObj.quiz || []) : (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(state.bab)] || []))
    : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(state.bab)] || []);
  const quizPool = isSituasi ? (sitObj?.quiz || []) : bookQuiz;
  const kqSes = state.kaiwaQuiz;
  const kqValid =
    kqSes &&
    kqSes.style === state.kaiwaStyle &&
    (isSituasi
      ? kqSes.situasiIdx === state.kaiwaSituasiIdx
      : isCasual
      ? kqSes.bab === state.bab && (kqSes.casualExtraId || "") === (casualExtraObj?.id || "")
      : kqSes.bab === state.bab);

  const activeNar = state.kaiwaActiveId === "outro" && kaiwa.outro ? kaiwa.outro : kaiwa.intro;

  const narHtml = activeNar
    ? `<div class="m-nar-card ${!withIntro ? "is-muted-intro" : ""}" style="${state.kaiwaActiveId === "intro" || state.kaiwaActiveId === "outro" ? "border-color:var(--color-accent);" : ""}">
        <div class="m-row-between">
          <span style="font-size:11.5px;font-weight:700;">🎙️ ${withIntro ? "Narator CD Aktif" : "Intro CD Dilewati"}</span>
          <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(extractKaiwaTtsText(activeNar))}" ${!audioSupport.canPlay ? "disabled" : ""}>🔊</button>
        </div>
        <div class="m-jp" style="font-size:15.5px;">${renderFuriganaHtml(activeNar.jp || "")}</div>
        ${!state.kaiwaHideId ? `<div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(activeNar.id || "")}</div>` : ""}
      </div>`
    : "";

  const lines = (kaiwa.lines || []).map((line, i) => `
    <article class="m-item-card" style="${state.kaiwaActiveId === `line-${i}` ? "border-color:var(--color-accent);" : ""}">
      <div class="m-row-between">
        <span style="font-size:12px;font-weight:700;color:var(--color-accent);">${renderFuriganaHtml(line.speaker)}</span>
        <button type="button" class="m-top-pill" data-mspeak-kidx="${i}" ${!audioSupport.canPlay ? "disabled" : ""}>🔊</button>
      </div>
      <div class="m-jp" style="font-size:17px;">${renderFuriganaHtml(line.jp)}</div>
      <div class="romaji">${escapeHtml(line.romaji || "")}</div>
      ${!state.kaiwaHideId ? `<div style="font-size:13px;color:var(--color-ink-muted);">${escapeHtml(line.id || "")}</div>` : ""}
    </article>
  `).join("");

  let kqHtml = "";
  if (quizPool.length > 0) {
    if (!kqValid) {
      kqHtml = `
        <article class="m-card">
          <div class="m-row-between">
            <strong>⚡ Kuis Pemahaman Kaiwa (${quizPool.length})</strong>
            <button type="button" class="m-btn-primary" id="btnMobStartKaiwaQuiz">Mulai Kuis</button>
          </div>
        </article>
      `;
    } else if (kqSes.finished) {
      const ok = kqSes.qs.filter((q, i) => kqSes.answers[i] === q.answer).length;
      const pct = kqSes.qs.length ? Math.round((ok / kqSes.qs.length) * 100) : 0;
      const nextSit = isSituasi && (state.kaiwaSituasiIdx || 0) + 1 < situasiList.length ? situasiList[(state.kaiwaSituasiIdx || 0) + 1] : null;
      const recapHtml = kqSes.qs.map((rq, qi) => {
        const pickedIdx = kqSes.answers[qi];
        const isRight = pickedIdx === rq.answer;
        const ansOpt = rq.options?.[rq.answer];
        const ansText = ansOpt ? (ansOpt.jp || ansOpt) : "";
        return `
          <div style="font-size:12px;padding:6px 8px;border-radius:8px;background:var(--color-paper-muted);">
            <strong>${isRight ? "✅" : "❌"} #${qi + 1}:</strong> ${renderFuriganaHtml(rq.prompt || "")}
            <div style="color:var(--color-ink-muted);margin-top:2px;">Benar: <strong>${renderFuriganaHtml(ansText)}</strong>${rq.explain ? ` · ${renderFuriganaHtml(rq.explain)}` : ""}</div>
          </div>
        `;
      }).join("");
      kqHtml = `
        <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
          <h2>Skor Kaiwa: ${pct}% (${ok}/${kqSes.qs.length})</h2>
          <p style="font-size:12.5px;">Tersimpan ke Riwayat profil aktif.</p>
          <div class="m-chip-row">
            ${nextSit ? `<button type="button" class="m-btn-primary" id="btnMobNextKaiwaSituasi">Situasi #${nextSit.no} →</button>` : ""}
            <button type="button" class="${nextSit ? "m-btn-soft" : "m-btn-primary"}" id="btnMobStartKaiwaQuiz">Ulangi</button>
            <button type="button" class="m-btn-soft" id="btnMobCloseKaiwaQuiz">Tutup</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">${recapHtml}</div>
        </article>
      `;
    } else {
      const curQ = kqSes.qs[kqSes.idx];
      const picked = kqSes.answers[kqSes.idx];
      const done = picked !== undefined;
      kqHtml = `
        <article class="m-card" style="border-color:var(--color-accent);">
          <div class="m-row-between" style="margin-bottom:6px;">
            <span class="m-ed-pill is-ed2">⚡ Kuis Kaiwa ${kqSes.idx + 1}/${kqSes.qs.length}</span>
            <button type="button" class="m-top-pill" id="btnMobCloseKaiwaQuiz">Tutup</button>
          </div>
          <div class="m-jp" style="font-size:16px;">${renderFuriganaHtml(curQ.prompt || "")}</div>
          ${curQ.promptRomaji ? `<div class="romaji">${escapeHtml(curQ.promptRomaji)}</div>` : ""}
          <div class="m-opt-list">
            ${(curQ.options || []).map((opt, idx) => {
              let cls = "m-opt-btn";
              if (done) {
                if (idx === curQ.answer) cls += " is-correct";
                else if (idx === picked) cls += " is-wrong";
              }
              return `<button type="button" class="${cls}" data-mkaiwa-qopt="${idx}" ${done ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || opt)}</button>`;
            }).join("")}
          </div>
          ${done ? renderMobileExplainBox(curQ, picked) : ""}
          ${done ? `<button type="button" class="m-btn-primary" id="btnMobNextKaiwaQuiz" style="margin-top:10px;width:100%;">${kqSes.idx + 1 < kqSes.qs.length ? "Soal Berikutnya →" : "Simpan Skor"}</button>` : ""}
        </article>
      `;
    }
  }

  return `
    <article class="m-card">
      <div class="m-row-between" style="margin-bottom:8px;">
        <select id="mSelectBab" class="m-select">${babOptionsHtml(state.bab)}</select>
        <div style="display:flex;gap:6px;">
          <button type="button" class="m-btn-primary" id="btnMobPlayAllKaiwa" ${!audioSupport.canPlay ? "disabled" : ""}>▶ Putar</button>
          <button type="button" class="m-btn-soft" id="btnMobStopKaiwa">⏹</button>
        </div>
      </div>
      ${renderMobAudioSupportBannerHtml(audioSupport)}
      <h2 style="margin-top:8px;">${renderFuriganaHtml(kaiwa.title || "")}</h2>
      <p>${renderFuriganaHtml(kaiwa.scene || "")}</p>
      <div class="m-chip-row" style="margin-top:8px;">
        <button type="button" class="m-chip ${!isCasual && !isSituasi ? "is-active" : ""}" data-mkstyle="formal">👔 Formal (25)</button>
        <button type="button" class="m-chip ${isCasual ? "is-active" : ""}" data-mkstyle="casual">😎 Kasual (${25 + casualExtraList.length})</button>
        <button type="button" class="m-chip ${isSituasi ? "is-active" : ""}" data-mkstyle="situasi">🌍 ${situasiList.length || 30} Situasi</button>
        <button type="button" class="m-chip ${withIntro ? "is-active" : ""}" id="btnMobToggleIntro">🎙️ Intro CD: ${withIntro ? "ON" : "OFF"}</button>
        <button type="button" class="m-chip ${state.kaiwaListenRepeat ? "is-active" : ""}" id="btnMobToggleLR">🔁 Jeda 4 dtk</button>
        <button type="button" class="m-chip ${state.kaiwaHideId ? "is-active" : ""}" id="btnMobToggleHideId">🙈 Arti ID</button>
        <select id="mSelectKaiwaRate" class="m-select" aria-label="Kecepatan audio Kaiwa" style="max-width:86px;">
          ${[0.75, 0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${(Number(state.prefs?.speechRate) || 1.0) === r ? "selected" : ""}>${r}×</option>`).join("")}
        </select>
        <select id="mSelectKaiwaMute" class="m-select">
          <option value="off" ${state.kaiwaMuteGender === "off" ? "selected" : ""}>Roleplay: Semua</option>
          <option value="male" ${state.kaiwaMuteGender === "male" ? "selected" : ""}>Mute Pria (2,6 dtk)</option>
          <option value="female" ${state.kaiwaMuteGender === "female" ? "selected" : ""}>Mute Wanita (2,6 dtk)</option>
        </select>
      </div>
      ${
        isSituasi
          ? (() => {
              const sitFormalCnt = situasiList.filter((s) => (s.register || "formal") === "formal").length;
              const sitCasualCnt = situasiList.filter((s) => s.register === "casual").length;
              const curFilter = state.kaiwaSituasiFilter || "all";
              const filteredSit = situasiList
                .map((s, si) => ({ s, si }))
                .filter(({ s }) => curFilter === "all" || (s.register || "formal") === curFilter);
              return `<div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
               <div class="m-chip-row">
                 <button type="button" class="m-chip ${curFilter === "all" ? "is-active" : ""}" data-mksit-filter="all">Semua (${situasiList.length})</button>
                 <button type="button" class="m-chip ${curFilter === "formal" ? "is-active" : ""}" data-mksit-filter="formal">👔 Formal (${sitFormalCnt})</button>
                 <button type="button" class="m-chip ${curFilter === "casual" ? "is-active" : ""}" data-mksit-filter="casual">😎 Kasual (${sitCasualCnt})</button>
               </div>
               <select id="mSelectKaiwaSituasi" class="m-select" style="width:100%;">
                 ${filteredSit.map(({ s, si }) => `<option value="${si}" ${state.kaiwaSituasiIdx === si ? "selected" : ""}>#${s.no} ${escapeHtml(s.category)} — ${escapeHtml(stripFuriganaForTts(s.title))}</option>`).join("")}
               </select>
             </div>`;
            })()
          : isCasual
          ? `<div style="margin-top:8px;">
               <div class="m-chip-row">
                 <button type="button" class="m-chip ${!Number.isInteger(state.kaiwaCasualExtraIdx) ? "is-active" : ""}" data-mkcasual-extra="">📖 Bab ${state.bab}</button>
                 ${casualExtraList.map((ex, ei) => `<button type="button" class="m-chip ${state.kaiwaCasualExtraIdx === ei ? "is-active" : ""}" data-mkcasual-extra="${ei}">✨ Ekstra #${ex.no}: ${escapeHtml(ex.category)}</button>`).join("")}
               </div>
               <p style="font-size:11.5px;color:var(--color-accent);margin-top:4px;">😎 ${casualExtraObj ? `Dialog Kasual Ekstra luar buku (${escapeHtml(casualExtraObj.category)}).` : "Mode Kasual aktif: タメ口 (bentuk biasa santai antar teman)."}</p>
             </div>`
          : ""
      }
      <p style="font-size:11.5px;margin-top:6px;">${escapeHtml(state.kaiwaStatus || routerStatus)}</p>
      ${narHtml}
    </article>
    ${kqHtml}
    <div class="m-item-list">${lines}</div>
  `;
}

function renderRefsTab() {
  const subBar = `
    <article class="m-card" style="padding:10px 12px;">
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.refSubView === "list" ? "is-active" : ""}" data-mref-sub="list">🇯🇵 Referensi &amp; Mensetsu</button>
        <button type="button" class="m-chip ${state.refSubView === "fondasi" ? "is-active" : ""}" data-mref-sub="fondasi">🧱 Fondasi N4</button>
        <button type="button" class="m-chip ${state.refSubView === "rumus" ? "is-active" : ""}" data-mref-sub="rumus">⚡ Master Rumus</button>
        <button type="button" class="m-chip ${state.refSubView === "stats" ? "is-active" : ""}" data-mref-sub="stats">📊 Statistik</button>
      </div>
    </article>
  `;

  if (state.refSubView === "rumus") {
    const tables = MASTER_RUMUS_N4.tables || [];
    const filtered = filterMasterRumusTables(MASTER_RUMUS_N4, {
      query: state.cheatMasterQuery,
      tableIdx: state.cheatMasterTableIdx
    });
    const tableCards = filtered.map((tbl) => `
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
        <h3 style="font-size:15px;">${renderFuriganaHtml(tbl.heading)}</h3>
        <div class="m-item-list">
          ${(tbl.rows || []).map((row) => `
            <div class="m-item-card" style="padding:8px 10px;display:flex;flex-direction:column;gap:3px;">
              <strong style="font-size:13.5px;color:var(--color-accent);">${renderFuriganaHtml(row[0] || "")}</strong>
              ${row.slice(1).map((cell, ci) => `
                <div style="font-size:12.5px;line-height:1.65;">
                  <span style="color:var(--color-ink-muted);font-weight:700;">${renderFuriganaHtml(tbl.headers?.[ci + 1] || "")}:</span>
                  ${renderFuriganaHtml(cell || "")}
                </div>
              `).join("")}
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");
    return `
      ${subBar}
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
        <span class="m-ed-pill is-ed2">${tables.length} Tabel Ringkas · Bab 26–50</span>
        <h2>${escapeHtml(MASTER_RUMUS_N4.title)}</h2>
        <p style="font-size:12.5px;">${renderFuriganaHtml(MASTER_RUMUS_N4.takeaway)}</p>
        <div class="m-chip-row">
          <button type="button" class="m-chip ${state.cheatMasterTableIdx === "all" ? "is-active" : ""}" data-mcheat-tbl="all">Semua (${tables.length})</button>
          ${tables.map((t, ti) => `<button type="button" class="m-chip ${String(state.cheatMasterTableIdx) === String(ti) ? "is-active" : ""}" data-mcheat-tbl="${ti}">${escapeHtml(t.shortLabel || `T${ti + 1}`)}</button>`).join("")}
        </div>
        <input type="search" id="mInputCheatSearch" class="m-search" placeholder="🔍 Cari rumus (けいご, ため, ばかり, なら)..." value="${escapeHtml(state.cheatMasterQuery || "")}">
        <a class="m-btn-soft" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer" style="text-align:center;text-decoration:none;">📘 Dasar Bab 1–25 (N5)</a>
      </article>
      ${filtered.length > 0 ? tableCards : `<article class="m-card"><p>Tidak ada rumus cocok untuk "${escapeHtml(state.cheatMasterQuery)}".</p></article>`}
    `;
  }

  if (state.refSubView === "fondasi") {
    const f = window.MNN_N4_FONDASI || { title: "Fondasi N4", subtitle: "", categories: [], cards: [] };
    const fCats = Array.isArray(f.categories) ? f.categories : [];
    const allCards = Array.isArray(f.cards) ? f.cards : [];
    const validCatIds = new Set(["all", ...fCats.map((c) => c.id)]);
    const activeCat = validCatIds.has(state.fondasiCategory) ? state.fondasiCategory : "all";
    state.fondasiCategory = activeCat;
    const activeCatMeta = fCats.find((c) => c.id === activeCat) || null;
    const visibleCards = activeCat === "all" ? allCards : allCards.filter((c) => c.category === activeCat);
    const countForCat = (cid) => cid === "all" ? allCards.length : allCards.filter((c) => c.category === cid).length;

    const fondasiHeader = `
      <article class="m-card">
        <span class="m-ed-pill is-ed2">${allCards.length} Pilar Fondasi N4</span>
        <h2 style="margin-top:6px;">${renderFuriganaHtml(f.title || "Fondasi N4")}</h2>
        <p style="font-size:12px;">${renderFuriganaHtml(f.subtitle || "")}</p>
        ${fCats.length ? `
          <div class="m-chip-row" style="margin-top:8px;">
            <button type="button" class="m-chip ${activeCat === "all" ? "is-active" : ""}" data-mfondasi-cat="all">📚 Semua (${countForCat("all")})</button>
            ${fCats.map((c) => `<button type="button" class="m-chip ${activeCat === c.id ? "is-active" : ""}" data-mfondasi-cat="${escapeHtml(c.id)}">${renderFuriganaHtml(c.label)} (${countForCat(c.id)})</button>`).join("")}
          </div>
          ${activeCatMeta && activeCatMeta.desc ? `<div style="font-size:11.5px;color:var(--color-ink-muted);margin-top:5px;">${renderFuriganaHtml(activeCatMeta.desc)}</div>` : ""}
        ` : ""}
      </article>
    `;

    const cards = visibleCards.map((c) => `
      <article class="m-card">
        <span class="m-ed-pill is-ed2">${escapeHtml(c.badge || "Fondasi N4")}</span>
        <h2 style="margin-top:6px;">${renderFuriganaHtml(c.title || "")}</h2>
        <p style="font-size:12.5px;">${renderFuriganaHtml(c.summary || "")}</p>
        ${c.why ? `<div class="m-preview-box" style="margin-top:6px;"><strong style="font-size:11.5px;">1 · Konteks &amp; Alasan</strong><div style="font-size:12px;margin-top:2px;">${renderFuriganaHtml(c.why)}</div></div>` : ""}
        ${c.analogy ? `<div class="m-preview-box" style="margin-top:6px;"><strong style="font-size:11.5px;">2 · Analogi / Model Mental</strong><div style="font-size:12px;margin-top:2px;">${renderFuriganaHtml(c.analogy)}</div></div>` : ""}
        ${c.formula ? `
          <div class="m-preview-box" style="margin-top:6px;">
            <strong style="font-size:11.5px;">3 · Rumus Inti</strong>
            <div class="m-jp" style="font-size:13.5px;margin-top:2px;">${renderFuriganaHtml(c.formula)}</div>
            ${c.formulaRomaji ? `<div class="romaji">${escapeHtml(c.formulaRomaji)}</div>` : ""}
          </div>
        ` : ""}
        <div class="m-item-list" style="margin-top:8px;">
          ${(c.points || []).map((pt) => `
            <div class="m-item-card">
              <div class="m-row-between">
                <strong style="font-size:12.5px;color:var(--color-accent);">${renderFuriganaHtml(pt.label || "")}</strong>
                ${pt.audio ? `<button type="button" class="m-top-pill" data-mspeak="${escapeHtml(pt.audio)}">🔊</button>` : ""}
              </div>
              <div class="m-jp" style="font-size:15px;">${renderFuriganaHtml(pt.jp || "")}</div>
              ${pt.romaji ? `<div class="romaji">${escapeHtml(pt.romaji)}</div>` : ""}
              <div style="font-size:12px;">${renderFuriganaHtml(pt.id || "")}</div>
              ${pt.note ? `<div style="font-size:11.5px;color:var(--color-ink-muted);margin-top:2px;">💡 ${renderFuriganaHtml(pt.note)}</div>` : ""}
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");
    const n5BridgeCard = `
      <article class="m-card" style="border-color:var(--color-accent-border);background:var(--color-accent-soft);">
        <strong style="font-size:12.5px;color:var(--color-accent);">↩️ Dasar Bab 1–25 ada di N5</strong>
        <p style="font-size:12px;margin:4px 0 8px;">Untuk Hiragana/Katakana, partikel dasar, perubahan て/た/ない/kamus, &amp; kata sifat dasar, buka <strong>Minna I (N5 · Bab 1–25)</strong>.</p>
        <a class="m-btn-primary" style="display:inline-flex;text-decoration:none;" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer">Buka N5 (Bab 1–25) ↗</a>
        <details style="margin-top:10px;">
          <summary style="cursor:pointer;font-weight:700;font-size:12px;">🧭 Kesimpulan Inti Bab 26–50 (5 Blok)</summary>
          <ul style="margin:6px 0 0;padding-left:16px;font-size:11.5px;line-height:1.5;">
            <li><strong>26–30:</strong> んです, Potensial, ～し, 自動詞/他動詞 (～ています・～てあります・～ておきます).</li>
            <li><strong>31–35:</strong> Maksud/Niat ～よう, Saran/Dugaan ～ほうがいい・～でしょう, Perintah/Larangan, ～とおりに, &amp; ～ば.</li>
            <li><strong>36–40:</strong> ～ようにする, Pasif (受身形), Nomina ～の, Sebab ～て/～ので, &amp; tanya terselip.</li>
            <li><strong>41–45:</strong> Memberi-menerima 3 level, ために/のに, Dugaan visual ～そう, ～すぎる, &amp; 場合/のに.</li>
            <li><strong>46–50:</strong> ～ところ/～ばかり/～はず, Kabar ～そう/～よう, Kausatif, 尊敬語 (49), &amp; 謙譲語 (50).</li>
          </ul>
        </details>
      </article>
    `;

    return subBar + n5BridgeCard + fondasiHeader + cards;
  }

  if (state.refSubView === "stats") {
    const prof = getActiveProfile();
    const kotobaByBab = {};
    for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) {
      kotobaByBab[String(b)] = getKotoba(b);
    }
    const pillars = computeN4SkillPillars(prof, {
      totalKotoba: getAllKotobaRaw().length,
      totalKanji: (window.MNN_N4_KANJI || []).length || 250
    });
    const weaknesses = detectN4Weaknesses(prof, { kotobaByBab });
    const trend = computeN4Trend(prof.history || []);
    const achievements = evaluateN4Achievements(prof);
    const unlockedCount = achievements.filter((a) => a.unlocked).length;

    const masteredBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .filter((b) => (prof.chapters?.[String(b)]?.bestPct || 0) >= 80).length;
    const kwDone = Object.keys(prof.kanjiWrite || {}).length;
    const hist = prof.history || [];
    const babRows = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => {
      const m = prof.chapters?.[String(b)];
      const k = prof.kotoba?.chapterScores?.[`bab_${b}`];
      const d = prof.dokkai?.[String(b)];
      const chk = prof.choukai?.[String(b)];
      const kwF = prof.kaiwaQuiz?.[String(b)];
      const kwC = prof.kaiwaQuiz?.[`bab_${b}_casual`];
      const kwText = kwF && kwC ? `${kwF.bestPct}% · 😎${kwC.bestPct}%` : kwC ? `😎${kwC.bestPct}%` : kwF ? `${kwF.bestPct}%` : "—";
      return `
        <div class="m-item-card">
          <div class="m-row-between">
            <strong>Bab ${b}</strong>
            <span class="m-ed-pill is-ed2">Modul: ${m ? `${m.bestPct}%` : "—"}</span>
          </div>
          <div style="font-size:12px;color:var(--color-ink-muted);">Kotoba: ${k ? `${k.bestPct}%` : "—"} · Dokkai: ${d ? `${d.bestPct}%` : "—"} · Kaiwa: ${kwText} · Choukai: ${chk ? `${chk.bestPct}%` : "—"}</div>
        </div>
      `;
    }).join("");
    const sitDone = Object.keys(prof.kaiwaQuiz || {}).filter((k) => k.startsWith("situasi_")).length;
    const sitTotal = (window.MNN_N4_KAIWA_SITUASI || []).length || 30;
    const mensTotal = (window.MNN_N4_MENSETSU?.questions || []).length || 20;
    return subBar + `
      <article class="m-card">
        <h2>📊 Analitik &amp; Achievement: ${escapeHtml(prof.name)}</h2>
        <p style="font-size:12.5px;margin-top:4px;">${escapeHtml(trend.summary)}</p>
        <p style="font-size:12px;margin-top:4px;color:var(--color-ink-muted);">Bab Tuntas: ${masteredBabs}/25 · Kotoba Hafal: ${(prof.kotoba?.masteredIds || []).length} · Isian: ${(prof.kotoba?.recallMasteredIds || []).length} · Kanji Baca: ${Object.values(prof.kanjiRead || {}).filter((v) => v?.mastered).length} · Kanji Tulis: ${kwDone} · Choukai: ${Object.keys(prof.choukai || {}).length}/25 · Situasi: ${sitDone}/${sitTotal} · Mensetsu: ${(prof.mensetsu?.practicedIds || []).length}/${mensTotal}</p>
      </article>
      <article class="m-card">
        <h2>💾 Cadangan Skor (.json)</h2>
        <p style="font-size:12px;margin-top:4px;color:var(--color-ink-muted);">Format Backup JSON v1 — 100% kompatibel antara HP dan PC (Minna N4).</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="m-btn-soft" id="btnMobExportJson" style="flex:1;">⬇️ Download Backup</button>
          <button type="button" class="m-btn-soft" id="btnMobImportJson" style="flex:1;">⬆️ Import Backup</button>
          <input type="file" id="mImportJsonInput" accept=".json,application/json" hidden>
        </div>
        ${state.backupMsg ? `<p style="font-size:12px;margin-top:8px;font-weight:700;color:${state.backupMsgErr ? "var(--zone-red-fg, #f87171)" : "var(--zone-green-fg, #34d399)"};">${escapeHtml(state.backupMsg)}</p>` : ""}
      </article>
      <article class="m-card">
        <h2>🧭 6 Pilar Kompetensi N4</h2>
        <div class="m-pillar-grid" style="margin-top:8px;">
          ${pillars.map((pl) => `
            <div class="m-item-card">
              <div class="m-row-between"><strong>${pl.icon} ${escapeHtml(pl.label)}</strong><span class="m-ed-pill is-ed2">${pl.pct}%</span></div>
              <div class="m-progress-track"><div class="m-progress-fill" style="width:${pl.pct}%"></div></div>
              <span style="font-size:11px;color:var(--color-ink-muted);">${escapeHtml(pl.detail)}</span>
            </div>
          `).join("")}
        </div>
      </article>
      <article class="m-card">
        <h2>🎯 Analitik Kelemahan (Top ${weaknesses.length})</h2>
        <div class="m-item-list" style="margin-top:8px;">
          ${weaknesses.map((w) => `
            <div class="m-item-card">
              <strong style="font-size:13px;">${escapeHtml(w.title)}</strong>
              <span style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(w.reason)}</span>
              <button type="button" class="m-btn-primary" style="margin-top:4px;" data-mweak-bab="${w.bab}" data-mweak-tab="${escapeHtml(w.mobileTab || "mquiz")}" data-mweak-kind="${escapeHtml(w.kind || "")}">${escapeHtml(w.actionLabel)}</button>
            </div>
          `).join("") || `<p style="font-size:12px;">Belum ada kelemahan menonjol. Pertahankan!</p>`}
        </div>
      </article>
      <article class="m-card">
        <h2>🏆 Achievement N4 (${unlockedCount}/${achievements.length})</h2>
        <div class="m-ach-grid" style="margin-top:8px;">
          ${achievements.map((a) => `
            <div class="m-item-card ${a.unlocked ? "is-unlocked" : ""}">
              <div class="m-row-between"><span>${a.icon} <strong>${escapeHtml(a.title)}</strong></span><span class="m-ed-pill ${a.unlocked ? "is-ed2" : ""}">${a.unlocked ? "✓" : `${a.current}/${a.target}`}</span></div>
              <span style="font-size:11.5px;color:var(--color-ink-muted);">${escapeHtml(a.desc)}</span>
              <div class="m-progress-track"><div class="m-progress-fill" style="width:${a.pct}%"></div></div>
            </div>
          `).join("")}
        </div>
      </article>
      <article class="m-card">
        <h2>🕒 Riwayat Terbaru</h2>
        <div class="m-item-list" style="margin-top:8px;">
          ${hist.slice(0, 10).map((h) => `
            <div class="m-item-card">
              <div class="m-row-between"><strong>${escapeHtml(h.label)}</strong><span class="m-ed-pill is-ed2">${h.pct}%</span></div>
              <span style="font-size:11.5px;color:var(--color-ink-muted);">${new Date(h.ts).toLocaleString("id-ID")}</span>
            </div>
          `).join("") || `<p style="font-size:12px;">Belum ada riwayat sesi tercatat.</p>`}
        </div>
      </article>
      <div class="m-item-list">${babRows}</div>
    `;
  }

  const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
  const mensetsu = window.MNN_N4_MENSETSU || { meta: {}, categories: [], questions: [] };
  const cats = [
    { id: "all", label: "Semua" },
    { id: "buku_hidup", label: "📘 Buku: Hidup" },
    { id: "buku_lampiran", label: "📚 Buku: Lampiran" },
    { id: "rambu", label: "🚧 Rambu" },
    { id: "administrasi", label: "📮 Alamat & Gaji" },
    { id: "komunikasi", label: "🗣️ Komunikasi" },
    { id: "survive", label: "📡 NHK & Survive" },
    { id: "mensetsu", label: "🎤 Mensetsu N4" }
  ];
  const counts = {};
  cats.forEach((c) => {
    if (c.id === "all") counts[c.id] = allRefs.length;
    else if (c.id === "mensetsu") counts[c.id] = (mensetsu.questions || []).length;
    else counts[c.id] = allRefs.filter((r) => r.category === c.id).length;
  });

  const q = state.refSearch.trim().toLowerCase();
  const prof = getActiveProfile();
  const refScores = prof.refs || {};

  if (state.refQuiz) {
    const rq = state.refQuiz;
    const total = rq.questions.length;
    if (total === 0 || rq.idx >= total) {
      const pct = total > 0 ? Math.round((rq.correct / total) * 100) : 0;
      return subBar + `
        <article class="m-card" style="display:flex;flex-direction:column;gap:10px;">
          <span class="m-ed-pill is-ed2">HASIL · ${escapeHtml(rq.label)}</span>
          <h2 style="font-size:22px;margin:0;">${rq.correct} / ${total} (${pct}%)</h2>
          <p style="font-size:12.5px;margin:0;">${pct >= 80 ? "Mantap! Istilah referensi N4 sudah dikuasai dengan baik." : "Bagus! Ulangi sekali lagi untuk mengunci hafalan."}</p>
          <button type="button" class="m-btn-primary" data-mref-quiz-retry="1">🔁 Ulangi Kuis</button>
          <button type="button" class="m-btn-soft" data-mref-quiz-close="1">← Kembali ke Daftar</button>
        </article>
      `;
    }
    const cur = rq.questions[rq.idx];
    const answered = rq.picked !== null;
    const isOk = answered && rq.picked === cur.correctIdx;
    return subBar + `
      <article class="m-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="m-row-between">
          <span class="m-ed-pill is-ed2">Soal ${rq.idx + 1}/${total}</span>
          <button type="button" class="m-chip" data-mref-quiz-close="1">← Tutup</button>
        </div>
        <div style="font-size:11.5px;color:var(--color-ink-muted);">${escapeHtml(cur.refTitle)} · ${escapeHtml(cur.promptLabel)}</div>
        <div class="m-row-between" style="align-items:flex-start;">
          <div style="flex:1 1 auto;">
            ${cur.promptJp ? `<div class="m-jp" style="font-size:19px;">${renderFuriganaHtml(cur.promptJp)}</div>` : ""}
            ${cur.promptRomaji ? `<div class="romaji">${escapeHtml(cur.promptRomaji)}</div>` : ""}
            ${cur.promptId ? `<div style="font-size:16.5px;font-weight:700;">${escapeHtml(cur.promptId)}</div>` : ""}
          </div>
          ${cur.promptJp ? `<button type="button" class="m-top-pill" data-mspeak="${escapeHtml(cur.audio)}">🔊</button>` : ""}
        </div>
        <div class="m-opt-list">
          ${cur.options.map((opt, oi) => {
            let cls = "m-opt-btn";
            if (answered) {
              if (oi === cur.correctIdx) cls += " is-correct";
              else if (oi === rq.picked) cls += " is-wrong";
            }
            return `
              <button type="button" class="${cls}" data-mref-quiz-opt="${oi}" ${answered ? "disabled" : ""}>
                <span class="m-opt-main ${opt.isJp ? "m-jp" : ""}">${opt.isJp ? renderFuriganaHtml(opt.label) : escapeHtml(opt.label)}</span>
                ${opt.subLabel ? `<span class="romaji" style="font-size:11px;">${escapeHtml(opt.subLabel)}</span>` : ""}
              </button>
            `;
          }).join("")}
        </div>
        ${answered ? `
          <div class="m-explain ${isOk ? "is-correct-state" : "is-wrong-state"}" style="display:flex;flex-direction:column;gap:4px;">
            <div class="m-row-between">
              <strong>${isOk ? "✓ Benar!" : "✗ Belum tepat"}</strong>
              <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(cur.audio)}">🔊</button>
            </div>
            <div class="m-jp" style="font-size:14.5px;">${renderFuriganaHtml(cur.answerJp)}</div>
            <div style="font-size:12.5px;font-weight:700;">${escapeHtml(cur.answerId)}</div>
            <div style="font-size:11.5px;color:var(--color-ink-muted);">💡 ${renderFuriganaHtml(cur.explain)}</div>
          </div>
          <button type="button" class="m-btn-primary" data-mref-quiz-next="1">${rq.idx + 1 >= total ? "Lihat Hasil →" : "Soal Berikutnya →"}</button>
        ` : ""}
      </article>
    `;
  }

  const filterCard = `
    <article class="m-card">
      <h2 style="margin-bottom:4px;">🇯🇵 Referensi Buku Minna II, Ekstra &amp; Mensetsu N4</h2>
      <p style="font-size:12px;margin-bottom:8px;">12 modul resmi Buku Minna II + 11 panduan survive + 3 ekstra N4/SSW (Onomatope, Telepon/Email, Kasir/Kafe) + kuis interaktif!</p>
      <div class="m-chip-row" style="margin-bottom:8px;">
        <button type="button" class="m-chip is-active" data-mref-quiz-start="buku">🎲 Kuis Buku (20)</button>
        <button type="button" class="m-chip" data-mref-quiz-start="all">🎲 Kuis Semua (20)</button>
      </div>
      <input type="search" id="mSearchRefs" class="m-search" placeholder="Cari rambu, onomatope, telepon, gaji..." value="${escapeHtml(state.refSearch)}" style="margin-bottom:8px;">
      <div class="m-chip-row">
        ${cats.map((c) => `<button type="button" class="m-chip ${state.refCategory === c.id ? "is-active" : ""}" data-mref-cat="${c.id}">${escapeHtml(c.label)} (${counts[c.id]})</button>`).join("")}
      </div>
    </article>
  `;

  if (state.refCategory === "mensetsu") {
    const prof = getActiveProfile();
    const practicedSet = new Set(prof.mensetsu?.practicedIds || []);
    const mCats = mensetsu.categories || [];
    const mCatBar = mCats.length
      ? `<article class="m-card" style="padding:10px 12px;"><div class="m-chip-row">${mCats.map((c) => `<button type="button" class="m-chip ${state.mensetsuCategory === c.id ? "is-active" : ""}" data-mmensetsu-cat="${escapeHtml(c.id)}">${renderFuriganaHtml(c.label)}</button>`).join("")}</div></article>`
      : "";
    const mQs = (mensetsu.questions || []).filter((it) => {
      if (state.mensetsuCategory !== "all" && it.category !== state.mensetsuCategory) return false;
      if (!q) return true;
      return [it.jp, it.idText, it.templateJp, it.templateId, it.tips].some((f) => String(f || "").toLowerCase().includes(q));
    });
    const mBody = mQs.map((it) => {
      const done = practicedSet.has(it.id);
      return `
        <article class="m-card ${it.isRedFlag ? "is-redflag" : ""}">
          <div class="m-row-between">
            <span class="m-ed-pill is-ed2">#${it.no} ${escapeHtml(it.category)}</span>
            <button type="button" class="m-chip ${done ? "is-active" : ""}" data-mmensetsu-done="${escapeHtml(it.id)}">${done ? "✓ Terlatih" : "Tandai"}</button>
          </div>
          <div class="m-row-between" style="margin-top:6px;">
            <div class="m-jp" style="font-size:15.5px;">${renderFuriganaHtml(it.jp || "")}</div>
            <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(stripFuriganaForTts(it.jp || ""))}">🔊</button>
          </div>
          <div style="font-size:12px;color:var(--color-ink-muted);">${renderFuriganaHtml(it.idText || "")}</div>
          <div class="m-preview-box" style="margin-top:6px;">
            <div class="m-row-between">
              <strong style="font-size:11.5px;">Template Keigo N4:</strong>
              <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(stripFuriganaForTts(it.templateJp || ""))}">🔊</button>
            </div>
            <div class="m-jp" style="font-size:14.5px;">${renderFuriganaHtml(it.templateJp || "")}</div>
            <div style="font-size:12px;color:var(--color-ink-muted);">${renderFuriganaHtml(it.templateId || "")}</div>
          </div>
          ${it.redFlagWarning ? `<div class="m-explain is-wrong-state" style="font-size:12px;">${renderFuriganaHtml(it.redFlagWarning)}</div>` : ""}
        </article>
      `;
    }).join("");
    return subBar + filterCard + mCatBar + mBody;
  }

  const refs = allRefs.filter((r) => {
    if (state.refCategory !== "all" && r.category !== state.refCategory) return false;
    if (!q) return true;
    const blob = [
      r.title,
      r.subtitle,
      r.summary,
      ...(r.items || []).flatMap((it) => [it.jp, it.read, it.id, it.note])
    ].join(" ").toLowerCase();
    return blob.includes(q);
  });

  const catLabels = {
    buku_hidup: "📘 Buku Minna II · Hidup",
    buku_lampiran: "📚 Buku Minna II · Lampiran",
    rambu: "🚧 Rambu & Publik",
    administrasi: "📮 Alamat, Gaji & Dokumen",
    komunikasi: "🗣️ Komunikasi & Kerja",
    survive: "📡 Internet, NHK & Survive"
  };

  const body = refs.map((ref) => {
    const sc = refScores[ref.id];
    const qCount = Math.min(10, (ref.items || []).length);
    return `
    <article class="m-card">
      <div class="m-row-between" style="gap:6px;flex-wrap:wrap;">
        <div class="m-ed-row" style="margin:0;">
          <span class="m-ed-pill is-ed2">${escapeHtml(catLabels[ref.category] || "🇯🇵 Panduan")}</span>
          <span class="m-ed-pill is-ed2">${(ref.items || []).length} poin</span>
          ${sc ? `<span class="m-ed-pill is-ed2">Best ${sc.bestPct}%</span>` : ""}
        </div>
        <button type="button" class="m-chip is-active" data-mref-quiz-start="${escapeHtml(ref.id)}">⚡ Kuis (${qCount})</button>
      </div>
      <h2 style="margin-top:6px;">${escapeHtml(ref.icon || "🇯🇵")} ${renderFuriganaHtml(ref.title || "")}</h2>
      <p>${renderFuriganaHtml(ref.summary || "")}</p>
      <div class="m-item-list" style="margin-top:10px;">
        ${(ref.items || []).map((it) => `
          <div class="m-item-card">
            <div class="m-row-between">
              <div class="m-jp" style="font-size:16px;">${renderFuriganaHtml(it.jp || "")}</div>
              <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(it.audio || it.jp || "")}">🔊</button>
            </div>
            ${it.read ? `<div class="romaji">${escapeHtml(it.read)}</div>` : ""}
            <div style="font-size:13px;font-weight:700;margin-top:3px;">${escapeHtml(it.id || "")}</div>
            ${it.note ? `<div style="font-size:12px;color:var(--color-ink-muted);margin-top:3px;">💡 ${renderFuriganaHtml(it.note)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    </article>
  `;
  }).join("");

  const n5RefsBridge = `
    <article class="m-card" style="border-color:var(--color-accent-border);background:var(--color-accent-soft);">
      <strong style="font-size:12.5px;color:var(--color-accent);">↩️ Dasar Bab 1–25 ada di N5</strong>
      <p style="font-size:12px;margin:4px 0 8px;">Untuk materi dasar Bab 1–25 (Kana, partikel dasar, て/た/ない/kamus), silakan lihat <strong>Studio N5</strong>.</p>
      <a class="m-btn-primary" style="display:inline-flex;text-decoration:none;" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer">Buka N5 (Bab 1–25) ↗</a>
    </article>
  `;
  return subBar + n5RefsBridge + filterCard + (body || `<article class="m-card"><p>Tidak ada panduan yang cocok dengan "${escapeHtml(state.refSearch)}".</p></article>`);
}

function renderKanjiTab() {
  const allFull = window.MNN_N4_KANJI || [];
  const subSwitch = `
    <article class="m-card" style="padding:10px 12px;">
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.kanjiSubMode === "cards" ? "is-active" : ""}" data-mkanji-sub="cards">🃏 Kartu &amp; Kuis</button>
        <button type="button" class="m-chip ${state.kanjiSubMode === "write" ? "is-active" : ""}" data-mkanji-sub="write">✍️ Tulis Offline</button>
        <button type="button" class="m-chip ${state.kanjiSubMode === "drill" ? "is-active" : ""}" data-mkanji-sub="drill">⚡ Drill Multi-Loop</button>
      </div>
    </article>
  `;

  if (state.kanjiSubMode === "write") {
    const isCoreMode = state.kanjiWriteMode === "core_playlist";
    const isLockedSetup = state.kanjiWritePracticeMode === "test";
    const coreRawTagged = tagCoreN4KanjiEntries(allFull);
    const coreUniqueChars = new Set(coreRawTagged.map((k) => k.kanji));
    const kwMap = getActiveProfile().kanjiWrite || {};
    const coreMasteredCount = [...coreUniqueChars].filter((ch) => kwMap[ch]?.mastered).length;
    const coreBabPoolAllCats = buildCoreN4KanjiWritePlaylist(coreRawTagged, state.kanjiWriteCoreBab, null);
    const coreCatMeta = [
      { id: "all", label: "Semua" },
      { id: "kerja", label: "⚡ Kerja" },
      { id: "benda", label: "📦 Benda" },
      { id: "sifat", label: "🎨 Sifat" },
      { id: "lain", label: "🧭 Lainnya" },
      { id: "on_only", label: "📖 On-Only" },
      { id: "lintas_bab", label: "🔁 Lintas" }
    ];
    const pool = getMobileKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
    const sel = new Set(state.kanjiWriteSelected || []);
    const targets = isCoreMode ? pool : sel.size > 0 ? pool.filter((k) => sel.has(k.kanji)) : pool;
    const ses = state.kanjiWriteSession;
    const isPresetOn = (p) => {
      if (p === "all") return state.kanjiWriteBabs.length === BAB_RANGE.TOTAL;
      const [a, b] = p.split("-").map(Number);
      const len = b - a + 1;
      return state.kanjiWriteBabs.length === len && state.kanjiWriteBabs.every((x) => x >= a && x <= b);
    };
    const coreBabOpts = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .map((b) => `<option value="${b}" ${String(state.kanjiWriteCoreBab) === String(b) ? "selected" : ""}>Bab ${b} (10 Kanji Inti)</option>`)
      .join("");
    const picker = `
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="m-ed-row">
          <span class="m-ed-pill is-ed2">✅ Dikuasai: ${coreMasteredCount}/${coreUniqueChars.size} Inti (≤1 salah)</span>
          <span class="m-ed-pill is-ed2">Terlatih: ${Object.keys(kwMap).length}</span>
        </div>
        <div class="m-chip-row">
          <button type="button" class="m-chip ${isCoreMode ? "is-active" : ""}" data-mkw-mode="core_playlist">🎯 Core Only (250)</button>
          <button type="button" class="m-chip ${!isCoreMode ? "is-active" : ""}" data-mkw-mode="per_bab">📚 Per-Bab (Kosakata)</button>
        </div>
        ${
          isCoreMode
            ? `<div class="m-row-between">
                <select id="mSelectKwCoreBab" class="m-select">
                  <option value="all" ${state.kanjiWriteCoreBab === "all" ? "selected" : ""}>Semua Core (250 Entri)</option>
                  ${coreBabOpts}
                </select>
                <label style="font-size:12px;display:inline-flex;gap:4px;align-items:center;">
                  <input type="checkbox" id="chkMobKwAutoNext" ${state.kanjiWriteAutoNext ? "checked" : ""}> Auto 750ms
                </label>
              </div>
              <div class="m-chip-row">
                ${coreCatMeta.map((c) => {
                  const cnt = coreBabPoolAllCats.filter((k) => matchesN4KanjiCategory(k, c.id)).length;
                  return `<button type="button" class="m-chip ${(state.kanjiWriteCoreCat || "all") === c.id ? "is-active" : ""}" data-mkw-core-cat="${c.id}">${escapeHtml(c.label)} (${cnt})</button>`;
                }).join("")}
              </div>
              ${
                !isLockedSetup
                  ? `<div class="m-kw-chars" style="max-height:170px;overflow-y:auto;">
                       ${pool.map((k, idx) => {
                         const p = kwMap[k.kanji];
                         const isMast = Boolean(p?.mastered);
                         return `<button type="button" class="m-kw-chip ${isMast ? "is-mastered" : p ? "is-done" : ""}" data-mkw-core-start-idx="${idx}" data-mkw-jump-char="${escapeHtml(k.kanji)}">${escapeHtml(k.kanji)}${isMast ? "✓" : ""}</button>`;
                       }).join("")}
                     </div>`
                  : `<div class="m-explain kw-locked-banner">🔒 Daftar huruf disembunyikan di Mode Uji Terkunci.</div>`
              }`
            : `<div class="m-chip-row">
                <button type="button" class="m-chip ${state.kanjiWriteDataset === "dek" ? "is-active" : ""}" data-mkw-ds="dek">250 Dek</button>
                <button type="button" class="m-chip ${state.kanjiWriteDataset === "kotoba" ? "is-active" : ""}" data-mkw-ds="kotoba">663 Kotoba</button>
              </div>
              <div class="m-chip-row">
                ${["26-30", "31-35", "36-40", "41-45", "46-50", "all"].map((p) => `<button type="button" class="m-chip ${isPresetOn(p) ? "is-active" : ""}" data-mkw-bpreset="${p}">${p === "all" ? "Semua 25" : p}</button>`).join("")}
              </div>
              ${
                state.kanjiWriteDataset === "kotoba"
                  ? (() => {
                      const strokesMap = window.MNN_N4_KANJI_STROKES || {};
                      const wantedSet = new Set((state.kanjiWriteBabs || []).map(Number));
                      const words = [];
                      for (let b = BAB_RANGE.MIN; b <= ACTIVE_MAX_BAB; b++) {
                        if (!wantedSet.has(b)) continue;
                        words.push(...getKotobaRaw(b));
                      }
                      const wordGroups = buildKotobaKanjiWriteWordGroups(words, Object.keys(strokesMap).length ? strokesMap : null);
                      return `
                        <div class="m-kw-word-grid">
                          ${wordGroups
                            .map(
                              (w) => `
                            <div class="m-kw-word-card">
                              <div class="m-jp" style="font-size:15px;">${renderFuriganaHtml(w.kanji)}</div>
                              <div class="romaji">${escapeHtml(w.kana)}${w.romaji ? ` · ${escapeHtml(w.romaji)}` : ""}</div>
                              <div style="font-size:12px;font-weight:600;">${escapeHtml(w.arti)}</div>
                              <div class="m-kw-chars" style="margin-top:4px;">
                                ${w.chars
                                  .map((ch) => {
                                    const p = kwMap[ch];
                                    const isMast = Boolean(p?.mastered);
                                    return `<button type="button" class="m-kw-chip ${sel.has(ch) ? "is-active" : ""} ${isMast ? "is-mastered" : p ? "is-done" : ""}" data-mkw-char="${escapeHtml(ch)}" data-mkw-jump-char="${escapeHtml(ch)}">${escapeHtml(ch)}${isMast ? "✓" : ""}</button>`;
                                  })
                                  .join("")}
                              </div>
                            </div>`
                            )
                            .join("")}
                        </div>
                        ${sel.size > 0 ? `<button type="button" class="m-chip" id="btnMobKwClearChars">Reset (${sel.size})</button>` : ""}`;
                    })()
                  : pool.length > 0
                  ? `<div class="m-kw-chars" style="max-height:170px;overflow-y:auto;">
                       ${pool.map((k) => {
                         const p = kwMap[k.kanji];
                         const isMast = Boolean(p?.mastered);
                         return `<button type="button" class="m-kw-chip ${sel.has(k.kanji) ? "is-active" : ""} ${isMast ? "is-mastered" : p ? "is-done" : ""}" data-mkw-char="${escapeHtml(k.kanji)}" data-mkw-jump-char="${escapeHtml(k.kanji)}">${escapeHtml(k.kanji)}${isMast ? "✓" : ""}</button>`;
                       }).join("")}
                       ${sel.size > 0 ? `<button type="button" class="m-chip" id="btnMobKwClearChars">Reset (${sel.size})</button>` : ""}
                     </div>`
                  : ""
              }`
        }
        <div class="m-chip-row">
          <button type="button" class="m-chip ${!isLockedSetup ? "is-active" : ""}" data-mkw-pm="hafalan">📖 Hafalan</button>
          <button type="button" class="m-chip ${isLockedSetup ? "is-active" : ""}" data-mkw-pm="test">🔒 Uji Terkunci</button>
          <button type="button" class="m-chip ${state.kanjiWriteOrder === "ordered" ? "is-active" : ""}" data-mkw-order="ordered">📋 Urut</button>
          <button type="button" class="m-chip ${state.kanjiWriteOrder === "shuffle" ? "is-active" : ""}" data-mkw-order="shuffle">🔀 Acak</button>
          ${isLockedSetup ? `<span class="m-ed-pill is-ed2">🔒 1× Ujian</span>` : [1, 2, 3, 5, 0].map((v) => `<button type="button" class="m-chip ${Number(state.kanjiWriteLoop) === v ? "is-active" : ""}" data-mkw-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
          <button type="button" class="m-chip ${Number(state.kanjiWriteLeniency) === 1.3 ? "is-active" : ""}" data-mkw-len="1.3">Normal 1.3</button>
          <button type="button" class="m-chip ${Number(state.kanjiWriteLeniency) === 1.0 ? "is-active" : ""}" data-mkw-len="1.0">Ketat 1.0</button>
        </div>
        ${state.kanjiWriteStatus && !ses ? `<div class="m-explain">${escapeHtml(state.kanjiWriteStatus)}</div>` : ""}
        <button type="button" class="m-btn-primary" id="btnMobStartKanjiWrite" ${targets.length === 0 ? "disabled" : ""}>${isLockedSetup ? "🔒 Mulai Uji Tulis" : "✍️ Mulai Hafalan Tulis"} (${targets.length})</button>
      </article>
    `;
    if (!ses) return subSwitch + picker;
    if (ses.finished) {
      return subSwitch + `
        <article class="m-card">
          <h2>🎉 Selesai Menulis (${ses.passedCount || 0}/${ses.deck.length})</h2>
          <button type="button" class="m-btn-primary" id="btnMobRestartKanjiWrite" style="margin-top:10px;width:100%;">Ulangi</button>
          <button type="button" class="m-btn-soft" id="btnMobCloseKanjiWrite" style="margin-top:6px;width:100%;">Pengaturan</button>
        </article>
      `;
    }
    const cur = ses.deck[ses.idx];
    const isTest = ses.practiceMode === "test";
    return subSwitch + `
      <article class="m-card" style="display:flex;flex-direction:column;gap:8px;align-items:center;">
        <div class="m-row-between" style="width:100%;">
          <span class="m-ed-pill is-ed2">${ses.idx + 1}/${sanitizeLoopTarget(ses.loopTarget) === 0 ? "♾️" : ses.deck.length} · Bab ${cur.bab} · ${isTest ? "🔒 Terkunci" : "📖 Hafalan"}</span>
          <button type="button" class="m-top-pill" id="btnMobCloseKanjiWrite">Tutup</button>
        </div>
        <strong style="font-size:18px;text-align:center;">${escapeHtml(cur.arti || "Kanji N4")}</strong>
        <div id="mKanjiWriteStage" class="m-kanji-stage"></div>
        <div id="mKanjiWriteStatus" style="font-size:12px;text-align:center;">${escapeHtml(state.kanjiWriteStatus || "Gores di kotak; 3× salah muncul petunjuk.")}</div>
        <div class="m-chip-row">
          ${!isTest || ses.charCompleted ? `<button type="button" class="m-chip" id="btnMobKwDemo">👁️ Contoh</button>` : ""}
          <button type="button" class="m-chip" id="btnMobKwClear">🧽 Hapus</button>
          ${!isTest ? `<button type="button" class="m-chip ${state.kanjiWriteShowOutline ? "is-active" : ""}" id="btnMobKwOutline">Outline</button>` : ""}
          <label style="font-size:11.5px;display:inline-flex;gap:4px;align-items:center;">
            <input type="checkbox" id="chkMobKwAutoNext" ${state.kanjiWriteAutoNext ? "checked" : ""}> Auto 750ms
          </label>
        </div>
        <div id="mKanjiWriteRevealBox" style="width:100%;">${renderMobileKanjiWriteRevealHtml(cur, isTest, Boolean(ses.charCompleted))}</div>
        <div class="m-row-between" style="width:100%;">
          <button type="button" class="m-btn-soft" id="btnMobKwPrev" ${ses.idx <= 0 ? "disabled" : ""}>◀</button>
          <button type="button" class="m-btn-soft" id="btnMobKwSkip">Lewati</button>
          <button type="button" class="m-btn-primary" id="btnMobKanjiWriteNext" ${!ses.charCompleted ? "disabled" : ""}>Lanjut →</button>
        </div>
        ${
          !isTest
            ? `<div class="m-kw-chars" style="width:100%;max-height:110px;overflow-y:auto;">
                 ${ses.deck.map((item, di) => {
                   const p = kwMap[item.kanji];
                   const isMast = Boolean(p?.mastered);
                   return `<button type="button" class="m-kw-chip ${di === ses.idx ? "is-active" : ""} ${isMast ? "is-mastered" : p ? "is-done" : ""}" data-mkw-jump-idx="${di}" data-mkw-jump-char="${escapeHtml(item.kanji)}">${escapeHtml(item.kanji)}${isMast ? "✓" : ""}</button>`;
                 }).join("")}
               </div>`
            : ""
        }
      </article>
    `;
  }

  if (state.kanjiSubMode === "drill") {
    const wanted = new Set((state.kanjiDrillBabs || []).map(Number));
    const pool = wanted.size === 0 ? [] : allFull.filter((k) => wanted.has(Number(k.bab)));
    const isKdOn = (p) => {
      if (p === "all") return state.kanjiDrillBabs.length === BAB_RANGE.TOTAL;
      const [a, b] = p.split("-").map(Number);
      return state.kanjiDrillBabs.length === b - a + 1 && state.kanjiDrillBabs.every((x) => x >= a && x <= b);
    };
    const ses = state.kanjiDrillSession;
    if (!ses) {
      return subSwitch + `
        <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
          <div class="m-chip-row">
            <button type="button" class="m-chip ${state.kanjiDrillMode === "kanji2arti" ? "is-active" : ""}" data-mkd-mode="kanji2arti">Kanji→Arti</button>
            <button type="button" class="m-chip ${state.kanjiDrillMode === "kanji2read" ? "is-active" : ""}" data-mkd-mode="kanji2read">Kanji→Bacaan</button>
            <button type="button" class="m-chip ${state.kanjiDrillMode === "arti2kanji" ? "is-active" : ""}" data-mkd-mode="arti2kanji">Arti→Kanji</button>
          </div>
          <div class="m-chip-row">
            <button type="button" class="m-chip ${isKdOn("26-37") ? "is-active" : ""}" data-mkd-bp="26-37">26–37</button>
            <button type="button" class="m-chip ${isKdOn("38-50") ? "is-active" : ""}" data-mkd-bp="38-50">38–50</button>
            <button type="button" class="m-chip ${isKdOn("all") ? "is-active" : ""}" data-mkd-bp="all">Semua 25 Bab</button>
            <button type="button" class="m-chip ${state.kanjiDrillOrder === "ordered" ? "is-active" : ""}" data-mkd-order="ordered">📋 Urut</button>
            <button type="button" class="m-chip ${state.kanjiDrillOrder === "shuffle" ? "is-active" : ""}" data-mkd-order="shuffle">🔀 Acak</button>
            ${state.kanjiDrillHideClue ? `<span class="m-ed-pill is-ed2">🔒 1×</span>` : [1, 2, 3, 0].map((v) => `<button type="button" class="m-chip ${Number(state.kanjiDrillLoop) === v ? "is-active" : ""}" data-mkd-loop="${v}">${v === 0 ? "♾️" : `${v}×`}</button>`).join("")}
            <button type="button" class="m-chip ${state.kanjiDrillHideClue ? "is-active" : ""}" id="btnMobKdClue">${state.kanjiDrillHideClue ? "🔒 Uji Terkunci" : "📖 Hafalan"}</button>
          </div>
          <button type="button" class="m-btn-primary" id="btnMobStartKd" ${pool.length === 0 ? "disabled" : ""}>Mulai Drill Kanji (${pool.length})</button>
        </article>
      `;
    }
    if (ses.finished) {
      const pct = ses.deck.length ? Math.round(((ses.correctCount || 0) / ses.deck.length) * 100) : 0;
      return subSwitch + `
        <article class="m-card">
          <h2>Skor Drill Kanji: ${pct}% (${ses.correctCount || 0}/${ses.deck.length})</h2>
          <button type="button" class="m-btn-primary" id="btnMobStartKd" style="margin-top:10px;width:100%;">Ulangi</button>
          <button type="button" class="m-btn-soft" id="btnMobResetKd" style="margin-top:6px;width:100%;">Kembali</button>
        </article>
      `;
    }
    const q = ses.currentQ;
    const picked = ses.picked;
    const done = picked !== undefined;
    return subSwitch + `
      <article class="m-card">
        <div class="m-row-between" style="margin-bottom:8px;">
          <span class="m-ed-pill is-ed2">${ses.idx + 1}/${sanitizeLoopTarget(ses.loopTarget) === 0 ? "♾️" : ses.deck.length} · Bab ${q.item.bab}</span>
          <button type="button" class="m-top-pill" id="btnMobResetKd">Tutup</button>
        </div>
        <div class="m-jp" style="font-size:17px;">${escapeHtml(q.prompt)}</div>
        ${q.sub ? `<div style="font-size:12px;color:var(--color-ink-muted);">${escapeHtml(q.sub)}</div>` : ""}
        <div class="m-opt-list">
          ${q.options.map((opt, idx) => {
            let cls = "m-opt-btn";
            if (done) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-mkd-opt="${idx}" ${done ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt.jp)}</button>`;
          }).join("")}
        </div>
        ${done ? renderMobileExplainBox(q, picked, { showRomaji: false }) : ""}
        ${done ? `<button type="button" class="m-btn-primary" id="btnMobNextKd" style="margin-top:10px;width:100%;">Lanjut →</button>` : ""}
      </article>
    `;
  }

  let _mobCombinedKanjiCache = null;
  const getMobCombinedKanjiCatalog = () => {
    if (_mobCombinedKanjiCache && _mobCombinedKanjiCache.length > 0) return _mobCombinedKanjiCache;
    _mobCombinedKanjiCache = buildCombinedN4KanjiCatalog(allFull, getMobKotobaByBabMap());
    return _mobCombinedKanjiCache;
  };
  const combinedCatalog = getMobCombinedKanjiCatalog();
  const isKotobaDataset = state.kanjiDataset === "kotoba";
  const activeDataset = isKotobaDataset ? combinedCatalog : combinedCatalog.filter((k) => k.isCore !== false);
  const profile = getActiveProfile();
  const scopeKey = `${isKotobaDataset ? "allk_" : ""}${state.kanjiBab === "all" ? "all" : `bab_${state.kanjiBab}`}`;
  const best = profile.kanji?.[scopeKey];
  const krMasteredCount = Object.values(profile.kanjiRead || {}).filter((v) => v?.mastered).length;

  const catFilter = state.kanjiCategory || "all";
  const matchesCat = (k, c) => matchesN4KanjiCategory(k, c);
  const catMeta = [
    { id: "all", label: "Semua" },
    { id: "kerja", label: "⚡ Kerja" },
    { id: "benda", label: "📦 Benda" },
    { id: "sifat", label: "🎨 Sifat" },
    { id: "lain", label: "🧭 Lainnya" },
    { id: "on_only", label: "📖 On-Only" },
    { id: "lintas_bab", label: "🔁 Lintas-Bab" }
  ];
  const catBadgeMap = { kerja: "Kata Kerja", benda: "Kata Benda", sifat: "Kata Sifat", lain: "Lainnya" };
  const babFiltered = activeDataset.filter((k) =>
    state.kanjiBab === "all" ? true : Number(k.bab) === Number(state.kanjiBab) || (Array.isArray(k.babs) && k.babs.includes(Number(state.kanjiBab)))
  );
  const all = babFiltered.filter((k) => matchesCat(k, catFilter));
  const quizPool = filterN4KanjiQuizPool(combinedCatalog, {
    scope: state.kanjiQuizScope,
    babFilter: state.kanjiBab,
    selectedChars: state.kanjiQuizSelected
  }).filter((k) => matchesCat(k, catFilter));

  if (state.kanjiQuiz) {
    const kq = state.kanjiQuiz;
    if (kq.finished) {
      const initTotal = Math.max(1, kq.initialTotal || kq.qs.length);
      const firstTry = kq.firstTryCorrect !== undefined
        ? kq.firstTryCorrect
        : kq.qs.filter((q, i) => kq.answers[i] === q.answer).length;
      const pct = Math.round((firstTry / initTotal) * 100);
      const wrongCount = Array.isArray(kq.wrongItems) ? kq.wrongItems.length : 0;
      const gradCount = Number(kq.graduatedCount) || 0;
      return subSwitch + `
        <article class="m-card">
          <div class="m-ed-row" style="margin-bottom:6px;">
            <span class="m-ed-pill is-ed2">${kq.playMode === "locked" ? "🔒 Uji Terkunci" : "📖 Hafalan"}</span>
            <span class="m-ed-pill is-ed2">${kq.order === "ordered" ? "📋 Urut" : "🔀 Acak"}</span>
          </div>
          <h2>Skor Awal: ${pct}% (${firstTry}/${initTotal})</h2>
          <p>Tersimpan ke profil N4 (${escapeHtml(scopeKey)}).${gradCount > 0 ? ` <strong>${gradCount}</strong> kanji matang (2× benar beruntun).` : ""}</p>
          ${wrongCount > 0 ? `<button type="button" class="m-btn-primary" id="btnMobKjRetryWrong" style="margin-top:10px;width:100%;">🔁 Latih Ulang ${wrongCount} Kanji Salah</button>` : ""}
          <button type="button" class="${wrongCount > 0 ? "m-btn-soft" : "m-btn-primary"}" id="btnMobKjAgain" style="margin-top:8px;width:100%;">Ulangi Kuis Kanji</button>
          <button type="button" class="m-btn-soft" id="btnCloseMobileKanjiQuiz" style="margin-top:8px;width:100%;">Kembali ke Kartu</button>
        </article>
      `;
    }
    const q = kq.qs[kq.idx];
    const res = kq.results?.[kq.idx] || null;
    const picked = res ? res.pickedIdx : kq.answers[kq.idx];
    const done = Boolean(res) || picked !== undefined;
    const isOk = res ? res.ok : picked === q.answer;
    const isInputQ = q.qFormat === "input";
    const isLockedQ = kq.playMode === "locked";
    const promptStr = q.prompt || q.kanji;
    const isSingle = Array.from(String(promptStr || "")).length <= 2;
    const inputPlaceholder = q.mode === "meaning" ? "Ketik arti Indonesia..." : "Ketik Hiragana / Romaji...";
    return subSwitch + `
      <article class="m-card">
        <div class="m-row-between" style="margin-bottom:8px;">
          <span class="m-ed-pill is-ed2">${kq.idx + 1}/${kq.qs.length} · Bab ${q.bab} · ${isLockedQ ? "🔒" : "📖"}${q._retryConfirm ? " 2/2" : q._requeued ? " 🔁" : ""}</span>
          <button type="button" class="m-top-pill" id="btnCloseMobileKanjiQuiz">Tutup</button>
        </div>
        <div style="text-align:center;padding:6px 0;">
          <span class="m-kanji-big" style="font-size:${isSingle ? "60px" : "34px"};">${escapeHtml(promptStr)}</span>
          ${q.sub ? `<div style="font-size:12px;color:var(--color-ink-muted);margin-top:4px;">${escapeHtml(q.sub)}</div>` : ""}
          ${(done || (!isLockedQ && q.speakText)) && q.mode !== "read" ? `<div style="margin-top:6px;"><button type="button" class="m-top-pill" data-mspeak="${escapeHtml(q.speakText || q.kanji)}">🔊</button></div>` : ""}
        </div>
        ${
          isInputQ
            ? `<form id="mKanjiQuizInputForm" style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
                 <input type="text" id="mKanjiQuizTextInput" class="m-input" placeholder="${escapeHtml(inputPlaceholder)}" value="${escapeHtml(done ? (res?.inputText || "") : (state.kanjiQuizInput || ""))}" ${done ? "disabled" : ""} autocomplete="off">
                 <button type="submit" class="m-btn-primary" style="width:100%;" ${done ? "disabled" : ""}>Cek Jawaban</button>
               </form>`
            : `<div class="m-opt-list">
                 ${q.options.map((opt, idx) => {
                   let cls = "m-opt-btn";
                   if (done) {
                     if (idx === q.answer) cls += " is-correct";
                     else if (idx === picked) cls += " is-wrong";
                   }
                   return `<button type="button" class="${cls}" data-mkanji-opt="${idx}" ${done ? "disabled" : ""}>${escapeHtml(opt.text)}</button>`;
                 }).join("")}
               </div>`
        }
        ${done ? `<div class="m-explain"><strong>${isOk ? "✓ Tepat!" : `✕ Jawaban: ${escapeHtml(q.displayAnswer || q.options[q.answer]?.text || "")}`}</strong>${kq.lastRetryMsg ? `<div style="font-weight:700;margin-top:3px;">${escapeHtml(kq.lastRetryMsg)}</div>` : ""}<div style="margin-top:3px;">${renderFuriganaHtml(q.explain)}</div></div><button type="button" class="m-btn-primary" id="btnNextMobileKanjiQuiz" style="margin-top:10px;width:100%;">${kq.idx + 1 < kq.qs.length ? "Soal Berikutnya →" : "Simpan Skor"}</button>` : ""}
      </article>
    `;
  }

  const cards = all.map((k) => {
    const open = state.kanjiRevealed.has(k.id);
    const exArr = Array.isArray(k.examples) ? k.examples : [];
    const rProg = profile.kanjiRead?.[k.kanji];
    const rBadge = rProg?.mastered ? "📖 Hafal" : rProg?.attempts > 0 ? `📖 ${rProg.correct}/${rProg.attempts}` : "";
    const catLbl = k.cat ? catBadgeMap[k.cat] || "" : "";
    const isKjPicked = state.kanjiQuizSelected.includes(k.kanji);
    return `
      <article class="m-card" data-mkanji-toggle="${escapeHtml(k.id)}">
        <div class="m-row-between">
          <span class="m-kanji-big">${escapeHtml(k.kanji)}</span>
          <div class="m-chip-row">
            ${catLbl ? `<span class="m-ed-pill is-ed2">${escapeHtml(catLbl)}</span>` : ""}
            ${rBadge ? `<span class="m-ed-pill is-ed2">${escapeHtml(rBadge)}</span>` : ""}
            <span class="m-ed-pill is-ed2">Bab ${k.bab}${k.isCore === false ? " · Kotoba" : ""}${Number(k.coreBabCount) > 1 ? ` · ${k.coreBabCount}×` : ""} · ${open ? "Tutup" : "Ketuk Arti"}</span>
            ${state.kanjiQuizScope === "custom" ? `<button type="button" class="m-chip ${isKjPicked ? "is-active" : ""}" data-mkj-pick="${escapeHtml(k.kanji)}">${isKjPicked ? "✓" : "+"}</button>` : ""}
            <button type="button" class="m-chip" data-mwrite-word="${escapeHtml(k.kanji)}" data-mwrite-bab="${k.bab}">✍️</button>
          </div>
        </div>
        ${
          open
            ? `<div style="margin-top:8px;">
                <div style="font-weight:700;">${escapeHtml(k.arti || "")}</div>
                <div class="romaji" style="display:block;">${k.on || k.kun ? `On: ${escapeHtml(k.on || "—")} · Kun: ${escapeHtml(k.kun || "—")}` : `Kata utama: ${escapeHtml(k.primaryWord || "")} (${escapeHtml(k.primaryReading || "—")})`}</div>
                ${exArr.map((ex) => `<div class="m-preview-box" style="margin-top:6px;"><div class="m-row-between"><div class="m-jp" style="font-size:16px;">${renderFuriganaHtml(ex.jp)}</div><button type="button" class="m-top-pill" data-mspeak="${escapeHtml(ex.jp)}">🔊</button></div>${ex.romaji ? `<div class="romaji">${escapeHtml(ex.romaji)}</div>` : ""}<div style="font-size:12.5px;color:var(--color-ink-muted);">${escapeHtml(ex.arti || "")}</div></div>`).join("")}
              </div>`
            : ""
        }
      </article>
    `;
  }).join("");

  const kqQtyLabel = state.kanjiQuizCount === "all" ? quizPool.length : Math.min(Number(state.kanjiQuizCount) || 10, quizPool.length);
  return subSwitch + `
    <article class="m-card" style="display:flex;flex-direction:column;gap:8px;">
      <div class="m-ed-row">
        <span class="m-ed-pill is-ed2">📖 ${krMasteredCount} Kanji Hafal Baca</span>
        ${best ? `<span class="m-ed-pill is-ed2">Terbaik: ${best.bestPct}%</span>` : ""}
      </div>
      <div class="m-chip-row">
        <button type="button" class="m-chip ${!isKotobaDataset ? "is-active" : ""}" data-mkanji-ds="dek">250 Inti N4</button>
        <button type="button" class="m-chip ${isKotobaDataset ? "is-active" : ""}" data-mkanji-ds="kotoba">Semua Kotoba (${combinedCatalog.length})</button>
      </div>
      <div class="m-chip-row">
        ${catMeta.map((c) => {
          const cnt = babFiltered.filter((k) => matchesCat(k, c.id)).length;
          return `<button type="button" class="m-chip ${catFilter === c.id ? "is-active" : ""}" data-mkanji-cat="${c.id}">${escapeHtml(c.label)} (${cnt})</button>`;
        }).join("")}
      </div>
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.kanjiQuizScope === "core" ? "is-active" : ""}" data-mkj-scope="core">🎯 Core Only</button>
        <button type="button" class="m-chip ${state.kanjiQuizScope === "all" ? "is-active" : ""}" data-mkj-scope="all">📚 Semua Kotoba</button>
        <button type="button" class="m-chip ${state.kanjiQuizScope === "custom" ? "is-active" : ""}" data-mkj-scope="custom">✅ Manual (${state.kanjiQuizSelected.length})</button>
      </div>
      <div class="m-chip-row">
        <button type="button" class="m-chip ${state.kanjiQuizPlayMode === "hafalan" ? "is-active" : ""}" data-mkj-pmode="hafalan">📖 Hafalan 2×</button>
        <button type="button" class="m-chip ${state.kanjiQuizPlayMode === "locked" ? "is-active" : ""}" data-mkj-pmode="locked">🔒 Terkunci</button>
        <button type="button" class="m-chip ${state.kanjiQuizFormat === "mcq" ? "is-active" : ""}" data-mkj-fmt="mcq">🔤 ABCD</button>
        <button type="button" class="m-chip ${state.kanjiQuizFormat === "input" ? "is-active" : ""}" data-mkj-fmt="input">⌨️ Isian</button>
        <button type="button" class="m-chip ${state.kanjiQuizFormat === "mix" ? "is-active" : ""}" data-mkj-fmt="mix">🔀 Campur</button>
        <button type="button" class="m-chip ${state.kanjiQuizOrder === "ordered" ? "is-active" : ""}" data-mkj-order="ordered">📋 Urut</button>
        <button type="button" class="m-chip ${state.kanjiQuizOrder === "shuffle" ? "is-active" : ""}" data-mkj-order="shuffle">🔀 Acak</button>
        <button type="button" class="m-chip ${state.kanjiQuizDistractorMode === "pool_first" ? "is-active" : ""}" data-mkj-dist="pool_first">🎯 Pool</button>
        <button type="button" class="m-chip ${state.kanjiQuizDistractorMode === "catalog" ? "is-active" : ""}" data-mkj-dist="catalog">🌐 Katalog</button>
      </div>
      <div class="m-row-between">
        <select id="mSelKanjiQuizBab" class="m-select" aria-label="Filter Bab Kanji & Kuis">
          <option value="all">Semua Bab 26–50 (${quizPool.length})</option>
          ${babOptionsHtml(state.kanjiBab === "all" ? -1 : state.kanjiBab)}
        </select>
      </div>
      <div class="m-chip-row">
        ${[["mix", "🔀 Campur"], ["read", "📖 Bacaan"], ["meaning", "🇮🇩 Arti"], ["jukugo", "🧩 Jukugo"]].map(([m, lbl]) => `<button type="button" class="m-chip ${state.kanjiQuizMode === m ? "is-active" : ""}" data-mkanji-qmode="${m}">${lbl}</button>`).join("")}
      </div>
      <div class="m-chip-row">
        ${[[10, "10 Soal"], [15, "15 Soal"], [20, "20 Soal"], ["all", `Semua (${quizPool.length})`]].map(([c, lbl]) => `<button type="button" class="m-chip ${String(state.kanjiQuizCount) === String(c) ? "is-active" : ""}" data-mkanji-qcount="${c}">${lbl}</button>`).join("")}
      </div>
      <button type="button" class="m-btn-primary" id="btnStartMobileKanjiQuiz" style="width:100%;" ${quizPool.length === 0 ? "disabled" : ""}>📝 Mulai Kuis Kanji (${kqQtyLabel} Soal)</button>
    </article>
    ${cards}
  `;
}

function commitMobileFlashGrade(isKnown) {
  if (!state.flashSession || state.flashSession.finished) return;
  state.flashSession = gradeFlashcard(state.flashSession, Boolean(isKnown));
  if (state.flashSession.finished) {
    const prof = getActiveProfile();
    prof.kotoba.masteredIds = [...new Set([...(prof.kotoba.masteredIds || []), ...state.flashSession.masteredIds])];
    prof.kotoba.reviewIds = [...new Set(state.flashSession.reviewIds)];
    showQuotaBanner(persistProfileStore(window.localStorage, state.store));
  }
  renderTab();
}

function attachMobileFlashSwipe(cardEl) {
  if (!cardEl || cardEl.dataset.swipeBound === "1") return;
  cardEl.dataset.swipeBound = "1";
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastTime = 0;
  let vx = 0;
  let dragging = false;
  let lockedHorizontal = false;
  let pid = null;
  const okStamp = cardEl.querySelector(".m-stamp-ok");
  const agStamp = cardEl.querySelector(".m-stamp-again");

  cardEl.addEventListener("pointerdown", (e) => {
    if (e.target && e.target.closest && e.target.closest("button")) return;
    pid = e.pointerId;
    startX = lastX = e.clientX;
    startY = e.clientY;
    lastTime = Date.now();
    vx = 0;
    dragging = true;
    lockedHorizontal = false;
    if (typeof cardEl.setPointerCapture === "function") {
      try { cardEl.setPointerCapture(e.pointerId); } catch {}
    }
  });

  cardEl.addEventListener("pointermove", (e) => {
    if (!dragging || e.pointerId !== pid) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!lockedHorizontal) {
      if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.15) {
        dragging = false;
        return;
      }
      lockedHorizontal = true;
      cardEl.classList.add("is-dragging");
    }
    const now = Date.now();
    const dt = Math.max(1, now - lastTime);
    vx = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastTime = now;
    cardEl.style.transform = `translate3d(${dx}px, ${dy * 0.14}px, 0) rotate(${dx * 0.045}deg)`;
    const s = Math.min(1, Math.abs(dx) / 95);
    if (okStamp) okStamp.style.opacity = dx > 12 ? String(s) : "0";
    if (agStamp) agStamp.style.opacity = dx < -12 ? String(s) : "0";
  });

  const end = (e) => {
    if (!dragging || e.pointerId !== pid) return;
    dragging = false;
    cardEl.classList.remove("is-dragging");
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!lockedHorizontal && Math.hypot(dx, dy) < 10) {
      if (state.flashSession && !state.flashSession.finished) {
        state.flashSession.flipped = !state.flashSession.flipped;
        renderTab();
      }
      return;
    }
    if (dx > 82 || vx > 0.55) {
      cardEl.style.transform = "translate3d(130%, 24px, 0) rotate(14deg)";
      cardEl.style.opacity = "0";
      setTimeout(() => commitMobileFlashGrade(true), 170);
    } else if (dx < -82 || vx < -0.55) {
      cardEl.style.transform = "translate3d(-130%, 24px, 0) rotate(-14deg)";
      cardEl.style.opacity = "0";
      setTimeout(() => commitMobileFlashGrade(false), 170);
    } else {
      cardEl.style.transform = "";
      if (okStamp) okStamp.style.opacity = "0";
      if (agStamp) agStamp.style.opacity = "0";
    }
  };

  cardEl.addEventListener("pointerup", end);
  cardEl.addEventListener("pointercancel", end);
}

function renderTab() {
  syncRoute();
  const main = $("mApp");
  if (!main) return;
  if (state.tab === "kotoba") main.innerHTML = renderKotobaTab();
  else if (state.tab === "kquiz") main.innerHTML = renderKotobaQuizTab();
  else if (state.tab === "mquiz") main.innerHTML = renderModuleQuizTab();
  else if (state.tab === "kaiwa") main.innerHTML = renderKaiwaTab();
  else if (state.tab === "choukai") main.innerHTML = renderMobChoukaiTab();
  else if (state.tab === "refs") main.innerHTML = renderRefsTab();
  else if (state.tab === "kanji") main.innerHTML = renderKanjiTab();
  if (state.tab === "kotoba" && state.kotobaMode === "flash" && state.flashSession && !state.flashSession.finished) {
    attachMobileFlashSwipe($("mobileFlashCard"));
  }
  if (state.tab === "kanji" && state.kanjiSubMode === "write" && state.kanjiWriteSession && !state.kanjiWriteSession.finished) {
    mountMobileKanjiWriter(false);
  }
}

function switchTab(nextTab) {
  if (!isMobileTabAllowed(nextTab) && nextTab !== "choukai") return;
  stopSpeech();
  state.tab = nextTab;
  syncChrome();
  renderTab();
}

function goPcDesktop() {
  const device = detectDeviceProfile();
  if (!canSwitchToDesktop(device)) return;
  stopSpeech();
  try {
    window.localStorage.setItem("mnn_n4_ui_mode", "desktop");
  } catch {
    // ignore
  }
  try {
    navigator.serviceWorker?.getRegistration?.()?.then((reg) => reg?.update()).catch(() => {});
  } catch {
    // ignore
  }
  window.location.replace("../?mode=desktop" + (window.location.hash || ""));
}

function bindEvents() {
  $("mTabbar")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-mtab]");
    if (!btn) return;
    switchTab(btn.getAttribute("data-mtab"));
  });

  $("btnMobTheme")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    syncChrome();
    showQuotaBanner(persistTheme(window.localStorage, state.theme));
  });

  $("btnMobReadingAid")?.addEventListener("click", () => {
    const idx = READING_AID_MODES.indexOf(state.prefs.readingAid);
    state.prefs.readingAid = READING_AID_MODES[(idx + 1) % READING_AID_MODES.length];
    syncChrome();
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    renderTab();
  });

  $("btnMobLegacyEdition")?.addEventListener("click", () => {
    state.prefs.includeLegacyEdition = !state.prefs.includeLegacyEdition;
    syncChrome();
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    renderTab();
  });

  $("btnMobPcMode")?.addEventListener("click", goPcDesktop);
  $("btnBannerGoPc")?.addEventListener("click", goPcDesktop);
  $("btnMobN3N2Soon")?.addEventListener("click", () => {
    const hint = $("mSoonHint");
    if (!hint) return;
    if (!hint.hidden) {
      hint.hidden = true;
      return;
    }
    hint.hidden = false;
    hint.innerHTML = `<span>🚧 Materi lanjutan <strong>JLPT N3 &amp; N2</strong> sedang dalam persiapan (Coming Soon)!</span><button type="button" class="m-top-pill" id="btnDismissSoonHint">Tutup</button>`;
    $("btnDismissSoonHint")?.addEventListener("click", () => {
      hint.hidden = true;
    });
  });

  $("mApp")?.addEventListener("change", async (e) => {
    if (e.target.id === "mImportJsonInput") {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const validated = validateImportPayload(parsed);
        if (!validated.ok) {
          state.backupMsg = validated.error || "File backup JSON tidak valid.";
          state.backupMsgErr = true;
          renderTab();
          return;
        }
        const imported = validated.profile;
        const newId = imported.id && !state.store.profiles[imported.id] ? imported.id : generateProfileId();
        imported.id = newId;
        state.store.profiles[newId] = imported;
        state.store.activeId = newId;
        if (validated.prefs) {
          state.prefs = validated.prefs;
          showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
          syncChrome();
        }
        state.flashSession = null;
        state.kquiz = null;
        state.mquiz = null;
        state.kanjiQuiz = null;
        state.kaiwaQuiz = null;
        state.choukaiSession = null;
        state.backupMsg = `✅ Profil "${imported.name}" berhasil diimpor dari Backup JSON v1.`;
        state.backupMsgErr = false;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderTab();
      } catch {
        state.backupMsg = "Gagal membaca JSON: pastikan file berformat Backup JSON v1 yang utuh.";
        state.backupMsgErr = true;
        renderTab();
      }
      return;
    }
    if (e.target.id === "mSelectBab") {
      stopSpeech();
      state.bab = Number(e.target.value) || BAB_RANGE.MIN;
      state.flashSession = null;
      state.kquiz = null;
      state.mquiz = null;
      state.kaiwaQuiz = null;
      state.choukaiSession = null;
      state.kotobaShowLegacy = false;
      state.kotobaSearch = "";
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      state.kotobaShuffledOrder = null;
      state.kotobaTableRevealed = {};
      renderTab();
    } else if (e.target.id === "mSelectQuizLimit") {
      state.mquizLimit = Number(e.target.value) || 10;
    } else if (e.target.id === "mSelectKanjiBab" || e.target.id === "mSelKanjiQuizBab") {
      state.kanjiBab = e.target.value;
      state.kanjiQuiz = null;
      renderTab();
    } else if (e.target.id === "mSelectKwCoreBab") {
      clearMobileKanjiWriteAutoNextTimer();
      state.kanjiWriteCoreBab = e.target.value === "all" ? "all" : Number(e.target.value) || "all";
      state.kanjiWriteSession = null;
      renderTab();
    } else if (e.target.id === "chkMobKwAutoNext") {
      state.kanjiWriteAutoNext = Boolean(e.target.checked);
    } else if (e.target.id === "mSelectWave") {
      state.kotobaWave = e.target.value;
    } else if (e.target.id === "mSelectKQuizScope") {
      state.kquizScope = e.target.value;
      state.kquizError = "";
      renderTab();
    } else if (e.target.id === "mSelectKQuizMode") {
      state.kquizMode = ["mcq", "recall", "mixed"].includes(e.target.value) ? e.target.value : "mcq";
      if (state.kquizMode === "recall" && state.kquizDir === "emoji") {
        state.kquizDir = state.prefs.kotobaRecallDir || "id2jp";
      }
      if (state.kquizMode !== "recall" && state.kquizCount === "all") {
        state.kquizCount = 10;
      }
      state.kquizError = "";
      renderTab();
    } else if (e.target.id === "mSelectKQuizDir") {
      state.kquizDir = ["jp2id", "id2jp", "mix", "emoji"].includes(e.target.value) ? e.target.value : "jp2id";
      if (state.kquizDir !== "emoji") {
        state.prefs.kotobaRecallDir = state.kquizDir;
        savePrefs();
      }
      state.kquizError = "";
      renderTab();
    } else if (e.target.id === "mInputKQuizCount") {
      state.kquizCount = clampKotobaQuizCount(e.target.value);
      state.kquizError = "";
      e.target.value = String(state.kquizCount);
      renderTab();
    } else if (e.target.id === "mSelectKaiwaMute") {
      state.kaiwaMuteGender = e.target.value;
    } else if (e.target.id === "mSelectKaiwaRate" || e.target.id === "mSelectChoukaiRate") {
      state.prefs.speechRate = Number(e.target.value) || 1.0;
      savePrefs();
    } else if (e.target.id === "mSelectKaiwaSituasi") {
      stopSpeech();
      state.kaiwaSituasiIdx = Math.max(0, Number(e.target.value) || 0);
      state.kaiwaQuiz = null;
      renderTab();
    }
  });

  $("mApp")?.addEventListener("input", (e) => {
    if (e.target.id === "mSearchKotoba") {
      state.kotobaSearch = e.target.value;
      state.kotobaFocusId = "";
      state.kotobaGridPage = 0;
      renderTab();
      const inp = $("mSearchKotoba");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "mInputCheatSearch") {
      state.cheatMasterQuery = e.target.value;
      renderTab();
      const inp = $("mInputCheatSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "mSearchRefs") {
      state.refSearch = e.target.value;
      renderTab();
      const inp = $("mSearchRefs");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "mInputRecallAnswer" && state.kquiz) {
      const cur = state.kquiz.qs?.[state.kquiz.idx];
      let val = e.target.value;
      if (
        !state.kquiz.isExam &&
        state.prefs?.kotobaRecallAutoIme &&
        cur?.dir === "id2jp" &&
        !e.isComposing
      ) {
        const converted = convertLiveRomajiInput(val);
        if (converted !== val) {
          val = converted;
          e.target.value = val;
        }
      }
      state.kquiz.recallDraft = val;
    } else if (e.target.id === "mInputCopyLock" && state.kquiz) {
      const cur = state.kquiz.qs?.[state.kquiz.idx];
      let val = e.target.value;
      if (
        !state.kquiz.isExam &&
        state.prefs?.kotobaRecallAutoIme &&
        cur?.dir === "id2jp" &&
        !e.isComposing
      ) {
        const converted = convertLiveRomajiInput(val);
        if (converted !== val) {
          val = converted;
          e.target.value = val;
        }
      }
      state.kquiz.copyLockDraft = val;
      state.kquiz.copyLockError = "";
    }
  });

  $("mApp")?.addEventListener("submit", (e) => {
    if (e.target.id === "mKanjiQuizInputForm" && state.kanjiQuiz && !state.kanjiQuiz.finished) {
      e.preventDefault();
      const kq = state.kanjiQuiz;
      if (kq.results?.[kq.idx]) return;
      const val = $("mKanjiQuizTextInput")?.value || "";
      state.kanjiQuizInput = val;
      const curQ = kq.qs[kq.idx];
      submitMobileKanjiQuizAnswer(isN4KanjiQuizInputCorrect(curQ, val), { inputText: val });
    }
  });

  $("mApp")?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.isComposing) return;
    if (
      e.target.id === "mInputRecallAnswer" &&
      state.kquiz &&
      !state.kquiz.finished &&
      !state.kquiz.results[state.kquiz.idx]
    ) {
      e.preventDefault();
      submitMobileKotobaRecall();
    } else if (e.target.id === "mInputCopyLock" && state.kquiz && !state.kquiz.finished) {
      e.preventDefault();
      verifyMobileKotobaCopyLock();
    }
  });

  $("mApp")?.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-mspeak]");
    if (speakBtn) {
      speakJa(speakBtn.getAttribute("data-mspeak"));
      return;
    }
    const kLineBtn = e.target.closest("[data-mspeak-kidx]");
    if (kLineBtn) {
      const i = Number(kLineBtn.getAttribute("data-mspeak-kidx"));
      const line = getMobileKaiwa(state.bab)?.lines?.[i];
      if (line) speakJa(line, { gender: line.gender || "neutral" });
      return;
    }
    const mkStyleBtn = e.target.closest("[data-mkstyle]");
    if (mkStyleBtn) {
      stopSpeech();
      const v = mkStyleBtn.getAttribute("data-mkstyle");
      state.kaiwaStyle = v === "casual" || v === "situasi" ? v : "formal";
      state.kaiwaQuiz = null;
      renderTab();
      return;
    }
    const mkSitFilterBtn = e.target.closest("[data-mksit-filter]");
    if (mkSitFilterBtn) {
      stopSpeech();
      const flt = mkSitFilterBtn.getAttribute("data-mksit-filter");
      state.kaiwaSituasiFilter = flt === "formal" || flt === "casual" ? flt : "all";
      const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      const curItem = list[state.kaiwaSituasiIdx || 0];
      if (state.kaiwaSituasiFilter !== "all" && curItem && (curItem.register || "formal") !== state.kaiwaSituasiFilter) {
        const firstIdx = list.findIndex((s) => (s.register || "formal") === state.kaiwaSituasiFilter);
        if (firstIdx >= 0) state.kaiwaSituasiIdx = firstIdx;
      }
      state.kaiwaQuiz = null;
      renderTab();
      return;
    }
    const mkCasExBtn = e.target.closest("[data-mkcasual-extra]");
    if (mkCasExBtn) {
      stopSpeech();
      const raw = mkCasExBtn.getAttribute("data-mkcasual-extra");
      state.kaiwaCasualExtraIdx = raw === "" ? null : Math.max(0, Number(raw) || 0);
      state.kaiwaQuiz = null;
      renderTab();
      return;
    }
    const mckSesBtn = e.target.closest("[data-mckses]");
    if (mckSesBtn) {
      stopSpeech();
      state.choukaiSessionNo = Number(mckSesBtn.getAttribute("data-mckses")) || 1;
      state.choukaiSession = null;
      renderTab();
      return;
    }
    const mWeakBtn = e.target.closest("[data-mweak-bab]");
    if (mWeakBtn) {
      const wb = Number(mWeakBtn.getAttribute("data-mweak-bab")) || BAB_RANGE.MIN;
      const wt = mWeakBtn.getAttribute("data-mweak-tab") || "mquiz";
      const wk = mWeakBtn.getAttribute("data-mweak-kind") || "";
      setBabRoute(wb);
      if (wk === "choukai") switchTab("choukai");
      else switchTab(isMobileTabAllowed(wt) || wt === "choukai" ? wt : "kotoba");
      return;
    }
    const mchSpeak = e.target.closest("[data-mchoukai-speak]");
    if (mchSpeak && state.choukaiSession) {
      const li = Number(mchSpeak.getAttribute("data-mchoukai-speak"));
      const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
      const line = q?.audioLines?.[li];
      if (line) speakJa(line, { gender: line.gender || "neutral", slot: Number(line.slot) || 0 });
      return;
    }
    const mChReplay = e.target.closest("[data-mchoukai-replay-q]");
    if (mChReplay && state.choukaiSession) {
      const qi = Number(mChReplay.getAttribute("data-mchoukai-replay-q"));
      const rq = state.choukaiSession.questions?.[qi];
      if (rq) playMobileChoukaiQuestion(rq);
      return;
    }
    const mchOpt = e.target.closest("[data-mch-opt]");
    if (mchOpt && state.choukaiSession && !state.choukaiSession.finished) {
      const ses = state.choukaiSession;
      if (ses.answers[ses.idx] === undefined) {
        ses.answers[ses.idx] = Number(mchOpt.getAttribute("data-mch-opt"));
        stopSpeech();
        renderTab();
      }
      return;
    }
    const mcheatTblBtn = e.target.closest("[data-mcheat-tbl]");
    if (mcheatTblBtn) {
      state.cheatMasterTableIdx = mcheatTblBtn.getAttribute("data-mcheat-tbl") || "all";
      renderTab();
      return;
    }
    const mrefSubBtn = e.target.closest("[data-mref-sub]");
    if (mrefSubBtn) {
      state.refSubView = mrefSubBtn.getAttribute("data-mref-sub") || "list";
      state.refQuiz = null;
      renderTab();
      return;
    }
    const mmensBtn = e.target.closest("[data-mmensetsu-done]");
    if (mmensBtn) {
      const mid = mmensBtn.getAttribute("data-mmensetsu-done");
      const prof = getActiveProfile();
      prof.mensetsu = prof.mensetsu || { practicedIds: [] };
      const set = new Set(prof.mensetsu.practicedIds || []);
      if (set.has(mid)) set.delete(mid);
      else set.add(mid);
      prof.mensetsu.practicedIds = [...set];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
      return;
    }
    if (e.target.closest("#btnMobKotobaGlobal")) {
      state.kotobaSearchGlobal = !state.kotobaSearchGlobal;
      state.kotobaGridPage = 0;
      renderTab();
      return;
    }
    if (e.target.closest("#btnMobEnableGlobalSearch")) {
      state.kotobaSearchGlobal = true;
      state.kotobaGridPage = 0;
      renderTab();
      return;
    }
    const mkDirBtn = e.target.closest("[data-mksearch-dir]");
    if (mkDirBtn) {
      state.kotobaSearchDir = sanitizeKotobaSearchDir(mkDirBtn.getAttribute("data-mksearch-dir"));
      state.kotobaGridPage = 0;
      renderTab();
      return;
    }
    const mkpoolBtn = e.target.closest("[data-mkpool]");
    if (mkpoolBtn) {
      state.kotobaPoolFilter = sanitizeKotobaPoolFilter(mkpoolBtn.getAttribute("data-mkpool"));
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      state.flashSession = null;
      renderTab();
      return;
    }
    const mkBatchBtn = e.target.closest("[data-mkbatch]");
    if (mkBatchBtn) {
      const b = mkBatchBtn.getAttribute("data-mkbatch");
      state.kotobaBatchSize = ["5", "10", "15", "all"].includes(b) ? b : "10";
      state.prefs.kotobaBatchByScope = state.prefs.kotobaBatchByScope || {};
      state.prefs.kotobaBatchByScope[`bab_${state.bab}`] = state.kotobaBatchSize;
      savePrefs();
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      renderTab();
      return;
    }
    const mkDirBtn = e.target.closest("[data-mkflip-dir]");
    if (mkDirBtn) {
      state.kotobaFlipDir = mkDirBtn.getAttribute("data-mkflip-dir") === "id2jp" ? "id2jp" : "jp2id";
      state.kotobaFlippedMap = {};
      renderTab();
      return;
    }
    const mkRomBtn = e.target.closest("[data-mkromaji]");
    if (mkRomBtn) {
      const m = mkRomBtn.getAttribute("data-mkromaji");
      state.kotobaRomajiMode = m === "off" || m === "back" ? m : "on";
      state.prefs.kotobaRomajiMode = state.kotobaRomajiMode;
      savePrefs();
      renderTab();
      return;
    }
    const mkFlipCard = e.target.closest("[data-mkcard-flip]");
    if (mkFlipCard) {
      const wid = mkFlipCard.getAttribute("data-mkcard-flip");
      state.kotobaFlippedMap[wid] = !state.kotobaFlippedMap[wid];
      if (state.kotobaAutoAudio && state.kotobaFlippedMap[wid]) {
        const found = getKotobaRaw(state.bab).find((w) => w.id === wid);
        if (found) speakJa(found.kanji || found.kana);
      }
      renderTab();
      return;
    }
    const mktRow = e.target.closest("[data-mktable-reveal]");
    if (mktRow && state.kotobaTableHideMeaning && !e.target.closest("button, a, input, select")) {
      const wid = mktRow.getAttribute("data-mktable-reveal");
      state.kotobaTableRevealed[wid] = !state.kotobaTableRevealed[wid];
      renderTab();
      return;
    }
    const mkmBtn = e.target.closest("[data-mkm-toggle]");
    if (mkmBtn) {
      const wid = mkmBtn.getAttribute("data-mkm-toggle");
      const prof = getActiveProfile();
      prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
      const mSet = new Set(prof.kotoba.masteredIds || []);
      const rSet = new Set(prof.kotoba.reviewIds || []);
      if (mSet.has(wid)) mSet.delete(wid);
      else {
        mSet.add(wid);
        rSet.delete(wid);
      }
      prof.kotoba.masteredIds = [...mSet];
      prof.kotoba.reviewIds = [...rSet];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
      return;
    }
    const mkrBtn = e.target.closest("[data-mkr-toggle]");
    if (mkrBtn) {
      const wid = mkrBtn.getAttribute("data-mkr-toggle");
      const prof = getActiveProfile();
      prof.kotoba = prof.kotoba || { masteredIds: [], reviewIds: [], chapterScores: {}, totalPlayed: 0, bestStreak: 0 };
      const rSet = new Set(prof.kotoba.reviewIds || []);
      if (rSet.has(wid)) rSet.delete(wid);
      else rSet.add(wid);
      prof.kotoba.reviewIds = [...rSet];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
      return;
    }
    const mWriteBtn = e.target.closest("[data-mwrite-word]");
    if (mWriteBtn) {
      const chars = extractKanjiChars(mWriteBtn.getAttribute("data-mwrite-word") || "");
      const babNum = Number(mWriteBtn.getAttribute("data-mwrite-bab")) || state.bab;
      if (chars.length > 0) {
        clearMobileKanjiWriteAutoNextTimer();
        state.kanjiWriteMode = "per_bab";
        const allK = [...(window.MNN_N4_KANJI || []), ...getMobileKanjiWritePool("kotoba", [babNum])];
        const items = chars.map((ch) => allK.find((k) => k.kanji === ch) || { id: `mkw_${ch}`, kanji: ch, bab: babNum, arti: "Kanji N4" });
        state.kanjiSubMode = "write";
        state.kanjiWriteSelected = chars;
        state.kanjiWriteBabs = [babNum];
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
        switchTab("kanji");
      }
      return;
    }
    const mkSubBtn = e.target.closest("[data-mkanji-sub]");
    if (mkSubBtn) {
      state.kanjiSubMode = mkSubBtn.getAttribute("data-mkanji-sub") || "cards";
      if (state.kanjiSubMode === "write") {
        state.kanjiWriteStatus = "";
        ensureKanjiWriterAssets({ basePath: ".." })
          .then(() => {
            if (state.tab === "kanji" && state.kanjiSubMode === "write" && !state.kanjiWriteSession) renderTab();
          })
          .catch((err) => {
            state.kanjiWriteStatus = `Gagal memuat aset tulis: ${err?.message || "Unknown"}`;
            if (state.tab === "kanji" && state.kanjiSubMode === "write") renderTab();
          });
      }
      renderTab();
      return;
    }
    const mkwMode = e.target.closest("[data-mkw-mode]");
    if (mkwMode) {
      clearMobileKanjiWriteAutoNextTimer();
      state.kanjiWriteMode = mkwMode.getAttribute("data-mkw-mode") === "per_bab" ? "per_bab" : "core_playlist";
      state.kanjiWriteSelected = [];
      state.kanjiWriteSession = null;
      state.kanjiWriteStatus = "";
      ensureKanjiWriterAssets({ basePath: ".." })
        .then(() => {
          if (state.tab === "kanji" && state.kanjiSubMode === "write") renderTab();
        })
        .catch(() => {});
      renderTab();
      return;
    }
    const mkwDs = e.target.closest("[data-mkw-ds]");
    if (mkwDs) {
      state.kanjiWriteDataset = mkwDs.getAttribute("data-mkw-ds") === "kotoba" ? "kotoba" : "dek";
      state.kanjiWriteSelected = [];
      state.kanjiWriteSession = null;
      state.kanjiWriteStatus = "";
      ensureKanjiWriterAssets({ basePath: ".." })
        .then(() => {
          if (state.tab === "kanji" && state.kanjiSubMode === "write") renderTab();
        })
        .catch((err) => {
          state.kanjiWriteStatus = `Gagal memuat aset tulis: ${err?.message || "Unknown"}`;
          if (state.tab === "kanji" && state.kanjiSubMode === "write") renderTab();
        });
      renderTab();
      return;
    }
    const mkwLen = e.target.closest("[data-mkw-len]");
    if (mkwLen) {
      state.kanjiWriteLeniency = Number(mkwLen.getAttribute("data-mkw-len")) || 1.3;
      renderTab();
      return;
    }
    const mkwChar = e.target.closest("[data-mkw-char]");
    if (mkwChar) {
      const ch = mkwChar.getAttribute("data-mkw-char");
      const set = new Set(state.kanjiWriteSelected || []);
      if (set.has(ch)) set.delete(ch);
      else set.add(ch);
      state.kanjiWriteSelected = [...set];
      renderTab();
      return;
    }
    const mMensCat = e.target.closest("[data-mmensetsu-cat]");
    if (mMensCat) {
      state.mensetsuCategory = mMensCat.getAttribute("data-mmensetsu-cat") || "all";
      renderTab();
      return;
    }
    const mkwPm = e.target.closest("[data-mkw-pm]");
    if (mkwPm) {
      state.kanjiWritePracticeMode = mkwPm.getAttribute("data-mkw-pm") === "test" ? "test" : "hafalan";
      renderTab();
      return;
    }
    const mkwBp = e.target.closest("[data-mkw-bpreset]");
    if (mkwBp) {
      const p = mkwBp.getAttribute("data-mkw-bpreset");
      if (p === "all") state.kanjiWriteBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else {
        const [a, b] = p.split("-").map(Number);
        state.kanjiWriteBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
      }
      state.kanjiWriteSelected = [];
      renderTab();
      return;
    }
    const mkwLoop = e.target.closest("[data-mkw-loop]");
    if (mkwLoop) {
      state.kanjiWriteLoop = sanitizeLoopTarget(mkwLoop.getAttribute("data-mkw-loop"));
      renderTab();
      return;
    }
    const mkwOrder = e.target.closest("[data-mkw-order]");
    if (mkwOrder) {
      state.kanjiWriteOrder = mkwOrder.getAttribute("data-mkw-order") === "shuffle" ? "shuffle" : "ordered";
      renderTab();
      return;
    }
    const mkwCoreCat = e.target.closest("[data-mkw-core-cat]");
    if (mkwCoreCat) {
      state.kanjiWriteCoreCat = mkwCoreCat.getAttribute("data-mkw-core-cat") || "all";
      state.kanjiWriteSession = null;
      state.kanjiWriteStatus = "";
      renderTab();
      return;
    }
    const mkwCoreStart = e.target.closest("[data-mkw-core-start-idx]");
    if (mkwCoreStart) {
      const startIdx = Math.max(0, Number(mkwCoreStart.getAttribute("data-mkw-core-start-idx")) || 0);
      const pool = getMobileKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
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
        renderTab();
      }
      return;
    }
    const mkwJump = e.target.closest("[data-mkw-jump-idx]");
    if (mkwJump && state.kanjiWriteSession && state.kanjiWriteSession.practiceMode !== "test") {
      clearMobileKanjiWriteAutoNextTimer();
      const targetIdx = Math.max(0, Math.min(state.kanjiWriteSession.deck.length - 1, Number(mkwJump.getAttribute("data-mkw-jump-idx")) || 0));
      state.kanjiWriteSession.idx = targetIdx;
      state.kanjiWriteSession.charCompleted = false;
      state.kanjiWriteSession.mistakes = 0;
      state.kanjiWriteStatus = "";
      renderTab();
      return;
    }
    const mkjPmode = e.target.closest("[data-mkj-pmode]");
    if (mkjPmode) {
      state.kanjiQuizPlayMode = mkjPmode.getAttribute("data-mkj-pmode") === "locked" ? "locked" : "hafalan";
      renderTab();
      return;
    }
    const mkjOrder = e.target.closest("[data-mkj-order]");
    if (mkjOrder) {
      state.kanjiQuizOrder = mkjOrder.getAttribute("data-mkj-order") === "ordered" ? "ordered" : "shuffle";
      renderTab();
      return;
    }
    const mkjDist = e.target.closest("[data-mkj-dist]");
    if (mkjDist) {
      state.kanjiQuizDistractorMode = mkjDist.getAttribute("data-mkj-dist") === "catalog" ? "catalog" : "pool_first";
      renderTab();
      return;
    }
    const mkjFmt = e.target.closest("[data-mkj-fmt]");
    if (mkjFmt) {
      const f = mkjFmt.getAttribute("data-mkj-fmt");
      state.kanjiQuizFormat = ["mcq", "input", "mix"].includes(f) ? f : "mcq";
      renderTab();
      return;
    }
    const mkdOrder = e.target.closest("[data-mkd-order]");
    if (mkdOrder) {
      state.kanjiDrillOrder = mkdOrder.getAttribute("data-mkd-order") === "shuffle" ? "shuffle" : "ordered";
      renderTab();
      return;
    }
    const mkdMode = e.target.closest("[data-mkd-mode]");
    if (mkdMode) {
      state.kanjiDrillMode = mkdMode.getAttribute("data-mkd-mode") || "kanji2arti";
      renderTab();
      return;
    }
    const mkdBp = e.target.closest("[data-mkd-bp]");
    if (mkdBp) {
      const p = mkdBp.getAttribute("data-mkd-bp");
      if (p === "all") state.kanjiDrillBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else {
        const [a, b] = p.split("-").map(Number);
        state.kanjiDrillBabs = Array.from({ length: b - a + 1 }, (_, i) => a + i);
      }
      renderTab();
      return;
    }
    const mkdLoop = e.target.closest("[data-mkd-loop]");
    if (mkdLoop) {
      state.kanjiDrillLoop = sanitizeLoopTarget(mkdLoop.getAttribute("data-mkd-loop"));
      renderTab();
      return;
    }
    const mkdOpt = e.target.closest("[data-mkd-opt]");
    if (mkdOpt && state.kanjiDrillSession && !state.kanjiDrillSession.finished) {
      const ses = state.kanjiDrillSession;
      if (ses.picked === undefined) {
        ses.picked = Number(mkdOpt.getAttribute("data-mkd-opt"));
        if (ses.picked === ses.currentQ.answer) ses.correctCount = (ses.correctCount || 0) + 1;
        else if (!ses.hideClue) queueRequeueItem(ses.deck, ses.idx, ses.deck[ses.idx], 2);
        renderTab();
      }
      return;
    }
    const mKaiwaQOpt = e.target.closest("[data-mkaiwa-qopt]");
    if (mKaiwaQOpt && state.kaiwaQuiz && !state.kaiwaQuiz.finished) {
      if (state.kaiwaQuiz.answers[state.kaiwaQuiz.idx] === undefined) {
        state.kaiwaQuiz.answers[state.kaiwaQuiz.idx] = Number(mKaiwaQOpt.getAttribute("data-mkaiwa-qopt"));
        renderTab();
      }
      return;
    }
    const kmBtn = e.target.closest("[data-mkotoba-mode]");
    if (kmBtn) {
      state.kotobaMode = kmBtn.getAttribute("data-mkotoba-mode");
      renderTab();
      return;
    }
    const emojiBtn = e.target.closest("[data-memoji]");
    if (emojiBtn) {
      const sz = emojiBtn.getAttribute("data-memoji");
      if (KOTOBA_EMOJI_SIZES.includes(sz)) {
        if (sz !== "off") state.prevKotobaEmojiSize = sz;
        state.prefs.kotobaEmojiSize = sz;
        savePrefs();
        renderTab();
      }
      return;
    }
    const kqCountBtn = e.target.closest("[data-mkquiz-count]");
    if (kqCountBtn) {
      const rawCnt = kqCountBtn.getAttribute("data-mkquiz-count");
      state.kquizCount = state.kquizMode === "recall"
        ? sanitizeKotobaRecallCount(rawCnt, 10)
        : clampKotobaQuizCount(rawCnt);
      state.kquizError = "";
      renderTab();
      return;
    }
    const mkCatBtn = e.target.closest("[data-mkanji-cat]");
    if (mkCatBtn) {
      state.kanjiCategory = mkCatBtn.getAttribute("data-mkanji-cat") || "all";
      state.kanjiQuiz = null;
      renderTab();
      return;
    }
    const mkjScopeBtn = e.target.closest("[data-mkj-scope]");
    if (mkjScopeBtn) {
      const sc = mkjScopeBtn.getAttribute("data-mkj-scope");
      state.kanjiQuizScope = sc === "all" || sc === "custom" ? sc : "core";
      state.kanjiQuiz = null;
      renderTab();
      return;
    }
    const mkjPickBtn = e.target.closest("[data-mkj-pick]");
    if (mkjPickBtn) {
      const ch = mkjPickBtn.getAttribute("data-mkj-pick");
      const set = new Set(state.kanjiQuizSelected || []);
      if (set.has(ch)) set.delete(ch);
      else set.add(ch);
      state.kanjiQuizSelected = [...set];
      renderTab();
      return;
    }
    const mkDsBtn = e.target.closest("[data-mkanji-ds]");
    if (mkDsBtn) {
      state.kanjiDataset = mkDsBtn.getAttribute("data-mkanji-ds") === "kotoba" ? "kotoba" : "dek";
      state.kanjiQuiz = null;
      renderTab();
      return;
    }
    const mkQModeBtn = e.target.closest("[data-mkanji-qmode]");
    if (mkQModeBtn) {
      state.kanjiQuizMode = ["mix", "read", "meaning", "jukugo"].includes(mkQModeBtn.getAttribute("data-mkanji-qmode"))
        ? mkQModeBtn.getAttribute("data-mkanji-qmode")
        : "mix";
      renderTab();
      return;
    }
    const mkQCntBtn = e.target.closest("[data-mkanji-qcount]");
    if (mkQCntBtn) {
      const val = mkQCntBtn.getAttribute("data-mkanji-qcount");
      state.kanjiQuizCount = val === "all" ? "all" : Math.max(5, Math.min(50, Number(val) || 10));
      renderTab();
      return;
    }
    const kBlockBtn = e.target.closest("[data-mkblock-id]");
    if (
      kBlockBtn &&
      state.kquiz &&
      !state.kquiz.isExam &&
      !state.kquiz.finished &&
      !state.kquiz.results[state.kquiz.idx]
    ) {
      const st = state.kquiz.kanaBlocksState;
      if (st) {
        const bid = kBlockBtn.getAttribute("data-mkblock-id");
        const existingIdx = st.pickedIds.indexOf(bid);
        if (existingIdx >= 0) st.pickedIds.splice(existingIdx, 1);
        else st.pickedIds.push(bid);
        syncDraftFromKanaBlocks(state.kquiz);
        renderTab();
      }
      return;
    }
    const kqBtn = e.target.closest("[data-mkquiz-opt]");
    if (kqBtn && state.kquiz && !state.kquiz.finished && !state.kquiz.results[state.kquiz.idx]) {
      const picked = Number(kqBtn.getAttribute("data-mkquiz-opt"));
      const cur = state.kquiz.qs[state.kquiz.idx];
      const ok = picked === cur.answer;
      recordKotobaQuizAttempt(cur, ok, picked, false);
      renderTab();
      return;
    }
    const mqBtn = e.target.closest("[data-mmquiz-opt]");
    if (mqBtn && state.mquiz && !state.mquiz.finished) {
      state.mquiz.answers[state.mquiz.idx] = Number(mqBtn.getAttribute("data-mmquiz-opt"));
      renderTab();
      return;
    }
    const kqOpt = e.target.closest("[data-mkanji-opt]");
    if (kqOpt && state.kanjiQuiz && !state.kanjiQuiz.finished && !state.kanjiQuiz.results?.[state.kanjiQuiz.idx] && state.kanjiQuiz.answers[state.kanjiQuiz.idx] === undefined) {
      const pickedIdx = Number(kqOpt.getAttribute("data-mkanji-opt"));
      const curQ = state.kanjiQuiz.qs[state.kanjiQuiz.idx];
      submitMobileKanjiQuizAnswer(pickedIdx === curQ.answer, { pickedIdx });
      return;
    }
    const mmqModeBtn = e.target.closest("[data-mmqmode]");
    if (mmqModeBtn) {
      state.mquizModeTag = mmqModeBtn.getAttribute("data-mmqmode") === "rapid" ? "rapid" : "flash";
      state.mquizLimit = state.mquizModeTag === "rapid" ? 20 : 15;
      renderTab();
      return;
    }
    const mmqCountBtn = e.target.closest("[data-mmqcount]");
    if (mmqCountBtn) {
      state.mquizLimit = clampChapterQuizCount(mmqCountBtn.getAttribute("data-mmqcount"));
      renderTab();
      return;
    }
    const mrefQuizStartBtn = e.target.closest("[data-mref-quiz-start]");
    if (mrefQuizStartBtn) {
      const scope = mrefQuizStartBtn.getAttribute("data-mref-quiz-start") || "all";
      const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
      const count = scope === "all" || scope === "buku" ? 20 : 10;
      const targetRef = allRefs.find((r) => r.id === scope);
      const label = scope === "all"
        ? "Kuis Acak Semua Referensi"
        : scope === "buku"
        ? "Kuis Buku Minna II"
        : `Kuis · ${stripFuriganaForTts(targetRef?.title || scope)}`;
      const questions = buildN4RefQuizDeck(allRefs, { scope, count, direction: "mix" });
      if (questions.length > 0) {
        state.refQuiz = { scope, label, questions, idx: 0, picked: null, correct: 0 };
        renderTab();
      }
      return;
    }
    const mrefQuizOptBtn = e.target.closest("[data-mref-quiz-opt]");
    if (mrefQuizOptBtn && state.refQuiz && state.refQuiz.picked === null) {
      const pick = Number(mrefQuizOptBtn.getAttribute("data-mref-quiz-opt"));
      const cur = state.refQuiz.questions[state.refQuiz.idx];
      state.refQuiz.picked = pick;
      if (cur && pick === cur.correctIdx) state.refQuiz.correct += 1;
      renderTab();
      return;
    }
    if (e.target.closest("[data-mref-quiz-next]") && state.refQuiz) {
      const rq = state.refQuiz;
      rq.idx += 1;
      rq.picked = null;
      if (rq.idx >= rq.questions.length) {
        const prof = getActiveProfile();
        prof.refs = prof.refs || {};
        prof.refs[rq.scope] = upsertBestScore(prof.refs[rq.scope], rq.correct, rq.questions.length);
        recordProfileHistory(prof, {
          kind: "refs",
          scope: rq.scope,
          label: rq.label,
          correct: rq.correct,
          total: rq.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
      return;
    }
    if (e.target.closest("[data-mref-quiz-retry]") && state.refQuiz) {
      const { scope, label } = state.refQuiz;
      const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
      const count = scope === "all" || scope === "buku" ? 20 : 10;
      const questions = buildN4RefQuizDeck(allRefs, { scope, count, direction: "mix" });
      state.refQuiz = { scope, label, questions, idx: 0, picked: null, correct: 0 };
      renderTab();
      return;
    }
    if (e.target.closest("[data-mref-quiz-close]")) {
      state.refQuiz = null;
      renderTab();
      return;
    }
    const mfondasiCatBtn = e.target.closest("[data-mfondasi-cat]");
    if (mfondasiCatBtn) {
      state.fondasiCategory = mfondasiCatBtn.getAttribute("data-mfondasi-cat") || "all";
      renderTab();
      return;
    }
    const mrefCatBtn = e.target.closest("[data-mref-cat]");
    if (mrefCatBtn) {
      state.refCategory = mrefCatBtn.getAttribute("data-mref-cat") || "all";
      state.refQuiz = null;
      renderTab();
      return;
    }
    const kanjiCard = e.target.closest("[data-mkanji-toggle]");
    if (kanjiCard) {
      const id = kanjiCard.getAttribute("data-mkanji-toggle");
      if (state.kanjiRevealed.has(id)) state.kanjiRevealed.delete(id);
      else state.kanjiRevealed.add(id);
      renderTab();
      return;
    }

    const id = e.target.closest("button")?.id || e.target.id;
    if (id === "btnMobKotobaSettings") {
      state.kotobaSettingsOpen = !state.kotobaSettingsOpen;
      renderTab();
    } else if (id === "btnMobShuffleKotoba") {
      const ids = getKotobaRaw(state.bab).map((w) => w.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      state.kotobaShuffledOrder = ids;
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobResetKotobaOrder") {
      state.kotobaShuffledOrder = null;
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobAutoAudio") {
      state.kotobaAutoAudio = !state.kotobaAutoAudio;
      renderTab();
    } else if (id === "btnMobFlipAllOpen") {
      const { visible } = getMobFilteredGridPool();
      const allOpen = visible.length > 0 && visible.every((w) => !!state.kotobaFlippedMap[w.id]);
      visible.forEach((w) => {
        state.kotobaFlippedMap[w.id] = !allOpen;
      });
      renderTab();
    } else if (id === "btnMobFlipAllClose") {
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobPrevWave") {
      state.kotobaGridPage = Math.max(0, (state.kotobaGridPage || 0) - 1);
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobNextWave" || id === "btnMobNextWaveBanner") {
      state.kotobaGridPage = (state.kotobaGridPage || 0) + 1;
      state.kotobaFlippedMap = {};
      renderTab();
    } else if (id === "btnMobDoneGoQuiz") {
      switchTab("kquiz");
    } else if (id === "btnMobResetKotobaFilter") {
      state.kotobaPoolFilter = "all";
      state.kotobaSearch = "";
      state.kotobaGridPage = 0;
      renderTab();
    } else if (id === "btnMobHideMeaning") {
      state.kotobaTableHideMeaning = !state.kotobaTableHideMeaning;
      state.kotobaTableRevealed = {};
      renderTab();
    } else if (id === "btnMobToggleLegacy") {
      state.kotobaShowLegacy = !state.kotobaShowLegacy;
      renderTab();
    } else if (id === "btnStartMobileFlash") {
      const prof = getActiveProfile();
      const rawBab = getKotobaRaw(state.bab);
      const { filtered } = filterKotobaPool(rawBab, state.kotobaPoolFilter, prof.kotoba?.masteredIds, prof.kotoba?.reviewIds);
      const sourcePool = state.kotobaPoolFilter !== "all" && filtered.length ? filtered : rawBab;
      state.flashSession = createFlashcardSession(sourcePool, {
        waveSize: state.kotobaWave,
        includeLegacyEdition: state.prefs.includeLegacyEdition
      });
      renderTab();
    } else if (id === "btnMobQuizUnmastered") {
      state.kquizScope = "unmastered";
      buildKotobaQuiz(state.bab);
      switchTab("kquiz");
    } else if (id === "btnMobExportJson") {
      const prof = getActiveProfile();
      const payload = buildProfileBackupJson(prof, state.prefs);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mnn-n4-backup-${prof.id}-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      state.backupMsg = `✅ Backup JSON v1 untuk "${prof.name}" diunduh.`;
      state.backupMsgErr = false;
      renderTab();
    } else if (id === "btnMobImportJson") {
      $("mImportJsonInput")?.click();
    } else if (id === "mobileFlashCard" || e.target.closest("#mobileFlashCard")) {
      const cardEl = $("mobileFlashCard");
      if (cardEl && cardEl.dataset.swipeBound === "1") return;
      if (state.flashSession && !state.flashSession.finished) {
        state.flashSession.flipped = !state.flashSession.flipped;
        renderTab();
      }
    } else if ((id === "btnMobFlashHit" || id === "btnMobFlashMiss") && state.flashSession) {
      commitMobileFlashGrade(id === "btnMobFlashHit");
    } else if (id === "btnResetMobileFlash") {
      state.flashSession = null;
      renderTab();
    } else if (id === "btnMobQuickToggleEmoji") {
      toggleQuickKotobaEmoji();
    } else if (id === "btnMobTogglePreferRare") {
      state.prefs.kotobaPreferRare = !(state.prefs.kotobaPreferRare !== false);
      savePrefs();
      renderTab();
    } else if (id === "btnMobToggleAutoRequeue") {
      state.prefs.kotobaAutoRequeue = !(state.prefs.kotobaAutoRequeue !== false);
      savePrefs();
      renderTab();
    } else if (id === "btnMobResetKQuizSeen") {
      const prof = getActiveProfile();
      const kStats = ensureMobKotobaProfile(prof);
      const bucket = getMobKotobaSeenBucket(state.kquizScope, state.kquizMode);
      const { pool } = resolveMobKotobaQuizPool(prof, state.kquizScope, state.bab);
      if (kStats.seenCounts?.[bucket]) {
        pool.forEach((w) => {
          if (w?.id) delete kStats.seenCounts[bucket][w.id];
        });
      }
      saveProfile();
      renderTab();
    } else if (id === "btnMobToggleQuizEmoji") {
      state.prefs.kotobaQuizEmojiOnId2Jp = !state.prefs.kotobaQuizEmojiOnId2Jp;
      savePrefs();
      renderTab();
    } else if (id === "btnMobToggleCopyLock") {
      state.prefs.kotobaRecallCopyLock = !(state.prefs.kotobaRecallCopyLock !== false);
      savePrefs();
      renderTab();
    } else if (id === "btnMobToggleAutoIme" || id === "btnMobToggleAutoImeInline") {
      state.prefs.kotobaRecallAutoIme = !state.prefs.kotobaRecallAutoIme;
      savePrefs();
      renderTab();
    } else if (id === "btnStartMobileKQuiz") {
      buildKotobaQuiz(state.bab);
      renderTab();
    } else if (id === "btnMobRetryWrongKQuiz") {
      state.kquizScope = "wrong";
      buildKotobaQuiz(state.bab);
      renderTab();
    } else if (
      id === "btnMobKQuizHint" &&
      state.kquiz &&
      !state.kquiz.isExam &&
      !state.kquiz.finished &&
      !state.kquiz.results[state.kquiz.idx]
    ) {
      const cur = state.kquiz.qs[state.kquiz.idx];
      const nextClicks = (state.kquiz.hintClicks || 0) + 1;
      const h = buildKotobaHintState(cur.card, nextClicks, cur.dir);
      state.kquiz.hintClicks = h.clicks;
      renderTab();
    } else if (id === "btnMobToggleKanaBlocks") {
      toggleMobileKanaBlocks();
    } else if (
      id === "btnMobKanaBlockBack" &&
      state.kquiz?.kanaBlocksState &&
      !state.kquiz.results[state.kquiz.idx]
    ) {
      state.kquiz.kanaBlocksState.pickedIds.pop();
      syncDraftFromKanaBlocks(state.kquiz);
      renderTab();
    } else if (
      id === "btnMobKanaBlockClear" &&
      state.kquiz?.kanaBlocksState &&
      !state.kquiz.results[state.kquiz.idx]
    ) {
      state.kquiz.kanaBlocksState.pickedIds = [];
      state.kquiz.recallDraft = "";
      renderTab();
    } else if (id === "btnCheckMobileRecall" && state.kquiz) {
      submitMobileKotobaRecall();
    } else if (id === "btnMobVerifyCopyLock" && state.kquiz) {
      verifyMobileKotobaCopyLock();
    } else if (id === "btnNextMobileKQuiz" && state.kquiz) {
      if (state.kquiz.results[state.kquiz.idx]?.copyLocked) return;
      if (state.kquiz.idx + 1 < state.kquiz.qs.length) {
        state.kquiz.idx += 1;
        prepareCurrentKQuizQuestion();
      } else {
        state.kquiz.finished = true;
        const ok = state.kquiz.qs.filter((_, i) => state.kquiz.results[i]?.correct).length;
        const scopeKey = state.kquiz.scope === "all" ? "all" : `bab_${state.kquiz.bab}`;
        const prof = getActiveProfile();
        const kStats = ensureMobKotobaProfile(prof);
        if (state.kquiz.scope !== "wrong") {
          if (state.kquiz.mode === "recall") {
            kStats.recallChapterScores = kStats.recallChapterScores || {};
            kStats.recallChapterScores[scopeKey] = upsertBestScore(kStats.recallChapterScores[scopeKey], ok, state.kquiz.qs.length);
          } else {
            kStats.chapterScores = kStats.chapterScores || {};
            kStats.chapterScores[scopeKey] = upsertBestScore(kStats.chapterScores[scopeKey], ok, state.kquiz.qs.length);
          }
        }
        recordProfileHistory(prof, {
          kind: state.kquiz.mode === "recall" ? "kotoba_recall" : "kotoba",
          scope: scopeKey,
          label: `Kuis Kotoba${state.kquiz.mode === "recall" ? " Isian" : ""} Mobile (${scopeKey})`,
          correct: ok,
          total: state.kquiz.qs.length
        });
        saveProfile();
      }
      renderTab();
    } else if (id === "btnResetMobileKQuiz") {
      state.kquiz = null;
      state.kquizError = "";
      renderTab();
    } else if (id === "btnStartMobileKanjiQuiz" || id === "btnMobKjAgain" || id === "btnMobKjRetryWrong") {
      const allFull = window.MNN_N4_KANJI || [];
      const fullCatalog = buildCombinedN4KanjiCatalog(allFull, getMobKotobaByBabMap());
      const isRetryWrong = id === "btnMobKjRetryWrong" && Array.isArray(state.kanjiQuiz?.wrongItems) && state.kanjiQuiz.wrongItems.length > 0;
      const scope = ((id === "btnMobKjAgain" || isRetryWrong) && state.kanjiQuiz?.scope) || state.kanjiQuizScope || "core";
      const babFilter = (id === "btnMobKjAgain" || isRetryWrong) && state.kanjiQuiz?.babFilter !== undefined ? state.kanjiQuiz.babFilter : state.kanjiBab;
      const catFilter = ((id === "btnMobKjAgain" || isRetryWrong) && state.kanjiQuiz?.catFilter) || state.kanjiCategory || "all";
      const scoped = isRetryWrong
        ? state.kanjiQuiz.wrongItems.slice()
        : filterN4KanjiQuizPool(fullCatalog, {
            scope,
            babFilter,
            selectedChars: state.kanjiQuizSelected
          }).filter((k) => matchesN4KanjiCategory(k, catFilter));
      const distractorCatalog = scope === "core" ? fullCatalog.filter((k) => k.isCore === true || k.priority === "core") : fullCatalog;
      const playMode = isRetryWrong ? "hafalan" : (state.kanjiQuizPlayMode || "hafalan");
      const order = state.kanjiQuizOrder || "shuffle";
      const distractorMode = state.kanjiQuizDistractorMode || "pool_first";
      const qs = buildN4KanjiQuizDeck(
        scoped,
        distractorCatalog,
        state.kanjiQuizMode,
        isRetryWrong ? "all" : state.kanjiQuizCount,
        { order, distractorMode, practiceMode: playMode, answerFormat: state.kanjiQuizFormat || "mcq" }
      );
      if (qs.length > 0) {
        state.kanjiQuizInput = "";
        state.kanjiQuiz = {
          qs,
          idx: 0,
          answers: {},
          results: {},
          retryMap: {},
          graduatedCount: 0,
          lastRetryMsg: "",
          wrongItems: [],
          initialTotal: qs.length,
          firstTryCorrect: 0,
          playMode,
          order,
          distractorMode,
          finished: false,
          scope,
          babFilter,
          catFilter
        };
      }
      renderTab();
    } else if (id === "btnNextMobileKanjiQuiz" && state.kanjiQuiz) {
      state.kanjiQuizInput = "";
      state.kanjiQuiz.lastRetryMsg = "";
      if (state.kanjiQuiz.idx + 1 < state.kanjiQuiz.qs.length) state.kanjiQuiz.idx += 1;
      else {
        state.kanjiQuiz.finished = true;
        const initTotal = Math.max(1, state.kanjiQuiz.initialTotal || state.kanjiQuiz.qs.length);
        const ok = state.kanjiQuiz.firstTryCorrect !== undefined
          ? state.kanjiQuiz.firstTryCorrect
          : state.kanjiQuiz.qs.filter((q, i) => state.kanjiQuiz.answers[i] === q.answer).length;
        const scope = state.kanjiQuiz.scope || state.kanjiQuizScope || "core";
        const babF = state.kanjiQuiz.babFilter !== undefined ? state.kanjiQuiz.babFilter : state.kanjiBab;
        const scopePrefix = scope === "core" ? "core_" : scope === "custom" ? "custom_" : "allk_";
        const scopeKey = `${scopePrefix}${babF === "all" ? "all" : `bab_${babF}`}`;
        const babLabel = babF === "all" ? "Bab 26–50" : `Bab ${babF}`;
        const scopeLabel = scope === "core" ? "Core Mudah" : scope === "custom" ? "Manual" : "Semua Kotoba";
        const prof = getActiveProfile();
        prof.kanji = prof.kanji || {};
        prof.kanji[scopeKey] = upsertBestScore(prof.kanji[scopeKey], ok, initTotal);
        recordProfileHistory(prof, {
          kind: "kanji_quiz",
          scope: scopeKey,
          label: `Kuis Kanji Mobile (${babLabel} · ${scopeLabel} · ${state.kanjiQuizMode})`,
          correct: ok,
          total: initTotal
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnMobStartKaiwaQuiz") {
      const isSit = state.kaiwaStyle === "situasi";
      const isCas = state.kaiwaStyle === "casual";
      const sitList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      const casExtraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
      const casExtraObj = isCas && Number.isInteger(state.kaiwaCasualExtraIdx)
        ? casExtraList[state.kaiwaCasualExtraIdx] || null
        : null;
      const sitObj = sitList[state.kaiwaSituasiIdx || 0];
      const pool = isSit
        ? (sitObj?.quiz || [])
        : isCas
        ? (casExtraObj ? (casExtraObj.quiz || []) : (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(state.bab)] || []))
        : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(state.bab)] || []);
      if (pool.length > 0) {
        state.kaiwaQuiz = {
          style: state.kaiwaStyle,
          bab: state.bab,
          situasiIdx: state.kaiwaSituasiIdx || 0,
          situasiId: sitObj?.id || "",
          casualExtraId: casExtraObj?.id || "",
          casualExtraNo: casExtraObj?.no || 0,
          qs: pool,
          idx: 0,
          answers: {},
          finished: false
        };
        renderTab();
      }
    } else if (id === "btnMobNextKaiwaQuiz" && state.kaiwaQuiz) {
      const kqs = state.kaiwaQuiz;
      if (kqs.idx + 1 < kqs.qs.length) kqs.idx += 1;
      else {
        kqs.finished = true;
        const ok = kqs.qs.filter((q, i) => kqs.answers[i] === q.answer).length;
        const scope =
          kqs.style === "situasi"
            ? `situasi_${kqs.situasiId}`
            : kqs.style === "casual"
            ? kqs.casualExtraId
              ? `casual_extra_${kqs.casualExtraId}`
              : `bab_${kqs.bab}_casual`
            : String(kqs.bab);
        const prof = getActiveProfile();
        prof.kaiwaQuiz = prof.kaiwaQuiz || {};
        prof.kaiwaQuiz[scope] = upsertBestScore(prof.kaiwaQuiz[scope], ok, kqs.qs.length);
        recordProfileHistory(prof, {
          kind: "kaiwa",
          scope,
          label: `Kuis Kaiwa Mobile (${scope})`,
          correct: ok,
          total: kqs.qs.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnMobCloseKaiwaQuiz") {
      state.kaiwaQuiz = null;
      renderTab();
    } else if (id === "btnMobNextKaiwaSituasi") {
      const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      if ((state.kaiwaSituasiIdx || 0) + 1 < list.length) {
        stopSpeech();
        state.kaiwaSituasiIdx = (state.kaiwaSituasiIdx || 0) + 1;
        state.kaiwaQuiz = null;
        renderTab();
      }
    } else if (id === "btnMobKwClearChars") {
      state.kanjiWriteSelected = [];
      renderTab();
    } else if (id === "btnMobStartKanjiWrite" || id === "btnMobRestartKanjiWrite") {
      const pool = getMobileKanjiWritePool(state.kanjiWriteDataset, state.kanjiWriteBabs).filter((k) => k.hasStroke !== false);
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
        renderTab();
      } else {
        state.kanjiWriteStatus = "Pilih minimal 1 Bab/Kanji sebelum mulai menulis.";
        renderTab();
      }
    } else if (id === "btnMobCloseKanjiWrite") {
      clearMobileKanjiWriteAutoNextTimer();
      state.kanjiWriteSession = null;
      renderTab();
    } else if (id === "btnMobKwDemo") {
      if (state.kanjiWriteSession?.practiceMode === "test" && !state.kanjiWriteSession.charCompleted) return;
      mountMobileKanjiWriter(true);
    } else if (id === "btnMobKwClear") {
      if (state.kanjiWriteSession) state.kanjiWriteSession.mistakes = 0;
      state.kanjiWriteStatus = "";
      mountMobileKanjiWriter(false);
    } else if (id === "btnMobKwOutline") {
      state.kanjiWriteShowOutline = !state.kanjiWriteShowOutline;
      renderTab();
    } else if (id === "btnMobKwPrev" && state.kanjiWriteSession) {
      advanceMobileKanjiWriteCard(-1);
    } else if ((id === "btnMobKwSkip" || id === "btnMobKanjiWriteNext") && state.kanjiWriteSession) {
      advanceMobileKanjiWriteCard(1);
    } else if (id === "btnMobKdClue") {
      state.kanjiDrillHideClue = !state.kanjiDrillHideClue;
      renderTab();
    } else if (id === "btnMobStartKd") {
      const allFull = window.MNN_N4_KANJI || [];
      const wanted = new Set((state.kanjiDrillBabs || []).map(Number));
      const baseItems = wanted.size === 0 ? [] : allFull.filter((k) => wanted.has(Number(k.bab)));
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
          currentQ: buildKanjiDrillQuestion(deck[0], allFull, { mode: state.kanjiDrillMode, hideClue: state.kanjiDrillHideClue }),
          picked: undefined,
          correctCount: 0,
          finished: false
        };
        renderTab();
      }
    } else if (id === "btnMobNextKd" && state.kanjiDrillSession) {
      const ses = state.kanjiDrillSession;
      const allFull = window.MNN_N4_KANJI || [];
      if (ses.idx + 1 < ses.deck.length) {
        ses.idx += 1;
        ses.picked = undefined;
        ses.currentQ = buildKanjiDrillQuestion(ses.deck[ses.idx], allFull, { mode: ses.mode, hideClue: ses.hideClue });
      } else if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
        ses.round = (ses.round || 1) + 1;
        ses.deck = buildLoopedDeck(ses.baseItems, 1, { order: ses.order || "ordered" });
        ses.idx = 0;
        ses.picked = undefined;
        ses.currentQ = buildKanjiDrillQuestion(ses.deck[0], allFull, { mode: ses.mode, hideClue: ses.hideClue });
      } else {
        ses.finished = true;
        const prof = getActiveProfile();
        recordProfileHistory(prof, {
          kind: "kanji_drill",
          scope: `${state.kanjiDrillBabs.length}_bab`,
          label: `Drill Kanji Mobile (${ses.mode})`,
          correct: ses.correctCount || 0,
          total: ses.deck.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnMobResetKd") {
      state.kanjiDrillSession = null;
      renderTab();
    } else if (id === "btnCloseMobileKanjiQuiz") {
      state.kanjiQuiz = null;
      renderTab();
    } else if (id === "btnMobPlayAllKaiwa") {
      playMobileKaiwa(getMobileKaiwa(state.bab));
    } else if (id === "btnMobChoukaiTestAudio") {
      state.choukaiAudioTested = true;
      state.choukaiTestStatusText = "🔊 Memutar contoh: 「こんにちは。テストです。」...";
      renderTab();
      speakJa("こんにちは。テストです。", {
        gender: "female",
        slot: 0,
        tempo: "normal",
        onStart: () => {
          state.choukaiTestStatusText = "🔊 Sedang memutar 「こんにちは。テストです。」 — dengarkan apakah suara terdengar jelas.";
          const el = $("mChoukaiTestStatus");
          if (el) el.textContent = state.choukaiTestStatusText;
        },
        onEnd: () => {
          state.choukaiTestStatusText = "✅ Pemutaran tes selesai. Konfirmasi di bawah apakah suaranya terdengar jelas.";
          const el = $("mChoukaiTestStatus");
          if (el) el.textContent = state.choukaiTestStatusText;
        },
        onError: (errCode) => {
          state.choukaiAudioWarned = true;
          state.choukaiAudioTested = true;
          state.choukaiTestStatusText =
            errCode === "unsupported"
              ? "❌ Browser/perangkat belum memiliki suara TTS Jepang aktif."
              : `⚠️ Tes audio gagal (${errCode || "error"}). Pastikan suara ja-JP aktif.`;
          renderTab();
        }
      });
    } else if (id === "btnMobChoukaiAudioOk") {
      stopSpeech();
      state.choukaiAudioVerified = true;
      state.choukaiAudioWarned = false;
      state.choukaiForceTranscript = false;
      if (state.choukaiSession) state.choukaiSession.peekTranscript = false;
      renderTab();
    } else if (id === "btnMobChoukaiAudioFail") {
      stopSpeech();
      state.choukaiAudioVerified = false;
      state.choukaiAudioWarned = true;
      state.choukaiTestStatusText = "⚠️ Suara tidak terdengar atau patah-patah. Choukai tidak disarankan tanpa audio.";
      renderTab();
    } else if (id === "btnMobChoukaiGoKaiwa") {
      stopSpeech();
      switchTab("kaiwa");
    } else if (id === "btnMobChoukaiForceTranscript") {
      stopSpeech();
      state.choukaiForceTranscript = true;
      state.choukaiAudioVerified = true;
      if (state.choukaiSession) state.choukaiSession.peekTranscript = true;
      renderTab();
    } else if (id === "btnMobChoukaiRetryAudio") {
      stopSpeech();
      state.choukaiAudioWarned = false;
      state.choukaiAudioTested = false;
      state.choukaiTestStatusText = "";
      renderTab();
    } else if (id === "btnMobChoukaiOpenGate") {
      stopSpeech();
      state.choukaiAudioVerified = false;
      state.choukaiAudioWarned = false;
      state.choukaiAudioTested = false;
      state.choukaiForceTranscript = false;
      state.choukaiTestStatusText = "";
      if (state.choukaiSession) state.choukaiSession.peekTranscript = false;
      renderTab();
    } else if (id === "btnMobPlayChoukaiPrompt" && state.choukaiSession && !state.choukaiSession.finished) {
      const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
      if (q?.prompt) speakJa(q.prompt, { gender: "female", slot: 0, tempo: "normal" });
    } else if (id === "btnMobPlayChoukai" && state.choukaiSession && !state.choukaiSession.finished) {
      const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
      if (q) playMobileChoukaiQuestion(q);
    } else if (id === "btnMobChoukaiTranscript" && state.choukaiSession) {
      state.choukaiSession.peekTranscript = !state.choukaiSession.peekTranscript;
      renderTab();
    } else if (id === "btnMobNextChoukai" && state.choukaiSession) {
      stopSpeech();
      const ses = state.choukaiSession;
      if (ses.idx + 1 < ses.questions.length) {
        ses.idx += 1;
        ses.peekTranscript = Boolean(state.choukaiForceTranscript);
      } else {
        ses.finished = true;
        const ok = ses.questions.filter((q, i) => ses.answers[i] === q.answer).length;
        const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(ses.bab)];
        const sessions = chData ? getSkillSessions(chData) : [];
        const sesNo = Number(ses.sessionNo) || 1;
        const prof = getActiveProfile();
        prof.choukai = prof.choukai || {};
        prof.choukai[String(ses.bab)] = recordSkillSessionScore(
          prof.choukai[String(ses.bab)],
          sesNo,
          ok,
          ses.questions.length,
          sessions
        );
        recordProfileHistory(prof, {
          kind: "choukai",
          scope: `${ses.bab}_s${sesNo}`,
          label: `Choukai Bab ${ses.bab} Sesi ${sesNo} Mobile`,
          correct: ok,
          total: ses.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderTab();
    } else if (id === "btnMobChoukaiNextSes") {
      stopSpeech();
      const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(state.bab)];
      const sessions = chData ? getSkillSessions(chData) : [];
      const curNo = state.choukaiSession?.sessionNo || state.choukaiSessionNo || 1;
      const nextSes = sessions.find((s) => s.session > curNo);
      if (nextSes) {
        state.choukaiSessionNo = nextSes.session;
        state.choukaiSession = null;
        renderTab();
      }
    } else if (id === "btnMobChoukaiNextBab") {
      stopSpeech();
      if (state.bab < ACTIVE_MAX_BAB) {
        state.bab += 1;
        state.choukaiSessionNo = 1;
        state.choukaiSession = null;
        renderTab();
      }
    } else if (id === "btnMobRestartChoukai") {
      stopSpeech();
      state.choukaiSession = null;
      renderTab();
    } else if (id === "btnMobStopKaiwa") {
      stopSpeech();
      renderTab();
    } else if (id === "btnMobToggleIntro") {
      state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderTab();
    } else if (id === "btnMobToggleLR") {
      state.kaiwaListenRepeat = !state.kaiwaListenRepeat;
      renderTab();
    } else if (id === "btnMobToggleHideId") {
      state.kaiwaHideId = !state.kaiwaHideId;
      renderTab();
    } else if (id === "btnModulGoPc") {
      goPcDesktop();
    } else if (id === "btnMobResetSeenBank") {
      const prof = getActiveProfile();
      const babKey = String(state.bab);
      if (prof.seenBankIds) delete prof.seenBankIds[babKey];
      if (prof.seenBankCounts) delete prof.seenBankCounts[babKey];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderTab();
    } else if (id === "btnStartMobileMQuiz") {
      buildModuleQuiz(state.bab, "normal");
      renderTab();
    } else if (id === "btnMobStartQuizUnseen") {
      buildModuleQuiz(state.bab, "unseen");
      renderTab();
    } else if (id === "btnMobStartQuizWrong") {
      buildModuleQuiz(state.bab, "wrong");
      renderTab();
    } else if (id === "btnNextMobileMQuiz" && state.mquiz) {
      if (state.mquiz.idx + 1 < state.mquiz.qs.length) {
        state.mquiz.idx += 1;
        renderTab();
      } else {
        finishMobileModuleQuiz();
      }
    } else if (id === "btnResetMobileMQuiz") {
      state.mquiz = null;
      renderTab();
    }
  });
}

function initMobilePwa() {
  const btnInstall = $("btnMobInstallPwa");
  const hint = $("mInstallHint");

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredPrompt = event;
  });

  btnInstall?.addEventListener("click", async () => {
    if (state.deferredPrompt) {
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      return;
    }
    if (hint) {
      hint.hidden = false;
      hint.innerHTML = `<span>Untuk pasang di HP: buka menu browser <strong>⋮</strong> lalu pilih <strong>Add to Home screen</strong>.</span><button type="button" class="m-top-pill" id="btnDismissHint">Tutup</button>`;
      $("btnDismissHint")?.addEventListener("click", () => {
        hint.hidden = true;
      });
    }
  });

  if ("serviceWorker" in navigator) {
    // Sengaja TANPA auto-reload, paksa-aktif SW, atau update berkala agar tidak
    // menarik request berat ke hosting gratis dan tidak reload tiba-tiba.
    const registerSw = () => {
      navigator.serviceWorker
        .register(`../sw.js?v=${ASSET_VERSION}`, { scope: "../", updateViaCache: "none" })
        .catch(() => {});
    };
    if (document.readyState === "complete") registerSw();
    else window.addEventListener("load", registerSw, { once: true });
  }
  window.addEventListener("pageshow", (ev) => {
    if (!ev?.persisted) return;
    try {
      const device = detectDeviceProfile();
      if (canSwitchToDesktop(device) && window.localStorage.getItem("mnn_n4_ui_mode") === "desktop") {
        window.location.replace("../?mode=desktop" + (window.location.hash || ""));
      }
    } catch {
      // ignore
    }
  });
}

function flattenMobIrodoriA2Vocab() {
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

function loadMobScriptOnceN4(src) {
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

function ensureMobIrodoriA2Vocab() {
  const v = window.MNN_IRODORI_A2_VOCAB;
  const hasS1 = v && v.s1 && Object.keys(v.s1).length > 0;
  const hasS2 = v && v.s2 && Object.keys(v.s2).length > 0;
  if (hasS1 && hasS2) {
    state.irodoriA2VocabLoading = false;
    state.irodoriA2VocabError = false;
    return;
  }
  if (state.irodoriA2VocabLoading) return;
  state.irodoriA2VocabLoading = true;
  state.irodoriA2VocabError = false;
  const qv = encodeURIComponent(ASSET_VERSION || "");
  Promise.all([
    hasS1 ? Promise.resolve(true) : loadMobScriptOnceN4(`../irodori/data/s1-vocab.js?v=${qv}`),
    hasS2 ? Promise.resolve(true) : loadMobScriptOnceN4(`../irodori/data/s2-vocab.js?v=${qv}`)
  ])
    .then(([ok1, ok2]) => {
      state.irodoriA2VocabLoading = false;
      state.irodoriA2VocabError = !ok1 && !ok2;
      renderMobGlobalSearchResults();
    })
    .catch(() => {
      state.irodoriA2VocabLoading = false;
      state.irodoriA2VocabError = true;
      renderMobGlobalSearchResults();
    });
}

function renderMobGlobalSearchResults() {
  const box = $("mGlobalKotobaResults");
  if (!box) return;
  const q = (state.globalQuery || "").trim();
  const dir = sanitizeKotobaSearchDir(state.globalDir);
  const limitVal = state.globalShowAll ? 0 : 15;
  if (!q) {
    if (state.globalSrcIrodori && state.irodoriA2VocabLoading) {
      box.innerHTML = `<div class="m-gkb-status">⏳ Memuat kosakata Irodori A2…</div>`;
    } else if (state.globalSrcIrodori && state.irodoriA2VocabError) {
      box.innerHTML = `<div class="m-gkb-status is-err">⚠️ Gagal memuat Irodori A2.</div>`;
    } else {
      box.innerHTML = `<div class="m-gkb-status">Ketik kata Jepang, romaji, atau arti Indonesia.</div>`;
    }
    return;
  }
  const parts = [];
  let totalAll = 0;
  let anyMore = false;
  if (state.globalSrcMinna) {
    const allRaw = getAllKotobaRaw();
    const pool = orderKotobaEd2First(state.kotobaShowLegacy ? allRaw : filterTestablePool(allRaw, false));
    const res = searchGlobalKotobaN4(pool, q, { dir, limit: limitVal });
    totalAll += res.total;
    if (res.hasMore) anyMore = true;
    parts.push(`
      <div class="m-gkb-group">
        <div class="m-gkb-group-head"><span>📘 Minna N4 (26–50)</span><span>${res.total}</span></div>
        ${res.total === 0 ? `<div class="m-gkb-status">Tidak ada di Minna N4.</div>` : res.results.map((w) => {
          const jpDisp = w.kanji || w.kana;
          return `
            <div class="m-gkb-card">
              <div class="m-gkb-top">
                <span class="m-gkb-badge m-gkb-minna">📘 Minna N4 · Bab ${w.bab}</span>
                <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(jpDisp)}" aria-label="Audio">🔊</button>
              </div>
              <div class="m-gkb-jp">${mobEmojiSize() !== "off" ? `${inferKotobaEmoji(w)} ` : ""}${renderFuriganaHtml(jpDisp)}</div>
              ${w.romaji ? `<div class="m-gkb-romaji">${escapeHtml(w.romaji)}</div>` : ""}
              <div class="m-gkb-arti">${escapeHtml(w.arti || "")}</div>
              <button type="button" class="m-gkb-link" data-mgk-open-minna="${w.bab}" data-mgk-word-id="${escapeHtml(w.id)}">Buka di Kotoba Bab ${w.bab} →</button>
            </div>
          `;
        }).join("")}
      </div>
    `);
  }
  if (state.globalSrcIrodori) {
    if (state.irodoriA2VocabLoading) {
      parts.push(`<div class="m-gkb-status">⏳ Memuat kosakata Irodori A2…</div>`);
    } else if (state.irodoriA2VocabError) {
      parts.push(`<div class="m-gkb-status is-err">⚠️ Gagal memuat Irodori A2.</div>`);
    } else {
      const res = searchGlobalKotobaN4(flattenMobIrodoriA2Vocab(), q, { dir, limit: limitVal });
      totalAll += res.total;
      if (res.hasMore) anyMore = true;
      parts.push(`
        <div class="m-gkb-group">
          <div class="m-gkb-group-head"><span>🎨 Irodori A2 (S1 &amp; S2)</span><span>${res.total}</span></div>
          ${res.total === 0 ? `<div class="m-gkb-status">Tidak ada di Irodori A2.</div>` : res.results.map((it) => {
            const volLbl = it.vol === "s2" ? "A2-2" : "A2-1";
            return `
              <div class="m-gkb-card is-irodori">
                <div class="m-gkb-top">
                  <span class="m-gkb-badge m-gkb-irodori">🎨 Irodori ${volLbl} · Bab ${String(it.bab).padStart(2, "0")}</span>
                  <button type="button" class="m-top-pill" data-mspeak="${escapeHtml(it.audio || it.jp)}" aria-label="Audio">🔊</button>
                </div>
                <div class="m-gkb-jp">${mobEmojiSize() !== "off" && it.emoji ? `${escapeHtml(it.emoji)} ` : ""}${renderFuriganaHtml(it.jp)}</div>
                ${it.romaji ? `<div class="m-gkb-romaji">${escapeHtml(it.romaji)}</div>` : ""}
                <div class="m-gkb-arti">${escapeHtml(it.arti)}</div>
                <a class="m-gkb-link" href="../irodori/#/bab/${it.vol}/${it.bab}/vocab">Buka Irodori ${volLbl} Bab ${it.bab} →</a>
              </div>
            `;
          }).join("")}
        </div>
      `);
    }
  }
  box.innerHTML = parts.join("") + (anyMore && !state.globalShowAll
    ? `<button type="button" class="m-btn-soft" id="btnMobGlobalShowAll" style="width:100%;margin-top:8px;">Tampilkan semua (${totalAll} hasil)</button>`
    : "");
}

function renderMobGlobalSearchPanel() {
  const panel = $("mGlobalSearchPanel");
  if (!panel) return;
  panel.hidden = !state.globalPanelOpen;
  const trig = $("btnMobGlobalSearch");
  if (trig) {
    trig.classList.toggle("is-active", state.globalPanelOpen);
    trig.setAttribute("aria-expanded", String(state.globalPanelOpen));
  }
  if (!state.globalPanelOpen) return;
  panel.innerHTML = `
    <div class="m-gkb-panel-head">
      <strong>🔍 Global Search Kotoba N4</strong>
      <button type="button" class="m-top-pill" id="btnCloseMobGlobalSearch" aria-label="Tutup">✕</button>
    </div>
    <div class="m-chip-row">
      <button type="button" class="m-chip ${state.globalSrcMinna ? "is-active" : ""}" id="btnMobGlobalSrcMinna">📘 Minna N4 (26–50)</button>
      <button type="button" class="m-chip m-chip-irodori ${state.globalSrcIrodori ? "is-active" : ""}" id="btnMobGlobalSrcIrodori">🎨 + Irodori A2</button>
    </div>
    <div class="m-gkb-input-wrap">
      <input type="search" class="m-search" id="mGlobalKotobaInput" value="${escapeHtml(state.globalQuery)}" placeholder="🔍 Cari kanji / kana / romaji / arti...">
      <button type="button" class="m-gkb-clear" id="btnMobGlobalClear" ${state.globalQuery ? "" : "hidden"}>×</button>
    </div>
    <div class="m-chip-row">
      <button type="button" class="m-chip ${state.globalDir === "all" ? "is-active" : ""}" data-mgk-dir="all">Semua</button>
      <button type="button" class="m-chip ${state.globalDir === "jp-id" ? "is-active" : ""}" data-mgk-dir="jp-id">JP → ID</button>
      <button type="button" class="m-chip ${state.globalDir === "id-jp" ? "is-active" : ""}" data-mgk-dir="id-jp">ID → JP</button>
    </div>
    <div id="mGlobalKotobaResults"></div>
  `;
  renderMobGlobalSearchResults();
}

function bindMobGlobalSearchEvents() {
  $("btnMobGlobalSearch")?.addEventListener("click", () => {
    state.globalPanelOpen = !state.globalPanelOpen;
    renderMobGlobalSearchPanel();
    if (state.globalPanelOpen) $("mGlobalKotobaInput")?.focus();
  });
  const panel = $("mGlobalSearchPanel");
  if (!panel) return;
  panel.addEventListener("input", (e) => {
    if (e.target.id === "mGlobalKotobaInput") {
      state.globalQuery = e.target.value;
      state.globalShowAll = false;
      const clr = $("btnMobGlobalClear");
      if (clr) clr.hidden = !state.globalQuery;
      renderMobGlobalSearchResults();
    }
  });
  panel.addEventListener("click", (e) => {
    const sp = e.target.closest("[data-mspeak]");
    if (sp) {
      stopSpeech();
      speakJa(sp.getAttribute("data-mspeak"), sp);
      return;
    }
    if (e.target.closest("#btnCloseMobGlobalSearch")) {
      state.globalPanelOpen = false;
      renderMobGlobalSearchPanel();
      return;
    }
    if (e.target.closest("#btnMobGlobalClear")) {
      state.globalQuery = "";
      state.globalShowAll = false;
      const inp = $("mGlobalKotobaInput");
      if (inp) { inp.value = ""; inp.focus(); }
      const clr = $("btnMobGlobalClear");
      if (clr) clr.hidden = true;
      renderMobGlobalSearchResults();
      return;
    }
    if (e.target.closest("#btnMobGlobalSrcMinna")) {
      if (state.globalSrcMinna && !state.globalSrcIrodori) { state.globalSrcMinna = false; state.globalSrcIrodori = true; ensureMobIrodoriA2Vocab(); }
      else state.globalSrcMinna = !state.globalSrcMinna;
      renderMobGlobalSearchPanel();
      return;
    }
    if (e.target.closest("#btnMobGlobalSrcIrodori")) {
      if (state.globalSrcIrodori && !state.globalSrcMinna) { state.globalSrcIrodori = false; state.globalSrcMinna = true; }
      else state.globalSrcIrodori = !state.globalSrcIrodori;
      if (state.globalSrcIrodori) ensureMobIrodoriA2Vocab();
      renderMobGlobalSearchPanel();
      return;
    }
    const dirBtn = e.target.closest("[data-mgk-dir]");
    if (dirBtn) {
      state.globalDir = sanitizeKotobaSearchDir(dirBtn.getAttribute("data-mgk-dir"));
      panel.querySelectorAll("[data-mgk-dir]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-mgk-dir") === state.globalDir));
      renderMobGlobalSearchResults();
      return;
    }
    if (e.target.closest("#btnMobGlobalShowAll")) {
      state.globalShowAll = true;
      renderMobGlobalSearchResults();
      return;
    }
    const openMinna = e.target.closest("[data-mgk-open-minna]");
    if (openMinna) {
      const targetBab = clampRouteBab(Number(openMinna.getAttribute("data-mgk-open-minna")) || BAB_RANGE.MIN);
      const wid = openMinna.getAttribute("data-mgk-word-id") || "";
      state.globalPanelOpen = false;
      renderMobGlobalSearchPanel();
      state.bab = targetBab;
      state.tab = "kotoba";
      state.kotobaMode = "list";
      state.kotobaPoolFilter = "all";
      state.kotobaSearch = "";
      state.kotobaSearchGlobal = false;
      state.kotobaFocusId = wid;
      renderTab();
      setTimeout(() => {
        const safeId = CSS && CSS.escape ? CSS.escape(wid) : wid;
        const el = document.querySelector(`[data-mitem-wrap="${safeId}"], [data-mcard-wrap="${safeId}"]`);
        if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
    }
  });
}

function init() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qMode = params.get("mode");
    if (qMode === "mobile") {
      window.localStorage.setItem("mnn_n4_ui_mode", "mobile");
      params.delete("mode");
      const qs = params.toString();
      const cleanUrl = window.location.pathname + (qs ? `?${qs}` : "") + (window.location.hash || "");
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", cleanUrl);
      }
    }
  } catch {
    // ignore
  }
  state.theme = loadTheme(window.localStorage);
  state.prefs = loadPrefs(window.localStorage);
  if (state.prefs.kotobaEmojiSize && state.prefs.kotobaEmojiSize !== "off") {
    state.prevKotobaEmojiSize = state.prefs.kotobaEmojiSize;
  }
  state.kotobaRomajiMode = state.prefs.kotobaRomajiMode || "on";
  if (state.prefs.kotobaRecallDir) state.kquizDir = state.prefs.kotobaRecallDir;
  const initBatch = state.prefs.kotobaBatchByScope?.[`bab_${state.bab}`];
  if (initBatch) state.kotobaBatchSize = initBatch;
  state.store = loadProfileStore(window.localStorage);

  syncChrome();
  bindEvents();
  bindMobGlobalSearchEvents();
  initMobilePwa();
  if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      if (state.tab === "kaiwa" || state.tab === "choukai") renderTab();
    });
  }

  // URL routing: baca hash lebih dulu, baru render tab yang diminta.
  initRoute("#/kotoba");
  onRouteChange((parts) => applyRoute(parts));
  applyRoute(currentRoute());

  mountN5PrereqGate({
    storage: window.localStorage,
    onPersistError: showQuotaBanner
  });

  // Sinyal ke core/boot-watchdog.js bahwa aplikasi berhasil boot.
  window.__N4_BOOTED__ = true;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
