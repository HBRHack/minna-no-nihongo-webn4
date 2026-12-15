/**
 * Suite uji otomatis Ujian Akhir N4 Mobile (sampler, validator setup,
 * Komplit 4 Skill, keutuhan bacaan Dokkai 3 sesi, rotasi 0/N finalSeenCounts,
 * Audio Gate kondisional, kuota Listening 2x, skoring, dan Auto-Save Draft).
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

import {
  applyKomplit4SkillPreset,
  assembleMobileFinalExam,
  defaultMobileFinalSetup,
  sanitizeMobileFinalSetup,
  validateMobileFinalSetup
} from "../web/mobile/ujian-akhir/ujian-akhir-sampler.js";
import {
  canPlayMobileChoukai,
  canSkipAudioGate,
  computeMobileFinalScore,
  deserializeDraft,
  formatClock,
  gradeFinalQuestion,
  serializeDraft
} from "../web/mobile/ujian-akhir/ujian-akhir.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");

const sb = { window: {} };
vm.createContext(sb);
const load = (rel) => vm.runInContext(readFileSync(join(dataDir, rel), "utf8"), sb, { filename: rel });

load("kaiwa-quiz-26-50.js");
load("kaiwa-situasi-n4.js");
load("kaiwa-casual-26-50.js");
for (const blk of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
  load(`dokkai-${blk}.js`);
  load(`choukai-${blk}.js`);
}
for (let b = 26; b <= 50; b++) {
  load(`bank/bab-${b}.js`);
}

const pools = {
  bankByBab: sb.window.MNN_N4_BANK,
  kaiwaBookQuiz: sb.window.MNN_N4_KAIWA_QUIZ,
  kaiwaSituasi: sb.window.MNN_N4_KAIWA_SITUASI,
  kaiwaCasualExtra: sb.window.MNN_N4_KAIWA_CASUAL_EXTRA,
  dokkaiByBab: sb.window.MNN_N4_DOKKAI,
  choukaiByBab: sb.window.MNN_N4_CHOUKAI
};

// 1. Default setup covers Bab 26..50 (25 babs)
const def = defaultMobileFinalSetup();
assert.equal(def.selectedBabs.length, 25);
assert.equal(def.selectedBabs[0], 26);
assert.equal(def.selectedBabs[24], 50);
assert.equal(validateMobileFinalSetup(def).valid, true);

// 2. Hard cap > 250 and empty categories rejected
const tooBig = sanitizeMobileFinalSetup({ ...def, includeBank: true, totalDesired: 250, totalInput: "250", includeKaiwa: true, kaiwaCount: 12 });
assert.equal(validateMobileFinalSetup(tooBig).valid, false);
assert.equal(validateMobileFinalSetup({ ...def, includeBank: false }).valid, false);

// 3. Preset Komplit 4 Skill builds all 4 categories cleanly
const komplit = applyKomplit4SkillPreset(def);
assert.equal(komplit.includeBank, true);
assert.equal(komplit.includeKaiwa, true);
assert.equal(komplit.includeDokkai, true);
assert.equal(komplit.includeChoukai, true);

const exam = assembleMobileFinalExam(komplit, pools);
assert.equal(exam.valid, true);
assert.equal(exam.summary.categories.bank, 25);
assert.equal(exam.summary.categories.kaiwa, 8);
assert.equal(exam.summary.categories.dokkai, 8);
assert.equal(exam.summary.categories.choukai, 8);
assert.equal(exam.summary.dokkaiPassages, 2);
assert.equal(exam.questions.length, 49);

// 4. Dokkai intact 4-question passages
const dokQs = exam.questions.filter((q) => q.category === "dokkai");
assert.equal(dokQs.length, 8);
assert.equal(new Set(dokQs.slice(0, 4).map((q) => q.passageId)).size, 1);
assert.equal(new Set(dokQs.slice(4, 8).map((q) => q.passageId)).size, 1);
assert.notEqual(dokQs[0].passageId, dokQs[4].passageId);

// 5. Prioritas 0/N finalSeenCounts: kata yang sudah terlihat dihindari sebelum ronde berikutnya
const onlyBank1 = sanitizeMobileFinalSetup({ ...def, selectedBabs: [26], quotaPerBab: 1, totalDesired: 1, quotaInput: "1", totalInput: "1" });
const bab26Seen = {};
(pools.bankByBab["26"] || []).slice(0, 99).forEach((q) => {
  bab26Seen[`bank_${q.id}`] = 3;
});
const lastItem = (pools.bankByBab["26"] || [])[99];
const roundPick = assembleMobileFinalExam(onlyBank1, pools, { seenCounts: bab26Seen });
assert.equal(roundPick.valid, true);
assert.equal(roundPick.questions[0].seenKey, `bank_${lastItem.id}`);

// 6. Audio Gate kondisional & kuota Listening 2x
assert.equal(canSkipAudioGate(exam.questions.filter((q) => q.category !== "choukai")), true);
assert.equal(canSkipAudioGate(exam.questions), false);
assert.equal(canPlayMobileChoukai({ correctionMode: "drill", playsMap: { x: 9 }, uid: "x" }), true);
assert.equal(canPlayMobileChoukai({ correctionMode: "end", playsMap: { x: 1 }, uid: "x" }), true);
assert.equal(canPlayMobileChoukai({ correctionMode: "end", playsMap: { x: 2 }, uid: "x" }), false);

// 7. Grading, Score, Weak Babs & Auto-Save Draft roundtrip
assert.equal(gradeFinalQuestion({ type: "mcq", answer: 2 }, { selectedOption: 2 }), true);
assert.equal(gradeFinalQuestion({ type: "mcq", answer: 2 }, { selectedOption: 1 }), false);
assert.equal(gradeFinalQuestion({ type: "input", accepted: ["おくれます"] }, { inputValue: "okuremasu" }), true);

const score = computeMobileFinalScore(
  [
    { uid: "q1", category: "bank", bab: 26 },
    { uid: "q2", category: "dokkai", bab: 30 }
  ],
  { q1: { ok: true }, q2: { ok: false } }
);
assert.equal(score.pct, 50);
assert.equal(score.weakBabs[0].bab, 30);

const draftJson = serializeDraft({
  setup: komplit,
  questions: exam.questions.slice(0, 3),
  step: 2,
  answers: { [exam.questions[0].uid]: { selectedOption: 0, ok: true } },
  timeLeftSec: 1200,
  timerMode: "total_60",
  perQSeconds: 30,
  correctionMode: "end",
  choukaiPlays: { [exam.questions[0].uid]: 2 },
  transcriptMode: false
});
const restored = deserializeDraft(draftJson);
assert.equal(restored.step, 2);
assert.equal(restored.correctionMode, "end");
assert.equal(formatClock(125), "02:05");

console.log(
  `OK: test-mobile-final N4 lulus (Komplit=${exam.summary.total} soal, Dokkai utuh=${dokQs.length / 4} bacaan, prioritas 0/N, Draft & Audio Gate valid).`
);
