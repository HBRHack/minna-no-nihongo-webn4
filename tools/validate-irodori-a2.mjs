/**
 * Validator Permanen Modul Irodori A2 (初級 1 & 初級 2 — N4 Pendamping Hidup & Kerja).
 *
 * Pemakaian:
 *   node tools/validate-irodori-a2.mjs               # Mode penuh: Shokyuu 1 + Shokyuu 2 (36 bab · 147 Can-do · 735 uji)
 *   node tools/validate-irodori-a2.mjs --milestone=1 # Mode Milestone 1: Shokyuu 1 saja (18 bab · 69 Can-do · 345 uji)
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const n4Root = fileURLToPath(new URL("..", import.meta.url));
const webDir = join(n4Root, "web");
const irodoriDir = join(webDir, "irodori");
const dataDir = join(irodoriDir, "data");

const isMilestone1 = process.argv.includes("--milestone=1");
const targetVolumes = isMilestone1 ? ["s1"] : ["s1", "s2"];

const KANJI_RE = /[\u4e00-\u9faf々ヶ]/;
const KANJI_GLOBAL_RE = /[\u4e00-\u9faf々ヶ]+/g;
const FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+|[0-9０-９]+(?:つ|キロ)|[A-Za-z][A-Za-z0-9-]*)\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g;
const BAD_AUDIO_RE = /[\u4e00-\u9faf々ヶ[\]A-Za-z0-9]/;

const EXPECTED_META = {
  s1: { topics: 9, lessons: 18, candos: 69 },
  s2: { topics: 9, lessons: 18, candos: 78 }
};
const EXPECTED_S2_SCRIPTS = [
  "./data/s2-vocab.js",
  "./data/s2-bab-01-06.js",
  "./data/s2-cando-tests-01-06.js",
  "./data/s2-bab-07-12.js",
  "./data/s2-cando-tests-07-12.js",
  "./data/s2-bab-13-18.js",
  "./data/s2-cando-tests-13-18.js"
];

const problems = [];
const fail = (msg) => problems.push(msg);

function checkBracketsBalanced(label, text) {
  let depth = 0;
  for (const ch of String(text || "")) {
    if (ch === "[") depth += 1;
    else if (ch === "]") {
      depth -= 1;
      if (depth < 0) {
        fail(`${label}: kurung siku ']' tidak berpasangan`);
        return;
      }
    }
  }
  if (depth !== 0) fail(`${label}: kurung siku '[' tidak berpasangan (sisa ${depth})`);
}

function checkJp(label, raw) {
  const s = String(raw ?? "");
  checkBracketsBalanced(label, s);
  const stripped = s.replace(FURIGANA_PAIR_RE, "");
  const bare = stripped.match(KANJI_GLOBAL_RE);
  if (bare) {
    fail(`${label}: kanji tanpa furigana -> ${[...new Set(bare)].join(", ")}`);
  }
  const withoutPlaceholders = label.endsWith(".explain")
    ? stripped.replace(/\[[a-z][a-z0-9 /_-]*\]/g, "")
    : stripped;
  if (withoutPlaceholders.includes("[") || withoutPlaceholders.includes("]")) {
    fail(`${label}: kurung siku '[' / ']' tidak valid setelah strip furigana -> ${withoutPlaceholders.slice(0, 80)}`);
  }
}

function checkAudio(label, raw) {
  const s = String(raw ?? "");
  if (!s.trim()) {
    fail(`${label}: audio kosong`);
    return;
  }
  if (BAD_AUDIO_RE.test(s)) {
    fail(`${label}: audio wajib 100% kana murni (tanpa kanji/[]/ASCII/angka) -> ${s.slice(0, 80)}`);
  }
}

function loadIntoSandbox(relPath, sandbox) {
  const fp = join(dataDir, relPath);
  if (!existsSync(fp)) {
    fail(`File data tidak ditemukan: web/irodori/data/${relPath}`);
    return false;
  }
  vm.runInContext(readFileSync(fp, "utf8"), sandbox, { filename: fp });
  return true;
}

/* 1. Muat fondasi, metadata, pocket, emoji, tools */
const sb = { window: {} };
vm.createContext(sb);
for (const f of ["irodori-meta.js", "irodori-pocket.js", "irodori-emoji.js"]) {
  loadIntoSandbox(f, sb);
}
const toolsPath = join(irodoriDir, "irodori-tools.js");
if (!existsSync(toolsPath)) fail("File web/irodori/irodori-tools.js tidak ditemukan");
else vm.runInContext(readFileSync(toolsPath, "utf8"), sb, { filename: toolsPath });

const meta = sb.window.MNN_IRODORI_A2_META || {};
const pocket = sb.window.MNN_IRODORI_A2_POCKET || {};
const emoji = sb.window.MNN_IRODORI_A2_EMOJI || {};
const T = sb.window.MNN_IRODORI_TOOLS;

if (meta.storageKey !== "mnn_n4_irodori_a2_v1") {
  fail(`irodori-meta.js: storageKey harus "mnn_n4_irodori_a2_v1" (ditemukan ${JSON.stringify(meta.storageKey)})`);
}
if (!T || T.STORAGE_KEY !== "mnn_n4_irodori_a2_v1") {
  fail(`irodori-tools.js: STORAGE_KEY harus "mnn_n4_irodori_a2_v1"`);
}

if (!isMilestone1) {
  const actualScripts = Array.from(sb.window.MNN_IRODORI_A2_S2_SCRIPTS || []);
  if (JSON.stringify(actualScripts) !== JSON.stringify(EXPECTED_S2_SCRIPTS)) {
    fail(`MNN_IRODORI_A2_S2_SCRIPTS tidak lengkap: ${JSON.stringify(actualScripts)}`);
  }
}

/* 2. Validasi Metadata, Pocket, Emoji */
for (const vol of ["s1", "s2"]) {
  const exp = EXPECTED_META[vol];
  const vmData = meta.volumes && meta.volumes[vol];
  if (!vmData) {
    fail(`irodori-meta.js: volumes.${vol} tidak ditemukan`);
    continue;
  }
  if ((vmData.topics || []).length !== exp.topics) fail(`meta.${vol}.topics harus ${exp.topics}`);
  if ((vmData.lessons || []).length !== exp.lessons) fail(`meta.${vol}.lessons harus ${exp.lessons}`);
  if ((vmData.candos || []).length !== exp.candos) fail(`meta.${vol}.candos harus ${exp.candos}`);
  const seenNo = new Set();
  (vmData.topics || []).forEach((t) => checkJp(`meta.${vol}.topic.${t.id}`, t.titleJp));
  (vmData.lessons || []).forEach((l) => checkJp(`meta.${vol}.lesson.${l.num}`, l.titleJp));
  (vmData.candos || []).forEach((c) => {
    if (seenNo.has(c.no)) fail(`meta.${vol}: duplikat Can-do ${c.no}`);
    seenNo.add(c.no);
    checkJp(`meta.${vol}.cando.${c.no}.act`, c.activityTitleJp);
    checkJp(`meta.${vol}.cando.${c.no}.title`, c.titleJp);
    checkAudio(`meta.${vol}.cando.${c.no}.audio`, c.audio);
  });
}

if (!Array.isArray(pocket.emergencyPhrases) || !pocket.emergencyPhrases.length) fail("pocket.emergencyPhrases kosong");
if (!Array.isArray(pocket.numbersAndCounters) || !pocket.numbersAndCounters.length) fail("pocket.numbersAndCounters kosong");
if (!Array.isArray(pocket.signboardGlossary) || !pocket.signboardGlossary.length) fail("pocket.signboardGlossary kosong");
if (!Array.isArray(pocket.miniTasks) || !pocket.miniTasks.length) fail("pocket.miniTasks kosong");
(pocket.emergencyPhrases || []).forEach((p, i) => {
  checkJp(`pocket.emergency[${i}]`, p.jp);
  checkAudio(`pocket.emergency[${i}].audio`, p.audio);
});
(pocket.numbersAndCounters || []).forEach((g) => (g.items || []).forEach((it, i) => {
  checkJp(`pocket.numbers.${g.id}[${i}]`, it.jp);
  checkAudio(`pocket.numbers.${g.id}[${i}].audio`, it.audio);
}));
(pocket.signboardGlossary || []).forEach((sg, i) => {
  checkJp(`pocket.signs[${i}]`, sg.jp);
  checkJp(`pocket.signs[${i}].note`, sg.note);
  checkAudio(`pocket.signs[${i}].audio`, sg.audio);
});
(pocket.miniTasks || []).forEach((tk, i) => {
  checkJp(`pocket.tasks[${i}].prompt`, tk.prompt);
  checkJp(`pocket.tasks[${i}].modelJp`, tk.modelJp);
  checkAudio(`pocket.tasks[${i}].audio`, tk.audio);
});
if (typeof emoji.getLessonEmoji !== "function") fail("irodori-emoji.js: getLessonEmoji tidak ditemukan");

/* 3. Muat file konten sesuai mode */
for (const vol of targetVolumes) {
  for (const f of [
    `${vol}-vocab.js`,
    `${vol}-bab-01-06.js`,
    `${vol}-bab-07-12.js`,
    `${vol}-bab-13-18.js`,
    `${vol}-cando-tests-01-06.js`,
    `${vol}-cando-tests-07-12.js`,
    `${vol}-cando-tests-13-18.js`
  ]) {
    loadIntoSandbox(f, sb);
  }
}

const lessonsAll = sb.window.MNN_IRODORI_A2_LESSONS || {};
const vocabAll = sb.window.MNN_IRODORI_A2_VOCAB || {};
const testsAll = sb.window.MNN_IRODORI_A2_CANDO_TESTS || {};

const totals = {
  babs: 0,
  dialogs: 0,
  dialogLines: 0,
  cards: 0,
  grammar: 0,
  tips: 0,
  quiz: 0,
  vocab: 0,
  candos: 0,
  testItems: 0
};

for (const vol of targetVolumes) {
  for (let bab = 1; bab <= 18; bab++) {
    const ld = lessonsAll[vol] && lessonsAll[vol][String(bab)];
    if (!ld) {
      fail(`${vol} Bab ${bab}: data pelajaran hilang`);
      continue;
    }
    totals.babs += 1;

    const dialogs = Array.isArray(ld.dialogs) ? ld.dialogs : [];
    if (dialogs.length !== 6) fail(`${vol} Bab ${bab}: dialogs harus tepat 6 (ditemukan ${dialogs.length})`);
    totals.dialogs += dialogs.length;
    dialogs.forEach((d, di) => {
      checkJp(`${vol}.b${bab}.d${di}.title`, d.title);
      checkJp(`${vol}.b${bab}.d${di}.context`, d.context);
      if (!String(d.note || "").trim()) fail(`${vol}.b${bab}.d${di}: note wajib terisi`);
      else checkJp(`${vol}.b${bab}.d${di}.note`, d.note);
      const lines = Array.isArray(d.lines) ? d.lines : [];
      if (lines.length < 4 || lines.length > 8) fail(`${vol}.b${bab}.d${di}: jumlah baris tidak wajar (${lines.length})`);
      totals.dialogLines += lines.length;
      lines.forEach((ln, li) => {
        if (!ln.speaker || !ln.jp || !ln.romaji || !ln.id) fail(`${vol}.b${bab}.d${di}.l${li}: field wajib kosong`);
        if (ln.gender !== "male" && ln.gender !== "female") fail(`${vol}.b${bab}.d${di}.l${li}: gender harus male/female`);
        if (li > 0 && lines[li - 1].speaker === ln.speaker) {
          fail(`${vol}.b${bab}.d${di}.l${li}: speaker berurutan sama (${ln.speaker})`);
        }
        checkJp(`${vol}.b${bab}.d${di}.l${li}.speaker`, ln.speaker);
        checkJp(`${vol}.b${bab}.d${di}.l${li}.jp`, ln.jp);
        checkAudio(`${vol}.b${bab}.d${di}.l${li}.audio`, ln.audio);
      });
    });

    const cards = Array.isArray(ld.cards) ? ld.cards : [];
    if (cards.length < 3) fail(`${vol} Bab ${bab}: cards minimal 3`);
    totals.cards += cards.length;
    cards.forEach((c, ci) => {
      checkJp(`${vol}.b${bab}.c${ci}.title`, c.title);
      checkJp(`${vol}.b${bab}.c${ci}.jp`, c.jp);
      if (c.audio) checkAudio(`${vol}.b${bab}.c${ci}.audio`, c.audio);
    });

    const grammar = Array.isArray(ld.grammar) ? ld.grammar : [];
    if (grammar.length < 3) fail(`${vol} Bab ${bab}: grammar minimal 3`);
    totals.grammar += grammar.length;
    grammar.forEach((g, gi) => {
      checkJp(`${vol}.b${bab}.g${gi}.title`, g.title);
      if (g.pattern) checkJp(`${vol}.b${bab}.g${gi}.pattern`, g.pattern);
      checkJp(`${vol}.b${bab}.g${gi}.explain`, g.explain);
      const exs = Array.isArray(g.examples) ? g.examples : [];
      if (exs.length < 2) fail(`${vol}.b${bab}.g${gi}: examples minimal 2`);
      exs.forEach((ex, ei) => checkJp(`${vol}.b${bab}.g${gi}.ex${ei}.jp`, ex.jp));
    });

    const tips = Array.isArray(ld.tips) ? ld.tips : [];
    if (tips.length < 2) fail(`${vol} Bab ${bab}: tips minimal 2`);
    totals.tips += tips.length;
    tips.forEach((tp, ti) => {
      checkJp(`${vol}.b${bab}.t${ti}.title`, tp.title);
      checkJp(`${vol}.b${bab}.t${ti}.body`, tp.body);
    });

    const quiz = Array.isArray(ld.quiz) ? ld.quiz : [];
    if (quiz.length < 6) fail(`${vol} Bab ${bab}: quiz minimal 6`);
    totals.quiz += quiz.length;
    quiz.forEach((q, qi) => {
      checkJp(`${vol}.b${bab}.q${qi}.prompt`, q.prompt);
      if (q.audio) checkAudio(`${vol}.b${bab}.q${qi}.audio`, q.audio);
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        fail(`${vol}.b${bab}.q${qi}: options wajib 4`);
      } else {
        if (new Set(q.options).size !== 4) fail(`${vol}.b${bab}.q${qi}: ditemukan opsi duplikat`);
        q.options.forEach((o, oi) => checkJp(`${vol}.b${bab}.q${qi}.o${oi}`, o));
      }
      if (!Array.isArray(q.optionRomajis) || q.optionRomajis.length !== 4) {
        fail(`${vol}.b${bab}.q${qi}: optionRomajis wajib 4`);
      }
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
        fail(`${vol}.b${bab}.q${qi}: answer harus 0..3`);
      }
      if (!String(q.explain || "").trim()) fail(`${vol}.b${bab}.q${qi}: explain wajib terisi`);
      else checkJp(`${vol}.b${bab}.q${qi}.explain`, q.explain);
    });

    const vGroups = vocabAll[vol] && vocabAll[vol][String(bab)];
    if (!Array.isArray(vGroups) || !vGroups.length) {
      fail(`${vol} Vocab Bab ${bab}: kosong`);
    } else {
      const seenJp = new Set();
      const seenEmoji = new Set();
      let count = 0;
      vGroups.forEach((g, gi) => {
        checkJp(`${vol}.v${bab}.g${gi}.group`, g.group);
        (g.items || []).forEach((it, ii) => {
          count += 1;
          totals.vocab += 1;
          if (!it.jp || !it.romaji || !it.id || !it.emoji) fail(`${vol}.v${bab}.g${gi}[${ii}]: field wajib kosong`);
          if (it.kind !== "word" && it.kind !== "statement") fail(`${vol}.v${bab}.g${gi}[${ii}]: kind tidak valid`);
          if (seenJp.has(it.jp)) fail(`${vol} Vocab Bab ${bab}: duplikat jp -> ${it.jp}`);
          seenJp.add(it.jp);
          if (seenEmoji.has(it.emoji)) fail(`${vol} Vocab Bab ${bab}: duplikat emoji -> ${it.emoji}`);
          seenEmoji.add(it.emoji);
          checkJp(`${vol}.v${bab}.g${gi}[${ii}].jp`, it.jp);
          checkAudio(`${vol}.v${bab}.g${gi}[${ii}].audio`, it.audio);
        });
      });
      if (count < 30) fail(`${vol} Vocab Bab ${bab}: minimal 30 item (ditemukan ${count})`);
    }
  }

  const candos = meta.volumes[vol].candos || [];
  const seenIds = new Set();
  candos.forEach((c) => {
    totals.candos += 1;
    const bank = testsAll[vol] && testsAll[vol][c.no];
    if (!bank || !Array.isArray(bank.items)) {
      fail(`${vol} Uji Can-do ${c.no}: bank uji hilang`);
      return;
    }
    if (bank.lesson !== c.lesson) fail(`${vol} Uji Can-do ${c.no}: lesson ${bank.lesson} != meta ${c.lesson}`);
    if (bank.items.length !== 5) fail(`${vol} Uji Can-do ${c.no}: wajib tepat 5 soal (ditemukan ${bank.items.length})`);
    const typeCount = bank.items.filter((it) => it.type === "type-answer").length;
    const audioCount = bank.items.filter((it) => it.type === "audio-choice").length;
    if (typeCount < 2) fail(`${vol} Uji Can-do ${c.no}: minimal 2 type-answer`);
    if (audioCount < 2) fail(`${vol} Uji Can-do ${c.no}: minimal 2 audio-choice`);
    bank.items.forEach((it) => {
      totals.testItems += 1;
      if (!it.id || seenIds.has(it.id)) fail(`${vol} Uji Can-do ${c.no}: id kosong/duplikat (${it.id})`);
      seenIds.add(it.id);
      checkJp(`${vol}.ct${c.no}.${it.id}.instruction`, it.instruction);
      checkJp(`${vol}.ct${c.no}.${it.id}.scenario`, it.scenario);
      checkJp(`${vol}.ct${c.no}.${it.id}.prompt`, it.prompt);
      checkJp(`${vol}.ct${c.no}.${it.id}.explain`, it.explain);
      if (it.type === "type-answer") {
        checkJp(`${vol}.ct${c.no}.${it.id}.answer`, it.answer);
        if (!Array.isArray(it.accepted) || !it.accepted.length) {
          fail(`${vol}.ct${c.no}.${it.id}: accepted kosong`);
        } else {
          it.accepted.forEach((acc, ai) => {
            if (/[\[\]]/.test(String(acc))) fail(`${vol}.ct${c.no}.${it.id}.accepted[${ai}]: tidak boleh ada '[' atau ']'`);
          });
        }
        const kana = T.stripToPureKana(it.answer);
        const kanji = T.stripToKanjiText(it.answer);
        if (!T.isCandoTypeAnswerCorrect(it, kana)) fail(`${vol}.ct${c.no}.${it.id}: tidak menerima kana murni -> ${kana}`);
        if (!T.isCandoTypeAnswerCorrect(it, kanji)) fail(`${vol}.ct${c.no}.${it.id}: tidak menerima kanji biasa -> ${kanji}`);
      } else if (it.type === "audio-choice") {
        checkAudio(`${vol}.ct${c.no}.${it.id}.audio`, it.audio);
        if (!Array.isArray(it.options) || it.options.length !== 4) fail(`${vol}.ct${c.no}.${it.id}: options wajib 4`);
        else {
          if (new Set(it.options).size !== 4) fail(`${vol}.ct${c.no}.${it.id}: opsi duplikat`);
          it.options.forEach((o, oi) => checkJp(`${vol}.ct${c.no}.${it.id}.o${oi}`, o));
        }
        if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer > 3) fail(`${vol}.ct${c.no}.${it.id}: answer harus 0..3`);
      } else {
        fail(`${vol}.ct${c.no}.${it.id}: type tidak dikenal (${it.type})`);
      }
    });
  });
}

/* 4. Shell, Precache SW, ADR-0004, & Isolasi Storage */
const indexHtml = readFileSync(join(irodoriDir, "index.html"), "utf8");
const inlineScripts = [...indexHtml.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>/gi)];
if (inlineScripts.length > 0) fail(`web/irodori/index.html: dilarang inline <script> (${inlineScripts.length} ditemukan)`);
if (/https?:\/\/(fonts\.googleapis|fonts\.gstatic|cdn\.)/i.test(indexHtml)) {
  fail("web/irodori/index.html: dilarang CDN/Google Fonts eksternal");
}

const swText = readFileSync(join(webDir, "sw.js"), "utf8");
for (const rel of [
  "./irodori/",
  "./irodori/index.html",
  "./irodori/manifest.webmanifest",
  "./irodori/icon-irodori.svg",
  "./irodori/irodori.css",
  "./irodori/irodori-audio.js",
  "./irodori/irodori-tools.js",
  "./irodori/irodori.js",
  "./irodori/data/irodori-meta.js",
  "./irodori/data/irodori-pocket.js",
  "./irodori/data/irodori-emoji.js",
  "./irodori/data/s1-vocab.js",
  "./irodori/data/s1-bab-01-06.js",
  "./irodori/data/s1-bab-07-12.js",
  "./irodori/data/s1-bab-13-18.js",
  "./irodori/data/s1-cando-tests-01-06.js",
  "./irodori/data/s1-cando-tests-07-12.js",
  "./irodori/data/s1-cando-tests-13-18.js",
  ...(isMilestone1 ? [] : [
    "./irodori/data/s2-vocab.js",
    "./irodori/data/s2-bab-01-06.js",
    "./irodori/data/s2-bab-07-12.js",
    "./irodori/data/s2-bab-13-18.js",
    "./irodori/data/s2-cando-tests-01-06.js",
    "./irodori/data/s2-cando-tests-07-12.js",
    "./irodori/data/s2-cando-tests-13-18.js"
  ])
]) {
  if (!swText.includes(rel)) fail(`web/sw.js: ${rel} belum terdaftar di PRECACHE_URLS`);
}

// Kepatuhan ADR-0004 (Mobile tabbar tautan ../irodori/ tanpa data-mtab + Zero-JFT)
const mobileHtml = readFileSync(join(webDir, "mobile", "index.html"), "utf8");
const mobLinkMatch = mobileHtml.match(/<a\b[^>]*id="linkMobIrodori"[^>]*>/i);
if (!mobLinkMatch) fail("web/mobile/index.html: #linkMobIrodori tidak ditemukan (ADR-0004)");
else {
  if (!/href="\.\.\/irodori\/"/.test(mobLinkMatch[0])) fail("web/mobile/index.html: #linkMobIrodori wajib href=\"../irodori/\"");
  if (/data-mtab/i.test(mobLinkMatch[0])) fail("web/mobile/index.html: #linkMobIrodori tidak boleh memiliki data-mtab (ADR-0004)");
}
if (/jft/i.test(mobileHtml)) fail("web/mobile/index.html: wajib Zero-JFT");

// Isolasi storage: jangan pernah merujuk mnn_n4_profiles_v1 di kode Irodori
for (const dir of [irodoriDir, dataDir]) {
  for (const name of readdirSync(dir)) {
    if (!name.endsWith(".js")) continue;
    const text = readFileSync(join(dir, name), "utf8");
    const codeOnly = text.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
    if (codeOnly.includes("mnn_n4_profiles_v1")) {
      fail(`web/irodori/${dir === dataDir ? "data/" : ""}${name}: tidak boleh merujuk mnn_n4_profiles_v1`);
    }
  }
}

if (problems.length > 0) {
  console.error(`GAGAL validate-irodori-a2 (${problems.length} masalah):`);
  problems.slice(0, 40).forEach((p) => console.error(`  - ${p}`));
  if (problems.length > 40) console.error(`  ... (+${problems.length - 40} lainnya)`);
  process.exit(1);
}

const modeLabel = isMilestone1 ? "Milestone 1 (Shokyuu 1)" : "PENUH (Shokyuu 1 + Shokyuu 2)";
console.log(
  `OK: Irodori A2 ${modeLabel} valid — ${totals.babs} bab, ${totals.dialogs} dialog (${totals.dialogLines} baris), ` +
  `${totals.cards} cards, ${totals.grammar} grammar, ${totals.tips} tips, ${totals.quiz} quiz, ` +
  `${totals.vocab} vocab (0 dup emoji), ${totals.candos} Can-do × 5 = ${totals.testItems} soal uji tanpa hint, ` +
  `0 bare kanji, audio 100% kana murni, 0 inline <script>, patuh ADR-0004.`
);
