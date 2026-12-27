import {
  ASSET_VERSION,
  BAB_RANGE,
  CHAPTER_QUIZ_MAX,
  EXPECTED_QUESTIONS_PER_BAB,
  FINAL_HARD_CAP,
  FINAL_MAX_PER_BAB,
  N4_SYLLABUS_BLOCKS,
  N5_PREREQ_URL,
  READING_AID_MODES
} from "./core/config.js";
import { filterTestablePool, isLegacyOnlyItem } from "./core/edition.js";
import {
  buildFinalDistributionNote,
  buildFinalExamQuestions,
  buildProfileBackupJson,
  clampChapterQuizCount,
  formatExamDurationLabel,
  sampleChapterQuizQuestions,
  validateFinalSetup
} from "./core/final-exam.js";
import { inferKotobaEmoji, KOTOBA_EMOJI_SIZES } from "./core/emot-visual.js";
import { editionBadgeHtml, escapeHtml, jpFuriganaToRomaji, renderFuriganaHtml, stripFuriganaForTts } from "./core/furigana.js";
import {
  N4_CONJUGATION_LABS,
  filterAndSortChapters,
  getLabByBab,
  getLabById,
  getNextRecommendedChapter,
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
import { ensureKanjiWriterAssets, createStrokeWriterSession } from "./core/kanji-writer.js";
import {
  buildConjugationDrillPool,
  buildConjugationDrillQuestion,
  buildKanjiDrillQuestion,
  buildLoopedDeck,
  evaluateMasteryRetry,
  filterKotobaPool,
  queueRequeueItem,
  sanitizeKotobaPoolFilter,
  sanitizeLoopTarget
} from "./core/drill-engine.js";
import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "./core/question-explain.js";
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
  insertKotobaRetryOffset,
  isN4KanjiQuizInputCorrect,
  isRecallAnswerCorrect,
  maskKanjiExampleForTest,
  matchesN4KanjiCategory,
  orderKotobaEd2First,
  recordSkillSessionScore,
  sanitizeKotobaRecallCount,
  shouldShowKotobaPromptEmoji,
  summarizeKotobaRecallAchievements,
  summarizeSeenCounts,
  summarizeSkillBabProgress,
  tagCoreN4KanjiEntries
} from "./core/study-engines.js";
import {
  KAIWA_TIMING,
  assessAudioSupport,
  computeSafetyTimeoutMs,
  describeVoiceRouterStatus,
  extractKaiwaTtsText,
  filterJapaneseVoices,
  isFatalSpeechError,
  resolveJapaneseVoice,
  voiceKeyOf
} from "./core/voice-router.js";
import {
  computeN4SkillPillars,
  computeN4Trend,
  detectN4Weaknesses,
  evaluateN4Achievements
} from "./core/analytics-engine.js";
import { MASTER_RUMUS_N4, filterMasterRumusTables } from "./core/master-rumus-n4.js";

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

let activeWriterInstance = null;

function extractKanjiChars(text) {
  const hits = String(text || "").match(/[\u4e00-\u9faf\u3400-\u4dbf]/g) || [];
  return [...new Set(hits)];
}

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

function renderLabStageHtml(lab) {
  if (!lab || !(lab.items || []).length) {
    return `<section class="block-card"><p>Lab konjugasi tidak ditemukan.</p></section>`;
  }
  const idx = Math.max(0, Math.min(Number(state.labItemIdx[lab.id] || 0), lab.items.length - 1));
  const cur = lab.items[idx];

  const chipsHtml = lab.items
    .map(
      (item, i) => `
      <button type="button" class="lab-chip ${i === idx ? "is-active" : ""}" data-lab-pick="${lab.id}" data-lab-idx="${i}">
        <span style="font-family:var(--font-jp);font-size:15px;">${renderFuriganaHtml(item.masu)}</span>
        <span class="stat-lbl">${escapeHtml(item.arti)}</span>
      </button>
    `
    )
    .join("");

  const derivedHtml = (cur.derived || [])
    .map(
      (ex) => `
      <div class="derived-box">
        <div class="toolbar-row">
          <span class="stat-lbl"><strong>${escapeHtml(ex.label || "")}</strong></span>
          <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
        </div>
        <div class="jp-main" style="font-size:16.5px;">${renderFuriganaHtml(ex.jp)}</div>
        <div class="romaji">${escapeHtml(ex.romaji || "")}</div>
        <div class="stat-lbl">${escapeHtml(ex.id || "")}</div>
      </div>
    `
    )
    .join("");

  const formulaTableHtml = Array.isArray(lab.formulaTable) && lab.formulaTable.length
    ? `
      <div class="lab-formula-box">
        <div class="toolbar-row">
          <strong style="font-size:13.5px;">📐 Ringkasan Rumus Tertata</strong>
          <span class="stat-lbl">${lab.formulaTable.length} pola utama</span>
        </div>
        <div class="lab-formula-scroll">
          <table class="lab-formula-table">
            <thead>
              <tr>
                <th>Golongan</th>
                <th>Rumus Perubahan</th>
                <th>Contoh Cepat</th>
                <th>Catatan / Jebakan</th>
              </tr>
            </thead>
            <tbody>
              ${lab.formulaTable.map((row) => `
                <tr>
                  <td><strong>${renderFuriganaHtml(row.group || "")}</strong></td>
                  <td>${renderFuriganaHtml(row.rule || "")}</td>
                  <td class="lab-formula-jp">${renderFuriganaHtml(row.example || "")}</td>
                  <td>${renderFuriganaHtml(row.trap || "")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `
    : "";

  const ruleBodyHtml = lab.id === "keigo"
    ? `
      <div class="pipe-keigo-split">
        <div>👑 ${renderFuriganaHtml(cur.changeRule.from || "")}</div>
        <div>🙇 ${renderFuriganaHtml(cur.changeRule.to || "")}</div>
      </div>
    `
    : `<strong>${renderFuriganaHtml(cur.changeRule.from)} → ${renderFuriganaHtml(cur.changeRule.to)}</strong>`;

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">${renderFuriganaHtml(lab.badge)}</span>
          <h2 style="margin-top:6px;">${renderFuriganaHtml(lab.title)}</h2>
          <p class="stat-lbl">${renderFuriganaHtml(lab.summary)}</p>
        </div>
      </div>
      ${formulaTableHtml}
      <div class="lab-chips">${chipsHtml}</div>
      <div class="lab-stage">
        <div class="toolbar-row">
          <div>
            <span class="edition-pill">${escapeHtml(cur.group)}</span>
            <h3 style="margin-top:6px;font-size:18px;">
              <span style="font-family:var(--font-jp);">${renderFuriganaHtml(cur.masu)}</span>
              <span class="romaji" style="display:inline;">(${escapeHtml(cur.masuRomaji)})</span> — ${escapeHtml(cur.arti)}
            </h3>
          </div>
          <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.masu)}">🔊 Kata Dasar</button>
        </div>
        <div class="lab-pipeline">
          <div class="pipe-step">
            <span class="stat-lbl">1. Bentuk Dasar / ます</span>
            <div class="toolbar-row">
              <strong class="jp-main" style="font-size:17px;">${renderFuriganaHtml(cur.masu)}</strong>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.masu)}">🔊</button>
            </div>
            <span class="romaji">${escapeHtml(cur.masuRomaji)}</span>
          </div>
          <span class="pipe-arrow" aria-hidden="true">→</span>
          <div class="pipe-step pipe-step-accent">
            <span class="stat-lbl">2. Rumus Perubahan</span>
            ${cur.changeRule?.step ? `<div class="pipe-rule-step">${renderFuriganaHtml(cur.changeRule.step)}</div>` : ""}
            ${ruleBodyHtml}
          </div>
          <span class="pipe-arrow" aria-hidden="true">→</span>
          <div class="pipe-step pipe-step-result">
            <span class="stat-lbl">3. Hasil Bentuk N4</span>
            <div class="toolbar-row">
              <strong class="jp-main" style="font-size:17px;">${renderFuriganaHtml(cur.targetForm)}</strong>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.targetForm)}">🔊</button>
            </div>
            <span class="romaji">${escapeHtml(cur.targetRomaji)}</span>
          </div>
        </div>
        <div class="trap-box"><strong>Aturan Kritis:</strong> ${renderFuriganaHtml(cur.ruleNote || "")}</div>
        <div class="stat-lbl" style="font-weight:700;">Contoh Kalimat Pakai (${(cur.derived || []).length} Variasi)</div>
        <div class="lab-derived-grid">${derivedHtml}</div>
      </div>
    </section>
  `;
}

function renderLabDrillHtml() {
  const pool = buildConjugationDrillPool(state.labDrillLabs);
  const ses = state.labDrillSession;

  const pickerHtml = `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">Drill Konjugasi N4 (Multi-Pilih + Custom Loop)</span>
          <h2 style="margin-top:6px;">Pilih Pola Konjugasi, Jumlah Loop, &amp; Mode</h2>
        </div>
        <div class="filter-chips">
          <button type="button" class="filter-chip" id="btnLabDrillAll">Pilih Semua (${N4_CONJUGATION_LABS.length})</button>
          <button type="button" class="filter-chip" id="btnLabDrillClear">Kosongkan</button>
        </div>
      </div>
      <div class="filter-chips">
        ${N4_CONJUGATION_LABS.map((lab) => {
          const on = state.labDrillLabs.includes(lab.id);
          return `<button type="button" class="filter-chip ${on ? "is-active" : ""}" data-lab-drill-toggle="${escapeHtml(lab.id)}">${on ? "✓ " : ""}${renderFuriganaHtml(lab.badge)}</button>`;
        }).join("")}
      </div>
      <div class="toolbar-row">
        <div class="filter-chips" style="align-items:center;">
          <span class="stat-lbl">🔁 Loop:</span>
          ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="filter-chip ${Number(state.labDrillLoop) === v ? "is-active" : ""}" data-lab-drill-loop="${v}">${v === 0 ? "♾️ Infinite" : `${v}×`}</button>`).join("")}
          <input type="number" id="inputLabCustomLoop" class="search-input" min="1" max="20" value="${state.labDrillCustomLoop}" style="width:70px;min-width:70px;" title="Custom N× (1-20)">
          <button type="button" class="filter-chip" id="btnApplyLabCustomLoop">Set ${state.labDrillCustomLoop}×</button>
        </div>
        <div class="filter-chips" style="align-items:center;">
          <button type="button" class="filter-chip ${!state.labDrillHideClue ? "is-active" : ""}" data-lab-drill-clue="0">📖 Hafalan (Tampil Klu)</button>
          <button type="button" class="filter-chip ${state.labDrillHideClue ? "is-active" : ""}" data-lab-drill-clue="1">🎯 Testing (Tanpa Klu)</button>
        </div>
      </div>
      <div class="toolbar-row">
        <span class="stat-lbl">Total kartu tersedia dari lab terpilih: <strong>${pool.length}</strong> kata kerja (${sanitizeLoopTarget(state.labDrillLoop) === 0 ? "Loop ♾️ Infinite" : `${pool.length * sanitizeLoopTarget(state.labDrillLoop)} soal`}).</span>
        <button type="button" class="pill-btn pill-btn-accent" id="btnStartLabDrill" ${pool.length === 0 ? "disabled" : ""}>⚡ Mulai Drill Konjugasi</button>
      </div>
    </section>
  `;

  if (!ses) return pickerHtml;

  if (ses.finished) {
    const pct = ses.deck.length ? Math.round(((ses.correctCount || 0) / ses.deck.length) * 100) : 0;
    return `
      <section class="hero-card">
        <div class="pill-row"><span class="edition-pill">Drill Konjugasi N4 Selesai</span></div>
        <h1 class="page-title">Skor Drill: ${pct}% (${ses.correctCount || 0} / ${ses.deck.length})</h1>
        <p class="page-lead">Hasil sesi tersimpan ke Riwayat Belajar profil aktif.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartLabDrill">Ulangi Drill</button>
          <button type="button" class="pill-btn" id="btnResetLabDrill">Ubah Pengaturan</button>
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
        <div class="pill-row" style="margin:0;">
          <span class="edition-pill">Kartu ${ses.idx + 1} / ${sanitizeLoopTarget(ses.loopTarget) === 0 ? `♾️ (Putaran #${ses.round || 1})` : ses.deck.length}</span>
          <span class="edition-pill">${escapeHtml(q.entry.labTitle || `Bab ${q.entry.bab}`)}</span>
          ${ses.hideClue ? `<span class="edition-pill">🎯 Mode Testing</span>` : `<span class="edition-pill">📖 Mode Hafalan</span>`}
        </div>
        <button type="button" class="pill-btn" id="btnResetLabDrill">Keluar Drill</button>
      </div>
      <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.sub ? `<div class="trap-box" style="margin:0;">${renderFuriganaHtml(q.sub)}</div>` : ""}
      <div class="quiz-opt-list">
        ${(q.options || []).map((opt, idx) => {
          let cls = "quiz-opt-btn";
          if (done) {
            if (idx === q.answer) cls += " is-correct";
            else if (idx === picked) cls += " is-wrong";
          }
          return `
            <button type="button" class="${cls}" data-lab-drill-opt="${idx}" ${done ? "disabled" : ""}>
              <div>
                <div style="font-family:var(--font-jp);font-size:17px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp)}</div>
                ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
              </div>
              ${done && idx === q.answer ? "<span>✅</span>" : done && idx === picked ? "<span>❌</span>" : ""}
            </button>
          `;
        }).join("")}
      </div>
      ${done ? renderQuestionExplainBox(q, picked) : ""}
      ${
        done
          ? `<div class="toolbar-row">
              <span class="stat-lbl">Skor berjalan: ${ses.correctCount || 0} benar</span>
              <button type="button" class="pill-btn pill-btn-accent" id="btnNextLabDrill">${
                sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length ? "Soal Berikutnya →" : "Selesaikan & Simpan Riwayat"
              }</button>
            </div>`
          : ""
      }
    </section>
  `;
}

function renderLabGlobalView() {
  const activeLab = getLabById(state.activeLabId) || N4_CONJUGATION_LABS[0];
  const tabsHtml = N4_CONJUGATION_LABS.map(
    (lab) => `
      <button type="button" class="tab-btn ${lab.id === activeLab.id ? "is-active" : ""}" data-lab-select="${lab.id}">
        ${renderFuriganaHtml(lab.badge)}
      </button>
    `
  ).join("");

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">7 Modul Lab Konjugasi N4 (PC/Desktop)</span>
      </div>
      <h1 class="page-title">Lab Konjugasi Lanjutan Minna no Nihongo II</h1>
      <p class="page-lead">Eksplor perubahan kata kerja inti N4 beserta audio, atau uji langsung konjugasi acak memakai Multi-Pilih + Custom Loop.</p>
      <div class="tab-strip" style="margin-top:12px;">
        <button type="button" class="tab-btn ${state.labViewMode === "explore" ? "is-active" : ""}" data-lab-view-mode="explore">🔎 Eksplorasi 7 Lab</button>
        <button type="button" class="tab-btn ${state.labViewMode === "drill" ? "is-active" : ""}" data-lab-view-mode="drill">⚡ Drill Konjugasi (Multi + Loop)</button>
      </div>
      ${state.labViewMode === "explore" ? `<div class="lab-tabs" style="margin-top:12px;">${tabsHtml}</div>` : ""}
    </section>
    ${state.labViewMode === "drill" ? renderLabDrillHtml() : renderLabStageHtml(activeLab)}
  `;
}

function renderN5BridgeAndBabSummaryHtml() {
  const mods = getAllModules();
  const blocks = [
    { label: "Blok 1 · Bab 26–30", from: 26, to: 30, desc: "Bentuk んです, Potensial (可能形), ～し, Otomatis vs Sengaja (～ています / ～てあります / ～ておきます)." },
    { label: "Blok 2 · Bab 31–35", from: 31, to: 35, desc: "Bentuk Maksud/Niat (～よう), Saran/Dugaan (～ほうがいい・～でしょう), Perintah/Larangan, ～とおりに, & Syarat ～ば." },
    { label: "Blok 3 · Bab 36–40", from: 36, to: 40, desc: "Kebiasaan ～ようにする, Pasif (受身形), Nomina ～の, Sebab ～て/～ので, & Kalimat tanya terselip." },
    { label: "Blok 4 · Bab 41–45", from: 41, to: 45, desc: "Memberi-menerima 3 level (～ていただく/～てくださる), Tujuan ために/のに, Dugaan visual ～そう, ～すぎる, & 場合/のに." },
    { label: "Blok 5 · Bab 46–50", from: 46, to: 50, desc: "Titik waktu ～ところ/～ばかり/～はず, Kabar ～そう/～よう, Kausatif (使役形), 尊敬語 (Bab 49), & 謙譲語 (Bab 50)." }
  ];
  const blockCards = blocks.map((blk) => {
    const chTitles = mods
      .filter((m) => m.num >= blk.from && m.num <= blk.to)
      .map((m) => `Bab ${m.num}: ${String(m.title || "").replace(/^Bab\s+\d+\s*[·—-]\s*/i, "").trim()}`)
      .slice(0, 5);
    return `
      <div class="bab-summary-card">
        <strong>${escapeHtml(blk.label)}</strong>
        <div>${escapeHtml(blk.desc)}</div>
        ${chTitles.length ? `<div class="stat-lbl" style="margin-top:2px;">${chTitles.map((t) => escapeHtml(t)).join(" · ")}</div>` : ""}
      </div>
    `;
  }).join("");

  return `
    <div class="n5-bridge-banner" role="note" aria-label="Arahkan ke dasar N5 Bab 1 sampai 25">
      <div style="flex:1 1 260px;">
        <strong>↩️ Butuh mengulang dasar Bab 1–25 dulu?</strong>
        <p>Untuk <strong>Hiragana/Katakana, Partikel Dasar (は・が・を・に・で), Perubahan て/た/ない/Kamus, &amp; Kata Sifat Dasar</strong>, silakan buka <strong>Studio Minna no Nihongo I (N5 · Bab 1–25)</strong> agar fondasi N4 lebih mudah dipahami.</p>
      </div>
      <a class="pill-btn pill-btn-accent" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer">Buka N5 (Bab 1–25) ↗</a>
    </div>
    <details class="bab-summary-digest">
      <summary>🧭 Kesimpulan Inti Bab 26–50 (Benang Merah 5 Blok JLPT N4)</summary>
      <div class="bab-summary-grid">${blockCards}</div>
    </details>
  `;
}

function renderFondasiView() {
  const data = window.MNN_N4_FONDASI || { title: "Fondasi N4", subtitle: "", categories: [], cards: [] };
  const cats = Array.isArray(data.categories) ? data.categories : [];
  const allCards = Array.isArray(data.cards) ? data.cards : [];
  const validCatIds = new Set(["all", ...cats.map((c) => c.id)]);
  const activeCat = validCatIds.has(state.fondasiCategory) ? state.fondasiCategory : "all";
  state.fondasiCategory = activeCat;
  const activeCatMeta = cats.find((c) => c.id === activeCat) || null;
  const visibleCards = activeCat === "all" ? allCards : allCards.filter((c) => c.category === activeCat);
  const countForCat = (cid) => cid === "all" ? allCards.length : allCards.filter((c) => c.category === cid).length;

  const cardsHtml = visibleCards.map((card) => {
    const pointsHtml = (card.points || []).map((pt) => `
      <div class="example-row" style="display:flex;flex-direction:column;gap:5px;">
        <div class="toolbar-row">
          <strong style="font-size:14px;color:var(--color-accent);">${renderFuriganaHtml(pt.label || "")}</strong>
          ${pt.audio ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(pt.audio)}">🔊</button>` : ""}
        </div>
        <div class="jp-main" style="font-size:16.5px;">${renderFuriganaHtml(pt.jp || "")}</div>
        ${pt.romaji ? `<div class="romaji">${renderMultilineEscHtml(pt.romaji)}</div>` : ""}
        <div style="font-size:13.5px;color:var(--color-ink);">${renderFuriganaHtml(pt.id || "")}</div>
        ${pt.note ? `<div class="stat-lbl">⚠️ ${renderFuriganaHtml(pt.note)}</div>` : ""}
      </div>
    `).join("");

    const exHtml = (card.examples || []).map((ex) => `
      <div class="example-row" style="border-left:3px solid var(--color-accent);padding-left:10px;">
        <div class="toolbar-row">
          <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(ex.jp || "")}</div>
          ${ex.audio ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(ex.audio)}">🔊</button>` : ""}
        </div>
        ${ex.romaji ? `<div class="romaji">${renderMultilineEscHtml(ex.romaji)}</div>` : ""}
        <div class="stat-lbl">${renderFuriganaHtml(ex.id || "")}</div>
      </div>
    `).join("");

    return `
      <article class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="pill-row"><span class="edition-pill">${escapeHtml(card.badge || "Fondasi N4")}</span></div>
        <h2>${renderFuriganaHtml(card.title || "")}</h2>
        <p class="page-lead">${renderFuriganaHtml(card.summary || "")}</p>
        ${card.why ? `
          <div class="why-box">
            <div class="human-step-label">1 · Konteks &amp; Alasan</div>
            <p>${renderFuriganaHtml(card.why)}</p>
          </div>
        ` : ""}
        ${card.analogy ? `
          <div class="analogy-box">
            <div class="human-step-label">2 · Analogi / Model Mental</div>
            <p>${renderFuriganaHtml(card.analogy)}</p>
          </div>
        ` : ""}
        <div class="human-step-label">3 · Rumus Inti &amp; Peta Pilar</div>
        ${renderFormulaBoxHtml(card)}
        <div style="display:flex;flex-direction:column;gap:8px;">${pointsHtml}</div>
        ${exHtml ? `<div><strong>Contoh Penerapan N4:</strong><div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">${exHtml}</div></div>` : ""}
        ${renderNonExamplesHtml(card.nonExamples)}
        ${renderMiniCheckHtml(card.miniCheck, `fondasi_${card.id}`)}
      </article>
    `;
  }).join("");

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">Pengganti Bab 0 Pemula — Khusus Level N4</span>
      </div>
      <h1 class="page-title">${renderFuriganaHtml(data.title || "")}</h1>
      <p class="page-lead">${renderFuriganaHtml(data.subtitle || "")}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" class="pill-btn pill-btn-accent" data-open-cheat="master">⚡ Master Rumus Cepat N4</button>
        <button type="button" class="pill-btn" data-open-view="lab">🧪 Latih via Drill Konjugasi</button>
        <button type="button" class="pill-btn" data-open-refs-cat="mensetsu">🎤 Terapkan Keigo ke Mensetsu</button>
      </div>
      ${renderN5BridgeAndBabSummaryHtml()}
      ${cats.length ? `
        <div class="filter-chips" style="margin-top:12px;" role="tablist" aria-label="Kategori Fondasi N4">
          <button type="button" class="filter-chip ${activeCat === "all" ? "is-active" : ""}" data-fondasi-cat="all" role="tab">📚 Semua (${countForCat("all")})</button>
          ${cats.map((c) => `<button type="button" class="filter-chip ${activeCat === c.id ? "is-active" : ""}" data-fondasi-cat="${escapeHtml(c.id)}" role="tab">${renderFuriganaHtml(c.label)} (${countForCat(c.id)})</button>`).join("")}
        </div>
        ${activeCatMeta && activeCatMeta.desc ? `<p class="stat-lbl" style="margin-top:6px;">${renderFuriganaHtml(activeCatMeta.desc)}</p>` : ""}
      ` : ""}
    </section>
    ${cardsHtml || `<section class="block-card"><p>Data Fondasi N4 belum dimuat.</p></section>`}
  `;
}

function renderStatsView() {
  const prof = getActiveProfile();
  const chapters = prof.chapters || {};
  const dokkai = prof.dokkai || {};
  const kaiwaQuiz = prof.kaiwaQuiz || {};
  const choukai = prof.choukai || {};
  const kotobaScores = prof.kotoba?.chapterScores || {};
  const kanjiWrite = prof.kanjiWrite || {};
  const history = prof.history || [];

  const kotobaByBab = {};
  for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
    kotobaByBab[String(b)] = getKotobaByBab(b);
  }
  const pillars = computeN4SkillPillars(prof, {
    totalKotoba: getAllKotobaRaw().length,
    totalKanji: (window.MNN_N4_KANJI || []).length || 250
  });
  const weaknesses = detectN4Weaknesses(prof, { kotobaByBab });
  const trend = computeN4Trend(history);
  const achievements = evaluateN4Achievements(prof);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const pillarsHtml = pillars
    .map(
      (pl) => `
      <div class="pillar-card is-${escapeHtml(pl.status)}">
        <div class="toolbar-row">
          <strong>${pl.icon} ${escapeHtml(pl.label)}</strong>
          <span class="edition-pill ${pl.status === "strong" ? "mastery-pill" : ""}">${pl.pct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pl.pct}%"></div></div>
        <div class="stat-lbl">${escapeHtml(pl.detail)}</div>
      </div>
    `
    )
    .join("");

  const weaknessHtml = weaknesses
    .map(
      (w) => `
      <div class="weakness-card">
        <div style="flex:1 1 auto;min-width:0;">
          <strong>${escapeHtml(w.title)}</strong>
          <div class="stat-lbl" style="margin-top:2px;">${escapeHtml(w.reason)}</div>
        </div>
        <button type="button" class="pill-btn pill-btn-accent" data-weak-bab="${w.bab}" data-weak-tab="${escapeHtml(w.targetTab)}" data-weak-kind="${escapeHtml(w.kind || "")}">${escapeHtml(w.actionLabel)}</button>
      </div>
    `
    )
    .join("");

  const achievementsHtml = achievements
    .map(
      (a) => `
      <div class="achievement-card ${a.unlocked ? "is-unlocked" : "is-locked"}">
        <div class="toolbar-row">
          <span style="font-size:22px;" aria-hidden="true">${a.icon}</span>
          <span class="edition-pill ${a.unlocked ? "mastery-pill" : ""}">${a.unlocked ? "✓ Terbuka" : `${a.current}/${a.target}`}</span>
        </div>
        <strong style="font-size:14px;">${escapeHtml(a.title)}</strong>
        <div class="stat-lbl">${escapeHtml(a.desc)}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${a.pct}%"></div></div>
      </div>
    `
    )
    .join("");

  const fmt = (obj) => (obj ? `${obj.bestPct}% (${obj.correct}/${obj.total})` : "—");
  const rowsHtml = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => {
    const ch = chapters[String(b)];
    const kt = kotobaScores[`bab_${b}`];
    const dk = dokkai[String(b)];
    const chk = choukai[String(b)];
    const kwFormal = kaiwaQuiz[String(b)];
    const kwCasual = kaiwaQuiz[`bab_${b}_casual`];
    const kwDisplay = kwFormal && kwCasual
      ? `${kwFormal.bestPct}% · 😎${kwCasual.bestPct}%`
      : kwCasual
      ? `😎 ${fmt(kwCasual)}`
      : fmt(kwFormal);
    return `
      <tr>
        <td><button type="button" class="pill-btn" data-open-bab="${b}">Bab ${b}</button></td>
        <td><strong>${fmt(ch)}</strong></td>
        <td>${fmt(kt)}</td>
        <td>${fmt(dk)}</td>
        <td>${kwDisplay}</td>
        <td>${fmt(chk)}</td>
        <td>${(prof.wrongBank?.[String(b)] || []).length} salah</td>
      </tr>
    `;
  }).join("");

  const histHtml = history.slice(0, 30).map((h) => `
    <div class="example-row toolbar-row">
      <div>
        <strong>${escapeHtml(h.label || h.kind)}</strong>
        <div class="stat-lbl">${new Date(h.ts).toLocaleString("id-ID")} · Jenis: ${escapeHtml(h.kind)}</div>
      </div>
      <span class="edition-pill ${h.pct >= 80 ? "mastery-pill" : ""}">${h.pct}% (${h.correct}/${h.total})</span>
    </div>
  `).join("");

  const masteredRead = Object.values(prof.kanjiRead || {}).filter((v) => v?.mastered).length;
  const masteredWrite = Object.values(kanjiWrite).filter((v) => v.attempts > 0).length;
  const perfectWrite = Object.values(kanjiWrite).filter((v) => v.bestMistakes === 0).length;
  const situasiDone = Object.keys(kaiwaQuiz).filter((k) => k.startsWith("situasi_")).length;
  const choukaiDoneCount = Object.keys(choukai).length;
  const recallAchSummary = summarizeKotobaRecallAchievements(
    ensureKotobaProfile(prof),
    getAllKotobaRaw(),
    getAllKotobaByBabMap()
  );
  const jftHistory = Array.isArray(prof.jftHistory) ? prof.jftHistory : [];
  const jftFullBest = jftHistory.filter((j) => j?.scope === "full_a2");
  const jftN4Best = jftHistory.filter((j) => j?.scope === "n4_only");
  const bestFullScore = jftFullBest.length ? Math.max(...jftFullBest.map((j) => Number(j.scaledScore) || 0)) : null;
  const bestN4Score = jftN4Best.length ? Math.max(...jftN4Best.map((j) => Number(j.scaledScore) || 0)) : null;
  const recallAchHtml = recallAchSummary.achievements
    .map(
      (a) => `
      <div class="achievement-card ${a.unlocked ? "is-unlocked" : "is-locked"}">
        <div class="toolbar-row">
          <span style="font-size:20px;" aria-hidden="true">${a.icon}</span>
          <span class="edition-pill ${a.unlocked ? "mastery-pill" : ""}">${a.unlocked ? "✓ Terbuka" : escapeHtml(a.progressText)}</span>
        </div>
        <strong style="font-size:13.5px;">${escapeHtml(a.title)}</strong>
        <div class="stat-lbl">${escapeHtml(a.desc)}</div>
      </div>
    `
    )
    .join("");

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">Profil: ${escapeHtml(prof.name)} (Storage mnn_n4_* Terisolasi)</span>
        <span class="edition-pill mastery-pill">🏆 ${unlockedCount}/${achievements.length} Achievement</span>
      </div>
      <h1 class="page-title">📊 Analitik Kelemahan, Achievement N4, &amp; Statistik Per-Bab (26–50)</h1>
      <p class="page-lead">${escapeHtml(trend.summary)}</p>
      <div class="stat-mini-grid" style="margin-top:12px;">
        <div class="stat-mini-box"><span class="stat-mini-val">${(prof.kotoba?.masteredIds || []).length}</span><span class="stat-mini-lbl">Kotoba Hafal</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${recallAchSummary.totalMastered}</span><span class="stat-mini-lbl">Kotoba Isian Hafal</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${masteredRead} baca · ${masteredWrite} tulis (${perfectWrite} bersih)</span><span class="stat-mini-lbl">Kanji Baca &amp; Tulis</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${choukaiDoneCount}/25</span><span class="stat-mini-lbl">Choukai Bab 26–50</span></div>
        <div class="stat-mini-box"><span class="stat-mini-val">${situasiDone}/30 · ${(prof.mensetsu?.practicedIds || []).length}/20</span><span class="stat-mini-lbl">Situasi &amp; Mensetsu</span></div>
      </div>
    </section>

    ${
      jftHistory.length > 0
        ? `<section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
            <div class="toolbar-row">
              <div>
                <h2>🎓 Rekap Tryout JFT-Basic A2 (${jftHistory.length} Sesi)</h2>
                <span class="stat-lbl">Ambang lulus resmi JFT-Basic: ≥ 200 / 250 · Full (N5+N4) &amp; Only N4</span>
              </div>
              <a class="pill-btn pill-btn-accent" href="./jft/">Buka Tryout JFT →</a>
            </div>
            <div class="stat-mini-grid">
              <div class="stat-mini-box"><span class="stat-mini-val">${bestFullScore != null ? `${bestFullScore}/250` : "—"}</span><span class="stat-mini-lbl">Terbaik Full (JFT A2)</span></div>
              <div class="stat-mini-box"><span class="stat-mini-val">${bestN4Score != null ? `${bestN4Score}/250` : "—"}</span><span class="stat-mini-lbl">Terbaik Only N4</span></div>
              <div class="stat-mini-box"><span class="stat-mini-val">${jftHistory[0].scaledScore}/250 (${escapeHtml(jftHistory[0].scopeLabel || (jftHistory[0].scope === "n4_only" ? "Only N4" : "Full"))})</span><span class="stat-mini-lbl">Terakhir: ${escapeHtml(jftHistory[0].packTitle || "")}</span></div>
            </div>
          </section>`
        : ""
    }

    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <h2>🧭 Peta 6 Pilar Kompetensi N4</h2>
      <div class="pillar-grid">${pillarsHtml}</div>
    </section>

    <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
      <div class="toolbar-row">
        <h2>🎯 Analitik Kelemahan &amp; Rekomendasi Latihan</h2>
        <span class="stat-lbl">Dihitung otomatis dari Bank Salah, skor &lt;75%, &amp; Kotoba ditandai Ulang</span>
      </div>
      <div class="weakness-list">
        ${weaknessHtml || `<div class="example-row">Semua bab yang dikerjakan sudah baik! Lanjutkan bab berikutnya atau uji Choukai.</div>`}
      </div>
    </section>

    <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
      <div class="toolbar-row">
        <h2>🏆 Achievement Performa N4 (${unlockedCount} / ${achievements.length} Terbuka)</h2>
      </div>
      <div class="achievement-grid">${achievementsHtml}</div>
    </section>

    <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
      <div class="toolbar-row">
        <h2>✍️ Achievement Kotoba Isian / Recall N4 (${recallAchSummary.unlockedCount} / ${recallAchSummary.totalCount} Terbuka)</h2>
        <span class="stat-lbl">Progres terpisah dari Pilihan Ganda · Streak terbaik Isian: ${recallAchSummary.bestStreak} · Lulus bersih: ${recallAchSummary.totalClean}×</span>
      </div>
      <div class="achievement-grid">${recallAchHtml}</div>
    </section>

    <section class="block-card">
      <h2>Rekap Skor Bab 26–50</h2>
      <div class="table-wrap" style="margin-top:10px;">
        <table class="n4-table">
          <thead><tr><th>Bab</th><th>Kuis Modul</th><th>Kuis Kotoba</th><th>Dokkai</th><th>Kuis Kaiwa</th><th>Choukai</th><th>Bank Salah</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </section>

    <section class="block-card" style="display:flex;flex-direction:column;gap:8px;">
      <h2>Riwayat Sesi Terbaru (${history.length} tercatat)</h2>
      ${histHtml || `<p class="stat-lbl">Belum ada riwayat sesi. Selesaikan Kuis Modul, Kotoba, Dokkai, Kuis Kaiwa, Choukai, Kanji, atau Drill Konjugasi untuk mencatat progres otomatis.</p>`}
    </section>
  `;
}

function renderMateriTab(mod) {
  if (!mod) {
    return `<section class="block-card"><p>Materi bab ini belum tersedia.</p></section>`;
  }
  const lab = getLabByBab(mod.num);

  const grammarCards = (mod.grammar || []).map((g, gIdx) => {
    const exRows = (g.examples || []).map(
      (ex) => `
        <div class="example-row">
          <div class="toolbar-row">
            <div class="jp-main">${renderFuriganaHtml(ex.jp)}</div>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
          </div>
          <div class="romaji">${renderMultilineEscHtml(ex.romaji || "")}</div>
          <div style="font-size:13px;color:var(--color-ink-muted);margin-top:3px;">${renderFuriganaHtml(ex.id || "")}</div>
        </div>
      `
    ).join("");

    const hasHumanFlow = Boolean(g.why || g.analogy);
    if (hasHumanFlow) {
      return `
        <article class="grammar-card">
          <div class="pill-row"><span class="edition-pill">${escapeHtml(g.num || "POIN")}</span></div>
          <h3 style="font-size:17px;">${renderFuriganaHtml(g.title || "")}</h3>
          ${g.why ? `
            <div class="why-box">
              <div class="human-step-label">1 · Konteks &amp; Alasan</div>
              <p>${renderFuriganaHtml(g.why)}</p>
            </div>
          ` : ""}
          ${g.analogy ? `
            <div class="analogy-box">
              <div class="human-step-label">2 · Analogi / Model Mental</div>
              <p>${renderFuriganaHtml(g.analogy)}</p>
            </div>
          ` : ""}
          <div class="human-step-label">3 · Rumus Inti &amp; Penjelasan</div>
          ${renderFormulaBoxHtml(g)}
          ${g.explain ? `<p style="font-size:13.5px;">${renderFuriganaHtml(g.explain)}</p>` : ""}
          ${exRows}
          ${renderNonExamplesHtml(g.nonExamples)}
          ${g.trap ? `<div class="trap-box"><strong>⚠️ Jebakan N4:</strong> ${renderFuriganaHtml(g.trap)}</div>` : ""}
          ${renderMiniCheckHtml(g.miniCheck, `bab${mod.num}_g${gIdx}`)}
        </article>
      `;
    }

    return `
      <article class="grammar-card">
        <div class="pill-row"><span class="edition-pill">${escapeHtml(g.num || "POIN")}</span></div>
        <h3 style="font-size:17px;">${renderFuriganaHtml(g.title || "")}</h3>
        ${renderFormulaBoxHtml(g)}
        <p style="font-size:13.5px;">${renderFuriganaHtml(g.explain || "")}</p>
        ${exRows}
        ${renderNonExamplesHtml(g.nonExamples)}
        ${g.trap ? `<div class="trap-box"><strong>⚠️ Jebakan N4:</strong> ${renderFuriganaHtml(g.trap)}</div>` : ""}
        ${renderMiniCheckHtml(g.miniCheck, `bab${mod.num}_g${gIdx}`)}
      </article>
    `;
  }).join("");

  return `
    <section class="block-card">
      <div class="toolbar-row">
        <span class="edition-pill">Cheat Sheet Cepat</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn" data-open-cheat="${mod.num}">⚡ Buka di Modal</button>
          <button type="button" class="pill-btn" data-open-cheat="master">⭐ Master N4</button>
          ${lab ? `<button type="button" class="pill-btn pill-btn-accent" data-ctab="lab">🧪 Buka Lab Konjugasi Bab ${mod.num}</button>` : ""}
        </div>
      </div>
      <div style="margin-top:10px;">${renderCheatSheetTablesHtml(mod)}</div>
    </section>
    <section class="block-card" style="display:flex;flex-direction:column;gap:14px;">
      <h2>Pembahasan Tata Bahasa (Bunpou)</h2>
      ${grammarCards}
    </section>
  `;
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
        <input type="search" class="kotoba-search-input" id="inputKotobaSearch" placeholder="🔍 Cari kana / kanji / romaji / arti..." value="${escapeHtml(state.kotobaSearch)}" aria-label="Cari kosakata">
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
          <p class="stat-lbl" style="margin-top:4px;">Ubah filter ke "Semua" atau hapus kata kunci pencarian untuk melihat kembali seluruh kartu.</p>
          <div style="margin-top:12px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnKotobaResetFilter">Tampilkan Semua Kata (${poolStats.counts.all})</button>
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
        const badgeStatus = isMastered ? "✅ Hafal" : isReview ? "🔁 Ulang" : `Bab ${w.bab}`;
        const edBadge = isLegacyOnlyItem(w) ? ` <span class="edition-pill is-legacy">Ed.1</span>` : "";

        return `
          <article class="kotoba-multi-card ${isFlipped ? "is-flipped" : ""} ${isMastered ? "is-mastered" : isReview ? "is-review" : ""} ${isLegacyOnlyItem(w) ? "is-ed1-archive" : ""}">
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

  const q = state.kotobaSearch.trim().toLowerCase();
  const baseFiltered = poolStats.filtered;
  const filtered = q
    ? baseFiltered.filter((w) =>
        [w.kana, w.kanji, w.romaji, w.arti].some((f) => String(f || "").toLowerCase().includes(q))
      )
    : baseFiltered;
  const hideMeaning = Boolean(state.kotobaTableHideMeaning);

  const rows = filtered.map((w) => {
    const jpText = w.kanji || w.kana;
    const isMastered = masteredSet.has(w.id);
    const isReview = reviewSet.has(w.id);
    const kChars = extractKanjiChars(w.kanji || "");
    const artiHidden = hideMeaning && !state.kotobaTableRevealed?.[w.id];
    return `
      <tr class="kotoba-table-row ${isMastered ? "is-mastered" : ""}" data-ktable-reveal="${escapeHtml(w.id)}">
        <td style="font-family:var(--font-jp);font-weight:600;">${kotobaEmojiHtml(w)}${escapeHtml(w.kana || "")}</td>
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
            ${kChars.length ? `<button type="button" class="pill-btn" data-write-word-chars="${escapeHtml(kChars.join(""))}" data-write-bab="${bab}" title="Latih tulis Kanji kata ini">✍️ Tulis</button>` : ""}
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
          <h2>Tabel Kotoba Bab ${bab} (${filtered.length} tampil · ${poolStats.counts.unmastered} belum hafal)</h2>
          <p class="stat-lbl">${legacyCount > 0 ? `${legacyCount} entri Arsip Edisi 1 tersembunyi (bisa dibuka lewat tombol 📦 Arsip Ed.1).` : "Semua entri valid untuk Edisi 2."}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="pill-btn ${hideMeaning ? "pill-btn-accent" : ""}" id="btnKotobaToggleHideMeaning">${hideMeaning ? "👀 Buka Semua Arti" : "🙈 Tutup Arti (Tes Tabel)"}</button>
          <input type="search" class="search-input" id="inputKotobaSearch" placeholder="Cari kana, romaji, atau arti..." value="${escapeHtml(state.kotobaSearch)}">
        </div>
      </div>
      <div class="table-wrap">
        <table class="n4-table">
          <thead><tr><th>Kana</th><th>Kanji / Furigana</th><th>Arti, Status &amp; Kanji</th><th>TTS</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="4">Tidak ada kosakata cocok pada filter aktif.</td></tr>`}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderChoukaiAudioGateHtml(bab, chData, support) {
  const hardWarn = Boolean(state.choukaiAudioWarned) || !support.canPlay;
  const statusCls = hardWarn ? "is-bad" : support.status === "ready" ? "is-ok" : "is-pending";
  const qCount = Array.isArray(chData?.questions) ? chData.questions.length : 0;
  return `
    <section class="block-card choukai-gate-card">
      <div class="choukai-gate-head">
        <div class="choukai-gate-icon" aria-hidden="true">🎧</div>
        <div>
          <div class="choukai-gate-eyebrow">CHOUKAI BAB ${bab} · TES AUDIO</div>
          <h2>Pastikan Suara Jepang Terdengar Dulu</h2>
          <p class="page-lead">Choukai adalah uji dengar murni tanpa teks. Kalau audio tidak berbunyi, latihan ini tidak akan efektif.</p>
        </div>
      </div>

      <div class="choukai-gate-status ${statusCls}">
        <span>Status audio</span>
        <strong>${escapeHtml(support.title)}</strong>
      </div>

      ${hardWarn ? `
        <div class="choukai-gate-warn" role="alert">
          <strong>⚠️ Audio Tidak Terdeteksi — Choukai Tidak Disarankan</strong>
          <p>Choukai dirancang untuk melatih pendengaran tanpa bantuan teks. Tanpa suara Jepang, kamu hanya akan menebak dari tulisan.</p>
          <ul>
            <li>Cek volume tab dan volume perangkat.</li>
            <li>Aktifkan paket suara TTS Jepang (ja-JP), misalnya Google TTS.</li>
            <li>Coba Chrome di Android/Windows/macOS yang mendukung suara Jepang.</li>
          </ul>
        </div>
      ` : ""}

      <div class="choukai-gate-test">
        <button type="button" class="pill-btn pill-btn-accent choukai-gate-primary" id="btnChoukaiTestAudio" ${!support.canPlay ? "disabled" : ""}>🔊 Tes Bunyi Audio Sekarang</button>
        <span class="choukai-gate-test-status" id="choukaiTestStatus">${escapeHtml(state.choukaiTestStatusText || "Memutar contoh kalimat Jepang singkat: 「こんにちは。テストです。」")}</span>
      </div>

      ${state.choukaiAudioTested ? `
        <div class="choukai-gate-actions">
          <button type="button" class="pill-btn pill-btn-accent choukai-gate-primary" id="btnChoukaiAudioOk">✓ Suara Terdengar Jelas → Mulai Choukai</button>
          <button type="button" class="pill-btn choukai-gate-secondary" id="btnChoukaiAudioFail">✕ Tidak Bunyi / Suara Patah-Patah</button>
        </div>
      ` : ""}

      <div class="choukai-gate-fallback">
        <button type="button" class="pill-btn" id="btnChoukaiGoDokkai">📖 Buka Dokkai Bab ${bab}</button>
        <button type="button" class="pill-btn" id="btnChoukaiGoKaiwa">💬 Buka Kaiwa (Dengan Teks)</button>
        <button type="button" class="pill-btn" id="btnChoukaiForceTranscript">📜 Tetap Lanjut Mode Transkrip</button>
        ${hardWarn ? `<button type="button" class="pill-btn" id="btnChoukaiRetryAudio">🔄 Tes Ulang Deteksi Audio</button>` : ""}
      </div>

      <p class="choukai-gate-note">Bab ${bab} · ${qCount} soal dengar. Tes ini cukup sekali per sesi browser.</p>
    </section>
  `;
}

function renderChoukaiTab(bab) {
  const support = assessAudioSupport(window);
  const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(bab)];
  const sessions = chData ? getSkillSessions(chData) : [];
  if (!chData || sessions.length === 0 || sessions.every((s) => !s.questions || s.questions.length === 0)) {
    return `<section class="block-card"><p>Soal Choukai Bab ${bab} belum tersedia.</p></section>`;
  }

  const activeSes = sessions.find((s) => s.session === (state.choukaiSessionNo || 1)) || sessions[0];
  state.choukaiSessionNo = activeSes.session;
  const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
  const savedEntry = getActiveProfile().choukai?.[String(bab)];
  const sum = summarizeSkillBabProgress(savedEntry, sessions);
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
    return renderChoukaiAudioGateHtml(bab, chData, support);
  }
  const isPlayingChoukai = Boolean(state.speakingId && state.speakingId.startsWith("choukai-"));

  const sessionPillsHtml = sessions.length > 1
    ? `<div class="filter-chips" role="tablist" aria-label="Pilih Sesi Choukai">
        ${sessions.map((s) => {
          const sp = sum.bySession[String(s.session)];
          const isAct = s.session === activeSes.session;
          const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
          return `<button type="button" class="filter-chip ${isAct ? "is-active" : ""}" data-ckses="${s.session}" role="tab" aria-selected="${isAct}">Sesi ${s.session}: ${escapeHtml(s.label)} (${escapeHtml(badge)})</button>`;
        }).join("")}
      </div>`
    : "";

  if (ses.finished) {
    const ok = ses.questions.filter((q, i) => ses.answers[i] === q.answer).length;
    const pct = ses.questions.length ? Math.round((ok / ses.questions.length) * 100) : 0;
    const recapRowsHtml = ses.questions.map((rq, qi) => {
      const userIdx = ses.answers[qi];
      const isRight = userIdx === rq.answer;
      const correctText = rq.options?.[rq.answer] || "";
      const correctId = Array.isArray(rq.optionsId) && rq.optionsId[rq.answer] ? rq.optionsId[rq.answer] : "";
      const userText = userIdx !== undefined && rq.options?.[userIdx] ? rq.options[userIdx] : "—";
      return `
        <div class="example-row" style="padding:10px 12px;border-left:3px solid ${isRight ? "var(--zone-green-border)" : "var(--zone-red-border)"};">
          <div class="toolbar-row" style="align-items:flex-start;gap:8px;">
            <div style="flex:1;min-width:0;">
              <div style="font-size:12px;font-weight:700;">${isRight ? "✅" : "❌"} Soal ${qi + 1}</div>
              <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(rq.prompt || "")}</div>
              ${rq.promptId ? `<div class="stat-lbl">🇮🇩 ${renderFuriganaHtml(rq.promptId)}</div>` : ""}
              <div class="stat-lbl" style="margin-top:4px;">Jawaban benar: <strong class="jp-main" style="font-size:14px;">${renderFuriganaHtml(correctText)}</strong>${correctId ? ` (${escapeHtml(correctId)})` : ""}${!isRight ? ` · Pilihanmu: ${renderFuriganaHtml(userText)}` : ""}</div>
              ${rq.explain ? `<div class="stat-lbl" style="margin-top:3px;">💡 ${renderFuriganaHtml(rq.explain)}</div>` : ""}
            </div>
            <button type="button" class="pill-btn" data-choukai-replay-q="${qi}" ${!support.canPlay ? "disabled" : ""} title="Putar ulang dialog soal ini">🔊</button>
          </div>
        </div>
      `;
    }).join("");
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        ${sessionPillsHtml}
        <div class="pill-row">
          <span class="edition-pill">🎧 Choukai Bab ${bab} · Sesi ${activeSes.session}</span>
          <span class="edition-pill ${sum.isTuntas ? "mastery-pill" : ""}">Total Bab ${bab}: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
          ${sesProg && sesProg.done ? `<span class="edition-pill mastery-pill">Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
        </div>
        <div class="example-row" style="border-color:var(--zone-green-border);">
          <h2>Skor Choukai Bab ${bab} (Sesi ${activeSes.session}): ${pct}% (${ok} / ${ses.questions.length} benar)</h2>
          <p class="page-lead">${pct >= 75 ? "Telinga N4 kamu makin tajam! Skor dan lencana sudah diperbarui." : "Putar ulang audio dialog tiap soal di rekap bawah untuk melatih detail pendengaran."}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            ${nextSes ? `<button type="button" class="pill-btn pill-btn-accent" id="btnChoukaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : bab < BAB_RANGE.MAX ? `<button type="button" class="pill-btn pill-btn-accent" data-open-bab="${bab + 1}">Lanjut Choukai Bab ${bab + 1} →</button>` : ""}
            <button type="button" class="pill-btn ${nextSes || bab < BAB_RANGE.MAX ? "" : "pill-btn-accent"}" id="btnRestartChoukai">🔁 Ulangi Sesi ${activeSes.session}</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <strong style="font-size:13.5px;">📋 Rekap &amp; Pembahasan Sesi ${activeSes.session}:</strong>
          ${recapRowsHtml}
        </div>
      </section>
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
      <div class="choukai-transcript">
        <div class="toolbar-row" style="margin-bottom:6px;">
          <strong>📜 Transkrip Audio Dialog &amp; Arti</strong>
          <span class="stat-lbl">${answered ? "Terbuka otomatis setelah jawab" : "Mode Transkrip aktif"}</span>
        </div>
        ${(q.audioLines || []).map((l, li) => {
          const lineRomaji = l.romaji || jpFuriganaToRomaji(l.jp || "");
          return `
          <div class="example-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div style="flex:1 1 auto;min-width:0;">
              <div style="font-size:12px;font-weight:700;color:var(--color-accent);">${renderFuriganaHtml(l.speaker || "")}</div>
              <div class="jp-main" style="font-size:16px;">${renderFuriganaHtml(l.jp || "")}</div>
              ${lineRomaji ? `<div class="romaji" style="font-size:12.5px;">${escapeHtml(lineRomaji)}</div>` : ""}
              <div style="font-size:13px;color:var(--color-ink-muted);margin-top:2px;">🇮🇩 ${escapeHtml(l.id || "")}</div>
            </div>
            <button type="button" class="pill-btn" data-choukai-speak-line="${li}" ${!support.canPlay ? "disabled" : ""}>🔊</button>
          </div>
        `;
        }).join("")}
      </div>
    `
    : `<div class="stat-lbl">🙈 Transkrip disembunyikan selama soal aktif agar telinga terlatih. Ketuk <strong>▶ Putar Audio Soal</strong> terlebih dahulu.</div>`;

  const optsHtml = (q.options || []).map((opt, idx) => {
    let cls = "quiz-opt-btn";
    if (answered) {
      if (idx === q.answer) cls += " is-correct";
      else if (idx === picked) cls += " is-wrong";
    }
    const optId = answered && Array.isArray(q.optionsId) && q.optionsId[idx] ? q.optionsId[idx] : "";
    const optTextHtml = renderFuriganaHtml(opt);
    const optRomaji = (Array.isArray(q.optionsRomaji) && q.optionsRomaji[idx]) || jpFuriganaToRomaji(opt);
    return `
      <button type="button" class="${cls}" data-ch-opt="${idx}" ${answered ? "disabled" : ""}>
        <div class="dokkai-opt-wrap">
          <div style="font-family:var(--font-jp);font-size:15.5px;font-weight:600;">${letters[idx] || idx + 1}. ${optTextHtml}</div>
          ${optRomaji ? `<div class="romaji">${escapeHtml(optRomaji)}</div>` : ""}
          ${optId ? `<div class="dokkai-opt-id">🇮🇩 ${renderFuriganaHtml(optId)}</div>` : ""}
        </div>
        ${answered && idx === q.answer ? "<span>✅</span>" : answered && idx === picked ? "<span>❌</span>" : ""}
      </button>
    `;
  }).join("");

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      ${sessionPillsHtml}
      <div class="toolbar-row">
        <div>
          <div class="pill-row">
            <span class="edition-pill">🎧 Choukai (聴解) Bab ${bab} · Sesi ${activeSes.session}</span>
            <span class="edition-pill">${renderFuriganaHtml(q.mondaiLabel || q.mondaiType)}</span>
            <span class="edition-pill ${sum.isTuntas ? "mastery-pill" : ""}">${sum.doneSessions}/${sum.sessionCount} sesi (${sum.totalPct}%)</span>
            ${sesProg && sesProg.done ? `<span class="edition-pill mastery-pill">Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
            ${state.choukaiForceTranscript ? `<span class="edition-pill is-ed1">📜 Mode Transkrip</span>` : ""}
          </div>
          <h2 style="margin-top:6px;">${renderFuriganaHtml(activeSes.title || chData.title || `聴解 Bab ${bab}`)}</h2>
          <div class="stat-lbl">Fokus: ${renderFuriganaHtml(activeSes.grammarFocus || chData.grammarFocus || "")}</div>
        </div>
        <span class="edition-pill">Soal ${ses.idx + 1} / ${ses.questions.length}</span>
      </div>

      <div class="choukai-stage">
        <div class="toolbar-row">
          <div style="font-size:13px;color:var(--color-ink-muted);">
            ${
              revealQuestion
                ? `📜 <strong>${answered ? "Pembahasan &amp; Transkrip Terbuka" : "Mode Transkrip Aktif"}</strong> — Dengarkan ulang audio untuk mencocokkan pelafalan.`
                : `🎧 <strong>Mode Uji Dengar Murni</strong> — Situasi &amp; pertanyaan dibacakan lewat audio, teks terbuka setelah kamu menjawab.`
            }
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selectKaiwaRate" class="search-input" style="flex:0 0 auto;min-width:85px;">
              ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${Number(state.kaiwaRate) === r ? "selected" : ""}>${r}×</option>`).join("")}
            </select>
            ${
              isPlayingChoukai
                ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStopAudio">⏹ Hentikan Audio</button>`
                : `<button type="button" class="pill-btn pill-btn-accent" id="btnPlayChoukaiQ" ${!support.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>▶ Putar Audio Soal (${(q.audioLines || []).length} baris + pertanyaan)</button>`
            }
            ${!answered ? `<button type="button" class="pill-btn" id="btnToggleChoukaiTranscript">${ses.peekTranscript ? "🙈 Tutup Transkrip" : "👀 Mode Transkrip"}</button>` : ""}
            <button type="button" class="pill-btn" id="btnChoukaiOpenGate">${state.choukaiForceTranscript ? "🎧 Kembali ke Mode Dengar" : "🎧 Tes Audio"}</button>
          </div>
        </div>
        ${state.kaiwaStatusText ? `<div class="trap-box">${escapeHtml(state.kaiwaStatusText)}</div>` : ""}
        ${transcriptHtml}
      </div>

      <div>
        ${
          revealQuestion
            ? `
              ${q.situation ? `<div class="choukai-situation-box"><strong>Situasi:</strong> ${renderFuriganaHtml(q.situation)}</div>` : ""}
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-top:8px;">
                <div style="flex:1;min-width:0;">
                  <div class="jp-main" style="font-size:18px;">${renderFuriganaHtml(q.prompt || "")}</div>
                  <div class="romaji" style="font-size:13px;margin-top:3px;">${escapeHtml(q.promptRomaji || jpFuriganaToRomaji(q.prompt || ""))}</div>
                </div>
                <button type="button" class="pill-btn" id="btnPlayChoukaiPrompt" ${!support.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""} title="Putar ulang pertanyaan">🔊</button>
              </div>
              ${answered && q.promptId ? `<div class="dokkai-q-id">🇮🇩 ${renderFuriganaHtml(q.promptId)}</div>` : ""}
            `
            : `
              <div class="choukai-listen-card">
                <div class="choukai-listen-icon" aria-hidden="true">🎧</div>
                <div class="choukai-listen-body">
                  <strong>Pertanyaan dibacakan melalui audio</strong>
                  <p>Pertanyaan dibacakan melalui audio — dengarkan dialog dan pertanyaan sebelum memilih A/B/C/D.</p>
                </div>
                <button type="button" class="pill-btn" id="btnPlayChoukaiPrompt" ${!support.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>🔊 Putar Ulang Pertanyaan</button>
              </div>
            `
        }
        <div class="quiz-opt-list">${optsHtml}</div>
        ${answered ? renderQuestionExplainBox(q, picked, { showRomaji: state.prefs?.readingAid === "romaji", showOptionId: false }) : ""}
      </div>

      ${
        answered
          ? `<div class="toolbar-row">
              <span class="stat-lbl">${picked === q.answer ? "✅ Jawabanmu benar!" : "❌ Kurang tepat — cek transkrip dialog di atas."}</span>
              <button type="button" class="pill-btn pill-btn-accent" id="btnNextChoukai">${ses.idx + 1 < ses.questions.length ? "Soal Choukai Berikutnya →" : "Selesaikan & Simpan Skor"}</button>
            </div>`
          : ""
      }
    </section>
  `;
}

function renderKaiwaTab(bab) {
  const audioSupport = assessAudioSupport(window);
  const kaiwa = getKaiwaByBab(bab);
  if (!kaiwa) return `<section class="block-card"><p>Skrip Kaiwa Bab ${bab} belum tersedia.</p></section>`;

  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
  const jpVoices = filterJapaneseVoices(voices);
  const voiceOpts = (sel) =>
    `<option value="">Otomatis (3-Layer Router)</option>` +
    jpVoices.map((v) => `<option value="${escapeHtml(voiceKeyOf(v))}" ${sel === voiceKeyOf(v) ? "selected" : ""}>${escapeHtml(v.name)}</option>`).join("");

  const routerStatus = describeVoiceRouterStatus(voices, {
    baseRate: state.kaiwaRate,
    swapGender: state.kaiwaSwapGender,
    manualMaleURI: state.kaiwaMaleURI,
    manualFemaleURI: state.kaiwaFemaleURI
  });

  const roleMap = new Map((kaiwa.roles || []).map((r) => [r.id, r]));
  const linesHtml = (kaiwa.lines || []).map((line, i) => {
    const role = roleMap.get(line.speakerId);
    const active = state.speakingId === `line-${i}`;
    return `
      <article class="kaiwa-line" style="${active ? "border-color:var(--color-accent);" : ""}">
        <div class="kaiwa-avatar" aria-hidden="true">${escapeHtml(role?.avatar || "💬")}</div>
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--color-accent);margin-bottom:2px;">
            ${renderFuriganaHtml(line.speaker)} <span class="stat-lbl">(${escapeHtml(role?.label || line.gender || "")})</span>
          </div>
          <div class="jp-main">${renderFuriganaHtml(line.jp)}</div>
          <div class="romaji">${escapeHtml(line.romaji || "")}</div>
          ${!state.kaiwaHideId ? `<div style="font-size:13.5px;color:var(--color-ink-muted);margin-top:4px;">${escapeHtml(line.id || "")}</div>` : ""}
          ${line.note ? `<div style="font-size:12px;color:var(--color-ink-subtle);margin-top:4px;">💡 ${renderFuriganaHtml(line.note)}</div>` : ""}
        </div>
        <button type="button" class="pill-btn" data-kspeak-idx="${i}" ${!audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>🔊</button>
      </article>
    `;
  }).join("");

  const withIntro = state.prefs?.kaiwaWithIntro !== false;
  const isPlayingAll = Boolean(state.speakingId && (state.speakingId === "intro" || state.speakingId === "outro" || state.speakingId.startsWith("line-")));
  const isIntroSpeaking = state.speakingId === "intro";
  const isOutroSpeaking = state.speakingId === "outro";
  const activeNar = isOutroSpeaking && kaiwa.outro ? kaiwa.outro : kaiwa.intro;

  const rolesChipsHtml = (kaiwa.roles || []).map((r) => {
    const g = r.gender === "female" ? "female" : "male";
    return `<span class="kaiwa-role-chip ${g === "female" ? "is-female" : ""}">${escapeHtml(r.avatar || (g === "female" ? "👩" : "👨"))} <strong>${renderFuriganaHtml(r.name || r.label || r.id)}</strong> <span class="stat-lbl">${g === "female" ? "Wanita" : "Pria"}</span></span>`;
  }).join("");

  const narratorHtml = activeNar
    ? `<div class="kaiwa-narrator-card ${isIntroSpeaking || isOutroSpeaking ? "is-speaking-line" : ""} ${!withIntro ? "is-muted-intro" : ""}">
        <div class="toolbar-row">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span>🎙️</span>
            <strong>${renderFuriganaHtml(activeNar.speaker || "ナレーター (Narator CD)")}</strong>
            <span class="edition-pill">${isIntroSpeaking ? "🔊 Intro CD Berjalan" : isOutroSpeaking ? "🔊 Penutup CD" : withIntro ? "Aktif di Awal & Akhir" : "Dilewati (OFF)"}</span>
          </div>
          <button type="button" class="pill-btn" data-speak="${escapeHtml(extractKaiwaTtsText(activeNar))}" ${!audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>🔊 Putar Narator</button>
        </div>
        <div class="jp-main" style="font-size:17px;">${renderFuriganaHtml(activeNar.jp || "")}</div>
        <div class="romaji">${escapeHtml(activeNar.romaji || "")}</div>
        ${!state.kaiwaHideId ? `<div class="stat-lbl">${escapeHtml(activeNar.id || "")}</div>` : ""}
      </div>`
    : "";

  const isCasual = state.kaiwaStyle === "casual";
  const isSituasi = state.kaiwaStyle === "situasi";
  const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
  const casualExtraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
  const casualExtraObj = isCasual && Number.isInteger(state.kaiwaCasualExtraIdx)
    ? casualExtraList[state.kaiwaCasualExtraIdx] || null
    : null;
  const bookQuizQuestions = isCasual
    ? (casualExtraObj ? (casualExtraObj.quiz || []) : (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(bab)] || []))
    : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(bab)] || []);
  const situasiObj = situasiList[Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, situasiList.length - 1)))];
  const activeKaiwaQuizPool = isSituasi ? (situasiObj?.quiz || []) : bookQuizQuestions;
  const kqSes = state.kaiwaQuizSession;
  const kqMatchesContext =
    kqSes &&
    kqSes.style === state.kaiwaStyle &&
    (isSituasi
      ? kqSes.situasiIdx === state.kaiwaSituasiIdx
      : isCasual
      ? kqSes.bab === bab && (kqSes.casualExtraId || "") === (casualExtraObj?.id || "")
      : kqSes.bab === bab);

  let kaiwaQuizHtml = "";
  if (activeKaiwaQuizPool.length > 0) {
    if (!kqMatchesContext) {
      const kqScope = isSituasi
        ? `situasi_${situasiObj?.id || 0}`
        : isCasual
        ? casualExtraObj
          ? `casual_extra_${casualExtraObj.id}`
          : `bab_${bab}_casual`
        : String(bab);
      const savedKq = getActiveProfile().kaiwaQuiz?.[kqScope];
      kaiwaQuizHtml = `
        <div class="example-row" style="margin-top:8px;border:1px solid var(--color-accent-border);">
          <div class="toolbar-row">
            <div>
              <strong>⚡ Kuis Pemahaman Kaiwa (${activeKaiwaQuizPool.length} Soal)</strong>
              <div class="stat-lbl">${isSituasi ? `Uji pemahaman Situasi #${situasiObj?.no}: ${situasiObj?.category}` : casualExtraObj ? `Uji pemahaman Kasual Ekstra #${casualExtraObj.no}: ${casualExtraObj.category}` : `Uji pemahaman dialog Buku Bab ${bab} & versi Kasualnya.`}${savedKq ? ` · Terbaik: ${savedKq.bestPct}%` : ""}</div>
            </div>
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartKaiwaQuiz">⚡ Mulai Kuis Kaiwa (${activeKaiwaQuizPool.length})</button>
          </div>
        </div>
      `;
    } else if (kqSes.finished) {
      const ok = kqSes.questions.filter((q, i) => kqSes.answers[i] === q.answer).length;
      const pct = kqSes.questions.length ? Math.round((ok / kqSes.questions.length) * 100) : 0;
      const nextSit = isSituasi && (state.kaiwaSituasiIdx || 0) + 1 < situasiList.length ? situasiList[(state.kaiwaSituasiIdx || 0) + 1] : null;
      const recapHtml = kqSes.questions.map((rq, qi) => {
        const pickedIdx = kqSes.answers[qi];
        const isRight = pickedIdx === rq.answer;
        const ansOpt = rq.options?.[rq.answer];
        const ansText = ansOpt ? (ansOpt.jp || ansOpt) : "";
        return `
          <div style="font-size:12.5px;padding:6px 8px;border-radius:8px;background:var(--color-paper-muted);">
            <strong>${isRight ? "✅" : "❌"} #${qi + 1}:</strong> ${renderFuriganaHtml(rq.prompt || "")}
            <div class="stat-lbl">Benar: <span class="jp-main" style="font-size:13.5px;">${renderFuriganaHtml(ansText)}</span>${rq.explain ? ` · ${renderFuriganaHtml(rq.explain)}` : ""}</div>
          </div>
        `;
      }).join("");
      kaiwaQuizHtml = `
        <div class="example-row" style="margin-top:8px;border:1px solid var(--zone-green-border);display:flex;flex-direction:column;gap:8px;">
          <div class="toolbar-row">
            <div>
              <strong>Skor Kuis Kaiwa: ${pct}% (${ok}/${kqSes.questions.length})</strong>
              <div class="stat-lbl">Tersimpan ke progres Kaiwa &amp; Riwayat profil aktif.</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${nextSit ? `<button type="button" class="pill-btn pill-btn-accent" id="btnNextKaiwaSituasi">Situasi #${nextSit.no} →</button>` : ""}
              <button type="button" class="pill-btn ${nextSit ? "" : "pill-btn-accent"}" id="btnStartKaiwaQuiz">Ulangi</button>
              <button type="button" class="pill-btn" id="btnCloseKaiwaQuiz">Tutup</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">${recapHtml}</div>
        </div>
      `;
    } else {
      const kq = kqSes.questions[kqSes.idx];
      const picked = kqSes.answers[kqSes.idx];
      const done = picked !== undefined;
      kaiwaQuizHtml = `
        <div class="example-row" style="margin-top:8px;border:1.5px solid var(--color-accent-border);">
          <div class="toolbar-row" style="margin-bottom:8px;">
            <span class="edition-pill">⚡ Kuis Kaiwa ${kqSes.idx + 1} / ${kqSes.questions.length}${kq.mode ? ` · ${escapeHtml(kq.mode)}` : ""}</span>
            <button type="button" class="pill-btn" id="btnCloseKaiwaQuiz">Tutup Kuis</button>
          </div>
          <div class="jp-main" style="font-size:17.5px;">${renderFuriganaHtml(kq.prompt || "")}</div>
          ${kq.promptRomaji ? `<div class="romaji">${escapeHtml(kq.promptRomaji)}</div>` : ""}
          ${kq.sub ? `<div class="stat-lbl" style="margin-top:4px;">${renderFuriganaHtml(kq.sub)}</div>` : ""}
          <div class="quiz-opt-list" style="margin-top:10px;">
            ${(kq.options || []).map((opt, idx) => {
              let cls = "quiz-opt-btn";
              if (done) {
                if (idx === kq.answer) cls += " is-correct";
                else if (idx === picked) cls += " is-wrong";
              }
              return `
                <button type="button" class="${cls}" data-kaiwa-quiz-opt="${idx}" ${done ? "disabled" : ""}>
                  <div>
                    <div style="font-family:var(--font-jp);font-size:15.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || opt)}</div>
                    ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
                  </div>
                  ${done && idx === kq.answer ? "<span>✅</span>" : done && idx === picked ? "<span>❌</span>" : ""}
                </button>
              `;
            }).join("")}
          </div>
          ${done ? renderQuestionExplainBox(kq, picked) : ""}
          ${done ? `<div style="margin-top:10px;"><button type="button" class="pill-btn pill-btn-accent" id="btnNextKaiwaQuiz">${kqSes.idx + 1 < kqSes.questions.length ? "Soal Berikutnya →" : "Simpan Skor Kuis Kaiwa"}</button></div>` : ""}
        </div>
      `;
    }
  }

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row">
        <div>
          <span class="edition-pill">${
            isSituasi
              ? `🌍 Situasi Nyata N4 #${situasiObj?.no || 1} — ${escapeHtml(situasiObj?.category || "Luar Buku")}`
              : isCasual
              ? "😎 Mode Kasual (タメ口 / Sehari-hari)"
              : "👔 Mode Sopan (Buku Minna no Nihongo II Ed. 2)"
          }</span>
          <h2 style="margin-top:6px;">${renderFuriganaHtml(kaiwa.title || "")}</h2>
          <p class="page-lead">${renderFuriganaHtml(kaiwa.scene || "")}</p>
          ${isSituasi && kaiwa.grammarFocus ? `<div class="stat-lbl">Pola kunci: ${renderFuriganaHtml(kaiwa.grammarFocus)}</div>` : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn ${isPlayingAll ? "pill-btn-warn" : "pill-btn-accent"}" id="${isPlayingAll ? "btnStopAudio" : "btnPlayAllKaiwa"}" ${!isPlayingAll && !audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>
            ${isPlayingAll ? "⏹ Hentikan Dialog" : "▶ Putar Seluruh Dialog"}
          </button>
          <button type="button" class="pill-btn ${withIntro ? "pill-btn-accent" : ""}" id="btnKaiwaToggleIntro" aria-pressed="${withIntro}" title="Nyalakan/matikan pengantar &amp; penutup Narator ala CD">
            🎙️ Intro CD: ${withIntro ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      ${renderAudioSupportBannerHtml(audioSupport)}

      <div class="filter-chips">
        <button type="button" class="filter-chip ${!isCasual && !isSituasi ? "is-active" : ""}" data-kstyle="formal">👔 Formal / Sopan (25 Bab)</button>
        <button type="button" class="filter-chip ${isCasual ? "is-active" : ""}" data-kstyle="casual">😎 Kasual (${25 + casualExtraList.length} Dialog)</button>
        <button type="button" class="filter-chip ${isSituasi ? "is-active" : ""}" data-kstyle="situasi">🌍 ${situasiList.length || 30} Situasi Nyata (Luar Buku)</button>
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
              return `<div style="display:flex;flex-direction:column;gap:6px;">
                <div class="filter-chips">
                  <button type="button" class="filter-chip ${curFilter === "all" ? "is-active" : ""}" data-ksit-filter="all">Semua (${situasiList.length})</button>
                  <button type="button" class="filter-chip ${curFilter === "formal" ? "is-active" : ""}" data-ksit-filter="formal">👔 Formal (${sitFormalCnt})</button>
                  <button type="button" class="filter-chip ${curFilter === "casual" ? "is-active" : ""}" data-ksit-filter="casual">😎 Kasual (${sitCasualCnt})</button>
                </div>
                <div class="filter-chips">${filteredSit.map(({ s, si }) => `<button type="button" class="filter-chip ${state.kaiwaSituasiIdx === si ? "is-active" : ""}" data-ksituasi="${si}">#${s.no} ${escapeHtml(s.category)}</button>`).join("")}</div>
              </div>`;
            })()
          : isCasual
          ? `<div style="display:flex;flex-direction:column;gap:6px;">
              <div class="filter-chips">
                <button type="button" class="filter-chip ${!Number.isInteger(state.kaiwaCasualExtraIdx) ? "is-active" : ""}" data-kcasual-extra="">📖 Kasual Bab ${bab}</button>
                ${casualExtraList.map((ex, ei) => `<button type="button" class="filter-chip ${state.kaiwaCasualExtraIdx === ei ? "is-active" : ""}" data-kcasual-extra="${ei}">✨ Ekstra #${ex.no}: ${escapeHtml(ex.category)}</button>`).join("")}
              </div>
              <div class="stat-lbl">😎 ${casualExtraObj ? `Dialog Kasual Ekstra di luar buku (${escapeHtml(casualExtraObj.category)}).` : `Bentuk biasa (普通形 / タメ口) alami antar teman sesuai pola Bab ${bab}.`}</div>
            </div>`
          : ""
      }

      ${rolesChipsHtml ? `<div class="kaiwa-roles-bar">${rolesChipsHtml}</div>` : ""}

      <div class="example-row" style="display:flex;flex-direction:column;gap:8px;">
        <div class="toolbar-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="filter-chip ${state.kaiwaListenRepeat ? "is-active" : ""}" id="btnToggleKaiwaLR">🔁 Mode Tirukan (4 dtk): ${state.kaiwaListenRepeat ? "ON" : "OFF"}</button>
            <button type="button" class="filter-chip ${state.kaiwaHideId ? "is-active" : ""}" id="btnToggleKaiwaHideId">${state.kaiwaHideId ? "👀 Tampilkan Arti" : "🙈 Sembunyikan Arti"}</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="filter-chip ${state.kaiwaMuteGender === "off" ? "is-active" : ""}" data-kmute="off">🔊 Semua Suara</button>
            <button type="button" class="filter-chip ${state.kaiwaMuteGender === "male" ? "is-active" : ""}" data-kmute="male">🎭 Bisukan Pria</button>
            <button type="button" class="filter-chip ${state.kaiwaMuteGender === "female" ? "is-active" : ""}" data-kmute="female">🎭 Bisukan Wanita</button>
          </div>
        </div>
        <div class="toolbar-row">
          <span class="stat-lbl">${escapeHtml(routerStatus)}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="selectKaiwaRate" class="search-input" style="flex:0 0 auto;min-width:95px;">
              ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${Number(state.kaiwaRate) === r ? "selected" : ""}>${r}×</option>`).join("")}
            </select>
            <button type="button" class="pill-btn ${state.kaiwaSwapGender ? "pill-btn-warn" : ""}" id="btnToggleSwapVoice">🔀 Tukar Pria↔Wanita</button>
          </div>
        </div>
        ${jpVoices.length > 0 ? `<div class="toolbar-row"><select id="selectKaiwaMaleVoice" class="search-input">${voiceOpts(state.kaiwaMaleURI)}</select><select id="selectKaiwaFemaleVoice" class="search-input">${voiceOpts(state.kaiwaFemaleURI)}</select></div>` : ""}
        ${state.kaiwaStatusText ? `<div class="trap-box">${escapeHtml(state.kaiwaStatusText)}</div>` : ""}
      </div>

      ${narratorHtml}

      ${linesHtml}

      ${
        kaiwa.outro
          ? `<div class="example-row" style="${isOutroSpeaking ? "border-color:var(--color-accent);" : ""}${!withIntro ? "opacity:0.65;" : ""}">
              <div class="toolbar-row">
                <div style="flex:1;">
                  <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(kaiwa.outro.jp || "")}</div>
                  <div class="romaji">${escapeHtml(kaiwa.outro.romaji || "")}</div>
                  ${!state.kaiwaHideId ? `<div class="stat-lbl"><strong>Penutup CD:</strong> ${escapeHtml(kaiwa.outro.id || "")}</div>` : ""}
                </div>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(extractKaiwaTtsText(kaiwa.outro))}">🔊 Penutup</button>
              </div>
            </div>`
          : ""
      }

      ${
        (kaiwa.tips || []).length
          ? `<div class="trap-box"><strong>Tips Percakapan:</strong><ul style="margin:6px 0 0 18px;">${kaiwa.tips.map((t) => `<li>${renderFuriganaHtml(t)}</li>`).join("")}</ul></div>`
          : ""
      }
      ${kaiwaQuizHtml}
    </section>
  `;
}

function startQuiz(bab, mode = "full") {
  const pool = getBankByBab(bab);
  const profile = getActiveProfile();
  const wrongIds = new Set(profile.wrongBank?.[String(bab)] || []);
  const seenCountsOrIds = profile.seenBankCounts?.[String(bab)] || profile.seenBankIds?.[String(bab)] || {};
  const seenSet = new Set(profile.seenBankIds?.[String(bab)] || []);
  const cap = clampChapterQuizCount(state.quizSetupLimit);
  let selected;
  if (mode === "wrong" && wrongIds.size) {
    const wrongPool = pool.filter((q) => wrongIds.has(q.id));
    selected = sampleChapterQuizQuestions(wrongPool, [], Math.min(CHAPTER_QUIZ_MAX, wrongPool.length), { shuffle: state.quizShuffle });
  } else if (mode === "unseen") {
    const unseenPool = pool.filter((q) => !q?.id || !seenSet.has(q.id));
    selected = sampleChapterQuizQuestions(unseenPool.length ? unseenPool : pool, seenCountsOrIds, cap, { shuffle: state.quizShuffle });
  } else {
    selected = sampleChapterQuizQuestions(pool, seenCountsOrIds, cap, { shuffle: state.quizShuffle });
  }
  state.quiz = {
    bab,
    mode,
    questions: selected,
    idx: 0,
    answers: {},
    finished: false
  };
  renderWorkspace();
}

function finishQuizAndSave() {
  const quiz = state.quiz;
  if (!quiz) return;
  quiz.finished = true;
  let correct = 0;
  const profile = getActiveProfile();
  const babKey = String(quiz.bab);
  const newWrong = new Set(profile.wrongBank?.[babKey] || []);
  const newSeen = new Set(profile.seenBankIds?.[babKey] || []);
  profile.seenBankCounts = profile.seenBankCounts || {};
  profile.seenBankCounts[babKey] = profile.seenBankCounts[babKey] || {};
  quiz.questions.forEach((q, i) => {
    if (q?.id) {
      newSeen.add(q.id);
      incrementSeenCount(profile.seenBankCounts[babKey], q.id);
    }
    const picked = quiz.answers[i];
    if (picked === q.answer) {
      correct += 1;
      newWrong.delete(q.id);
    } else {
      newWrong.add(q.id);
    }
  });
  profile.chapters = profile.chapters || {};
  profile.chapters[babKey] = upsertBestScore(
    profile.chapters[babKey],
    correct,
    quiz.questions.length
  );
  profile.wrongBank = profile.wrongBank || {};
  profile.wrongBank[babKey] = [...newWrong];
  profile.seenBankIds = profile.seenBankIds || {};
  profile.seenBankIds[babKey] = [...newSeen];
  recordProfileHistory(profile, {
    kind: "modul",
    scope: babKey,
    label: `Kuis Modul Bab ${quiz.bab} (${quiz.mode})`,
    correct,
    total: quiz.questions.length
  });
  const res = persistProfileStore(window.localStorage, state.store);
  showQuotaBanner(res);
  renderSidebar();
  renderWorkspace();
}

function renderQuizTab(bab) {
  const pool = getBankByBab(bab);
  const profile = getActiveProfile();
  const babKey = String(bab);
  const best = profile.chapters?.[babKey];
  const wrongList = profile.wrongBank?.[babKey] || [];
  const seenSum = summarizeSeenCounts(pool, profile.seenBankCounts?.[babKey] || {});
  const seenSet = new Set(profile.seenBankIds?.[babKey] || []);
  const seenCount = seenSum.seenAtLeastOnce || pool.filter((q) => q?.id && seenSet.has(q.id)).length;
  const unseenCount = Math.max(0, pool.length - seenCount);
  state.quizSetupLimit = clampChapterQuizCount(state.quizSetupLimit);

  if (!state.quiz || state.quiz.bab !== bab) {
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:14px;">
        <div class="pill-row">
          <span class="edition-pill">${pool.length} / ${EXPECTED_QUESTIONS_PER_BAB} Soal Bank Edisi 2</span>
          <span class="edition-pill ${unseenCount === 0 ? "mastery-pill" : ""}">🔄 Ronde ${seenSum.currentRound} · Sisa ${seenSum.remainingInRound}/${seenSum.total}${unseenCount === 0 ? ` · ✓ ${seenCount}/${pool.length} Terkuras!` : ` · Baru: ${unseenCount}`}</span>
          ${best ? `<span class="edition-pill">Skor Terbaik: ${best.bestPct}% (${best.correct}/${best.total})</span>` : ""}
        </div>
        <h2>Kuis Evaluasi Bab ${bab} (Maks ${CHAPTER_QUIZ_MAX} Soal / Sesi · Unseen-First)</h2>
        <p class="page-lead">Standar fokus per bab: setiap sesi menyajikan maksimal <strong>15–${CHAPTER_QUIZ_MAX} soal acak</strong> (soal yang belum pernah muncul selalu diprioritaskan lebih dulu) tanpa batas waktu. Untuk ujian panjang 50–250 soal, gunakan menu <strong>🏆 Tes Akhir Bab 26–50</strong>.</p>
        <div class="toolbar-row">
          <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;">
            <span>Jumlah Soal per Sesi (maks ${CHAPTER_QUIZ_MAX}):</span>
            <select id="selectQuizLimit" class="search-input" style="flex:0 0 auto;min-width:160px;">
              ${[15, 20, 25].map((n) => `<option value="${n}" ${state.quizSetupLimit === n ? "selected" : ""}>${Math.min(n, pool.length)} Soal Acak</option>`).join("")}
            </select>
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:13.5px;">
            <input type="checkbox" id="chkQuizShuffle" ${state.quizShuffle ? "checked" : ""}> Acak urutan soal
          </label>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartQuizFull">Mulai ${Math.min(state.quizSetupLimit, pool.length)} Soal Bab ${bab}</button>
          ${unseenCount > 0 ? `<button type="button" class="pill-btn" id="btnDrillUnseen">🎯 Kuras Soal Baru (sisa ${unseenCount}, maks ${CHAPTER_QUIZ_MAX}/sesi)</button>` : ""}
          ${wrongList.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStartQuizWrong">🔁 Latih Soal Salah (${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)})</button>` : ""}
          ${seenCount > 0 ? `<button type="button" class="pill-btn" id="btnResetSeenBank">🔄 Reset Riwayat Terlihat</button>` : ""}
        </div>
      </section>
    `;
  }

  const quiz = state.quiz;
  if (quiz.finished) {
    let correct = 0;
    quiz.questions.forEach((q, i) => {
      if (quiz.answers[i] === q.answer) correct += 1;
    });
    const pct = quiz.questions.length ? Math.round((correct / quiz.questions.length) * 100) : 0;
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="pill-row"><span class="edition-pill">Selesai · Bab ${bab}</span></div>
        <h2>Skor Anda: ${pct}% (${correct} / ${quiz.questions.length} benar)</h2>
        <p class="page-lead">${pct >= 80 ? "Mantap! Bab ini tercatat tuntas (≥80%)." : "Terus berlatih atau ulangi soal yang masih salah untuk mencapai ≥80%."}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="pill-btn pill-btn-accent" id="btnResetQuiz">Kembali ke Pengaturan Kuis</button>
          ${wrongList.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStartQuizWrong">Latih Soal Salah (${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)})</button>` : ""}
        </div>
      </section>
    `;
  }

  const q = quiz.questions[quiz.idx];
  const picked = quiz.answers[quiz.idx];
  const answered = picked !== undefined;
  const optsHtml = (q.options || []).map((opt, idx) => {
    let cls = "quiz-opt-btn";
    if (answered) {
      if (idx === q.answer) cls += " is-correct";
      else if (idx === picked) cls += " is-wrong";
    }
    return `
      <button type="button" class="${cls}" data-pick-opt="${idx}" ${answered ? "disabled" : ""}>
        <div>
          <div style="font-family:var(--font-jp);font-size:16.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || "")}</div>
          ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
        </div>
        ${answered && idx === q.answer ? "<span>✅</span>" : answered && idx === picked ? "<span>❌</span>" : ""}
      </button>
    `;
  }).join("");

  return `
    <section class="block-card">
      <div class="toolbar-row" style="margin-bottom:10px;">
        <div class="pill-row" style="margin:0;">
          <span class="edition-pill">Soal ${quiz.idx + 1} / ${quiz.questions.length}</span>
          <span class="edition-pill">${renderFuriganaHtml(q.badge || `Bab ${bab}`)}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="pill-btn" data-open-cheat="${bab}">⚡ Intip Rumus Bab ${bab}</button>
          <button type="button" class="pill-btn" id="btnResetQuiz">Keluar Kuis</button>
        </div>
      </div>
      <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
      ${q.sub ? `<p class="page-lead" style="margin-top:6px;">${renderFuriganaHtml(q.sub)}</p>` : ""}
      <div class="quiz-opt-list">${optsHtml}</div>
      ${answered ? renderQuestionExplainBox(q, picked) : ""}
      <div class="toolbar-row" style="margin-top:14px;">
        <button type="button" class="pill-btn" id="btnQuizPrev" ${quiz.idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
        ${
          quiz.idx + 1 < quiz.questions.length
            ? `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizNext">Soal Berikutnya →</button>`
            : `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizFinish">Selesaikan &amp; Simpan Skor</button>`
        }
      </div>
    </section>
  `;
}

function getDokkai(bab) {
  return (window.MNN_N4_DOKKAI && window.MNN_N4_DOKKAI[String(bab)]) || null;
}

function getDokkaiSession(bab, sessionNo = 1) {
  const safeNo = Number(sessionNo) || 1;
  if (!state.dokkaiSession || state.dokkaiSession.bab !== bab || state.dokkaiSession.sessionNo !== safeNo) {
    state.dokkaiSession = { bab, sessionNo: safeNo, picked: {}, checked: false, peekedLines: {}, peekedPrompts: {} };
  }
  if (!state.dokkaiSession.peekedLines) state.dokkaiSession.peekedLines = {};
  if (!state.dokkaiSession.peekedPrompts) state.dokkaiSession.peekedPrompts = {};
  return state.dokkaiSession;
}

function renderDokkaiTab(bab) {
  const audioSupport = assessAudioSupport(window);
  const dk = getDokkai(bab);
  const sessions = dk ? getSkillSessions(dk) : [];
  if (!dk || sessions.length === 0) return `<section class="block-card"><p>Bacaan Dokkai Bab ${bab} belum tersedia.</p></section>`;
  const activeSes = sessions.find((s) => s.session === (state.dokkaiSessionNo || 1)) || sessions[0];
  state.dokkaiSessionNo = activeSes.session;
  const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
  const ses = getDokkaiSession(bab, activeSes.session);
  const questions = activeSes.questions || [];
  const passage = activeSes.passage || [];
  const savedEntry = getActiveProfile().dokkai?.[String(bab)];
  const sum = summarizeSkillBabProgress(savedEntry, sessions);
  const sesProg = sum.bySession[String(activeSes.session)];
  const answeredCount = Object.keys(ses.picked).length;
  const correctCount = questions.filter((q, i) => ses.picked[i] === q.answer).length;
  const fullText = passage.map((p) => stripFuriganaForTts(p.jp || "")).join(" ");
  // Terjemahan hanya muncul lewat tombol 🇮🇩 per kalimat/soal atau Mode Belajar.
  // Jawaban (opsi A–D) selalu tampil dalam bahasa Jepang agar tidak duplikat.
  const revealAll = Boolean(state.dokkaiShowId);

  const sessionPillsHtml = sessions.length > 1
    ? `<div class="filter-chips" role="tablist" aria-label="Pilih Sesi Dokkai">
        ${sessions.map((s) => {
          const sp = sum.bySession[String(s.session)];
          const isAct = s.session === activeSes.session;
          const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
          return `<button type="button" class="filter-chip ${isAct ? "is-active" : ""}" data-dkses="${s.session}" role="tab" aria-selected="${isAct}">Sesi ${s.session}: ${escapeHtml(s.label)} (${escapeHtml(badge)})</button>`;
        }).join("")}
      </div>`
    : "";

  const passageHtml = passage.map((p, pi) => {
    const lineRevealed = revealAll || Boolean(ses.peekedLines?.[pi]);
    return `
      <div class="example-row dokkai-line-card">
        <div class="dokkai-line-num">${pi + 1}</div>
        <div style="flex:1 1 auto;min-width:0;">
          <div class="jp-main">${renderFuriganaHtml(p.jp || "")}</div>
          ${state.dokkaiShowRomaji ? `<div class="romaji" style="font-size:12.5px;margin-top:2px;">${escapeHtml(p.romaji || jpFuriganaToRomaji(p.jp || ""))}</div>` : ""}
          ${
            lineRevealed && p.id
              ? `<div class="dokkai-id-text">🇮🇩 ${escapeHtml(p.id)}</div>`
              : ""
          }
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
          ${
            !revealAll
              ? `<button type="button" class="pill-btn ${lineRevealed ? "pill-btn-accent" : ""}" data-dk-peek-line="${pi}" title="Intip terjemahan kalimat ini">🇮🇩</button>`
              : ""
          }
          <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(p.jp || ""))}" title="Putar kalimat">🔊</button>
        </div>
      </div>
    `;
  }).join("");

  const questionsHtml = questions.map((q, qi) => {
    const picked = ses.picked[qi];
    const promptRevealed = revealAll || Boolean(ses.peekedPrompts?.[qi]);
    const letters = ["A", "B", "C", "D"];
    const optsHtml = (q.options || []).map((o, oi) => {
      let cls = "quiz-opt-btn";
      let style = "";
      if (ses.checked) {
        if (oi === q.answer) cls += " is-correct";
        else if (oi === picked) cls += " is-wrong";
      } else if (picked === oi) {
        style = "border-color:var(--color-accent);background:var(--color-accent-soft);";
      }
      // Terjemahan opsi hanya dibuka saat Mode Belajar; jawaban tetap Jepang.
      const optIdText = revealAll && Array.isArray(q.optionsId) && q.optionsId[oi] ? q.optionsId[oi] : "";
      return `
        <button type="button" class="${cls}" style="${style}" data-dk-q="${qi}" data-dk-opt="${oi}" ${ses.checked ? "disabled" : ""}>
          <div class="dokkai-opt-wrap">
            <div><strong>${letters[oi] || oi + 1}.</strong> ${renderFuriganaHtml(o)}</div>
            ${optIdText ? `<div class="dokkai-opt-id">🇮🇩 ${renderFuriganaHtml(optIdText)}</div>` : ""}
          </div>
          ${ses.checked && oi === q.answer ? "<span>✅</span>" : ses.checked && oi === picked ? "<span>❌</span>" : ""}
        </button>
      `;
    }).join("");
    return `
      <div class="example-row" style="margin-top:10px;">
        <div class="toolbar-row" style="align-items:center;">
          <div style="font-size:12px;font-weight:700;color:var(--color-accent);">Soal ${qi + 1} / ${questions.length}</div>
          ${
            !revealAll
              ? `<button type="button" class="pill-btn ${promptRevealed ? "pill-btn-accent" : ""}" data-dk-peek-q="${qi}" title="Intip terjemahan soal ini">🇮🇩 Terjemahan soal</button>`
              : ""
          }
        </div>
        <div class="jp-main" style="font-size:17px;">${renderFuriganaHtml(q.prompt || "")}</div>
        ${promptRevealed && q.promptId ? `<div class="dokkai-q-id">🇮🇩 ${renderFuriganaHtml(q.promptId)}</div>` : ""}
        <div class="quiz-opt-list">${optsHtml}</div>
        ${ses.checked ? renderQuestionExplainBox(q, picked, { showRomaji: false, showOptionId: false }) : ""}
      </div>
    `;
  }).join("");

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      ${sessionPillsHtml}
      <div class="toolbar-row">
        <div>
          <div class="pill-row">
            <span class="edition-pill">📖 Dokkai · 読解 Bab ${bab} · Sesi ${activeSes.session}</span>
            ${activeSes.grammarFocus ? `<span class="edition-pill">${renderFuriganaHtml(activeSes.grammarFocus)}</span>` : ""}
            <span class="edition-pill ${sum.isTuntas ? "mastery-pill" : ""}">Total: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
            ${sesProg && sesProg.done ? `<span class="edition-pill mastery-pill">Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
          </div>
          <h2 style="margin-top:6px;">${escapeHtml(activeSes.title || dk.title || "")}</h2>
          <p class="page-lead">${
            ses.checked
              ? "🎉 Jawaban diperiksa! Pembahasan tiap soal sudah terbuka. Butuh arti? Ketuk tombol 🇮🇩 pada kalimat atau pada soal — terjemahan tidak ditampilkan otomatis agar tidak duplikat."
              : state.dokkaiShowId
              ? "🇮🇩 Mode Belajar aktif: terjemahan Bahasa Indonesia ditampilkan agar mudah memahami struktur kalimat."
              : "🎯 Mode Uji aktif: baca teks Jepang tanpa klu terlebih dahulu (ketuk 🇮🇩 per kalimat atau per soal untuk mengintip), lalu klik Periksa Jawaban. Jawaban selalu dalam bahasa Jepang."
          }</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <div class="dokkai-mode-bar" role="group" aria-label="Mode Tampilan Terjemahan Dokkai">
            <button type="button" class="filter-chip ${!state.dokkaiShowId ? "is-active" : ""}" data-dk-mode="uji">🎯 Mode Uji</button>
            <button type="button" class="filter-chip ${state.dokkaiShowId ? "is-active" : ""}" data-dk-mode="belajar">🇮🇩 Mode Belajar (Terjemahan ID)</button>
          </div>
          <button type="button" class="pill-btn ${state.dokkaiShowId ? "pill-btn-accent" : ""}" id="btnDokkaiToggleId">${state.dokkaiShowId ? "🙈 Tutup Terjemahan" : "🇮🇩 Buka Semua Terjemahan"}</button>
          <button type="button" class="filter-chip ${state.dokkaiShowRomaji ? "is-active" : ""}" id="btnDokkaiToggleRomaji">📖 Romaji</button>
          <select id="selectDokkaiRate" class="search-input" style="flex:0 0 auto;min-width:78px;" aria-label="Kecepatan baca Dokkai">
            ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${Number(state.kaiwaRate) === r ? "selected" : ""}>${r}×</option>`).join("")}
          </select>
          ${state.speakingId === "dokkai-all"
            ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStopAudio">⏹ Hentikan Audio</button>`
            : `<button type="button" class="pill-btn" id="btnDokkaiPlayAll" ${!audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia'" : ""}>🔊 Putar Semua</button>`}
        </div>
      </div>
      ${!audioSupport.canPlay ? renderAudioSupportBannerHtml(audioSupport) : ""}
      <div style="display:flex;flex-direction:column;gap:8px;">${passageHtml}</div>
      <div>
        <strong>Soal Pemahaman Bacaan (${questions.length} Soal)</strong>
        ${questionsHtml}
      </div>
      <div class="toolbar-row">
        <span class="stat-lbl">${ses.checked ? `Hasil Sesi ${activeSes.session}: ${correctCount} / ${questions.length} benar (${questions.length ? Math.round((correctCount / questions.length) * 100) : 0}%)` : `Terjawab ${answeredCount} / ${questions.length}`}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${ses.checked && nextSes ? `<button type="button" class="pill-btn pill-btn-accent" id="btnDokkaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : ses.checked && !nextSes && bab < BAB_RANGE.MAX ? `<button type="button" class="pill-btn pill-btn-accent" data-open-bab="${bab + 1}">Lanjut Dokkai Bab ${bab + 1} →</button>` : ""}
          ${ses.checked
            ? `<button type="button" class="pill-btn ${nextSes || bab < BAB_RANGE.MAX ? "" : "pill-btn-accent"}" id="btnDokkaiReset">🔁 Ulangi Sesi ${activeSes.session}</button>`
            : `<button type="button" class="pill-btn pill-btn-accent" id="btnDokkaiCheck" ${answeredCount < questions.length ? "disabled" : ""}>✓ Periksa Jawaban</button>`}
        </div>
      </div>
    </section>
  `;
}

function renderChapterView() {
  const bab = state.activeBab;
  const mod = getAllModulesMap().get(bab);
  const lab = getLabByBab(bab);
  const dokkai = getDokkai(bab);
  const choukai = window.MNN_N4_CHOUKAI?.[String(bab)];
  if (state.chapterTab === "lab" && !lab) state.chapterTab = "materi";
  if (state.chapterTab === "dokkai" && !dokkai) state.chapterTab = "materi";
  if (state.chapterTab === "choukai" && !choukai) state.chapterTab = "materi";

  const kotobaCount = getKotobaByBab(bab).length;
  const bankCount = getBankByBab(bab).length;
  const chTotalQ = choukai ? getSkillSessions(choukai).reduce((acc, s) => acc + (s.questions || []).length, 0) : 0;
  const dkTotalQ = dokkai ? getSkillSessions(dokkai).reduce((acc, s) => acc + (s.questions || []).length, 0) : 0;
  const prevDis = bab <= BAB_RANGE.MIN ? "disabled" : "";
  const nextDis = bab >= BAB_RANGE.MAX ? "disabled" : "";

  let tabBody = "";
  if (state.chapterTab === "materi") tabBody = renderMateriTab(mod);
  else if (state.chapterTab === "kotoba") tabBody = renderKotobaTab(bab);
  else if (state.chapterTab === "kaiwa") tabBody = renderKaiwaTab(bab);
  else if (state.chapterTab === "choukai" && choukai) tabBody = renderChoukaiTab(bab);
  else if (state.chapterTab === "dokkai" && dokkai) tabBody = renderDokkaiTab(bab);
  else if (state.chapterTab === "lab" && lab) tabBody = renderLabStageHtml(lab);
  else tabBody = renderQuizTab(bab);

  return `
    <section class="hero-card">
      <div class="toolbar-row">
        <div>
          <div class="pill-row">
            <span class="edition-pill">Bab ${bab} · Edisi 2 (第2版)</span>
            <span class="edition-pill">${kotobaCount} Kotoba · ${bankCount} Soal</span>
          </div>
          <h1 class="page-title">${renderFuriganaHtml(mod?.title || `Bab ${bab}`)}</h1>
          <p class="page-lead">${renderFuriganaHtml(mod?.shortSummary || "")}</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="pill-btn" data-open-bab="${bab - 1}" ${prevDis}>← Bab ${bab - 1}</button>
          <button type="button" class="pill-btn" data-open-bab="${bab + 1}" ${nextDis}>Bab ${bab + 1} →</button>
        </div>
      </div>
      <div class="tab-strip" style="margin-top:14px;">
        <button type="button" class="tab-btn ${state.chapterTab === "materi" ? "is-active" : ""}" data-ctab="materi">📖 Materi &amp; Bunpou</button>
        <button type="button" class="tab-btn ${state.chapterTab === "kotoba" ? "is-active" : ""}" data-ctab="kotoba">🗂 Kotoba (${kotobaCount})</button>
        <button type="button" class="tab-btn ${state.chapterTab === "kaiwa" ? "is-active" : ""}" data-ctab="kaiwa">💬 Kaiwa</button>
        ${choukai ? `<button type="button" class="tab-btn ${state.chapterTab === "choukai" ? "is-active" : ""}" data-ctab="choukai">🎧 Choukai (${chTotalQ})</button>` : ""}
        ${dokkai ? `<button type="button" class="tab-btn ${state.chapterTab === "dokkai" ? "is-active" : ""}" data-ctab="dokkai">📖 Dokkai (${dkTotalQ})</button>` : ""}
        ${lab ? `<button type="button" class="tab-btn ${state.chapterTab === "lab" ? "is-active" : ""}" data-ctab="lab">🧪 Lab Konjugasi</button>` : ""}
        <button type="button" class="tab-btn ${state.chapterTab === "quiz" ? "is-active" : ""}" data-ctab="quiz">📝 Kuis (${bankCount} Soal)</button>
      </div>
    </section>
    ${tabBody}
  `;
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

function renderRefsView() {
  const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
  const mensetsu = window.MNN_N4_MENSETSU || { meta: {}, categories: [], questions: [] };
  const cats = [
    { id: "all", label: "Semua" },
    { id: "buku_hidup", label: "📘 Buku Minna II · Hidup & Budaya" },
    { id: "buku_lampiran", label: "📚 Buku Minna II · Lampiran & Kata" },
    { id: "rambu", label: "🚧 Rambu & Publik" },
    { id: "administrasi", label: "📮 Alamat, Gaji & Dokumen" },
    { id: "komunikasi", label: "🗣️ Komunikasi & Kerja" },
    { id: "survive", label: "📡 Internet, NHK & Survive" },
    { id: "mensetsu", label: "🎤 Mensetsu Lanjutan (N4)" }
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

  if (state.refQuizSession) {
    const rq = state.refQuizSession;
    const total = rq.questions.length;
    if (total === 0 || rq.idx >= total) {
      const pct = total > 0 ? Math.round((rq.correct / total) * 100) : 0;
      return `
        <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="pill-row">
            <span class="edition-pill">HASIL KUIS REFERENSI · ${escapeHtml(rq.label)}</span>
          </div>
          <h1 class="page-title">${rq.correct} / ${total} <span style="font-size:20px;color:var(--color-accent);">(${pct}%)</span></h1>
          <p class="page-lead">${pct >= 80 ? "Mantap! Penguasaan istilah referensi N4 kamu sudah sangat kuat." : "Bagus! Cek kembali poin yang terlewat lalu ulangi kuisnya."}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-retry="1">🔁 Ulangi Kuis</button>
            <button type="button" class="pill-btn" data-ref-quiz-close="1">← Kembali ke Daftar Referensi</button>
          </div>
        </section>
      `;
    }
    const cur = rq.questions[rq.idx];
    const answered = rq.picked !== null;
    const isOk = answered && rq.picked === cur.correctIdx;
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <span class="edition-pill">${escapeHtml(rq.label)} · Soal ${rq.idx + 1} / ${total}</span>
          <button type="button" class="pill-btn" data-ref-quiz-close="1">← Tutup Kuis</button>
        </div>
        <div class="stat-lbl">${escapeHtml(cur.refTitle)} · ${escapeHtml(cur.promptLabel)}</div>
        <div class="toolbar-row" style="align-items:flex-start;">
          <div style="flex:1 1 auto;">
            ${cur.promptJp ? `<div class="jp-main" style="font-size:22px;">${renderFuriganaHtml(cur.promptJp)}</div>` : ""}
            ${cur.promptRomaji ? `<div class="romaji" style="display:block;margin-top:4px;">${escapeHtml(cur.promptRomaji)}</div>` : ""}
            ${cur.promptId ? `<div style="font-size:19px;font-weight:700;color:var(--color-ink);">${escapeHtml(cur.promptId)}</div>` : ""}
          </div>
          ${cur.promptJp ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(cur.audio)}">🔊</button>` : ""}
        </div>
        <div class="quiz-options">
          ${cur.options.map((opt, oi) => {
            let cls = "quiz-opt";
            if (answered) {
              if (oi === cur.correctIdx) cls += " is-correct";
              else if (oi === rq.picked) cls += " is-wrong";
            }
            return `
              <button type="button" class="${cls}" data-ref-quiz-opt="${oi}" ${answered ? "disabled" : ""}>
                <span class="opt-key">${["A", "B", "C", "D"][oi] || oi + 1}</span>
                <span style="display:flex;flex-direction:column;text-align:left;gap:2px;">
                  <span class="${opt.isJp ? "jp-main" : ""}" style="${opt.isJp ? "font-size:16px;" : "font-size:14.5px;"}">${opt.isJp ? renderFuriganaHtml(opt.label) : escapeHtml(opt.label)}</span>
                  ${opt.subLabel ? `<span class="romaji" style="font-size:12px;">${escapeHtml(opt.subLabel)}</span>` : ""}
                </span>
              </button>
            `;
          }).join("")}
        </div>
        ${answered ? `
          <div class="${isOk ? "why-box" : "trap-box"}" style="display:flex;flex-direction:column;gap:6px;">
            <div class="toolbar-row">
              <strong>${isOk ? "✓ Jawaban Benar!" : "✗ Belum Tepat"}</strong>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.audio)}">🔊 Dengar</button>
            </div>
            <div class="jp-main" style="font-size:16px;">${renderFuriganaHtml(cur.answerJp)}</div>
            ${cur.answerRomaji ? `<div class="romaji">${escapeHtml(cur.answerRomaji)}</div>` : ""}
            <div style="font-size:13.5px;font-weight:700;">${escapeHtml(cur.answerId)}</div>
            <div class="stat-lbl">💡 ${renderFuriganaHtml(cur.explain)}</div>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-next="1">${rq.idx + 1 >= total ? "Lihat Hasil Akhir →" : "Soal Berikutnya →"}</button>
          </div>
        ` : ""}
      </section>
    `;
  }

  let bodyHtml = "";
  if (state.refCategory === "mensetsu") {
    const practicedSet = new Set(prof.mensetsu?.practicedIds || []);
    const mCats = mensetsu.categories || [];
    const mQs = (mensetsu.questions || []).filter((item) => {
      if (state.mensetsuCategory !== "all" && item.category !== state.mensetsuCategory) return false;
      if (!q) return true;
      return [item.jp, item.romaji, item.idText, item.templateJp, item.templateId, item.tips, item.redFlagWarning]
        .some((f) => String(f || "").toLowerCase().includes(q));
    });

    const warnHtml = (mensetsu.meta?.criticalWarnings || []).map((w) => `
      <div class="trap-box">
        <strong>${renderFuriganaHtml(w.title || "")}</strong>
        <div class="stat-lbl" style="margin-top:3px;">${renderFuriganaHtml(w.detail || "")}</div>
      </div>
    `).join("");

    const mCards = mQs.map((it) => {
      const done = practicedSet.has(it.id);
      return `
        <article class="block-card ${it.isRedFlag ? "mensetsu-redflag-card" : ""}" style="display:flex;flex-direction:column;gap:10px;">
          <div class="toolbar-row">
            <div class="pill-row" style="margin:0;">
              <span class="edition-pill">No. ${it.no} · ${escapeHtml(it.category)}</span>
              ${it.isRedFlag ? `<span class="edition-pill" style="background:var(--zone-red-bg);color:var(--zone-red-fg);">⚠️ Red Flag Kritis</span>` : ""}
            </div>
            <button type="button" class="filter-chip ${done ? "is-active" : ""}" data-mensetsu-done="${escapeHtml(it.id)}">${done ? "✓ Terlatih" : "Tandai Terlatih"}</button>
          </div>
          <div class="toolbar-row">
            <div style="flex:1;">
              <div class="jp-main" style="font-size:17.5px;">${renderFuriganaHtml(it.jp || "")}</div>
              <div class="romaji">${escapeHtml(it.romaji || "")}</div>
              <div style="font-size:13.5px;color:var(--color-ink-muted);margin-top:2px;">${renderFuriganaHtml(it.idText || "")}</div>
            </div>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(it.jp || ""))}">🔊 Soal</button>
          </div>
          <div class="example-row" style="border-left:3px solid var(--color-accent);padding-left:12px;">
            <div class="toolbar-row">
              <strong>Template Jawaban Keigo N4:</strong>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(it.templateJp || ""))}">🔊 Template</button>
            </div>
            <div class="jp-main" style="font-size:16px;margin-top:4px;">${renderFuriganaHtml(it.templateJp || "")}</div>
            <div class="romaji">${escapeHtml(it.templateRomaji || "")}</div>
            <div class="stat-lbl" style="margin-top:4px;">${renderFuriganaHtml(it.templateId || "")}</div>
          </div>
          ${it.tips ? `<div class="stat-lbl">💡 ${renderFuriganaHtml(it.tips)}</div>` : ""}
          ${it.redFlagWarning ? `<div class="trap-box" style="border-color:var(--zone-red-border);">${renderFuriganaHtml(it.redFlagWarning)}</div>` : ""}
        </article>
      `;
    }).join("");

    bodyHtml = `
      <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="toolbar-row">
          <div>
            <h2>${renderFuriganaHtml(mensetsu.meta?.title || "Simulasi Mensetsu Lanjutan N4")}</h2>
            <p class="stat-lbl">${renderFuriganaHtml(mensetsu.meta?.subtitle || "")}</p>
          </div>
          <span class="edition-pill mastery-pill">${practicedSet.size} / ${(mensetsu.questions || []).length} Terlatih</span>
        </div>
        <div class="filter-chips">
          ${mCats.map((c) => `<button type="button" class="filter-chip ${state.mensetsuCategory === c.id ? "is-active" : ""}" data-mensetsu-cat="${escapeHtml(c.id)}">${renderFuriganaHtml(c.label)}</button>`).join("")}
        </div>
        ${warnHtml}
      </section>
      ${mCards || `<section class="block-card"><p>Tidak ada pertanyaan Mensetsu yang cocok.</p></section>`}
    `;
  } else {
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

    const catBadgeMap = {
      buku_hidup: "📘 Buku Minna II · Hidup & Budaya",
      buku_lampiran: "📚 Buku Minna II · Lampiran & Kata",
      rambu: "🚧 Rambu & Publik",
      administrasi: "📮 Alamat, Gaji & Dokumen",
      komunikasi: "🗣️ Komunikasi & Kerja",
      survive: "📡 Internet, NHK & Survive"
    };

    const cards = refs.map((ref) => {
      const rowsHtml = (ref.items || []).map((it) => `
        <div class="example-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
          <div style="flex:1 1 auto;min-width:0;">
            <div class="jp-main">${renderFuriganaHtml(it.jp || "")}</div>
            ${it.read ? `<div class="romaji" style="display:block;margin-top:2px;">${escapeHtml(it.read)}</div>` : ""}
            <div style="font-size:14px;font-weight:700;margin-top:4px;color:var(--color-ink);">${escapeHtml(it.id || "")}</div>
            ${it.note ? `<div style="font-size:12.5px;color:var(--color-ink-muted);margin-top:4px;">💡 ${renderFuriganaHtml(it.note)}</div>` : ""}
          </div>
          <button type="button" class="pill-btn" style="flex-shrink:0;" data-speak="${escapeHtml(it.audio || it.jp || "")}" title="Putar pelafalan">🔊</button>
        </div>
      `).join("");

      const sc = refScores[ref.id];
      const qCount = Math.min(10, (ref.items || []).length);
      return `
        <article class="block-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="toolbar-row">
            <div class="pill-row" style="margin:0;">
              <span class="edition-pill">${escapeHtml(catBadgeMap[ref.category] || "🇯🇵 Panduan Jepang")}</span>
              <span class="edition-pill">${(ref.items || []).length} poin praktis</span>
              ${sc ? `<span class="edition-pill mastery-pill">Best ${sc.bestPct}%</span>` : ""}
            </div>
            <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-start="${escapeHtml(ref.id)}">⚡ Kuis Topik (${qCount})</button>
          </div>
          <h2>${escapeHtml(ref.icon || "🇯🇵")} ${renderFuriganaHtml(ref.title || "")}</h2>
          ${ref.subtitle ? `<p style="font-size:13.5px;color:var(--color-ink-muted);margin:0;">${renderFuriganaHtml(ref.subtitle)}</p>` : ""}
          <div class="trap-box">${renderFuriganaHtml(ref.summary || "")}</div>
          <div style="display:flex;flex-direction:column;gap:8px;">${rowsHtml}</div>
        </article>
      `;
    }).join("");
    bodyHtml = cards || `<section class="block-card"><p>Tidak ada panduan yang cocok dengan pencarian "${escapeHtml(state.refSearch)}".</p></section>`;
  }

  return `
    <section class="hero-card">
      <div class="pill-row">
        <span class="edition-pill">${allRefs.length} Referensi Buku, Survive &amp; Ekstra + Mensetsu N4 + Kuis Interaktif</span>
      </div>
      <h1 class="page-title">Referensi Buku Minna II (Bab 26–50), Ekstra N4/SSW &amp; Mensetsu</h1>
      <p class="page-lead">Urutan belajar: <strong>Buku Minna no Nihongo II dulu</strong> (12 modul resmi), lalu 11 panduan survive Jepang, <strong>3 modul ekstra (Onomatope, Telepon/Email Kerja, Kasir/Kafe)</strong>, &amp; Mensetsu Bab 49–50. Lengkap dengan kuis acak 4 opsi!</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-start="buku">🎲 Kuis Buku Minna II (20 Soal)</button>
        <button type="button" class="pill-btn" data-ref-quiz-start="all">🎲 Kuis Acak Semua (20 Soal)</button>
      </div>
      ${renderN5BridgeAndBabSummaryHtml()}
      <div class="toolbar-row" style="margin-top:10px;">
        <div class="filter-chips">
          ${cats.map((c) => `<button type="button" class="filter-chip ${state.refCategory === c.id ? "is-active" : ""}" data-ref-cat="${c.id}">${escapeHtml(c.label)} (${counts[c.id]})</button>`).join("")}
        </div>
        <input type="search" id="inputRefSearch" class="search-input" style="max-width:300px;" placeholder="Cari rambu, gaji, mensetsu..." value="${escapeHtml(state.refSearch)}">
      </div>
    </section>
    ${bodyHtml}
  `;
}

function renderCheatModal() {
  const backdrop = $("cheatModalBackdrop");
  if (!backdrop) return;
  if (!state.cheatModalOpen) {
    backdrop.hidden = true;
    backdrop.innerHTML = "";
    return;
  }
  const isMaster = state.cheatModalBab === "master";
  const mod = isMaster ? null : (getAllModulesMap().get(state.cheatModalBab) || getAllModules()[0]);
  const bab = mod?.num || BAB_RANGE.MIN;
  const lab = !isMaster ? getLabByBab(bab) : null;
  const babOpts = [
    `<option value="master" ${isMaster ? "selected" : ""}>⭐ Master Rumus Cepat N4 (Bab 26–50)</option>`,
    ...getAllModules().map(
      (m) => `<option value="${m.num}" ${!isMaster && m.num === bab ? "selected" : ""}>Bab ${m.num} — ${escapeHtml(stripFuriganaForTts(m.title))}</option>`
    )
  ].join("");

  const masterTables = isMaster ? MASTER_RUMUS_N4.tables || [] : [];
  const filteredMasterTables = isMaster
    ? filterMasterRumusTables(MASTER_RUMUS_N4, { query: state.cheatMasterQuery, tableIdx: state.cheatMasterTableIdx })
    : [];
  const masterFilterHtml = isMaster
    ? `
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${state.cheatMasterTableIdx === "all" ? "is-active" : ""}" data-cheat-tbl="all">Semua (${masterTables.length})</button>
          ${masterTables.map((t, ti) => `<button type="button" class="filter-chip ${String(state.cheatMasterTableIdx) === String(ti) ? "is-active" : ""}" data-cheat-tbl="${ti}">${escapeHtml(t.shortLabel || `Tabel ${ti + 1}`)}</button>`).join("")}
        </div>
        <input type="search" id="inputCheatMasterSearch" class="search-input" placeholder="🔍 Cari pola rumus (mis. けいご, ため, ばかり, なら)..." value="${escapeHtml(state.cheatMasterQuery || "")}">
      </div>
    `
    : "";

  backdrop.hidden = false;
  backdrop.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;">
          <h2 id="cheatModalTitle" style="font-size:17px;">${isMaster ? "⭐ Master Rumus Cepat N4" : `⚡ Rumus Cepat Bab ${bab}`}</h2>
          <select id="selectCheatBab" class="search-input" style="max-width:340px;">${babOpts}</select>
          <button type="button" class="pill-btn ${isMaster ? "pill-btn-accent" : ""}" id="btnCheatSelectMaster">⭐ Master N4</button>
        </div>
        <button type="button" class="icon-btn" id="btnCloseCheatModal" aria-label="Tutup modal Rumus Cepat">✕</button>
      </div>
      <div class="modal-body">${isMaster
        ? `${masterFilterHtml}${filteredMasterTables.length > 0 ? renderCheatSheetTablesHtml({ ...MASTER_RUMUS_N4, tables: filteredMasterTables }) : `<div class="trap-box">Tidak ada rumus cocok untuk "${escapeHtml(state.cheatMasterQuery)}".</div>`}`
        : renderCheatSheetTablesHtml(mod)}</div>
      <div class="toolbar-row" style="padding-top:10px;border-top:1px solid var(--color-border);">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${isMaster
            ? `
              <button type="button" class="pill-btn pill-btn-accent" id="btnCheatGoFondasi">🧱 Buka Fondasi N4</button>
              <button type="button" class="pill-btn" id="btnCheatGoMasterLab">⚡ Buka Lab Konjugasi</button>
              <a class="pill-btn" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer">📘 Dasar Bab 1–25 (N5)</a>
            `
            : `
              <button type="button" class="pill-btn pill-btn-accent" id="btnCheatGoMateri">Buka Materi Bab ${bab}</button>
              ${lab ? `<button type="button" class="pill-btn" id="btnCheatGoLab">🧪 Buka Lab Bab ${bab}</button>` : ""}
            `}
        </div>
        <button type="button" class="pill-btn" id="btnCloseCheatModalFooter">Tutup</button>
      </div>
    </div>
  `;
}

function openCheatModal(bab) {
  state.cheatModalBab = bab === "master"
    ? "master"
    : Math.max(BAB_RANGE.MIN, Math.min(BAB_RANGE.MAX, Number(bab || state.activeBab || 26)));
  state.cheatModalOpen = true;
  renderCheatModal();
}

function closeCheatModal() {
  state.cheatModalOpen = false;
  renderCheatModal();
}

function stopFinalExamTimer() {
  if (state.finalExam?.timerId) {
    clearInterval(state.finalExam.timerId);
    state.finalExam.timerId = null;
  }
}

function clearFinalExamSession() {
  stopFinalExamTimer();
  state.finalConfirmOpen = false;
  state.finalExam = null;
}

function isFinalExamInProgress() {
  return Boolean(state.finalExam && !state.finalExam.finished);
}

function renderExitExamModal() {
  const backdrop = $("exitExamModalBackdrop");
  if (!backdrop) return;
  if (!state.exitExamModalOpen || !isFinalExamInProgress()) {
    backdrop.hidden = true;
    backdrop.innerHTML = "";
    return;
  }
  const fe = state.finalExam;
  const total = fe.questions?.length || 0;
  const answered = Object.keys(fe.answers || {}).length;
  const flagged = fe.flagged?.size || 0;
  backdrop.hidden = false;
  backdrop.innerHTML = `
    <div class="modal-card" style="max-width:460px;">
      <div class="modal-header">
        <h2 id="exitExamModalTitle" style="font-size:17px;">⚠️ Keluar dari Tes Akhir?</h2>
        <button type="button" class="icon-btn" id="btnCloseExitExamModal" aria-label="Tutup konfirmasi keluar">✕</button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:12px;">
        <p style="margin:0;font-size:14px;line-height:1.55;">
          Simulasi Tes Akhir Bab 26–50 sedang berlangsung. Jika keluar sekarang, progres sesi ini akan dihentikan dan tidak disimpan.
        </p>
        <div class="trap-box" style="margin:0;">
          Terjawab: <strong>${answered} / ${total}</strong> soal${flagged > 0 ? ` · Ditandai ragu: <strong>${flagged}</strong>` : ""}
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
          <button type="button" class="pill-btn" id="btnExitExamCancel">Lanjutkan Tes</button>
          <button type="button" class="pill-btn pill-btn-warn" id="btnExitExamConfirm">Ya, Keluar &amp; Hentikan Tes</button>
        </div>
      </div>
    </div>
  `;
}

function openExitExamModal(onConfirm) {
  state.exitExamModalOpen = true;
  state.pendingExitExamAction = typeof onConfirm === "function" ? onConfirm : null;
  renderExitExamModal();
}

function closeExitExamModal() {
  state.exitExamModalOpen = false;
  state.pendingExitExamAction = null;
  renderExitExamModal();
}

function guardLeaveFinalExam(onProceed) {
  if (!isFinalExamInProgress()) {
    if (typeof onProceed === "function") onProceed();
    return true;
  }
  openExitExamModal(() => {
    clearFinalExamSession();
    if (typeof onProceed === "function") onProceed();
  });
  return false;
}

function formatExamClock(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function finishFinalExam(reason = "Diselesaikan peserta") {
  const fe = state.finalExam;
  if (!fe) return;
  stopFinalExamTimer();
  state.finalConfirmOpen = false;
  fe.finished = true;
  fe.finishReason = reason;
  let correct = 0;
  fe.questions.forEach((q, i) => {
    if (fe.answers[i] === q.answer) correct += 1;
  });
  const prof = getActiveProfile();
  prof.seenBankCounts = prof.seenBankCounts || {};
  prof.seenBankIds = prof.seenBankIds || {};
  fe.questions.forEach((q) => {
    if (q?.id && q?.bab) {
      const bKey = String(q.bab);
      prof.seenBankCounts[bKey] = prof.seenBankCounts[bKey] || {};
      incrementSeenCount(prof.seenBankCounts[bKey], q.id);
      const seenSet = new Set(prof.seenBankIds[bKey] || []);
      seenSet.add(q.id);
      prof.seenBankIds[bKey] = [...seenSet];
    }
  });
  prof.finalExam = upsertBestScore(prof.finalExam, correct, fe.questions.length);
  prof.finalExam.lastBabCount = fe.selectedBabs.length;
  prof.finalExam.lastReason = reason;
  recordProfileHistory(prof, {
    kind: "final_exam",
    scope: `${fe.selectedBabs.length}_bab`,
    label: `Tes Akhir N4 (${fe.selectedBabs.length} bab · ${fe.correctionMode === "drill" ? "Drill" : "Simulasi"})`,
    correct,
    total: fe.questions.length
  });
  showQuotaBanner(persistProfileStore(window.localStorage, state.store));
  renderSidebar();
  renderWorkspace();
}

function startFinalExamTimerInterval() {
  stopFinalExamTimer();
  const fe = state.finalExam;
  if (!fe || fe.finished) return;
  fe.timerId = setInterval(() => {
    const cur = state.finalExam;
    if (!cur || cur.finished) {
      stopFinalExamTimer();
      return;
    }
    cur.elapsedSec = (cur.elapsedSec || 0) + 1;
    const el = $("feTimerDisplay");
    if (cur.timerMode === "none") {
      if (el) el.textContent = `⏱ ${formatExamClock(cur.elapsedSec)}`;
      return;
    }
    if (cur.timerMode === "per_q" && cur.correctionMode === "drill" && cur.answers[cur.idx] !== undefined) {
      return;
    }
    cur.remainingSec = Math.max(0, cur.remainingSec - 1);
    if (el) el.textContent = `⏱ ${formatExamClock(cur.remainingSec)}`;
    if (cur.remainingSec <= 0) {
      if (cur.timerMode === "total_min" || cur.timerMode === "total_60") {
        finishFinalExam(`Waktu ${cur.totalMinutes || 60} menit habis`);
      } else if (cur.idx + 1 < cur.questions.length) {
        cur.idx += 1;
        cur.remainingSec = cur.perQSeconds;
        renderWorkspace();
      } else {
        finishFinalExam("Waktu soal terakhir habis");
      }
    }
  }, 1000);
}

function startFinalExam() {
  const draft = state.prefs.finalSetup;
  if (draft.timerMode === "total_60") {
    draft.timerMode = "total_min";
    draft.totalMinutes = Number(draft.totalMinutes) || 60;
    draft.totalMinutesInput = String(draft.totalMinutes);
  }
  const check = validateFinalSetup(draft);
  if (!check.valid) {
    renderWorkspace();
    return;
  }
  const norm = check.normalized;
  state.prefs.finalSetup = sanitizeFinalSetup(draft);
  showQuotaBanner(persistPrefs(window.localStorage, state.prefs));

  const poolsByBab = window.MNN_N4_BANK || {};
  const prof = getActiveProfile();
  const questions = buildFinalExamQuestions(norm.selectedBabs, norm.totalDesired, poolsByBab, {
    includeLegacyEdition: state.prefs.includeLegacyEdition,
    shuffleOptions: true,
    seenBankCountsByBab: prof.seenBankCounts || {}
  });
  if (!questions.length) return;

  const initSec = norm.timerMode === "total_min" ? norm.totalMinutes * 60 : norm.timerMode === "per_q" ? norm.perQSeconds : 0;
  clearFinalExamSession();
  state.finalReviewFilter = "all";
  state.finalExam = {
    selectedBabs: norm.selectedBabs,
    questions,
    idx: 0,
    answers: {},
    flagged: new Set(),
    timerMode: norm.timerMode,
    perQSeconds: norm.perQSeconds,
    totalMinutes: norm.totalMinutes,
    totalBudgetSec: norm.timerMode === "total_min" ? norm.totalMinutes * 60 : 0,
    elapsedSec: 0,
    remainingSec: initSec,
    timerId: null,
    correctionMode: norm.correctionMode,
    finished: false,
    finishReason: ""
  };
  startFinalExamTimerInterval();
  renderWorkspace();
}

function updateFinalSetupLiveUI() {
  const setup = state.prefs.finalSetup;
  const check = validateFinalSetup(setup);
  const countBadge = $("finalBabCountBadge");
  if (countBadge) countBadge.textContent = `${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)`;
  const maxHint = $("finalTotalMaxHint");
  if (maxHint) maxHint.textContent = `Maksimal: ${check.k} × ${FINAL_MAX_PER_BAB} = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap ${FINAL_HARD_CAP})`;
  const distNote = $("finalDistNote");
  if (distNote) distNote.innerHTML = buildFinalDistributionNote(setup, check);

  const qInput = $("inputFinalQuota");
  if (qInput) {
    const qBad = (Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB) || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
    qInput.classList.toggle("is-invalid", Boolean(qBad));
  }
  const tInput = $("inputFinalTotal");
  if (tInput) {
    const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
    tInput.classList.toggle("is-invalid", Boolean(tBad));
  }
  const sInput = $("inputPerQSeconds");
  if (sInput) {
    const sRaw = Number(String(setup.perQSecondsInput ?? setup.perQSeconds).trim());
    const sBad = setup.timerMode === "per_q" && (!Number.isInteger(sRaw) || sRaw < 5 || sRaw > 300);
    sInput.classList.toggle("is-invalid", Boolean(sBad));
  }
  const mInput = $("inputFinalTotalMinutes");
  if (mInput) {
    const mRaw = Number(String(setup.totalMinutesInput ?? setup.totalMinutes ?? 60).trim());
    const mBad = setup.timerMode === "total_min" && (!Number.isInteger(mRaw) || mRaw < 1 || mRaw > 180);
    mInput.classList.toggle("is-invalid", Boolean(mBad));
  }

  const warnBox = $("finalSetupWarnings");
  if (warnBox) {
    if (check.errors.length > 0) {
      warnBox.hidden = false;
      warnBox.innerHTML = `<strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong><ul>${check.errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("")}</ul>`;
    } else {
      warnBox.hidden = true;
      warnBox.innerHTML = "";
    }
  }

  const launchBtn = $("btnLaunchFinalExam");
  if (launchBtn) {
    launchBtn.disabled = !check.valid;
    const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";
    launchBtn.textContent = check.valid ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →` : "Perbaiki Pengaturan untuk Memulai";
  }
}

function nextFinalQ() {
  const fe = state.finalExam;
  if (!fe || fe.finished) return;
  if (fe.idx + 1 >= fe.questions.length) {
    state.finalConfirmOpen = true;
    renderWorkspace();
    return;
  }
  fe.idx += 1;
  if (fe.timerMode === "per_q") fe.remainingSec = fe.perQSeconds;
  renderWorkspace();
}

function renderFinalExamView() {
  const setup = state.prefs.finalSetup;
  const check = validateFinalSetup(setup);
  const profile = getActiveProfile();
  const best = profile.finalExam;

  if (!state.finalExam) {
    const selectedSet = new Set(setup.selectedBabs || []);
    const babGridHtml = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .map((b) => {
        const pool = getBankByBab(b);
        const checked = selectedSet.has(b);
        return `
          <label class="bab-check-card ${checked ? "is-checked" : ""}" for="finalBabCheck_${b}">
            <input type="checkbox" id="finalBabCheck_${b}" data-final-bab="${b}" ${checked ? "checked" : ""}>
            <span class="bab-check-meta">
              <span class="bab-check-name">Bab ${b}</span>
              <span class="bab-pool-tag is-bank50">${pool.length} soal · Bank</span>
            </span>
          </label>
        `;
      })
      .join("");

    const effectiveTimerMode = setup.timerMode === "total_60" ? "total_min" : setup.timerMode;
    const timerCustomHtml =
      effectiveTimerMode === "per_q"
        ? `<div class="final-timer-custom-row">
            <label for="inputPerQSeconds" style="font-size:13px;font-weight:700;">Atur Detik per Soal (5–300 detik):</label>
            <input type="number" class="final-num-input" id="inputPerQSeconds" min="5" max="300" value="${escapeHtml(setup.perQSecondsInput ?? setup.perQSeconds)}">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${[15, 20, 30, 45, 60].map((sec) => `<button type="button" class="filter-chip ${Number(setup.perQSecondsInput ?? setup.perQSeconds) === sec ? "is-active" : ""}" data-preset-sec="${sec}">${sec}d</button>`).join("")}
            </div>
          </div>`
        : effectiveTimerMode === "total_min"
        ? `<div class="final-timer-custom-row">
            <label for="inputFinalTotalMinutes" style="font-size:13px;font-weight:700;">Atur Total Waktu Ujian (1–180 menit):</label>
            <input type="number" class="final-num-input" id="inputFinalTotalMinutes" min="1" max="180" value="${escapeHtml(setup.totalMinutesInput ?? setup.totalMinutes ?? 60)}">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${[15, 30, 45, 60, 90].map((min) => `<button type="button" class="filter-chip ${Number(setup.totalMinutesInput ?? setup.totalMinutes ?? 60) === min ? "is-active" : ""}" data-preset-min="${min}">${min}m</button>`).join("")}
            </div>
          </div>`
        : "";

    const qBad = (Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB) || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
    const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
    const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">Simulasi Gabungan Bab 26–50</span>
          <span class="edition-pill">Maks ${FINAL_MAX_PER_BAB}/Bab · Hard Cap ${FINAL_HARD_CAP} Soal</span>
          ${best ? `<span class="edition-pill mastery-pill">Skor Terbaik: ${best.bestPct}% (${best.correct}/${best.total})</span>` : ""}
        </div>
        <h1 class="page-title">🏆 Atur &amp; Mulai Tes Akhir Gabungan Bab 26–50 (JLPT N4)</h1>
        <p class="page-lead">Setelan identik Studio N5: pilih bab bebas, tentukan kuota per bab atau total custom, pilih mode timer, serta pilih koreksi langsung (Drill) atau koreksi di akhir (Simulasi Ujian).</p>
      </section>

      <div class="final-setup-shell">
        <div class="final-setup-card">
          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">1. Pilih Bab yang Diujikan (Custom Bab 26–50)</h2>
                <p class="final-setup-sub">Centang bab sesuai kebutuhan atau gunakan preset cepat. Tes Akhir hanya mengambil pool Edisi 2 aktif.</p>
              </div>
              <span class="edition-pill" id="finalBabCountBadge">${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)</span>
            </div>
            <div class="final-preset-row">
              <button type="button" class="pill-btn" data-bab-preset="all">Semua Bab (26–50)</button>
              <button type="button" class="pill-btn" data-bab-preset="26-37">Bab 26–37</button>
              <button type="button" class="pill-btn" data-bab-preset="38-50">Bab 38–50</button>
              <button type="button" class="pill-btn pill-btn-warn" data-bab-preset="reset">Reset Pilihan</button>
            </div>
            <div class="final-bab-grid">${babGridHtml}</div>
          </section>

          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">2 &amp; 3. Kuota per Bab &amp; Total Soal Diinginkan</h2>
                <p class="final-setup-sub">Ubah kuota untuk hitung otomatis (Bab × Kuota), atau ketik total bebas untuk dibagi rata + sisa acak.</p>
              </div>
            </div>
            <div class="final-num-grid">
              <div class="final-num-field">
                <label for="inputFinalQuota">Kuota Soal per Bab (Maks ${FINAL_MAX_PER_BAB} soal/bab)</label>
                <input type="number" class="final-num-input ${qBad ? "is-invalid" : ""}" id="inputFinalQuota" min="1" max="${FINAL_MAX_PER_BAB}" value="${escapeHtml(setup.quotaInput ?? setup.quotaPerBab)}">
                <span class="final-field-hint">Mengubah angka ini otomatis mengisi Total = Jumlah Bab × Kuota.</span>
              </div>
              <div class="final-num-field">
                <label for="inputFinalTotal">Total Soal yang Diinginkan (Hard Cap ${FINAL_HARD_CAP})</label>
                <input type="number" class="final-num-input ${tBad ? "is-invalid" : ""}" id="inputFinalTotal" min="1" max="${FINAL_HARD_CAP}" value="${escapeHtml(setup.totalInput ?? setup.totalDesired)}">
                <span class="final-field-hint" id="finalTotalMaxHint">Maksimal: ${check.k} × ${FINAL_MAX_PER_BAB} = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap ${FINAL_HARD_CAP})</span>
              </div>
            </div>
            <div class="final-dist-note" id="finalDistNote">${buildFinalDistributionNote(setup, check)}</div>
          </section>

          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">4. Pilihan Timer (Khusus Tes Akhir)</h2>
                <p class="final-setup-sub">Kuis per bab, Kotoba, Kanji, dan Referensi tetap santai tanpa timer.</p>
              </div>
            </div>
            <div class="final-choice-grid" role="radiogroup" aria-label="Pilihan timer Tes Akhir">
              <button type="button" class="final-choice-card ${effectiveTimerMode === "none" ? "is-selected" : ""}" data-final-timer="none">
                <span class="final-choice-title">🌿 Santai (Stopwatch)</span>
                <span class="final-choice-desc">Tanpa batas waktu, jam stopwatch tetap berjalan naik.</span>
              </button>
              <button type="button" class="final-choice-card ${effectiveTimerMode === "per_q" ? "is-selected" : ""}" data-final-timer="per_q">
                <span class="final-choice-title">⏱ Waktu Per Soal (Detik Bebas)</span>
                <span class="final-choice-desc">Atur detik/soal bebas (15, 20, 30, 45, atau 60 detik).</span>
              </button>
              <button type="button" class="final-choice-card ${effectiveTimerMode === "total_min" ? "is-selected" : ""}" data-final-timer="total_min">
                <span class="final-choice-title">⌛ Total Menit Bebas (1–180m)</span>
                <span class="final-choice-desc">Atur durasi bebas 1–180 menit atau preset 15/30/45/60/90m.</span>
              </button>
            </div>
            ${timerCustomHtml}
          </section>

          <section class="final-setup-section">
            <div class="final-setup-head">
              <div>
                <h2 class="final-setup-title">5. Mode Koreksi Jawaban</h2>
                <p class="final-setup-sub">Pilih koreksi langsung per soal atau simulasi ujian dengan pembahasan di akhir.</p>
              </div>
            </div>
            <div class="final-choice-grid" role="radiogroup" aria-label="Mode koreksi Tes Akhir">
              <button type="button" class="final-choice-card ${setup.correctionMode === "drill" ? "is-selected" : ""}" data-final-corr="drill">
                <span class="final-choice-title">⚡ Langsung Koreksi (Drill)</span>
                <span class="final-choice-desc">Begitu menjawab, langsung tampil benar/salah + penjelasan lengkap.</span>
              </button>
              <button type="button" class="final-choice-card ${setup.correctionMode === "end" ? "is-selected" : ""}" data-final-corr="end">
                <span class="final-choice-title">📝 Koreksi di Akhir (Simulasi Ujian)</span>
                <span class="final-choice-desc">Bebas pindah nomor &amp; ubah jawaban. Skor &amp; pembahasan terbuka setelah dikumpulkan.</span>
              </button>
            </div>
          </section>

          <div class="final-warning-box" id="finalSetupWarnings" ${check.errors.length > 0 ? "" : "hidden"}>
            ${check.errors.length > 0 ? `<strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong><ul>${check.errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("")}</ul>` : ""}
          </div>

          <div class="final-launch-bar">
            <span class="stat-lbl">🎲 Soal tiap bab, urutan tes akhir, dan urutan opsi A–D diacak otomatis.</span>
            <button type="button" class="pill-btn pill-btn-accent" id="btnLaunchFinalExam" ${check.valid ? "" : "disabled"}>
              ${check.valid ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →` : "Perbaiki Pengaturan untuk Memulai"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const fe = state.finalExam;
  if (fe.finished) {
    const correctCount = fe.questions.filter((q, i) => fe.answers[i] === q.answer).length;
    const wrongQuestions = fe.questions.filter((q, i) => fe.answers[i] !== q.answer);
    const pct = fe.questions.length ? Math.round((correctCount / fe.questions.length) * 100) : 0;
    const filter = state.finalReviewFilter || "all";
    const flaggedCount = fe.questions.filter((_, i) => fe.flagged.has(i)).length;
    const showFlagFilter = fe.correctionMode === "end" || flaggedCount > 0;
    const items = fe.questions
      .map((q, i) => ({ q, i, ok: fe.answers[i] === q.answer, isFlagged: fe.flagged.has(i) }))
      .filter((x) => (filter === "wrong" ? !x.ok : filter === "correct" ? x.ok : filter === "flagged" ? x.isFlagged : true));

    const reviewHtml = items
      .map(({ q, i, ok, isFlagged }) => {
        const picked = fe.answers[i];
        return `
          <article class="final-review-item ${ok ? "is-correct" : "is-wrong"}">
            <div class="toolbar-row">
              <strong>No. ${i + 1} · ${escapeHtml(examBadgeLabel(q))}</strong>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                ${isFlagged ? `<span class="edition-pill flag-review-badge">🚩 Ditandai Ragu</span>` : ""}
                <span class="edition-pill">${ok ? "✅ Benar" : picked === undefined ? "⚪ Tidak dijawab" : "❌ Salah"}</span>
              </div>
            </div>
            <div class="jp-main" style="font-size:16px;">${renderFuriganaHtml(q.prompt || "")}</div>
            <div class="stat-lbl">Jawaban Anda: ${picked !== undefined ? renderFuriganaHtml(q.options?.[picked]?.jp || "-") : "—"} ${!ok ? `· Kunci: <strong>${renderFuriganaHtml(q.options?.[q.answer]?.jp || "")}</strong>` : ""}</div>
            ${renderQuestionExplainBox(q, picked, { showRomaji: state.prefs.readingAid === "romaji" || state.prefs.kotobaRomajiMode !== "off", alwaysOpen: true })}
          </article>
        `;
      })
      .join("");

    const remainingLabel =
      fe.timerMode === "total_min" || fe.timerMode === "total_60"
        ? formatExamDurationLabel(fe.remainingSec)
        : fe.timerMode === "per_q"
        ? `Mode Per Soal (${fe.perQSeconds}d/soal)`
        : "Tanpa Batas (Stopwatch)";

    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="pill-row">
          <span class="edition-pill">${escapeHtml(fe.finishReason || "Selesai")}</span>
          <span class="edition-pill">${fe.selectedBabs.length} Bab · ${fe.correctionMode === "drill" ? "Drill" : "Simulasi Ujian"}</span>
        </div>
        <h2>Hasil Tes Akhir N4: ${pct}% (${correctCount} / ${fe.questions.length} benar)</h2>
        <div class="final-time-summary">
          <div class="final-time-box">
            <span class="final-time-lbl">⏱ Waktu Mengerjakan</span>
            <strong>${escapeHtml(formatExamDurationLabel(fe.elapsedSec || 0))}</strong>
          </div>
          <div class="final-time-box">
            <span class="final-time-lbl">⌛ Waktu Sisa</span>
            <strong>${escapeHtml(remainingLabel)}</strong>
          </div>
        </div>
        <p class="page-lead">${pct >= 80 ? "Lulus ambang N4 (≥80%)! Skor terbaik tersimpan di profil aktif." : "Tinjau pembahasan tiap soal di bawah atau ulangi khusus soal yang salah."}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${wrongQuestions.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnFeRetryWrong">Ulangi ${wrongQuestions.length} Soal Salah Saja</button>` : ""}
          <button type="button" class="pill-btn pill-btn-accent" id="btnFeBackToSetup">⚙️ Atur Ulang Tes Akhir</button>
          <button type="button" class="pill-btn" id="btnFeRerunSame">🎲 Acak Paket Baru (Setelan Sama)</button>
          <button type="button" class="pill-btn" data-open-view="overview">← Kembali ke Peta Bab</button>
        </div>
      </section>
      <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="toolbar-row">
          <h3 style="margin:0;">Pembahasan Lengkap (${fe.questions.length} Soal)</h3>
          <div class="filter-chips">
            <button type="button" class="filter-chip ${filter === "all" ? "is-active" : ""}" data-fe-rev-filter="all">Semua (${fe.questions.length})</button>
            <button type="button" class="filter-chip ${filter === "wrong" ? "is-active" : ""}" data-fe-rev-filter="wrong">Salah (${wrongQuestions.length})</button>
            <button type="button" class="filter-chip ${filter === "correct" ? "is-active" : ""}" data-fe-rev-filter="correct">Benar (${correctCount})</button>
            ${showFlagFilter ? `<button type="button" class="filter-chip ${filter === "flagged" ? "is-active" : ""}" data-fe-rev-filter="flagged">🚩 Ragu-ragu (${flaggedCount})</button>` : ""}
          </div>
        </div>
        ${reviewHtml || `<p class="stat-lbl">Tidak ada soal pada filter ini.</p>`}
      </section>
    `;
  }

  const q = fe.questions[fe.idx];
  const picked = fe.answers[fe.idx];
  const answered = picked !== undefined;
  const isDrill = fe.correctionMode === "drill";
  const showFeedback = isDrill && answered;
  const flagged = fe.flagged.has(fe.idx);
  const totalQ = fe.questions.length;
  const answeredCount = Object.keys(fe.answers).length;
  const unansweredCount = Math.max(0, totalQ - answeredCount);
  const flaggedCount = fe.flagged.size;
  const firstEmptyIdx = fe.questions.findIndex((_, idx) => fe.answers[idx] === undefined);
  const firstFlagIdx = fe.questions.findIndex((_, idx) => fe.flagged.has(idx));
  const progressPct = totalQ ? Math.round(((fe.idx + 1) / totalQ) * 100) : 0;

  const dotsHtml = fe.questions
    .map((_, idx) => {
      const cls = [
        "exam-dot-btn",
        "sim-num-btn",
        idx === fe.idx ? "is-current" : "",
        fe.answers[idx] !== undefined ? "is-answered" : "",
        !isDrill && fe.flagged.has(idx) ? "is-flagged" : ""
      ]
        .filter(Boolean)
        .join(" ");
      return `<button type="button" class="${cls}" data-fe-jump="${idx}" ${fe.timerMode === "per_q" ? "disabled" : ""}>${idx + 1}</button>`;
    })
    .join("");

  const navRightHtml =
    fe.idx + 1 < totalQ
      ? `<button type="button" class="pill-btn pill-btn-accent" id="btnFeNext">Berikutnya →</button>`
      : `<button type="button" class="pill-btn pill-btn-accent" id="btnFinalLastFinish">✓ Selesai &amp; Lihat Skor</button>`;

  const confirmModalHtml = state.finalConfirmOpen
    ? `<div class="exam-confirm-backdrop" id="finalConfirmModal" role="dialog" aria-modal="true" aria-labelledby="finalConfirmTitle">
        <div class="exam-confirm-card">
          <h3 id="finalConfirmTitle" style="margin:0;">Apakah kamu yakin ingin menyelesaikan ujian?</h3>
          <div class="exam-confirm-meta">Terjawab: <strong>${answeredCount} / ${totalQ}</strong></div>
          ${
            unansweredCount > 0
              ? `<div class="exam-confirm-box is-warn">
                  <div>⚠️ Masih ada <strong>${unansweredCount} soal</strong> yang belum dijawab.</div>
                  ${fe.timerMode !== "per_q" && firstEmptyIdx >= 0 ? `<button type="button" class="pill-btn" id="btnFinalConfirmJumpEmpty">Cek Soal Kosong #${firstEmptyIdx + 1}</button>` : ""}
                </div>`
              : `<div class="exam-confirm-box is-ok">✓ Semua soal sudah terjawab.</div>`
          }
          ${
            !isDrill && flaggedCount > 0
              ? `<div class="exam-confirm-box is-flag">
                  <div>🚩 Ada <strong>${flaggedCount} soal</strong> ditandai ragu-ragu.</div>
                  ${fe.timerMode !== "per_q" && firstFlagIdx >= 0 ? `<button type="button" class="pill-btn pill-btn-warn" id="btnFinalConfirmJumpFlag">Cek Soal Ragu #${firstFlagIdx + 1}</button>` : ""}
                </div>`
              : ""
          }
          <div class="exam-confirm-actions">
            <button type="button" class="pill-btn" id="btnFinalConfirmCancel">← Lanjut Kerjakan</button>
            <button type="button" class="pill-btn pill-btn-accent" id="btnFinalConfirmOk">✓ Ya, Selesai &amp; Lihat Skor</button>
          </div>
        </div>
      </div>`
    : "";

  return `
    <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
      <div class="toolbar-row quiz-mode-bar">
        <div class="pill-row" style="margin:0;">
          <span class="edition-pill">Soal ${fe.idx + 1} / ${totalQ}</span>
          <span class="edition-pill">${escapeHtml(examBadgeLabel(q))}</span>
          <span class="edition-pill exam-timer-pill ${fe.timerMode === "none" ? "is-stopwatch" : ""}" id="feTimerDisplay">⏱ ${formatExamClock(fe.timerMode === "none" ? fe.elapsedSec || 0 : fe.remainingSec)}</span>
          ${!isDrill && flaggedCount > 0 ? `<span class="edition-pill flag-review-badge">🚩 Ragu: ${flaggedCount}</span>` : ""}
        </div>
        <div class="quiz-top-actions">
          ${q.bab ? `<button type="button" class="pill-btn" data-open-cheat="${q.bab}">⚡ Intip Rumus Bab ${q.bab}</button>` : ""}
          ${!isDrill ? `<button type="button" class="pill-btn pill-btn-accent" id="btnSubmitAllFinal">✓ Selesai / Kumpulkan (${answeredCount}/${totalQ})</button>` : ""}
          <button type="button" class="pill-btn pill-btn-warn" id="btnFeQuit">✕ Keluar Tes</button>
        </div>
      </div>

      <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>

      ${!isDrill ? `<div class="exam-flag-bar">
        <button type="button" class="pill-btn final-flag-btn ${flagged ? "is-flagged" : ""}" id="btnFinalFlag">${flagged ? "🚩 Ditandai Ragu" : "🏳️ Tandai Ragu-ragu"}</button>
      </div>` : ""}

      <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
      ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
      <div class="quiz-opt-list">
        ${(q.options || [])
          .map((opt, idx) => {
            let cls = "quiz-opt-btn";
            if (showFeedback) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            } else if (idx === picked) {
              cls += " is-correct";
            }
            const dis = showFeedback ? "disabled" : "";
            return `
              <button type="button" class="${cls}" data-fe-opt="${idx}" ${dis}>
                <div>
                  <div style="font-family:var(--font-jp);font-size:16.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || "")}</div>
                  ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
                </div>
                ${showFeedback && idx === q.answer ? "<span>✅</span>" : showFeedback && idx === picked ? "<span>❌</span>" : !showFeedback && idx === picked ? "<span>●</span>" : ""}
              </button>
            `;
          })
          .join("")}
      </div>
      ${showFeedback ? renderQuestionExplainBox(q, picked, { showRomaji: state.prefs.readingAid === "romaji" || state.prefs.kotobaRomajiMode !== "off", alwaysOpen: true }) : ""}

      <div class="toolbar-row">
        <button type="button" class="pill-btn" id="btnFePrev" ${fe.idx === 0 || fe.timerMode === "per_q" ? "disabled" : ""}>← Sebelumnya</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${navRightHtml}
        </div>
      </div>
      <div class="exam-nav-dots" aria-label="Navigasi nomor soal">${dotsHtml}</div>
    </section>
    ${confirmModalHtml}
  `;
}

function renderProfileModal() {
  const backdrop = $("profileModalBackdrop");
  if (!backdrop) return;
  if (!state.profileModalOpen) {
    backdrop.hidden = true;
    backdrop.innerHTML = "";
    return;
  }
  const store = state.store;
  const activeId = store.activeId;
  const profList = Object.values(store.profiles || {});
  const canDelete = profList.length > 1;
  const activeProf = getActiveProfile();
  const allMods = getAllModules();
  const masteredBabs = allMods.filter((m) => isChapterMastered(activeProf.chapters || {}, m.num)).length;
  const kStats = activeProf.kotoba || {};
  const kotobaBabsDone = allMods.filter((m) => (kStats.chapterScores?.[`bab_${m.num}`]?.bestPct || 0) >= 80).length;
  const totalKotobaCount = getAllKotobaRaw().length;
  const kanjiBest = activeProf.kanji?.all?.bestPct != null ? `${activeProf.kanji.all.bestPct}%` : "0%";
  const totalKanjiDeck = (window.MNN_N4_KANJI || []).length;
  const finalBest = activeProf.finalExam?.bestPct != null ? `${activeProf.finalExam.bestPct}%` : "-";
  const wrongTotal = Object.values(activeProf.wrongBank || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);

  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
  const jpVoices = filterJapaneseVoices(voices);
  const voiceRouterDesc = describeVoiceRouterStatus(voices, {
    baseRate: state.kaiwaRate,
    swapGender: state.kaiwaSwapGender,
    manualMaleURI: state.kaiwaMaleURI,
    manualFemaleURI: state.kaiwaFemaleURI
  });
  const buildVoiceOpts = (sel) =>
    `<option value=""${!sel ? " selected" : ""}>Otomatis (3-Layer Router)</option>` +
    jpVoices.map((v) => {
      const key = voiceKeyOf(v);
      return `<option value="${escapeHtml(key)}"${sel === key ? " selected" : ""}>${escapeHtml(v.name || key)}${v.lang ? ` (${escapeHtml(v.lang)})` : ""}</option>`;
    }).join("");

  const rowsHtml = profList
    .map((p) => {
      const isActive = p.id === activeId;
      const done = Object.keys(p.chapters || {}).filter((k) => (p.chapters[k]?.bestPct || 0) >= 80).length;
      const kCount = p.kotoba?.masteredIds?.length || 0;
      return `
        <div class="profile-row ${isActive ? "is-active" : ""}">
          <div>
            <strong>${escapeHtml(p.name)}</strong> ${isActive ? `<span class="edition-pill">Aktif</span>` : ""}
            <div class="stat-lbl">${done}/25 bab tuntas · ${kCount} kotoba hafal · Mode ${p.userMode === "perbaikan" ? "Perbaikan" : "Teman"}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${!isActive ? `<button type="button" class="pill-btn pill-btn-accent" data-switch-profile="${escapeHtml(p.id)}">Pakai</button>` : ""}
            ${canDelete && !isActive ? `<button type="button" class="pill-btn" data-delete-profile="${escapeHtml(p.id)}">Hapus</button>` : ""}
          </div>
        </div>
      `;
    })
    .join("");

  backdrop.hidden = false;
  backdrop.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <h2 id="profileModalTitle" style="font-size:17px;">👤 Profil N4, Audio, Emot &amp; Backup JSON (v1)</h2>
        <button type="button" class="icon-btn" id="btnCloseProfileModal" aria-label="Tutup modal Profil">✕</button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:14px;">
        ${state.profileModalError ? `<div class="trap-box" id="profileModalError" role="alert">❌ ${escapeHtml(state.profileModalError)}</div>` : ""}
        ${state.profileModalSuccess ? `<div class="trap-box" id="profileModalSuccess">✅ ${escapeHtml(state.profileModalSuccess)}</div>` : ""}

        <section class="profile-section">
          <h3>1. Ringkasan Skor Tersimpan (${escapeHtml(activeProf.name)})</h3>
          <div class="stat-mini-grid">
            <div class="stat-mini-box">
              <span class="stat-mini-val">${masteredBabs}/25</span>
              <span class="stat-mini-lbl">Bab Tuntas (≥80%)</span>
            </div>
            <div class="stat-mini-box">
              <span class="stat-mini-val">${kotobaBabsDone}/25</span>
              <span class="stat-mini-lbl">Kotoba (${(kStats.masteredIds || []).length}/${totalKotobaCount} · 🔥${kStats.bestStreak || 0})</span>
            </div>
            <div class="stat-mini-box">
              <span class="stat-mini-val">${escapeHtml(kanjiBest)}</span>
              <span class="stat-mini-lbl">Kuis Kanji N4 (${totalKanjiDeck} huruf)</span>
            </div>
            <div class="stat-mini-box">
              <span class="stat-mini-val">${escapeHtml(finalBest)}</span>
              <span class="stat-mini-lbl">Tes Akhir · ${wrongTotal} Soal Salah</span>
            </div>
          </div>
          <div class="stat-lbl">Semua data tersimpan terisolasi di key lokal <code>mnn_n4_*</code> (aman tidak tercampur N5).</div>
        </section>

        <section class="profile-section">
          <h3>2. Kelola, Ganti, &amp; Tambah Profil Lokal</h3>
          ${rowsHtml}
          <div class="toolbar-row">
            <input type="text" id="inputRenameProfile" class="search-input" maxlength="32" value="${escapeHtml(activeProf.name)}" placeholder="Ubah nama profil aktif...">
            <button type="button" class="pill-btn" id="btnRenameProfile">✏️ Ubah Nama</button>
          </div>
          <div class="toolbar-row">
            <input type="text" id="inputNewProfileName" class="search-input" maxlength="32" placeholder="Nama profil baru (mis. Ujian Juli)">
            <select id="selectNewProfileMode" class="search-input" style="flex:0 0 auto;min-width:140px;">
              <option value="teman">Mode Teman</option>
              <option value="perbaikan">Mode Perbaikan</option>
            </select>
            <button type="button" class="pill-btn pill-btn-accent" id="btnCreateProfile">+ Tambah Profil</button>
          </div>
        </section>

        <section class="profile-section">
          <h3>3. Pengaturan Audio Jepang (🔊), Intro CD, Emot Visual, &amp; Bacaan</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[0.75, 1.0, 1.15].map((r) => `<button type="button" class="pill-btn ${Number(state.kaiwaRate) === r ? "pill-btn-accent" : ""}" data-prof-rate="${r}">${r === 0.75 ? "🐢 0.75× Lambat" : r === 1.0 ? "🐇 1.0× Normal" : "⚡ 1.15× Cepat"}</button>`).join("")}
            <button type="button" class="pill-btn ${state.kaiwaSwapGender ? "pill-btn-warn" : ""}" id="btnProfSwapVoice">${state.kaiwaSwapGender ? "⇄ Suara Ditukar (Aktif)" : "⇄ Tukar Pria ↔ Wanita"}</button>
            <button type="button" class="pill-btn" id="btnProfTestMale1">👨🔊 Tes Pria #1</button>
            <button type="button" class="pill-btn" id="btnProfTestMale2">👨🔊 Tes Pria #2</button>
            <button type="button" class="pill-btn" id="btnProfTestFemale">👩🔊 Tes Wanita</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="pill-btn ${state.prefs.kaiwaWithIntro !== false ? "pill-btn-accent" : ""}" id="btnProfToggleIntro">🎙️ Intro CD: ${state.prefs.kaiwaWithIntro !== false ? "ON" : "OFF"}</button>
            <button type="button" class="pill-btn" id="btnProfCycleAid">📖 ${escapeHtml(READING_AID_LABELS[state.prefs.readingAid] || "Furigana")}</button>
            <span class="stat-lbl" style="margin-left:4px;">Emot Kotoba:</span>
            ${KOTOBA_EMOJI_SIZES.map((s) => `<button type="button" class="filter-chip ${getKotobaEmojiSize() === s ? "is-active" : ""}" data-prof-emoji="${s}">${s === "large" ? "😀 Gede" : s === "normal" ? "🙂 Normal" : "🚫 OFF"}</button>`).join("")}
          </div>
          <div class="voice-select-grid">
            <label class="voice-select-field">
              <span>Pilih Suara Pria (Opsional)</span>
              <select id="selProfVoiceMale" class="search-input">${buildVoiceOpts(state.kaiwaMaleURI)}</select>
            </label>
            <label class="voice-select-field">
              <span>Pilih Suara Wanita (Opsional)</span>
              <select id="selProfVoiceFemale" class="search-input">${buildVoiceOpts(state.kaiwaFemaleURI)}</select>
            </label>
          </div>
          <div class="stat-lbl">${escapeHtml(voiceRouterDesc)}</div>
        </section>

        <section class="profile-section">
          <h3>4. Backup &amp; Pulihkan (JSON v1 Tervalidasi)</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnExportProfileJson">⬇ Unduh Backup JSON</button>
            <label class="pill-btn" style="cursor:pointer;">
              ⬆ Impor Backup JSON
              <input type="file" id="inputImportProfileJson" accept=".json,application/json" style="display:none;">
            </label>
            <button type="button" class="pill-btn ${state.profileResetArmed ? "pill-btn-warn" : ""}" id="btnResetActiveProgress">
              ${state.profileResetArmed ? "⚠️ Klik Sekali Lagi: Konfirmasi Reset 0%" : "🗑 Reset Progres Profil Ini"}
            </button>
          </div>
        </section>
      </div>
      <div class="toolbar-row" style="padding-top:10px;border-top:1px solid var(--color-border);">
        <span class="stat-lbl">Schema v1 tervalidasi sebelum diterapkan.</span>
        <button type="button" class="pill-btn" id="btnCloseProfileModalFooter">Tutup</button>
      </div>
    </div>
  `;
}

function openProfileModal() {
  state.profileModalError = "";
  state.profileModalSuccess = "";
  state.profileResetArmed = false;
  state.profileModalOpen = true;
  renderProfileModal();
}

function closeProfileModal() {
  state.profileModalOpen = false;
  state.profileResetArmed = false;
  renderProfileModal();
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

function bindEvents() {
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
    const filterBtn = e.target.closest("[data-ch-filter]");
    if (filterBtn) {
      state.chapterFilter = filterBtn.getAttribute("data-ch-filter");
      renderSidebar();
      renderWorkspace();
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
    const refQuizStartBtn = e.target.closest("[data-ref-quiz-start]");
    if (refQuizStartBtn) {
      const scope = refQuizStartBtn.getAttribute("data-ref-quiz-start") || "all";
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
        state.refQuizSession = { scope, label, questions, idx: 0, picked: null, correct: 0 };
        renderWorkspace();
      }
      return;
    }
    const refQuizOptBtn = e.target.closest("[data-ref-quiz-opt]");
    if (refQuizOptBtn && state.refQuizSession && state.refQuizSession.picked === null) {
      const pick = Number(refQuizOptBtn.getAttribute("data-ref-quiz-opt"));
      const cur = state.refQuizSession.questions[state.refQuizSession.idx];
      state.refQuizSession.picked = pick;
      if (cur && pick === cur.correctIdx) state.refQuizSession.correct += 1;
      renderWorkspace();
      return;
    }
    if (e.target.closest("[data-ref-quiz-next]") && state.refQuizSession) {
      const rq = state.refQuizSession;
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
      renderWorkspace();
      return;
    }
    if (e.target.closest("[data-ref-quiz-retry]") && state.refQuizSession) {
      const { scope, label } = state.refQuizSession;
      const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
      const count = scope === "all" || scope === "buku" ? 20 : 10;
      const questions = buildN4RefQuizDeck(allRefs, { scope, count, direction: "mix" });
      state.refQuizSession = { scope, label, questions, idx: 0, picked: null, correct: 0 };
      renderWorkspace();
      return;
    }
    if (e.target.closest("[data-ref-quiz-close]")) {
      state.refQuizSession = null;
      renderWorkspace();
      return;
    }
    const fondasiCatBtn = e.target.closest("[data-fondasi-cat]");
    if (fondasiCatBtn) {
      state.fondasiCategory = fondasiCatBtn.getAttribute("data-fondasi-cat") || "all";
      renderWorkspace();
      return;
    }
    const refCatBtn = e.target.closest("[data-ref-cat]");
    if (refCatBtn) {
      state.refCategory = refCatBtn.getAttribute("data-ref-cat") || "all";
      state.refQuizSession = null;
      renderWorkspace();
      return;
    }
    const kmuteBtn = e.target.closest("[data-kmute]");
    if (kmuteBtn) {
      state.kaiwaMuteGender = kmuteBtn.getAttribute("data-kmute") || "off";
      renderWorkspace();
      return;
    }
    const kstyleBtn = e.target.closest("[data-kstyle]");
    if (kstyleBtn) {
      stopSpeech();
      const val = kstyleBtn.getAttribute("data-kstyle");
      state.kaiwaStyle = val === "casual" || val === "situasi" ? val : "formal";
      state.kaiwaQuizSession = null;
      renderWorkspace();
      return;
    }
    const weakBtn = e.target.closest("[data-weak-bab]");
    if (weakBtn) {
      const wb = Number(weakBtn.getAttribute("data-weak-bab")) || BAB_RANGE.MIN;
      const wt = weakBtn.getAttribute("data-weak-tab") || "materi";
      const wk = weakBtn.getAttribute("data-weak-kind") || "";
      openView("chapter", wb, wk === "choukai" ? "choukai" : wt);
      return;
    }
    const chSpeakLine = e.target.closest("[data-choukai-speak-line]");
    if (chSpeakLine && state.choukaiSession) {
      const li = Number(chSpeakLine.getAttribute("data-choukai-speak-line"));
      const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
      const line = q?.audioLines?.[li];
      if (line) speakJapanese(line, { gender: line.gender || "neutral", slot: Number(line.slot) || 0 });
      return;
    }
    const chReplayBtn = e.target.closest("[data-choukai-replay-q]");
    if (chReplayBtn && state.choukaiSession) {
      const qi = Number(chReplayBtn.getAttribute("data-choukai-replay-q"));
      const rq = state.choukaiSession.questions?.[qi];
      if (rq) playChoukaiQuestion(rq);
      return;
    }
    const chOptBtn = e.target.closest("[data-ch-opt]");
    if (chOptBtn && state.choukaiSession && !state.choukaiSession.finished) {
      const ses = state.choukaiSession;
      if (ses.answers[ses.idx] === undefined) {
        ses.answers[ses.idx] = Number(chOptBtn.getAttribute("data-ch-opt"));
        stopSpeech();
        renderWorkspace();
      }
      return;
    }
    const ksitFilterBtn = e.target.closest("[data-ksit-filter]");
    if (ksitFilterBtn) {
      stopSpeech();
      const flt = ksitFilterBtn.getAttribute("data-ksit-filter");
      state.kaiwaSituasiFilter = flt === "formal" || flt === "casual" ? flt : "all";
      const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      const curItem = list[state.kaiwaSituasiIdx || 0];
      if (state.kaiwaSituasiFilter !== "all" && curItem && (curItem.register || "formal") !== state.kaiwaSituasiFilter) {
        const firstIdx = list.findIndex((s) => (s.register || "formal") === state.kaiwaSituasiFilter);
        if (firstIdx >= 0) state.kaiwaSituasiIdx = firstIdx;
      }
      state.kaiwaQuizSession = null;
      renderWorkspace();
      return;
    }
    const ksitBtn = e.target.closest("[data-ksituasi]");
    if (ksitBtn) {
      stopSpeech();
      state.kaiwaSituasiIdx = Math.max(0, Number(ksitBtn.getAttribute("data-ksituasi")) || 0);
      state.kaiwaQuizSession = null;
      renderWorkspace();
      return;
    }
    const kcasExBtn = e.target.closest("[data-kcasual-extra]");
    if (kcasExBtn) {
      stopSpeech();
      const raw = kcasExBtn.getAttribute("data-kcasual-extra");
      state.kaiwaCasualExtraIdx = raw === "" ? null : Math.max(0, Number(raw) || 0);
      state.kaiwaQuizSession = null;
      renderWorkspace();
      return;
    }
    const ckSesBtn = e.target.closest("[data-ckses]");
    if (ckSesBtn) {
      stopSpeech();
      state.choukaiSessionNo = Number(ckSesBtn.getAttribute("data-ckses")) || 1;
      state.choukaiSession = null;
      renderWorkspace();
      return;
    }
    const dkSesBtn = e.target.closest("[data-dkses]");
    if (dkSesBtn) {
      stopSpeech();
      state.dokkaiSessionNo = Number(dkSesBtn.getAttribute("data-dkses")) || 1;
      state.dokkaiSession = null;
      renderWorkspace();
      return;
    }
    const kqOptBtn = e.target.closest("[data-kaiwa-quiz-opt]");
    if (kqOptBtn && state.kaiwaQuizSession && !state.kaiwaQuizSession.finished) {
      const kqs = state.kaiwaQuizSession;
      if (kqs.answers[kqs.idx] === undefined) {
        kqs.answers[kqs.idx] = Number(kqOptBtn.getAttribute("data-kaiwa-quiz-opt"));
        renderWorkspace();
      }
      return;
    }
    const mensCatBtn = e.target.closest("[data-mensetsu-cat]");
    if (mensCatBtn) {
      state.mensetsuCategory = mensCatBtn.getAttribute("data-mensetsu-cat") || "all";
      renderWorkspace();
      return;
    }
    const mensDoneBtn = e.target.closest("[data-mensetsu-done]");
    if (mensDoneBtn) {
      const mid = mensDoneBtn.getAttribute("data-mensetsu-done");
      const prof = getActiveProfile();
      prof.mensetsu = prof.mensetsu || { practicedIds: [] };
      const set = new Set(prof.mensetsu.practicedIds || []);
      if (set.has(mid)) set.delete(mid);
      else set.add(mid);
      prof.mensetsu.practicedIds = [...set];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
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
    if (kcardFlip) {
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
    const labViewBtn = e.target.closest("[data-lab-view-mode]");
    if (labViewBtn) {
      state.labViewMode = labViewBtn.getAttribute("data-lab-view-mode") === "drill" ? "drill" : "explore";
      renderWorkspace();
      return;
    }
    const labDrillTog = e.target.closest("[data-lab-drill-toggle]");
    if (labDrillTog) {
      const lid = labDrillTog.getAttribute("data-lab-drill-toggle");
      const set = new Set(state.labDrillLabs || []);
      if (set.has(lid)) set.delete(lid);
      else set.add(lid);
      state.labDrillLabs = [...set];
      state.labDrillSession = null;
      renderWorkspace();
      return;
    }
    const labLoopBtn = e.target.closest("[data-lab-drill-loop]");
    if (labLoopBtn) {
      state.labDrillLoop = sanitizeLoopTarget(labLoopBtn.getAttribute("data-lab-drill-loop"));
      renderWorkspace();
      return;
    }
    const labClueBtn = e.target.closest("[data-lab-drill-clue]");
    if (labClueBtn) {
      state.labDrillHideClue = labClueBtn.getAttribute("data-lab-drill-clue") === "1";
      renderWorkspace();
      return;
    }
    const labDrillOpt = e.target.closest("[data-lab-drill-opt]");
    if (labDrillOpt && state.labDrillSession && !state.labDrillSession.finished) {
      const ses = state.labDrillSession;
      if (ses.picked === undefined) {
        ses.picked = Number(labDrillOpt.getAttribute("data-lab-drill-opt"));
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
    const fePresetBtn = e.target.closest("[data-bab-preset]");
    if (fePresetBtn) {
      const p = fePresetBtn.getAttribute("data-bab-preset");
      const setup = state.prefs.finalSetup;
      if (p === "all") setup.selectedBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
      else if (p === "26-37") setup.selectedBabs = Array.from({ length: 12 }, (_, i) => 26 + i);
      else if (p === "38-50") setup.selectedBabs = Array.from({ length: 13 }, (_, i) => 38 + i);
      else if (p === "reset") setup.selectedBabs = [];
      if (setup.syncMode === "quota") {
        const calc = Math.min(FINAL_HARD_CAP, setup.selectedBabs.length * (Number(setup.quotaPerBab) || 2));
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
      }
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feTimerCard = e.target.closest("[data-final-timer]");
    if (feTimerCard) {
      state.prefs.finalSetup.timerMode = feTimerCard.getAttribute("data-final-timer");
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feSecPreset = e.target.closest("[data-preset-sec]");
    if (feSecPreset) {
      const sec = Number(feSecPreset.getAttribute("data-preset-sec")) || 30;
      state.prefs.finalSetup.perQSeconds = sec;
      state.prefs.finalSetup.perQSecondsInput = String(sec);
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feMinPreset = e.target.closest("[data-preset-min]");
    if (feMinPreset) {
      const min = Number(feMinPreset.getAttribute("data-preset-min")) || 60;
      state.prefs.finalSetup.totalMinutes = min;
      state.prefs.finalSetup.totalMinutesInput = String(min);
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feCorrCard = e.target.closest("[data-final-corr]");
    if (feCorrCard) {
      state.prefs.finalSetup.correctionMode = feCorrCard.getAttribute("data-final-corr");
      persistPrefs(window.localStorage, state.prefs);
      renderWorkspace();
      return;
    }
    const feRevBtn = e.target.closest("[data-fe-rev-filter]");
    if (feRevBtn) {
      state.finalReviewFilter = feRevBtn.getAttribute("data-fe-rev-filter") || "all";
      renderWorkspace();
      return;
    }
    const cardBabEl = e.target.closest("[data-card-bab]");
    if (cardBabEl && !e.target.closest("button")) {
      openView("chapter", Number(cardBabEl.getAttribute("data-card-bab")));
      return;
    }
    const labSel = e.target.closest("[data-lab-select]");
    if (labSel) {
      state.activeLabId = labSel.getAttribute("data-lab-select");
      renderWorkspace();
      return;
    }
    const labPick = e.target.closest("[data-lab-pick]");
    if (labPick) {
      const lid = labPick.getAttribute("data-lab-pick");
      state.labItemIdx[lid] = Number(labPick.getAttribute("data-lab-idx"));
      renderWorkspace();
      return;
    }
    const ctabBtn = e.target.closest("[data-ctab]");
    if (ctabBtn) {
      stopSpeech();
      state.chapterTab = ctabBtn.getAttribute("data-ctab");
      renderWorkspace();
      return;
    }
    const optBtn = e.target.closest("[data-pick-opt]");
    if (optBtn && state.quiz && !state.quiz.finished) {
      const idx = Number(optBtn.getAttribute("data-pick-opt"));
      state.quiz.answers[state.quiz.idx] = idx;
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
    const dkModeBtn = e.target.closest("[data-dk-mode]");
    if (dkModeBtn) {
      state.dokkaiShowId = dkModeBtn.getAttribute("data-dk-mode") === "belajar";
      renderWorkspace();
      return;
    }
    const dkPeekBtn = e.target.closest("[data-dk-peek-line]");
    if (dkPeekBtn) {
      const ses = getDokkaiSession(state.activeBab, state.dokkaiSessionNo || 1);
      const li = Number(dkPeekBtn.getAttribute("data-dk-peek-line"));
      ses.peekedLines[li] = !ses.peekedLines[li];
      renderWorkspace();
      return;
    }
    const dkPeekQBtn = e.target.closest("[data-dk-peek-q]");
    if (dkPeekQBtn) {
      const ses = getDokkaiSession(state.activeBab, state.dokkaiSessionNo || 1);
      const qi = Number(dkPeekQBtn.getAttribute("data-dk-peek-q"));
      ses.peekedPrompts[qi] = !ses.peekedPrompts[qi];
      renderWorkspace();
      return;
    }
    const dkOpt = e.target.closest("[data-dk-opt]");
    if (dkOpt) {
      const ses = getDokkaiSession(state.activeBab, state.dokkaiSessionNo || 1);
      if (!ses.checked) {
        ses.picked[Number(dkOpt.getAttribute("data-dk-q"))] = Number(dkOpt.getAttribute("data-dk-opt"));
        renderWorkspace();
      }
      return;
    }
    const dkCtl = e.target.closest("#btnDokkaiCheck, #btnDokkaiReset, #btnDokkaiToggleId, #btnDokkaiToggleRomaji, #btnDokkaiPlayAll, #btnDokkaiNextSes");
    if (dkCtl) {
      const dk = getDokkai(state.activeBab);
      const sessions = dk ? getSkillSessions(dk) : [];
      const activeSes = sessions.find((s) => s.session === (state.dokkaiSessionNo || 1)) || sessions[0];
      const ses = getDokkaiSession(state.activeBab, activeSes?.session || 1);
      const qs = activeSes?.questions || [];
      if (dkCtl.id === "btnDokkaiToggleId") {
        state.dokkaiShowId = !state.dokkaiShowId;
      } else if (dkCtl.id === "btnDokkaiToggleRomaji") {
        state.dokkaiShowRomaji = !state.dokkaiShowRomaji;
      } else if (dkCtl.id === "btnDokkaiPlayAll") {
        const passageTxt = (activeSes?.passage || []).map((p) => stripFuriganaForTts(p.jp || "")).join(" ");
        if (passageTxt) {
          stopSpeech();
          state.speakingId = "dokkai-all";
          renderWorkspace();
          speakJapanese(passageTxt, {
            gender: "neutral",
            onEnd: () => { if (state.speakingId === "dokkai-all") { state.speakingId = null; renderWorkspace(); } },
            onError: () => { if (state.speakingId === "dokkai-all") { state.speakingId = null; renderWorkspace(); } }
          });
        }
        return;
      } else if (dkCtl.id === "btnDokkaiNextSes") {
        const nextSes = sessions.find((s) => s.session > (activeSes?.session || 1));
        if (nextSes) {
          state.dokkaiSessionNo = nextSes.session;
          state.dokkaiSession = null;
        }
      } else if (dkCtl.id === "btnDokkaiReset") {
        state.dokkaiSession = { bab: state.activeBab, sessionNo: activeSes?.session || 1, picked: {}, checked: false, peekedLines: {}, peekedPrompts: {} };
      } else if (activeSes && !ses.checked && Object.keys(ses.picked).length >= qs.length) {
        ses.checked = true;
        const ok = qs.filter((q, i) => ses.picked[i] === q.answer).length;
        const prof = getActiveProfile();
        prof.dokkai = prof.dokkai || {};
        prof.dokkai[String(state.activeBab)] = recordSkillSessionScore(
          prof.dokkai[String(state.activeBab)],
          activeSes.session,
          ok,
          qs.length,
          sessions
        );
        recordProfileHistory(prof, {
          kind: "dokkai",
          scope: `${state.activeBab}_s${activeSes.session}`,
          label: `Dokkai Bab ${state.activeBab} Sesi ${activeSes.session}`,
          correct: ok,
          total: qs.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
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
    const feOpt = e.target.closest("[data-fe-opt]");
    if (feOpt && state.finalExam && !state.finalExam.finished) {
      const fe = state.finalExam;
      if (fe.correctionMode === "drill" && fe.answers[fe.idx] !== undefined) return;
      fe.answers[fe.idx] = Number(feOpt.getAttribute("data-fe-opt"));
      renderWorkspace();
      return;
    }
    const feJump = e.target.closest("[data-fe-jump]");
    if (feJump && state.finalExam && !state.finalExam.finished) {
      const targetIdx = Number(feJump.getAttribute("data-fe-jump"));
      if (targetIdx >= 0 && targetIdx < state.finalExam.questions.length) {
        state.finalExam.idx = targetIdx;
        if (state.finalExam.timerMode === "per_q") state.finalExam.remainingSec = state.finalExam.perQSeconds;
        renderWorkspace();
      }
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
    } else if (tId === "desktopFlashCard" || e.target.closest("#desktopFlashCard")) {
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
    } else if (tId === "btnStartKanjiQuiz" || tId === "btnKanjiQuizRetryWrong") {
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
    } else if (tId === "btnStartKaiwaQuiz") {
      const isSituasi = state.kaiwaStyle === "situasi";
      const isCasual = state.kaiwaStyle === "casual";
      const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      const casualExtraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
      const casualExtraObj = isCasual && Number.isInteger(state.kaiwaCasualExtraIdx)
        ? casualExtraList[state.kaiwaCasualExtraIdx] || null
        : null;
      const sit = situasiList[state.kaiwaSituasiIdx || 0];
      const pool = isSituasi
        ? (sit?.quiz || [])
        : isCasual
        ? (casualExtraObj ? (casualExtraObj.quiz || []) : (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(state.activeBab)] || []))
        : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(state.activeBab)] || []);
      if (pool.length > 0) {
        state.kaiwaQuizSession = {
          style: state.kaiwaStyle,
          bab: state.activeBab,
          situasiIdx: state.kaiwaSituasiIdx || 0,
          situasiId: sit?.id || "",
          casualExtraId: casualExtraObj?.id || "",
          casualExtraNo: casualExtraObj?.no || 0,
          questions: pool,
          idx: 0,
          answers: {},
          finished: false
        };
        renderWorkspace();
      }
    } else if (tId === "btnNextKaiwaQuiz" && state.kaiwaQuizSession) {
      const kqs = state.kaiwaQuizSession;
      if (kqs.idx + 1 < kqs.questions.length) {
        kqs.idx += 1;
      } else {
        kqs.finished = true;
        const ok = kqs.questions.filter((q, i) => kqs.answers[i] === q.answer).length;
        const isSituasi = kqs.style === "situasi";
        const isCasual = kqs.style === "casual";
        const scope = isSituasi
          ? `situasi_${kqs.situasiId || kqs.situasiIdx}`
          : isCasual
          ? kqs.casualExtraId
            ? `casual_extra_${kqs.casualExtraId}`
            : `bab_${kqs.bab}_casual`
          : String(kqs.bab);
        const prof = getActiveProfile();
        prof.kaiwaQuiz = prof.kaiwaQuiz || {};
        prof.kaiwaQuiz[scope] = upsertBestScore(prof.kaiwaQuiz[scope], ok, kqs.questions.length);
        recordProfileHistory(prof, {
          kind: "kaiwa",
          scope,
          label: isSituasi
            ? `Kuis Kaiwa Situasi #${(kqs.situasiIdx || 0) + 1}`
            : kqs.casualExtraId
            ? `Kuis Kaiwa Kasual Ekstra #${kqs.casualExtraNo || 1}`
            : `Kuis Kaiwa Bab ${kqs.bab} (${kqs.style})`,
          correct: ok,
          total: kqs.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnCloseKaiwaQuiz") {
      state.kaiwaQuizSession = null;
      renderWorkspace();
    } else if (tId === "btnNextKaiwaSituasi") {
      const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
      if ((state.kaiwaSituasiIdx || 0) + 1 < list.length) {
        stopSpeech();
        state.kaiwaSituasiIdx = (state.kaiwaSituasiIdx || 0) + 1;
        state.kaiwaQuizSession = null;
        renderWorkspace();
      }
    } else if (tId === "btnLabDrillAll") {
      state.labDrillLabs = N4_CONJUGATION_LABS.map((l) => l.id);
      renderWorkspace();
    } else if (tId === "btnLabDrillClear") {
      state.labDrillLabs = [];
      renderWorkspace();
    } else if (tId === "btnApplyLabCustomLoop") {
      const raw = $("inputLabCustomLoop")?.value ?? state.labDrillCustomLoop;
      state.labDrillCustomLoop = sanitizeLoopTarget(raw) || 1;
      state.labDrillLoop = state.labDrillCustomLoop;
      renderWorkspace();
    } else if (tId === "btnStartLabDrill") {
      const baseItems = buildConjugationDrillPool(state.labDrillLabs);
      const deck = buildLoopedDeck(baseItems, state.labDrillLoop);
      if (deck.length > 0) {
        state.labDrillSession = {
          baseItems,
          deck,
          idx: 0,
          round: 1,
          loopTarget: state.labDrillLoop,
          hideClue: state.labDrillHideClue,
          currentQ: buildConjugationDrillQuestion(deck[0], baseItems, { hideClue: state.labDrillHideClue }),
          picked: undefined,
          correctCount: 0,
          finished: false
        };
        renderWorkspace();
      }
    } else if (tId === "btnNextLabDrill" && state.labDrillSession) {
      const ses = state.labDrillSession;
      if (ses.idx + 1 < ses.deck.length) {
        ses.idx += 1;
        ses.picked = undefined;
        ses.currentQ = buildConjugationDrillQuestion(ses.deck[ses.idx], ses.baseItems, { hideClue: ses.hideClue });
      } else if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
        ses.round = (ses.round || 1) + 1;
        ses.deck = buildLoopedDeck(ses.baseItems, 1);
        ses.idx = 0;
        ses.picked = undefined;
        ses.currentQ = buildConjugationDrillQuestion(ses.deck[0], ses.baseItems, { hideClue: ses.hideClue });
      } else {
        ses.finished = true;
        const prof = getActiveProfile();
        recordProfileHistory(prof, {
          kind: "conjugation_drill",
          scope: `${state.labDrillLabs.length}_labs`,
          label: `Drill Konjugasi N4 (${state.labDrillLabs.length} lab)`,
          correct: ses.correctCount || 0,
          total: ses.deck.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnResetLabDrill") {
      state.labDrillSession = null;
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
    } else if (tId === "btnOverviewProfile") {
      openProfileModal();
    } else if (tId === "btnToggleSwapVoice") {
      state.kaiwaSwapGender = !state.kaiwaSwapGender;
      state.prefs.voiceSwapGender = state.kaiwaSwapGender;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderWorkspace();
    } else if (tId === "btnKaiwaToggleIntro") {
      state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderWorkspace();
    } else if (tId === "btnToggleKaiwaLR") {
      state.kaiwaListenRepeat = !state.kaiwaListenRepeat;
      renderWorkspace();
    } else if (tId === "btnToggleKaiwaHideId") {
      state.kaiwaHideId = !state.kaiwaHideId;
      renderWorkspace();
    } else if (e.target.closest("[data-kspeak-idx]")) {
      const idx = Number(e.target.closest("[data-kspeak-idx]").getAttribute("data-kspeak-idx"));
      const kaiwa = getKaiwaByBab(state.activeBab);
      const line = kaiwa?.lines?.[idx];
      if (line) speakJapanese(line, { gender: line.gender || "neutral", slot: 0 });
    } else if (tId === "btnPlayAllKaiwa") playFullKaiwa(getKaiwaByBab(state.activeBab));
    else if (tId === "btnChoukaiTestAudio") {
      const support = assessAudioSupport(window);
      if (!support.canPlay) {
        state.choukaiAudioWarned = true;
        state.choukaiTestStatusText = `${support.title} — ${support.message}`;
        renderWorkspace();
        return;
      }
      state.choukaiAudioTested = true;
      state.choukaiTestStatusText = "Memutar contoh audio…";
      renderWorkspace();
      speakJapanese("こんにちは。テストです。", {
        gender: "female",
        slot: 0,
        tempo: "normal",
        onStart: () => {
          state.choukaiTestStatusText = "🔊 Sedang memutar suara Jepang…";
          const el = $("choukaiTestStatus");
          if (el) el.textContent = state.choukaiTestStatusText;
        },
        onEnd: () => {
          state.choukaiTestStatusText = "Selesai. Apakah kamu mendengar suara Jepang dengan jelas?";
          const el = $("choukaiTestStatus");
          if (el) el.textContent = state.choukaiTestStatusText;
        },
        onError: () => {
          state.choukaiAudioWarned = true;
          state.choukaiTestStatusText = "⚠️ Audio tidak berbunyi atau gagal diputar.";
          renderWorkspace();
        }
      });
    } else if (tId === "btnChoukaiAudioOk") {
      stopSpeech();
      state.choukaiAudioVerified = true;
      state.choukaiAudioWarned = false;
      state.choukaiForceTranscript = false;
      if (state.choukaiSession) state.choukaiSession.peekTranscript = false;
      renderWorkspace();
    } else if (tId === "btnChoukaiAudioFail") {
      stopSpeech();
      state.choukaiAudioWarned = true;
      renderWorkspace();
    } else if (tId === "btnChoukaiGoDokkai") {
      stopSpeech();
      state.chapterTab = getDokkai(state.activeBab) ? "dokkai" : "materi";
      renderWorkspace();
    } else if (tId === "btnChoukaiGoKaiwa") {
      stopSpeech();
      state.chapterTab = "kaiwa";
      renderWorkspace();
    } else if (tId === "btnChoukaiForceTranscript") {
      stopSpeech();
      state.choukaiAudioVerified = true;
      state.choukaiForceTranscript = true;
      if (state.choukaiSession) state.choukaiSession.peekTranscript = true;
      renderWorkspace();
    } else if (tId === "btnChoukaiRetryAudio") {
      stopSpeech();
      state.choukaiAudioWarned = false;
      state.choukaiAudioTested = false;
      state.choukaiTestStatusText = "";
      renderWorkspace();
    } else if (tId === "btnChoukaiOpenGate") {
      stopSpeech();
      state.choukaiAudioVerified = false;
      state.choukaiAudioTested = false;
      state.choukaiAudioWarned = false;
      state.choukaiForceTranscript = false;
      state.choukaiTestStatusText = "";
      if (state.choukaiSession) state.choukaiSession.peekTranscript = false;
      renderWorkspace();
    } else if (tId === "btnPlayChoukaiPrompt" && state.choukaiSession && !state.choukaiSession.finished) {
      const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
      if (q?.prompt) speakJapanese(q.prompt, { gender: "female", slot: 0, tempo: "normal" });
    } else if (tId === "btnPlayChoukaiQ" && state.choukaiSession && !state.choukaiSession.finished) {
      const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
      if (q) playChoukaiQuestion(q);
    } else if (tId === "btnToggleChoukaiTranscript" && state.choukaiSession) {
      state.choukaiSession.peekTranscript = !state.choukaiSession.peekTranscript;
      renderWorkspace();
    } else if (tId === "btnNextChoukai" && state.choukaiSession) {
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
          label: `Choukai Bab ${ses.bab} Sesi ${sesNo}`,
          correct: ok,
          total: ses.questions.length
        });
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      }
      renderWorkspace();
    } else if (tId === "btnChoukaiNextSes") {
      stopSpeech();
      const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(state.activeBab)];
      const sessions = chData ? getSkillSessions(chData) : [];
      const curNo = state.choukaiSession?.sessionNo || state.choukaiSessionNo || 1;
      const nextSes = sessions.find((s) => s.session > curNo);
      if (nextSes) {
        state.choukaiSessionNo = nextSes.session;
        state.choukaiSession = null;
        renderWorkspace();
      }
    } else if (tId === "btnRestartChoukai") {
      stopSpeech();
      state.choukaiSession = null;
      renderWorkspace();
    } else if (tId === "btnStopAudio") {
      stopSpeech();
      renderWorkspace();
    } else if (tId === "btnStartQuizFull") startQuiz(state.activeBab, "full");
    else if (tId === "btnDrillUnseen") startQuiz(state.activeBab, "unseen");
    else if (tId === "btnStartQuizWrong") startQuiz(state.activeBab, "wrong");
    else if (tId === "btnResetSeenBank") {
      const prof = getActiveProfile();
      const babKey = String(state.activeBab);
      if (prof.seenBankIds) delete prof.seenBankIds[babKey];
      if (prof.seenBankCounts) delete prof.seenBankCounts[babKey];
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderWorkspace();
    } else if (tId === "btnResetQuiz") {
      state.quiz = null;
      renderWorkspace();
    } else if (tId === "btnQuizPrev" && state.quiz && state.quiz.idx > 0) {
      state.quiz.idx -= 1;
      renderWorkspace();
    } else if (tId === "btnQuizNext" && state.quiz && state.quiz.idx + 1 < state.quiz.questions.length) {
      state.quiz.idx += 1;
      renderWorkspace();
    } else if (tId === "btnQuizFinish") finishQuizAndSave();
    else if (tId === "btnLaunchFinalExam") startFinalExam();
    else if (tId === "btnFinalFlag" && state.finalExam && !state.finalExam.finished && state.finalExam.correctionMode === "end") {
      if (state.finalExam.flagged.has(state.finalExam.idx)) state.finalExam.flagged.delete(state.finalExam.idx);
      else state.finalExam.flagged.add(state.finalExam.idx);
      renderWorkspace();
    } else if (tId === "btnFePrev" && state.finalExam && state.finalExam.idx > 0) {
      state.finalExam.idx -= 1;
      if (state.finalExam.timerMode === "per_q") state.finalExam.remainingSec = state.finalExam.perQSeconds;
      renderWorkspace();
    } else if (tId === "btnFeNext" && state.finalExam) {
      nextFinalQ();
    } else if ((tId === "btnSubmitAllFinal" || tId === "btnFinalLastFinish") && state.finalExam && !state.finalExam.finished) {
      state.finalConfirmOpen = true;
      renderWorkspace();
    } else if (tId === "btnFinalConfirmOk" && state.finalExam && !state.finalExam.finished) {
      finishFinalExam("Diselesaikan peserta");
    } else if (tId === "btnFinalConfirmCancel" || e.target.id === "finalConfirmModal") {
      state.finalConfirmOpen = false;
      renderWorkspace();
    } else if (tId === "btnFinalConfirmJumpEmpty" && state.finalExam && !state.finalExam.finished) {
      const idx = state.finalExam.questions.findIndex((_, i) => state.finalExam.answers[i] === undefined);
      state.finalConfirmOpen = false;
      if (idx >= 0) state.finalExam.idx = idx;
      renderWorkspace();
    } else if (tId === "btnFinalConfirmJumpFlag" && state.finalExam && !state.finalExam.finished) {
      const idx = state.finalExam.questions.findIndex((_, i) => state.finalExam.flagged.has(i));
      state.finalConfirmOpen = false;
      if (idx >= 0) state.finalExam.idx = idx;
      renderWorkspace();
    } else if (tId === "btnFeQuit") {
      guardLeaveFinalExam(() => renderWorkspace());
    } else if (tId === "btnFeBackToSetup") {
      clearFinalExamSession();
      renderWorkspace();
    } else if (tId === "btnFeRetryWrong" && state.finalExam) {
      const wrongs = state.finalExam.questions.filter((q, i) => state.finalExam.answers[i] !== q.answer);
      if (wrongs.length) {
        const prev = state.finalExam;
        const initMin = Number(prev.totalMinutes) || 60;
        const normMode = prev.timerMode === "total_60" ? "total_min" : prev.timerMode;
        const initSec = normMode === "total_min" ? initMin * 60 : normMode === "per_q" ? prev.perQSeconds : 0;
        clearFinalExamSession();
        state.finalReviewFilter = "all";
        state.finalExam = {
          selectedBabs: prev.selectedBabs,
          questions: sampleChapterQuizQuestions(wrongs, [], wrongs.length, { shuffle: true }),
          idx: 0,
          answers: {},
          flagged: new Set(),
          timerMode: normMode,
          perQSeconds: prev.perQSeconds,
          totalMinutes: initMin,
          totalBudgetSec: normMode === "total_min" ? initMin * 60 : 0,
          elapsedSec: 0,
          remainingSec: initSec,
          timerId: null,
          correctionMode: prev.correctionMode,
          finished: false,
          finishReason: ""
        };
        startFinalExamTimerInterval();
        renderWorkspace();
      }
    } else if (tId === "btnFeRerunSame") {
      clearFinalExamSession();
      startFinalExam();
    }
  });

  $("cheatModalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "cheatModalBackdrop" || e.target.id === "btnCloseCheatModal" || e.target.id === "btnCloseCheatModalFooter") {
      closeCheatModal();
      return;
    }
    if (e.target.id === "btnCheatSelectMaster") {
      state.cheatModalBab = "master";
      renderCheatModal();
      return;
    }
    const cheatTblBtn = e.target.closest("[data-cheat-tbl]");
    if (cheatTblBtn) {
      state.cheatMasterTableIdx = cheatTblBtn.getAttribute("data-cheat-tbl") || "all";
      renderCheatModal();
      return;
    }
    if (e.target.id === "btnCheatGoFondasi") {
      closeCheatModal();
      openView("fondasi");
      return;
    }
    if (e.target.id === "btnCheatGoMasterLab") {
      closeCheatModal();
      openView("lab");
      return;
    }
    if (e.target.id === "btnCheatGoMateri") {
      const b = state.cheatModalBab;
      closeCheatModal();
      openView("chapter", b, "materi");
      return;
    }
    if (e.target.id === "btnCheatGoLab") {
      const b = state.cheatModalBab;
      closeCheatModal();
      openView("chapter", b, "lab");
    }
  });

  $("cheatModalBackdrop")?.addEventListener("change", (e) => {
    if (e.target.id === "selectCheatBab") {
      state.cheatModalBab = e.target.value === "master" ? "master" : (Number(e.target.value) || BAB_RANGE.MIN);
      renderCheatModal();
    }
  });

  $("cheatModalBackdrop")?.addEventListener("input", (e) => {
    if (e.target.id === "inputCheatMasterSearch") {
      state.cheatMasterQuery = e.target.value;
      renderCheatModal();
      const inp = $("inputCheatMasterSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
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

  $("exitExamModalBackdrop")?.addEventListener("click", (e) => {
    const tId = e.target.closest("button")?.id || e.target.id;
    if (tId === "exitExamModalBackdrop" || tId === "btnExitExamCancel" || tId === "btnCloseExitExamModal") {
      closeExitExamModal();
      return;
    }
    if (tId === "btnExitExamConfirm") {
      const action = state.pendingExitExamAction;
      closeExitExamModal();
      if (typeof action === "function") action();
    }
  });

  window.addEventListener("beforeunload", (e) => {
    if (isFinalExamInProgress()) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  $("profileModalBackdrop")?.addEventListener("click", (e) => {
    const tId = e.target.closest("button")?.id || e.target.id;
    if (tId === "profileModalBackdrop" || tId === "btnCloseProfileModal" || tId === "btnCloseProfileModalFooter") {
      closeProfileModal();
      return;
    }
    const switchBtn = e.target.closest("[data-switch-profile]");
    if (switchBtn) {
      const nextId = switchBtn.getAttribute("data-switch-profile");
      if (state.store.profiles[nextId]) {
        clearFinalExamSession();
        state.quiz = null;
        state.flashSession = null;
        state.kquizSession = null;
        state.kanjiQuizSession = null;
        state.store.activeId = nextId;
        state.profileResetArmed = false;
        state.profileModalError = "";
        state.profileModalSuccess = `Beralih ke profil "${state.store.profiles[nextId].name}".`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
      }
      return;
    }
    const delBtn = e.target.closest("[data-delete-profile]");
    if (delBtn && Object.keys(state.store.profiles).length > 1) {
      const delId = delBtn.getAttribute("data-delete-profile");
      if (state.store.profiles[delId]) {
        const deletedName = state.store.profiles[delId].name;
        delete state.store.profiles[delId];
        if (state.store.activeId === delId) {
          state.store.activeId = Object.keys(state.store.profiles)[0];
        }
        state.profileModalError = "";
        state.profileModalSuccess = `Profil "${deletedName}" dihapus.`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
      }
      return;
    }
    const profRateBtn = e.target.closest("[data-prof-rate]");
    if (profRateBtn) {
      const r = Number(profRateBtn.getAttribute("data-prof-rate")) || 1.0;
      state.kaiwaRate = r;
      state.prefs.speechRate = r;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
      return;
    }
    const profEmojiBtn = e.target.closest("[data-prof-emoji]");
    if (profEmojiBtn) {
      setKotobaEmojiSize(profEmojiBtn.getAttribute("data-prof-emoji"));
      renderProfileModal();
      return;
    }
    if (tId === "btnProfSwapVoice") {
      state.kaiwaSwapGender = !state.kaiwaSwapGender;
      state.prefs.voiceSwapGender = state.kaiwaSwapGender;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
      return;
    }
    if (tId === "btnProfTestMale1") {
      speakJapanese("これは 男性[だんせい]1番[ばん]の 声[こえ]です。", { gender: "male", slot: 0 });
      return;
    }
    if (tId === "btnProfTestMale2") {
      speakJapanese("こちらは 男性[だんせい]2番[ばん]の 声[こえ]です。", { gender: "male", slot: 1 });
      return;
    }
    if (tId === "btnProfTestFemale") {
      speakJapanese("こんにちは。女性[じょせい]の 声[こえ]です。", { gender: "female", slot: 0 });
      return;
    }
    if (tId === "btnProfToggleIntro") {
      state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && state.chapterTab === "kaiwa") renderWorkspace();
      return;
    }
    if (tId === "btnProfCycleAid") {
      const idx = READING_AID_MODES.indexOf(state.prefs.readingAid);
      const next = READING_AID_MODES[(idx + 1) % READING_AID_MODES.length];
      state.prefs.readingAid = next;
      applyReadingAid(next);
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      renderWorkspace();
      return;
    }
    if (tId === "btnRenameProfile") {
      const inp = $("inputRenameProfile");
      const newName = (inp?.value || "").trim().slice(0, 32);
      if (!newName) {
        state.profileModalError = "Nama profil tidak boleh kosong.";
        state.profileModalSuccess = "";
        renderProfileModal();
        return;
      }
      const activeProf = getActiveProfile();
      activeProf.name = newName;
      state.profileModalError = "";
      state.profileModalSuccess = `Nama profil diubah menjadi "${newName}".`;
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderSidebar();
      renderWorkspace();
      renderProfileModal();
      return;
    }
    if (tId === "btnCreateProfile") {
      const nameEl = $("inputNewProfileName");
      const modeEl = $("selectNewProfileMode");
      const rawName = (nameEl?.value || "").trim();
      if (!rawName) {
        state.profileModalError = "Nama profil baru tidak boleh kosong.";
        state.profileModalSuccess = "";
        renderProfileModal();
        return;
      }
      const id = generateProfileId();
      const created = createEmptyProfile(id, rawName, modeEl?.value || "teman");
      state.store.profiles[id] = created;
      state.store.activeId = id;
      clearFinalExamSession();
      state.quiz = null;
      state.profileResetArmed = false;
      state.profileModalError = "";
      state.profileModalSuccess = `Profil "${created.name}" berhasil dibuat dan diaktifkan.`;
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderSidebar();
      renderWorkspace();
      renderProfileModal();
      return;
    }
    if (tId === "btnExportProfileJson") {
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
      state.profileModalError = "";
      state.profileModalSuccess = `Backup JSON v1 untuk "${prof.name}" diunduh.`;
      renderProfileModal();
      return;
    }
    if (tId === "btnResetActiveProgress") {
      if (!state.profileResetArmed) {
        state.profileResetArmed = true;
        state.profileModalError = "";
        state.profileModalSuccess = "Klik tombol Reset sekali lagi untuk mengonfirmasi reset progres ke 0%.";
        renderProfileModal();
      } else {
        const cur = getActiveProfile();
        state.store.profiles[cur.id] = createEmptyProfile(cur.id, cur.name, cur.userMode);
        state.profileResetArmed = false;
        clearFinalExamSession();
        state.quiz = null;
        state.flashSession = null;
        state.kquizSession = null;
        state.kanjiQuizSession = null;
        state.dokkaiSession = null;
        state.profileModalError = "";
        state.profileModalSuccess = `Progres "${cur.name}" telah di-reset bersih ke 0%.`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
      }
    }
  });

  $("profileModalBackdrop")?.addEventListener("change", async (e) => {
    if (e.target.id === "selProfVoiceMale") {
      state.kaiwaMaleURI = e.target.value;
      state.prefs.voiceMaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
      return;
    }
    if (e.target.id === "selProfVoiceFemale") {
      state.kaiwaFemaleURI = e.target.value;
      state.prefs.voiceFemaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      renderProfileModal();
      if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
      return;
    }
    if (e.target.id !== "inputImportProfileJson") return;
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const validated = validateImportPayload(parsed);
      if (!validated.ok) {
        state.profileModalError = validated.error || "File backup JSON tidak valid.";
        state.profileModalSuccess = "";
        renderProfileModal();
        return;
      }
      const imported = validated.profile;
      const newId = imported.id && !state.store.profiles[imported.id] ? imported.id : generateProfileId();
      imported.id = newId;
      state.store.profiles[newId] = imported;
      state.store.activeId = newId;
      if (validated.prefs) {
        state.prefs = validated.prefs;
        state.kaiwaRate = Number(state.prefs.speechRate) || 1.0;
        state.kaiwaSwapGender = Boolean(state.prefs.voiceSwapGender);
        state.kaiwaMaleURI = state.prefs.voiceMaleURI || "";
        state.kaiwaFemaleURI = state.prefs.voiceFemaleURI || "";
        applyReadingAid(state.prefs.readingAid);
        applyLegacyEditionToggle(state.prefs.includeLegacyEdition);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      }
      clearFinalExamSession();
      state.quiz = null;
      state.profileResetArmed = false;
      state.profileModalError = "";
      state.profileModalSuccess = `Profil "${imported.name}" berhasil diimpor dari Backup JSON v1.`;
      showQuotaBanner(persistProfileStore(window.localStorage, state.store));
      renderSidebar();
      renderWorkspace();
      renderProfileModal();
    } catch {
      state.profileModalError = "Gagal membaca JSON: pastikan file berformat JSON v1 yang utuh.";
      state.profileModalSuccess = "";
      renderProfileModal();
    }
  });

  $("workspace")?.addEventListener("input", (e) => {
    if (e.target.id === "inputKotobaSearch") {
      state.kotobaSearch = e.target.value;
      state.kotobaGridPage = 0;
      renderWorkspace();
      const inp = $("inputKotobaSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "inputKanjiSearch") {
      state.kanjiSearch = e.target.value;
      renderWorkspace();
      const inp = $("inputKanjiSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    } else if (e.target.id === "inputRefSearch") {
      state.refSearch = e.target.value;
      renderWorkspace();
      const inp = $("inputRefSearch");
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
    } else if (e.target.id === "inputLabCustomLoop") {
      state.labDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
    } else if (e.target.id === "inputKwCustomLoop") {
      state.kanjiWriteCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
    } else if (e.target.id === "inputKdCustomLoop") {
      state.kanjiDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
    } else if (e.target.id === "inputFinalQuota") {
      const setup = state.prefs.finalSetup;
      setup.syncMode = "quota";
      setup.quotaInput = e.target.value;
      const qVal = Math.floor(Number(setup.quotaInput));
      if (Number.isFinite(qVal) && qVal >= 0) {
        const calc = setup.selectedBabs.length * qVal;
        setup.quotaPerBab = qVal;
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
        const totalEl = $("inputFinalTotal");
        if (totalEl) totalEl.value = setup.totalInput;
      }
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    } else if (e.target.id === "inputFinalTotal") {
      const setup = state.prefs.finalSetup;
      setup.syncMode = "custom_total";
      setup.totalInput = e.target.value;
      const parsed = Math.floor(Number(e.target.value));
      if (Number.isFinite(parsed)) setup.totalDesired = parsed;
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    } else if (e.target.id === "inputPerQSeconds") {
      const setup = state.prefs.finalSetup;
      setup.perQSecondsInput = e.target.value;
      const parsed = Math.floor(Number(e.target.value));
      if (Number.isFinite(parsed)) setup.perQSeconds = parsed;
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    } else if (e.target.id === "inputFinalTotalMinutes") {
      const setup = state.prefs.finalSetup;
      setup.totalMinutesInput = e.target.value;
      const parsed = Math.floor(Number(e.target.value));
      if (Number.isFinite(parsed)) setup.totalMinutes = parsed;
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    }
  });

  $("workspace")?.addEventListener("change", (e) => {
    if (e.target.id === "selectQuizLimit") state.quizSetupLimit = clampChapterQuizCount(e.target.value);
    else if (e.target.id === "chkQuizShuffle") state.quizShuffle = Boolean(e.target.checked);
    else if (e.target.id === "selectKanjiBab" || e.target.id === "selKanjiQuizBab") {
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
    } else if (e.target.id === "selectWaveSize") {
      state.kotobaWaveSize = e.target.value;
    } else if (e.target.id === "selectKQuizScope") {
      state.kquizScope = e.target.value;
      renderWorkspace();
    } else if (e.target.id === "inputLabCustomLoop") {
      state.labDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      state.labDrillLoop = state.labDrillCustomLoop;
      renderWorkspace();
    } else if (e.target.id === "inputKwCustomLoop") {
      state.kanjiWriteCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      state.kanjiWriteLoop = state.kanjiWriteCustomLoop;
      renderWorkspace();
    } else if (e.target.id === "inputKdCustomLoop") {
      state.kanjiDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      state.kanjiDrillLoop = state.kanjiDrillCustomLoop;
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
    } else if (e.target.id === "selectKaiwaRate" || e.target.id === "selectDokkaiRate") {
      state.kaiwaRate = Number(e.target.value) || 1.0;
      state.prefs.speechRate = state.kaiwaRate;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    } else if (e.target.id === "selectKaiwaMaleVoice") {
      state.kaiwaMaleURI = e.target.value;
      state.prefs.voiceMaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    } else if (e.target.id === "selectKaiwaFemaleVoice") {
      state.kaiwaFemaleURI = e.target.value;
      state.prefs.voiceFemaleURI = e.target.value;
      showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
    } else if (e.target.hasAttribute("data-final-bab")) {
      const setup = state.prefs.finalSetup;
      const b = Number(e.target.getAttribute("data-final-bab"));
      const set = new Set(setup.selectedBabs || []);
      if (e.target.checked) set.add(b);
      else set.delete(b);
      setup.selectedBabs = [...set].sort((a, x) => a - x);
      e.target.closest(".bab-check-card")?.classList.toggle("is-checked", e.target.checked);
      if (setup.syncMode === "quota") {
        const calc = Math.min(FINAL_HARD_CAP, setup.selectedBabs.length * (Number(setup.quotaPerBab) || 2));
        setup.totalDesired = calc;
        setup.totalInput = String(calc);
        const totalEl = $("inputFinalTotal");
        if (totalEl) totalEl.value = setup.totalInput;
      }
      persistPrefs(window.localStorage, state.prefs);
      updateFinalSetupLiveUI();
    }
  });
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
