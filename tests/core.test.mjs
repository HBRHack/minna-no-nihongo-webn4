import assert from "node:assert/strict";
import test from "node:test";
import { listDesktopCoreFiles, listDesktopViewFiles, readDesktopSrc } from "./lib/read-desktop-src.mjs";
import { BAB_RANGE, DESKTOP_ONLY_FEATURES, MOBILE_ALLOWED_TABS, N5_PREREQ_URL, STORAGE_KEYS } from "../web/core/config.js";
import { acceptN5Prereq, hasAcceptedN5Prereq } from "../web/core/prereq-gate.js";
import {
  canSwitchToDesktop,
  detectDeviceProfile,
  isMobileTabAllowed,
  resolveDesktopEntryRedirect
} from "../web/core/device.js";
import { filterTestablePool, isEdition2Item, isLegacyOnlyItem, isTestableItem } from "../web/core/edition.js";
import { editionBadgeHtml, jpFuriganaToRomaji, renderFuriganaHtml, stripFuriganaForTts } from "../web/core/furigana.js";
import {
  CHAPTER_FILTER_MODES,
  N4_CONJUGATION_LABS,
  filterAndSortChapters,
  getLabByBab,
  getNextRecommendedChapter,
  isChapterMastered
} from "../web/core/navigation-lab.js";
import {
  MAX_FLASHCARD_REQUEUE,
  buildCombinedN4KanjiCatalog,
  buildCoreN4KanjiWritePlaylist,
  buildKanjiQuizQuestions,
  buildKotobaHintState,
  buildKotobaKanaBlocks,
  buildKotobaKanjiWriteWordGroups,
  buildKotobaMcqOptions,
  buildKotobaQuizQuestions,
  buildN4KanjiQuizDeck,
  buildRepeatNotice,
  clampKotobaQuizCount,
  convertLiveRomajiInput,
  createFlashcardSession,
  createKotobaRetryRecord,
  evaluateKotobaAttempt,
  extractKanjiAcceptedReadings,
  extractUniqueWriteItemsFromWordGroups,
  filterN4KanjiQuizPool,
  getKotobaRecallBabStatus,
  getSkillSessions,
  gradeFlashcard,
  insertKotobaRetryOffset,
  isKotobaMcqOptionsValidForCard,
  isKotobaMeaningMatch,
  isN4KanjiQuizInputCorrect,
  isRecallAnswerCorrect,
  maskKanjiExampleForTest,
  matchesN4KanjiCategory,
  norm,
  orderKotobaLeastSeen,
  orderSeenLeastFirst,
  recordSkillSessionScore,
  sanitizeKotobaRecallCount,
  buildN4RefQuizDeck,
  shouldShowKotobaPromptEmoji,
  shouldShowKotobaQuizKanji,
  summarizeKotobaRecallAchievements,
  summarizeSeenCounts,
  summarizeSkillBabProgress,
  tagCoreN4KanjiEntries
} from "../web/core/study-engines.js";
import {
  KAIWA_TIMING,
  computeSafetyTimeoutMs,
  extractKaiwaTtsText,
  resolveJapaneseVoice
} from "../web/core/voice-router.js";
import {
  createEmptyProfile,
  generateProfileId,
  incrementSeenCount,
  loadPrefs,
  loadProfileStore,
  persistPrefs,
  persistProfileStore,
  recordKanjiReadProgress,
  recordKanjiWriteProgress,
  recordProfileHistory,
  sanitizeFinalSetup,
  upsertBestScore,
  validateImportPayload
} from "../web/core/store.js";
import {
  buildFinalExamQuestions,
  formatExamDurationLabel,
  sampleChapterQuizQuestions,
  shuffleOptionsAndRemapAnswer,
  validateFinalSetup
} from "../web/core/final-exam.js";
import {
  buildConjugationDrillPool,
  buildConjugationDrillQuestion,
  buildKanjiDrillQuestion,
  buildLoopedDeck,
  evaluateMasteryRetry,
  filterKotobaPool,
  queueRequeueItem,
  sanitizeLoopTarget
} from "../web/core/drill-engine.js";
import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "../web/core/question-explain.js";
import { assessAudioSupport, isFatalSpeechError } from "../web/core/voice-router.js";
import {
  computeN4SkillPillars,
  computeN4Trend,
  detectN4Weaknesses,
  evaluateN4Achievements
} from "../web/core/analytics-engine.js";
import { MASTER_RUMUS_N4, filterMasterRumusTables } from "../web/core/master-rumus-n4.js";

function createMemoryStorage() {
  const map = new Map();
  return {
    _map: map,
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    }
  };
}

test("Store & Profile happy path: namespace terisolasi mnn_n4_*, ID unik, & upsertBestScore", () => {
  const storage = createMemoryStorage();
  storage.setItem("mnn_profiles_v3", JSON.stringify({ activeId: "n5", profiles: { n5: { name: "N5" } } }));

  const store = loadProfileStore(storage);
  assert.equal(store.activeId, "default");
  assert.equal(store.profiles.default.name, "Belajar N4");
  assert.ok(storage.getItem(STORAGE_KEYS.PROFILES), "Harus menulis ke mnn_n4_profiles_v1");

  const ids = new Set(Array.from({ length: 50 }, () => generateProfileId()));
  assert.equal(ids.size, 50, "Semua ID profil baru harus unik");

  const prefs = loadPrefs(storage);
  assert.equal(prefs.readingAid, "furigana");
  assert.equal(prefs.includeLegacyEdition, false);

  prefs.readingAid = "kanji_only";
  const savePrefRes = persistPrefs(storage, prefs);
  assert.equal(savePrefRes.ok, true);
  assert.equal(loadPrefs(storage).readingAid, "kanji_only");

  const first = upsertBestScore(null, 18, 20);
  assert.deepEqual(first, { correct: 18, total: 20, bestPct: 90, attempts: 1 });
  const lower = upsertBestScore(first, 12, 20);
  assert.deepEqual(lower, { correct: 18, total: 20, bestPct: 90, attempts: 2 });
  const higher = upsertBestScore(lower, 19, 20);
  assert.deepEqual(higher, { correct: 19, total: 20, bestPct: 95, attempts: 3 });

  const clamped = sanitizeFinalSetup({ selectedBabs: [1, 26, 50, 99], quotaPerBab: 25, totalDesired: 999, perQSeconds: 2 });
  assert.deepEqual(clamped.selectedBabs, [BAB_RANGE.MIN, BAB_RANGE.MAX]);
  assert.equal(clamped.quotaPerBab, 10);
  assert.equal(clamped.totalDesired, 20);
  assert.equal(clamped.perQSeconds, 5);
});

test("Store error path: QuotaExceededError dan validasi Import JSON ketat", () => {
  const fullStorage = {
    getItem: () => null,
    setItem: () => {
      const err = new Error("Storage quota exceeded");
      err.name = "QuotaExceededError";
      throw err;
    }
  };

  const res = persistProfileStore(fullStorage, { activeId: "default", profiles: {} });
  assert.equal(res.ok, false);
  assert.equal(res.errorCode, "QUOTA_EXCEEDED");
  assert.match(res.message, /Backup JSON/i);

  assert.equal(validateImportPayload(null).ok, false);
  assert.equal(validateImportPayload("invalid").ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: [] } }).ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: {}, wrongBank: "bad" } }).ok, false);

  const valid = validateImportPayload({
    app: "Minna no Nihongo II Studio",
    version: 1,
    profile: { id: "p_1", name: "Budi N4", chapters: { 26: { correct: 90, total: 100, bestPct: 90, attempts: 1 } } },
    prefs: { readingAid: "romaji", includeLegacyEdition: false }
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.profile.name, "Budi N4");
  assert.equal(valid.prefs.readingAid, "romaji");
  assert.equal(valid.prefs.includeLegacyEdition, false);
});

test("Edition 2 Policy: Wajib Edisi 2; materi khusus Edisi 1 hanya referensi kecuali ditrigger", () => {
  const pool = [
    { id: "q-ed2-only", ed: [2] },
    { id: "q-both", ed: [1, 2] },
    { id: "q-ed1-ref", ed: [1] },
    { id: "q-ed1-flag", ed: [1, 2], legacyOnly: true },
    { id: "q-untagged" }
  ];

  assert.equal(isEdition2Item(pool[0]), true);
  assert.equal(isLegacyOnlyItem(pool[2]), true);
  assert.equal(isLegacyOnlyItem(pool[3]), true);
  assert.equal(isTestableItem(pool[4], true), false, "Item tanpa tag ed wajib ditolak (fail-closed)");

  const defaultIds = filterTestablePool(pool).map((x) => x.id);
  assert.deepEqual(defaultIds, ["q-ed2-only", "q-both"]);

  const withLegacyIds = filterTestablePool(pool, { includeLegacyEdition: true }).map((x) => x.id);
  assert.deepEqual(withLegacyIds, ["q-ed2-only", "q-both", "q-ed1-ref", "q-ed1-flag"]);

  assert.match(editionBadgeHtml(pool[0]), /Ed\. 2/);
  assert.match(editionBadgeHtml(pool[2]), /Ref\. Ed\. 1/);
  assert.equal(editionBadgeHtml(pool[1]), "");
});

test("Furigana & TTS: dukung sintaks N5 v30 漢字[かな] + {漢字|かな}, XSS-safe & strip sebelum speech", () => {
  const rendered = renderFuriganaHtml('日本語[にほんご]と {東京|とうきょう}<img src=x onerror="alert(1)">');
  assert.equal(
    rendered,
    "<ruby>日本語<rt>にほんご</rt></ruby>と <ruby>東京<rt>とうきょう</rt></ruby>&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"
  );

  const cleanTts = stripFuriganaForTts("学校[がっこう]へ {行|い}きます。<ruby>先生<rt>せんせい</rt></ruby>");
  assert.equal(cleanTts, "学校へ 行きます。先生");

  const multiline = renderFuriganaHtml("A：おはよう\nB：おはようございます");
  assert.equal(multiline, "A：おはよう<br>B：おはようございます");
  const multilineXss = renderFuriganaHtml("A：漢字[かんじ]\n<script>alert(1)</script>");
  assert.equal(multilineXss, "A：<ruby>漢字<rt>かんじ</rt></ruby><br>&lt;script&gt;alert(1)&lt;/script&gt;");

  const rom = jpFuriganaToRomaji("あの 建物[たてもの]の 横[よこ]に 出[だ]して ください。");
  assert.match(rom, /tatemono no yoko ni dashite kudasai/i);
});

test("Device Routing & Strict /mobile/ Policy: Hard-Phone wajib /mobile/, Tablet/PC 2 mode, & limitasi 6 tab", () => {
  const iphone = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
    isCoarse: true,
    screenWidth: 390,
    screenHeight: 844
  });
  assert.equal(iphone.isHardPhone, true);
  assert.equal(iphone.isIos, true);
  assert.equal(canSwitchToDesktop(iphone), false);
  assert.deepEqual(
    resolveDesktopEntryRedirect({ device: iphone, search: "?mode=desktop", storedMode: "desktop" }),
    { redirect: "./mobile/", saveMode: "mobile" },
    "HP tetap dipaksa ke /mobile/ meski Desktop Site atau ?mode=desktop aktif"
  );

  const coarseSmallPhone = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36", // e.g. Android Desktop Site
    isCoarse: true,
    screenWidth: 412,
    screenHeight: 915
  });
  assert.equal(coarseSmallPhone.isHardPhone, true);
  assert.equal(canSwitchToDesktop(coarseSmallPhone), false);

  const ipad = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    maxTouchPoints: 5,
    isCoarse: true,
    screenWidth: 820,
    screenHeight: 1180
  });
  assert.equal(ipad.isHardPhone, false);
  assert.equal(ipad.isTablet, true);
  assert.equal(canSwitchToDesktop(ipad), true);
  assert.deepEqual(resolveDesktopEntryRedirect({ device: ipad }), { redirect: "./mobile/", saveMode: null });
  assert.deepEqual(
    resolveDesktopEntryRedirect({ device: ipad, search: "?mode=desktop" }),
    { redirect: null, saveMode: "desktop" }
  );

  const desktop = detectDeviceProfile({
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/128.0.0.0 Safari/537.36",
    isCoarse: false,
    screenWidth: 1920,
    screenHeight: 1080
  });
  assert.equal(desktop.isHardPhone, false);
  assert.equal(desktop.isTablet, false);
  assert.deepEqual(resolveDesktopEntryRedirect({ device: desktop }), { redirect: null, saveMode: null });
  assert.deepEqual(
    resolveDesktopEntryRedirect({ device: desktop, search: "?mode=mobile" }),
    { redirect: "./mobile/", saveMode: "mobile" }
  );

  for (const tab of MOBILE_ALLOWED_TABS) {
    assert.equal(isMobileTabAllowed(tab), true);
  }
  for (const feat of DESKTOP_ONLY_FEATURES) {
    assert.equal(isMobileTabAllowed(feat), false, `Fitur berat ${feat} wajib dibatasi dari /mobile/`);
  }
});

test("N5 Prerequisite Gate: tampil sekali saja di awal & mengarah ke minna-no-nihongo-n5.netlify.app", () => {
  const storage = createMemoryStorage();
  assert.equal(N5_PREREQ_URL, "https://minna-no-nihongo-n5.netlify.app");
  assert.equal(hasAcceptedN5Prereq(storage), false);

  const res = acceptN5Prereq(storage);
  assert.equal(res.ok, true);
  assert.equal(storage.getItem(STORAGE_KEYS.PREREQ_ACK), "1");
  assert.equal(hasAcceptedN5Prereq(storage), true);
});

test("Furigana Parser lanjutan: tahan XSS bersarang di dalam {Kanji|kana} & kutip tunggal/ganda", () => {
  const nested = renderFuriganaHtml('{<b>漢字</b>|<script>alert(1)</script>}と "tes" \'ok\'');
  assert.equal(
    nested,
    "<ruby>&lt;b&gt;漢字&lt;/b&gt;<rt>&lt;script&gt;alert(1)&lt;/script&gt;</rt></ruby>と &quot;tes&quot; &#39;ok&#39;"
  );
  assert.equal(nested.includes("<script>"), false);
  assert.equal(nested.includes("<b>"), false);
});

test("Peta Bab 26–50 & Lab Konjugasi N4: filter blok, threshold >=80%, rekomendasi, & 7 lab lengkap", () => {
  assert.deepEqual(CHAPTER_FILTER_MODES, ["all", "26-37", "38-50", "done", "todo"]);

  const mods = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => ({
    num: BAB_RANGE.MIN + i,
    title: `Bab ${BAB_RANGE.MIN + i}`
  }));
  const scores = {
    26: { bestPct: 80 },
    27: { bestPct: 79 },
    40: { bestPct: 95 },
    50: { bestPct: 100 }
  };

  assert.equal(isChapterMastered(scores, 26), true);
  assert.equal(isChapterMastered(scores, 27), false, "Batas tuntas wajib >= 80%");
  assert.equal(filterAndSortChapters(mods, { filter: "all", chapterScores: scores }).length, 25);
  assert.equal(filterAndSortChapters(mods, { filter: "26-37", chapterScores: scores }).length, 12);
  assert.equal(filterAndSortChapters(mods, { filter: "38-50", chapterScores: scores }).length, 13);
  assert.deepEqual(
    filterAndSortChapters(mods, { filter: "done", chapterScores: scores }).map((m) => m.num),
    [26, 40, 50]
  );

  const todoFirst = filterAndSortChapters(mods, {
    filter: "all",
    sort: "todo_first",
    chapterScores: scores
  }).map((m) => m.num);
  assert.deepEqual(todoFirst.slice(-3), [26, 40, 50], "Bab yang sudah tuntas harus berada di urutan akhir");
  assert.equal(todoFirst[0], 28, "Bab belum dicoba harus muncul lebih dulu daripada yang sudah ada skor <80%");

  const nextAfter25 = getNextRecommendedChapter(mods, scores, 25);
  assert.equal(nextAfter25?.num, 27, "Harus melewati Bab 26 (80%) menuju Bab 27 (79%)");

  assert.equal(N4_CONJUGATION_LABS.length, 7);
  for (const bab of [27, 31, 33, 35, 37, 48, 49, 50]) {
    const lab = getLabByBab(bab);
    assert.ok(lab, `Bab ${bab} wajib memiliki Lab Konjugasi N4`);
    assert.ok(lab.items.length >= 8, `Lab Bab ${bab} minimal 8 kata kerja`);
    for (const item of lab.items) {
      assert.ok(Array.isArray(item.derived) && item.derived.length >= 2);
      assert.ok(stripFuriganaForTts(item.targetForm).length > 0);
    }
  }
});

test("Kotoba Flashcard & Kuis Engine: norm(), batas auto-requeue maks 2x, kuota 1..50, & isolasi Ref Ed. 1", () => {
  assert.equal(norm("  Shinkansen! "), "shinkansen");
  assert.equal(norm("とどきます。"), "とどきます");

  const cards = [
    { id: "k26_1", bab: 26, ed: [1, 2], kana: "みます［～を］", kanji: "見[み]ます", romaji: "mimasu", arti: "melihat" },
    { id: "k26_2", bab: 26, ed: [2], kana: "チャレンジします", kanji: "", romaji: "charenji shimasu", arti: "mencoba tantangan baru" },
    { id: "k26_3", bab: 26, ed: [1, 2], kana: "おきます", kanji: "起[お]きます", romaji: "okimasu", arti: "bangun" },
    { id: "k26_4", bab: 26, ed: [1, 2], kana: "ねます", kanji: "寝[ね]ます", romaji: "nemasu", arti: "tidur" },
    { id: "k26_ed1", bab: 26, ed: [1], legacyOnly: true, kana: "ワープロ", kanji: "", romaji: "waapuro", arti: "pengolah kata (Ref. Ed. 1)" }
  ];

  assert.equal(isRecallAnswerCorrect(cards[0], "みます。"), true);
  assert.equal(isRecallAnswerCorrect(cards[0], "見ます"), true);
  assert.equal(isRecallAnswerCorrect(cards[0], "MIMASU!"), true);
  assert.equal(isRecallAnswerCorrect(cards[0], "たべます"), false);

  assert.equal(clampKotobaQuizCount(0), 1);
  assert.equal(clampKotobaQuizCount(-10), 1);
  assert.equal(clampKotobaQuizCount(25), 25);
  assert.equal(clampKotobaQuizCount(120), 50);

  let sess = createFlashcardSession(cards, { waveSize: "all", includeLegacyEdition: false });
  assert.equal(sess.queue.length, 4, "Item legacyOnly wajib dikecualikan secara default");
  const firstId = sess.queue[0].id;
  sess = gradeFlashcard(sess, false); // requeue #1
  assert.equal(sess.requeueCounts[firstId], 1);
  assert.equal(sess.queue.length, 5);
  // Paksa lewat sampai ketemu ulang ke-2 dan ke-3 untuk kartu yang sama:
  let guard = 0;
  while (!sess.finished && guard < 20) {
    guard++;
    const cur = sess.queue[sess.cursor];
    sess = gradeFlashcard(sess, cur.id !== firstId ? true : false);
  }
  assert.equal(sess.requeueCounts[firstId], MAX_FLASHCARD_REQUEUE, "Maksimal auto-requeue tepat 2 kali");

  const defaultQuiz = buildKotobaQuizQuestions(cards, { count: 10, mode: "mixed", includeLegacyEdition: false });
  assert.equal(defaultQuiz.length, 4);
  assert.equal(defaultQuiz.some((q) => q.card.id === "k26_ed1"), false);

  const legacyQuiz = buildKotobaQuizQuestions(cards, { count: 10, mode: "mcq", includeLegacyEdition: true });
  assert.equal(legacyQuiz.length, 5);

  const jp2idRecallQuiz = buildKotobaQuizQuestions(cards, { count: 5, mode: "recall", dir: "jp2id" });
  assert.equal(jp2idRecallQuiz.every((q) => q.dir === "jp2id" && q.romaji === "" && q.kanaSub !== undefined), true);

  const id2jpMcqQuiz = buildKotobaQuizQuestions(cards, { count: 5, mode: "mcq", dir: "id2jp" });
  assert.equal(id2jpMcqQuiz.every((q) => q.dir === "id2jp" && q.romaji === "" && q.options.length === 4), true);

  assert.equal(isRecallAnswerCorrect(cards[0], "melihat", "jp2id"), true);
  assert.equal(isKotobaMeaningMatch(cards[1], "mencoba tantangan baru"), true);
  assert.equal(convertLiveRomajiInput("mimasu"), "みます");

  const hint3 = buildKotobaHintState(cards[0], 5, "id2jp");
  assert.equal(hint3.revealedCount <= 3, true);
  const blocks = buildKotobaKanaBlocks(cards[0], cards);
  assert.ok(blocks.units.length >= 3 && blocks.blocks.length >= blocks.units.length);

  let rec = createKotobaRetryRecord();
  const r1 = evaluateKotobaAttempt(rec, { isCorrect: false });
  const r2 = evaluateKotobaAttempt(r1.record, { isCorrect: false });
  assert.equal(r1.shouldQueueRetry, true);
  assert.equal(r2.shouldAutoOpenBlocks, true);
  const retried = insertKotobaRetryOffset([{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }, { id: "5" }], 0, { id: "1" }, 3);
  assert.equal(retried[4]._isRetry, true);

  assert.equal(shouldShowKotobaPromptEmoji({ scope: "all", mode: "mcq", dir: "id2jp", emojiSize: "large", quizEmojiOnId2Jp: true }), false);
  assert.equal(shouldShowKotobaPromptEmoji({ scope: "bab", mode: "mcq", dir: "jp2id", emojiSize: "large", quizEmojiOnId2Jp: true }), false);
  assert.equal(shouldShowKotobaPromptEmoji({ scope: "bab", mode: "mcq", dir: "id2jp", emojiSize: "large", quizEmojiOnId2Jp: true }), true);

  const kanjiQs = buildKanjiQuizQuestions(
    [
      { id: "c1", bab: 26, ed: [1, 2], kanji: "届", on: "トド", kun: "とど(く)", arti: "sampai" },
      { id: "c2", bab: 26, ed: [1, 2], kanji: "貯", on: "チョ", kun: "", arti: "menabung" },
      { id: "c3", bab: 26, ed: [1, 2], kanji: "太", on: "タイ", kun: "ふと(る)", arti: "gemuk" },
      { id: "c4", bab: 26, ed: [1, 2], kanji: "慣", on: "カン", kun: "な(れる)", arti: "terbiasa" }
    ],
    { count: 10 }
  );
  assert.equal(kanjiQs.length, 4);
});

test("Voice Router & TTS Cleanup: prioritas tts field, 3-Layer Tier resolution, swapGender, & safety timeout", () => {
  assert.equal(KAIWA_TIMING.LISTEN_REPEAT_PAUSE_MS, 4000);
  assert.equal(KAIWA_TIMING.MUTED_GENDER_SILENCE_MS, 2600);

  assert.equal(
    extractKaiwaTtsText({
      jp: "第[だい]26課[か]、会話[かいわ]。",
      tts: "だいにじゅうろっか、<ruby>会話<rt>かいわ</rt></ruby>。"
    }),
    "だいにじゅうろっか、会話。"
  );
  assert.equal(extractKaiwaTtsText({ jp: "{今日|きょう}は 休[やす]みです。" }), "今日は 休みです。");

  assert.equal(computeSafetyTimeoutMs("あ", 1.0), 15000);
  assert.equal(computeSafetyTimeoutMs("あ".repeat(1000), 0.6), 45000);

  // Tier 1: named voices & slot fallback
  const namedVoices = [
    { name: "Microsoft Ichiro - Japanese", voiceURI: "ichiro", lang: "ja-JP" },
    { name: "Microsoft Haruka - Japanese", voiceURI: "haruka", lang: "ja-JP" }
  ];
  const m0 = resolveJapaneseVoice(namedVoices, { gender: "male", slot: 0 });
  const m1 = resolveJapaneseVoice(namedVoices, { gender: "male", slot: 1 });
  const f0 = resolveJapaneseVoice(namedVoices, { gender: "female", slot: 0 });
  assert.equal(m0.tier, 1);
  assert.equal(m0.voice.voiceURI, "ichiro");
  assert.equal(m1.pitch, 0.82);
  assert.equal(f0.voice.voiceURI, "haruka");

  // Swap gender
  const swapped = resolveJapaneseVoice(namedVoices, { gender: "male", swapGender: true });
  assert.equal(swapped.voice.voiceURI, "haruka");

  // Manual override
  const manual = resolveJapaneseVoice(namedVoices, { gender: "male", manualMaleURI: "haruka" });
  assert.equal(manual.voice.voiceURI, "haruka");

  // Tier 2: generic multi ja-JP voices
  const genericDual = [
    { name: "Japanese Voice A", voiceURI: "jp-a", lang: "ja-JP" },
    { name: "Google 日本語", voiceURI: "google-jp", lang: "ja-JP" }
  ];
  const gMale = resolveJapaneseVoice(genericDual, { gender: "male" });
  const gFemale = resolveJapaneseVoice(genericDual, { gender: "female" });
  assert.equal(gMale.tier, 2);
  assert.equal(gFemale.tier, 2);
  assert.notEqual(gMale.voice.voiceURI, gFemale.voice.voiceURI);

  // Tier 3: empty/single fallback pitch
  const emptyM0 = resolveJapaneseVoice([], { gender: "male", slot: 0 });
  const emptyM1 = resolveJapaneseVoice([], { gender: "male", slot: 1 });
  const emptyF0 = resolveJapaneseVoice([], { gender: "female", slot: 0 });
  assert.equal(emptyM0.tier, 3);
  assert.equal(emptyM0.pitch, 0.85);
  assert.equal(emptyM1.pitch, 0.72);
  assert.equal(emptyF0.pitch, 1.12);
});

test("Isu 08 & 11: Unseen-First Chapter Sampling, Final Exam Validation/Allocation, & Backup JSON v1 Strict Import", async () => {
  const {
    allocateFinalExamCounts,
    buildFinalExamQuestions,
    buildProfileBackupJson,
    sampleChapterQuizQuestions,
    validateFinalSetup
  } = await import("../web/core/final-exam.js");
  const { createEmptyProfile, defaultPrefs, validateImportPayload } = await import("../web/core/store.js");

  // 1. Unseen-First Sampling + option remapping
  const mockPool = [
    { id: "q26-001", options: [{ jp: "A" }, { jp: "B" }, { jp: "C" }, { jp: "D" }], answer: 1, ed: [2] },
    { id: "q26-002", options: [{ jp: "E" }, { jp: "F" }, { jp: "G" }, { jp: "H" }], answer: 2, ed: [2] },
    { id: "q26-003", options: [{ jp: "I" }, { jp: "J" }, { jp: "K" }, { jp: "L" }], answer: 0, ed: [2] },
    { id: "q26-004", options: [{ jp: "M" }, { jp: "N" }, { jp: "O" }, { jp: "P" }], answer: 3, ed: [2] }
  ];
  const sampleFirst = sampleChapterQuizQuestions(mockPool, ["q26-001", "q26-003"], 2, { shuffleOptions: true });
  assert.deepEqual(
    sampleFirst.map((q) => q.id).sort(),
    ["q26-002", "q26-004"],
    "Unseen-first harus memilih soal yang belum dilihat sebelum mengulang soal lama"
  );
  // Check backfill when count exceeds unseen
  const sampleBackfill = sampleChapterQuizQuestions(mockPool, ["q26-001", "q26-003"], 3);
  assert.equal(sampleBackfill.length, 3);
  assert.ok(sampleBackfill.some((q) => q.id === "q26-002") && sampleBackfill.some((q) => q.id === "q26-004"));
  // Verify correct option text stays consistent with remapped .answer
  const q1Out = sampleChapterQuizQuestions([mockPool[0]], [], 1)[0];
  assert.equal(q1Out.options[q1Out.answer].jp, "B");

  // 2. Final Exam validation boundaries
  assert.equal(validateFinalSetup({ selectedBabs: [], syncMode: "quota", quotaPerBab: 2, totalDesired: 0, timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [25], syncMode: "quota", quotaPerBab: 2, totalDesired: 2, timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [26, 27], syncMode: "quota", quotaPerBab: 11, totalDesired: 22, timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [26, 27], syncMode: "custom_total", totalInput: "21", timerMode: "none", correctionMode: "drill" }).ok, false);
  assert.equal(validateFinalSetup({ selectedBabs: [26], syncMode: "quota", quotaPerBab: 2, totalDesired: 2, timerMode: "per_q", perQSecondsInput: "4", correctionMode: "end" }).ok, false);

  const valid25 = validateFinalSetup({
    selectedBabs: Array.from({ length: 25 }, (_, i) => 26 + i),
    syncMode: "quota",
    quotaInput: "10",
    timerMode: "total_60",
    correctionMode: "end"
  });
  assert.equal(valid25.ok, true);
  assert.equal(valid25.normalized.totalDesired, 250);

  // 3. Final Exam allocation (max 10/bab & Ed.2 policy respected)
  const fakePools = {
    26: Array.from({ length: 12 }, (_, i) => ({ id: `f26-${i}`, ed: [2], options: [{ jp: "X" }, { jp: "Y" }], answer: 0 })),
    27: Array.from({ length: 12 }, (_, i) => ({ id: `f27-${i}`, ed: i < 4 ? [1] : [2], legacyOnly: i < 4, options: [{ jp: "X" }, { jp: "Y" }], answer: 0 })),
    28: Array.from({ length: 15 }, (_, i) => ({ id: `f28-${i}`, ed: [2], options: [{ jp: "X" }, { jp: "Y" }], answer: 0 }))
  };
  const allocDefault = allocateFinalExamCounts([26, 27, 28], 25, fakePools, { includeLegacyEdition: false });
  assert.equal(allocDefault[26] <= 10 && allocDefault[27] <= 8 && allocDefault[28] <= 10, true);
  assert.equal(allocDefault[26] + allocDefault[27] + allocDefault[28], 25);

  const built = buildFinalExamQuestions([26, 27], 15, fakePools, { includeLegacyEdition: false });
  assert.equal(built.length, 15);
  assert.ok(built.every((q) => !q.legacyOnly && (q.bab === 26 || q.bab === 27)));

  // 4. Export Backup JSON v1 -> validateImportPayload round-trip & invalid rejection
  const prof = createEmptyProfile("p_test", "Tester N4", "teman");
  prof.chapters["26"] = { correct: 9, total: 10, bestPct: 90, attempts: 1 };
  prof.seenBankIds["26"] = ["b26-001", "b26-002"];
  const backup = buildProfileBackupJson(prof, defaultPrefs());
  assert.equal(backup.app, "Minna no Nihongo II Studio");
  assert.equal(backup.version, 1);

  const roundTrip = validateImportPayload(backup);
  assert.equal(roundTrip.ok, true);
  assert.equal(roundTrip.profile.chapters["26"].bestPct, 90);
  assert.deepEqual(roundTrip.profile.seenBankIds["26"], ["b26-001", "b26-002"]);

  assert.equal(validateImportPayload(null).ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: "broken" } }).ok, false);
  assert.equal(validateImportPayload({ profile: { chapters: {}, seenBankIds: [] } }).ok, false);
});

test("N5 Parity Updates: Quiz <=25 Cap, Final Exam Live Notes, Kaiwa Intro CD Pref, & Referensi + Persiapan ke Jepang", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");
  const {
    buildFinalDistributionNote,
    clampChapterQuizCount,
    sampleChapterQuizQuestions,
    validateFinalSetup
  } = await import("../web/core/final-exam.js");
  const { defaultPrefs, sanitizePrefs } = await import("../web/core/store.js");

  // 1. Kuis per bab wajib maksimal 25 soal (tidak boleh 50/100)
  assert.equal(clampChapterQuizCount(15), 15);
  assert.equal(clampChapterQuizCount(25), 25);
  assert.equal(clampChapterQuizCount(50), 25);
  assert.equal(clampChapterQuizCount(100), 25);

  const bigPool = Array.from({ length: 60 }, (_, i) => ({
    id: `q-${i + 1}`,
    ed: [2],
    options: [{ jp: "A" }, { jp: "B" }],
    answer: 0
  }));
  const sampled100 = sampleChapterQuizQuestions(bigPool, [], 100);
  assert.equal(sampled100.length, 25, "sampleChapterQuizQuestions tidak boleh mengembalikan lebih dari 25 soal");

  // 2. Final exam errors[] & distribution note
  const multiErr = validateFinalSetup({
    selectedBabs: [26, 27],
    syncMode: "custom_total",
    quotaInput: "12",
    totalInput: "25",
    timerMode: "per_q",
    perQSecondsInput: "2",
    correctionMode: "end"
  });
  assert.equal(multiErr.valid, false);
  assert.ok(multiErr.errors.length >= 3);

  const validSpread = validateFinalSetup({
    selectedBabs: [26, 27, 28],
    syncMode: "custom_total",
    quotaInput: "2",
    totalInput: "10",
    timerMode: "none",
    correctionMode: "end"
  });
  assert.equal(validSpread.valid, true);
  assert.match(buildFinalDistributionNote({}, validSpread), /3 soal/);

  // 3. Pref kaiwaWithIntro default true + toggle false
  assert.equal(defaultPrefs().kaiwaWithIntro, true);
  assert.equal(sanitizePrefs({ kaiwaWithIntro: false }).kaiwaWithIntro, false);
  assert.equal(sanitizePrefs({}).kaiwaWithIntro, true);

  // 4. Referensi: 18 Modul Resmi Buku Minna II (incl. Tabel Sambung, Imbuhan, Antonim, Sinonim & Adverbia Berpasangan) + 11 Survive + 5 Ekstra N4/SSW + Kuis Interaktif
  const refPath = fileURLToPath(new URL("../web/data/referensi-n4.js", import.meta.url));
  const refSandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(refPath, "utf8"), refSandbox);
  const refs = refSandbox.window.MNN_N4_REFERENCES;
  assert.equal(refs.length, 34, `Expected 34 reference modules (18 Minna II + 11 survive + 5 ekstra), got ${refs.length}`);
  assert.ok(Array.isArray(refSandbox.window.MNN_N4_REFERENSI) && refSandbox.window.MNN_N4_REFERENSI.length === 34);
  assert.ok(refs.some((r) => r.id === "mnn2_tabel_sambung_kelas_kata"), "Wajib ada tabel sambungan kelas kata plain N4");
  const keigoRef = refs.find((r) => r.id === "mnn2_keigo_dan_memberi_menerima");
  const keigoBlob = (keigoRef?.items || []).map((i) => `${i.jp} ${i.read} ${i.note}`).join(" ");
  assert.doesNotMatch(keigoBlob, /Vます|Vて/, "Rumus referensi keigo tidak boleh menyisakan singkatan Vます/Vて");
  for (const keyId of [
    "mnn2_toko_jasa_dan_kamar",
    "mnn2_barang_hilang_dan_kerusakan",
    "mnn2_bencana_dan_tas_darurat",
    "mnn2_pendidikan_dan_kursus",
    "mnn2_cuaca_dan_wisata",
    "mnn2_memasak_dan_bumbu",
    "mnn2_warisan_bahan_dan_sifat",
    "mnn2_acara_tahunan_salon_berita",
    "mnn2_ukuran_dan_satuan",
    "mnn2_pasangan_jidoshi_tadoshi",
    "mnn2_keigo_dan_memberi_menerima",
    "mnn2_adverbia_dan_konjungsi",
    "mnn2_pronomina_dan_kosoado",
    "mnn2_imbuhan_awalan_akhiran",
    "mnn2_antonim_n4",
    "mnn2_sinonim_nuansa_n4",
    "mnn2_adverbia_berpasangan_waktu",
    "rambu_publik_jepang",
    "baca_alamat_dan_pos_jepang",
    "baca_slip_gaji_pajak_bank",
    "dokumen_imigrasi_dan_shiyakusho",
    "komunikasi_dan_memahami_orang_jepang",
    "kerja_hourenso_5s_dan_budaya_kantor",
    "internet_sim_wifi_dan_nhk",
    "survive_sampah_apartemen_dan_etiket",
    "survive_kereta_konbini_dan_belanja",
    "klinik_apotek_dan_darurat_gempa",
    "aisatsu_salam_dan_ucapan_wajib",
    "ekstra_onomatope_n4",
    "ekstra_telepon_email_kerja",
    "ekstra_kasir_kafe_restoran",
    "ekstra_uchi_soto_panggilan_kerja",
    "ekstra_singkatan_lisan_kasual"
  ]) {
    assert.ok(refs.some((r) => r.id === keyId), `Missing reference id: ${keyId}`);
  }
  assert.deepEqual(
    [...new Set(refs.map((r) => r.category))].sort(),
    ["administrasi", "buku_hidup", "buku_lampiran", "komunikasi", "rambu", "survive"]
  );
  assert.ok(refs.every((r) => Array.isArray(r.items) && r.items.length >= 7));
  assert.ok(refs.every((r) => !r.questions || r.questions.length === 0), "Referensi data tetap tanpa field questions statis");
  const assertNoBareKanji = (label, text) => {
    const rest = String(text || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bad, `${label}: kanji tanpa furigana -> ${bad ? [...new Set(bad)].join(", ") : ""}`);
  };
  for (const r of refs.filter((x) => x.category.startsWith("buku_") || x.id.startsWith("ekstra_"))) {
    assertNoBareKanji(`ref.${r.id}.title`, r.title);
    assertNoBareKanji(`ref.${r.id}.subtitle`, r.subtitle);
    assertNoBareKanji(`ref.${r.id}.summary`, r.summary);
    for (const it of r.items) {
      assertNoBareKanji(`ref.${r.id}.jp`, it.jp);
      assertNoBareKanji(`ref.${r.id}.id`, it.id);
      assertNoBareKanji(`ref.${r.id}.note`, it.note);
    }
  }
  // Unit test buildN4RefQuizDeck (all, buku, topik tunggal)
  const rngSeed = () => {
    let s = 42;
    return () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  };
  const allDeck = buildN4RefQuizDeck(refs, { scope: "all", count: 20, direction: "mix", rng: rngSeed() });
  assert.equal(allDeck.length, 20);
  for (const q of allDeck) {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.label)).size, 4, `Opsi duplikat pada ${q.id}`);
    assert.ok(q.correctIdx >= 0 && q.correctIdx < 4);
    assert.ok(q.audio && q.explain);
  }
  const bukuIds = new Set(refs.filter((r) => r.category.startsWith("buku_")).map((r) => r.id));
  const bukuDeck = buildN4RefQuizDeck(refs, { scope: "buku", count: 20, direction: "mix", rng: rngSeed() });
  assert.equal(bukuDeck.length, 20);
  assert.ok(bukuDeck.every((q) => bukuIds.has(q.refId)), "Deck buku wajib hanya dari modul buku_*");
  const onoDeck = buildN4RefQuizDeck(refs, { scope: "ekstra_onomatope_n4", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(onoDeck.length, 10);
  const pronoRef = refs.find((r) => r.id === "mnn2_pronomina_dan_kosoado");
  assert.ok(pronoRef && pronoRef.items.length >= 29, `mnn2_pronomina_dan_kosoado wajib >= 29 item (incl. kepemilikan), got ${pronoRef?.items?.length}`);
  const pronoBlob = pronoRef.items.map((it) => `${it.jp} ${it.id}`).join(" ");
  for (const must of ["私[わたし]のもの", "私[わたし]たち", "自分[じぶん]で", "彼[かれ]の", "彼女[かのじょ]の", "誰[だれ]の"]) {
    assert.ok(pronoBlob.includes(must), `mnn2_pronomina_dan_kosoado kurang item kepemilikan/objek wajib: ${must}`);
  }
  const pronoDeck = buildN4RefQuizDeck(refs, { scope: "mnn2_pronomina_dan_kosoado", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(pronoDeck.length, 10);
  const imbuhanDeck = buildN4RefQuizDeck(refs, { scope: "mnn2_imbuhan_awalan_akhiran", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(imbuhanDeck.length, 10);
  const antonimDeck = buildN4RefQuizDeck(refs, { scope: "mnn2_antonim_n4", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(antonimDeck.length, 10);
  const sinonimDeck = buildN4RefQuizDeck(refs, { scope: "mnn2_sinonim_nuansa_n4", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(sinonimDeck.length, 10);
  const uchiSotoDeck = buildN4RefQuizDeck(refs, { scope: "ekstra_uchi_soto_panggilan_kerja", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(uchiSotoDeck.length, 10);
  const advPairDeck = buildN4RefQuizDeck(refs, { scope: "mnn2_adverbia_berpasangan_waktu", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(advPairDeck.length, 10);
  const casualShortDeck = buildN4RefQuizDeck(refs, { scope: "ekstra_singkatan_lisan_kasual", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(casualShortDeck.length, 10);
  const advRef = refs.find((r) => r.id === "mnn2_adverbia_dan_konjungsi");
  assert.ok(advRef && advRef.items.length >= 30, `mnn2_adverbia_dan_konjungsi wajib >= 30 item, got ${advRef?.items?.length}`);
  const advBlob = advRef.items.map((it) => it.jp).join(" ");
  for (const must of ["だって", "たって", "それでも", "つまり", "しかも", "なぜなら", "それとも", "ところで", "ので", "のに", "場合[ばあい]"]) {
    assert.ok(advBlob.includes(must), `mnn2_adverbia_dan_konjungsi kurang item wajib: ${must}`);
  }
  const advDeck = buildN4RefQuizDeck(refs, { scope: "mnn2_adverbia_dan_konjungsi", count: 10, direction: "mix", rng: rngSeed() });
  assert.equal(advDeck.length, 10);
  assert.ok(onoDeck.every((q) => q.refId === "ekstra_onomatope_n4" && q.options.length === 4));
  const appSrc = readDesktopSrc();
  const mobSrc = fs.readFileSync(new URL("../web/mobile/mobile.js", import.meta.url), "utf8");
  assert.match(appSrc, /data-ref-quiz-start=/);
  assert.match(mobSrc, /data-mref-quiz-start=/);

  const casualPath = fileURLToPath(new URL("../web/data/kaiwa-casual-26-50.js", import.meta.url));
  const casualSandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(casualPath, "utf8"), casualSandbox);
  const casualMap = casualSandbox.window.MNN_N4_KAIWA_CASUAL;
  assert.ok(casualMap && typeof casualMap === "object");
  for (let b = 26; b <= 50; b++) {
    const k = casualMap[String(b)];
    assert.ok(k, `Missing casual kaiwa Bab ${b}`);
    assert.ok(Array.isArray(k.roles) && k.roles.length >= 2);
    assert.ok(k.intro && k.outro);
    assert.ok(Array.isArray(k.lines) && k.lines.length >= 4);
  }

  // 5. Dokkai Bab 26–50 (25 bacaan, 100 soal) + Kotoba Bab 42–50 >= 40 aktif Ed.2
  const dkSandbox = { window: {} };
  for (const r of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
    const p = fileURLToPath(new URL(`../web/data/dokkai-${r}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), dkSandbox);
  }
  const dkMap = dkSandbox.window.MNN_N4_DOKKAI;
  assert.ok(dkMap && typeof dkMap === "object");
  for (let b = 26; b <= 50; b++) {
    const d = dkMap[String(b)];
    assert.ok(d, `Missing dokkai Bab ${b}`);
    assert.ok(Array.isArray(d.passage) && d.passage.length >= 6);
    assert.equal(d.questions?.length, 4, `Dokkai Bab ${b} wajib 4 soal`);
  }

  const kbSandbox = { window: {} };
  for (const f of ["26-30", "31-35", "36-40", "41-45", "46-50", "tambahan-42-46", "tambahan-47-50"]) {
    const p = fileURLToPath(new URL(`../web/data/kotoba-${f}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), kbSandbox);
  }
  for (let b = 42; b <= 50; b++) {
    const active = filterTestablePool(kbSandbox.window.MNN_N4_KOTOBA[String(b)] || [], { includeLegacyEdition: false });
    assert.ok(active.length >= 40, `Kotoba Bab ${b} aktif Ed.2 harus >=40, dapat ${active.length}`);
  }

  // 5. Emot Visual & speechRate 0.75 / 1.0 / 1.15 pref sync
  const { inferKotobaEmoji, sanitizeEmojiSize } = await import("../web/core/emot-visual.js");
  assert.equal(inferKotobaEmoji({ kana: "きぶんが わるい", arti: "tidak enak badan" }), "🤢");
  assert.equal(inferKotobaEmoji({ kana: "くるま", arti: "mobil" }), "🚗");
  assert.equal(sanitizeEmojiSize("off"), "off");
  assert.equal(sanitizeEmojiSize("invalid"), "large");
  assert.equal(sanitizePrefs({ speechRate: 1.15, kotobaEmojiSize: "normal" }).speechRate, 1.15);
  assert.equal(sanitizePrefs({ speechRate: 1.15, kotobaEmojiSize: "normal" }).kotobaEmojiSize, "normal");
});

test("N4 Upgrade Engines: shuffle optionExplains lockstep, drill-engine, question-explain, store history & kanjiWrite", async () => {
  // 1. shuffleOptionsAndRemapAnswer remaps optionExplains together with options
  const sampleQ = {
    id: "q_shuffle",
    options: [{ jp: "A" }, { jp: "B" }, { jp: "C" }, { jp: "D" }],
    optionExplains: ["Exp-A", "Exp-B", "Exp-C", "Exp-D"],
    answer: 2
  };
  for (let i = 0; i < 15; i++) {
    const sh = shuffleOptionsAndRemapAnswer(sampleQ);
    assert.equal(sh.options[sh.answer].jp, "C");
    assert.equal(sh.optionExplains[sh.answer], "Exp-C");
    for (let k = 0; k < 4; k++) {
      assert.equal(sh.optionExplains[k], `Exp-${sh.options[k].jp}`);
    }
  }

  // 2. drill-engine: loop target, looped deck, requeue, kotoba filter, kanji & conjugation drills
  assert.equal(sanitizeLoopTarget(0), 0);
  assert.equal(sanitizeLoopTarget("inf"), 0);
  assert.equal(sanitizeLoopTarget(99), 20);
  assert.equal(sanitizeLoopTarget(-3), 1);

  const deck = buildLoopedDeck([{ id: 1 }, { id: 2 }], 3);
  assert.equal(deck.length, 6);
  const infDeck = buildLoopedDeck([{ id: 1 }, { id: 2 }], 0);
  assert.equal(infDeck.length, 2);
  queueRequeueItem(infDeck, 0, infDeck[0], 2);
  assert.equal(infDeck.length, 3);
  assert.equal(infDeck[2]._requeued, true);

  const kw = [{ id: "w1" }, { id: "w2" }, { id: "w3" }];
  assert.deepEqual(filterKotobaPool(kw, "unmastered", ["w1"], ["w2"]).filtered.map((x) => x.id), ["w2", "w3"]);
  assert.deepEqual(filterKotobaPool(kw, "mastered", ["w1"], ["w2"]).filtered.map((x) => x.id), ["w1"]);
  assert.deepEqual(filterKotobaPool(kw, "review", ["w1"], ["w2"]).filtered.map((x) => x.id), ["w2"]);

  const kanjiSample = [
    { id: "k1", bab: 26, kanji: "見", on: "ケン", kun: "み", arti: "melihat" },
    { id: "k2", bab: 26, kanji: "聞", on: "ブン", kun: "き", arti: "mendengar" },
    { id: "k3", bab: 27, kanji: "話", on: "ワ", kun: "はな", arti: "berbicara" },
    { id: "k4", bab: 27, kanji: "書", on: "ショ", kun: "か", arti: "menulis" }
  ];
  const kdQ = buildKanjiDrillQuestion(kanjiSample[0], kanjiSample, { mode: "kanji2arti", hideClue: true });
  assert.equal(kdQ.sub, "");
  assert.equal(kdQ.options.length, 4);
  assert.equal(kdQ.optionExplains.length, 4);

  const conjPool = buildConjugationDrillPool([N4_CONJUGATION_LABS[0].id]);
  assert.ok(conjPool.length >= 8);
  const conjQ = buildConjugationDrillQuestion(conjPool[0], conjPool, { hideClue: false });
  assert.equal(conjQ.options.length, 4);
  assert.equal(conjQ.optionExplains.length, 4);

  // 3. question-explain helper
  assert.equal(getQuestionQuickAnswer({ quickAnswer: "Ringkas!", explain: "Panjang." }), "Ringkas!");
  const brk = renderOptionBreakdownHtml(
    {
      options: [{ jp: "X" }, { jp: "Y" }],
      optionsId: ["Arti X", "Arti Y"],
      answer: 1,
      optionExplains: ["Alasan X", "Alasan Y"]
    },
    0,
    { clsPrefix: "opt-exp" }
  );
  assert.match(brk, /is-picked-wrong/);
  assert.match(brk, /is-correct/);
  assert.match(brk, /Alasan X/);
  assert.match(brk, /Arti X/);

  // Dokkai: analisis opsi tetap Jepang (tanpa duplikat terjemahan opsi).
  const brkNoId = renderOptionBreakdownHtml(
    {
      options: [{ jp: "X" }, { jp: "Y" }],
      optionsId: ["Arti X", "Arti Y"],
      answer: 1,
      optionExplains: ["Alasan X", "Alasan Y"]
    },
    0,
    { clsPrefix: "opt-exp", showOptionId: false }
  );
  assert.doesNotMatch(brkNoId, /Arti X/);
  assert.match(brkNoId, /Alasan X/);

  // Fallback alasan opsi salah harus tetap mempertahankan furigana <ruby>.
  const brkFallback = renderOptionBreakdownHtml(
    {
      options: [{ jp: "食[た]べる" }, { jp: "飲[の]む" }],
      answer: 1,
      explain: "Minum yang tepat."
    },
    0,
    { clsPrefix: "opt-exp" }
  );
  assert.match(brkFallback, /<ruby>飲<rt>の<\/rt><\/ruby>む/);

  // 4. store history cap & kanjiWrite progress + backward-compat import
  const p = createEmptyProfile({ id: "u_hist", name: "Tester" });
  recordKanjiWriteProgress(p, "漢", 2);
  recordKanjiWriteProgress(p, "漢", 0);
  assert.equal(p.kanjiWrite["漢"].attempts, 2);
  assert.equal(p.kanjiWrite["漢"].mastered, true);
  assert.equal(p.kanjiWrite["漢"].bestMistakes, 0);
  for (let i = 0; i < 215; i++) {
    recordProfileHistory(p, { kind: "modul", scope: "26", label: `Sesi ${i}`, correct: 8, total: 10 });
  }
  assert.equal(p.history.length, 200);
  const legacyPayload = {
    version: 1,
    prefs: { readingAid: "furigana" },
    profile: {
      id: "p1",
      name: "Old User",
      chapters: { "26": { bestPct: 90, correct: 9, total: 10, attempts: 1 } }
    }
  };
  const imp = validateImportPayload(legacyPayload);
  assert.equal(imp.ok, true);
  assert.deepEqual(imp.profile.history, []);
  assert.deepEqual(imp.profile.kanjiWrite, {});
});

test("N4 Upgrade Data Modules: 663 Kanji Strokes (250 Dek + Kotoba), Fondasi N4, Mensetsu N4, Situasi Nyata 30, & Kaiwa Quiz 125", async () => {
  const vm = await import("node:vm");
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");

  // 1. Kanji strokes covers all 250 Dek Kanji + >= 669 unique total (including archive Kotoba Kanji)
  const strokeSandbox = { window: {} };
  for (const kFile of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
    const p = fileURLToPath(new URL(`../web/data/kanji-${kFile}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), strokeSandbox);
  }
  const strokeDataPath = fileURLToPath(new URL("../web/data/kanji-strokes-n4.js", import.meta.url));
  vm.runInNewContext(fs.readFileSync(strokeDataPath, "utf8"), strokeSandbox);
  const strokes = strokeSandbox.window.MNN_N4_KANJI_STROKES;
  const deckKanji = strokeSandbox.window.MNN_N4_KANJI || [];
  assert.equal(deckKanji.length, 250);
  assert.ok(Object.keys(strokes).length >= 669, `Expected >= 669 strokes, got ${Object.keys(strokes).length}`);
  for (const dk of deckKanji) {
    assert.ok(strokes[dk.kanji] && Array.isArray(strokes[dk.kanji].strokes) && strokes[dk.kanji].strokes.length > 0, `Missing stroke for ${dk.kanji}`);
  }
  for (const archChar of ["辺", "販", "加", "篤", "閣", "寺"]) {
    assert.ok(strokes[archChar]?.strokes?.length > 0, `Missing kotoba archive Kanji stroke for ${archChar}`);
  }
  const vendorWriterPath = fileURLToPath(new URL("../web/vendor/hanzi-writer.min.js", import.meta.url));
  assert.ok(fs.existsSync(vendorWriterPath) && fs.statSync(vendorWriterPath).size > 10000);

  // 2. Fondasi, Mensetsu, Situasi Nyata 30, Kasual Ekstra 5, Kaiwa Quiz 26-50
  const sb = { window: {} };
  for (const rel of [
    "../web/data/fondasi-n4.js",
    "../web/data/mensetsu-n4.js",
    "../web/data/kaiwa-situasi-n4.js",
    "../web/data/kaiwa-casual-26-50.js",
    "../web/data/kaiwa-quiz-26-50.js"
  ]) {
    vm.runInNewContext(fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8"), sb);
  }
  const fd = sb.window.MNN_N4_FONDASI;
  assert.equal(fd.categories.length, 5, "Fondasi N4 wajib memiliki 5 kategori tab");
  const validFdCats = new Set(fd.categories.map((c) => c.id));
  assert.ok(validFdCats.has("trik_n4"), "Fondasi N4 wajib memiliki kategori trik_n4");
  assert.equal(fd.cards.length, 13, "Fondasi N4 wajib memiliki 13 pilar (Angsuran 1: +partikel, +tujuan/perubahan, +nominalisasi/kutipan, +trik MCQ)");
  for (const reqId of ["kelas_kata_plain_n4", "partikel_lanjutan_n4", "tujuan_perubahan_n4", "nominalisasi_kutipan_n4", "trik_cepat_mcq_n4"]) {
    assert.ok(fd.cards.some((c) => c.id === reqId), `Wajib ada pilar ${reqId}`);
  }
  const newCardIds = new Set(["partikel_lanjutan_n4", "tujuan_perubahan_n4", "nominalisasi_kutipan_n4", "trik_cepat_mcq_n4"]);
  const checkFdBareKanji = (label, text) => {
    const rest = String(text || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bad, `${label}: kanji tanpa furigana -> ${bad ? [...new Set(bad)].join(", ") : ""}`);
  };
  for (const card of fd.cards) {
    assert.ok(validFdCats.has(card.category), `Fondasi card ${card.id} category '${card.category}' tidak valid`);
    assert.ok(typeof card.why === "string" && card.why.trim().length > 0, `Fondasi card ${card.id} wajib punya why`);
    assert.ok(typeof card.analogy === "string" && card.analogy.trim().length > 0, `Fondasi card ${card.id} wajib punya analogy`);
    assert.ok(Array.isArray(card.nonExamples) && card.nonExamples.length >= 2, `Fondasi card ${card.id} wajib punya >= 2 nonExamples`);
    assert.ok(Array.isArray(card.miniCheck) && card.miniCheck.length >= 1, `Fondasi card ${card.id} wajib punya >= 1 miniCheck`);
    checkFdBareKanji(`fd.${card.id}.title`, card.title);
    checkFdBareKanji(`fd.${card.id}.summary`, card.summary);
    if (newCardIds.has(card.id)) {
      checkFdBareKanji(`fd.${card.id}.why`, card.why);
      checkFdBareKanji(`fd.${card.id}.analogy`, card.analogy);
      checkFdBareKanji(`fd.${card.id}.formula`, card.formula);
      checkFdBareKanji(`fd.${card.id}.formulaId`, card.formulaId);
      for (const sf of card.subFormulas || []) {
        checkFdBareKanji(`fd.${card.id}.sf.label`, sf.label);
        checkFdBareKanji(`fd.${card.id}.sf.jp`, sf.jp);
        checkFdBareKanji(`fd.${card.id}.sf.id`, sf.id);
      }
    }
    for (const pt of card.points || []) {
      checkFdBareKanji(`fd.${card.id}.pt.jp`, pt.jp);
      if (newCardIds.has(card.id)) {
        checkFdBareKanji(`fd.${card.id}.pt.label`, pt.label);
        checkFdBareKanji(`fd.${card.id}.pt.id`, pt.id);
        checkFdBareKanji(`fd.${card.id}.pt.note`, pt.note);
      }
    }
    for (const ex of card.examples || []) {
      checkFdBareKanji(`fd.${card.id}.ex.jp`, ex.jp);
      if (newCardIds.has(card.id)) checkFdBareKanji(`fd.${card.id}.ex.id`, ex.id);
    }
    for (const ne of card.nonExamples || []) {
      checkFdBareKanji(`fd.${card.id}.ne.rightJp`, ne.rightJp);
      checkFdBareKanji(`fd.${card.id}.ne.wrongJp`, ne.wrongJp);
      if (newCardIds.has(card.id)) checkFdBareKanji(`fd.${card.id}.ne.why`, ne.why);
    }
    for (const mc of card.miniCheck || []) {
      checkFdBareKanji(`fd.${card.id}.mc.promptJp`, mc.promptJp);
      for (const opt of mc.options || []) checkFdBareKanji(`fd.${card.id}.mc.opt.jp`, opt.jp);
      if (newCardIds.has(card.id)) {
        checkFdBareKanji(`fd.${card.id}.mc.prompt`, mc.prompt);
        checkFdBareKanji(`fd.${card.id}.mc.feedbackRight`, mc.feedbackRight);
        checkFdBareKanji(`fd.${card.id}.mc.feedbackWrong`, mc.feedbackWrong);
      }
    }
  }
  assert.equal(sb.window.MNN_N4_MENSETSU.questions.length, 20);
  assert.equal(sb.window.MNN_N4_KAIWA_SITUASI.length, 30);
  const sitQuizCount = sb.window.MNN_N4_KAIWA_SITUASI.reduce((s, it) => s + (it.quiz?.length || 0), 0);
  assert.equal(sitQuizCount, 90);
  assert.equal(sb.window.MNN_N4_KAIWA_CASUAL_EXTRA.length, 5);
  const casExtraQuizCount = sb.window.MNN_N4_KAIWA_CASUAL_EXTRA.reduce((s, it) => s + (it.quiz?.length || 0), 0);
  assert.equal(casExtraQuizCount, 15);

  let formalQ = 0;
  let casualQ = 0;
  for (let b = 26; b <= 50; b++) {
    formalQ += (sb.window.MNN_N4_KAIWA_QUIZ.formal[String(b)] || []).length;
    casualQ += (sb.window.MNN_N4_KAIWA_QUIZ.casual[String(b)] || []).length;
  }
  assert.equal(formalQ, 75);
  assert.equal(casualQ, 50);

  // 3. Choukai 25 bab (100 soal)
  for (const cFile of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
    const p = fileURLToPath(new URL(`../web/data/choukai-${cFile}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), sb);
  }
  const chData = sb.window.MNN_N4_CHOUKAI || {};
  let chTotal = 0;
  for (let b = 26; b <= 50; b++) {
    const qs = chData[String(b)]?.questions || [];
    assert.equal(qs.length, 4, `Bab ${b} harus punya 4 soal Choukai`);
    chTotal += qs.length;
  }
  assert.equal(chTotal, 100);
});

test("N4 Audio Support Guard & Analitik Kelemahan + Achievement Engine", () => {
  const sUnsupported = assessAudioSupport({});
  assert.equal(sUnsupported.supported, false);
  assert.equal(sUnsupported.canPlay, false);
  assert.equal(sUnsupported.status, "unsupported");

  const sNoVoice = assessAudioSupport({
    speechSynthesis: { speak() {}, getVoices: () => [] },
    SpeechSynthesisUtterance: function () {}
  });
  assert.equal(sNoVoice.supported, true);
  assert.equal(sNoVoice.canPlay, false);
  assert.equal(sNoVoice.status, "no_voices");

  const sReady = assessAudioSupport({
    speechSynthesis: { speak() {}, getVoices: () => [{ name: "Google 日本語", lang: "ja-JP" }] },
    SpeechSynthesisUtterance: function () {}
  });
  assert.equal(sReady.canPlay, true);
  assert.equal(sReady.status, "ready");
  assert.equal(isFatalSpeechError("canceled"), false);
  assert.equal(isFatalSpeechError("synthesis-failed"), true);

  const prof = createEmptyProfile("u_ana", "Tester N4");
  prof.chapters["26"] = { bestPct: 60, correct: 6, total: 10, attempts: 1 };
  prof.chapters["49"] = { bestPct: 90, correct: 9, total: 10, attempts: 1 };
  prof.chapters["50"] = { bestPct: 85, correct: 17, total: 20, attempts: 1 };
  prof.choukai["26"] = { bestPct: 50, correct: 2, total: 4, attempts: 1 };
  prof.wrongBank["26"] = ["q1", "q2", "q3", "q4"];
  prof.kotoba.masteredIds = Array.from({ length: 105 }, (_, i) => `k_${i}`);
  prof.kotoba.bestStreak = 22;
  prof.history = [
    { pct: 90 }, { pct: 85 }, { pct: 80 }, { pct: 85 }, { pct: 90 },
    { pct: 60 }, { pct: 65 }, { pct: 55 }, { pct: 60 }, { pct: 65 }
  ];

  const pillars = computeN4SkillPillars(prof, { totalKotoba: 950, totalKanji: 250 });
  assert.equal(pillars.length, 6);
  assert.ok(pillars.some((x) => x.id === "choukai" && x.pct > 0));

  const weaknesses = detectN4Weaknesses(prof);
  assert.ok(weaknesses.length >= 2);
  assert.equal(weaknesses[0].bab, 26);

  const trend = computeN4Trend(prof.history);
  assert.equal(trend.direction, "up");
  assert.ok(trend.delta >= 20);

  const ach = evaluateN4Achievements(prof);
  assert.ok(ach.length >= 12);
  assert.equal(ach.find((a) => a.id === "keigo_master")?.unlocked, true);
  assert.equal(ach.find((a) => a.id === "kotoba_100")?.unlocked, true);
  assert.equal(ach.find((a) => a.id === "streak_20")?.unlocked, true);
});

test("N5 Parity Invariants: MCQ 4-opsi bebas duplikat kana/arti, anti-leak angka, Katakana blocks, & Tebak Emot", () => {
  const sameBab = [
    { id: "c1", bab: 26, kana: "みます", kanji: "見ます", romaji: "mimasu", arti: "melihat", ed: [1, 2] },
    { id: "c2", bab: 26, kana: "みます", kanji: "診ます", romaji: "mimasu", arti: "memeriksa (pasien)", ed: [1, 2] }, // same kana!
    { id: "c3", bab: 26, kana: "あいます", kanji: "会います", romaji: "aimasu", arti: "bertemu", ed: [1, 2] }
  ];
  const wider = [
    { id: "c4", bab: 27, kana: "はしります", kanji: "走ります", romaji: "hashirimasu", arti: "berlari", ed: [1, 2] },
    { id: "c5", bab: 28, kana: "えらびます", kanji: "選びます", romaji: "erabimasu", arti: "memilih", ed: [1, 2] },
    { id: "c6", bab: 29, kana: "ドア", kanji: "", romaji: "doa", arti: "pintu", ed: [1, 2] },
    { id: "c7", bab: 30, kana: "かべ", kanji: "壁", romaji: "kabe", arti: "dinding", ed: [1, 2] }
  ];

  // 4 options strictly unique in id, arti, and kana
  const optRes = buildKotobaMcqOptions(sameBab[0], sameBab, wider, { dir: "id2jp" });
  assert.equal(optRes.options.length, 4);
  assert.equal(isKotobaMcqOptionsValidForCard(optRes.options, optRes.answer, sameBab[0]), true);
  assert.equal(optRes.options.some((o) => o.id === "c2"), false, "Kana duplikat 'みます' wajib disaring di mode ketat");

  // Numeric kanji anti-leak
  assert.equal(shouldShowKotobaQuizKanji({ kanji: "２日", kana: "ふつか" }), false);
  assert.equal(shouldShowKotobaQuizKanji({ kanji: "2回", kana: "にかい" }), false);
  assert.equal(shouldShowKotobaQuizKanji({ kanji: "見ます", kana: "みます" }), true);

  // Emoji gating: recall & final never leak emoji, emoji dir always shows
  assert.equal(shouldShowKotobaPromptEmoji({ scope: "bab", mode: "recall", dir: "id2jp", quizEmojiOnId2Jp: true }), false);
  assert.equal(shouldShowKotobaPromptEmoji({ scope: "all", mode: "mcq", dir: "id2jp", quizEmojiOnId2Jp: true }), false);
  assert.equal(shouldShowKotobaPromptEmoji({ scope: "bab", mode: "mcq", dir: "emoji", quizEmojiOnId2Jp: false }), true);

  // Katakana blocks never leak Hiragana distractors
  const kataCard = { id: "k_pass", bab: 28, kana: "パスポート", kanji: "", arti: "paspor", ed: [2] };
  const kataBlocks = buildKotobaKanaBlocks(kataCard, [...sameBab, ...wider]);
  const kataDistractors = kataBlocks.blocks.filter((b) => !b.isTarget);
  assert.ok(kataDistractors.length >= 2);
  assert.equal(
    kataDistractors.every((b) => /^[\u30a0-\u30ffー]+$/.test(b.text)),
    true,
    "Kata Katakana hanya boleh mendapat blok pengecoh Katakana"
  );

  // Emoji quiz builder
  const emojiQs = buildKotobaQuizQuestions([...sameBab, ...wider], { count: 4, mode: "mcq", dir: "emoji", distractorPool: wider });
  assert.ok(emojiQs.length > 0);
  assert.equal(emojiQs[0].dir, "emoji");
  assert.equal(emojiQs[0].qKind, "emoji");
  assert.equal(emojiQs[0].options.length, 4);
  assert.equal(sanitizeKotobaRecallCount("all"), "all");
  assert.equal(sanitizeKotobaRecallCount(99), 50);
});

test("N5 Parity Invariants: Round-Robin 0/N -> Ronde 2 (Kotoba & Bank), 8 Recall Achievements, & Kanji 4 Mode + kanjiRead", () => {
  const pool = [
    { id: "w1", bab: 26, kana: "あ", arti: "a", ed: [2] },
    { id: "w2", bab: 26, kana: "い", arti: "i", ed: [2] },
    { id: "w3", bab: 26, kana: "う", arti: "u", ed: [2] },
    { id: "w4", bab: 26, kana: "え", arti: "e", ed: [2] }
  ];
  const seenMap = { w1: 1, w2: 1 };
  const ordered = orderKotobaLeastSeen(pool, seenMap);
  assert.deepEqual(new Set(ordered.slice(0, 2).map((x) => x.id)), new Set(["w3", "w4"]));
  const sum1 = summarizeSeenCounts(pool, seenMap);
  assert.equal(sum1.currentRound, 1);
  assert.equal(sum1.remainingInRound, 2);

  // Once w3 and w4 are seen 1x, round advances to 2 and w1/w2 (seen 1x vs 2x) rotate first
  const seenRound2 = { w1: 1, w2: 1, w3: 2, w4: 2 };
  const sum2 = summarizeSeenCounts(pool, seenRound2);
  assert.equal(sum2.currentRound, 2);
  assert.equal(sum2.remainingInRound, 2);
  const ord2 = orderSeenLeastFirst(pool, seenRound2);
  assert.deepEqual(new Set(ord2.slice(0, 2).map((x) => x.id)), new Set(["w1", "w2"]));
  assert.match(buildRepeatNotice({ seenBefore: 1, roundNumber: 2 }), /Ronde 2/);
  assert.match(buildRepeatNotice({ isRetry: true }), /Ulang Otomatis/);

  // Bank & Final Exam Round-Robin with seenBankCounts
  const bankPool = pool.map((w, idx) => ({
    id: `bq_${idx + 1}`,
    bab: 26,
    ed: [2],
    prompt: `P${idx}`,
    options: [{ jp: "A" }, { jp: "B" }, { jp: "C" }, { jp: "D" }],
    answer: 0
  }));
  const bankSampled = sampleChapterQuizQuestions(bankPool, { bq_1: 2, bq_2: 2, bq_3: 1, bq_4: 1 }, 2, { shuffle: true });
  assert.deepEqual(new Set(bankSampled.map((q) => q.id)), new Set(["bq_3", "bq_4"]));
  const feSampled = buildFinalExamQuestions([26], 2, { 26: bankPool }, { seenBankCountsByBab: { 26: { bq_1: 2, bq_2: 2, bq_3: 0, bq_4: 0 } } });
  assert.deepEqual(new Set(feSampled.map((q) => q.id)), new Set(["bq_3", "bq_4"]));

  // Store prefs + backfill seenBankIds -> seenBankCounts
  const mem = createMemoryStorage();
  const store = loadProfileStore(mem);
  const prof = store.profiles[store.activeId];
  assert.equal(typeof prof.kotoba.seenCounts, "object");
  assert.ok(Array.isArray(prof.kotoba.recallMasteredIds));
  assert.equal(typeof prof.kanjiRead, "object");
  const imp = validateImportPayload({
    app: "Minna no Nihongo II Studio",
    version: 1,
    profile: { id: "old", name: "Lama", chapters: {}, seenBankIds: { 26: ["q1", "q2"] } }
  });
  assert.equal(imp.ok, true);
  assert.equal(imp.profile.seenBankCounts["26"].q1, 1);
  assert.equal(imp.profile.seenBankCounts["26"].q2, 1);

  const prefs = loadPrefs(mem);
  assert.equal(prefs.kotobaPreferRare, true);
  assert.equal(prefs.kotobaAutoRequeue, true);
  assert.equal(prefs.kotobaRecallDir, "id2jp");
  prefs.kotobaBatchByScope = { bab_26: "5" };
  persistPrefs(mem, prefs);
  assert.equal(loadPrefs(mem).kotobaBatchByScope.bab_26, "5");
  assert.equal(incrementSeenCount(prof.kotoba.seenCounts.recall, "w1"), 1);

  // Separate 8 Recall Achievements
  const ed2All = Array.from({ length: 25 }, (_, i) => ({
    id: `r_${26 + i}`,
    bab: 26 + i,
    kana: "テスト",
    arti: "tes",
    ed: [2]
  }));
  const byBabMap = Object.fromEntries(ed2All.map((c) => [c.bab, [c]]));
  const kotobaProf = {
    recallMasteredIds: ed2All.slice(0, 12).map((c) => c.id),
    recallChapterScores: { bab_26: { bestPct: 90 }, bab_27: { bestPct: 85 }, bab_28: { bestPct: 80 }, bab_29: { bestPct: 90 }, bab_30: { bestPct: 100 } },
    recallBestStreak: 12,
    recallTotalClean: 14
  };
  const babStatus = getKotobaRecallBabStatus(26, kotobaProf, byBabMap[26]);
  assert.equal(babStatus.passed, true);
  const recAch = summarizeKotobaRecallAchievements(kotobaProf, ed2All, byBabMap);
  assert.equal(recAch.totalCount, 8);
  assert.equal(recAch.achievements.find((a) => a.id === "recall_first_10")?.unlocked, true);
  assert.equal(recAch.achievements.find((a) => a.id === "recall_streak_10")?.unlocked, true);
  assert.equal(recAch.achievements.find((a) => a.id === "recall_bab_5")?.unlocked, true);

  // Combined Kanji catalog + 4-mode deck + recordKanjiReadProgress
  const coreK = [
    { id: "k1", bab: 26, ed: [2], kanji: "見", on: "ケン", kun: "み(る)", arti: "melihat", examples: [{ jp: "見[み]ます", romaji: "mimasu", arti: "melihat" }] },
    { id: "k2", bab: 26, ed: [2], kanji: "探", on: "タン", kun: "さが(す)", arti: "mencari", examples: [{ jp: "探[さが]します", romaji: "sagashimasu", arti: "mencari" }] },
    { id: "k3", bab: 27, ed: [2], kanji: "走", on: "ソウ", kun: "はし(る)", arti: "berlari", examples: [{ jp: "走[はし]ります", romaji: "hashirimasu", arti: "berlari" }] },
    { id: "k4", bab: 27, ed: [2], kanji: "鳥", on: "チョウ", kun: "とり", arti: "burung", examples: [{ jp: "鳥[とり]", romaji: "tori", arti: "burung" }] }
  ];
  const kotobaBabs = {
    26: [{ id: "w1", bab: 26, kanji: "駐車場", kana: "ちゅうしゃじょう", romaji: "chuushajou", arti: "tempat parkir", ed: [2] }]
  };
  const catalog = buildCombinedN4KanjiCatalog(coreK, kotobaBabs);
  assert.ok(catalog.some((c) => c.kanji === "駐" && c.isCore === false));
  for (const mode of ["mix", "read", "meaning", "jukugo"]) {
    const deck = buildN4KanjiQuizDeck(catalog, catalog, mode, 4);
    assert.equal(deck.length, 4);
    assert.equal(deck.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4), true);
    if (mode !== "mix") {
      assert.equal(deck.every((q) => typeof q.explain === "string" && q.explain.length > 0), true);
      if (mode === "jukugo") {
        assert.ok(deck.some((q) => /\[[\u3040-\u309f]+\]/.test(q.explain) || /\([a-z\s-]+\)/i.test(q.explain)));
      }
      if (mode === "read" || mode === "meaning") {
        assert.ok(deck.some((q) => q.explain.includes("Contoh:") || q.explain.includes("dibaca")));
      }
    }
  }
  recordKanjiReadProgress(prof, "見", true);
  assert.equal(prof.kanjiRead["見"].mastered, false);
  recordKanjiReadProgress(prof, "見", true);
  assert.equal(prof.kanjiRead["見"].mastered, true);
});

test("Choukai Data: semua 300 soal (3 sesi x 25 bab) punya optionsRomaji valid (4 string)", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");
  const sb = { window: {} };
  vm.createContext(sb);
  for (const cFile of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
    const p = fileURLToPath(new URL(`../web/data/choukai-${cFile}.js`, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), sb);
  }
  let total = 0;
  for (let b = 26; b <= 50; b++) {
    const sessions = getSkillSessions(sb.window.MNN_N4_CHOUKAI[String(b)]);
    assert.equal(sessions.length, 3, `Bab ${b} harus punya 3 sesi Choukai`);
    for (const ses of sessions) {
      assert.equal(ses.questions.length, 4, `Bab ${b} Sesi ${ses.session} harus punya 4 soal`);
      for (const q of ses.questions) {
        total += 1;
        assert.ok(Array.isArray(q.optionsRomaji) && q.optionsRomaji.length === 4, `${q.id} wajib punya 4 optionsRomaji`);
        assert.equal(q.optionsRomaji.every((r) => typeof r === "string" && r.trim().length > 0), true);
      }
    }
  }
  assert.equal(total, 300);
});

test("3-Session Skill Helpers: getSkillSessions, recordSkillSessionScore, & backward compatibility", () => {
  const sampleEntry = {
    title: "Judul S1",
    grammarFocus: "Grammar 1",
    questions: [{ id: "q1" }, { id: "q2" }, { id: "q3" }, { id: "q4" }],
    extraSessions: [
      { session: 2, label: "Situasi Sehari-hari / Kerja", title: "Judul S2", questions: [{ id: "s2_1" }, { id: "s2_2" }, { id: "s2_3" }, { id: "s2_4" }] },
      { session: 3, label: "Tantangan Gaya Ujian", title: "Judul S3", questions: [{ id: "s3_1" }, { id: "s3_2" }, { id: "s3_3" }, { id: "s3_4" }] }
    ]
  };
  const sessions = getSkillSessions(sampleEntry);
  assert.equal(sessions.length, 3);
  assert.deepEqual(sessions.map((s) => s.session), [1, 2, 3]);

  // Backward compat: profil lama tanpa .sessions dipetakan ke Sesi 1
  const legacySaved = { correct: 3, total: 4, bestPct: 75, attempts: 1 };
  const sumLegacy = summarizeSkillBabProgress(legacySaved, sessions);
  assert.equal(sumLegacy.doneSessions, 1);
  assert.equal(sumLegacy.totalCorrect, 3);
  assert.equal(sumLegacy.totalQuestions, 12);
  assert.equal(sumLegacy.bySession["1"].bestPct, 75);
  assert.equal(sumLegacy.bySession["2"].done, false);

  // Catat Sesi 2 & Sesi 3 secara bebas (non-sequential)
  const afterS3 = recordSkillSessionScore(legacySaved, 3, 4, 4, sessions);
  assert.equal(afterS3.doneSessions, 2);
  assert.equal(afterS3.correct, 7);
  assert.equal(afterS3.total, 12);
  assert.equal(afterS3.sessions["3"].bestPct, 100);
  const afterS2 = recordSkillSessionScore(afterS3, 2, 3, 4, sessions);
  assert.equal(afterS2.doneSessions, 3);
  assert.equal(afterS2.correct, 10);
  assert.equal(afterS2.bestPct, 83);
  const sumDone = summarizeSkillBabProgress(afterS2, sessions);
  assert.equal(sumDone.isTuntas, true);
  assert.equal(sumDone.doneSessions, 3);
});

test("Milestone A (v22 / N5 v65 Parity): Timer Stopwatch/Menit Bebas, Pembahasan A/B/C/D, Core Playlist 250, & Filter Kuis Kanji Per-Bab", async () => {
  const vm = await import("node:vm");
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");

  // 1. formatExamDurationLabel
  assert.equal(formatExamDurationLabel(0), "0 detik");
  assert.equal(formatExamDurationLabel(45), "45 detik");
  assert.equal(formatExamDurationLabel(125), "2 menit 5 detik");
  assert.equal(formatExamDurationLabel(3600), "1 jam");
  assert.equal(formatExamDurationLabel(3900), "1 jam 5 menit");

  // 2. validateFinalSetup total_min (1..180) & migrasi total_60 -> total_min
  const baseSetup = sanitizeFinalSetup({ selectedBabs: [26, 27], quotaPerBab: 2, totalDesired: 4, correctionMode: "end" });
  assert.equal(validateFinalSetup({ ...baseSetup, timerMode: "total_min", totalMinutes: 1, totalMinutesInput: "1" }).valid, true);
  assert.equal(validateFinalSetup({ ...baseSetup, timerMode: "total_min", totalMinutes: 45, totalMinutesInput: "45" }).valid, true);
  assert.equal(validateFinalSetup({ ...baseSetup, timerMode: "total_min", totalMinutes: 180, totalMinutesInput: "180" }).valid, true);
  assert.equal(validateFinalSetup({ ...baseSetup, timerMode: "total_min", totalMinutes: 0, totalMinutesInput: "0" }).valid, false);
  assert.equal(validateFinalSetup({ ...baseSetup, timerMode: "total_min", totalMinutes: 181, totalMinutesInput: "181" }).valid, false);
  assert.equal(validateFinalSetup({ ...baseSetup, timerMode: "total_min", totalMinutes: NaN, totalMinutesInput: "abc" }).valid, false);

  const migrated = validateFinalSetup({ ...baseSetup, timerMode: "total_60" });
  assert.equal(migrated.valid, true);
  assert.equal(migrated.normalized.timerMode, "total_min");
  assert.equal(migrated.normalized.totalMinutes, 60);
  const sanitizedMigrated = sanitizeFinalSetup({ timerMode: "total_60" });
  assert.equal(sanitizedMigrated.timerMode, "total_min");
  assert.equal(sanitizedMigrated.totalMinutes, 60);

  // 3. renderOptionBreakdownHtml supports optionsRomaji (Choukai) & showRomaji toggle
  const chBrkOn = renderOptionBreakdownHtml(
    {
      options: ["駅", "銀行"],
      optionsRomaji: ["eki", "ginkou"],
      optionsId: ["stasiun", "bank"],
      answer: 1,
      optionExplains: ["Bukan stasiun.", "Benar bank."]
    },
    0,
    { showRomaji: true, showOptionId: true }
  );
  assert.match(chBrkOn, /\(eki\)/);
  assert.match(chBrkOn, /\(ginkou\)/);
  assert.match(chBrkOn, /stasiun/);
  assert.match(chBrkOn, /is-picked-wrong/);
  assert.match(chBrkOn, /is-correct/);
  const chBrkOff = renderOptionBreakdownHtml(
    {
      options: ["駅", "銀行"],
      optionsRomaji: ["eki", "ginkou"],
      answer: 1,
      optionExplains: ["A", "B"]
    },
    0,
    { showRomaji: false, showOptionId: false }
  );
  assert.doesNotMatch(chBrkOff, /\(eki\)/);

  // 4. buildCoreN4KanjiWritePlaylist & filterN4KanjiQuizPool on real N4 data
  const sb = { window: {} };
  for (const blk of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
    vm.runInNewContext(fs.readFileSync(fileURLToPath(new URL(`../web/data/kanji-${blk}.js`, import.meta.url)), "utf8"), sb);
    vm.runInNewContext(fs.readFileSync(fileURLToPath(new URL(`../web/data/kotoba-${blk}.js`, import.meta.url)), "utf8"), sb);
  }
  vm.runInNewContext(fs.readFileSync(fileURLToPath(new URL("../web/data/kanji-strokes-n4.js", import.meta.url)), "utf8"), sb);
  const coreRaw = sb.window.MNN_N4_KANJI || [];
  const strokes = sb.window.MNN_N4_KANJI_STROKES || {};
  const kotobaByBab = sb.window.MNN_N4_KOTOBA || {};
  const combined = buildCombinedN4KanjiCatalog(coreRaw, kotobaByBab);

  const corePlaylist250 = buildCoreN4KanjiWritePlaylist(tagCoreN4KanjiEntries(coreRaw), "all", strokes);
  assert.equal(corePlaylist250.length, 250);
  assert.equal(corePlaylist250.filter((k) => !k.isCore || k.priority !== "core").length, 0);
  for (let b = 26; b <= 50; b++) {
    const babList = buildCoreN4KanjiWritePlaylist(tagCoreN4KanjiEntries(coreRaw), b, strokes);
    assert.equal(babList.length, 10, `Core playlist Bab ${b} harus tepat 10 kanji`);
    assert.equal(babList.every((k) => Number(k.bab) === b && k.isCore), true);
  }
  const coreUniqueFromCombined = buildCoreN4KanjiWritePlaylist(combined, "all", strokes);
  assert.equal(coreUniqueFromCombined.length, 231);
  assert.equal(coreUniqueFromCombined.every((k) => k.isCore === true), true);

  // filterN4KanjiQuizPool: core / all / custom x all / 26..50
  const quizCoreAll = filterN4KanjiQuizPool(combined, { scope: "core", babFilter: "all" });
  assert.equal(quizCoreAll.every((k) => k.isCore === true), true);
  const quizCore26 = filterN4KanjiQuizPool(combined, { scope: "core", babFilter: 26 });
  assert.ok(quizCore26.length >= 10);
  assert.equal(quizCore26.every((k) => k.isCore === true && (k.babs.includes(26) || k.bab === 26)), true);
  const quizAll30 = filterN4KanjiQuizPool(combined, { scope: "all", babFilter: 30 });
  assert.ok(quizAll30.length >= 10);
  assert.equal(quizAll30.every((k) => k.babs.includes(30) || k.bab === 30), true);
  const pickedTwo = [coreRaw[0].kanji, coreRaw[1].kanji];
  const quizCustom = filterN4KanjiQuizPool(combined, { scope: "custom", babFilter: "all", selectedChars: pickedTwo });
  assert.equal(quizCustom.length, 2);

  // 5. Enriched 250 Core Kanji N4: cat valid, >= 2 contoh unik, & preservasi cat/coreBabCount di katalog gabungan
  const validCats = new Set(["kerja", "benda", "sifat", "lain"]);
  assert.equal(coreRaw.length, 250);
  for (const k of coreRaw) {
    assert.ok(validCats.has(k.cat), `${k.id} (${k.kanji}) wajib punya cat valid, dapat: ${k.cat}`);
    assert.ok(Array.isArray(k.examples) && k.examples.length >= 2, `${k.id} (${k.kanji}) wajib punya >= 2 contoh`);
    assert.equal(new Set(k.examples.map((e) => e.jp)).size, k.examples.length, `${k.id} (${k.kanji}) contoh duplikat`);
  }
  const coreCatalogItems = combined.filter((k) => k.isCore);
  assert.ok(coreCatalogItems.every((k) => validCats.has(k.cat) && k.coreBabCount >= 1));
  assert.ok(coreCatalogItems.some((k) => k.coreBabCount > 1), "Wajib ada kanji lintas-bab dengan coreBabCount > 1");
  const todokuEntry = coreRaw.find((k) => k.id === "kn4_36_1");
  assert.equal(todokuEntry?.on, "", "届 (Bab 36) tidak punya on'yomi Joyo umum (harus kosong seperti Bab 48)");
});

test("Angsuran #1: Keteraturan (ordered vs shuffle), Uji Tulis Terkunci anti-bocor, Mastered <=1 salah, & Core Only", () => {
  // 1. buildLoopedDeck ordered vs shuffle
  const seqItems = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];
  const ordered2x = buildLoopedDeck(seqItems, 2, { order: "ordered" });
  assert.deepEqual(
    ordered2x.map((x) => x.id),
    [1, 2, 3, 4, 1, 2, 3, 4],
    "Mode ordered wajib menjaga urutan persis di setiap putaran"
  );
  assert.deepEqual(
    ordered2x.map((x) => x._loopRound),
    [1, 1, 1, 1, 2, 2, 2, 2]
  );

  // 2. maskKanjiExampleForTest bebas kanji target & bebas bracket markup
  const masked1 = maskKanjiExampleForTest(
    { jp: "届[とど]けます", romaji: "todokemasu", arti: "mengantarkan" },
    "届"
  );
  assert.equal(masked1.maskedJp.includes("届"), false);
  assert.equal(/\[|\]/.test(masked1.maskedJp), false);
  assert.equal(masked1.maskedJp, "＿けます");
  assert.equal(masked1.reading, "とどけます");
  assert.equal(masked1.arti, "mengantarkan");

  const masked2 = maskKanjiExampleForTest(
    { jp: "{出発|しゅっぱつ}します", romaji: "shuppatsu shimasu", arti: "berangkat" },
    "発"
  );
  assert.equal(masked2.maskedJp, "出＿します");
  assert.equal(masked2.reading, "しゅっぱつします");

  // 3. recordKanjiWriteProgress threshold ketat <= 1 salah (setara N5)
  const prof = createEmptyProfile("p_kw_strict", "Tester", "teman");
  const r2 = recordKanjiWriteProgress(prof, "届", 2);
  assert.equal(r2.mastered, false, "Salah 2× belum dianggap mastered (wajib <=1)");
  const r1 = recordKanjiWriteProgress(prof, "届", 1);
  assert.equal(r1.mastered, true, "Salah 1× wajib dianggap mastered");
  assert.equal(r1.bestMistakes, 1);

  // 4. tagCoreN4KanjiEntries coreBabCount & matchesN4KanjiCategory
  const tagged = tagCoreN4KanjiEntries([
    { id: "t1", bab: 28, kanji: "届", on: "", kun: "とど(ける)", arti: "mengirim", cat: "kerja", examples: [{ jp: "届[とど]けます", arti: "mengirim" }] },
    { id: "t2", bab: 26, kanji: "貯", on: "チョ", kun: "", arti: "menabung", cat: "kerja", examples: [{ jp: "貯金[ちょきん]", arti: "tabungan" }] },
    { id: "t3", bab: 30, kanji: "具", on: "グ", kun: "", arti: "alat", cat: "benda", examples: [{ jp: "道具[どうぐ]", arti: "alat" }] },
    { id: "t4", bab: 42, kanji: "具", on: "グ", kun: "", arti: "bahan/alat", cat: "benda", examples: [{ jp: "家具[かぐ]", arti: "perabot" }] },
    { id: "t5", bab: 32, kanji: "熱", on: "ネツ", kun: "あつ(い)", arti: "panas", cat: "sifat", examples: [{ jp: "熱[あつ]い", arti: "panas" }] }
  ]);
  assert.equal(tagged.find((k) => k.id === "t3").coreBabCount, 2);
  assert.equal(tagged.find((k) => k.id === "t1").coreBabCount, 1);
  assert.equal(matchesN4KanjiCategory(tagged[0], "kerja"), true);
  assert.equal(matchesN4KanjiCategory(tagged[0], "benda"), false);
  assert.equal(matchesN4KanjiCategory(tagged[1], "on_only"), true);
  assert.equal(matchesN4KanjiCategory(tagged[0], "on_only"), false);
  assert.equal(matchesN4KanjiCategory(tagged[2], "lintas_bab"), true);
  assert.equal(matchesN4KanjiCategory(tagged[0], "lintas_bab"), false);

  // 5. buildN4KanjiQuizDeck ordered, pool_first, & locked mode
  const quizDeck = buildN4KanjiQuizDeck(tagged, tagged, "mix", 5, {
    order: "ordered",
    distractorMode: "pool_first",
    practiceMode: "locked"
  });
  assert.equal(quizDeck.length, 4);
  assert.deepEqual(
    quizDeck.map((q) => q.bab),
    [26, 28, 30, 32],
    "Mode ordered wajib mengurutkan soal unik Bab 26 -> 32"
  );
  for (const q of quizDeck) {
    assert.equal(q.practiceMode, "locked");
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.text)).size, 4);
  }
});

test("Angsuran #2: Isian Murni/Campur, Mastery Retry 2x, Per-Word Kotoba Grouping, & Zero Duplikasi", () => {
  // 1. evaluateMasteryRetry: salah -> wrong_retry -> 1/2 confirm_retry -> 2/2 graduated
  const rMap = {};
  const s0 = evaluateMasteryRetry(rMap, "届:read", true, { needClean: 2, maxRequeues: 5 });
  assert.equal(s0.stage, "first_try_ok");
  assert.equal(s0.shouldRequeue, false);

  const s1 = evaluateMasteryRetry(rMap, "発:read", false, { needClean: 2, maxRequeues: 5 });
  assert.equal(s1.stage, "wrong_retry");
  assert.equal(s1.shouldRequeue, true);
  assert.equal(s1.gap, 2);

  const s2 = evaluateMasteryRetry(rMap, "発:read", true, { needClean: 2, maxRequeues: 5 });
  assert.equal(s2.stage, "confirm_retry");
  assert.equal(s2.shouldRequeue, true);
  assert.equal(s2.cleanCount, 1);

  const s3 = evaluateMasteryRetry(rMap, "発:read", true, { needClean: 2, maxRequeues: 5 });
  assert.equal(s3.stage, "graduated");
  assert.equal(s3.shouldRequeue, false);
  assert.equal(rMap["発:read"].masteredAfterWrong, true);

  // maxRequeues cap
  const capMap = {};
  for (let i = 0; i < 2; i++) evaluateMasteryRetry(capMap, "cap:1", false, { maxRequeues: 2 });
  const capped = evaluateMasteryRetry(capMap, "cap:1", false, { maxRequeues: 2 });
  assert.equal(capped.stage, "capped");
  assert.equal(capped.shouldRequeue, false);

  // 2. queueRequeueItem anti-duplikat
  const qArr = [{ itemKey: "発:read" }, { itemKey: "出:read" }, { itemKey: "届:read" }];
  queueRequeueItem(qArr, 0, { itemKey: "発:read" }, 2);
  queueRequeueItem(qArr, 0, { itemKey: "発:read" }, 2);
  assert.equal(qArr.filter((x) => x._requeued && x.itemKey === "発:read").length, 1, "Tidak boleh menumpuk duplikat _requeued");

  // 3. extractKanjiAcceptedReadings & isN4KanjiQuizInputCorrect
  const acc = extractKanjiAcceptedReadings({ on: "トド", kun: "とど(く)・とど(ける)", primaryReading: "とどく" });
  assert.ok(acc.includes("とど") && acc.includes("とどく") && acc.includes("とどける"));
  assert.equal(isN4KanjiQuizInputCorrect({ mode: "read", acceptedReadings: acc }, "todoku"), true);
  assert.equal(isN4KanjiQuizInputCorrect({ mode: "read", acceptedReadings: acc }, "とどける"), true);
  assert.equal(isN4KanjiQuizInputCorrect({ mode: "read", acceptedReadings: acc }, "トドク"), true);
  assert.equal(isN4KanjiQuizInputCorrect({ mode: "read", acceptedReadings: acc }, "たべる"), false);
  assert.equal(isN4KanjiQuizInputCorrect({ mode: "meaning", meaningRaw: "mengantarkan, melapor" }, "mengantarkan"), true);
  assert.equal(isN4KanjiQuizInputCorrect({ mode: "meaning", meaningRaw: "mengantarkan, melapor" }, "tidur"), false);

  // 4. buildN4KanjiQuizDeck zero-duplikasi karakter + answerFormat input/mix
  const dupPool = [
    { id: "d1", bab: 26, kanji: "具", on: "グ", kun: "", arti: "alat", examples: [{ jp: "道具[どうぐ]", arti: "alat" }] },
    { id: "d2", bab: 42, kanji: "具", on: "グ", kun: "", arti: "perabot", examples: [{ jp: "家具[かぐ]", arti: "perabot" }] },
    { id: "d3", bab: 28, kanji: "届", on: "", kun: "とど(ける)", arti: "mengantarkan", examples: [{ jp: "届[とど]けます", arti: "mengantarkan" }] },
    { id: "d4", bab: 31, kanji: "発", on: "ハツ", kun: "", arti: "berangkat", examples: [{ jp: "出発[しゅっぱつ]", arti: "berangkat" }] },
    { id: "d5", bab: 32, kanji: "熱", on: "ネツ", kun: "あつ(い)", arti: "panas", examples: [{ jp: "熱[あつ]い", arti: "panas" }] }
  ];
  const mixDeck = buildN4KanjiQuizDeck(dupPool, dupPool, "mix", "all", { order: "ordered", answerFormat: "mix" });
  assert.equal(mixDeck.length, 4, "具 duplikat wajib dideduplikasi sehingga hanya 4 soal unik");
  assert.equal(new Set(mixDeck.map((q) => q.kanji)).size, 4);
  assert.deepEqual(mixDeck.map((q) => q.qFormat), ["mcq", "input", "mcq", "input"]);
  assert.ok(mixDeck.every((q) => typeof q.itemKey === "string" && q.displayAnswer));

  const inpDeck = buildN4KanjiQuizDeck(dupPool, dupPool, "read", 2, { answerFormat: "input" });
  assert.ok(inpDeck.every((q) => q.qFormat === "input" && Array.isArray(q.acceptedReadings) && q.acceptedReadings.length > 0));

  // 5. buildKotobaKanjiWriteWordGroups & extractUniqueWriteItemsFromWordGroups zero-duplikasi
  const sampleWords = [
    { id: "w1", bab: 31, kanji: "出発[しゅっぱつ]します", kana: "しゅっぱつします", romaji: "shuppatsu shimasu", arti: "berangkat" },
    { id: "w1", bab: 31, kanji: "出発[しゅっぱつ]します", kana: "しゅっぱつします", romaji: "shuppatsu shimasu", arti: "berangkat" },
    { id: "w2", bab: 31, kanji: "発表[はっぴょう]します", kana: "はっぴょうします", romaji: "happyou shimasu", arti: "mengumumkan" }
  ];
  const groups = buildKotobaKanjiWriteWordGroups(sampleWords);
  assert.equal(groups.length, 2, "Kata duplikat wajib dideduplikasi");
  const flatUnique = extractUniqueWriteItemsFromWordGroups(groups);
  assert.deepEqual(flatUnique.map((x) => x.kanji), ["出", "発", "表"], "Karakter 発 tidak boleh duplikat di deck tulis");
});

test("Angsuran #3: Master Rumus Cepat N4 (6 tabel, 100% furigana, filter) & PWA/Apple Touch PNG Icons", async () => {
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");

  // 1. MASTER_RUMUS_N4: 6 tabel, zero bare kanji, zero Vます/Vて
  assert.equal(MASTER_RUMUS_N4.tables.length, 6);
  const checkNoBare = (lbl, txt) => {
    const rest = String(txt || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bad, `${lbl}: kanji tanpa furigana -> ${bad ? [...new Set(bad)].join(", ") : ""}`);
    assert.doesNotMatch(String(txt || ""), /Vます|Vて/, `${lbl}: tidak boleh ada singkatan Vます/Vて`);
  };
  checkNoBare("takeaway", MASTER_RUMUS_N4.takeaway);
  for (const [ti, tbl] of MASTER_RUMUS_N4.tables.entries()) {
    checkNoBare(`tbl[${ti}].heading`, tbl.heading);
    for (const [hi, h] of tbl.headers.entries()) checkNoBare(`tbl[${ti}].headers[${hi}]`, h);
    for (const [ri, row] of tbl.rows.entries()) {
      for (const [ci, cell] of row.entries()) checkNoBare(`tbl[${ti}].rows[${ri}][${ci}]`, cell);
    }
  }

  // 2. filterMasterRumusTables
  assert.equal(filterMasterRumusTables(MASTER_RUMUS_N4, { tableIdx: "all", query: "" }).length, 6);
  const onlyKeigo = filterMasterRumusTables(MASTER_RUMUS_N4, { tableIdx: 1 });
  assert.equal(onlyKeigo.length, 1);
  assert.match(onlyKeigo[0].heading, /敬語/);
  const byQuery = filterMasterRumusTables(MASTER_RUMUS_N4, { query: "ばかり" });
  assert.ok(byQuery.length >= 1 && byQuery.every((t) => t.rows.length >= 1));

  // 3. PNG icons header + exact IHDR dimensions
  const expectedIcons = [
    ["apple-touch-icon.png", 180, 180],
    ["icon-192.png", 192, 192],
    ["icon-512.png", 512, 512],
    ["icon-maskable-512.png", 512, 512]
  ];
  const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const [name, w, h] of expectedIcons) {
    const p = fileURLToPath(new URL(`../web/icons/${name}`, import.meta.url));
    const buf = fs.readFileSync(p);
    assert.ok(buf.subarray(0, 8).equals(pngSig), `${name} wajib PNG valid`);
    assert.equal(buf.readUInt32BE(16), w, `${name} lebar wajib ${w}`);
    assert.equal(buf.readUInt32BE(20), h, `${name} tinggi wajib ${h}`);
  }

  // 4. HTML apple-touch-icon, manifests, & sw.js precache
  for (const rel of ["../web/index.html", "../web/mobile/index.html", "../web/mobile/ujian-akhir/index.html", "../web/jft/index.html"]) {
    const html = fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");
    assert.match(html, /apple-touch-icon\.png/, `${rel} wajib memuat apple-touch-icon.png`);
  }
  for (const rel of ["../web/manifest.webmanifest", "../web/mobile/manifest.webmanifest"]) {
    const man = JSON.parse(fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8"));
    const srcs = (man.icons || []).map((i) => i.src);
    assert.ok(srcs.some((s) => s.includes("icon-192.png")));
    assert.ok(srcs.some((s) => s.includes("icon-512.png")));
    assert.ok(srcs.some((s) => s.includes("icon-maskable-512.png")));
  }
  const swSrc = fs.readFileSync(fileURLToPath(new URL("../web/sw.js", import.meta.url)), "utf8");
  for (const token of ["apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "master-rumus-n4.js"]) {
    assert.ok(swSrc.includes(token), `sw.js wajib precache ${token}`);
  }
});

test("Kurasi Emoji Kotoba N4: 1.036 entri terisi semua & 0 duplikat emoji per bab (Bab 26–50)", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");

  const files = [
    "../web/data/kotoba-26-30.js",
    "../web/data/kotoba-31-35.js",
    "../web/data/kotoba-36-40.js",
    "../web/data/kotoba-41-45.js",
    "../web/data/kotoba-46-50.js",
    "../web/data/kotoba-tambahan-42-46.js",
    "../web/data/kotoba-tambahan-47-50.js"
  ];
  const sandbox = { window: {} };
  for (const rel of files) {
    const p = fileURLToPath(new URL(rel, import.meta.url));
    vm.runInNewContext(fs.readFileSync(p, "utf8"), sandbox, { filename: rel });
  }
  const map = sandbox.window.MNN_N4_KOTOBA;
  assert.ok(map && typeof map === "object", "MNN_N4_KOTOBA wajib tersedia");

  let total = 0;
  const missing = [];
  const dupes = [];
  for (let b = 26; b <= 50; b++) {
    const list = map[String(b)] || [];
    assert.ok(list.length > 0, `Kotoba Bab ${b} tidak boleh kosong`);
    const seen = new Map();
    for (const item of list) {
      total += 1;
      const em = typeof item.emoji === "string" ? item.emoji.trim() : "";
      if (!em) {
        missing.push(`${b}:${item.id}`);
        continue;
      }
      if (seen.has(em)) {
        dupes.push(`Bab ${b} ${em}: ${seen.get(em)} & ${item.id}`);
      } else {
        seen.set(em, item.id);
      }
    }
  }
  assert.equal(total, 1036, `Total entri kotoba N4 wajib 1036, dapat ${total}`);
  assert.deepEqual(missing, [], `Entri tanpa emoji: ${missing.join(", ")}`);
  assert.deepEqual(dupes, [], `Duplikat emoji dalam satu bab: ${dupes.join("; ")}`);
});

test("Lab Konjugasi N4 Upgrade: formulaTable tertata, 3 contoh/item, fix ukemi #0, furigana 100%, & bab valid", () => {
  assert.equal(N4_CONJUGATION_LABS.length, 7);
  const checkNoBareAndNoAbbr = (label, text) => {
    const raw = String(text || "");
    const rest = raw.replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bad, `${label}: kanji tanpa furigana -> ${bad ? [...new Set(bad)].join(", ") : ""}`);
    assert.doesNotMatch(raw, /Vます|V-ます|V-辞書形|Vて/, `${label}: tidak boleh ada singkatan Vます/V-ます/V-辞書形/Vて`);
  };

  for (const lab of N4_CONJUGATION_LABS) {
    checkNoBareAndNoAbbr(`lab.${lab.id}.title`, lab.title);
    checkNoBareAndNoAbbr(`lab.${lab.id}.badge`, lab.badge);
    checkNoBareAndNoAbbr(`lab.${lab.id}.summary`, lab.summary);
    assert.ok(Array.isArray(lab.formulaTable) && lab.formulaTable.length >= 4, `lab.${lab.id} wajib punya >=4 baris formulaTable`);
    lab.formulaTable.forEach((row, ri) => {
      assert.ok(row.group && row.rule && row.example, `lab.${lab.id}.formulaTable[${ri}] wajib lengkap`);
      checkNoBareAndNoAbbr(`lab.${lab.id}.formulaTable[${ri}].group`, row.group);
      checkNoBareAndNoAbbr(`lab.${lab.id}.formulaTable[${ri}].rule`, row.rule);
      checkNoBareAndNoAbbr(`lab.${lab.id}.formulaTable[${ri}].example`, row.example);
      checkNoBareAndNoAbbr(`lab.${lab.id}.formulaTable[${ri}].trap`, row.trap);
    });
    assert.equal(lab.items.length, 8, `lab.${lab.id} wajib punya 8 item`);
    lab.items.forEach((item, ii) => {
      checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].masu`, item.masu);
      checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].targetForm`, item.targetForm);
      checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].ruleNote`, item.ruleNote);
      assert.ok(item.changeRule?.step && item.changeRule?.from && item.changeRule?.to, `lab.${lab.id}.items[${ii}].changeRule wajib lengkap`);
      checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].changeRule.step`, item.changeRule.step);
      checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].changeRule.from`, item.changeRule.from);
      checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].changeRule.to`, item.changeRule.to);
      assert.equal(item.derived.length, 3, `lab.${lab.id}.items[${ii}] wajib punya tepat 3 contoh derived`);
      item.derived.forEach((ex, ei) => {
        assert.ok(ex.label && ex.jp && ex.romaji && ex.id, `lab.${lab.id}.items[${ii}].derived[${ei}] wajib lengkap`);
        checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].derived[${ei}].label`, ex.label);
        checkNoBareAndNoAbbr(`lab.${lab.id}.items[${ii}].derived[${ei}].jp`, ex.jp);
      });
    });
  }

  const ukemi = N4_CONJUGATION_LABS.find((l) => l.id === "ukemi");
  assert.equal(ukemi.items[0].masu, "踏[ふ]みます");

  const pool = buildConjugationDrillPool([]);
  assert.equal(pool.length, 56);
  for (const entry of pool) {
    assert.ok(Number.isInteger(entry.bab) && entry.bab >= 26 && entry.bab <= 50, `entry.bab invalid: ${entry.bab}`);
    const q = buildConjugationDrillQuestion(entry, pool, { hideClue: true });
    assert.doesNotMatch(`${q.prompt} ${q.sub} ${q.quickAnswer}`, /undefined/);
  }
});

test("5 Fitur Umum Esensial N5 -> N4: theme-color, status bar, Exit Modal, shortcuts, Mobile Backup & Swipe", async () => {
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const desktopHtml = readRel("../web/index.html");
  assert.match(desktopHtml, /apple-mobile-web-app-status-bar-style/);
  assert.match(desktopHtml, /exitExamModalBackdrop/);

  for (const rel of [
    "../web/core/theme-boot.js",
    "../web/app.js",
    "../web/mobile/mobile.js",
    "../web/jft/jft.js",
    "../web/mobile/ujian-akhir/ujian-akhir.js"
  ]) {
    assert.match(readRel(rel), /meta\[name="theme-color"\]/, `${rel} wajib sinkronisasi meta[name="theme-color"]`);
  }

  const appSrc = readDesktopSrc();
  assert.equal(appSrc.includes("window.confirm("), false, "app.js tidak boleh memakai window.confirm()");
  assert.match(appSrc, /openExitExamModal/);
  assert.match(appSrc, /e\.key === " "/);
  assert.match(appSrc, /\["1", "2", "3", "4"\]\.includes\(e\.key\)/);
  assert.match(appSrc, /btnNextLabDrill/);
  assert.match(appSrc, /data-ref-quiz-next/);

  const mobSrc = readRel("../web/mobile/mobile.js");
  for (const token of [
    "buildProfileBackupJson",
    "validateImportPayload",
    "btnMobExportJson",
    "mImportJsonInput",
    "attachMobileFlashSwipe",
    "m-stamp-ok"
  ]) {
    assert.ok(mobSrc.includes(token), `mobile.js wajib memuat ${token}`);
  }
  assert.equal(mobSrc.includes("Situasi: ${sitDone}/10"), false, "mobile.js tidak boleh hardcode /10 untuk Situasi Kaiwa");
  assert.match(readRel("../web/jft/index.html"), /apple-mobile-web-app-status-bar-style/);

  const vm = await import("node:vm");
  const refSb = { window: {} };
  vm.runInNewContext(readRel("../web/data/referensi-n4.js"), refSb);
  const konjMod = (refSb.window.MNN_N4_REFERENCES || []).find((r) => r.id === "mnn2_adverbia_dan_konjungsi");
  assert.ok(konjMod && konjMod.items.length === 35);
  konjMod.items.forEach((it, i) => {
    assert.match(it.note || "", /「.+」/, `mnn2_adverbia_dan_konjungsi item #${i} (${it.jp}) wajib memuat contoh kalimat 「...」`);
  });

  // Hotfix v29 anti-regression: openView tidak boleh rekursi tak terbatas & sidebar desktop lebar + tidak memotong Bab 50
  assert.equal(
    appSrc.includes("if (!guardLeaveFinalExam(() => openView("),
    false,
    "openView tidak boleh memanggil guardLeaveFinalExam(() => openView(...)) saat !isFinalExamInProgress() (infinite recursion)"
  );
  assert.match(appSrc, /function openView[\s\S]{0,140}if \(isFinalExamInProgress\(\)\)/);
  assert.match(appSrc, /function syncTopbarHeight\(/);
  const cssSrc = readRel("../web/styles.css");
  assert.match(cssSrc, /--sidebar-w:\s*352px/);
  assert.match(cssSrc, /calc\(100dvh - var\(--topbar-h\)\)/);
  assert.match(cssSrc, /padding:\s*16px 16px 88px/);
});

test("Irodori A2 Tiket 01: Meta 147 Can-do (69+78), 0 bare kanji, audio kana murni, 4 mode baca & storage terisolasi", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const sb = { window: {} };
  vm.createContext(sb);
  for (const rel of [
    "../web/irodori/data/irodori-meta.js",
    "../web/irodori/data/irodori-pocket.js",
    "../web/irodori/data/irodori-emoji.js",
    "../web/irodori/irodori-audio.js",
    "../web/irodori/irodori-tools.js"
  ]) {
    vm.runInContext(readRel(rel), sb, { filename: rel });
  }

  const meta = sb.window.MNN_IRODORI_A2_META;
  const pocket = sb.window.MNN_IRODORI_A2_POCKET;
  const T = sb.window.MNN_IRODORI_TOOLS;
  const A = sb.window.MNN_IRODORI_AUDIO;

  assert.equal(meta.storageKey, "mnn_n4_irodori_a2_v1");
  assert.equal(T.STORAGE_KEY, "mnn_n4_irodori_a2_v1");
  assert.equal(meta.volumes.s1.topics.length, 9);
  assert.equal(meta.volumes.s1.lessons.length, 18);
  assert.equal(meta.volumes.s1.candos.length, 69);
  assert.equal(meta.volumes.s2.topics.length, 9);
  assert.equal(meta.volumes.s2.lessons.length, 18);
  assert.equal(meta.volumes.s2.candos.length, 78);
  assert.equal(meta.totalCandos, 147);

  const checkJp = (lbl, s) => {
    const rest = String(s || "").replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bare = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bare, `${lbl}: kanji tanpa furigana -> ${bare ? [...new Set(bare)].join(", ") : ""}`);
  };
  const checkAudio = (lbl, s) => {
    const raw = String(s || "");
    assert.equal(/[\u4e00-\u9faf々ヶ[\]]/.test(raw), false, `${lbl}: audio wajib 100% kana murni -> ${raw}`);
  };

  for (const vKey of ["s1", "s2"]) {
    const vmData = meta.volumes[vKey];
    vmData.topics.forEach((t) => checkJp(`${vKey}.topic.${t.id}`, t.titleJp));
    vmData.lessons.forEach((l) => checkJp(`${vKey}.lesson.${l.num}`, l.titleJp));
    vmData.candos.forEach((c) => {
      checkJp(`${vKey}.cando.${c.no}.act`, c.activityTitleJp);
      checkJp(`${vKey}.cando.${c.no}.title`, c.titleJp);
      checkAudio(`${vKey}.cando.${c.no}.audio`, c.audio);
    });
  }
  pocket.emergencyPhrases.forEach((p, i) => {
    checkJp(`pocket.em[${i}]`, p.jp);
    checkAudio(`pocket.em[${i}].audio`, p.audio);
  });
  pocket.numbersAndCounters.forEach((g) => g.items.forEach((it, i) => {
    checkJp(`pocket.${g.id}[${i}]`, it.jp);
    checkAudio(`pocket.${g.id}[${i}].audio`, it.audio);
  }));
  pocket.signboardGlossary.forEach((sg, i) => {
    checkJp(`pocket.sign[${i}]`, sg.jp);
    checkJp(`pocket.sign[${i}].note`, sg.note);
    checkAudio(`pocket.sign[${i}].audio`, sg.audio);
  });
  pocket.miniTasks.forEach((tk, i) => {
    checkJp(`pocket.task[${i}]`, tk.modelJp);
    checkAudio(`pocket.task[${i}].audio`, tk.audio);
  });

  // 4 mode baca + XSS safety + cleanSpeechText
  assert.equal(T.renderJpByAid("日本[にほん]<b>", "furigana"), "<ruby>日本<rt>にほん</rt></ruby>&lt;b&gt;");
  assert.equal(T.renderJpByAid("日本[にほん]<b>", "kanji_only"), "日本&lt;b&gt;");
  assert.equal(T.renderJpByAid("日本[にほん]<b>", "kana_only"), "にほん&lt;b&gt;");
  assert.equal(T.renderJpByAid("日本[にほん]", "romaji"), "<ruby>日本<rt>にほん</rt></ruby>");
  assert.equal(A.cleanSpeechText("日本[にほん]へ 行[い]きます。"), "にほんへ いきます。");

  const st = T.normalizeStore(null);
  T.setCandoLevel(st.volumes.s1, "01", 3);
  T.setCandoVerified(st.volumes.s1, "01", "5/5");
  const comb = T.summarizeCombinedA2Stats(st, meta);
  assert.equal(comb.totalCandos, 147);
  assert.equal(comb.totalMandiri, 1);
  assert.equal(comb.totalVerified, 1);
});

test("Irodori A2 Tiket 02 & 06: Shokyuu 1 (19 Can-do) & Shokyuu 2 (27 Can-do) Bab 1–6 (72 dialog, >=360 vocab, 230 soal uji [5/Can-do], 0 bare kanji, audio kana murni)", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const sb = { window: {} };
  vm.createContext(sb);
  for (const rel of [
    "../web/irodori/data/irodori-meta.js",
    "../web/irodori/irodori-tools.js",
    "../web/irodori/data/s1-bab-01-06.js",
    "../web/irodori/data/s1-vocab.js",
    "../web/irodori/data/s1-cando-tests-01-06.js",
    "../web/irodori/data/s2-bab-01-06.js",
    "../web/irodori/data/s2-vocab.js",
    "../web/irodori/data/s2-cando-tests-01-06.js"
  ]) {
    vm.runInContext(readRel(rel), sb, { filename: rel });
  }

  const meta = sb.window.MNN_IRODORI_A2_META;
  const T = sb.window.MNN_IRODORI_TOOLS;
  const lessonsAll = sb.window.MNN_IRODORI_A2_LESSONS;
  const vocabAll = sb.window.MNN_IRODORI_A2_VOCAB;
  const testsAll = sb.window.MNN_IRODORI_A2_CANDO_TESTS;
  const s2Scripts = sb.window.MNN_IRODORI_A2_S2_SCRIPTS || [];

  assert.deepEqual(
    Array.from(s2Scripts),
    [
      "./data/s2-vocab.js",
      "./data/s2-bab-01-06.js",
      "./data/s2-cando-tests-01-06.js",
      "./data/s2-bab-07-12.js",
      "./data/s2-cando-tests-07-12.js",
      "./data/s2-bab-13-18.js",
      "./data/s2-cando-tests-13-18.js"
    ],
    "MNN_IRODORI_A2_S2_SCRIPTS wajib memuat seluruh 7 berkas Shokyuu 2"
  );

  const checkJp = (lbl, s) => {
    const rest = String(s || "").replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bare = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bare, `${lbl}: kanji tanpa furigana -> ${bare ? [...new Set(bare)].join(", ") : ""}`);
  };
  const checkAudio = (lbl, s) => {
    const raw = String(s || "");
    assert.ok(raw.length > 0, `${lbl}: audio tidak boleh kosong`);
    assert.equal(/[\u4e00-\u9faf々ヶ[\]]/.test(raw), false, `${lbl}: audio wajib 100% kana murni -> ${raw}`);
  };

  for (const [vol, expectedCandoCount] of [["s1", 19], ["s2", 27]]) {
    let totalDialogs = 0;
    let totalVocab = 0;
    for (let bab = 1; bab <= 6; bab++) {
      const ld = lessonsAll[vol][String(bab)];
      assert.ok(ld, `${vol} Bab ${bab} wajib terisi`);
      assert.equal(ld.dialogs.length, 6, `${vol} Bab ${bab} wajib punya tepat 6 dialog`);
      totalDialogs += ld.dialogs.length;
      ld.dialogs.forEach((d, di) => {
        checkJp(`${vol}.b${bab}.d${di}.title`, d.title);
        checkJp(`${vol}.b${bab}.d${di}.context`, d.context);
        if (d.note) checkJp(`${vol}.b${bab}.d${di}.note`, d.note);
        assert.ok(Array.isArray(d.lines) && d.lines.length >= 4, `${vol}.b${bab}.d${di} minimal 4 baris`);
        d.lines.forEach((ln, li) => {
          assert.ok(ln.speaker && ln.jp && ln.romaji && ln.id, `${vol}.b${bab}.d${di}.l${li} field wajib lengkap`);
          assert.ok(ln.gender === "male" || ln.gender === "female", `${vol}.b${bab}.d${di}.l${li} gender wajib male/female`);
          checkJp(`${vol}.b${bab}.d${di}.l${li}.jp`, ln.jp);
          checkAudio(`${vol}.b${bab}.d${di}.l${li}.audio`, ln.audio);
        });
      });

      assert.ok(Array.isArray(ld.cards) && ld.cards.length >= 3, `${vol} Bab ${bab} minimal 3 cards`);
      ld.cards.forEach((c, ci) => {
        checkJp(`${vol}.b${bab}.c${ci}.title`, c.title);
        checkJp(`${vol}.b${bab}.c${ci}.jp`, c.jp);
        if (c.audio) checkAudio(`${vol}.b${bab}.c${ci}.audio`, c.audio);
      });

      assert.ok(Array.isArray(ld.grammar) && ld.grammar.length >= 3, `${vol} Bab ${bab} minimal 3 grammar`);
      ld.grammar.forEach((g, gi) => {
        checkJp(`${vol}.b${bab}.g${gi}.title`, g.title);
        if (g.pattern) checkJp(`${vol}.b${bab}.g${gi}.pattern`, g.pattern);
        checkJp(`${vol}.b${bab}.g${gi}.explain`, g.explain);
        assert.ok(Array.isArray(g.examples) && g.examples.length >= 2, `${vol}.b${bab}.g${gi} minimal 2 contoh`);
        g.examples.forEach((ex, ei) => checkJp(`${vol}.b${bab}.g${gi}.ex${ei}.jp`, ex.jp));
      });

      assert.ok(Array.isArray(ld.tips) && ld.tips.length >= 2, `${vol} Bab ${bab} minimal 2 tips`);
      ld.tips.forEach((tp, ti) => {
        checkJp(`${vol}.b${bab}.t${ti}.title`, tp.title);
        checkJp(`${vol}.b${bab}.t${ti}.body`, tp.body);
      });

      assert.ok(Array.isArray(ld.quiz) && ld.quiz.length >= 6, `${vol} Bab ${bab} minimal 6 soal quiz`);
      ld.quiz.forEach((q, qi) => {
        checkJp(`${vol}.b${bab}.q${qi}.prompt`, q.prompt);
        if (q.audio) checkAudio(`${vol}.b${bab}.q${qi}.audio`, q.audio);
        assert.equal(q.options.length, 4, `${vol}.b${bab}.q${qi} wajib 4 opsi`);
        assert.ok(q.answer >= 0 && q.answer <= 3, `${vol}.b${bab}.q${qi} answer harus 0..3`);
        q.options.forEach((o, oi) => checkJp(`${vol}.b${bab}.q${qi}.o${oi}`, o));
        checkJp(`${vol}.b${bab}.q${qi}.explain`, q.explain);
      });

      const vGroups = vocabAll[vol][String(bab)];
      assert.ok(Array.isArray(vGroups) && vGroups.length >= 1, `${vol} Vocab Bab ${bab} wajib terisi`);
      let babVocabCount = 0;
      vGroups.forEach((g, gi) => {
        checkJp(`${vol}.v${bab}.g${gi}.group`, g.group);
        (g.items || []).forEach((it, ii) => {
          babVocabCount++;
          assert.ok(it.jp && it.romaji && it.id && it.emoji, `${vol}.v${bab}.g${gi}[${ii}] field wajib lengkap`);
          assert.ok(it.kind === "word" || it.kind === "statement", `${vol}.v${bab}.g${gi}[${ii}] kind wajib word/statement`);
          checkJp(`${vol}.v${bab}.g${gi}[${ii}].jp`, it.jp);
          checkAudio(`${vol}.v${bab}.g${gi}[${ii}].audio`, it.audio);
        });
      });
      assert.ok(babVocabCount >= 30, `${vol} Vocab Bab ${bab} minimal 30 item (ditemukan ${babVocabCount})`);
      totalVocab += babVocabCount;
    }
    assert.equal(totalDialogs, 36, `${vol} total dialog Bab 1–6 wajib 36`);
    assert.ok(totalVocab >= 180, `${vol} total vocab Bab 1–6 minimal 180`);

    const targetCandos = meta.volumes[vol].candos.filter((c) => c.lesson >= 1 && c.lesson <= 6);
    assert.equal(targetCandos.length, expectedCandoCount);
    const seenTestIds = new Set();
    let totalTestItems = 0;
    targetCandos.forEach((c) => {
      const bank = testsAll[vol][c.no];
      assert.ok(bank && Array.isArray(bank.items) && bank.items.length === 5, `${vol} Uji Can-do ${c.no} wajib tepat 5 soal`);
      assert.equal(bank.lesson, c.lesson, `${vol} Uji Can-do ${c.no} nomor bab harus cocok`);
      assert.ok(bank.items.filter((it) => it.type === "type-answer").length >= 2, `${vol} Uji Can-do ${c.no} wajib >= 2 type-answer`);
      assert.ok(bank.items.filter((it) => it.type === "audio-choice").length >= 2, `${vol} Uji Can-do ${c.no} wajib >= 2 audio-choice`);
      bank.items.forEach((it) => {
        assert.ok(it.id && !seenTestIds.has(it.id), `${vol} Uji Can-do ${c.no} id duplikat/kosong: ${it.id}`);
        seenTestIds.add(it.id);
        totalTestItems++;
        checkJp(`${vol}.ct${c.no}.${it.id}.inst`, it.instruction);
        checkJp(`${vol}.ct${c.no}.${it.id}.scen`, it.scenario);
        checkJp(`${vol}.ct${c.no}.${it.id}.prompt`, it.prompt);
        checkJp(`${vol}.ct${c.no}.${it.id}.explain`, it.explain);
        if (it.type === "type-answer") {
          checkJp(`${vol}.ct${c.no}.${it.id}.answer`, it.answer);
          const pureKana = T.stripToPureKana(it.answer);
          const pureKanji = T.stripToKanjiText(it.answer);
          assert.equal(T.isCandoTypeAnswerCorrect(it, pureKana), true, `${vol}.ct${c.no}.${it.id} wajib terima kana murni: ${pureKana}`);
          assert.equal(T.isCandoTypeAnswerCorrect(it, pureKanji), true, `${vol}.ct${c.no}.${it.id} wajib terima kanji biasa: ${pureKanji}`);
        } else {
          checkAudio(`${vol}.ct${c.no}.${it.id}.audio`, it.audio);
          assert.equal(it.options.length, 4, `${vol}.ct${c.no}.${it.id} wajib 4 opsi`);
          assert.ok(it.answer >= 0 && it.answer <= 3, `${vol}.ct${c.no}.${it.id} answer harus 0..3`);
          it.options.forEach((o, oi) => checkJp(`${vol}.ct${c.no}.${it.id}.o${oi}`, o));
        }
      });
    });
    assert.equal(totalTestItems, expectedCandoCount * 5, `${vol} total soal uji Bab 1–6 wajib ${expectedCandoCount * 5}`);
  }
});

test("Irodori A2 Tiket 03 & 07: Shokyuu 1 (23 Can-do) & Shokyuu 2 (27 Can-do) Bab 7–12 (72 dialog, >=360 vocab, 250 soal uji [5/Can-do], 0 bare kanji, audio kana murni)", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const sb = { window: {} };
  vm.createContext(sb);
  for (const rel of [
    "../web/irodori/data/irodori-meta.js",
    "../web/irodori/irodori-tools.js",
    "../web/irodori/data/s1-bab-07-12.js",
    "../web/irodori/data/s1-vocab.js",
    "../web/irodori/data/s1-cando-tests-07-12.js",
    "../web/irodori/data/s2-bab-07-12.js",
    "../web/irodori/data/s2-vocab.js",
    "../web/irodori/data/s2-cando-tests-07-12.js"
  ]) {
    vm.runInContext(readRel(rel), sb, { filename: rel });
  }

  const meta = sb.window.MNN_IRODORI_A2_META;
  const T = sb.window.MNN_IRODORI_TOOLS;
  const lessonsAll = sb.window.MNN_IRODORI_A2_LESSONS;
  const vocabAll = sb.window.MNN_IRODORI_A2_VOCAB;
  const testsAll = sb.window.MNN_IRODORI_A2_CANDO_TESTS;

  const checkJp = (lbl, s) => {
    const rest = String(s || "").replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bare = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bare, `${lbl}: kanji tanpa furigana -> ${bare ? [...new Set(bare)].join(", ") : ""}`);
  };
  const checkAudio = (lbl, s) => {
    const raw = String(s || "");
    assert.ok(raw.length > 0, `${lbl}: audio tidak boleh kosong`);
    assert.equal(/[\u4e00-\u9faf々ヶ[\]A-Za-z0-9]/.test(raw), false, `${lbl}: audio wajib 100% kana murni -> ${raw}`);
  };

  for (const [vol, expectedCandoCount] of [["s1", 23], ["s2", 27]]) {
    let totalDialogs = 0;
    let totalVocab = 0;
    for (let bab = 7; bab <= 12; bab++) {
      const ld = lessonsAll[vol][String(bab)];
      assert.ok(ld, `${vol} Bab ${bab} wajib terisi`);
      assert.equal(ld.dialogs.length, 6, `${vol} Bab ${bab} wajib punya tepat 6 dialog`);
      totalDialogs += ld.dialogs.length;
      ld.dialogs.forEach((d, di) => {
        checkJp(`${vol}.b${bab}.d${di}.title`, d.title);
        checkJp(`${vol}.b${bab}.d${di}.context`, d.context);
        if (d.note) checkJp(`${vol}.b${bab}.d${di}.note`, d.note);
        assert.ok(Array.isArray(d.lines) && d.lines.length >= 4, `${vol}.b${bab}.d${di} minimal 4 baris`);
        d.lines.forEach((ln, li) => {
          assert.ok(ln.speaker && ln.jp && ln.romaji && ln.id, `${vol}.b${bab}.d${di}.l${li} field wajib lengkap`);
          assert.ok(ln.gender === "male" || ln.gender === "female", `${vol}.b${bab}.d${di}.l${li} gender wajib male/female`);
          checkJp(`${vol}.b${bab}.d${di}.l${li}.jp`, ln.jp);
          checkAudio(`${vol}.b${bab}.d${di}.l${li}.audio`, ln.audio);
        });
      });

      assert.ok(Array.isArray(ld.cards) && ld.cards.length >= 3, `${vol} Bab ${bab} minimal 3 cards`);
      ld.cards.forEach((c, ci) => {
        checkJp(`${vol}.b${bab}.c${ci}.title`, c.title);
        checkJp(`${vol}.b${bab}.c${ci}.jp`, c.jp);
        if (c.audio) checkAudio(`${vol}.b${bab}.c${ci}.audio`, c.audio);
      });

      assert.ok(Array.isArray(ld.grammar) && ld.grammar.length >= 3, `${vol} Bab ${bab} minimal 3 grammar`);
      ld.grammar.forEach((g, gi) => {
        checkJp(`${vol}.b${bab}.g${gi}.title`, g.title);
        if (g.pattern) checkJp(`${vol}.b${bab}.g${gi}.pattern`, g.pattern);
        checkJp(`${vol}.b${bab}.g${gi}.explain`, g.explain);
        assert.ok(Array.isArray(g.examples) && g.examples.length >= 2, `${vol}.b${bab}.g${gi} minimal 2 contoh`);
        g.examples.forEach((ex, ei) => checkJp(`${vol}.b${bab}.g${gi}.ex${ei}.jp`, ex.jp));
      });

      assert.ok(Array.isArray(ld.tips) && ld.tips.length >= 2, `${vol} Bab ${bab} minimal 2 tips`);
      ld.tips.forEach((tp, ti) => {
        checkJp(`${vol}.b${bab}.t${ti}.title`, tp.title);
        checkJp(`${vol}.b${bab}.t${ti}.body`, tp.body);
      });

      assert.ok(Array.isArray(ld.quiz) && ld.quiz.length >= 6, `${vol} Bab ${bab} minimal 6 soal quiz`);
      ld.quiz.forEach((q, qi) => {
        checkJp(`${vol}.b${bab}.q${qi}.prompt`, q.prompt);
        if (q.audio) checkAudio(`${vol}.b${bab}.q${qi}.audio`, q.audio);
        assert.equal(q.options.length, 4, `${vol}.b${bab}.q${qi} wajib 4 opsi`);
        assert.ok(q.answer >= 0 && q.answer <= 3, `${vol}.b${bab}.q${qi} answer harus 0..3`);
        q.options.forEach((o, oi) => checkJp(`${vol}.b${bab}.q${qi}.o${oi}`, o));
        checkJp(`${vol}.b${bab}.q${qi}.explain`, q.explain);
      });

      const vGroups = vocabAll[vol][String(bab)];
      assert.ok(Array.isArray(vGroups) && vGroups.length >= 1, `${vol} Vocab Bab ${bab} wajib terisi`);
      let babVocabCount = 0;
      vGroups.forEach((g, gi) => {
        checkJp(`${vol}.v${bab}.g${gi}.group`, g.group);
        (g.items || []).forEach((it, ii) => {
          babVocabCount++;
          assert.ok(it.jp && it.romaji && it.id && it.emoji, `${vol}.v${bab}.g${gi}[${ii}] field wajib lengkap`);
          assert.ok(it.kind === "word" || it.kind === "statement", `${vol}.v${bab}.g${gi}[${ii}] kind wajib word/statement`);
          checkJp(`${vol}.v${bab}.g${gi}[${ii}].jp`, it.jp);
          checkAudio(`${vol}.v${bab}.g${gi}[${ii}].audio`, it.audio);
        });
      });
      assert.ok(babVocabCount >= 30, `${vol} Vocab Bab ${bab} minimal 30 item (ditemukan ${babVocabCount})`);
      totalVocab += babVocabCount;
    }
    assert.equal(totalDialogs, 36, `${vol} total dialog Bab 7–12 wajib 36`);
    assert.ok(totalVocab >= 180, `${vol} total vocab Bab 7–12 minimal 180`);

    const targetCandos = meta.volumes[vol].candos.filter((c) => c.lesson >= 7 && c.lesson <= 12);
    assert.equal(targetCandos.length, expectedCandoCount);
    const seenTestIds = new Set();
    let totalTestItems = 0;
    targetCandos.forEach((c) => {
      const bank = testsAll[vol][c.no];
      assert.ok(bank && Array.isArray(bank.items) && bank.items.length === 5, `${vol} Uji Can-do ${c.no} wajib tepat 5 soal`);
      assert.equal(bank.lesson, c.lesson, `${vol} Uji Can-do ${c.no} nomor bab harus cocok`);
      assert.ok(bank.items.filter((it) => it.type === "type-answer").length >= 2, `${vol} Uji Can-do ${c.no} wajib >= 2 type-answer`);
      assert.ok(bank.items.filter((it) => it.type === "audio-choice").length >= 2, `${vol} Uji Can-do ${c.no} wajib >= 2 audio-choice`);
      bank.items.forEach((it) => {
        assert.ok(it.id && !seenTestIds.has(it.id), `${vol} Uji Can-do ${c.no} id duplikat/kosong: ${it.id}`);
        seenTestIds.add(it.id);
        totalTestItems++;
        checkJp(`${vol}.ct${c.no}.${it.id}.inst`, it.instruction);
        checkJp(`${vol}.ct${c.no}.${it.id}.scen`, it.scenario);
        checkJp(`${vol}.ct${c.no}.${it.id}.prompt`, it.prompt);
        checkJp(`${vol}.ct${c.no}.${it.id}.explain`, it.explain);
        if (it.type === "type-answer") {
          checkJp(`${vol}.ct${c.no}.${it.id}.answer`, it.answer);
          const pureKana = T.stripToPureKana(it.answer);
          const pureKanji = T.stripToKanjiText(it.answer);
          assert.equal(T.isCandoTypeAnswerCorrect(it, pureKana), true, `${vol}.ct${c.no}.${it.id} wajib terima kana murni: ${pureKana}`);
          assert.equal(T.isCandoTypeAnswerCorrect(it, pureKanji), true, `${vol}.ct${c.no}.${it.id} wajib terima kanji biasa: ${pureKanji}`);
        } else {
          checkAudio(`${vol}.ct${c.no}.${it.id}.audio`, it.audio);
          assert.equal(it.options.length, 4, `${vol}.ct${c.no}.${it.id} wajib 4 opsi`);
          assert.ok(it.answer >= 0 && it.answer <= 3, `${vol}.ct${c.no}.${it.id} answer harus 0..3`);
          it.options.forEach((o, oi) => checkJp(`${vol}.ct${c.no}.${it.id}.o${oi}`, o));
        }
      });
    });
    assert.equal(totalTestItems, expectedCandoCount * 5, `${vol} total soal uji Bab 7–12 wajib ${expectedCandoCount * 5}`);
  }
});

test("Irodori A2 Tiket 04 & 08: Full 36/36 Bab, 216 Dialog, 0 Duplikat Emoji Vocab, & 147/147 Can-do (735 soal uji [5/Can-do])", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const sb = { window: {} };
  vm.createContext(sb);
  for (const rel of [
    "../web/irodori/data/irodori-meta.js",
    "../web/irodori/irodori-tools.js",
    "../web/irodori/data/s1-bab-01-06.js",
    "../web/irodori/data/s1-bab-07-12.js",
    "../web/irodori/data/s1-bab-13-18.js",
    "../web/irodori/data/s1-vocab.js",
    "../web/irodori/data/s1-cando-tests-01-06.js",
    "../web/irodori/data/s1-cando-tests-07-12.js",
    "../web/irodori/data/s1-cando-tests-13-18.js",
    "../web/irodori/data/s2-bab-01-06.js",
    "../web/irodori/data/s2-bab-07-12.js",
    "../web/irodori/data/s2-bab-13-18.js",
    "../web/irodori/data/s2-vocab.js",
    "../web/irodori/data/s2-cando-tests-01-06.js",
    "../web/irodori/data/s2-cando-tests-07-12.js",
    "../web/irodori/data/s2-cando-tests-13-18.js"
  ]) {
    vm.runInContext(readRel(rel), sb, { filename: rel });
  }

  const meta = sb.window.MNN_IRODORI_A2_META;
  const T = sb.window.MNN_IRODORI_TOOLS;
  const lessonsAll = sb.window.MNN_IRODORI_A2_LESSONS;
  const vocabAll = sb.window.MNN_IRODORI_A2_VOCAB;
  const testsAll = sb.window.MNN_IRODORI_A2_CANDO_TESTS;

  const checkJp = (lbl, s) => {
    const rest = String(s || "").replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
    const bare = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
    assert.ok(!bare, `${lbl}: kanji tanpa furigana -> ${bare ? [...new Set(bare)].join(", ") : ""}`);
  };
  const checkAudio = (lbl, s) => {
    const raw = String(s || "");
    assert.ok(raw.length > 0, `${lbl}: audio tidak boleh kosong`);
    assert.equal(/[\u4e00-\u9faf々ヶ[\]A-Za-z0-9]/.test(raw), false, `${lbl}: audio wajib 100% kana murni -> ${raw}`);
  };

  let grandDialogs = 0;
  let grandVocab = 0;
  let grandTests = 0;

  for (const [vol, expectedCandos] of [["s1", 69], ["s2", 78]]) {
    for (let bab = 1; bab <= 18; bab++) {
      const ld = lessonsAll[vol][String(bab)];
      assert.ok(ld, `${vol} Bab ${bab} wajib terisi`);
      assert.equal(ld.dialogs.length, 6, `${vol} Bab ${bab} wajib tepat 6 dialog`);
      grandDialogs += ld.dialogs.length;
      if (bab >= 13) {
        ld.dialogs.forEach((d, di) => {
          checkJp(`${vol}.b${bab}.d${di}.title`, d.title);
          checkJp(`${vol}.b${bab}.d${di}.context`, d.context);
          if (d.note) checkJp(`${vol}.b${bab}.d${di}.note`, d.note);
          assert.ok(Array.isArray(d.lines) && d.lines.length >= 4, `${vol}.b${bab}.d${di} minimal 4 baris`);
          d.lines.forEach((ln, li) => {
            assert.ok(ln.speaker && ln.jp && ln.romaji && ln.id, `${vol}.b${bab}.d${di}.l${li} field wajib lengkap`);
            assert.ok(ln.gender === "male" || ln.gender === "female", `${vol}.b${bab}.d${di}.l${li} gender wajib male/female`);
            checkJp(`${vol}.b${bab}.d${di}.l${li}.jp`, ln.jp);
            checkAudio(`${vol}.b${bab}.d${di}.l${li}.audio`, ln.audio);
          });
        });
        assert.ok(Array.isArray(ld.cards) && ld.cards.length >= 3, `${vol} Bab ${bab} minimal 3 cards`);
        ld.cards.forEach((c, ci) => {
          checkJp(`${vol}.b${bab}.c${ci}.title`, c.title);
          checkJp(`${vol}.b${bab}.c${ci}.jp`, c.jp);
          if (c.audio) checkAudio(`${vol}.b${bab}.c${ci}.audio`, c.audio);
        });
        assert.ok(Array.isArray(ld.grammar) && ld.grammar.length >= 3, `${vol} Bab ${bab} minimal 3 grammar`);
        ld.grammar.forEach((g, gi) => {
          checkJp(`${vol}.b${bab}.g${gi}.title`, g.title);
          if (g.pattern) checkJp(`${vol}.b${bab}.g${gi}.pattern`, g.pattern);
          checkJp(`${vol}.b${bab}.g${gi}.explain`, g.explain);
          assert.ok(Array.isArray(g.examples) && g.examples.length >= 2, `${vol}.b${bab}.g${gi} minimal 2 contoh`);
          g.examples.forEach((ex, ei) => checkJp(`${vol}.b${bab}.g${gi}.ex${ei}.jp`, ex.jp));
        });
        assert.ok(Array.isArray(ld.tips) && ld.tips.length >= 2, `${vol} Bab ${bab} minimal 2 tips`);
        ld.tips.forEach((tp, ti) => {
          checkJp(`${vol}.b${bab}.t${ti}.title`, tp.title);
          checkJp(`${vol}.b${bab}.t${ti}.body`, tp.body);
        });
        assert.ok(Array.isArray(ld.quiz) && ld.quiz.length >= 6, `${vol} Bab ${bab} minimal 6 soal quiz`);
        ld.quiz.forEach((q, qi) => {
          checkJp(`${vol}.b${bab}.q${qi}.prompt`, q.prompt);
          if (q.audio) checkAudio(`${vol}.b${bab}.q${qi}.audio`, q.audio);
          assert.equal(q.options.length, 4, `${vol}.b${bab}.q${qi} wajib 4 opsi`);
          assert.ok(q.answer >= 0 && q.answer <= 3, `${vol}.b${bab}.q${qi} answer harus 0..3`);
          q.options.forEach((o, oi) => checkJp(`${vol}.b${bab}.q${qi}.o${oi}`, o));
          checkJp(`${vol}.b${bab}.q${qi}.explain`, q.explain);
        });
      }

      const vGroups = vocabAll[vol][String(bab)];
      assert.ok(Array.isArray(vGroups) && vGroups.length >= 1, `${vol} Vocab Bab ${bab} wajib terisi`);
      const seenEmoji = new Set();
      let babVocabCount = 0;
      vGroups.forEach((g, gi) => {
        checkJp(`${vol}.v${bab}.g${gi}.group`, g.group);
        (g.items || []).forEach((it, ii) => {
          babVocabCount++;
          assert.ok(it.jp && it.romaji && it.id && it.emoji, `${vol}.v${bab}.g${gi}[${ii}] field wajib lengkap`);
          assert.equal(seenEmoji.has(it.emoji), false, `${vol} Vocab Bab ${bab} duplikat emoji: ${it.emoji}`);
          seenEmoji.add(it.emoji);
          assert.ok(it.kind === "word" || it.kind === "statement", `${vol}.v${bab}.g${gi}[${ii}] kind wajib word/statement`);
          checkJp(`${vol}.v${bab}.g${gi}[${ii}].jp`, it.jp);
          checkAudio(`${vol}.v${bab}.g${gi}[${ii}].audio`, it.audio);
        });
      });
      assert.ok(babVocabCount >= 30, `${vol} Vocab Bab ${bab} minimal 30 item (ditemukan ${babVocabCount})`);
      grandVocab += babVocabCount;
    }

    const candos = meta.volumes[vol].candos;
    assert.equal(candos.length, expectedCandos);
    const seenIds = new Set();
    let volTests = 0;
    candos.forEach((c) => {
      const bank = testsAll[vol][c.no];
      assert.ok(bank && Array.isArray(bank.items) && bank.items.length === 5, `${vol} Uji Can-do ${c.no} wajib tepat 5 soal`);
      assert.equal(bank.lesson, c.lesson, `${vol} Uji Can-do ${c.no} nomor bab harus cocok`);
      assert.ok(bank.items.filter((it) => it.type === "type-answer").length >= 2, `${vol} Uji Can-do ${c.no} wajib >= 2 type-answer`);
      assert.ok(bank.items.filter((it) => it.type === "audio-choice").length >= 2, `${vol} Uji Can-do ${c.no} wajib >= 2 audio-choice`);
      bank.items.forEach((it) => {
        assert.ok(it.id && !seenIds.has(it.id), `${vol} Uji Can-do ${c.no} id duplikat/kosong: ${it.id}`);
        seenIds.add(it.id);
        volTests++;
        if (c.lesson >= 13) {
          checkJp(`${vol}.ct${c.no}.${it.id}.inst`, it.instruction);
          checkJp(`${vol}.ct${c.no}.${it.id}.scen`, it.scenario);
          checkJp(`${vol}.ct${c.no}.${it.id}.prompt`, it.prompt);
          checkJp(`${vol}.ct${c.no}.${it.id}.explain`, it.explain);
          if (it.type === "type-answer") {
            checkJp(`${vol}.ct${c.no}.${it.id}.answer`, it.answer);
            const pureKana = T.stripToPureKana(it.answer);
            const pureKanji = T.stripToKanjiText(it.answer);
            assert.equal(T.isCandoTypeAnswerCorrect(it, pureKana), true, `${vol}.ct${c.no}.${it.id} wajib terima kana murni: ${pureKana}`);
            assert.equal(T.isCandoTypeAnswerCorrect(it, pureKanji), true, `${vol}.ct${c.no}.${it.id} wajib terima kanji biasa: ${pureKanji}`);
          } else {
            checkAudio(`${vol}.ct${c.no}.${it.id}.audio`, it.audio);
            assert.equal(it.options.length, 4, `${vol}.ct${c.no}.${it.id} wajib 4 opsi`);
            assert.ok(it.answer >= 0 && it.answer <= 3, `${vol}.ct${c.no}.${it.id} answer harus 0..3`);
            it.options.forEach((o, oi) => checkJp(`${vol}.ct${c.no}.${it.id}.o${oi}`, o));
          }
        }
      });
    });
    assert.equal(volTests, expectedCandos * 5);
    grandTests += volTests;
  }

  assert.equal(grandDialogs, 216, "Total gabungan Irodori A2 wajib 216 dialog (36 bab × 6)");
  assert.ok(grandVocab >= 1200, `Total gabungan Irodori A2 vocab minimal 1200 (ditemukan ${grandVocab})`);
  assert.equal(grandTests, 735, "Total gabungan Uji Can-do A2 wajib 735 soal (147 × 5)");
});

test("Irodori A2 Tiket 05 & 09: Paritas N5 v74 (Kotoba Studio, Kuis Hub, Latihan Ketik/Blok, 26 Achievement reachable, & validate-irodori-a2)", async () => {
  const fs = await import("node:fs");
  const vm = await import("node:vm");
  const { execFileSync } = await import("node:child_process");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");
  const rootDir = fileURLToPath(new URL("..", import.meta.url));

  // 1. Permanent validator passes in both --milestone=1 and full mode
  const m1Out = execFileSync(process.execPath, ["tools/validate-irodori-a2.mjs", "--milestone=1"], { cwd: rootDir, encoding: "utf8" });
  assert.match(m1Out, /OK: Irodori A2 Milestone 1/);
  const fullOut = execFileSync(process.execPath, ["tools/validate-irodori-a2.mjs"], { cwd: rootDir, encoding: "utf8" });
  assert.match(fullOut, /OK: Irodori A2 PENUH/);
  assert.match(fullOut, /147 Can-do × 5 = 735 soal uji tanpa hint/);

  // 2. Engine parity checks & zero isolation leak
  const irodoriJs = readRel("../web/irodori/irodori.js");
  assert.equal(irodoriJs.includes("mnn_n4_profiles_v1"), false, "irodori.js tidak boleh menyentuh mnn_n4_profiles_v1");
  for (const needle of [
    'parts[0] === "quiz-hub"',
    'parts[0] === "drill"',
    'data-ir-vview',
    'data-ir-vfilter',
    'btnIrFlashFlip',
    'btnIrBlockPop',
    'data-ir-block-pick',
    'btnIrToggleHint',
    'btnIrToggleExplain',
    'ir-hint-box',
    'ir-explain-box'
  ]) {
    assert.ok(irodoriJs.includes(needle), `irodori.js wajib memuat fitur paritas: ${needle}`);
  }

  // 3. All 26 achievements are reachable
  const sb = { window: {} };
  vm.createContext(sb);
  vm.runInContext(readRel("../web/irodori/data/irodori-meta.js"), sb);
  vm.runInContext(readRel("../web/irodori/irodori-tools.js"), sb);
  const meta = sb.window.MNN_IRODORI_A2_META;
  const T = sb.window.MNN_IRODORI_TOOLS;
  const st = T.normalizeStore(null);
  for (const vol of ["s1", "s2"]) {
    meta.volumes[vol].candos.forEach((c) => {
      T.setCandoLevel(st.volumes[vol], c.no, 3);
      T.setCandoVerified(st.volumes[vol], c.no, "5/5");
    });
    for (let b = 1; b <= 18; b++) {
      st.volumes[vol].quizScores[String(b)] = { bestPct: 100, correct: 6, total: 6 };
    }
  }
  st.volumes.s1.candoLog = [
    { no: "01", pass: false, score: "4/5", at: 1 },
    { no: "01", pass: true, score: "5/5", at: 2 },
    { no: "01", pass: true, score: "5/5", at: 3 }
  ];
  st.volumes.s1.hubBest = { "wave-1": { bestPct: 90, correct: 9, total: 10 } };
  st.volumes.s1.drillBest = { "wave-1": { bestPct: 90, correct: 9, total: 10 } };
  st.volumes.s1.vocabMastered = Array.from({ length: 100 }, (_, i) => `v-${i}`);

  const achRes = T.evaluateCandoAchievements(st, meta);
  assert.equal(achRes.list.length, 26);
  const locked = achRes.list.filter((a) => !a.unlocked).map((a) => a.id);
  assert.equal(locked.length, 0, `Semua 26 achievement harus bisa terbuka, masih terkunci: ${locked.join(", ")}`);

  // 4. Regresi temuan code-review (STD-01, STD-02, SPEC-01, SPEC-02, PROD-01, PROD-02, PROD-03)
  // SPEC-02: achievement tetap dievaluasi lintas s1+s2 walau activeVolume = "s2"
  const crossVol = T.normalizeStore({ activeVolume: "s2" });
  crossVol.volumes.s1.candoLog = [
    { no: "01", pass: false, score: "4/5", at: 1 },
    { no: "01", pass: true, score: "5/5", at: 2 },
    { no: "01", pass: true, score: "5/5", at: 3 }
  ];
  crossVol.volumes.s1.hubBest = { "wave-1": { bestPct: 90, correct: 9, total: 10 } };
  crossVol.volumes.s1.drillBest = { "wave-1": { bestPct: 90, correct: 9, total: 10 } };
  const crossAch = T.evaluateCandoAchievements(crossVol, meta).list;
  for (const id of ["comeback", "uji-ulang", "gabungan-pertama", "gabungan-lulus", "drill-pertama", "drill-lulus"]) {
    assert.equal(crossAch.find((a) => a.id === id)?.unlocked, true, `SPEC-02: ${id} harus terbuka dari s1 saat activeVolume=s2`);
  }

  // STD-01 & PROD-03: cleanSpeechText mendukung QR[きゅーあーる] & playDialog berhenti saat error fatal
  const spokenLines = [];
  let dialogFinish = null;
  const audioSb = {
    window: {
      speechSynthesis: {
        getVoices: () => [{ name: "Google 日本語", lang: "ja-JP" }],
        speak(u) {
          spokenLines.push(u.text);
          if (typeof u.onerror === "function") u.onerror({ error: "synthesis-failed" });
        },
        cancel() {},
        resume() {}
      },
      SpeechSynthesisUtterance: function (t) { this.text = t; }
    },
    setTimeout,
    clearTimeout
  };
  vm.createContext(audioSb);
  vm.runInContext(readRel("../web/irodori/irodori-audio.js"), audioSb);
  const A = audioSb.window.MNN_IRODORI_AUDIO;
  assert.equal(A.cleanSpeechText("QR[きゅーあーる]コードで 注文[ちゅうもん]"), "きゅーあーるコードで ちゅうもん");
  A.playDialog(
    [
      { speaker: "A", gender: "male", audio: "いちばん" },
      { speaker: "B", gender: "female", audio: "にばん" }
    ],
    { onFinish: (res) => { dialogFinish = res; } }
  );
  await new Promise((r) => setTimeout(r, 80));
  assert.equal(spokenLines.length, 1, "PROD-03: playDialog tidak boleh lanjut ke baris 2 saat synthesis-failed");
  assert.equal(dialogFinish?.ok, false);
  assert.equal(dialogFinish?.reason, "synthesis-failed");

  // STD-02: sw.js mengecualikan /irodori/data/ dari isShellAsset
  const swSrc = readRel("../web/sw.js");
  assert.match(swSrc, /!url\.pathname\.includes\("\/irodori\/data\/"\)/);

  // SPEC-01, PROD-01, PROD-02, PROD-03 pada irodori.js
  for (const needle of [
    "s2LoadPromise",
    "s2LoadError",
    "btnIrRetryS2",
    'register("../sw.js")',
    "voiceschanged",
    "jp(dlg.title",
    "jp(dlg.context",
    "jp(card.title",
    "jp(tip.title",
    "jp(item.scenario",
    "jp(item.prompt"
  ]) {
    assert.ok(irodoriJs.includes(needle), `irodori.js wajib memuat fix review: ${needle}`);
  }

  // Furigana Irodori A2 wajib besar, tegas tajam (tanpa text-shadow agar ゛/゜ jelas), dan berjarak lega
  const irodoriCss = readRel("../web/irodori/irodori.css");
  for (const needle of [
    "ruby-position: over",
    "font-weight: 700",
    "font-size: 0.88em",
    "margin: 0 0.16em",
    "line-height: 2.75",
    'body[data-reading-aid="kanji_only"] rt { display: none; }'
  ]) {
    assert.ok(irodoriCss.includes(needle), `irodori.css wajib memuat aturan furigana: ${needle}`);
  }
  assert.equal(irodoriCss.includes("text-shadow:"), false, "irodori.css tidak boleh memakai text-shadow yang mengaburkan ゛/゜");
});

test("Modularisasi Fondasi N4 (Issue 01): kontrak ctx, readDesktopSrc deterministik, & SW guard views/core", async () => {
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const rawAppSrc = readRel("../web/app.js");
  assert.match(rawAppSrc, /const ctx = \{[\s\S]*\bstate,[\s\S]*\bdata:\s*\{[\s\S]*\bstorage:\s*\{[\s\S]*\baudio:\s*\{[\s\S]*\bnav:\s*\{[\s\S]*\bui:\s*\{/);

  const desktopSrc = readDesktopSrc();
  assert.ok(desktopSrc.length > 0, "readDesktopSrc() harus mengembalikan sumber desktop tidak kosong");
  assert.ok(desktopSrc.includes("window.__N4_BOOTED__ = true"), "readDesktopSrc() harus memuat entry app.js");
  assert.equal(listDesktopCoreFiles().length, 20, "listDesktopCoreFiles() harus mendeteksi 20 modul core existing");
  assert.equal(Array.isArray(listDesktopViewFiles()), true, "listDesktopViewFiles() harus mengembalikan array");

  const swSrc = readRel("../web/sw.js");
  assert.ok(swSrc.includes('url.pathname.includes("/views/")'), "sw.js wajib menyertakan /views/ pada isShellAsset");
  assert.ok(swSrc.includes("ignoreSearch: true"), "sw.js wajib mendukung fallback ignoreSearch: true untuk modul ESM");
});

test("Modularisasi N4 Issue 02 & 03: bindEvents terpecah per domain, views/kotoba.js & views/kanji.js 0 circular import", async () => {
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const viewFiles = listDesktopViewFiles();
  assert.ok(viewFiles.includes("./views/kanji.js"), "views/kanji.js harus ada");
  assert.ok(viewFiles.includes("./views/kotoba.js"), "views/kotoba.js harus ada");

  const kotobaSrc = readRel("../web/views/kotoba.js");
  const kanjiSrc = readRel("../web/views/kanji.js");
  assert.match(kotobaSrc, /export function createKotobaView\(ctx\)/);
  assert.match(kanjiSrc, /export function createKanjiView\(ctx\)/);
  assert.equal(/from\s+["']\.\.\/app\.js["']/.test(kotobaSrc), false, "views/kotoba.js tidak boleh import app.js (0 circular import)");
  assert.equal(/from\s+["']\.\.\/app\.js["']/.test(kanjiSrc), false, "views/kanji.js tidak boleh import app.js (0 circular import)");
  assert.ok(
    kotobaSrc.includes('if (kcardFlip && !e.target.closest("button, a, input, select"))'),
    "views/kotoba.js wajib menjaga tombol internal di dalam kartu flip agar tidak membalik kartu"
  );

  const appSrc = readRel("../web/app.js");
  assert.match(appSrc, /function bindShellEvents\(/, "app.js wajib mendefinisikan bindShellEvents");
  assert.ok(appSrc.includes("let eventsBound = false;"), "app.js wajib menjaga anti double-binding lewat eventsBound");

  const bindMatch = appSrc.match(/function bindEvents\(\)\s*\{[\s\S]*?\n\}/);
  assert.ok(bindMatch, "function bindEvents() harus tetap ada sebagai orchestrator");
  assert.ok(
    bindMatch[0].split("\n").length < 40,
    `bindEvents() harus ramping (< 40 baris), dapat ${bindMatch[0].split("\n").length} baris`
  );
});

test("Modularisasi N4 Issue 04: views/chapter.js & views/final-exam.js 0 circular/cross-view import & bersih buildQuizHandlers", async () => {
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const viewFiles = listDesktopViewFiles();
  assert.ok(viewFiles.includes("./views/chapter.js"), "views/chapter.js harus ada");
  assert.ok(viewFiles.includes("./views/final-exam.js"), "views/final-exam.js harus ada");

  const chapterSrc = readRel("../web/views/chapter.js");
  const finalExamSrc = readRel("../web/views/final-exam.js");
  assert.match(chapterSrc, /export function createChapterView\(ctx\)/);
  assert.match(finalExamSrc, /export function createFinalExamView\(ctx\)/);

  for (const [name, src] of [["views/chapter.js", chapterSrc], ["views/final-exam.js", finalExamSrc]]) {
    assert.equal(/from\s+["']\.\.\/app\.js["']/.test(src), false, `${name} tidak boleh import app.js (0 circular import)`);
    assert.equal(/from\s+["']\.\/[^"']+["']/.test(src), false, `${name} tidak boleh import view saudara (0 cross-view import)`);
  }

  const appSrc = readRel("../web/app.js");
  assert.equal(appSrc.includes("buildQuizHandlers"), false, "app.js tidak boleh menyimpan referensi usang buildQuizHandlers");
  assert.ok(appSrc.includes("chapterView.bindEvents();"), "app.js wajib memanggil chapterView.bindEvents()");
  assert.ok(appSrc.includes("finalExamView.bindEvents();"), "app.js wajib memanggil finalExamView.bindEvents()");
});

test("Modularisasi N4 Issue 05: 7 modul views lengkap, 0 circular/cross-view import, & app.js shell ramping", async () => {
  const fs = await import("node:fs");
  const { fileURLToPath } = await import("node:url");
  const readRel = (rel) => fs.readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

  const expectedViews = [
    "./views/chapter.js",
    "./views/final-exam.js",
    "./views/kanji.js",
    "./views/kotoba.js",
    "./views/modals.js",
    "./views/overview.js",
    "./views/refs-stats.js"
  ];
  assert.deepEqual(listDesktopViewFiles(), expectedViews);

  for (const rel of expectedViews) {
    const src = readRel(`../web/${rel.slice(2)}`);
    assert.equal(/from\s+["']\.\.\/app\.js["']/.test(src), false, `${rel} tidak boleh import app.js (0 circular import)`);
    assert.equal(/from\s+["']\.\/[^"']+["']/.test(src), false, `${rel} tidak boleh import view saudara (0 cross-view import)`);
    assert.match(src, /export function create[A-Za-z]+View\(ctx\)/, `${rel} wajib mengekspor factory create*View(ctx)`);
    assert.match(src, /let bound = false;/, `${rel} wajib memiliki guard anti double-binding`);
  }

  const appSrc = readRel("../web/app.js");
  const appLineCount = appSrc.split("\n").length;
  assert.ok(appLineCount < 1900, `app.js wajib ramping (< 1900 baris), dapat ${appLineCount} baris`);
  for (const call of [
    "overviewView.bindEvents();",
    "kotobaView.bindEvents();",
    "kanjiView.bindEvents();",
    "chapterView.bindEvents();",
    "finalExamView.bindEvents();",
    "refsStatsView.bindEvents();",
    "modalsView.bindEvents();"
  ]) {
    assert.ok(appSrc.includes(call), `app.js wajib memanggil ${call}`);
  }
});
