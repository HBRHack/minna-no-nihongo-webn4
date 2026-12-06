import assert from "node:assert/strict";
import {
  buildKotobaHintState,
  buildKotobaKanaBlocks,
  buildKotobaQuizQuestions,
  clampKotobaQuizCount,
  convertLiveRomajiInput,
  convertMixedRomajiToKana,
  createKotobaRetryRecord,
  evaluateKotobaAttempt,
  insertKotobaRetryOffset,
  isKotobaMeaningMatch,
  isRecallAnswerCorrect,
  normalizeKotobaMeaning,
  shouldShowKotobaPromptEmoji,
  splitKotobaKanaUnits
} from "../web/core/study-engines.js";

const SAMPLE_CARDS = [
  { id: "k26_01", bab: 26, kana: "みます", kanji: "見ます", romaji: "mimasu", arti: "melihat, memeriksa", priority: "wajib", ed: [1, 2] },
  { id: "k26_02", bab: 26, kana: "さがします", kanji: "探します", romaji: "sagashimasu", arti: "mencari", priority: "wajib", ed: [1, 2] },
  { id: "k26_03", bab: 26, kana: "おくれます", kanji: "遅れます", romaji: "okuremasu", arti: "terlambat (pada waktu)", priority: "wajib", ed: [1, 2] },
  { id: "k26_04", bab: 26, kana: "まにあいます", kanji: "間に合います", romaji: "maniaimasu", arti: "tepat waktu / keburu", priority: "wajib", ed: [1, 2] },
  { id: "k26_05", bab: 26, kana: "れんらくします", kanji: "連絡します", romaji: "renrakushimasu", arti: "menghubungi 2 kali", priority: "wajib", ed: [1, 2] }
];

// 1. Indonesian meaning normalization & matching
assert.equal(normalizeKotobaMeaning("Terlambat (pada waktu)!"), "terlambat");
assert.equal(isKotobaMeaningMatch(SAMPLE_CARDS[0], "melihat"), true);
assert.equal(isKotobaMeaningMatch(SAMPLE_CARDS[0], "memeriksa"), true);
assert.equal(isKotobaMeaningMatch(SAMPLE_CARDS[0], "periksa"), true);
assert.equal(isKotobaMeaningMatch(SAMPLE_CARDS[0], "memeriksa"), true);
assert.equal(isKotobaMeaningMatch(SAMPLE_CARDS[0], "mencari"), false);
assert.equal(isKotobaMeaningMatch(SAMPLE_CARDS[4], "menghubungi 2 kali"), true);
assert.equal(isKotobaMeaningMatch(SAMPLE_CARDS[4], "menghubungi 3 kali"), false);

// 2. Two-way isRecallAnswerCorrect (and 2-arg backwards compat)
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[1], "さがします"), true);
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[1], "探します"), true);
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[1], "sagashimasu"), true);
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[1], "さがします", "id2jp"), true);
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[1], "mencari", "jp2id"), true);
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[1], "mencari", "id2jp"), false);
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[3], "tepat waktu", "jp2id"), true);
assert.equal(isRecallAnswerCorrect(SAMPLE_CARDS[3], "keburu", "jp2id"), true);

// 3. Auto-IME Romaji -> Kana
assert.equal(convertMixedRomajiToKana("mimasu"), "みます");
assert.equal(convertMixedRomajiToKana("sagashimasu"), "さがします");
assert.equal(convertMixedRomajiToKana("renrakushimasu"), "れんらくします");
assert.equal(convertLiveRomajiInput("sagas"), "さがs");
assert.equal(convertLiveRomajiInput("sagashi"), "さがし");
assert.equal(convertLiveRomajiInput("kitte"), "きって");

// 4. Two-way buildKotobaQuizQuestions
const jp2idRecall = buildKotobaQuizQuestions(SAMPLE_CARDS, { count: 5, mode: "recall", dir: "jp2id" });
assert.equal(jp2idRecall.length, 5);
assert.equal(jp2idRecall.every((q) => q.dir === "jp2id" && q.romaji === "" && q.hint.includes("Indonesia")), true);

const id2jpMcq = buildKotobaQuizQuestions(SAMPLE_CARDS, { count: 5, mode: "mcq", dir: "id2jp" });
assert.equal(id2jpMcq.length, 5);
assert.equal(id2jpMcq.every((q) => q.dir === "id2jp" && q.romaji === "" && q.options.length === 4), true);

const mixQuiz = buildKotobaQuizQuestions(SAMPLE_CARDS, { count: 5, mode: "mixed", dir: "mix" });
assert.equal(mixQuiz.some((q) => q.dir === "jp2id") && mixQuiz.some((q) => q.dir === "id2jp"), true);

// 5. Graduated hint (maxReveal <= 3)
const h1 = buildKotobaHintState(SAMPLE_CARDS[1], 1, "id2jp");
const h3 = buildKotobaHintState(SAMPLE_CARDS[1], 5, "id2jp");
assert.equal(h1.revealedCount, 1);
assert.equal(h1.prefix, "さ");
assert.equal(h3.revealedCount <= 3, true);
assert.equal(h3.revealedCount, 3);
assert.equal(h3.prefix, "さがし");
const hShort = buildKotobaHintState({ kana: "て", kanji: "手", arti: "tangan" }, 3, "id2jp");
assert.equal(hShort.revealedCount, 0);

// 6. Kana blocks
const units = splitKotobaKanaUnits("しゃしん");
assert.deepEqual(units, ["しゃ", "し", "ん"]);
const blocksRes = buildKotobaKanaBlocks(SAMPLE_CARDS[1], SAMPLE_CARDS);
assert.deepEqual(blocksRes.units, ["さ", "が", "し", "ま", "す"]);
assert.ok(blocksRes.blocks.length > blocksRes.units.length);

// 7. Retry evaluation & queue insertion (+3..5, max 3x, 2 misses -> auto blocks)
let rec = createKotobaRetryRecord();
const att1 = evaluateKotobaAttempt(rec, { isCorrect: false, usedHint: false });
assert.equal(att1.shouldQueueRetry, true);
assert.equal(att1.shouldAutoOpenBlocks, false);
assert.ok(att1.offset >= 3 && att1.offset <= 5);
rec = att1.record;

const att2 = evaluateKotobaAttempt(rec, { isCorrect: false, usedHint: false });
assert.equal(att2.shouldQueueRetry, true);
assert.equal(att2.shouldAutoOpenBlocks, true);
rec = att2.record;

const att3 = evaluateKotobaAttempt(rec, { isCorrect: false, usedHint: false });
assert.equal(att3.shouldQueueRetry, true);
rec = att3.record;

const att4 = evaluateKotobaAttempt(rec, { isCorrect: false, usedHint: false });
assert.equal(att4.shouldQueueRetry, false);

const queue = insertKotobaRetryOffset([{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }, { id: "e" }], 0, { id: "a" }, 3);
assert.equal(queue[4].id, "a");
assert.equal(queue[4]._isRetry, true);

// 8. Emoji gating
assert.equal(shouldShowKotobaPromptEmoji({ scope: "all", mode: "mcq", dir: "id2jp", emojiSize: "large", quizEmojiOnId2Jp: true }), false);
assert.equal(shouldShowKotobaPromptEmoji({ scope: "bab", mode: "mcq", dir: "jp2id", emojiSize: "large", quizEmojiOnId2Jp: true }), false);
assert.equal(shouldShowKotobaPromptEmoji({ scope: "bab", mode: "mcq", dir: "id2jp", emojiSize: "large", quizEmojiOnId2Jp: false }), false);
assert.equal(shouldShowKotobaPromptEmoji({ scope: "bab", mode: "mcq", dir: "id2jp", emojiSize: "large", quizEmojiOnId2Jp: true }), true);

// 9. Micro-batch count presets
assert.equal(clampKotobaQuizCount(5), 5);
assert.equal(clampKotobaQuizCount(10), 10);
assert.equal(clampKotobaQuizCount(20), 20);

console.log("OK: N4 kotoba recall & study engine tests passed");
