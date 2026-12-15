/**
 * JFT-Basic A2 (N4 + N5) — Adapter & Sampler 4 Seksi (51 Soal)
 * Mendukung dua cakupan:
 * - `full_a2`: ~35% N5 (17 soal) + ~65% N4 (34 soal) = 51 soal
 * - `n4_only`: 100% materi JLPT N4 Bab 26–50 (51 soal)
 * Serta 4 paket (`pack_1`, `pack_2`, `pack_3`, `smart_rare`) dengan seeded RNG deterministik
 * dan prioritas soal jarang keluar (`seenCounts`).
 */

import { filterTestablePool } from "../core/edition.js";
import { jpFuriganaToRomaji, stripFuriganaForTts } from "../core/furigana.js";
import {
  getSkillSessions,
  orderSeenLeastFirst,
  shouldShowKotobaQuizKanji
} from "../core/study-engines.js";

export const JFT_SCOPE_META = Object.freeze({
  full_a2: Object.freeze({
    id: "full_a2",
    shortLabel: "Full",
    title: "Full · JFT A2 (N5 + N4)",
    subtitle: "~35% N5 (17 soal) + ~65% N4 (34 soal) = 51 soal"
  }),
  n4_only: Object.freeze({
    id: "n4_only",
    shortLabel: "Only N4",
    title: "Only N4 · Bab 26–50",
    subtitle: "100% materi JLPT N4 (Bab 26–50) = 51 soal"
  })
});

export const JFT_PACK_PRESETS = Object.freeze([
  Object.freeze({
    id: "pack_1",
    title: "Paket TO 1 — Dasar Seimbang",
    badge: "Tetap · Seed 1",
    mode: "seeded",
    seed: 101,
    desc: "Komposisi tetap seimbang untuk kalibrasi skor awal atau ukur progres ulang."
  }),
  Object.freeze({
    id: "pack_2",
    title: "Paket TO 2 — Situasi Kerja & Harian",
    badge: "Tetap · Seed 2",
    mode: "seeded",
    seed: 202,
    desc: "Fokus percakapan kerja, situasi sehari-hari, dan variasi lintas bab."
  }),
  Object.freeze({
    id: "pack_3",
    title: "Paket TO 3 — Tantangan Campuran",
    badge: "Tetap · Seed 3",
    mode: "seeded",
    seed: 303,
    desc: "Pengecoh lebih rapat bergaya ujian resmi dengan prioritas Sesi 3 Dokkai & Choukai."
  }),
  Object.freeze({
    id: "smart_rare",
    title: "Acak Pintar — Prioritas Jarang Keluar",
    badge: "Adaptif · 0/N",
    mode: "rare",
    seed: null,
    desc: "Menarik soal yang paling jarang muncul (seenCounts terendah) agar latihan selalu segar."
  })
]);

export const JFT_SECTION_BLUEPRINT = Object.freeze([
  Object.freeze({
    section: 1,
    key: "script_vocab",
    jpTitle: "文字と語彙",
    title: "Script & Vocabulary",
    count: 15,
    fullA2: Object.freeze({ n5: 5, n4: 10 }),
    n4Only: Object.freeze({ n5: 0, n4: 15 })
  }),
  Object.freeze({
    section: 2,
    key: "conversation",
    jpTitle: "会話と表現",
    title: "Conversation & Expression",
    count: 12,
    fullA2: Object.freeze({ n5: 4, n4: 8 }),
    n4Only: Object.freeze({ n5: 0, n4: 12 })
  }),
  Object.freeze({
    section: 3,
    key: "listening",
    jpTitle: "聴解",
    title: "Listening Comprehension",
    count: 12,
    fullA2: Object.freeze({ n5: 4, n4: 8 }),
    n4Only: Object.freeze({ n5: 0, n4: 12 })
  }),
  Object.freeze({
    section: 4,
    key: "reading",
    jpTitle: "読解",
    title: "Reading Comprehension",
    count: 12,
    fullA2: Object.freeze({ n5: 4, n4: 8, n5Passages: 1, n4Passages: 2 }),
    n4Only: Object.freeze({ n5: 0, n4: 12, n5Passages: 0, n4Passages: 3 })
  })
]);

const SECTION_KEYS = Object.freeze({
  1: "script_vocab",
  2: "conversation",
  3: "listening",
  4: "reading"
});

const SCOPE_SEED_OFFSETS = Object.freeze({
  full_a2: 0,
  n4_only: 1000
});

export function createSeededRng(seed) {
  let a = (Number(seed) >>> 0) || 1;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function loadN5JftPack() {
  const mod = await import("./data/n5-jft-pack.js");
  return mod.N5_JFT_PACK || null;
}

function shuffleWithRng(list, rng) {
  const arr = Array.isArray(list) ? list.slice() : [];
  const rand = typeof rng === "function" ? rng : Math.random;
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function orderPoolForMode(
  items,
  { mode = "seeded", seenCounts = {}, rng = Math.random, preferSessions = null } = {}
) {
  const arr = Array.isArray(items) ? items.slice() : [];
  const counts = seenCounts && typeof seenCounts === "object" ? seenCounts : {};
  const prefOrder = Array.isArray(preferSessions) ? preferSessions : null;
  const sessionRank = (it) => {
    if (!prefOrder) return 0;
    const idx = prefOrder.indexOf(Number(it && it.sessionNo) || 1);
    return idx === -1 ? prefOrder.length : idx;
  };

  if (mode === "rare") {
    if (!prefOrder && rng === Math.random) {
      return orderSeenLeastFirst(arr, counts, (it) => it && it.sourceId);
    }
    const buckets = new Map();
    for (const it of arr) {
      const c = Math.max(0, Math.floor(Number(it && counts[it.sourceId]) || 0));
      if (!buckets.has(c)) buckets.set(c, []);
      buckets.get(c).push(it);
    }
    const out = [];
    for (const c of [...buckets.keys()].sort((a, b) => a - b)) {
      const tier = buckets.get(c);
      if (prefOrder) {
        const subBuckets = new Map();
        for (const it of tier) {
          const r = sessionRank(it);
          if (!subBuckets.has(r)) subBuckets.set(r, []);
          subBuckets.get(r).push(it);
        }
        for (const r of [...subBuckets.keys()].sort((a, b) => a - b)) {
          for (const it of shuffleWithRng(subBuckets.get(r), rng)) out.push(it);
        }
      } else {
        for (const it of shuffleWithRng(tier, rng)) out.push(it);
      }
    }
    return out;
  }

  if (prefOrder) {
    const subBuckets = new Map();
    for (const it of arr) {
      const r = sessionRank(it);
      if (!subBuckets.has(r)) subBuckets.set(r, []);
      subBuckets.get(r).push(it);
    }
    const out = [];
    for (const r of [...subBuckets.keys()].sort((a, b) => a - b)) {
      for (const it of shuffleWithRng(subBuckets.get(r), rng)) out.push(it);
    }
    return out;
  }

  return shuffleWithRng(arr, rng);
}

function shuffleNormalizedOptions(question, rng) {
  if (!question || !Array.isArray(question.options) || question.options.length !== 4) {
    return question;
  }
  const explains =
    Array.isArray(question.optionExplains) && question.optionExplains.length === 4
      ? question.optionExplains
      : question.options.map((opt, idx) =>
          idx === question.answer
            ? `Benar: ${(opt && opt.text) || opt}.`
            : `Salah: bukan "${(opt && opt.text) || opt}".`
        );
  const tagged = question.options.map((opt, idx) => ({
    opt,
    exp: explains[idx],
    isCorrect: idx === question.answer
  }));
  const mixed = shuffleWithRng(tagged, rng);
  return {
    ...question,
    options: mixed.map((x) => x.opt),
    optionExplains: mixed.map((x) => x.exp),
    answer: Math.max(0, mixed.findIndex((x) => x.isCorrect))
  };
}

function extractWordKanaReading(jpWithFurigana) {
  return String(jpWithFurigana || "")
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "$2")
    .replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g, "$2")
    .replace(/[・\s]/g, "")
    .trim();
}

function normalizeOptionItem(opt) {
  if (opt && typeof opt === "object") {
    const text = String(opt.jp || opt.text || "").trim();
    return {
      text,
      romaji: String(opt.romaji || (text ? jpFuriganaToRomaji(text) : "")).trim(),
      idText: String(opt.id || opt.idText || "").trim()
    };
  }
  const text = String(opt || "").trim();
  return {
    text,
    romaji: text ? jpFuriganaToRomaji(text) : "",
    idText: ""
  };
}

function ensureFourOptionExplains(rawExplains, options, answerIdx) {
  if (
    Array.isArray(rawExplains) &&
    rawExplains.length === 4 &&
    rawExplains.every((x) => typeof x === "string" && x.trim())
  ) {
    return rawExplains.map((x) => x.trim());
  }
  return options.map((opt, idx) =>
    idx === answerIdx ? `Benar: ${opt.text}.` : `Salah: bukan "${opt.text}".`
  );
}

function isDialogLikeQuestion(q) {
  const hay = `${q && q.prompt ? q.prompt : ""} ${q && q.badge ? q.badge : ""}`;
  return /A\s*[：:]|「.*」.*「|会話|応答|Percakapan|Dialog|Salam|Minta Tolong|Izin/i.test(hay);
}

function buildN4KanjiSection1Candidates(kanjiList, rng) {
  const deck = filterTestablePool(Array.isArray(kanjiList) ? kanjiList : [], {
    includeLegacyEdition: false
  }).filter((k) => k && k.kanji && k.arti && Number(k.bab) >= 26 && Number(k.bab) <= 50);

  const readingPool = [];
  for (const k of deck) {
    for (const ex of k.examples || []) {
      const read = extractWordKanaReading(ex && ex.jp);
      if (read && !readingPool.some((x) => x.read === read)) {
        readingPool.push({
          read,
          romaji: ex.romaji || jpFuriganaToRomaji(ex.jp),
          arti: ex.arti || k.arti || "",
          bare: stripFuriganaForTts(ex.jp)
        });
      }
    }
  }

  const out = [];
  for (const k of deck) {
    const ex = Array.isArray(k.examples) ? k.examples[0] : null;
    if (!ex || !ex.jp) continue;
    const correctRead = extractWordKanaReading(ex.jp);
    if (!correctRead) continue;

    let distractors = shuffleWithRng(
      readingPool.filter(
        (r) => r.read !== correctRead && r.read.length >= Math.max(1, correctRead.length - 2)
      ),
      rng
    ).slice(0, 3);
    if (distractors.length < 3) {
      distractors = shuffleWithRng(
        readingPool.filter((r) => r.read !== correctRead),
        rng
      ).slice(0, 3);
    }
    if (distractors.length < 3) continue;

    const rawOptions = [
      {
        text: correctRead,
        romaji: ex.romaji || jpFuriganaToRomaji(ex.jp),
        idText: ex.arti || k.arti || ""
      },
      ...distractors.map((d) => ({ text: d.read, romaji: d.romaji, idText: d.arti }))
    ];
    if (new Set(rawOptions.map((o) => o.text)).size !== 4) continue;

    const optionExplains = [
      `Benar: 「${ex.jp}」 dibaca 「${correctRead}」 (${ex.arti || k.arti}).`,
      ...distractors.map((d) => `Salah: 「${d.read}」 adalah bacaan dari 「${d.bare}」 (${d.arti}).`)
    ];

    out.push({
      sourceId: `n4_kanji_${k.id}`,
      level: "N4",
      section: 1,
      sectionKey: "script_vocab",
      bab: Number(k.bab) || 26,
      kind: "kanji_read",
      hidePromptFuriganaInExam: true,
      badge: `Seksi 1 · Kanji N4 Bab ${k.bab || "?"}`,
      prompt: `Cara baca yang tepat untuk 「${ex.jp}」 (${ex.arti || k.arti}) adalah...`,
      promptId: `Pilih cara baca hiragana yang tepat untuk kata 「${stripFuriganaForTts(ex.jp)}」.`,
      situation: "",
      audioLines: [],
      passageId: null,
      passageTitle: "",
      passage: null,
      options: rawOptions,
      answer: 0,
      quickAnswer: `${ex.jp} dibaca 「${correctRead}」 (${ex.romaji || jpFuriganaToRomaji(ex.jp)}) = ${ex.arti || k.arti}.`,
      explain: `Kanji N4 ${k.kanji} pada kata 「${ex.jp}」 dibaca 「${correctRead}」 yang berarti "${ex.arti || k.arti}".`,
      optionExplains
    });
  }
  return out;
}

function buildN4KotobaSection1Candidates(kotobaByBab, rng) {
  const allEd2 = [];
  if (kotobaByBab && typeof kotobaByBab === "object") {
    for (const b of Object.keys(kotobaByBab).sort((a, b2) => Number(a) - Number(b2))) {
      const list = filterTestablePool(Array.isArray(kotobaByBab[b]) ? kotobaByBab[b] : [], {
        includeLegacyEdition: false
      });
      for (const w of list) {
        if (w && w.id && w.kana && w.arti && !/[。？?]/.test(w.kana)) {
          allEd2.push(w);
        }
      }
    }
  }

  const byBab = new Map();
  for (const w of allEd2) {
    const b = Number(w.bab) || 26;
    if (!byBab.has(b)) byBab.set(b, []);
    byBab.get(b).push(w);
  }

  const out = [];
  allEd2.forEach((card, idx) => {
    const sameBab = byBab.get(Number(card.bab) || 26) || [];
    const seenId = new Set([card.id]);
    const seenArti = new Set([String(card.arti).trim().toLowerCase()]);
    const seenKana = new Set([String(card.kana).trim().toLowerCase()]);
    const dist = [];

    const candidates = [...shuffleWithRng(sameBab, rng), ...shuffleWithRng(allEd2, rng)];
    for (const c of candidates) {
      if (dist.length >= 3) break;
      const a = String(c.arti).trim().toLowerCase();
      const k = String(c.kana).trim().toLowerCase();
      if (seenId.has(c.id) || seenArti.has(a) || seenKana.has(k)) continue;
      seenId.add(c.id);
      seenArti.add(a);
      seenKana.add(k);
      dist.push(c);
    }
    if (dist.length < 3) return;

    const isId2Jp = idx % 2 === 1;
    const showKanji = shouldShowKotobaQuizKanji(card);
    const cardJp = showKanji ? card.kanji : card.kana;

    if (isId2Jp) {
      const formatOpt = (w) => {
        const wk = shouldShowKotobaQuizKanji(w);
        const wj = wk ? w.kanji : w.kana;
        const cleanKana = String(w.kana || "").replace(/［[^］]*］/g, "").trim();
        return {
          text: `${wj}${wk && cleanKana && cleanKana !== wj ? ` (${cleanKana})` : ""}`,
          romaji: w.romaji || "",
          idText: w.arti
        };
      };
      const rawOptions = [formatOpt(card), ...dist.map(formatOpt)];
      if (new Set(rawOptions.map((o) => o.text)).size !== 4) return;
      out.push({
        sourceId: `n4_kotoba_${card.id}`,
        level: "N4",
        section: 1,
        sectionKey: "script_vocab",
        bab: Number(card.bab) || 26,
        kind: "kotoba_id2jp",
        hidePromptFuriganaInExam: false,
        badge: `Seksi 1 · Kosakata N4 Bab ${card.bab}`,
        prompt: `Bahasa Jepang yang tepat untuk arti "${card.arti}" adalah...`,
        promptId: `Terjemahan Jepang untuk "${card.arti}".`,
        situation: "",
        audioLines: [],
        passageId: null,
        passageTitle: "",
        passage: null,
        options: rawOptions,
        answer: 0,
        quickAnswer: `"${card.arti}" = ${card.kana}${showKanji ? ` (${card.kanji})` : ""} [${card.romaji || ""}].`,
        explain: `Kosakata N4 Bab ${card.bab}: ${card.kana}${showKanji ? ` (${card.kanji})` : ""} berarti "${card.arti}".`,
        optionExplains: [
          `Benar: ${card.kana} berarti "${card.arti}".`,
          ...dist.map((d) => `Salah: ${d.kana} berarti "${d.arti}".`)
        ]
      });
    } else {
      const rawOptions = [
        { text: card.arti, romaji: "", idText: card.kana },
        ...dist.map((d) => ({ text: d.arti, romaji: "", idText: d.kana }))
      ];
      if (new Set(rawOptions.map((o) => o.text)).size !== 4) return;
      out.push({
        sourceId: `n4_kotoba_${card.id}`,
        level: "N4",
        section: 1,
        sectionKey: "script_vocab",
        bab: Number(card.bab) || 26,
        kind: "kotoba_jp2id",
        hidePromptFuriganaInExam: false,
        badge: `Seksi 1 · Kosakata N4 Bab ${card.bab}`,
        prompt: `Arti kata 「${cardJp}」 adalah...`,
        promptId: `Pilih arti bahasa Indonesia untuk 「${cardJp}」.`,
        situation: "",
        audioLines: [],
        passageId: null,
        passageTitle: "",
        passage: null,
        options: rawOptions,
        answer: 0,
        quickAnswer: `「${cardJp}」 (${card.kana} / ${card.romaji || ""}) berarti "${card.arti}".`,
        explain: `Pada Bab ${card.bab}, 「${card.kana}」${showKanji ? ` (${card.kanji})` : ""} artinya "${card.arti}".`,
        optionExplains: [
          `Benar: 「${cardJp}」 berarti "${card.arti}".`,
          ...dist.map((d) => `Salah: "${d.arti}" adalah arti dari 「${d.kana}」.`)
        ]
      });
    }
  });
  return out;
}

function normalizeN4BankQuestion(q, { section, kind }) {
  if (
    !q ||
    !q.id ||
    !Array.isArray(q.options) ||
    q.options.length !== 4 ||
    !Number.isInteger(q.answer) ||
    q.answer < 0 ||
    q.answer > 3
  ) {
    return null;
  }
  const opts = q.options.map(normalizeOptionItem);
  if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) return null;
  const optionExplains = ensureFourOptionExplains(q.optionExplains, opts, q.answer);
  const prompt = String(q.prompt || "").trim();
  const quickAnswer = String(q.quickAnswer || q.explain || "").trim();
  const explain = String(q.explain || q.quickAnswer || "").trim();
  if (!prompt || !quickAnswer || !explain) return null;

  return {
    sourceId: `n4_bank_${q.id}`,
    level: "N4",
    section,
    sectionKey: section === 1 ? "script_vocab" : "conversation",
    bab: Number(q.bab) || 26,
    kind,
    hidePromptFuriganaInExam: false,
    badge: q.badge || `Seksi ${section} · N4 Bab ${q.bab || "?"}`,
    prompt,
    promptId: String(q.sub || "").trim(),
    situation: "",
    audioLines: [],
    passageId: null,
    passageTitle: "",
    passage: null,
    options: opts,
    answer: q.answer,
    quickAnswer,
    explain,
    optionExplains
  };
}

function normalizeN4KaiwaQuizQuestion(qz, { sourceId, bab, badge, kind }) {
  if (
    !qz ||
    !qz.id ||
    !Array.isArray(qz.options) ||
    qz.options.length !== 4 ||
    !Number.isInteger(qz.answer) ||
    qz.answer < 0 ||
    qz.answer > 3
  ) {
    return null;
  }
  const opts = qz.options.map(normalizeOptionItem);
  if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) return null;
  const optionExplains = ensureFourOptionExplains(qz.optionExplains, opts, qz.answer);
  const prompt = String(qz.prompt || "").trim();
  const quickAnswer = String(qz.quickAnswer || qz.explain || "").trim();
  const explain = String(qz.explain || qz.quickAnswer || "").trim();
  if (!prompt || !quickAnswer || !explain) return null;

  return {
    sourceId,
    level: "N4",
    section: 2,
    sectionKey: "conversation",
    bab: Number(bab) || 26,
    kind,
    hidePromptFuriganaInExam: false,
    badge,
    prompt,
    promptId: String(qz.sub || qz.promptRomaji || "").trim(),
    situation: "",
    audioLines: [],
    passageId: null,
    passageTitle: "",
    passage: null,
    options: opts,
    answer: qz.answer,
    quickAnswer,
    explain,
    optionExplains
  };
}

function buildN4ChoukaiSection3Candidates(choukaiByBab) {
  const out = [];
  if (!choukaiByBab || typeof choukaiByBab !== "object") return out;

  for (let b = 26; b <= 50; b++) {
    const entry = choukaiByBab[String(b)] || choukaiByBab[b];
    if (!entry) continue;
    const sessions = getSkillSessions(entry);
    for (const ses of sessions) {
      for (const q of ses.questions || []) {
        if (!q || !q.id || !Array.isArray(q.audioLines) || q.audioLines.length === 0) continue;
        if (!Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) continue;
        if (q.answer < 0 || q.answer > 3) continue;
        const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
        const opts = q.options.map((text, idx) => {
          const clean = String(text || "").trim();
          return {
            text: clean,
            romaji: (Array.isArray(q.optionsRomaji) && q.optionsRomaji[idx]) || jpFuriganaToRomaji(clean),
            idText: String(optsId[idx] || "").trim()
          };
        });
        if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) continue;
        const optionExplains = ensureFourOptionExplains(q.optionExplains, opts, q.answer);
        const quickAnswer = String(q.quickAnswer || q.explain || "").trim();
        const explain = String(q.explain || q.quickAnswer || "").trim();
        if (!String(q.prompt || "").trim() || !quickAnswer || !explain) continue;

        out.push({
          sourceId: `n4_cho_${q.id}`,
          level: "N4",
          section: 3,
          sectionKey: "listening",
          bab: b,
          sessionNo: Number(ses.session) || 1,
          kind: "listening",
          hidePromptFuriganaInExam: true,
          badge: `Seksi 3 · Choukai N4 Bab ${b} Sesi ${ses.session}`,
          prompt: String(q.prompt || "").trim(),
          promptId: String(q.promptId || "").trim(),
          situation: String(q.situation || "").trim(),
          audioLines: q.audioLines.map((l) => ({ ...l })),
          passageId: null,
          passageTitle: "",
          passage: null,
          options: opts,
          answer: q.answer,
          quickAnswer,
          explain,
          optionExplains
        });
      }
    }
  }
  return out;
}

function buildN4DokkaiSection4Passages(dokkaiByBab) {
  const out = [];
  if (!dokkaiByBab || typeof dokkaiByBab !== "object") return out;

  for (let b = 26; b <= 50; b++) {
    const entry = dokkaiByBab[String(b)] || dokkaiByBab[b];
    if (!entry) continue;
    const sessions = getSkillSessions(entry);
    for (const ses of sessions) {
      const passage = Array.isArray(ses.passage) ? ses.passage : [];
      const qs = Array.isArray(ses.questions) ? ses.questions : [];
      if (passage.length < 4 || qs.length !== 4) continue;
      const pid = `n4_dok_b${b}_s${ses.session}`;
      const passageTitle = String(ses.title || entry.title || `Bacaan N4 Bab ${b}`).trim();
      const normalizedQs = [];
      let invalid = false;

      for (const q of qs) {
        if (!q || !q.id || !Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) {
          invalid = true;
          break;
        }
        if (q.answer < 0 || q.answer > 3) {
          invalid = true;
          break;
        }
        const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
        const opts = q.options.map((text, idx) => {
          const clean = String(text || "").trim();
          return {
            text: clean,
            romaji: jpFuriganaToRomaji(clean),
            idText: String(optsId[idx] || "").trim()
          };
        });
        if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) {
          invalid = true;
          break;
        }
        const optionExplains = ensureFourOptionExplains(q.optionExplains, opts, q.answer);
        const quickAnswer = String(q.quickAnswer || q.explain || "").trim();
        const explain = String(q.explain || q.quickAnswer || "").trim();
        if (!String(q.prompt || "").trim() || !quickAnswer || !explain) {
          invalid = true;
          break;
        }

        normalizedQs.push({
          sourceId: `n4_dok_${q.id}`,
          level: "N4",
          section: 4,
          sectionKey: "reading",
          bab: b,
          sessionNo: Number(ses.session) || 1,
          kind: "reading",
          hidePromptFuriganaInExam: false,
          badge: `Seksi 4 · Dokkai N4 Bab ${b} Sesi ${ses.session}`,
          prompt: String(q.prompt || "").trim(),
          promptId: String(q.promptId || "").trim(),
          situation: "",
          audioLines: [],
          passageId: pid,
          passageTitle,
          passage: passage.map((l) => ({ jp: l.jp, id: l.id || "" })),
          options: opts,
          answer: q.answer,
          quickAnswer,
          explain,
          optionExplains
        });
      }

      if (!invalid && normalizedQs.length === 4) {
        out.push({
          sourceId: pid,
          passageId: pid,
          level: "N4",
          bab: b,
          sessionNo: Number(ses.session) || 1,
          title: passageTitle,
          questions: normalizedQs
        });
      }
    }
  }
  return out;
}

export function buildJftN4Pools(windowPools = {}) {
  const src = windowPools && typeof windowPools === "object" ? windowPools : {};
  const kotobaByBab = src.kotobaByBab || src.kotoba || src.MNN_N4_KOTOBA || {};
  const kanjiList = src.kanjiList || src.kanjiDeck || src.kanji || src.MNN_N4_KANJI || [];
  const bankByBab = src.bankByBab || src.bank || src.MNN_N4_BANK || {};
  const kaiwaBookQuiz = src.kaiwaBookQuiz || src.MNN_N4_KAIWA_QUIZ || {};
  const kaiwaSituasi = src.kaiwaSituasi || src.MNN_N4_KAIWA_SITUASI || [];
  const kaiwaCasualExtra = src.kaiwaCasualExtra || src.MNN_N4_KAIWA_CASUAL_EXTRA || [];
  const choukaiByBab = src.choukaiByBab || src.choukai || src.MNN_N4_CHOUKAI || {};
  const dokkaiByBab = src.dokkaiByBab || src.dokkai || src.MNN_N4_DOKKAI || {};

  const buildRng = createSeededRng(404);
  const kanji = buildN4KanjiSection1Candidates(kanjiList, buildRng);
  const kotoba = buildN4KotobaSection1Candidates(kotobaByBab, buildRng);

  const bankNonDialog = [];
  const bankDialog = [];
  if (bankByBab && typeof bankByBab === "object") {
    for (const b of Object.keys(bankByBab).sort((a, b2) => Number(a) - Number(b2))) {
      const testable = filterTestablePool(Array.isArray(bankByBab[b]) ? bankByBab[b] : [], {
        includeLegacyEdition: false
      });
      for (const q of testable) {
        if (isDialogLikeQuestion(q)) {
          const normD = normalizeN4BankQuestion(q, { section: 2, kind: "bank_dialog" });
          if (normD) bankDialog.push(normD);
        } else {
          const normS1 = normalizeN4BankQuestion(q, { section: 1, kind: "bank_vocab" });
          if (normS1) bankNonDialog.push(normS1);
        }
      }
    }
  }

  const kaiwaBook = [];
  if (kaiwaBookQuiz && typeof kaiwaBookQuiz === "object") {
    for (const styleKey of ["formal", "casual"]) {
      const map = kaiwaBookQuiz[styleKey];
      if (!map || typeof map !== "object") continue;
      for (const b of Object.keys(map).sort((a, b2) => Number(a) - Number(b2))) {
        const list = Array.isArray(map[b]) ? map[b] : [];
        for (const qz of list) {
          const label =
            styleKey === "casual"
              ? `Seksi 2 · Kaiwa Kasual Bab ${b}`
              : `Seksi 2 · Kaiwa Buku Bab ${b}`;
          const normK = normalizeN4KaiwaQuizQuestion(qz, {
            sourceId: `n4_kbook_${qz.id}`,
            bab: Number(b) || 26,
            badge: label,
            kind: styleKey === "casual" ? "kaiwa_casual" : "kaiwa_book"
          });
          if (normK) kaiwaBook.push(normK);
        }
      }
    }
  }

  const kaiwaSituasiList = [];
  for (const sc of Array.isArray(kaiwaSituasi) ? kaiwaSituasi : []) {
    for (const qz of Array.isArray(sc && sc.quiz) ? sc.quiz : []) {
      const normS = normalizeN4KaiwaQuizQuestion(qz, {
        sourceId: `n4_ksit_${qz.id}`,
        bab: Number(sc.bab) || 50,
        badge: `Seksi 2 · Situasi #${sc.no || "?"} (${sc.category || "N4"})`,
        kind: "kaiwa_situasi"
      });
      if (normS) kaiwaSituasiList.push(normS);
    }
  }

  const kaiwaCasualExtraList = [];
  for (const sc of Array.isArray(kaiwaCasualExtra) ? kaiwaCasualExtra : []) {
    for (const qz of Array.isArray(sc && sc.quiz) ? sc.quiz : []) {
      const normC = normalizeN4KaiwaQuizQuestion(qz, {
        sourceId: `n4_kcas_${qz.id}`,
        bab: Number(sc.bab) || 40,
        badge: `Seksi 2 · Kasual Ekstra (${sc.category || "Harian"})`,
        kind: "kaiwa_casual_extra"
      });
      if (normC) kaiwaCasualExtraList.push(normC);
    }
  }

  const choukai = buildN4ChoukaiSection3Candidates(choukaiByBab);
  const passages = buildN4DokkaiSection4Passages(dokkaiByBab);

  return {
    level: "N4",
    sec1: { kanji, kotoba, bankNonDialog },
    sec2: {
      kaiwaBook,
      kaiwaSituasi: kaiwaSituasiList,
      kaiwaCasualExtra: kaiwaCasualExtraList,
      bankDialog
    },
    sec3: { choukai },
    sec4: { passages }
  };
}

function normalizeN5Question(q, fallbackSection) {
  if (!q || typeof q !== "object") return null;
  const section = Number(q.section) || Number(fallbackSection) || 1;
  if (![1, 2, 3, 4].includes(section)) return null;
  if (!Array.isArray(q.options) || q.options.length !== 4) return null;
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) return null;

  const opts = q.options.map(normalizeOptionItem);
  if (opts.some((o) => !o.text) || new Set(opts.map((o) => o.text)).size !== 4) return null;
  const optionExplains = ensureFourOptionExplains(q.optionExplains, opts, q.answer);
  const prompt = String(q.prompt || "").trim();
  const quickAnswer = String(q.quickAnswer || q.explain || "").trim();
  const explain = String(q.explain || q.quickAnswer || "").trim();
  if (!prompt || !quickAnswer || !explain) return null;

  const sourceId = String(q.sourceId || q.id || `n5_s${section}_${prompt.slice(0, 12)}`).trim();
  const sectionKey = SECTION_KEYS[section];

  return {
    sourceId,
    level: "N5",
    section,
    sectionKey,
    bab: Number(q.bab) || 1,
    sessionNo: Number(q.sessionNo) || 1,
    kind: q.kind || sectionKey,
    hidePromptFuriganaInExam:
      typeof q.hidePromptFuriganaInExam === "boolean"
        ? q.hidePromptFuriganaInExam
        : section === 3 || q.kind === "kanji_read",
    badge: String(q.badge || `Seksi ${section} · N5`).trim(),
    prompt,
    promptId: String(q.promptId || "").trim(),
    situation: String(q.situation || "").trim(),
    audioLines: Array.isArray(q.audioLines) ? q.audioLines.map((l) => ({ ...l })) : [],
    passageId: q.passageId || null,
    passageTitle: String(q.passageTitle || "").trim(),
    passage: Array.isArray(q.passage) ? q.passage.map((l) => ({ jp: l.jp, id: l.id || "" })) : null,
    options: opts,
    answer: q.answer,
    quickAnswer,
    explain,
    optionExplains
  };
}

function extractN5Pools(n5Pack) {
  if (!n5Pack || typeof n5Pack !== "object") {
    return { sec1: [], sec2: [], sec3: [], sec4Passages: [] };
  }

  const rawSec1 =
    n5Pack.seksi1 ||
    n5Pack.sec1 ||
    (n5Pack.sections && (n5Pack.sections[1] || n5Pack.sections["1"])) ||
    (Array.isArray(n5Pack.questions) ? n5Pack.questions.filter((q) => Number(q && q.section) === 1) : []);
  const rawSec2 =
    n5Pack.seksi2 ||
    n5Pack.sec2 ||
    (n5Pack.sections && (n5Pack.sections[2] || n5Pack.sections["2"])) ||
    (Array.isArray(n5Pack.questions) ? n5Pack.questions.filter((q) => Number(q && q.section) === 2) : []);
  const rawSec3 =
    n5Pack.seksi3 ||
    n5Pack.sec3 ||
    (n5Pack.sections && (n5Pack.sections[3] || n5Pack.sections["3"])) ||
    (Array.isArray(n5Pack.questions) ? n5Pack.questions.filter((q) => Number(q && q.section) === 3) : []);

  const sec1 = (Array.isArray(rawSec1) ? rawSec1 : [])
    .map((q) => normalizeN5Question(q, 1))
    .filter(Boolean);
  const sec2 = (Array.isArray(rawSec2) ? rawSec2 : [])
    .map((q) => normalizeN5Question(q, 2))
    .filter(Boolean);
  const sec3 = (Array.isArray(rawSec3) ? rawSec3 : [])
    .map((q) => normalizeN5Question(q, 3))
    .filter(Boolean);

  const sec4Passages = [];
  const rawPassageArr = n5Pack.seksi4 || n5Pack.sec4Passages || n5Pack.passages || n5Pack.dokkaiPassages;
  if (Array.isArray(rawPassageArr) && rawPassageArr.length > 0) {
    for (const p of rawPassageArr) {
      if (!p || !Array.isArray(p.questions) || p.questions.length !== 4) continue;
      const pid = String(p.passageId || p.sourceId || p.id || `n5_dok_${sec4Passages.length + 1}`);
      const qs = p.questions
        .map((q) =>
          normalizeN5Question(
            {
              ...q,
              passageId: q.passageId || pid,
              passageTitle: q.passageTitle || p.passageTitle || p.title || "",
              passage: q.passage || p.passage || null
            },
            4
          )
        )
        .filter(Boolean);
      if (qs.length === 4 && Array.isArray(qs[0].passage) && qs[0].passage.length > 0) {
        sec4Passages.push({
          sourceId: pid,
          passageId: pid,
          level: "N5",
          bab: Number(p.bab) || qs[0].bab || 1,
          sessionNo: Number(p.sessionNo) || qs[0].sessionNo || 1,
          title: String(p.passageTitle || p.title || qs[0].passageTitle || "Bacaan N5").trim(),
          questions: qs
        });
      }
    }
  } else {
    const rawSec4 =
      n5Pack.sec4 ||
      (n5Pack.sections && (n5Pack.sections[4] || n5Pack.sections["4"])) ||
      (Array.isArray(n5Pack.questions) ? n5Pack.questions.filter((q) => Number(q && q.section) === 4) : []);
    const grouped = new Map();
    for (const rawQ of Array.isArray(rawSec4) ? rawSec4 : []) {
      const q = normalizeN5Question(rawQ, 4);
      if (!q || !q.passageId || !Array.isArray(q.passage) || q.passage.length === 0) continue;
      if (!grouped.has(q.passageId)) grouped.set(q.passageId, []);
      grouped.get(q.passageId).push(q);
    }
    for (const [pid, qs] of grouped.entries()) {
      if (qs.length === 4) {
        sec4Passages.push({
          sourceId: pid,
          passageId: pid,
          level: "N5",
          bab: qs[0].bab || 1,
          sessionNo: qs[0].sessionNo || 1,
          title: qs[0].passageTitle || "Bacaan N5",
          questions: qs
        });
      }
    }
  }

  return { sec1, sec2, sec3, sec4Passages };
}

function pickUniqueItems(orderedCandidates, targetCount, usedSourceIds) {
  const picked = [];
  for (const item of orderedCandidates) {
    if (picked.length >= targetCount) break;
    if (!item || !item.sourceId || usedSourceIds.has(item.sourceId)) continue;
    usedSourceIds.add(item.sourceId);
    picked.push(item);
  }
  return picked;
}

function pickPassagesWithBands(orderedPassages, targetCount, bands, usedSourceIds) {
  const pickedPassages = [];
  const pickedBabs = new Set();

  for (const inBand of bands) {
    if (pickedPassages.length >= targetCount) break;
    const cand = orderedPassages.find(
      (p) =>
        inBand(p.bab) &&
        !pickedBabs.has(p.bab) &&
        p.questions.every((q) => !usedSourceIds.has(q.sourceId))
    );
    if (cand) {
      pickedBabs.add(cand.bab);
      cand.questions.forEach((q) => usedSourceIds.add(q.sourceId));
      pickedPassages.push(cand);
    }
  }

  for (const p of orderedPassages) {
    if (pickedPassages.length >= targetCount) break;
    if (pickedBabs.has(p.bab) || p.questions.some((q) => usedSourceIds.has(q.sourceId))) continue;
    pickedBabs.add(p.bab);
    p.questions.forEach((q) => usedSourceIds.add(q.sourceId));
    pickedPassages.push(p);
  }

  for (const p of orderedPassages) {
    if (pickedPassages.length >= targetCount) break;
    if (p.questions.some((q) => usedSourceIds.has(q.sourceId))) continue;
    p.questions.forEach((q) => usedSourceIds.add(q.sourceId));
    pickedPassages.push(p);
  }

  return pickedPassages;
}

function orderPassagesForMode(passages, { mode, seenCounts, rng, preferSessions }) {
  const withAvg = (Array.isArray(passages) ? passages : []).map((p) => {
    const avgSeen =
      p.questions.reduce((acc, q) => acc + Math.max(0, Number(seenCounts[q.sourceId]) || 0), 0) / 4;
    return { ...p, avgSeen };
  });

  if (mode === "rare") {
    const buckets = new Map();
    for (const p of withAvg) {
      const key = Math.round(p.avgSeen * 4);
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(p);
    }
    const ordered = [];
    for (const k of [...buckets.keys()].sort((a, b) => a - b)) {
      for (const p of orderPoolForMode(buckets.get(k), { mode: "seeded", rng, preferSessions })) {
        ordered.push(p);
      }
    }
    return ordered;
  }

  return orderPoolForMode(withAvg, { mode: "seeded", rng, preferSessions });
}

function validateAssembledJftExam(questions, scope) {
  const errors = [];
  if (!Array.isArray(questions)) {
    return { valid: false, errors: ["Hasil perakitan tidak memiliki array questions."] };
  }

  const sectionCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
  const levelCounts = { N5: 0, N4: 0 };
  const sectionLevelCounts = {
    1: { N5: 0, N4: 0 },
    2: { N5: 0, N4: 0 },
    3: { N5: 0, N4: 0 },
    4: { N5: 0, N4: 0 }
  };
  const seenUids = new Set();
  const seenSources = new Set();
  const passageCounts = new Map();

  questions.forEach((q, idx) => {
    const label = `Soal #${idx + 1} (${q && q.sourceId})`;
    if (!q || typeof q !== "object") {
      errors.push(`${label}: bukan objek`);
      return;
    }
    if (![1, 2, 3, 4].includes(q.section)) {
      errors.push(`${label}: section tidak valid (${q.section})`);
    } else {
      sectionCounts[q.section] += 1;
      if (q.level === "N5" || q.level === "N4") {
        sectionLevelCounts[q.section][q.level] += 1;
      }
    }

    if (q.level === "N5" || q.level === "N4") {
      levelCounts[q.level] += 1;
    } else {
      errors.push(`${label}: level harus N5 atau N4`);
    }

    if (!q.uid || seenUids.has(q.uid)) errors.push(`${label}: uid kosong/duplikat`);
    else seenUids.add(q.uid);

    if (!q.sourceId || seenSources.has(q.sourceId)) errors.push(`${label}: sourceId kosong/duplikat`);
    else seenSources.add(q.sourceId);

    if (!q.prompt || !String(q.prompt).trim()) errors.push(`${label}: prompt kosong`);
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => !o || !o.text)) {
      errors.push(`${label}: options harus 4 item non-kosong`);
    } else if (new Set(q.options.map((o) => o.text)).size !== 4) {
      errors.push(`${label}: teks options harus unik`);
    }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
      errors.push(`${label}: answer di luar 0..3`);
    }
    if (!q.quickAnswer || !q.explain) errors.push(`${label}: quickAnswer/explain kosong`);
    if (
      !Array.isArray(q.optionExplains) ||
      q.optionExplains.length !== 4 ||
      q.optionExplains.some((x) => !x || !String(x).trim())
    ) {
      errors.push(`${label}: optionExplains harus 4 string`);
    }
    if (q.section === 3 && (!Array.isArray(q.audioLines) || q.audioLines.length === 0)) {
      errors.push(`${label}: audioLines Seksi 3 kosong`);
    }
    if (q.section === 4) {
      if (!q.passageId || !Array.isArray(q.passage) || q.passage.length === 0) {
        errors.push(`${label}: passage Dokkai tidak lengkap`);
      } else {
        passageCounts.set(q.passageId, (passageCounts.get(q.passageId) || 0) + 1);
      }
    }
  });

  if (questions.length !== 51) errors.push(`Total soal ${questions.length}, wajib 51.`);
  if (sectionCounts[1] !== 15) errors.push(`Seksi 1 berjumlah ${sectionCounts[1]}, wajib 15.`);
  if (sectionCounts[2] !== 12) errors.push(`Seksi 2 berjumlah ${sectionCounts[2]}, wajib 12.`);
  if (sectionCounts[3] !== 12) errors.push(`Seksi 3 berjumlah ${sectionCounts[3]}, wajib 12.`);
  if (sectionCounts[4] !== 12) errors.push(`Seksi 4 berjumlah ${sectionCounts[4]}, wajib 12.`);
  if (passageCounts.size !== 3 || [...passageCounts.values()].some((c) => c !== 4)) {
    errors.push("Seksi 4 wajib terdiri dari 3 bacaan utuh × 4 soal.");
  }

  if (scope === "full_a2") {
    if (levelCounts.N5 !== 17 || levelCounts.N4 !== 34) {
      errors.push(`Komposisi level Full JFT A2 harus 17 N5 + 34 N4 (didapat ${levelCounts.N5} N5 + ${levelCounts.N4} N4).`);
    }
    if (sectionLevelCounts[1].N5 !== 5 || sectionLevelCounts[1].N4 !== 10) {
      errors.push("Seksi 1 Full JFT A2 harus 5 N5 + 10 N4.");
    }
    if (sectionLevelCounts[2].N5 !== 4 || sectionLevelCounts[2].N4 !== 8) {
      errors.push("Seksi 2 Full JFT A2 harus 4 N5 + 8 N4.");
    }
    if (sectionLevelCounts[3].N5 !== 4 || sectionLevelCounts[3].N4 !== 8) {
      errors.push("Seksi 3 Full JFT A2 harus 4 N5 + 8 N4.");
    }
    if (sectionLevelCounts[4].N5 !== 4 || sectionLevelCounts[4].N4 !== 8) {
      errors.push("Seksi 4 Full JFT A2 harus 4 N5 (1 bacaan) + 8 N4 (2 bacaan).");
    }
  } else {
    if (levelCounts.N5 !== 0 || levelCounts.N4 !== 51) {
      errors.push(`Komposisi Only N4 harus 0 N5 + 51 N4 (didapat ${levelCounts.N5} N5 + ${levelCounts.N4} N4).`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function assembleJftExam({
  scope = "full_a2",
  packId = "pack_1",
  seenCounts = {},
  n4Pools,
  n5Pack = null
} = {}) {
  const resolvedScope = scope === "n4_only" ? "n4_only" : "full_a2";
  const scopeMeta = JFT_SCOPE_META[resolvedScope];
  const preset =
    JFT_PACK_PRESETS.find((p) => p.id === packId) || JFT_PACK_PRESETS[0];
  const mode = preset.mode === "rare" ? "rare" : "seeded";
  const seed =
    mode === "seeded"
      ? (Number(preset.seed) || 101) + (SCOPE_SEED_OFFSETS[resolvedScope] || 0)
      : null;
  const rng = mode === "seeded" ? createSeededRng(seed) : Math.random;
  const countsMap = seenCounts && typeof seenCounts === "object" ? seenCounts : {};

  if (resolvedScope === "full_a2" && !n5Pack) {
    return {
      validation: {
        valid: false,
        errors: ["Data N5 JFT Pack wajib dimuat untuk cakupan Full · JFT A2 (N5 + N4)."]
      },
      scope: resolvedScope,
      scopeLabel: scopeMeta.title,
      packId: preset.id,
      packTitle: preset.title,
      mode,
      questions: [],
      summary: {
        total: 0,
        bySection: { 1: 0, 2: 0, 3: 0, 4: 0 },
        byLevel: { N5: 0, N4: 0 }
      }
    };
  }

  const pools = n4Pools && n4Pools.sec1 ? n4Pools : buildJftN4Pools(n4Pools || {});
  const n5 = resolvedScope === "full_a2" ? extractN5Pools(n5Pack) : { sec1: [], sec2: [], sec3: [], sec4Passages: [] };

  const preferSessions =
    preset.id === "pack_2"
      ? [2, 3, 1]
      : preset.id === "pack_3"
      ? [3, 2, 1]
      : mode === "rare"
      ? [2, 3, 1]
      : [1, 2, 3];

  const usedSourceIds = new Set();

  // --- SEKSI 1 (15): Full = 5 N5 + 10 N4 | Only N4 = 15 N4 ---
  const n4Sec1Target = resolvedScope === "full_a2" ? 10 : 15;
  const n5Sec1Target = resolvedScope === "full_a2" ? 5 : 0;

  const n4KanjiOrd = orderPoolForMode(pools.sec1.kanji, { mode, seenCounts: countsMap, rng });
  const n4KotobaOrd = orderPoolForMode(pools.sec1.kotoba, { mode, seenCounts: countsMap, rng });
  const n4BankS1Ord = orderPoolForMode(pools.sec1.bankNonDialog, { mode, seenCounts: countsMap, rng });

  const kQuota = resolvedScope === "full_a2" ? 3 : 4;
  const vQuota = resolvedScope === "full_a2" ? 3 : 4;
  const pickedN4Kanji = pickUniqueItems(n4KanjiOrd, kQuota, usedSourceIds);
  const pickedN4Kotoba = pickUniqueItems(n4KotobaOrd, vQuota, usedSourceIds);
  const pickedN4BankS1 = pickUniqueItems(
    n4BankS1Ord,
    n4Sec1Target - pickedN4Kanji.length - pickedN4Kotoba.length,
    usedSourceIds
  );
  let n4Sec1 = [...pickedN4Kanji, ...pickedN4Kotoba, ...pickedN4BankS1];
  if (n4Sec1.length < n4Sec1Target) {
    n4Sec1 = [
      ...n4Sec1,
      ...pickUniqueItems(
        [...n4KanjiOrd, ...n4KotobaOrd, ...n4BankS1Ord],
        n4Sec1Target - n4Sec1.length,
        usedSourceIds
      )
    ];
  }

  const n5Sec1 =
    n5Sec1Target > 0
      ? pickUniqueItems(
          orderPoolForMode(n5.sec1, { mode, seenCounts: countsMap, rng }),
          n5Sec1Target,
          usedSourceIds
        )
      : [];
  const sec1 = shuffleWithRng([...n5Sec1, ...n4Sec1], rng).map((q) =>
    shuffleNormalizedOptions(q, rng)
  );

  // --- SEKSI 2 (12): Full = 4 N5 + 8 N4 | Only N4 = 12 N4 ---
  const n4Sec2Target = resolvedScope === "full_a2" ? 8 : 12;
  const n5Sec2Target = resolvedScope === "full_a2" ? 4 : 0;

  const n4BookOrd = orderPoolForMode(pools.sec2.kaiwaBook, { mode, seenCounts: countsMap, rng });
  const n4SitCasOrd = orderPoolForMode(
    [...pools.sec2.kaiwaSituasi, ...pools.sec2.kaiwaCasualExtra],
    { mode, seenCounts: countsMap, rng }
  );
  const n4BankS2Ord = orderPoolForMode(pools.sec2.bankDialog, { mode, seenCounts: countsMap, rng });

  const kbQuota = resolvedScope === "full_a2" ? 3 : 4;
  const ksQuota = resolvedScope === "full_a2" ? 2 : 4;
  const pickedN4Book = pickUniqueItems(n4BookOrd, kbQuota, usedSourceIds);
  const pickedN4SitCas = pickUniqueItems(n4SitCasOrd, ksQuota, usedSourceIds);
  const pickedN4BankS2 = pickUniqueItems(
    n4BankS2Ord,
    n4Sec2Target - pickedN4Book.length - pickedN4SitCas.length,
    usedSourceIds
  );
  let n4Sec2 = [...pickedN4Book, ...pickedN4SitCas, ...pickedN4BankS2];
  if (n4Sec2.length < n4Sec2Target) {
    n4Sec2 = [
      ...n4Sec2,
      ...pickUniqueItems(
        [...n4BookOrd, ...n4SitCasOrd, ...n4BankS2Ord],
        n4Sec2Target - n4Sec2.length,
        usedSourceIds
      )
    ];
  }

  const n5Sec2 =
    n5Sec2Target > 0
      ? pickUniqueItems(
          orderPoolForMode(n5.sec2, { mode, seenCounts: countsMap, rng }),
          n5Sec2Target,
          usedSourceIds
        )
      : [];
  const sec2 = shuffleWithRng([...n5Sec2, ...n4Sec2], rng).map((q) =>
    shuffleNormalizedOptions(q, rng)
  );

  // --- SEKSI 3 (12): Full = 4 N5 + 8 N4 | Only N4 = 12 N4 ---
  const n4Sec3Target = resolvedScope === "full_a2" ? 8 : 12;
  const n5Sec3Target = resolvedScope === "full_a2" ? 4 : 0;

  const n4ChoukaiOrd = orderPoolForMode(pools.sec3.choukai, {
    mode,
    seenCounts: countsMap,
    rng,
    preferSessions
  });
  const n4Sec3 = [];
  const seenChoukaiBabs = new Set();
  for (const q of n4ChoukaiOrd) {
    if (n4Sec3.length >= n4Sec3Target) break;
    if (usedSourceIds.has(q.sourceId) || seenChoukaiBabs.has(q.bab)) continue;
    seenChoukaiBabs.add(q.bab);
    usedSourceIds.add(q.sourceId);
    n4Sec3.push(q);
  }
  if (n4Sec3.length < n4Sec3Target) {
    n4Sec3.push(...pickUniqueItems(n4ChoukaiOrd, n4Sec3Target - n4Sec3.length, usedSourceIds));
  }

  const n5Sec3 =
    n5Sec3Target > 0
      ? pickUniqueItems(
          orderPoolForMode(n5.sec3, {
            mode,
            seenCounts: countsMap,
            rng,
            preferSessions
          }),
          n5Sec3Target,
          usedSourceIds
        )
      : [];
  const sec3 = shuffleWithRng([...n5Sec3, ...n4Sec3], rng).map((q) =>
    shuffleNormalizedOptions(q, rng)
  );

  // --- SEKSI 4 (12): Full = 1 N5 (4 Qs) + 2 N4 (8 Qs) | Only N4 = 3 N4 (12 Qs) ---
  const n4PassTarget = resolvedScope === "full_a2" ? 2 : 3;
  const n5PassTarget = resolvedScope === "full_a2" ? 1 : 0;

  const n4PassOrd = orderPassagesForMode(pools.sec4.passages, {
    mode,
    seenCounts: countsMap,
    rng,
    preferSessions
  });
  const n4Bands =
    n4PassTarget === 2
      ? [(b) => b >= 26 && b <= 37, (b) => b >= 38 && b <= 50]
      : [(b) => b >= 26 && b <= 33, (b) => b >= 34 && b <= 42, (b) => b >= 43 && b <= 50];
  const pickedN4Passages = pickPassagesWithBands(n4PassOrd, n4PassTarget, n4Bands, usedSourceIds);

  const n5PassOrd =
    n5PassTarget > 0
      ? orderPassagesForMode(n5.sec4Passages, {
          mode,
          seenCounts: countsMap,
          rng,
          preferSessions
        })
      : [];
  const pickedN5Passages =
    n5PassTarget > 0
      ? pickPassagesWithBands(n5PassOrd, n5PassTarget, [(b) => b >= 1 && b <= 25], usedSourceIds)
      : [];

  const allPickedPassages = shuffleWithRng([...pickedN5Passages, ...pickedN4Passages], rng);
  const sec4 = allPickedPassages
    .flatMap((p) => p.questions)
    .map((q) => shuffleNormalizedOptions(q, rng));

  const questions = [...sec1, ...sec2, ...sec3, ...sec4].map((q, idx) => ({
    ...q,
    uid: `jft_${resolvedScope}_${preset.id}_${idx + 1}`,
    number: idx + 1
  }));

  const validation = validateAssembledJftExam(questions, resolvedScope);
  const n5Count = questions.filter((q) => q.level === "N5").length;
  const n4Count = questions.filter((q) => q.level === "N4").length;

  return {
    validation,
    scope: resolvedScope,
    scopeLabel: scopeMeta.title,
    packId: preset.id,
    packTitle: preset.title,
    mode,
    questions,
    summary: {
      total: questions.length,
      bySection: {
        1: sec1.length,
        2: sec2.length,
        3: sec3.length,
        4: sec4.length
      },
      byLevel: {
        N5: n5Count,
        N4: n4Count
      }
    }
  };
}
