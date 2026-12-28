import { createOverviewView } from "./views/overview.js";
import { createRefsStatsView } from "./views/refs-stats.js";
import { createModalsView } from "./views/modals.js";
import { createChapterView } from "./views/chapter.js";
import { createFinalExamView } from "./views/final-exam.js";
import { createKotobaView } from "./views/kotoba.js";
import { createKanjiView } from "./views/kanji.js";
import {
  ASSET_VERSION,
  BAB_RANGE,
  N5_PREREQ_URL,
  READING_AID_MODES
} from "./core/config.js";
import { filterTestablePool } from "./core/edition.js";
import { buildProfileBackupJson } from "./core/final-exam.js";
import { inferKotobaEmoji, KOTOBA_EMOJI_SIZES } from "./core/emot-visual.js";
import { escapeHtml, renderFuriganaHtml } from "./core/furigana.js";
import {
  N4_CONJUGATION_LABS,
  filterAndSortChapters,
  getLabByBab,
  isChapterMastered
} from "./core/navigation-lab.js";
import { mountN5PrereqGate } from "./core/prereq-gate.js";
import {
  build as buildRoute,
  current as currentRoute,
  init as initRoute,
  onChange as onRouteChange,
  push as pushRoute,
  replace as replaceRoute
} from "./core/router.js";
import {
  createEmptyProfile,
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
  sanitizeFinalSetup,
  upsertBestScore,
  validateImportPayload
} from "./core/store.js";

import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "./core/question-explain.js";

import {
  KAIWA_TIMING,
  assessAudioSupport,
  computeSafetyTimeoutMs,
  extractKaiwaTtsText,
  isFatalSpeechError,
  resolveJapaneseVoice
} from "./core/voice-router.js";


const READING_AID_LABELS = {
  furigana: "Bacaan: Furigana",
  kanji_only: "Bacaan: Kanji Saja",
  romaji: "Bacaan: Romaji"
};

const FILTER_LABELS = [
  { id: "all", label: "Semua (25)" },
  { id: "26-37", label: "Bab 26–37" },
  { id: "38-50", label: "Bab 38–50" },
  { id: "done", label: "Tuntas ≥80%" },
  { id: "todo", label: "Belum" }
];

function renderMultilineEscHtml(text) {
  return escapeHtml(text).replace(/\r?\n/g, "<br>");
}

const state = {
  theme: "dark",
  prefs: null,
  store: null,
  view: "overview", // "overview" | "chapter" | "lab" | "kanji" | "refs" | "final_exam" | "fondasi" | "stats"
  activeBab: BAB_RANGE.MIN,
  chapterTab: "materi", // "materi" | "kotoba" | "kaiwa" | "choukai" | "dokkai" | "lab" | "quiz"
  chapterFilter: "all",
  chapterSort: "book", // "book" | "todo_first"
  activeLabId: N4_CONJUGATION_LABS[0].id,
  labViewMode: "explore", // "explore" | "drill"
  labDrillLabs: N4_CONJUGATION_LABS.map((l) => l.id),
  labDrillLoop: 1,
  labDrillCustomLoop: 3,
  labDrillHideClue: false,
  labDrillSession: null,
  labItemIdx: {},
  cheatModalOpen: false,
  cheatModalBab: BAB_RANGE.MIN,
  cheatMasterQuery: "",
  cheatMasterTableIdx: "all",
  n3n2Notice: false,
  profileModalOpen: false,
  profileModalError: "",
  profileModalSuccess: "",
  profileResetArmed: false,
  finalExam: null,
  kotobaSearch: "",
  kotobaSearchDir: "all",
  kotobaSearchGlobal: false,
  kotobaFocusId: "",
  overviewKotobaQuery: "",
  overviewKotobaDir: "all",
  overviewSrcMinna: true,
  overviewSrcIrodori: false,
  overviewKotobaShowAll: false,
  irodoriA2VocabLoading: false,
  irodoriA2VocabError: false,
  irodoriA2VocabLoaded: false,
  kotobaSubMode: "flip", // "flip" | "list" | "kquiz"
  kotobaPoolFilter: "all", // "all" | "unmastered" | "mastered" | "review"
  kotobaShowLegacy: false,
  kotobaWaveSize: "10",
  kotobaBatchSize: "10", // "5" | "10" | "15" | "all"
  kotobaGridPage: 0,
  kotobaFlippedMap: {},
  kotobaFlipDir: "jp2id", // "jp2id" | "id2jp"
  kotobaAutoAudio: false,
  kotobaRomajiMode: "on", // "on" | "back" | "off"
  kotobaShuffledOrder: null,
  kotobaTableHideMeaning: false,
  kotobaTableRevealed: {},
  prevKotobaEmojiSize: "large",
  flashSession: null,
  kquizScope: "chapter", // "chapter" | "all" | "unmastered" | "review" | "wrong"
  kquizDir: "jp2id", // "jp2id" | "id2jp" | "mix"
  kquizCount: 20,
  kquizMode: "mcq", // "mcq" | "recall" | "mixed"
  kquizSession: null,
  kanjiFilterBab: "all",
  kanjiCategory: "all", // "all" | "kerja" | "benda" | "sifat" | "lain" | "on_only" | "lintas_bab"
  kanjiDataset: "dek", // "dek" | "kotoba"
  kanjiViewMode: "deck", // "deck" | "write" | "drill"
  kanjiSearch: "",
  kanjiQuizMode: "mix", // "mix" | "read" | "meaning" | "jukugo"
  kanjiQuizScope: "core", // "core" | "all" | "custom"
  kanjiQuizSelected: [],
  kanjiQuizCount: 15, // 10 | 15 | 20 | "all"
  kanjiQuizOrder: "shuffle", // "ordered" | "shuffle"
  kanjiQuizPlayMode: "hafalan", // "hafalan" | "locked"
  kanjiQuizDistractorMode: "pool_first", // "pool_first" | "catalog"
  kanjiQuizFormat: "mcq", // "mcq" | "input" | "mix"
  kanjiQuizInput: "",
  kanjiQuizSession: null,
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
  kanjiWriteBusy: false,
  kanjiWriteRenderToken: 0,
  kanjiDrillMode: "kanji2arti", // "kanji2arti" | "kanji2read" | "arti2kanji"
  kanjiDrillBabs: [26],
  kanjiDrillOrder: "ordered", // "ordered" | "shuffle"
  kanjiDrillLoop: 1,
  kanjiDrillCustomLoop: 3,
  kanjiDrillHideClue: false,
  kanjiDrillSession: null,
  quizSetupLimit: 20,
  quizShuffle: true,
  quiz: null,
  kaiwaQuizSession: null,
  refCategory: "all", // "all" | "buku_hidup" | "buku_lampiran" | "rambu" | "administrasi" | "komunikasi" | "survive" | "mensetsu"
  fondasiCategory: "all",
  refQuizSession: null,
  mensetsuCategory: "all",
  refSearch: "",
  finalReviewFilter: "all",
  finalConfirmOpen: false,
  exitExamModalOpen: false,
  pendingExitExamAction: null,
  dokkaiSession: null,
  dokkaiSessionNo: 1,
  dokkaiShowId: false,
  dokkaiShowRomaji: false,
  speakingId: null,
  kaiwaStyle: "formal", // "formal" | "casual" | "situasi"
  kaiwaSituasiIdx: 0,
  kaiwaSituasiFilter: "all", // "all" | "formal" | "casual"
  kaiwaCasualExtraIdx: null,
  choukaiSession: null,
  choukaiSessionNo: 1,
  choukaiAudioVerified: false,
  choukaiAudioTested: false,
  choukaiAudioWarned: false,
  choukaiForceTranscript: false,
  choukaiTestStatusText: "",
  kaiwaListenRepeat: false,
  kaiwaMuteGender: "off", // "off" | "male" | "female"
  kaiwaHideId: false,
  kaiwaRate: 1.0,
  kaiwaSwapGender: false,
  kaiwaMaleURI: "",
  kaiwaFemaleURI: "",
  kaiwaStatusText: "",
  kaiwaTimer: null,
  kaiwaToken: 0,
  deferredPrompt: null
};

const $ = (id) => document.getElementById(id);

// ===== URL ROUTING (hash) =====
// Rute PC:
//   #/                     Peta Bab 26–50
//   #/bab/26               Bab 26 · materi
//   #/bab/26/kotoba        Bab 26 · tab kotoba / kaiwa / choukai / dokkai / lab / quiz
//   #/lab                  Lab Konjugasi Global
//   #/kanji                Kanji
//   #/refs[/<kategori>]    Panduan Jepang
//   #/tes-akhir            Tes Akhir Bab 26–50
// Rute Mode Mobile (#/modul/26, #/kquiz, #/kanji/26) tetap diterima, supaya
// deep link dari HP tidak berakhir di halaman kosong.
const CHAPTER_TABS = ["materi", "kotoba", "kaiwa", "choukai", "dokkai", "lab", "quiz"];
const REF_CATEGORIES = ["all", "buku_hidup", "buku_lampiran", "rambu", "administrasi", "komunikasi", "survive", "mensetsu"];
// Selama render awal / popstate, perubahan state tidak boleh menambah entri history.
let applyingRoute = true;

function clampRouteBab(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return BAB_RANGE.MIN;
  return Math.max(BAB_RANGE.MIN, Math.min(BAB_RANGE.MAX, Math.round(num)));
}

function buildRouteFromState() {
  if (state.view === "chapter") {
    const parts = ["bab", state.activeBab];
    if (state.chapterTab && state.chapterTab !== "materi") parts.push(state.chapterTab);
    return buildRoute(parts);
  }
  if (state.view === "fondasi") return buildRoute(["fondasi"]);
  if (state.view === "stats") return buildRoute(["stats"]);
  if (state.view === "lab") return buildRoute(["lab"]);
  if (state.view === "kanji") return buildRoute(["kanji"]);
  if (state.view === "refs") {
    return buildRoute(state.refCategory && state.refCategory !== "all" ? ["refs", state.refCategory] : ["refs"]);
  }
  if (state.view === "final_exam") return buildRoute(["tes-akhir"]);
  return buildRoute([]);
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

function applyRoute(parts) {
  const p = Array.isArray(parts) ? parts : [];
  const head = String(p[0] || "").toLowerCase();
  applyingRoute = true;
  try {
    if (head === "bab") {
      const tab = CHAPTER_TABS.includes(p[2]) ? p[2] : "materi";
      openView("chapter", clampRouteBab(p[1]), tab, { fromHistory: true });
    } else if (head === "fondasi") {
      openView("fondasi", null, null, { fromHistory: true });
    } else if (head === "stats") {
      openView("stats", null, null, { fromHistory: true });
    } else if (head === "lab") {
      openView("lab", null, null, { fromHistory: true });
    } else if (head === "kanji") {
      openView("kanji", null, null, { fromHistory: true });
    } else if (head === "refs") {
      state.refCategory = REF_CATEGORIES.includes(p[1]) ? p[1] : "all";
      openView("refs", null, null, { fromHistory: true });
    } else if (head === "tes-akhir") {
      openView("final_exam", null, null, { fromHistory: true });
    } else if (head === "modul") {
      // Padanan rute Mode Mobile bila link PC dibuka tanpa gate HP.
      openView("chapter", clampRouteBab(p[1]), "quiz", { fromHistory: true });
    } else if (head === "kotoba") {
      openView("chapter", clampRouteBab(p[1]), "kotoba", { fromHistory: true });
    } else if (head === "kaiwa") {
      openView("chapter", clampRouteBab(p[1]), "kaiwa", { fromHistory: true });
    } else if (head === "choukai") {
      openView("chapter", clampRouteBab(p[1]), "choukai", { fromHistory: true });
    } else if (head === "kquiz") {
      openView("chapter", state.activeBab, "quiz", { fromHistory: true });
    } else {
      openView("overview", null, null, { fromHistory: true });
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

function getAllModules() {
  return [...(window.MNN_N4_MODULES || [])].sort((a, b) => a.num - b.num);
}

function getAllModulesMap() {
  const map = new Map();
  for (const mod of window.MNN_N4_MODULES || []) {
    if (mod && Number.isInteger(mod.num)) map.set(mod.num, mod);
  }
  return map;
}

function getKotobaRawByBab(bab) {
  return (window.MNN_N4_KOTOBA && window.MNN_N4_KOTOBA[String(bab)]) || [];
}

function getAllKotobaRaw() {
  const out = [];
  for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
    out.push(...getKotobaRawByBab(b));
  }
  return out;
}

function getKotobaByBab(bab) {
  return filterTestablePool(getKotobaRawByBab(bab), {
    includeLegacyEdition: state.prefs.includeLegacyEdition
  });
}

function ensureKotobaProfile(prof) {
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
  if (!prof.kotoba.wrongIdsByScope || typeof prof.kotoba.wrongIdsByScope !== "object" || Array.isArray(prof.kotoba.wrongIdsByScope)) {
    prof.kotoba.wrongIdsByScope = {};
  }
  if (!prof.kotoba.seenCounts || typeof prof.kotoba.seenCounts !== "object") {
    prof.kotoba.seenCounts = { quiz: {}, recall: {}, final: {} };
  }
  for (const bucket of ["quiz", "recall", "final"]) {
    if (!prof.kotoba.seenCounts[bucket] || typeof prof.kotoba.seenCounts[bucket] !== "object") {
      prof.kotoba.seenCounts[bucket] = {};
    }
  }
  if (!Array.isArray(prof.kotoba.recallMasteredIds)) prof.kotoba.recallMasteredIds = [];
  if (!prof.kotoba.recallChapterScores || typeof prof.kotoba.recallChapterScores !== "object") prof.kotoba.recallChapterScores = {};
  if (typeof prof.kotoba.recallBestStreak !== "number") prof.kotoba.recallBestStreak = 0;
  if (typeof prof.kotoba.recallTotalClean !== "number") prof.kotoba.recallTotalClean = 0;
  return prof.kotoba;
}

function getActiveKotobaSeenBucket(scope = state.kquizScope, mode = state.kquizMode) {
  if (scope === "all") return "final";
  return mode === "recall" ? "recall" : "quiz";
}

function resolveScopedKotobaQuizPool(prof, scope, bab) {
  const kStats = ensureKotobaProfile(prof);
  const mSet = new Set(kStats?.masteredIds || []);
  const rSet = new Set(kStats?.reviewIds || []);
  const basePool = scope === "all" ? getAllKotobaRaw() : getKotobaRawByBab(bab);
  let pool = basePool;
  if (scope === "unmastered") {
    const sub = basePool.filter((w) => !mSet.has(w.id));
    if (sub.length) pool = sub;
  } else if (scope === "review") {
    const sub = basePool.filter((w) => rSet.has(w.id));
    if (sub.length) pool = sub;
  } else if (scope === "wrong") {
    const wrongInfo = getKotobaWrongPool(prof, bab);
    pool = wrongInfo.pool;
  }
  return { pool, sameBabPool: getKotobaRawByBab(bab) };
}

function getAllKotobaByBabMap() {
  const out = {};
  for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
    out[b] = getKotobaByBab(b);
  }
  return out;
}

function getKotobaWrongPool(prof, bab) {
  const kStats = ensureKotobaProfile(prof);
  const byScope = kStats?.wrongIdsByScope || {};
  const babKey = `bab_${bab}`;
  const babSet = new Set(Array.isArray(byScope[babKey]) ? byScope[babKey] : []);
  const allSet = new Set();
  Object.values(byScope).forEach((arr) => {
    if (Array.isArray(arr)) arr.forEach((id) => allSet.add(id));
  });
  const babWrong = getKotobaRawByBab(bab).filter((w) => babSet.has(w.id));
  const allWrong = getAllKotobaRaw().filter((w) => allSet.has(w.id));
  return {
    babPool: babWrong,
    allPool: allWrong,
    pool: babWrong.length > 0 ? babWrong : allWrong,
    babCount: babWrong.length,
    totalCount: allWrong.length
  };
}

function syncKotobaWrongBucket(prof, scope, card, isCorrect, usedHint = false) {
  const kStats = ensureKotobaProfile(prof);
  if (!kStats || !card?.id) return;
  const byScope = kStats.wrongIdsByScope;
  const sessionKey = scope === "all" ? "all" : `bab_${card.bab || state.activeBab}`;
  const keysToTouch = new Set([sessionKey]);
  if (card.bab) keysToTouch.add(`bab_${card.bab}`);
  if (scope === "wrong") keysToTouch.add("all");

  if (!isCorrect) {
    keysToTouch.forEach((k) => {
      const set = new Set(Array.isArray(byScope[k]) ? byScope[k] : []);
      set.add(card.id);
      byScope[k] = [...set];
    });
  } else if (!usedHint) {
    Object.keys(byScope).forEach((k) => {
      if (k === sessionKey || (card.bab && k === `bab_${card.bab}`) || k === "all") {
        const arr = Array.isArray(byScope[k]) ? byScope[k] : [];
        const next = arr.filter((id) => id !== card.id);
        if (next.length > 0) byScope[k] = next;
        else delete byScope[k];
      }
    });
  }
}

function getBankByBab(bab) {
  const raw = (window.MNN_N4_BANK && window.MNN_N4_BANK[String(bab)]) || [];
  return filterTestablePool(raw, { includeLegacyEdition: state.prefs.includeLegacyEdition });
}

function getKaiwaByBab(bab) {
  const formal = (window.MNN_N4_KAIWA && window.MNN_N4_KAIWA[String(bab)]) || null;
  if (state.kaiwaStyle === "situasi") {
    const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
    const safeIdx = Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, list.length - 1)));
    return list[safeIdx] || formal;
  }
  if (state.kaiwaStyle === "casual") {
    if (Number.isInteger(state.kaiwaCasualExtraIdx)) {
      const extraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
      if (extraList[state.kaiwaCasualExtraIdx]) return extraList[state.kaiwaCasualExtraIdx];
    }
    return (window.MNN_N4_KAIWA_CASUAL && window.MNN_N4_KAIWA_CASUAL[String(bab)]) || formal;
  }
  return formal;
}

function stopSpeech() {
  state.kaiwaToken += 1;
  if (state.kaiwaTimer) {
    clearTimeout(state.kaiwaTimer);
    state.kaiwaTimer = null;
  }
  state.speakingId = null;
  state.kaiwaStatusText = "";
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

function speakUtteranceSafely(utter, token, needsDelay, onErrorCb) {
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

function renderAudioSupportBannerHtml(support, { showChoukaiHint = false } = {}) {
  const s = support || assessAudioSupport(window);
  const cls = s.tone === "danger" ? "is-danger" : s.tone === "warn" ? "is-warn" : "is-ok";
  const extra =
    !s.canPlay && showChoukaiHint
      ? `<div style="margin-top:4px;font-weight:700;">💡 Karena audio tidak aktif, tombol <strong>👀 Intip Transkrip</strong> bisa dipakai agar latihan Choukai tetap berjalan tanpa suara.</div>`
      : "";
  return `
    <div class="audio-support-banner ${cls}" role="status">
      <div style="font-weight:700;">${escapeHtml(s.title)}</div>
      <div style="font-size:12.5px;margin-top:2px;">${escapeHtml(s.message)}</div>
      ${extra}
    </div>
  `;
}

function speakJapanese(text, { gender = "neutral", slot = 0, tempo = "normal", onStart, onEnd, onError } = {}) {
  const support = assessAudioSupport(window);
  if (!support.canPlay) {
    stopSpeech();
    state.kaiwaStatusText = `${support.title} — ${support.message}`;
    if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
    onError?.("unsupported");
    return;
  }
  const wasBusy = stopSpeech();
  const clean = extractKaiwaTtsText(text);
  if (!clean) return;
  const token = state.kaiwaToken;
  const voices = window.speechSynthesis.getVoices?.() || [];
  const resolved = resolveJapaneseVoice(voices, {
    gender,
    slot,
    tempo,
    baseRate: state.kaiwaRate,
    swapGender: state.kaiwaSwapGender,
    manualMaleURI: state.kaiwaMaleURI,
    manualFemaleURI: state.kaiwaFemaleURI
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
      state.kaiwaStatusText = `⚠️ Gagal memutar audio (${errCode || "TTS error"}). Pastikan browser mendukung suara ja-JP.`;
      if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
      onError?.(errCode || "error");
      return;
    }
    if (typeof onEnd === "function") onEnd();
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
      state.kaiwaStatusText = "⚠️ Mesin audio browser tidak merespons. Pemutaran dihentikan otomatis agar tidak macet.";
      if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
      onError?.("watchdog");
    }
  }, KAIWA_TIMING.STARTUP_WATCHDOG_MS);
  state.kaiwaTimer = setTimeout(() => done(false), computeSafetyTimeoutMs(clean, resolved.rate));
  utter.onend = () => done(false);
  utter.onerror = (ev) => {
    if (isFatalSpeechError(ev?.error)) done(true, ev?.error || "error");
    else cleanupTimers();
  };
  speakUtteranceSafely(utter, token, wasBusy, (err) => {
    done(true, err?.message || "speak_exception");
  });
}

function playSpeechQueue(queue, { listenRepeat = false, onUpdate = renderWorkspace } = {}) {
  const support = assessAudioSupport(window);
  if (!support.canPlay) {
    stopSpeech();
    state.kaiwaStatusText = `${support.title} — ${support.message}`;
    onUpdate();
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
      onUpdate();
      return;
    }
    const item = queue[cursor++];
    state.speakingId = item.id;
    const isMuted = Boolean(item.muted);
    const clean = extractKaiwaTtsText(item.entry);

    const scheduleNext = () => {
      if (state.kaiwaToken !== token) return;
      if (item.isDialog && listenRepeat) {
        state.kaiwaStatusText = "🔁 Giliran Anda menirukan (jeda 4 detik)...";
        onUpdate();
        state.kaiwaTimer = setTimeout(step, KAIWA_TIMING.LISTEN_REPEAT_PAUSE_MS);
      } else {
        state.kaiwaTimer = setTimeout(step, Number(item.gapAfterMs) || KAIWA_TIMING.NORMAL_GAP_MS);
      }
    };

    if (isMuted) {
      state.kaiwaStatusText = `🎭 Giliran peran Anda (${item.gender === "male" ? "Pria" : "Wanita"} · hening 2,6 dtk)...`;
      onUpdate();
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
      baseRate: state.kaiwaRate,
      swapGender: state.kaiwaSwapGender,
      manualMaleURI: state.kaiwaMaleURI,
      manualFemaleURI: state.kaiwaFemaleURI
    });
    state.kaiwaStatusText = `🔊 Memutar ${item.label || item.id} · ${resolved.label}`;
    onUpdate();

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
      scheduleNext();
    };

    const abortPlayback = (reasonMsg) => {
      if (settled || state.kaiwaToken !== token) return;
      settled = true;
      stopSpeech();
      state.kaiwaStatusText = reasonMsg;
      onUpdate();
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
        abortPlayback("⚠️ Audio tidak keluar / tidak didukung aktif di browser ini. Pemutaran dihentikan agar baris tidak bergerak paksa.");
      }
    }, KAIWA_TIMING.STARTUP_WATCHDOG_MS);

    state.kaiwaTimer = setTimeout(finishLine, computeSafetyTimeoutMs(clean, resolved.rate));
    utter.onend = finishLine;
    utter.onerror = (ev) => {
      if (isFatalSpeechError(ev?.error)) {
        abortPlayback(`⚠️ Pemutaran audio gagal (${ev?.error || "TTS error"}). Pemutaran dihentikan.`);
      } else {
        cleanupTimers();
      }
    };
    speakUtteranceSafely(utter, token, isFirstStep && initialWasBusy, (err) => {
      abortPlayback(`⚠️ Gagal memanggil mesin suara browser: ${err?.message || "TTS error"}.`);
    });
  };

  step();
  return true;
}

function playFullKaiwa(kaiwa) {
  if (!kaiwa) return;
  const roleMap = new Map();
  const genderSlots = { male: 0, female: 0, neutral: 0 };
  (kaiwa.roles || []).forEach((r) => {
    const g = r.gender === "male" || r.gender === "female" ? r.gender : "neutral";
    const slot = genderSlots[g]++;
    roleMap.set(r.id, { ...r, slot });
  });

  const queue = [];
  if (state.prefs?.kaiwaWithIntro !== false && (kaiwa.intro?.tts || kaiwa.intro?.jp)) {
    queue.push({ id: "intro", label: "Intro CD", isDialog: false, entry: kaiwa.intro, gender: "female", slot: 0, tempo: kaiwa.intro.tempo || "tenang" });
  }
  (kaiwa.lines || []).forEach((line, idx) => {
    const role = roleMap.get(line.speakerId);
    const gender = line.gender || role?.gender || "neutral";
    queue.push({
      id: `line-${idx}`,
      label: `Baris ${idx + 1}`,
      isDialog: true,
      muted: state.kaiwaMuteGender !== "off" && gender === state.kaiwaMuteGender,
      entry: line,
      gender,
      slot: role?.slot || 0,
      tempo: role?.tempo || "normal"
    });
  });
  if (state.prefs?.kaiwaWithIntro !== false && (kaiwa.outro?.tts || kaiwa.outro?.jp)) {
    queue.push({ id: "outro", label: "Penutup CD", isDialog: false, entry: kaiwa.outro, gender: "female", slot: 0, tempo: kaiwa.outro.tempo || "tenang" });
  }
  playSpeechQueue(queue, { listenRepeat: state.kaiwaListenRepeat });
}

function playChoukaiQuestion(q) {
  if (!q || !Array.isArray(q.audioLines)) return;
  const queue = q.audioLines.map((l, idx) => ({
    id: `choukai-line-${idx}`,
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
      id: "choukai-prompt",
      label: "Pertanyaan",
      isDialog: false,
      muted: false,
      entry: q.prompt,
      gender: "female",
      slot: 0,
      tempo: "normal"
    });
  }
  playSpeechQueue(queue, { listenRepeat: false });
}

function showQuotaBanner(res) {
  const banner = $("storageQuotaBanner");
  if (!banner) return;
  if (!res || res.ok) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }
  banner.hidden = false;
  banner.textContent = res.message || "Gagal menyimpan progres lokal.";
}

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  const metaTheme = document.querySelector?.('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#141923" : "#f6f4ef");
  const label = $("themeLabel");
  const btn = $("btnToggleTheme");
  if (label) label.textContent = state.theme === "dark" ? "Gelap" : "Terang";
  if (btn) btn.setAttribute("aria-pressed", String(state.theme === "dark"));
}

function syncTopbarHeight() {
  const topbar = document.querySelector?.(".topbar");
  if (topbar && topbar.offsetHeight > 0) {
    document.documentElement.style.setProperty("--topbar-h", `${topbar.offsetHeight}px`);
  }
}

function applyReadingAid(mode) {
  const safeMode = READING_AID_MODES.includes(mode) ? mode : "furigana";
  document.body.setAttribute("data-reading-aid", safeMode);
  const label = $("readingAidLabel");
  if (label) label.textContent = READING_AID_LABELS[safeMode];
}

function applyLegacyEditionToggle(enabled) {
  const active = Boolean(enabled);
  const btn = $("btnToggleLegacyEdition");
  const lbl = $("legacyEditionLabel");
  if (lbl) lbl.textContent = active ? "Materi Lama Tes: ON (Ed. 1+2)" : "Materi Lama Tes: OFF";
  if (btn) {
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("pill-btn-warn", active);
  }
}

function updateCheatButtonLabel() {
  const lbl = $("cheatBtnLabel");
  if (!lbl) return;
  lbl.textContent =
    state.view === "chapter" && state.activeBab
      ? `⚡ Rumus Bab ${state.activeBab}`
      : "⚡ Rumus Cepat";
}

function updateProfileButtonLabel() {
  const lbl = $("profileBtnLabel");
  const prof = getActiveProfile();
  if (lbl) lbl.textContent = `👤 ${prof?.name || "Profil"}`;
}

function getKotobaEmojiSize() {
  const size = state.prefs?.kotobaEmojiSize;
  return KOTOBA_EMOJI_SIZES.includes(size) ? size : "large";
}

function kotobaEmojiHtml(card, extraClass = "") {
  const size = getKotobaEmojiSize();
  if (size === "off") return "";
  const emoji = inferKotobaEmoji(card);
  if (!emoji) return "";
  const sizeCls = size === "large" ? "kotoba-emoji-lg" : "kotoba-emoji-md";
  return `<span class="kotoba-emoji ${sizeCls} ${extraClass}" aria-hidden="true">${emoji}</span>`;
}

function setKotobaEmojiSize(size) {
  if (!KOTOBA_EMOJI_SIZES.includes(size)) return;
  if (size !== "off") state.prevKotobaEmojiSize = size;
  state.prefs.kotobaEmojiSize = size;
  showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
  renderWorkspace();
}

function toggleQuickKotobaEmoji() {
  const current = getKotobaEmojiSize();
  if (current === "off") {
    const restore = state.prevKotobaEmojiSize && state.prevKotobaEmojiSize !== "off"
      ? state.prevKotobaEmojiSize
      : "large";
    setKotobaEmojiSize(restore);
  } else {
    state.prevKotobaEmojiSize = current;
    setKotobaEmojiSize("off");
  }
}

function renderEmojiSizeChipsHtml() {
  const active = getKotobaEmojiSize();
  return KOTOBA_EMOJI_SIZES.map((size) => {
    const label = size === "large" ? "😀 Gede" : size === "normal" ? "🙂 Normal" : "🚫 OFF";
    return `<button type="button" class="filter-chip ${active === size ? "is-active" : ""}" data-emoji-size="${size}">${label}</button>`;
  }).join("");
}

/** Label soal Tes Akhir tanpa menduplikasi "Bab X" (badge bank sudah memuatnya). */
function examBadgeLabel(q) {
  const badge = String(q?.badge || "").trim();
  const bab = q?.bab ? `Bab ${q.bab}` : "";
  if (!badge) return bab || "Tes Akhir";
  if (badge.startsWith("Bab ")) return badge;
  return bab ? `${bab} · ${badge}` : badge;
}

/**
 * Merender kotak Jawaban Cepat + Pembahasan + Analisis 4 opsi A/B/C/D (auto-open bila salah).
 */
function renderQuestionExplainBox(q, pickedIdx, { showRomaji = true, clsPrefix = "opt-exp", showOptionId = true, alwaysOpen = false } = {}) {
  if (!q) return "";
  const hasPicked = pickedIdx !== undefined && pickedIdx !== null;
  const isWrong = hasPicked && pickedIdx !== q.answer;
  const openBreakdown = alwaysOpen || isWrong;
  const qa = getQuestionQuickAnswer(q);
  const breakdown = renderOptionBreakdownHtml(q, pickedIdx, { clsPrefix, showRomaji, showOptionId });
  return `
    <div class="explain-box ${isWrong ? "is-wrong-state" : ""}" style="margin-top:12px;">
      ${
        qa
          ? `<div class="quick-answer-pill">⚡ <strong>Jawaban Cepat:</strong> ${renderFuriganaHtml(qa)}</div>`
          : ""
      }
      ${q.explain && q.explain !== qa ? `<div class="explain-main-text"><strong>Pembahasan:</strong> ${renderFuriganaHtml(q.explain || "")}</div>` : ""}
      ${
        breakdown
          ? `<details class="explain-breakdown" ${openBreakdown ? "open" : ""}>
              <summary>${isWrong ? "🔍 Analisis Lengkap 4 Opsi (A / B / C / D) — dibuka otomatis" : "🔍 Lihat Analisis 4 Opsi (A / B / C / D)"}</summary>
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

function shuffleCopy(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderFilterChipsHtml(activeFilter) {
  return FILTER_LABELS.map(
    (f) =>
      `<button type="button" class="filter-chip ${activeFilter === f.id ? "is-active" : ""}" data-ch-filter="${f.id}">${escapeHtml(f.label)}</button>`
  ).join("");
}

function renderSidebar() {
  const list = $("chapterList");
  const progressText = $("sidebarProgressText");
  const progressBar = $("sidebarProgressBar");
  const progressFill = $("sidebarProgressFill");
  const profile = getActiveProfile();
  const chaptersScore = profile.chapters || {};
  const allMods = getAllModules();

  const masteredCount = allMods.filter((m) => isChapterMastered(chaptersScore, m.num)).length;
  const pct = Math.round((masteredCount / BAB_RANGE.TOTAL) * 100);

  if (progressText) progressText.textContent = `${masteredCount} / ${BAB_RANGE.TOTAL} bab`;
  if (progressBar) progressBar.setAttribute("aria-valuenow", String(masteredCount));
  if (progressFill) progressFill.style.width = `${pct}%`;

  if (!list) return;
  const finalBest = profile.finalExam?.bestPct != null ? `${profile.finalExam.bestPct}%` : "26–50";
  const jftBest = Array.isArray(profile.jftHistory) && profile.jftHistory.length > 0
    ? Math.max(...profile.jftHistory.map((j) => Number(j?.scaledScore) || 0))
    : null;
  const kwCount = Object.keys(profile.kanjiWrite || {}).length;
  const histCount = (profile.history || []).length;
  const globalItems = [
    `<button type="button" class="chapter-nav-item ${state.view === "overview" ? "is-active" : ""}" data-nav="overview"><span>🏠 Peta Bab 26–50</span><span class="stat-lbl">${allMods.length}/25</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "fondasi" ? "is-active" : ""}" data-nav="fondasi"><span>🧱 Fondasi &amp; Trik N4</span><span class="stat-lbl">6 Pola</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "lab" ? "is-active" : ""}" data-nav="lab"><span>🧪 Lab Konjugasi N4</span><span class="stat-lbl">${N4_CONJUGATION_LABS.length} lab</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "kanji" ? "is-active" : ""}" data-nav="kanji"><span>✍️ Kanji &amp; Tulis N4</span><span class="stat-lbl">${kwCount}/${(window.MNN_N4_KANJI || []).length}</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "refs" ? "is-active" : ""}" data-nav="refs"><span>🇯🇵 Referensi &amp; Mensetsu</span><span class="stat-lbl">${(window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || []).length}+1</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "stats" ? "is-active" : ""}" data-nav="stats"><span>📊 Statistik &amp; Riwayat</span><span class="stat-lbl">${histCount}</span></button>`,
    `<button type="button" class="chapter-nav-item ${state.view === "final_exam" ? "is-active" : ""}" data-nav="final_exam"><span>🏆 Tes Akhir Bab 26–50</span><span class="stat-lbl">${escapeHtml(finalBest)}</span></button>`,
    `<a class="chapter-nav-item" id="linkOpenJft" href="./jft/" title="Buka Ruang Simulasi Tryout JFT-Basic A2 (Terisolasi · Khusus Desktop)"><span>🎓 Tryout JFT-Basic</span><span class="stat-lbl">${jftBest ? `${jftBest}/250` : "A2 · 51"}</span></a>`,
    `<button type="button" class="chapter-nav-item" data-profile-open="1"><span>👤 Profil &amp; Backup</span><span class="stat-lbl">${escapeHtml(profile.name)}</span></button>`
  ];

  const shownMods = filterAndSortChapters(allMods, {
    filter: state.chapterFilter,
    sort: state.chapterSort,
    chapterScores: chaptersScore
  });

  const chapterItems = shownMods.map((mod) => {
    const bab = mod.num;
    const isActive = state.view === "chapter" && state.activeBab === bab;
    const score = chaptersScore?.[String(bab)]?.bestPct;
    const mastered = isChapterMastered(chaptersScore, bab);
    const hasLab = Boolean(getLabByBab(bab));
    const rightBadge = score != null ? (mastered ? `✓ ${score}%` : `${score}%`) : `${getBankByBab(bab).length} soal`;
    return `
      <button type="button" class="chapter-nav-item ${isActive ? "is-active" : ""} ${mastered ? "is-mastered" : ""}" data-bab="${bab}">
        <span>Bab ${bab}${hasLab ? " 🧪" : ""}</span>
        <span class="stat-lbl">${escapeHtml(rightBadge)}</span>
      </button>
    `;
  });

  list.innerHTML = `
    <div class="nav-section-label">Pindah Level Minna &amp; JLPT</div>
    <a class="chapter-nav-item sidebar-level-link" id="linkGoN5" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer" title="Kembali ke Studio Minna no Nihongo I (N5 · Bab 1–25)">
      <span>📗 Kembali ke Web N5</span>
      <span class="stat-lbl">Bab 1–25 ↗</span>
    </a>
    <button type="button" class="chapter-nav-item sidebar-level-soon" id="btnN3N2ComingSoon" aria-expanded="${state.n3n2Notice}" title="Materi JLPT N3 &amp; N2 sedang disiapkan">
      <span>📚 JLPT N3 &amp; N2</span>
      <span class="soon-pill">Coming Soon</span>
    </button>
    ${state.n3n2Notice ? `<div class="trap-box" id="sidebarSoonNote" style="font-size:11.5px;padding:8px 10px;">🚧 Seri lanjutan <strong>JLPT N3 &amp; N2</strong> sedang dalam persiapan (Coming Soon)!</div>` : ""}
    <a class="chapter-nav-item sidebar-level-link" id="linkOpenIrodori" href="./irodori/" title="Buka Jalur Irodori A2 (初級 1 &amp; 2) · Hidup &amp; Kerja di Jepang (36 Bab · 147 Can-do)">
      <span>🎨 Irodori A2 · Hidup &amp; Kerja</span>
      <span class="stat-lbl">147 Can-do →</span>
    </a>
    <div class="nav-section-label">Menu Studio</div>
    ${globalItems.join("")}
    <div class="nav-section-label">Filter &amp; Urutan Bab</div>
    <div class="sort-row">
      <button type="button" class="filter-chip ${state.chapterSort === "book" ? "is-active" : ""}" data-ch-sort="book">Urut Buku</button>
      <button type="button" class="filter-chip ${state.chapterSort === "todo_first" ? "is-active" : ""}" data-ch-sort="todo_first">Belum Tuntas</button>
    </div>
    <div class="filter-chips">${renderFilterChipsHtml(state.chapterFilter)}</div>
    <div class="nav-section-label">Daftar Bab (${shownMods.length})</div>
    ${chapterItems.join("") || `<p class="stat-lbl" style="padding:6px;">Belum ada bab pada filter ini.</p>`}
  `;
}

function renderFormulaBoxHtml(item) {
  const hasSubs = Array.isArray(item?.subFormulas) && item.subFormulas.length > 0;
  if (!item?.formula && !hasSubs) return "";
  const subHtml = hasSubs
    ? `
      <div class="subformula-list">
        ${item.subFormulas.map((sf) => `
          <div class="subformula-item">
            ${sf.label ? `<span class="subformula-label">${renderFuriganaHtml(sf.label)}</span>` : ""}
            <div class="subformula-jp">${renderFuriganaHtml(sf.jp || "")}</div>
            ${sf.romaji ? `<div class="romaji">${renderMultilineEscHtml(sf.romaji)}</div>` : ""}
            ${sf.id ? `<div class="subformula-id">${renderFuriganaHtml(sf.id)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    `
    : "";
  return `
    <div class="formula-box">
      ${item.formula ? `<div class="formula-jp">${renderFuriganaHtml(item.formula)}</div>` : ""}
      ${item.formulaRomaji ? `<div class="romaji">${renderMultilineEscHtml(item.formulaRomaji)}</div>` : ""}
      ${item.formulaId ? `<div style="font-size:13px;font-weight:500;font-family:var(--font-body);color:var(--color-ink-muted);margin-top:4px;">${renderFuriganaHtml(item.formulaId)}</div>` : ""}
      ${subHtml}
    </div>
  `;
}

function renderNonExamplesHtml(list) {
  if (!Array.isArray(list) || list.length === 0) return "";
  return `
    <div class="nonexample-list">
      <div class="human-step-label">4 · Kontras Benar vs Salah</div>
      ${list.map((nx) => `
        <div class="nonexample-item">
          <div class="nonexample-pair">
            <div class="nonexample-right">
              <span class="nonexample-badge is-right">✓ Benar</span>
              <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(nx.rightJp || "")}</div>
              ${nx.rightRomaji ? `<div class="romaji">${renderMultilineEscHtml(nx.rightRomaji)}</div>` : ""}
              ${nx.rightId ? `<div class="nonexample-id">${renderFuriganaHtml(nx.rightId)}</div>` : ""}
            </div>
            <div class="nonexample-wrong">
              <span class="nonexample-badge is-wrong">❌ Salah</span>
              <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(nx.wrongJp || "")}</div>
              ${nx.wrongRomaji ? `<div class="romaji">${renderMultilineEscHtml(nx.wrongRomaji)}</div>` : ""}
            </div>
          </div>
          ${nx.why ? `<div class="nonexample-why">${renderFuriganaHtml(nx.why)}</div>` : ""}
        </div>
      `).join("")}
    </div>
  `;
}

function renderMiniCheckHtml(items, scopePrefix) {
  if (!Array.isArray(items) || items.length === 0) return "";
  return `
    <div class="minicheck-box" data-mc-scope="${escapeHtml(scopePrefix || "mc")}">
      <div class="minicheck-head">
        <span>⚡ 5 · Aksi Langsung (Cek Kilat · Bebas Nilai)</span>
      </div>
      ${items.map((mc, idx) => `
        <div class="minicheck-item" data-mc-idx="${idx}" data-mc-ans="${Number(mc.answer)}">
          <div class="minicheck-prompt">${renderFuriganaHtml(mc.prompt || "")}</div>
          ${mc.promptJp ? `
            <div class="minicheck-prompt-jp">
              <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(mc.promptJp)}</div>
              ${mc.promptRomaji ? `<div class="romaji">${renderMultilineEscHtml(mc.promptRomaji)}</div>` : ""}
            </div>
          ` : ""}
          <div class="minicheck-opts">
            ${(mc.options || []).map((opt, oi) => `
              <button type="button" class="minicheck-opt" data-mc-opt="${oi}">
                <span class="jp-main" style="font-size:15px;">${renderFuriganaHtml(opt.jp || "")}</span>
                ${opt.romaji ? `<span class="romaji">${renderMultilineEscHtml(opt.romaji)}</span>` : ""}
              </button>
            `).join("")}
          </div>
          <div class="minicheck-feedback" hidden></div>
          <div class="minicheck-meta-store" hidden data-right="${escapeHtml(mc.feedbackRight || "Tepat!")}" data-wrong="${escapeHtml(mc.feedbackWrong || "Coba cek rumusnya lagi ya.")}"></div>
          <button type="button" class="minicheck-reset" hidden>↻ Coba lagi</button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderCheatSheetTablesHtml(mod) {
  const cs = mod?.cheatSheet || (Array.isArray(mod?.tables) ? mod : null);
  if (!cs) return `<p class="stat-lbl">Ringkasan cepat belum tersedia.</p>`;
  const tablesHtml = (cs.tables || []).map((tbl) => {
    const headerList = tbl.headers || [];
    const formulaCols = headerList.map((h) => /rumus|pola|partikel|positif|negatif|konjugasi|perubahan/i.test(String(h)));
    const headers = headerList.map((h) => `<th>${renderFuriganaHtml(h)}</th>`).join("");
    const rows = (tbl.rows || [])
      .map(
        (r) =>
          `<tr>${r.map((cell, ci) => `<td${formulaCols[ci] ? ' class="formula-cell"' : ""}>${renderFuriganaHtml(String(cell))}</td>`).join("")}</tr>`
      )
      .join("");
    return `
      <div style="margin-top:12px;">
        <h3 style="font-size:14px;margin-bottom:6px;">${renderFuriganaHtml(tbl.heading || "")}</h3>
        <div class="table-wrap">
          <table class="n4-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>
        </div>
      </div>
    `;
  }).join("");

  return `
    <h2>${renderFuriganaHtml(cs.title || `Ringkasan Bab ${mod?.num || ""}`)}</h2>
    <p style="margin-top:6px;color:var(--color-ink-muted);">${renderFuriganaHtml(cs.takeaway || mod?.shortSummary || "")}</p>
    ${tablesHtml}
  `;
}

function renderWorkspace() {
  syncRoute();
  const ws = $("workspace");
  updateCheatButtonLabel();
  updateProfileButtonLabel();
  if (!ws) return;
  if (state.view === "overview") ws.innerHTML = renderOverview();
  else if (state.view === "fondasi") ws.innerHTML = renderFondasiView();
  else if (state.view === "stats") ws.innerHTML = renderStatsView();
  else if (state.view === "chapter") ws.innerHTML = renderChapterView();
  else if (state.view === "lab") ws.innerHTML = renderLabGlobalView();
  else if (state.view === "kanji") ws.innerHTML = renderKanjiView();
  else if (state.view === "refs") ws.innerHTML = renderRefsView();
  else if (state.view === "final_exam") ws.innerHTML = renderFinalExamView();
  if (state.view === "kanji" && state.kanjiViewMode === "write" && state.kanjiWriteSession && !state.kanjiWriteSession.finished) {
    mountActiveKanjiWriter(false);
  }
}

function openView(view, bab = null, tab = null, opts = {}) {
  if (isFinalExamInProgress()) {
    guardLeaveFinalExam(() => openView(view, bab, tab, opts));
    return;
  }
  stopSpeech();
  const nextBab = bab === null ? null : clampRouteBab(bab);
  // Saat Back/Forward ke bab yang sama, jangan hapus sesi kuis/flashcard yang
  // sedang berjalan.
  const sameChapter = nextBab !== null && state.view === "chapter" && state.activeBab === nextBab;
  state.view = view;
  if (nextBab !== null) {
    state.activeBab = nextBab;
    const savedBatch = state.prefs?.kotobaBatchByScope?.[`bab_${nextBab}`];
    state.kotobaBatchSize = ["5", "10", "15", "all"].includes(savedBatch) ? savedBatch : state.kotobaBatchSize;
    if (!(opts.fromHistory && sameChapter)) {
      state.quiz = null;
      state.flashSession = null;
      state.kquizSession = null;
      state.kaiwaQuizSession = null;
      state.choukaiSession = null;
      state.kotobaShowLegacy = false;
      state.kotobaSearch = "";
      state.kotobaGridPage = 0;
      state.kotobaFlippedMap = {};
      state.kotobaShuffledOrder = null;
      state.kotobaTableRevealed = {};
      state.dokkaiSession = null;
    }
  }
  if (tab !== null) state.chapterTab = tab;
  $("sidebar")?.classList.remove("is-open");
  $("btnToggleSidebar")?.setAttribute("aria-expanded", "false");
  renderSidebar();
  renderWorkspace();
}

// ===== KONTRAK KONTEKS ARSITEKTUR (ctx) UNTUK MODULARISASI VIEW (ESM) =====
// Satu-satunya antarmuka bagi modul view di web/views/*.js (0 circular import).
// Issue 01: kontrak disiapkan tanpa memindahkan kode fitur atau menduplikasi web/core/*.
const ctx = {
  state,
  data: {
    BAB_RANGE,
    CHAPTER_TABS,
    REF_CATEGORIES,
    FILTER_LABELS,
    READING_AID_LABELS,
    getAllModules,
    getAllModulesMap,
    getKotobaRawByBab,
    getAllKotobaRaw,
    getKotobaByBab,
    getAllKotobaByBabMap,
    resolveScopedKotobaQuizPool,
    getKotobaWrongPool,
    getBankByBab,
    getKaiwaByBab,
    getDokkai: (...args) => getDokkai(...args),
    getDokkaiSession: (...args) => getDokkaiSession(...args),
    getCombinedN4KanjiCatalogMemo: (...args) => getCombinedN4KanjiCatalogMemo(...args),
    getKanjiWritePool: (...args) => getKanjiWritePool(...args),
    extractKanjiChars,
    getAllKotobaForGlobalSearch: (...args) => getAllKotobaForGlobalSearch(...args),
    ensureOverviewIrodoriA2Vocab: (...args) => ensureOverviewIrodoriA2Vocab(...args),
    flattenIrodoriA2Vocab: (...args) => flattenIrodoriA2Vocab(...args),
    loadScriptOnceN4: (...args) => loadScriptOnceN4(...args),
    shuffleCopy
  },
  storage: {
    getActiveProfile,
    ensureKotobaProfile,
    getActiveKotobaSeenBucket,
    syncKotobaWrongBucket,
    saveStore: () => {
      const res = persistProfileStore(window.localStorage, state.store);
      showQuotaBanner(res);
      return res;
    },
    savePrefs: () => {
      const res = persistPrefs(window.localStorage, state.prefs);
      showQuotaBanner(res);
      return res;
    },
    saveTheme: (theme) => persistTheme(window.localStorage, theme),
    persistProfileStore,
    persistPrefs,
    persistTheme,
    createEmptyProfile,
    generateProfileId,
    incrementSeenCount,
    recordKanjiReadProgress,
    recordKanjiWriteProgress,
    recordProfileHistory,
    sanitizeFinalSetup,
    upsertBestScore,
    validateImportPayload,
    buildProfileBackupJson
  },
  audio: {
    stopSpeech: (...args) => stopSpeech(...args),
    speakUtteranceSafely: (...args) => speakUtteranceSafely(...args),
    renderAudioSupportBannerHtml: (...args) => renderAudioSupportBannerHtml(...args),
    speakJapanese: (...args) => speakJapanese(...args),
    playSpeechQueue: (...args) => playSpeechQueue(...args),
    playFullKaiwa: (...args) => playFullKaiwa(...args),
    playChoukaiQuestion: (...args) => playChoukaiQuestion(...args)
  },
  nav: {
    clampRouteBab,
    buildRouteFromState,
    syncRoute,
    applyRoute,
    openView: (...args) => openView(...args),
    isFinalExamInProgress: (...args) => isFinalExamInProgress(...args),
    guardLeaveFinalExam: (...args) => guardLeaveFinalExam(...args),
    clearFinalExamSession: (...args) => clearFinalExamSession(...args)
  },
  ui: {
    $,
    renderMultilineEscHtml,
    showQuotaBanner,
    applyTheme,
    syncTopbarHeight,
    applyReadingAid,
    applyLegacyEditionToggle,
    updateCheatButtonLabel,
    updateProfileButtonLabel,
    getKotobaEmojiSize,
    kotobaEmojiHtml,
    setKotobaEmojiSize,
    toggleQuickKotobaEmoji,
    renderEmojiSizeChipsHtml,
    examBadgeLabel,
    renderQuestionExplainBox,
    renderFilterChipsHtml,
    renderFormulaBoxHtml,
    renderNonExamplesHtml,
    renderMiniCheckHtml,
    renderCheatSheetTablesHtml,
    renderSidebar: (...args) => renderSidebar(...args),
    renderWorkspace: (...args) => renderWorkspace(...args),
    renderOverview: (...args) => renderOverview(...args),
    updateOverviewKotobaResultsDom: (...args) => updateOverviewKotobaResultsDom(...args),
    renderChapterView: (...args) => renderChapterView(...args),
    renderKotobaTab: (...args) => renderKotobaTab(...args),
    renderKanjiView: (...args) => renderKanjiView(...args),
    mountActiveKanjiWriter: (...args) => mountActiveKanjiWriter(...args),
    clearKanjiWriteAutoNextTimer: (...args) => clearKanjiWriteAutoNextTimer(...args),
    renderLabStageHtml: (...args) => renderLabStageHtml(...args),
    renderLabDrillHtml: (...args) => renderLabDrillHtml(...args),
    renderLabGlobalView: (...args) => renderLabGlobalView(...args),
    renderFondasiView: (...args) => renderFondasiView(...args),
    renderStatsView: (...args) => renderStatsView(...args),
    renderRefsView: (...args) => renderRefsView(...args),
    renderFinalExamView: (...args) => renderFinalExamView(...args),
    openCheatModal: (...args) => openCheatModal(...args),
    closeCheatModal: (...args) => closeCheatModal(...args),
    renderCheatModal: (...args) => renderCheatModal(...args),
    openExitExamModal: (...args) => openExitExamModal(...args),
    closeExitExamModal: (...args) => closeExitExamModal(...args),
    renderExitExamModal: (...args) => renderExitExamModal(...args),
    openProfileModal: (...args) => openProfileModal(...args),
    closeProfileModal: (...args) => closeProfileModal(...args),
    renderProfileModal: (...args) => renderProfileModal(...args)
  }
};
const kotobaView = createKotobaView(ctx);
const { renderKotobaTab } = kotobaView;

const kanjiView = createKanjiView(ctx);
const {
  renderKanjiView,
  mountActiveKanjiWriter,
  clearKanjiWriteAutoNextTimer,
  getKanjiWritePool,
  getCombinedN4KanjiCatalogMemo
} = kanjiView;

const chapterView = createChapterView(ctx);
const { getDokkai, getDokkaiSession, renderChapterView } = chapterView;

const finalExamView = createFinalExamView(ctx);
const {
  clearFinalExamSession,
  isFinalExamInProgress,
  renderExitExamModal,
  openExitExamModal,
  closeExitExamModal,
  guardLeaveFinalExam,
  nextFinalQ,
  renderFinalExamView
} = finalExamView;

const overviewView = createOverviewView(ctx);
const {
  renderOverview,
  flattenIrodoriA2Vocab,
  loadScriptOnceN4,
  ensureOverviewIrodoriA2Vocab,
  getAllKotobaForGlobalSearch,
  updateOverviewKotobaResultsDom
} = overviewView;

const refsStatsView = createRefsStatsView(ctx);
const {
  renderLabStageHtml,
  renderLabDrillHtml,
  renderLabGlobalView,
  renderFondasiView,
  renderStatsView,
  renderRefsView
} = refsStatsView;

const modalsView = createModalsView(ctx);
const {
  renderCheatModal,
  openCheatModal,
  closeCheatModal,
  renderProfileModal,
  openProfileModal,
  closeProfileModal
} = modalsView;

function bindShellEvents(appCtx) {
  const { state } = appCtx;
  window.addEventListener("resize", syncTopbarHeight);
  $("brandHome")?.addEventListener("click", () => openView("overview"));
  $("btnToggleSidebar")?.addEventListener("click", () => {
    const sidebar = $("sidebar");
    const open = sidebar?.classList.toggle("is-open");
    $("btnToggleSidebar")?.setAttribute("aria-expanded", String(Boolean(open)));
  });

  $("btnOpenCheatModal")?.addEventListener("click", () => openCheatModal(state.activeBab));
  $("btnOpenProfileModal")?.addEventListener("click", openProfileModal);

  $("btnToggleTheme")?.addEventListener("click", () => {
    const next = state.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    showQuotaBanner(persistTheme(window.localStorage, next));
  });

  $("btnCycleReadingAid")?.addEventListener("click", () => {
    const idx = READING_AID_MODES.indexOf(state.prefs.readingAid);
    const next = READING_AID_MODES[(idx + 1) % READING_AID_MODES.length];
    state.prefs.readingAid = next;
    applyReadingAid(next);
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    renderWorkspace();
  });

  $("btnToggleLegacyEdition")?.addEventListener("click", () => {
    state.prefs.includeLegacyEdition = !state.prefs.includeLegacyEdition;
    applyLegacyEditionToggle(state.prefs.includeLegacyEdition);
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    renderSidebar();
    renderWorkspace();
  });

  $("btnSwitchMobile")?.addEventListener("click", () => {
    guardLeaveFinalExam(() => {
      stopSpeech();
      try {
        window.localStorage.setItem("mnn_n4_ui_mode", "mobile");
      } catch {
        // ignore
      }
      try {
        navigator.serviceWorker?.getRegistration?.()?.then((reg) => reg?.update()).catch(() => {});
      } catch {
        // ignore
      }
      window.location.replace("./mobile/?mode=mobile");
    });
  });

  $("sidebar")?.addEventListener("click", (e) => {
    const extLink = e.target.closest("#linkGoN5, #linkOpenJft, #linkOpenIrodori, #linkOverviewIrodori");
    if (extLink) {
      if (isFinalExamInProgress()) {
        e.preventDefault();
        guardLeaveFinalExam(() => {
          if (extLink.target === "_blank") window.open(extLink.href, "_blank", "noopener,noreferrer");
          else window.location.href = extLink.href;
        });
      }
      return;
    }
    if (e.target.closest("#btnN3N2ComingSoon")) {
      state.n3n2Notice = !state.n3n2Notice;
      renderSidebar();
      return;
    }
    const filterBtn = e.target.closest("[data-ch-filter]");
    if (filterBtn) {
      state.chapterFilter = filterBtn.getAttribute("data-ch-filter");
      renderSidebar();
      if (state.view === "overview") renderWorkspace();
      return;
    }
    const sortBtn = e.target.closest("[data-ch-sort]");
    if (sortBtn) {
      state.chapterSort = sortBtn.getAttribute("data-ch-sort");
      renderSidebar();
      if (state.view === "overview") renderWorkspace();
      return;
    }
    const btn = e.target.closest("[data-nav], [data-bab], [data-profile-open]");
    if (!btn) return;
    if (btn.hasAttribute("data-profile-open")) {
      openProfileModal();
      return;
    }
    const nav = btn.getAttribute("data-nav");
    if (nav) {
      openView(nav);
      return;
    }
    const bab = Number(btn.getAttribute("data-bab"));
    if (bab >= BAB_RANGE.MIN && bab <= BAB_RANGE.MAX) {
      openView("chapter", bab);
    }
  });

  $("workspace")?.addEventListener("click", (e) => {
    const mcOptBtn = e.target.closest(".minicheck-opt");
    if (mcOptBtn) {
      const item = mcOptBtn.closest(".minicheck-item");
      if (!item || item.dataset.answered === "1") return;
      const picked = Number(mcOptBtn.dataset.mcOpt);
      const ans = Number(item.dataset.mcAns);
      const isOk = picked === ans;
      item.dataset.answered = "1";
      item.querySelectorAll(".minicheck-opt").forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === ans) btn.classList.add("is-correct");
        else if (idx === picked && !isOk) btn.classList.add("is-wrong");
      });
      const store = item.querySelector(".minicheck-meta-store");
      const msg = isOk
        ? (store ? store.dataset.right : "Tepat!")
        : (store ? store.dataset.wrong : "Kurang tepat.");
      const fb = item.querySelector(".minicheck-feedback");
      if (fb) {
        fb.hidden = false;
        fb.className = `minicheck-feedback ${isOk ? "is-correct" : "is-wrong"}`;
        fb.innerHTML = `<strong>${isOk ? "✓ Tepat!" : "❌ Belum tepat:"}</strong> ${renderFuriganaHtml(msg)}`;
      }
      const resetBtn = item.querySelector(".minicheck-reset");
      if (resetBtn) resetBtn.hidden = false;
      return;
    }
    const mcResetBtn = e.target.closest(".minicheck-reset");
    if (mcResetBtn) {
      const item = mcResetBtn.closest(".minicheck-item");
      if (!item) return;
      delete item.dataset.answered;
      item.querySelectorAll(".minicheck-opt").forEach((btn) => {
        btn.disabled = false;
        btn.classList.remove("is-correct", "is-wrong");
      });
      const fb = item.querySelector(".minicheck-feedback");
      if (fb) {
        fb.hidden = true;
        fb.innerHTML = "";
      }
      mcResetBtn.hidden = true;
      return;
    }
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      speakJapanese(speakBtn.getAttribute("data-speak"));
      return;
    }
    const openCheatBtn = e.target.closest("[data-open-cheat]");
    if (openCheatBtn) {
      const raw = openCheatBtn.getAttribute("data-open-cheat");
      openCheatModal(raw === "master" ? "master" : Number(raw));
      return;
    }
    const openLabBabBtn = e.target.closest("[data-open-bab-lab]");
    if (openLabBabBtn) {
      openView("chapter", Number(openLabBabBtn.getAttribute("data-open-bab-lab")), "lab");
      return;
    }
    const openQuizBabBtn = e.target.closest("[data-open-bab-quiz]");
    if (openQuizBabBtn) {
      openView("chapter", Number(openQuizBabBtn.getAttribute("data-open-bab-quiz")), "quiz");
      return;
    }
    const openBabBtn = e.target.closest("[data-open-bab]");
    if (openBabBtn && !openBabBtn.disabled) {
      openView("chapter", Number(openBabBtn.getAttribute("data-open-bab")));
      return;
    }
    const openViewBtn = e.target.closest("[data-open-view]");
    if (openViewBtn) {
      openView(openViewBtn.getAttribute("data-open-view"));
      return;
    }
    const openRefsCatBtn = e.target.closest("[data-open-refs-cat]");
    if (openRefsCatBtn) {
      state.refCategory = openRefsCatBtn.getAttribute("data-open-refs-cat") || "all";
      openView("refs");
      return;
    }

    const tId = e.target.closest("button")?.id || e.target.id;
    if (tId === "btnStopAudio") {
      stopSpeech();
      renderWorkspace();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.exitExamModalOpen) {
        closeExitExamModal();
        return;
      }
      if (state.finalConfirmOpen) {
        state.finalConfirmOpen = false;
        renderWorkspace();
        return;
      }
      if (state.cheatModalOpen) closeCheatModal();
      if (state.profileModalOpen) closeProfileModal();
      return;
    }
    if (state.finalConfirmOpen || state.exitExamModalOpen || state.cheatModalOpen || state.profileModalOpen) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (e.key === " " && state.view === "chapter" && state.chapterTab === "kotoba" && state.kotobaMode === "flip") {
      if (tag !== "button" && !e.target?.closest?.("[data-kcard-flip]")) {
        e.preventDefault();
        $("btnKotobaFlipAllOpen")?.click();
      }
      return;
    }

    if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      let optBtn = null;
      if (state.view === "final_exam" && isFinalExamInProgress()) {
        optBtn = document.querySelector(`[data-fe-opt="${idx}"]:not([disabled])`);
      } else if (state.view === "chapter" && state.chapterTab === "quiz" && state.quiz && !state.quiz.finished) {
        optBtn = document.querySelector(`[data-pick-opt="${idx}"]:not([disabled])`);
      } else if (state.view === "chapter" && state.chapterTab === "kotoba" && state.kotobaMode === "quiz" && state.kquizSession && !state.kquizSession.finished) {
        optBtn = document.querySelector(`[data-kquiz-opt="${idx}"]:not([disabled])`);
      } else if (state.view === "kanji" && state.kanjiViewMode === "quiz" && state.kanjiQuizSession && !state.kanjiQuizSession.finished) {
        optBtn = document.querySelector(`[data-kanji-opt="${idx}"]:not([disabled])`);
      } else if (state.view === "lab" && state.labViewMode === "drill" && state.labDrillSession && !state.labDrillSession.finished) {
        optBtn = document.querySelector(`[data-lab-drill-opt="${idx}"]:not([disabled])`);
      } else if (state.view === "refs" && state.refQuizSession && !state.refQuizSession.finished) {
        optBtn = document.querySelector(`[data-ref-quiz-opt="${idx}"]:not([disabled])`);
      }
      if (optBtn) {
        e.preventDefault();
        optBtn.click();
      }
      return;
    }

    if (e.key === "Enter" && tag !== "button") {
      if (state.view === "final_exam" && isFinalExamInProgress()) {
        const fe = state.finalExam;
        const canDrillNext = fe.correctionMode === "drill" && fe.answers[fe.idx] !== undefined;
        const canEndNext = fe.correctionMode === "end" && fe.timerMode !== "per_q" && fe.idx + 1 < fe.questions.length;
        if (canDrillNext || canEndNext) {
          e.preventDefault();
          nextFinalQ();
        }
      } else if (state.view === "chapter" && state.chapterTab === "quiz" && state.quiz && !state.quiz.finished && state.quiz.answers?.[state.quiz.idx] !== undefined) {
        e.preventDefault();
        ($("btnQuizNext") || $("btnQuizFinish"))?.click();
      } else if (state.view === "chapter" && state.chapterTab === "kotoba" && state.kotobaMode === "quiz" && state.kquizSession && !state.kquizSession.finished) {
        const nextBtn = $("btnNextDesktopKQuiz");
        if (state.kquizSession.results?.[state.kquizSession.idx] !== undefined && nextBtn && !nextBtn.disabled) {
          e.preventDefault();
          nextBtn.click();
        }
      } else if (state.view === "kanji" && state.kanjiViewMode === "quiz" && state.kanjiQuizSession && !state.kanjiQuizSession.finished) {
        const nextBtn = $("btnNextKanjiQuiz");
        if (nextBtn && !nextBtn.disabled) {
          e.preventDefault();
          nextBtn.click();
        }
      } else if (state.view === "lab" && state.labViewMode === "drill" && state.labDrillSession && !state.labDrillSession.finished && state.labDrillSession.picked !== undefined) {
        e.preventDefault();
        $("btnNextLabDrill")?.click();
      } else if (state.view === "refs" && state.refQuizSession && !state.refQuizSession.finished) {
        const nextBtn = document.querySelector("[data-ref-quiz-next]");
        if (nextBtn && !nextBtn.disabled) {
          e.preventDefault();
          nextBtn.click();
        }
      }
    }
  });
}

let eventsBound = false;
function bindEvents() {
  if (eventsBound) return;
  eventsBound = true;
  bindShellEvents(ctx);
  overviewView.bindEvents();
  kotobaView.bindEvents();
  kanjiView.bindEvents();
  chapterView.bindEvents();
  finalExamView.bindEvents();
  refsStatsView.bindEvents();
  modalsView.bindEvents();
}
function initPwa() {
  const btnInstall = $("btnInstallPwa");
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredPrompt = event;
    if (btnInstall) btnInstall.hidden = false;
  });
  btnInstall?.addEventListener("click", async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    btnInstall.hidden = true;
  });
  if ("serviceWorker" in navigator) {
    // Sengaja TANPA auto-reload, paksa-aktif SW, atau update berkala.
    // Free hosting (Netlify) tidak boleh dibanjiri request dan pengguna tidak
    // boleh terkejut saat halaman tiba-tiba reload. Versi baru tetap terpakai
    // pada kunjungan/refresh berikutnya karena aset shell memakai network-first.
    const registerSw = () => {
      navigator.serviceWorker
        .register(`./sw.js?v=${ASSET_VERSION}`, { updateViaCache: "none" })
        .catch(() => {});
    };
    if (document.readyState === "complete") registerSw();
    else window.addEventListener("load", registerSw, { once: true });
  }
}

function init() {
  state.theme = loadTheme(window.localStorage);
  state.prefs = loadPrefs(window.localStorage);
  state.store = loadProfileStore(window.localStorage);

  state.prevKotobaEmojiSize =
    state.prefs.kotobaEmojiSize && state.prefs.kotobaEmojiSize !== "off"
      ? state.prefs.kotobaEmojiSize
      : "large";

  state.kaiwaRate = Number(state.prefs.speechRate) || 1.0;
  state.kaiwaSwapGender = Boolean(state.prefs.voiceSwapGender);
  state.kaiwaMaleURI = state.prefs.voiceMaleURI || "";
  state.kaiwaFemaleURI = state.prefs.voiceFemaleURI || "";
  state.kotobaRomajiMode = state.prefs.kotobaRomajiMode || "on";
  if (state.prefs.kotobaRecallDir) state.kquizDir = state.prefs.kotobaRecallDir;
  const initBatch = state.prefs.kotobaBatchByScope?.[`bab_${state.activeBab}`];
  if (initBatch) state.kotobaBatchSize = initBatch;

  applyTheme(state.theme);
  applyReadingAid(state.prefs.readingAid);
  applyLegacyEditionToggle(state.prefs.includeLegacyEdition);
  syncTopbarHeight();

  bindEvents();
  initPwa();
  if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
      if (state.profileModalOpen) renderProfileModal();
    });
  }
  renderSidebar();

  // URL routing: baca hash lebih dulu, baru render halaman yang diminta.
  initRoute("#/");
  onRouteChange((parts) => {
    // Tes Akhir berjalan: rute saat ini di-push kembali supaya entri tujuan Back
    // tidak tertimpa, lalu openView() memunculkan konfirmasi keluar yang sudah ada.
    if (isFinalExamInProgress()) pushRoute(buildRouteFromState());
    applyRoute(parts);
  });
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
