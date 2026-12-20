/**
 * Suite uji otomatis JFT-Basic A2 · N4 Tryout (Ticket 06):
 * - Mode Full (JFT A2 · N5 + N4): tepat 17 N5 + 34 N4 = 51 soal (5+10, 4+8, 4+8, 1 bacaan N5 + 2 bacaan N4)
 * - Mode Only N4 (Bab 26–50): tepat 0 N5 + 51 N4 = 51 soal (15+12+12+12, 3 bacaan utuh N4)
 * - Determinisme TO 1/2/3, prioritas 0/N jftSeenCounts, invarian CAT, skor 10–250 + byLevel, Draft & PDF A4.
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

import { N5_JFT_PACK } from "../web/jft/data/n5-jft-pack.js";
import {
  JFT_PACK_PRESETS,
  JFT_SECTION_BLUEPRINT,
  assembleJftExam,
  buildJftN4Pools
} from "../web/jft/jft-sampler.js";
import {
  JFT_LISTENING_MAX_PLAYS,
  JFT_MAX_SCORE,
  JFT_MIN_SCORE,
  JFT_PASS_SCORE,
  canEnterAudioGate,
  canNavigateToQuestion,
  canPlayListeningQuestion,
  canStartJftExam,
  computeJftScore,
  deserializeJftDraft,
  formatJftClock,
  isJftDesktopAllowed,
  serializeJftDraft
} from "../web/jft/jft.js";
import { buildJftPrintableHtml } from "../web/jft/jft-pdf.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");

const sb = { window: {} };
vm.createContext(sb);
const load = (rel) => vm.runInContext(readFileSync(join(dataDir, rel), "utf8"), sb, { filename: rel });

for (const blk of ["26-30", "31-35", "36-40", "41-45", "46-50"]) {
  load(`kotoba-${blk}.js`);
  load(`kanji-${blk}.js`);
  load(`dokkai-${blk}.js`);
  load(`choukai-${blk}.js`);
}
load("kotoba-tambahan-42-46.js");
load("kotoba-tambahan-47-50.js");
load("kaiwa-casual-26-50.js");
load("kaiwa-quiz-26-50.js");
load("kaiwa-situasi-n4.js");
for (let b = 26; b <= 50; b++) {
  load(`bank/bab-${b}.js`);
}

const n4Pools = buildJftN4Pools({
  bankByBab: sb.window.MNN_N4_BANK,
  kotobaByBab: sb.window.MNN_N4_KOTOBA,
  kanjiList: sb.window.MNN_N4_KANJI,
  kaiwaBookQuiz: sb.window.MNN_N4_KAIWA_QUIZ,
  kaiwaSituasi: sb.window.MNN_N4_KAIWA_SITUASI,
  kaiwaCasualExtra: sb.window.MNN_N4_KAIWA_CASUAL_EXTRA,
  choukaiByBab: sb.window.MNN_N4_CHOUKAI,
  dokkaiByBab: sb.window.MNN_N4_DOKKAI
});

assert.equal(JFT_SECTION_BLUEPRINT.reduce((s, x) => s + x.count, 0), 51);
assert.equal(JFT_PACK_PRESETS.length, 4);

// 1. Mode Full (full_a2): tepat 17 N5 + 34 N4 = 51 soal
const fullTo1 = assembleJftExam({ scope: "full_a2", packId: "pack_1", n4Pools, n5Pack: N5_JFT_PACK });
assert.equal(fullTo1.validation.valid, true, `full_a2 TO1 invalid: ${fullTo1.validation.errors.join("; ")}`);
assert.equal(fullTo1.questions.length, 51);
assert.equal(fullTo1.summary.byLevel.N5, 17);
assert.equal(fullTo1.summary.byLevel.N4, 34);

const expectedFullSplit = [
  { sec: 1, total: 15, n5: 5, n4: 10 },
  { sec: 2, total: 12, n5: 4, n4: 8 },
  { sec: 3, total: 12, n5: 4, n4: 8 },
  { sec: 4, total: 12, n5: 4, n4: 8 }
];
for (const exp of expectedFullSplit) {
  const qs = fullTo1.questions.filter((q) => q.section === exp.sec);
  assert.equal(qs.length, exp.total);
  assert.equal(qs.filter((q) => q.level === "N5").length, exp.n5, `Seksi ${exp.sec} Full wajib ${exp.n5} N5`);
  assert.equal(qs.filter((q) => q.level === "N4").length, exp.n4, `Seksi ${exp.sec} Full wajib ${exp.n4} N4`);
}

// Determinisme TO 1 & perbedaan dengan TO 2 / TO 3
const fullTo1Again = assembleJftExam({ scope: "full_a2", packId: "pack_1", n4Pools, n5Pack: N5_JFT_PACK });
assert.deepEqual(
  fullTo1.questions.map((q) => q.sourceId),
  fullTo1Again.questions.map((q) => q.sourceId)
);
const fullTo2 = assembleJftExam({ scope: "full_a2", packId: "pack_2", n4Pools, n5Pack: N5_JFT_PACK });
const fullTo3 = assembleJftExam({ scope: "full_a2", packId: "pack_3", n4Pools, n5Pack: N5_JFT_PACK });
assert.equal(fullTo2.validation.valid, true);
assert.equal(fullTo3.validation.valid, true);
assert.notDeepEqual(fullTo1.questions.map((q) => q.sourceId), fullTo2.questions.map((q) => q.sourceId));
assert.notDeepEqual(fullTo2.questions.map((q) => q.sourceId), fullTo3.questions.map((q) => q.sourceId));

// 2. Mode Only N4 (n4_only): 0 N5 + 51 N4 = 51 soal, tetap jalan tanpa n5Pack
const onlyN4To1 = assembleJftExam({ scope: "n4_only", packId: "pack_1", n4Pools, n5Pack: null });
assert.equal(onlyN4To1.validation.valid, true);
assert.equal(onlyN4To1.questions.length, 51);
assert.equal(onlyN4To1.summary.byLevel.N5, 0);
assert.equal(onlyN4To1.summary.byLevel.N4, 51);
const onlySec4 = onlyN4To1.questions.filter((q) => q.section === 4);
assert.equal(new Set(onlySec4.map((q) => q.passageId)).size, 3);

// 3. Prioritas 0/N jftSeenCounts pada smart_rare
const heavySeen = {};
fullTo1.questions.forEach((q) => {
  if (q.sourceId) heavySeen[q.sourceId] = 5;
});
const rareRun = assembleJftExam({ scope: "n4_only", packId: "smart_rare", seenCounts: heavySeen, n4Pools, n5Pack: null });
assert.equal(rareRun.validation.valid, true);
const overlapCount = rareRun.questions.filter((q) => heavySeen[q.sourceId]).length;
assert.ok(overlapCount < 15, `Expected smart_rare to prioritize unseen items, got overlap ${overlapCount}`);

// 4. Invarian CAT, Skor 10–250, byLevel breakdown & Draft roundtrip
assert.equal(isJftDesktopAllowed({ isHardPhone: true }, 1280), false);
assert.equal(isJftDesktopAllowed({ isHardPhone: false }, 500), false);
assert.equal(isJftDesktopAllowed({ isHardPhone: false }, 1280), true);

assert.equal(canEnterAudioGate({ selectedPackId: "pack_1", packLocked: true, assembledPack: fullTo1 }), true);
assert.equal(canEnterAudioGate({ selectedPackId: "pack_1", packLocked: false, assembledPack: fullTo1 }), false);
assert.equal(canStartJftExam({ selectedPackId: "pack_1", packLocked: true, assembledPack: fullTo1, audioTested: true, audioConfirmed: true }), true);
assert.equal(canNavigateToQuestion(2, 2), true);
assert.equal(canNavigateToQuestion(1, 2), false);
assert.equal(canPlayListeningQuestion({ u1: 1 }, "u1", JFT_LISTENING_MAX_PLAYS), true);
assert.equal(canPlayListeningQuestion({ u1: 2 }, "u1", JFT_LISTENING_MAX_PLAYS), false);
assert.equal(formatJftClock(125), "02:05");

const allCorrectAns = {};
const allWrongAns = {};
fullTo1.questions.forEach((q) => {
  allCorrectAns[q.uid] = q.answer;
  allWrongAns[q.uid] = (q.answer + 1) % 4;
});
const maxScore = computeJftScore(fullTo1.questions, allCorrectAns);
const minScore = computeJftScore(fullTo1.questions, allWrongAns);
assert.equal(maxScore.scaledScore, JFT_MAX_SCORE);
assert.equal(maxScore.passed, true);
assert.equal(maxScore.byLevel.N5.pct, 100);
assert.equal(maxScore.byLevel.N4.pct, 100);
assert.equal(minScore.scaledScore, JFT_MIN_SCORE);
assert.equal(minScore.passed, false);
assert.ok(JFT_PASS_SCORE === 200);

const draftStr = serializeJftDraft({
  scope: "full_a2",
  packId: "pack_1",
  assembledPack: fullTo1,
  activeSection: 2,
  activeUid: fullTo1.questions[15].uid,
  answers: { [fullTo1.questions[0].uid]: 1 },
  flagged: [fullTo1.questions[15].uid],
  listeningPlays: {},
  remainingSec: 2500,
  startedAt: Date.now()
});
const parsedDraft = deserializeJftDraft(draftStr);
assert.equal(parsedDraft.scope, "full_a2");
assert.equal(parsedDraft.activeSection, 2);
assert.equal(parsedDraft.remainingSec, 2500);

// 5. PDF A4 (5 pengaman cetak + header mode + badge level + breakdown N5 vs N4)
const htmlFull = buildJftPrintableHtml(fullTo1, { score: maxScore, durationSec: 900, finishReason: "Simulasi" }, allCorrectAns, {
  profileName: "Budi",
  filterMode: "all",
  showFurigana: true
});
assert.match(htmlFull, /#ffffff/);
assert.match(htmlFull, /size:\s*A4 portrait/);
assert.match(htmlFull, /line-height:\s*2\.08/);
assert.match(htmlFull, /break-inside:\s*avoid/);
assert.match(htmlFull, /Full · JFT A2/);
assert.match(htmlFull, /\[N5\]|N5/);
assert.match(htmlFull, /\[N4\]|N4/);
assert.match(htmlFull, /Breakdown Level N5 vs N4/);

// 6. Milestone B (v23 / N5 v66 Parity): modal konfirmasi terpusat, tombol flag amber, & filter hasil Ragu-ragu
const jftCode = readFileSync(join(root, "web", "jft", "jft.js"), "utf8");
assert.match(jftCode, /id="jftConfirmModal"/);
assert.match(jftCode, /id="btnJftConfirmJumpFlag"/);
assert.match(jftCode, /id="btnJftConfirmJumpEmpty"/);
assert.match(jftCode, /jft-btn-warn"[\s\S]{0,60}id="btnJftFlag"/);
assert.match(jftCode, /state\.reviewFilter === "flagged"/);
assert.match(jftCode, /\["flagged", `🚩 Ragu-ragu/);

console.log(
  `OK: test-jft N4 lulus (Full=17N5+34N4, OnlyN4=51N4, TO1/2/3 deterministik, 0/N, Skor 10–250, Draft, PDF A4, & Modal Konfirmasi/Ragu-ragu valid).`
);
