/**
 * Builder deterministik (seeded) untuk paket soal N5 terkurasi pada JFT-Basic A2 (`web/jft/data/n5-jft-pack.js`).
 * Mengekstrak, menormalisasi, dan memvalidasi soal lintas Bab 1–25 dari repositori sibling `01-minna-no-nihongo-n5`:
 *   - seksi1: 48 soal (16 Kanji baca/arti + 16 Kotoba + 16 Bank Kosakata)
 *   - seksi2: 42 soal (25 Bank Tata Bahasa/Dialog [1/bab] + 11 Kaiwa Kasual + 6 Kaiwa Buku)
 *   - seksi3: 42 soal (Choukai lintas Bab 1–25 & Sesi 1–3 [14/sesi])
 *   - seksi4: 12 bacaan utuh Dokkai × 4 soal = 48 soal (lintas Bab 1–25 & Sesi 1–3 [4/sesi])
 *
 * Jalankan: node tools/build-jft-n5-pack.mjs
 */

import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { jpFuriganaToRomaji } from "../web/core/furigana.js";

const SEED = 20260501;
const QUOTAS = {
  seksi1: 48,
  seksi2: 42,
  seksi3: 42,
  seksi4Passages: 12,
  seksi4Questions: 48
};
const MAX_BYTES = 350 * 1024;

const JP_CHAR_RE = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf々]/;
const FURIGANA_MARKUP_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g;

const n4Root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const repoRoot = resolve(n4Root, "..");
const n5DataDir = join(repoRoot, "01-minna-no-nihongo-n5", "web", "data");
const outPath = join(n4Root, "web", "jft", "data", "n5-jft-pack.js");

function createSeededRng(seed) {
  let a = (Number(seed) >>> 0) || 1;
  return function nextRand() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(list, rng) {
  const arr = Array.isArray(list) ? list.slice() : [];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function stripFurigana(str) {
  return String(str ?? "").replace(FURIGANA_MARKUP_RE, "$1").trim();
}

function extractReading(jpWithFurigana) {
  return String(jpWithFurigana ?? "")
    .replace(FURIGANA_MARKUP_RE, "$2")
    .replace(/[・\s]/g, "")
    .trim();
}

function toRomajiIfJapanese(str, existing = "") {
  const cleanExisting = String(existing ?? "").trim();
  if (cleanExisting) return cleanExisting;
  const raw = String(str ?? "").trim();
  if (!raw || !JP_CHAR_RE.test(raw)) return "";
  return jpFuriganaToRomaji(raw);
}

function cleanOptionExplainPrefix(str) {
  return String(str ?? "").replace(/^[A-D]\s+(?=\()/, "").trim();
}

function shuffleQuestionOptions(q, rng, { stripLetterPrefix = false } = {}) {
  const tagged = q.options.map((opt, idx) => ({
    opt,
    exp: stripLetterPrefix ? cleanOptionExplainPrefix(q.optionExplains[idx]) : String(q.optionExplains[idx] ?? "").trim(),
    isCorrect: idx === q.answer
  }));
  const mixed = shuffleWithRng(tagged, rng);
  return {
    ...q,
    options: mixed.map((x) => x.opt),
    optionExplains: mixed.map((x) => x.exp),
    answer: mixed.findIndex((x) => x.isCorrect)
  };
}

function loadN5Pools() {
  const sb = { window: {} };
  vm.createContext(sb);

  const runFile = (relPath) => {
    const abs = join(n5DataDir, relPath);
    vm.runInContext(readFileSync(abs, "utf8"), sb, { filename: relPath });
  };

  runFile("kotoba-1-25.js");
  runFile("kanji-n5-deck.js");

  const dataFiles = readdirSync(n5DataDir).sort();
  for (const f of dataFiles.filter((name) => /^kaiwa-\d+-\d+\.js$/.test(name))) {
    runFile(f);
  }
  runFile("kaiwa-kasual.js");
  for (const f of dataFiles.filter((name) => /^choukai-\d+-\d+\.js$/.test(name))) {
    runFile(f);
  }
  for (const f of dataFiles.filter((name) => /^dokkai-\d+-\d+\.js$/.test(name))) {
    runFile(f);
  }

  const bankDir = join(n5DataDir, "bank");
  for (const f of readdirSync(bankDir).filter((name) => /^bab-\d+\.js$/.test(name)).sort()) {
    runFile(join("bank", f));
  }

  return {
    kotobaByBab: sb.window.MNN_KOTOBA || {},
    kanjiDeck: Array.isArray(sb.window.MNN_N5_KANJI_DECK) ? sb.window.MNN_N5_KANJI_DECK : [],
    kaiwaCasual: Array.isArray(sb.window.MNN_KAIWA_CASUAL) ? sb.window.MNN_KAIWA_CASUAL : [],
    kaiwaBookQuiz: sb.window.MNN_KAIWA_BOOK_QUIZ || {},
    choukaiByBab: sb.window.MNN_CHOUKAI || {},
    dokkaiByBab: sb.window.MNN_DOKKAI || {},
    bankByBab: sb.window.MNN_BANK || {}
  };
}

function getSkillSessions(entry) {
  if (!entry || typeof entry !== "object") return [];
  const sessions = [];
  if (Array.isArray(entry.questions) || entry.title || Array.isArray(entry.passage)) {
    sessions.push({
      session: 1,
      title: entry.title || "",
      passage: entry.passage,
      questions: Array.isArray(entry.questions) ? entry.questions : []
    });
  }
  if (Array.isArray(entry.extraSessions)) {
    entry.extraSessions.forEach((s, idx) => {
      if (!s || typeof s !== "object") return;
      sessions.push({
        session: Number(s.session) || idx + 2,
        title: s.title || entry.title || "",
        passage: s.passage,
        questions: Array.isArray(s.questions) ? s.questions : []
      });
    });
  }
  return sessions.sort((a, b) => a.session - b.session);
}

function shouldShowKotobaKanji(card) {
  const k = String(card?.kanji ?? "").trim();
  return Boolean(k && !/[0-9０-９]/.test(k));
}

function pickSpreadAcrossBabs(candidatesByBab, totalTarget, rng, usedSourceIds) {
  const picked = [];
  const babOrder = shuffleWithRng(
    Object.keys(candidatesByBab).map(Number).sort((a, b) => a - b),
    rng
  );
  const queues = new Map();
  for (const b of babOrder) {
    queues.set(b, shuffleWithRng(candidatesByBab[b], rng));
  }

  let progress = true;
  while (picked.length < totalTarget && progress) {
    progress = false;
    for (const b of babOrder) {
      if (picked.length >= totalTarget) break;
      const qList = queues.get(b) || [];
      while (qList.length > 0) {
        const cand = qList.shift();
        if (!cand || usedSourceIds.has(cand.sourceId)) continue;
        usedSourceIds.add(cand.sourceId);
        picked.push(cand);
        progress = true;
        break;
      }
    }
  }
  return picked;
}

function buildKanjiItems(kanjiDeck, countRead, countArti, rng, usedSourceIds) {
  const readingPool = [];
  const meaningPool = [];

  for (const k of kanjiDeck) {
    const ex = Array.isArray(k?.examples) ? k.examples[0] : null;
    if (!ex?.jp) continue;
    const read = extractReading(ex.jp);
    const bare = stripFurigana(ex.jp);
    const arti = String(ex.arti || k.arti || "").trim();
    const romaji = toRomajiIfJapanese(ex.jp, ex.romaji);
    if (read && !readingPool.some((x) => x.read === read)) {
      readingPool.push({ id: k.id, bab: Number(k.bab) || 1, read, bare, romaji, arti });
    }
    if (arti && !meaningPool.some((x) => x.arti.toLowerCase() === arti.toLowerCase())) {
      meaningPool.push({ id: k.id, bab: Number(k.bab) || 1, read, bare, romaji, arti, jp: ex.jp });
    }
  }

  const kanjiByBab = {};
  for (const k of kanjiDeck) {
    const b = Number(k.bab) || 1;
    if (!kanjiByBab[b]) kanjiByBab[b] = [];
    kanjiByBab[b].push({ ...k, sourceId: k.id });
  }

  // Pilih 16 kanji unik lintas bab: separuh untuk baca, separuh untuk arti
  const chosenKanji = pickSpreadAcrossBabs(kanjiByBab, countRead + countArti, rng, new Set());
  const readTargets = chosenKanji.slice(0, countRead);
  const artiTargets = chosenKanji.slice(countRead, countRead + countArti);

  const items = [];

  for (const k of readTargets) {
    const ex = k.examples[0];
    const read = extractReading(ex.jp);
    const bare = stripFurigana(ex.jp);
    const arti = String(ex.arti || k.arti || "").trim();
    const rom = toRomajiIfJapanese(ex.jp, ex.romaji);

    const distractors = shuffleWithRng(
      readingPool.filter((r) => r.read !== read && r.read.length >= Math.max(1, read.length - 2)),
      rng
    ).slice(0, 3);
    if (distractors.length < 3) continue;

    const sourceId = `kanji_read_${k.id}`;
    if (usedSourceIds.has(sourceId)) continue;
    usedSourceIds.add(sourceId);

    const q = shuffleQuestionOptions(
      {
        sourceId,
        section: 1,
        level: "N5",
        bab: Number(k.bab) || 1,
        badge: `Seksi 1 · Kanji Baca Bab ${k.bab}`,
        prompt: `Cara baca yang tepat untuk 「${bare}」 (${arti}) adalah...`,
        promptRomaji: "",
        options: [
          { jp: read, romaji: rom },
          ...distractors.map((d) => ({ jp: d.read, romaji: d.romaji }))
        ],
        answer: 0,
        quickAnswer: `「${bare}」 (${ex.jp}) dibaca 「${read}」 (${rom}) = "${arti}".`,
        explain: `Kanji ${k.kanji} pada kata 「${ex.jp}」 dibaca 「${read}」 yang berarti "${arti}".`,
        optionExplains: [
          `BENAR: 「${bare}」 dibaca 「${read}」 (${arti}).`,
          ...distractors.map((d) => `SALAH: 「${d.read}」 adalah cara baca 「${d.bare}」 (${d.arti}).`)
        ]
      },
      rng
    );
    items.push(q);
  }

  for (const k of artiTargets) {
    const ex = k.examples[0];
    const read = extractReading(ex.jp);
    const bare = stripFurigana(ex.jp);
    const arti = String(ex.arti || k.arti || "").trim();
    const rom = toRomajiIfJapanese(ex.jp, ex.romaji);

    const distractors = shuffleWithRng(
      meaningPool.filter((m) => m.arti.toLowerCase() !== arti.toLowerCase()),
      rng
    ).slice(0, 3);
    if (distractors.length < 3) continue;

    const sourceId = `kanji_arti_${k.id}`;
    if (usedSourceIds.has(sourceId)) continue;
    usedSourceIds.add(sourceId);

    const q = shuffleQuestionOptions(
      {
        sourceId,
        section: 1,
        level: "N5",
        bab: Number(k.bab) || 1,
        badge: `Seksi 1 · Kanji Arti Bab ${k.bab}`,
        prompt: `Arti kata kanji 「${bare}」 adalah...`,
        promptRomaji: "",
        options: [
          { jp: arti, romaji: "" },
          ...distractors.map((d) => ({ jp: d.arti, romaji: "" }))
        ],
        answer: 0,
        quickAnswer: `「${bare}」 (${read} / ${rom}) berarti "${arti}".`,
        explain: `Kanji ${k.kanji} dalam kata 「${ex.jp}」 dibaca 「${read}」 dan berarti "${arti}".`,
        optionExplains: [
          `BENAR: 「${bare}」 (${read}) berarti "${arti}".`,
          ...distractors.map((d) => `SALAH: "${d.arti}" adalah arti dari 「${d.bare}」 (${d.read}).`)
        ]
      },
      rng
    );
    items.push(q);
  }

  return items;
}

function buildKotobaItems(kotobaByBab, count, rng, usedSourceIds) {
  const allEd2 = [];
  for (let b = 1; b <= 25; b++) {
    const list = Array.isArray(kotobaByBab[String(b)]) ? kotobaByBab[String(b)] : [];
    for (const w of list) {
      if (!w?.id || !w.kana || !w.arti) continue;
      if (Array.isArray(w.ed) && !w.ed.includes(2)) continue;
      if (/[。？?]/.test(w.kana)) continue;
      allEd2.push({ ...w, bab: Number(w.bab) || b });
    }
  }

  const byBab = {};
  for (const w of allEd2) {
    if (!byBab[w.bab]) byBab[w.bab] = [];
    byBab[w.bab].push({ ...w, sourceId: `kotoba_${w.id}` });
  }

  const chosen = pickSpreadAcrossBabs(byBab, count * 2, rng, new Set());
  const out = [];

  for (let idx = 0; idx < chosen.length && out.length < count; idx++) {
    const card = chosen[idx];
    if (usedSourceIds.has(card.sourceId)) continue;

    const sameBab = (byBab[card.bab] || []).filter((x) => x.id !== card.id);
    const seenArti = new Set([card.arti.trim().toLowerCase()]);
    const seenKana = new Set([card.kana.trim().toLowerCase()]);
    const dist = [];

    for (const c of [...shuffleWithRng(sameBab, rng), ...shuffleWithRng(allEd2, rng)]) {
      if (dist.length >= 3) break;
      const a = c.arti.trim().toLowerCase();
      const k = c.kana.trim().toLowerCase();
      if (c.id === card.id || seenArti.has(a) || seenKana.has(k)) continue;
      seenArti.add(a);
      seenKana.add(k);
      dist.push(c);
    }
    if (dist.length < 3) continue;

    const showKanji = shouldShowKotobaKanji(card);
    const cardJp = showKanji ? card.kanji : card.kana;
    const cardRom = toRomajiIfJapanese(card.kana, card.romaji);
    const isId2Jp = out.length % 2 === 1;

    let q;
    if (isId2Jp) {
      const formatJp = (item) => {
        const sk = shouldShowKotobaKanji(item);
        const jp = sk ? item.kanji : item.kana;
        return sk && item.kana !== jp ? `${jp} (${item.kana})` : jp;
      };
      const rawOpts = [
        { jp: formatJp(card), romaji: cardRom },
        ...dist.map((d) => ({ jp: formatJp(d), romaji: toRomajiIfJapanese(d.kana, d.romaji) }))
      ];
      if (new Set(rawOpts.map((o) => o.jp)).size !== 4) continue;
      q = {
        sourceId: card.sourceId,
        section: 1,
        level: "N5",
        bab: card.bab,
        badge: `Seksi 1 · Kosakata Bab ${card.bab}`,
        prompt: `Bahasa Jepang yang tepat untuk arti "${card.arti}" adalah...`,
        promptRomaji: `"${card.arti}" = ?`,
        options: rawOpts,
        answer: 0,
        quickAnswer: `"${card.arti}" = ${card.kana}${showKanji ? ` (${card.kanji})` : ""} [${cardRom}].`,
        explain: `Kosakata Bab ${card.bab}: 「${card.kana}」${showKanji ? ` (${card.kanji})` : ""} berarti "${card.arti}".`,
        optionExplains: [
          `BENAR: 「${card.kana}」 berarti "${card.arti}".`,
          ...dist.map((d) => `SALAH: 「${d.kana}」 berarti "${d.arti}".`)
        ]
      };
    } else {
      const rawOpts = [
        { jp: card.arti, romaji: "" },
        ...dist.map((d) => ({ jp: d.arti, romaji: "" }))
      ];
      if (new Set(rawOpts.map((o) => o.jp)).size !== 4) continue;
      q = {
        sourceId: card.sourceId,
        section: 1,
        level: "N5",
        bab: card.bab,
        badge: `Seksi 1 · Kosakata Bab ${card.bab}`,
        prompt: `Arti kata 「${cardJp}」 adalah...`,
        promptRomaji: cardRom,
        options: rawOpts,
        answer: 0,
        quickAnswer: `「${cardJp}」 (${card.kana} / ${cardRom}) berarti "${card.arti}".`,
        explain: `Pada Bab ${card.bab}, 「${card.kana}」${showKanji ? ` (${card.kanji})` : ""} artinya "${card.arti}".`,
        optionExplains: [
          `BENAR: 「${cardJp}」 berarti "${card.arti}".`,
          ...dist.map((d) => `SALAH: "${d.arti}" adalah arti dari 「${d.kana}」.`)
        ]
      };
    }

    usedSourceIds.add(card.sourceId);
    out.push(shuffleQuestionOptions(q, rng));
  }

  return out;
}

function isDialogLikeBank(q) {
  const hay = `${q?.prompt || ""} ${q?.badge || ""}`;
  return /A\s*[：:]|「.*」.*「|会話|応答|Percakapan|Dialog|Salam|Minta Tolong|Izin/i.test(hay);
}

function normalizeBankItem(q, section, rng) {
  if (!q?.id || !Array.isArray(q.options) || q.options.length !== 4) return null;
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) return null;
  if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4) return null;

  const opts = q.options.map((opt) => {
    const jp = String(opt?.jp || opt?.text || "").trim();
    const romaji = toRomajiIfJapanese(jp, opt?.romaji);
    return { jp, romaji };
  });
  if (opts.some((o) => !o.jp) || new Set(opts.map((o) => o.jp)).size !== 4) return null;
  if (q.optionExplains.some((x) => typeof x !== "string" || !x.trim())) return null;

  const prompt = String(q.prompt || "").trim();
  const quickAnswer = String(q.quickAnswer || q.explain || "").trim();
  const explain = String(q.explain || q.quickAnswer || "").trim();
  if (!prompt || !quickAnswer || !explain) return null;

  const promptRomaji = String(q.promptRomaji ?? "").trim() || toRomajiIfJapanese(prompt);
  const badgePrefix = section === 1 ? "Seksi 1" : "Seksi 2";
  const rawBadge = String(q.badge || `Bab ${q.bab}`).trim();
  const badge = rawBadge.startsWith("Seksi") ? rawBadge : `${badgePrefix} · ${rawBadge}`;

  return shuffleQuestionOptions(
    {
      sourceId: `bank_${q.id}`,
      section,
      level: "N5",
      bab: Number(q.bab) || 1,
      badge,
      prompt,
      promptRomaji,
      options: opts,
      answer: q.answer,
      quickAnswer,
      explain,
      optionExplains: q.optionExplains.map((x) => x.trim())
    },
    rng
  );
}

function buildSeksi1(pools, rng, usedSourceIds) {
  const kanjiItems = buildKanjiItems(pools.kanjiDeck, 8, 8, rng, usedSourceIds);
  const kotobaItems = buildKotobaItems(pools.kotobaByBab, 16, rng, usedSourceIds);

  const bankVocabByBab = {};
  for (let b = 1; b <= 25; b++) {
    const list = Array.isArray(pools.bankByBab[b]) ? pools.bankByBab[b] : [];
    const normList = [];
    for (const q of list) {
      if (!/Kosakata/i.test(q?.badge || "") || isDialogLikeBank(q)) continue;
      const item = normalizeBankItem(q, 1, rng);
      if (item) normList.push(item);
    }
    if (normList.length > 0) bankVocabByBab[b] = normList;
  }

  const neededBank = QUOTAS.seksi1 - kanjiItems.length - kotobaItems.length;
  const coveredBabs = new Set([...kanjiItems, ...kotobaItems].map((x) => x.bab));
  const uncoveredBankByBab = {};
  for (const [bStr, list] of Object.entries(bankVocabByBab)) {
    const b = Number(bStr);
    if (!coveredBabs.has(b)) uncoveredBankByBab[b] = list;
  }
  const priorityBank = pickSpreadAcrossBabs(uncoveredBankByBab, neededBank, rng, usedSourceIds);
  const remainingBank =
    priorityBank.length < neededBank
      ? pickSpreadAcrossBabs(bankVocabByBab, neededBank - priorityBank.length, rng, usedSourceIds)
      : [];
  const bankItems = [...priorityBank, ...remainingBank];

  const combined = shuffleWithRng([...kanjiItems, ...kotobaItems, ...bankItems], rng).map((item, idx) => ({
    id: `n5_s1_${String(idx + 1).padStart(2, "0")}`,
    sourceId: item.sourceId,
    section: 1,
    level: "N5",
    bab: item.bab,
    badge: item.badge,
    prompt: item.prompt,
    promptRomaji: item.promptRomaji,
    options: item.options,
    answer: item.answer,
    quickAnswer: item.quickAnswer,
    explain: item.explain,
    optionExplains: item.optionExplains
  }));

  return combined;
}

function sanitizePromptRomaji(promptRomaji, options, answerIdx) {
  const pr = String(promptRomaji ?? "").trim();
  const ansRom = String(options?.[answerIdx]?.romaji ?? "").trim().toLowerCase();
  if (!pr || !ansRom) return pr;
  if (ansRom.length >= 4 && pr.toLowerCase().includes(ansRom)) return "";
  return pr;
}

function normalizeKaiwaItem(qz, { sourceId, bab, badge }, rng) {
  if (!qz?.id || !Array.isArray(qz.options) || qz.options.length !== 4) return null;
  if (!Number.isInteger(qz.answer) || qz.answer < 0 || qz.answer > 3) return null;
  if (!Array.isArray(qz.optionExplains) || qz.optionExplains.length !== 4) return null;

  const opts = qz.options.map((o) => {
    const jp = String((o && o.jp) || o || "").trim();
    const romaji = toRomajiIfJapanese(jp, o && o.romaji);
    return { jp, romaji };
  });
  if (opts.some((o) => !o.jp) || new Set(opts.map((o) => o.jp)).size !== 4) return null;

  const prompt = String(qz.prompt || "").trim();
  const quickAnswer = String(qz.quickAnswer || qz.explain || "").trim();
  const explain = String(qz.explain || qz.quickAnswer || "").trim();
  if (!prompt || !quickAnswer || !explain) return null;

  const promptRomaji = sanitizePromptRomaji(qz.promptRomaji, opts, qz.answer);

  return shuffleQuestionOptions(
    {
      sourceId,
      section: 2,
      level: "N5",
      bab: Number(bab) || 1,
      badge,
      prompt,
      promptRomaji,
      options: opts,
      answer: qz.answer,
      quickAnswer,
      explain,
      optionExplains: qz.optionExplains.map((x) => String(x || "").trim())
    },
    rng
  );
}

function buildSeksi2(pools, rng, usedSourceIds) {
  // 25 Bank Tata Bahasa / Dialog (tepat 1 per Bab 1–25, bebas dari item Kosakata & Seksi 1)
  const bankPicked = [];
  for (let b = 1; b <= 25; b++) {
    const raw = Array.isArray(pools.bankByBab[b]) ? pools.bankByBab[b] : [];
    const nonVocab = raw.filter((q) => !/Kosakata/i.test(q?.badge || ""));
    const dialogPool = shuffleWithRng(nonVocab.filter(isDialogLikeBank), rng);
    const grammarPool = shuffleWithRng(nonVocab.filter((q) => !isDialogLikeBank(q)), rng);
    // Campur: bab kelipatan 3 prefer dialog-like jika tersedia, sisanya grammar
    const ordered = b % 3 === 0 ? [...dialogPool, ...grammarPool] : [...grammarPool, ...dialogPool];
    for (const q of ordered) {
      const norm = normalizeBankItem(q, 2, rng);
      if (!norm || usedSourceIds.has(norm.sourceId)) continue;
      usedSourceIds.add(norm.sourceId);
      bankPicked.push(norm);
      break;
    }
  }

  // 11 Kaiwa Kasual (sebar antar skenario 1..20)
  const casualByBab = {};
  for (const sc of pools.kaiwaCasual) {
    const b = Number(sc?.no) || 1;
    for (const qz of sc?.quiz || []) {
      const item = normalizeKaiwaItem(
        qz,
        {
          sourceId: `kcas_${qz.id}`,
          bab: b,
          badge: `Seksi 2 · Kasual #${b} (${sc.category || "Harian"})`
        },
        rng
      );
      if (!item) continue;
      if (!casualByBab[b]) casualByBab[b] = [];
      casualByBab[b].push(item);
    }
  }
  const casualPicked = pickSpreadAcrossBabs(casualByBab, 11, rng, usedSourceIds);

  // 6 Kaiwa Buku (prioritaskan item kurasi manual Bab 1–3 yang bersih, lalu bab lain bila kurang)
  const bookManual = [];
  const bookFallback = [];
  for (let b = 1; b <= 25; b++) {
    const list = Array.isArray(pools.kaiwaBookQuiz[String(b)]) ? pools.kaiwaBookQuiz[String(b)] : [];
    for (const qz of list) {
      const item = normalizeKaiwaItem(
        qz,
        {
          sourceId: `kbook_${qz.id}`,
          bab: b,
          badge: `Seksi 2 · Kaiwa Bab ${b}`
        },
        rng
      );
      if (!item) continue;
      if (b <= 3) bookManual.push(item);
      else bookFallback.push(item);
    }
  }
  const neededBook = QUOTAS.seksi2 - bankPicked.length - casualPicked.length;
  const bookPicked = [];
  for (const item of [...shuffleWithRng(bookManual, rng), ...shuffleWithRng(bookFallback, rng)]) {
    if (bookPicked.length >= neededBook) break;
    if (usedSourceIds.has(item.sourceId)) continue;
    usedSourceIds.add(item.sourceId);
    bookPicked.push(item);
  }

  return shuffleWithRng([...bankPicked, ...casualPicked, ...bookPicked], rng).map((item, idx) => ({
    id: `n5_s2_${String(idx + 1).padStart(2, "0")}`,
    sourceId: item.sourceId,
    section: 2,
    level: "N5",
    bab: item.bab,
    badge: item.badge,
    prompt: item.prompt,
    promptRomaji: item.promptRomaji,
    options: item.options,
    answer: item.answer,
    quickAnswer: item.quickAnswer,
    explain: item.explain,
    optionExplains: item.optionExplains
  }));
}

function buildSeksi3(pools, rng, usedSourceIds) {
  const candidatesBySession = { 1: [], 2: [], 3: [] };

  for (let b = 1; b <= 25; b++) {
    const entry = pools.choukaiByBab[String(b)] || pools.choukaiByBab[b];
    if (!entry) continue;
    for (const ses of getSkillSessions(entry)) {
      const sesNo = Number(ses.session) || 1;
      if (!candidatesBySession[sesNo]) continue;
      for (const q of ses.questions || []) {
        if (!q?.id || !Array.isArray(q.audioLines) || q.audioLines.length === 0) continue;
        if (!Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) continue;
        if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4) continue;

        const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
        const opts = q.options.map((text, idx) => {
          const jp = String(text || "").trim();
          const romaji = toRomajiIfJapanese(jp, Array.isArray(q.optionsRomaji) ? q.optionsRomaji[idx] : "");
          return {
            jp,
            romaji,
            idText: String(optsId[idx] || "").trim()
          };
        });
        if (opts.some((o) => !o.jp) || new Set(opts.map((o) => o.jp)).size !== 4) continue;

        const audioLines = q.audioLines.map((l) => ({
          speaker: String(l.speaker || "").trim(),
          gender: String(l.gender || "female").trim(),
          slot: Number.isInteger(l.slot) ? l.slot : 0,
          jp: String(l.jp || "").trim(),
          id: String(l.id || "").trim()
        }));
        if (audioLines.some((l) => !l.speaker || !l.jp || !l.id)) continue;

        const prompt = String(q.prompt || "").trim();
        const promptId = String(q.promptId || "").trim();
        const situation = String(q.situation || "").trim();
        const quickAnswer = String(q.quickAnswer || q.explain || "").trim();
        const explain = String(q.explain || q.quickAnswer || "").trim();
        if (!prompt || !promptId || !situation || !quickAnswer || !explain) continue;

        const normalized = shuffleQuestionOptions(
          {
            sourceId: `cho_${q.id}`,
            section: 3,
            level: "N5",
            bab: b,
            sessionNo: sesNo,
            mondaiType: q.mondaiType || "point",
            badge: `Seksi 3 · Choukai Bab ${b} Sesi ${sesNo}`,
            situation,
            audioLines,
            prompt,
            promptRomaji: toRomajiIfJapanese(prompt, q.promptRomaji),
            promptId,
            options: opts,
            answer: q.answer,
            quickAnswer,
            explain,
            optionExplains: q.optionExplains.map((x) => String(x || "").trim())
          },
          rng,
          { stripLetterPrefix: true }
        );
        candidatesBySession[sesNo].push(normalized);
      }
    }
  }

  // Ambil 14 soal per sesi (14 × 3 = 42), memastikan seluruh Bab 1–25 terwakili
  // dan maksimal 2 soal per bab agar sebaran merata.
  const perSessionTarget = 14;
  const babCounts = new Map();
  const picked = [];

  const pickPass = (sesNo, maxPerBab) => {
    const pool = shuffleWithRng(candidatesBySession[sesNo], rng);
    const chosenInSes = picked.filter((x) => x.sessionNo === sesNo).length;
    let remaining = perSessionTarget - chosenInSes;
    if (remaining <= 0) return;

    // Utamakan bab yang belum terambil sama sekali
    pool.sort((a, b) => (babCounts.get(a.bab) || 0) - (babCounts.get(b.bab) || 0));
    for (const q of pool) {
      if (remaining <= 0) break;
      if (usedSourceIds.has(q.sourceId)) continue;
      if ((babCounts.get(q.bab) || 0) >= maxPerBab) continue;
      usedSourceIds.add(q.sourceId);
      babCounts.set(q.bab, (babCounts.get(q.bab) || 0) + 1);
      picked.push(q);
      remaining--;
    }
  };

  for (const sesNo of [1, 2, 3]) pickPass(sesNo, 1);
  for (const sesNo of [1, 2, 3]) pickPass(sesNo, 2);

  // Urutkan deterministik per sesi lalu bab atau acak ringan — susun rapi per sesi/bab agar terstruktur
  return shuffleWithRng(picked, rng).map((item, idx) => ({
    id: `n5_s3_${String(idx + 1).padStart(2, "0")}`,
    sourceId: item.sourceId,
    section: 3,
    level: "N5",
    bab: item.bab,
    sessionNo: item.sessionNo,
    badge: item.badge,
    situation: item.situation,
    audioLines: item.audioLines,
    prompt: item.prompt,
    promptRomaji: item.promptRomaji,
    promptId: item.promptId,
    options: item.options,
    answer: item.answer,
    quickAnswer: item.quickAnswer,
    explain: item.explain,
    optionExplains: item.optionExplains
  }));
}

function buildSeksi4(pools, rng, usedSourceIds) {
  // Pilih 12 bab merata di rentang Bab 1–25, dengan rotasi sesi 1, 2, 3 (4 bacaan per sesi)
  const targetSlots = [
    { bab: 1, sessionNo: 1 },
    { bab: 3, sessionNo: 2 },
    { bab: 5, sessionNo: 3 },
    { bab: 7, sessionNo: 1 },
    { bab: 9, sessionNo: 2 },
    { bab: 11, sessionNo: 3 },
    { bab: 14, sessionNo: 1 },
    { bab: 16, sessionNo: 2 },
    { bab: 18, sessionNo: 3 },
    { bab: 21, sessionNo: 1 },
    { bab: 23, sessionNo: 2 },
    { bab: 25, sessionNo: 3 }
  ];

  const passages = [];
  let qCounter = 0;

  for (const slot of targetSlots) {
    const entry = pools.dokkaiByBab[String(slot.bab)] || pools.dokkaiByBab[slot.bab];
    if (!entry) throw new Error(`Dokkai Bab ${slot.bab} tidak ditemukan.`);
    const ses = getSkillSessions(entry).find((s) => s.session === slot.sessionNo);
    if (!ses) throw new Error(`Dokkai Bab ${slot.bab} Sesi ${slot.sessionNo} tidak ditemukan.`);

    const passageLines = (Array.isArray(ses.passage) ? ses.passage : []).map((l) => ({
      jp: String(l?.jp || "").trim(),
      id: String(l?.id || "").trim()
    }));
    if (passageLines.length < 6 || passageLines.some((l) => !l.jp || !l.id)) {
      throw new Error(`Passage Dokkai Bab ${slot.bab} Sesi ${slot.sessionNo} tidak lengkap.`);
    }

    const passageId = `dok_b${slot.bab}_s${slot.sessionNo}`;
    const passageTitle = String(ses.title || entry.title || `Bacaan Bab ${slot.bab}`).trim();
    const rawQs = Array.isArray(ses.questions) ? ses.questions : [];
    if (rawQs.length !== 4) {
      throw new Error(`Dokkai ${passageId} wajib punya 4 soal (ditemukan ${rawQs.length}).`);
    }

    const questions = rawQs.map((q) => {
      const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
      const opts = (q.options || []).map((text, idx) => {
        const jp = String(text || "").trim();
        return {
          jp,
          romaji: toRomajiIfJapanese(jp),
          idText: String(optsId[idx] || "").trim()
        };
      });
      const prompt = String(q.prompt || "").trim();
      const sourceId = `dok_${q.id}`;
      if (usedSourceIds.has(sourceId)) {
        throw new Error(`Duplikat sourceId Dokkai: ${sourceId}`);
      }
      usedSourceIds.add(sourceId);
      qCounter += 1;

      const base = shuffleQuestionOptions(
        {
          id: `n5_s4_${String(qCounter).padStart(2, "0")}`,
          sourceId,
          section: 4,
          level: "N5",
          bab: slot.bab,
          sessionNo: slot.sessionNo,
          badge: `Seksi 4 · Dokkai Bab ${slot.bab} Sesi ${slot.sessionNo}`,
          passageId,
          passageTitle,
          passage: passageLines,
          prompt,
          promptRomaji: toRomajiIfJapanese(prompt, q.promptRomaji),
          promptId: String(q.promptId || "").trim(),
          options: opts,
          answer: q.answer,
          quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
          explain: String(q.explain || q.quickAnswer || "").trim(),
          optionExplains: (q.optionExplains || []).map((x) => String(x || "").trim())
        },
        rng
      );

      return base;
    });

    passages.push({
      passageId,
      bab: slot.bab,
      sessionNo: slot.sessionNo,
      passageTitle,
      passage: passageLines,
      questions
    });
  }

  return passages;
}

function validateMcqItem(q, expectedSection, seenIds, seenSourceIds) {
  const tag = `${q?.id || "?"} (${q?.sourceId || "?"})`;
  if (!q || typeof q !== "object") throw new Error(`${tag}: bukan objek`);
  if (q.section !== expectedSection) throw new Error(`${tag}: section=${q.section}, wajib ${expectedSection}`);
  if (q.level !== "N5") throw new Error(`${tag}: level=${q.level}, wajib "N5"`);
  if (!q.id || seenIds.has(q.id)) throw new Error(`${tag}: id kosong/duplikat`);
  seenIds.add(q.id);
  if (!q.sourceId || seenSourceIds.has(q.sourceId)) throw new Error(`${tag}: sourceId kosong/duplikat`);
  seenSourceIds.add(q.sourceId);
  if (!Number.isInteger(q.bab) || q.bab < 1 || q.bab > 25) throw new Error(`${tag}: bab tidak valid (${q.bab})`);
  if (!q.badge || !q.prompt || typeof q.promptRomaji !== "string") {
    throw new Error(`${tag}: badge/prompt/promptRomaji tidak valid`);
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    throw new Error(`${tag}: options harus tepat 4`);
  }
  const optTexts = q.options.map((o) => String(o?.jp || "").trim());
  if (optTexts.some((t) => !t) || new Set(optTexts).size !== 4) {
    throw new Error(`${tag}: 4 opsi harus non-kosong & unik`);
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    throw new Error(`${tag}: answer=${q.answer} di luar 0..3`);
  }
  if (!q.quickAnswer || !q.explain) {
    throw new Error(`${tag}: quickAnswer/explain kosong`);
  }
  if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4 || q.optionExplains.some((x) => typeof x !== "string" || !x.trim())) {
    throw new Error(`${tag}: optionExplains harus 4 string non-kosong`);
  }
  if (expectedSection === 3) {
    if (![1, 2, 3].includes(q.sessionNo)) throw new Error(`${tag}: sessionNo tidak valid (${q.sessionNo})`);
    if (!q.situation || !q.promptId) throw new Error(`${tag}: situation/promptId kosong`);
    if (!Array.isArray(q.audioLines) || q.audioLines.length === 0) {
      throw new Error(`${tag}: Seksi 3 wajib memiliki audioLines`);
    }
    if (q.audioLines.some((l) => !l.speaker || !l.gender || typeof l.slot !== "number" || !l.jp || !l.id)) {
      throw new Error(`${tag}: audioLines memiliki field tidak lengkap`);
    }
  }
  if (expectedSection === 4) {
    if (![1, 2, 3].includes(q.sessionNo)) throw new Error(`${tag}: sessionNo tidak valid (${q.sessionNo})`);
    if (!q.passageId || !q.passageTitle || !Array.isArray(q.passage) || q.passage.length < 6) {
      throw new Error(`${tag}: passage Dokkai tidak lengkap`);
    }
    if (!q.promptId) throw new Error(`${tag}: promptId Seksi 4 kosong`);
  }
}

function validatePack(pack) {
  const seenIds = new Set();
  const seenSourceIds = new Set();

  if (pack.seksi1.length !== QUOTAS.seksi1) {
    throw new Error(`Kuota seksi1 gagal: ${pack.seksi1.length} != ${QUOTAS.seksi1}`);
  }
  pack.seksi1.forEach((q) => validateMcqItem(q, 1, seenIds, seenSourceIds));

  if (pack.seksi2.length !== QUOTAS.seksi2) {
    throw new Error(`Kuota seksi2 gagal: ${pack.seksi2.length} != ${QUOTAS.seksi2}`);
  }
  pack.seksi2.forEach((q) => validateMcqItem(q, 2, seenIds, seenSourceIds));

  if (pack.seksi3.length !== QUOTAS.seksi3) {
    throw new Error(`Kuota seksi3 gagal: ${pack.seksi3.length} != ${QUOTAS.seksi3}`);
  }
  pack.seksi3.forEach((q) => validateMcqItem(q, 3, seenIds, seenSourceIds));

  if (pack.seksi4.length !== QUOTAS.seksi4Passages) {
    throw new Error(`Kuota bacaan seksi4 gagal: ${pack.seksi4.length} != ${QUOTAS.seksi4Passages}`);
  }
  let s4Total = 0;
  for (const p of pack.seksi4) {
    if (!p.passageId || !p.passageTitle || !Array.isArray(p.passage) || p.passage.length < 6) {
      throw new Error(`Bacaan ${p?.passageId} tidak lengkap`);
    }
    if (!Array.isArray(p.questions) || p.questions.length !== 4) {
      throw new Error(`Bacaan ${p.passageId} harus memiliki tepat 4 soal`);
    }
    p.questions.forEach((q) => {
      validateMcqItem(q, 4, seenIds, seenSourceIds);
      s4Total++;
    });
  }
  if (s4Total !== QUOTAS.seksi4Questions) {
    throw new Error(`Kuota total soal seksi4 gagal: ${s4Total} != ${QUOTAS.seksi4Questions}`);
  }

  // Pastikan cakupan sesi 1-3 di Seksi 3 dan Seksi 4
  const s3Sessions = new Set(pack.seksi3.map((q) => q.sessionNo));
  const s4Sessions = new Set(pack.seksi4.map((p) => p.sessionNo));
  if (s3Sessions.size !== 3 || s4Sessions.size !== 3) {
    throw new Error(`Sebaran sesi 1–3 belum penuh (S3: ${[...s3Sessions]}, S4: ${[...s4Sessions]})`);
  }
}

function serializePack(pack, indent = 2) {
  const passagesMap = {};
  const seksi4WithRefs = pack.seksi4.map((p) => {
    passagesMap[p.passageId] = p.passage;
    const refToken = `__PASSAGE_REF__:${p.passageId}`;
    return {
      ...p,
      passage: refToken,
      questions: p.questions.map((q) => ({
        ...q,
        passage: refToken
      }))
    };
  });

  const serializablePack = {
    meta: pack.meta,
    seksi1: pack.seksi1,
    seksi2: pack.seksi2,
    seksi3: pack.seksi3,
    seksi4: seksi4WithRefs
  };

  const passagesJson = JSON.stringify(passagesMap, null, indent);
  const packJson = JSON.stringify(serializablePack, null, indent).replace(
    /"__PASSAGE_REF__:([a-z0-9_]+)"/g,
    (_, pid) => `PASSAGES.${pid}`
  );

  const header = `/* AUTO-GENERATED oleh tools/build-jft-n5-pack.mjs (seed=${SEED}) — jangan edit manual. */\n`;
  return `${header}const PASSAGES = ${passagesJson};\n\nexport const N5_JFT_PACK = ${packJson};\n`;
}

function main() {
  const rng = createSeededRng(SEED);
  const pools = loadN5Pools();
  const usedSourceIds = new Set();

  const seksi1 = buildSeksi1(pools, rng, usedSourceIds);
  const seksi2 = buildSeksi2(pools, rng, usedSourceIds);
  const seksi3 = buildSeksi3(pools, rng, usedSourceIds);
  const seksi4 = buildSeksi4(pools, rng, usedSourceIds);

  const seksi4QuestionsCount = seksi4.reduce((acc, p) => acc + p.questions.length, 0);
  const pack = {
    meta: {
      level: "N5",
      source: "01-minna-no-nihongo-n5",
      seed: SEED,
      counts: {
        seksi1: seksi1.length,
        seksi2: seksi2.length,
        seksi3: seksi3.length,
        seksi4Passages: seksi4.length,
        seksi4Questions: seksi4QuestionsCount,
        totalQuestions: seksi1.length + seksi2.length + seksi3.length + seksi4QuestionsCount
      },
      babCoverage: {
        seksi1: [...new Set(seksi1.map((q) => q.bab))].sort((a, b) => a - b),
        seksi2: [...new Set(seksi2.map((q) => q.bab))].sort((a, b) => a - b),
        seksi3: [...new Set(seksi3.map((q) => q.bab))].sort((a, b) => a - b),
        seksi4: [...new Set(seksi4.map((p) => p.bab))].sort((a, b) => a - b)
      }
    },
    seksi1,
    seksi2,
    seksi3,
    seksi4
  };

  validatePack(pack);

  let output = serializePack(pack, 2);
  if (Buffer.byteLength(output, "utf8") >= MAX_BYTES) {
    output = serializePack(pack, 0);
  }

  const byteSize = Buffer.byteLength(output, "utf8");
  if (byteSize >= MAX_BYTES) {
    throw new Error(`Ukuran n5-jft-pack.js (${byteSize} bytes) melebihi batas ${MAX_BYTES} bytes`);
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, output, "utf8");

  const actualSize = statSync(outPath).size;
  console.log(
    `OK: ${outPath} (${actualSize} bytes / ${(actualSize / 1024).toFixed(1)} KB) — ` +
      `S1=${seksi1.length}, S2=${seksi2.length}, S3=${seksi3.length}, S4=${seksi4.length} passages (${seksi4QuestionsCount} soal), total=${pack.meta.counts.totalQuestions}`
  );
}

main();
