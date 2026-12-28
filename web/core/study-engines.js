/**
 * Mesin belajar bersama (Desktop & Mobile) untuk:
 * - Kotoba Flashcard Flip bergelombang (auto-requeue maksimal 2 kali)
 * - Normalisasi & evaluasi Recall ketik kana/kanji/romaji
 * - Kuis Kotoba (MCQ / Recall / Campuran, batas 1..50)
 * - Kuis Kanji N4 Deck
 * Menggunakan policy Edisi 2 dari ./edition.js secara ketat.
 */

import { BAB_RANGE } from "./config.js";
import { filterTestablePool, isLegacyOnlyItem } from "./edition.js";
import { inferKotobaEmoji } from "./emot-visual.js";
import { jpFuriganaToRomaji, katakanaToHiragana } from "./furigana.js";

export const MAX_FLASHCARD_REQUEUE = 2;

export function norm(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[。．.!！?？]/g, "");
}

export function stripKotobaMeta(str) {
  return String(str || "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/［[^］]*］/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/（[^）]*）/g, "")
    .replace(/[～~－\-\u2014「」"]/g, "")
    .replace(/[。．.!！?？]/g, "")
    .trim();
}

export function getAcceptedKotobaForms(card) {
  if (!card || typeof card !== "object") return [];
  const forms = new Set();
  const pushCleaned = (s) => {
    const c = norm(String(s || "").replace(/[～~－\-\u2014「」"]/g, ""));
    if (c) {
      forms.add(c);
      forms.add(c.replace(/\s+/g, ""));
    }
  };
  const addVariants = (raw) => {
    if (!raw) return;
    const str = String(raw);
    const parts = str.split(/[／/]/);
    parts.concat([str]).forEach((p) => {
      pushCleaned(stripKotobaMeta(p));
      const unwrapped = p
        .replace(/\([^)]*\)/g, "")
        .replace(/（[^）]*）/g, "")
        .replace(/[\[\]［］]/g, "");
      pushCleaned(unwrapped);
      for (const m of p.matchAll(/[（(]([^）)]+)[）)]/g)) {
        pushCleaned(stripKotobaMeta(m[1]));
      }
    });
  };
  addVariants(card.kana);
  addVariants(card.romaji);
  if (card.kanji) addVariants(card.kanji);
  return [...forms].filter(Boolean);
}

const ROMAJI_TABLE = {
  kya: "きゃ", kyu: "きゅ", kyo: "きょ",
  sha: "しゃ", shu: "しゅ", sho: "しょ",
  cha: "ちゃ", chu: "ちゅ", cho: "ちょ",
  nya: "にゃ", nyu: "にゅ", nyo: "にょ",
  hya: "ひゃ", hyu: "ひゅ", hyo: "ひょ",
  mya: "みゃ", myu: "みゅ", myo: "みょ",
  rya: "りゃ", ryu: "りゅ", ryo: "りょ",
  gya: "ぎゃ", gyu: "ぎゅ", gyo: "ぎょ",
  ja: "じゃ", ju: "じゅ", jo: "じょ",
  jya: "じゃ", jyu: "じゅ", jyo: "じょ",
  bya: "びゃ", byu: "びゅ", byo: "びょ",
  pya: "ぴゃ", pyu: "ぴゅ", pyo: "ぴょ",
  dya: "ぢゃ", dyu: "ぢゅ", dyo: "ぢょ",
  sya: "しゃ", syu: "しゅ", syo: "しょ",
  tya: "ちゃ", tyu: "ちゅ", tyo: "ちょ",
  shi: "し", chi: "ち", tsu: "つ", fu: "ふ",
  ji: "じ", di: "ぢ", du: "づ",
  ka: "か", ki: "き", ku: "く", ke: "け", ko: "こ",
  sa: "さ", si: "し", su: "す", se: "せ", so: "そ",
  ta: "た", ti: "ち", tu: "つ", te: "て", to: "と",
  na: "な", ni: "に", nu: "ぬ", ne: "ね", no: "の",
  ha: "は", hi: "ひ", hu: "ふ", he: "へ", ho: "ほ",
  ma: "ま", mi: "み", mu: "む", me: "め", mo: "も",
  ya: "や", yu: "ゆ", yo: "よ",
  ra: "ら", ri: "り", ru: "る", re: "れ", ro: "ろ",
  wa: "わ", wi: "うぃ", we: "うぇ", wo: "を",
  ga: "が", gi: "ぎ", gu: "ぐ", ge: "げ", go: "ご",
  za: "ざ", zi: "じ", zu: "ず", ze: "ぜ", zo: "ぞ",
  da: "だ", de: "で", do: "ど",
  ba: "ば", bi: "び", bu: "ぶ", be: "べ", bo: "ぼ",
  pa: "ぱ", pi: "ぴ", pu: "ぷ", pe: "ぺ", po: "ぽ",
  fa: "ふぁ", fi: "ふぃ", fe: "ふぇ", fo: "ふぉ",
  va: "ゔぁ", vi: "ゔぃ", vu: "ゔ", ve: "ゔぇ", vo: "ゔぉ",
  la: "ぁ", li: "ぃ", lu: "ぅ", le: "ぇ", lo: "ぉ",
  xa: "ぁ", xi: "ぃ", xu: "ぅ", xe: "ぇ", xo: "ぉ",
  lya: "ゃ", lyu: "ゅ", lyo: "ょ", ltu: "っ", xtu: "っ",
  a: "あ", i: "い", u: "う", e: "え", o: "お",
  nn: "ん", "n'": "ん"
};

function convertRomajiChunk(text, { live = false } = {}) {
  const s = String(text || "").toLowerCase();
  let out = "";
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (!/[a-z']/.test(ch)) {
      if (ch === "-") {
        out += "ー";
        i += 1;
        continue;
      }
      out += ch;
      i += 1;
      continue;
    }

    // Sokuon (double consonant except n/y/vowels)
    if (i + 1 < s.length && ch === s[i + 1] && /[bcdfghjklmpqrstvwxz]/.test(ch)) {
      out += "っ";
      i += 1;
      continue;
    }

    // Special n handling
    if (ch === "n") {
      const next = s[i + 1];
      if (next === "'") {
        out += "ん";
        i += 2;
        continue;
      }
      if (next === "n") {
        out += "ん";
        i += 2;
        continue;
      }
      if (!next) {
        out += live ? "n" : "ん";
        i += 1;
        continue;
      }
      if (!/[aeiouy]/.test(next)) {
        out += "ん";
        i += 1;
        continue;
      }
    }

    let matched = false;
    for (const len of [3, 2, 1]) {
      if (i + len <= s.length) {
        const sub = s.slice(i, i + len);
        if (ROMAJI_TABLE[sub]) {
          out += ROMAJI_TABLE[sub];
          i += len;
          matched = true;
          break;
        }
      }
    }
    if (matched) continue;

    if (live && i >= s.length - 2 && /^[bcdfghjklmnpqrstvwxyz']+$/.test(s.slice(i))) {
      out += s.slice(i);
      break;
    }

    out += ch;
    i += 1;
  }
  return out;
}

export function convertMixedRomajiToKana(rawInput) {
  return convertRomajiChunk(rawInput, { live: false });
}

export function convertLiveRomajiInput(rawInput) {
  return convertRomajiChunk(rawInput, { live: true });
}

export function normalizeKanaCompare(rawInput) {
  const s = norm(rawInput)
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s・･、。,.!?！？「」『』()（）〜~\-]/g, "");
  // Fold prolonged sound mark (ー) to preceding vowel or remove for forgiving comparison
  const vowelMap = {
    あ: "あ", か: "あ", さ: "あ", た: "あ", な: "あ", は: "あ", ま: "あ", や: "あ", ら: "あ", わ: "あ",
    が: "あ", ざ: "あ", だ: "あ", ば: "あ", ぱ: "あ", ぁ: "あ", ゃ: "あ",
    い: "い", き: "い", し: "い", ち: "い", に: "い", ひ: "い", み: "い", り: "い",
    ぎ: "い", じ: "い", ぢ: "い", び: "い", ぴ: "い", ぃ: "い",
    う: "う", く: "う", す: "う", つ: "う", ぬ: "う", ふ: "う", む: "う", ゆ: "う", る: "う",
    ぐ: "う", ず: "う", づ: "う", ぶ: "う", ぷ: "う", ぅ: "う", ゅ: "う",
    え: "え", け: "え", せ: "え", て: "え", ね: "え", へ: "え", め: "え", れ: "え",
    げ: "え", ぜ: "え", で: "え", べ: "え", ぺ: "え", ぇ: "え",
    お: "お", こ: "お", そ: "お", と: "お", の: "お", ほ: "お", も: "お", よ: "お", ろ: "お", を: "お",
    ご: "お", ぞ: "お", ど: "お", ぼ: "お", ぽ: "お", ぉ: "お", ょ: "お"
  };
  let out = "";
  for (const ch of s) {
    if (ch === "ー") {
      const prev = out[out.length - 1];
      out += vowelMap[prev] || "";
    } else {
      out += ch;
    }
  }
  return out;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[n];
}

export function normalizeKotobaMeaning(text) {
  return String(text || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\([^)]*\)|（[^）]*）/g, " ")
    .replace(/[~〜…・]/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractNumericTokens(text) {
  return String(text || "").match(/\d+/g) || [];
}

function getIndonesianStemVariants(word) {
  let w = String(word || "");
  if (w.length < 4) return [w];
  const variants = new Set([w]);
  const stripSuffix = (s) => (s.length >= 5 ? s.replace(/(kan|nya|an|i)$/, "") : s);
  const wNoSuf = stripSuffix(w);
  variants.add(wNoSuf);

  const nasalRules = [
    [/^meny([aiueo].*)$/, "s$1"],
    [/^meng([aiueo].*)$/, "k$1"],
    [/^men([aiueo].*)$/, "t$1"],
    [/^mem([aiueo].*)$/, "p$1"],
    [/^me([aiueo].*)$/, "p$1"],
    [/^m([aiueo].*)$/, "p$1"]
  ];

  const strippedPrefix = wNoSuf.replace(/^(meng|meny|mem|men|me|ber|ter|per|di|ke)/, "");
  if (strippedPrefix.length >= 3) variants.add(strippedPrefix);

  for (const [re, rep] of nasalRules) {
    if (re.test(wNoSuf)) {
      const restored = wNoSuf.replace(re, rep);
      if (restored.length >= 3) variants.add(restored);
    }
  }
  return Array.from(variants);
}

export function getAcceptedKotobaMeanings(card) {
  if (!card || !card.arti) return [];
  const raw = String(card.arti);
  const candidates = new Set();
  const add = (val) => {
    const cleaned = normalizeKotobaMeaning(val);
    if (cleaned) candidates.add(cleaned);
  };
  add(raw);
  const withoutParens = raw.replace(/\([^)]*\)|（[^）]*）/g, " ");
  add(withoutParens);
  for (const part of withoutParens.split(/[,/;·]|(?:\s+(?:atau|dan\/atau)\s+)/i)) {
    add(part);
  }
  // If entire arti had paren contents representing an alternate example/gloss, don't require parens,
  // and also check before first "(" when followed by synonym
  return Array.from(candidates);
}

export function isKotobaMeaningMatch(card, rawInput) {
  const input = normalizeKotobaMeaning(rawInput);
  if (!input) return false;
  const accepted = getAcceptedKotobaMeanings(card);
  if (accepted.length === 0) return false;

  const inputNums = extractNumericTokens(input);
  const inputWords = input.split(" ");

  for (const target of accepted) {
    const targetNums = extractNumericTokens(target);
    if ((inputNums.length > 0 || targetNums.length > 0) && inputNums.join(",") !== targetNums.join(",")) {
      continue;
    }
    if (input === target) return true;
    if (target.length >= 5 && input.length >= 4 && levenshtein(input, target) <= 1) {
      return true;
    }
    const targetWords = target.split(" ");
    if (inputWords.length === targetWords.length) {
      const allStemsMatch = inputWords.every((iw, idx) => {
        const tw = targetWords[idx];
        const iVars = getIndonesianStemVariants(iw);
        const tVars = new Set(getIndonesianStemVariants(tw));
        return iVars.some((v) => v.length >= 3 && tVars.has(v));
      });
      if (allStemsMatch) return true;
    }
  }
  return false;
}

export function isRecallAnswerCorrect(card, rawInput, dir = "id2jp") {
  if (!card) return false;
  if (dir === "jp2id") {
    return isKotobaMeaningMatch(card, rawInput);
  }
  const normalized = norm(rawInput);
  if (!normalized) return false;
  const compact = normalized.replace(/\s+/g, "");
  const accepted = getAcceptedKotobaForms(card);
  if (accepted.includes(normalized) || accepted.includes(compact)) {
    return true;
  }
  const kanaForms = new Set(accepted.map((a) => normalizeKanaCompare(a)).filter(Boolean));
  const inputKana = normalizeKanaCompare(rawInput);
  if (inputKana && kanaForms.has(inputKana)) return true;
  const convertedKana = normalizeKanaCompare(convertMixedRomajiToKana(rawInput));
  return Boolean(convertedKana && kanaForms.has(convertedKana));
}

export function clampKotobaQuizCount(val) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return Number.isFinite(num) ? 1 : 20;
  return Math.max(1, Math.min(50, Math.floor(num)));
}

export function sanitizeKotobaRecallCount(val, fallback = 10) {
  if (String(val ?? "").trim().toLowerCase() === "all") return "all";
  const n = Math.floor(Number(val));
  if (!Number.isFinite(n) || n < 1) return Math.max(1, Math.min(50, Math.floor(Number(fallback) || 10)));
  return Math.min(50, n);
}

/**
 * Urutkan item berdasarkan counter kemunculan terkecil (round-robin 0/N -> Ronde 2).
 */
export function orderSeenLeastFirst(items, seenMap = {}, idSelector = (x) => x?.id) {
  const arr = Array.isArray(items) ? items : [];
  const map = seenMap && typeof seenMap === "object" ? seenMap : {};
  const buckets = new Map();
  for (const item of arr) {
    const itemId = idSelector(item);
    const count = Math.max(0, Math.floor(Number(itemId ? map[itemId] : 0) || 0));
    if (!buckets.has(count)) buckets.set(count, []);
    buckets.get(count).push(item);
  }
  const sortedCounts = [...buckets.keys()].sort((a, b) => a - b);
  const out = [];
  for (const c of sortedCounts) {
    for (const item of shuffleCopy(buckets.get(c))) out.push(item);
  }
  return out;
}

export function orderKotobaLeastSeen(pool, seenMap = {}) {
  const arr = Array.isArray(pool) ? pool : [];
  const ed2 = arr.filter((w) => !isLegacyOnlyItem(w));
  const ed1 = arr.filter((w) => isLegacyOnlyItem(w));
  return [...orderSeenLeastFirst(ed2, seenMap), ...orderSeenLeastFirst(ed1, seenMap)];
}

export function summarizeSeenCounts(pool, seenMap = {}, idSelector = (x) => x?.id) {
  const arr = Array.isArray(pool) ? pool : [];
  const map = seenMap && typeof seenMap === "object" ? seenMap : {};
  if (arr.length === 0) {
    return {
      total: 0,
      minSeen: 0,
      maxSeen: 0,
      currentRound: 1,
      round: 1,
      seenAtCurrentRound: 0,
      remainingInRound: 0,
      seenAtLeastOnce: 0,
      unseenCount: 0,
      percentRound: 0
    };
  }
  let minSeen = Infinity;
  let maxSeen = 0;
  let seenAtLeastOnce = 0;
  let unseenCount = 0;
  const counts = arr.map((item) => {
    const id = idSelector(item);
    const c = Math.max(0, Math.floor(Number(id ? map[id] : 0) || 0));
    if (c === 0) unseenCount += 1;
    else seenAtLeastOnce += 1;
    if (c < minSeen) minSeen = c;
    if (c > maxSeen) maxSeen = c;
    return c;
  });
  const remainingInRound = counts.filter((c) => c === minSeen).length;
  const seenAtCurrentRound = arr.length - remainingInRound;
  return {
    total: arr.length,
    minSeen,
    maxSeen,
    currentRound: minSeen + 1,
    round: minSeen + 1,
    seenAtCurrentRound,
    remainingInRound,
    seenAtLeastOnce,
    unseenCount,
    percentRound: Math.round((seenAtCurrentRound / arr.length) * 100)
  };
}

export function buildRepeatNotice({ seenBefore = 0, roundNumber = 1, isRetry = false } = {}) {
  if (isRetry) {
    return "🔁 Ulang Otomatis (salah/petunjuk tadi)";
  }
  const seen = Math.max(0, Math.floor(Number(seenBefore) || 0));
  if (seen > 0) {
    const rnd = Math.max(seen + 1, Math.floor(Number(roundNumber) || 1));
    return `🔄 Ronde ${rnd} · sudah muncul ${seen}×`;
  }
  return "";
}

/**
 * Menyembunyikan kanji berangka (mis. １日, ２人, ３つ) saat kuis agar angka Arab
 * tidak membocorkan bacaan kana murni.
 */
export function shouldShowKotobaQuizKanji(card) {
  const kanji = card && card.kanji ? String(card.kanji).trim() : "";
  if (!kanji) return false;
  return !/[0-9０-９]/.test(kanji);
}

/**
 * Menyusun tepat 4 opsi ABCD (1 benar + 3 pengecoh) untuk Kotoba,
 * menyaring duplikat id, arti, dan kana dengan fallback 3-tingkat.
 */
export function buildKotobaMcqOptions(card, sameBabPool = [], widerPool = [], opts = {}) {
  if (!card || !card.id) return { options: [], answer: -1, correctIdx: -1 };
  const dir = opts?.dir === "id2jp" || opts?.dir === "emoji" ? opts.dir : "jp2id";
  const includeLegacy = Boolean(opts?.allowEd1 ?? opts?.includeLegacyEdition);
  const same = Array.isArray(sameBabPool) ? sameBabPool : [];
  const wider = Array.isArray(widerPool) ? widerPool : [];

  const normArti = (w) => norm(w?.arti || "");
  const normKanaKey = (w) => normalizeKanaCompare(stripKotobaMeta(w?.kana || "")) || norm(w?.kana || "");

  const seenIds = new Set([card.id]);
  const seenArti = new Set([normArti(card)]);
  const seenKana = new Set([normKanaKey(card)]);
  const distractors = [];

  const tryPick = (cand, { ignoreEd1 = false, relaxKana = false } = {}) => {
    if (distractors.length >= 3) return;
    if (!cand || !cand.id || !cand.arti || !(cand.kana || cand.kanji)) return;
    if (!ignoreEd1 && !includeLegacy && isLegacyOnlyItem(cand)) return;
    const a = normArti(cand);
    const k = normKanaKey(cand);
    if (!a || !k) return;
    if (seenIds.has(cand.id) || seenArti.has(a)) return;
    if (!relaxKana && seenKana.has(k)) return;
    seenIds.add(cand.id);
    seenArti.add(a);
    seenKana.add(k);
    distractors.push(cand);
  };

  for (const cand of [...shuffleCopy(same), ...shuffleCopy(wider)]) {
    if (distractors.length >= 3) break;
    tryPick(cand);
  }
  if (distractors.length < 3) {
    for (const cand of [...shuffleCopy(same), ...shuffleCopy(wider)]) {
      if (distractors.length >= 3) break;
      tryPick(cand, { ignoreEd1: true });
    }
  }
  if (distractors.length < 3) {
    for (const cand of [...shuffleCopy(same), ...shuffleCopy(wider)]) {
      if (distractors.length >= 3) break;
      tryPick(cand, { ignoreEd1: true, relaxKana: true });
    }
  }

  let picked = shuffleCopy([card, ...distractors.slice(0, 3)]);
  let answerIdx = picked.findIndex((o) => o && o.id === card.id);
  if (answerIdx < 0) {
    picked = [card, ...distractors.slice(0, 3)];
    answerIdx = 0;
  }

  const options = picked.map((o) => {
    if (dir === "id2jp" || dir === "emoji") {
      const showKanji = shouldShowKotobaQuizKanji(o);
      const text = showKanji ? o.kanji : o.kana;
      const sub = showKanji && o.kana && o.kana !== o.kanji ? o.kana : "";
      return {
        id: o.id,
        text,
        sub,
        kanaKey: normKanaKey(o),
        artiKey: normArti(o)
      };
    }
    return {
      id: o.id,
      text: o.arti,
      kanaKey: normKanaKey(o),
      artiKey: normArti(o)
    };
  });

  return { options, answer: answerIdx, correctIdx: answerIdx };
}

export function isKotobaMcqOptionsValidForCard(options, correctIdx, card) {
  if (!card || !card.id) return false;
  if (!Array.isArray(options) || options.length !== 4) return false;
  if (!Number.isInteger(correctIdx) || correctIdx < 0 || correctIdx >= 4) return false;
  const correctOpt = options[correctIdx];
  if (!correctOpt || correctOpt.id !== card.id) return false;
  const seenIds = new Set();
  const seenTexts = new Set();
  for (const opt of options) {
    if (!opt || !opt.id) return false;
    const t = norm(opt.text);
    if (!t) return false;
    if (seenIds.has(opt.id) || seenTexts.has(t)) return false;
    seenIds.add(opt.id);
    seenTexts.add(t);
  }
  return true;
}

export function orderKotobaEd2First(list) {
  const arr = Array.isArray(list) ? list : [];
  return [...arr.filter((item) => !isLegacyOnlyItem(item)), ...arr.filter((item) => isLegacyOnlyItem(item))];
}

function shuffleCopy(list) {
  const arr = [...(list || [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createFlashcardSession(cards, { waveSize = 10, includeLegacyEdition = false } = {}) {
  const pool = filterTestablePool(cards, { includeLegacyEdition });
  const limit = waveSize === "all" ? pool.length : Math.max(1, Math.min(pool.length, Number(waveSize) || 10));
  const wave = shuffleCopy(pool).slice(0, limit);
  return {
    queue: wave,
    initialCount: wave.length,
    cursor: 0,
    requeueCounts: {},
    masteredIds: [],
    reviewIds: [],
    flipped: false,
    finished: wave.length === 0
  };
}

export function gradeFlashcard(session, knewIt) {
  if (!session || session.finished || session.cursor >= (session.queue || []).length) {
    return { ...(session || {}), finished: true };
  }
  const card = session.queue[session.cursor];
  const queue = [...session.queue];
  const requeueCounts = { ...(session.requeueCounts || {}) };
  const masteredSet = new Set(session.masteredIds || []);
  const reviewSet = new Set(session.reviewIds || []);

  if (knewIt) {
    masteredSet.add(card.id);
    reviewSet.delete(card.id);
  } else {
    reviewSet.add(card.id);
    const prev = Number(requeueCounts[card.id] || 0);
    if (prev < MAX_FLASHCARD_REQUEUE) {
      requeueCounts[card.id] = prev + 1;
      queue.push(card);
    }
  }

  const nextCursor = session.cursor + 1;
  return {
    ...session,
    queue,
    cursor: nextCursor,
    requeueCounts,
    masteredIds: [...masteredSet],
    reviewIds: [...reviewSet],
    flipped: false,
    finished: nextCursor >= queue.length
  };
}

export function buildKotobaQuizQuestions(
  items,
  {
    count = 20,
    mode = "mcq",
    dir = null,
    includeLegacyEdition = false,
    distractorPool = null,
    sameBabPool = null,
    seenMap = null,
    preferRare = true
  } = {}
) {
  let pool = filterTestablePool(items, { includeLegacyEdition }).filter((w) => w && w.arti && (w.kanji || w.kana));
  if (pool.length === 0) return [];

  if (dir === "emoji" && mode !== "recall") {
    const emojiCapable = pool.filter((w) => Boolean(inferKotobaEmoji(w)));
    if (emojiCapable.length >= 4 || (emojiCapable.length > 0 && count <= emojiCapable.length)) {
      pool = emojiCapable;
    }
  }

  const resolvedCount =
    mode === "recall" && String(count ?? "").trim().toLowerCase() === "all"
      ? pool.length
      : Math.min(pool.length, clampKotobaQuizCount(count));
  const targetCount = Math.min(pool.length, Math.max(1, resolvedCount));

  const distBase =
    Array.isArray(distractorPool) && distractorPool.length >= 4
      ? filterTestablePool(distractorPool, { includeLegacyEdition }).filter((w) => w && w.arti && (w.kanji || w.kana))
      : pool;
  const localSamePool =
    Array.isArray(sameBabPool) && sameBabPool.length > 0
      ? filterTestablePool(sameBabPool, { includeLegacyEdition }).filter((w) => w && w.arti && (w.kanji || w.kana))
      : pool;

  const orderedPool =
    preferRare && seenMap && typeof seenMap === "object"
      ? orderKotobaLeastSeen(pool, seenMap)
      : shuffleCopy(pool);
  const picked = orderedPool.slice(0, targetCount);

  return picked.map((card, idx) => {
    const qType = mode === "mixed" ? (idx % 2 === 0 ? "mcq" : "recall") : mode === "recall" ? "recall" : "mcq";
    let resolvedDir;
    if (dir === "emoji") {
      resolvedDir = qType === "recall" ? "id2jp" : "emoji";
    } else if (dir === "mix") {
      resolvedDir = idx % 2 === 0 ? "jp2id" : "id2jp";
    } else if (dir === "jp2id" || dir === "id2jp") {
      resolvedDir = dir;
    } else {
      resolvedDir = qType === "recall" ? "id2jp" : "jp2id";
    }

    const showKanji = shouldShowKotobaQuizKanji(card);
    const seenBefore = Math.max(0, Math.floor(Number(seenMap?.[card.id]) || 0));

    if (qType === "recall") {
      if (resolvedDir === "jp2id") {
        const promptWord = showKanji ? card.kanji : card.kana;
        const kanaSub = showKanji && card.kana && card.kanji !== card.kana ? card.kana : "";
        return {
          id: `kq-${card.id}`,
          kind: "recall",
          dir: "jp2id",
          bab: card.bab,
          card,
          seenBefore,
          prompt: promptWord,
          kanaSub,
          hint: `Bab ${card.bab} · Ketik arti Bahasa Indonesia`,
          placeholder: "Ketik arti Bahasa Indonesia...",
          answerText: card.arti,
          romaji: ""
        };
      }
      return {
        id: `kq-${card.id}`,
        kind: "recall",
        dir: "id2jp",
        bab: card.bab,
        card,
        seenBefore,
        prompt: card.arti,
        kanaSub: "",
        hint: `Bab ${card.bab} · Ketik Kana / Kanji / Romaji`,
        placeholder: "Ketik Kana / Kanji / Romaji...",
        answerText: showKanji ? card.kanji : card.kana,
        romaji: card.romaji || ""
      };
    }

    const built = buildKotobaMcqOptions(card, localSamePool, distBase, {
      dir: resolvedDir,
      includeLegacyEdition
    });

    if (resolvedDir === "emoji") {
      const emojiChar = inferKotobaEmoji(card) || "🗣️";
      return {
        id: `kq-${card.id}`,
        kind: "mcq",
        qKind: "emoji",
        dir: "emoji",
        bab: card.bab,
        card,
        seenBefore,
        emoji: emojiChar,
        prompt: emojiChar,
        romaji: "",
        options: built.options,
        answer: built.answer
      };
    }

    if (resolvedDir === "id2jp") {
      return {
        id: `kq-${card.id}`,
        kind: "mcq",
        dir: "id2jp",
        bab: card.bab,
        card,
        seenBefore,
        prompt: card.arti,
        romaji: "",
        options: built.options,
        answer: built.answer
      };
    }

    const promptWord = showKanji ? card.kanji : card.kana;
    return {
      id: `kq-${card.id}`,
      kind: "mcq",
      dir: "jp2id",
      bab: card.bab,
      card,
      seenBefore,
      prompt: promptWord,
      romaji: card.romaji || "",
      options: built.options,
      answer: built.answer
    };
  });
}

export function shouldShowKotobaPromptEmoji({
  scope = "bab",
  mode = "mcq",
  dir = "jp2id",
  qKind = "",
  emojiSize = "large",
  quizEmojiOnId2Jp = false
} = {}) {
  if (dir === "emoji" || qKind === "emoji") return true;
  if (!emojiSize || emojiSize === "off") return false;
  if (scope === "all" || mode === "final" || mode === "recall") return false;
  if (dir !== "id2jp") return false;
  return Boolean(quizEmojiOnId2Jp);
}

export function buildKotobaHintState(card, clicks = 0, dir = "id2jp") {
  if (!card) {
    return { dir, clicks: 0, maxReveal: 0, revealedCount: 0, len: 0, prefix: "", masked: "", target: "", hasMore: false };
  }
  let target = "";
  if (dir === "jp2id") {
    const rawArti = String(card.arti || "").replace(/\([^)]*\)|（[^）]*）/g, " ").trim();
    const firstVariant = rawArti.split(/[,/;·]/)[0] || rawArti;
    target = firstVariant.replace(/\s+/g, " ").trim();
  } else {
    target = stripKotobaMeta(card.kana || card.kanji || "").trim();
  }
  const chars = Array.from(target);
  const len = chars.length;
  const maxReveal = len <= 1 ? 0 : Math.min(3, Math.max(1, len - 1));
  const revealedCount = Math.min(Math.max(0, Number(clicks) || 0), maxReveal);
  const prefix = chars.slice(0, revealedCount).join("");
  const hiddenCount = Math.max(0, len - revealedCount);
  const masked = revealedCount > 0 ? `${prefix}${hiddenCount > 0 ? " " + "•".repeat(Math.min(4, hiddenCount)) : ""}` : "";
  return {
    dir,
    clicks: revealedCount,
    maxReveal,
    revealedCount,
    len,
    prefix,
    masked,
    target,
    hasMore: revealedCount < maxReveal
  };
}

export function splitKotobaKanaUnits(kanaStr) {
  const cleaned = stripKotobaMeta(kanaStr || "").replace(/[\s・･〜~()（）]/g, "");
  const chars = Array.from(cleaned);
  const smallKana = new Set("ぁぃぅぇぉゃゅょゎァィゥェォャュョヮ".split(""));
  const units = [];
  for (const ch of chars) {
    if (smallKana.has(ch) && units.length > 0) {
      units[units.length - 1] += ch;
    } else {
      units.push(ch);
    }
  }
  return units;
}

function hiraganaToKatakana(str) {
  return String(str || "").replace(/[\u3041-\u3096]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) + 0x60)
  );
}

const FALLBACK_KANA_DISTRACTORS = ["あ", "い", "う", "え", "お", "か", "き", "く", "け", "こ", "さ", "し", "す", "た", "て", "と", "な", "に", "の", "は", "ま", "み", "ら", "り", "る", "ん", "ー"];

export function buildKotobaKanaBlocks(card, extraPool = []) {
  const sourceKana = (card && (card.kana || card.kanji)) || "";
  const units = splitKotobaKanaUnits(sourceKana);
  if (units.length === 0) return { units: [], blocks: [] };

  const isKatakanaTarget = units.some((u) => /[\u30a1-\u30f6\u30fc]/.test(u) && /[\u30a1-\u30f6]/.test(u));
  const matchScript = (u) => {
    if (isKatakanaTarget) {
      return /^[\u30a0-\u30ff]+$/.test(u);
    }
    return /^[\u3040-\u309fー]+$/.test(u);
  };

  const targetSet = new Set(units);
  const extraUnits = [];
  for (const item of Array.isArray(extraPool) ? extraPool : []) {
    if (!item || (card && item.id === card.id)) continue;
    for (const u of splitKotobaKanaUnits(item.kana || item.kanji || "")) {
      if (!matchScript(u)) continue;
      if (!targetSet.has(u) && !extraUnits.includes(u)) {
        extraUnits.push(u);
      }
    }
    if (extraUnits.length >= 12) break;
  }

  for (const rawFb of FALLBACK_KANA_DISTRACTORS) {
    const fb = isKatakanaTarget ? hiraganaToKatakana(rawFb) : rawFb;
    if (!targetSet.has(fb) && !extraUnits.includes(fb)) {
      extraUnits.push(fb);
    }
    if (extraUnits.length >= 12) break;
  }

  const distractorCount = Math.min(4, Math.max(2, Math.ceil(units.length * 0.6)));
  const distractors = shuffleCopy(extraUnits).slice(0, distractorCount);
  const all = shuffleCopy([
    ...units.map((text, idx) => ({ id: `t-${idx}-${text}`, text, isTarget: true })),
    ...distractors.map((text, idx) => ({ id: `d-${idx}-${text}`, text, isTarget: false }))
  ]);

  return { units, blocks: all };
}

export function createKotobaRetryRecord() {
  return { attempts: 0, retriesQueued: 0, consecutiveMisses: 0 };
}

export function evaluateKotobaAttempt(record, { isCorrect = false, usedHint = false, maxRetry = 3 } = {}) {
  const base = record && typeof record === "object" ? record : createKotobaRetryRecord();
  const attempts = (Number(base.attempts) || 0) + 1;
  let retriesQueued = Number(base.retriesQueued) || 0;
  let consecutiveMisses = isCorrect ? 0 : (Number(base.consecutiveMisses) || 0) + 1;

  const needsRetry = !isCorrect || Boolean(usedHint);
  const shouldQueueRetry = needsRetry && retriesQueued < maxRetry;
  if (shouldQueueRetry) {
    retriesQueued += 1;
  }
  const offset = shouldQueueRetry ? 3 + ((attempts + retriesQueued) % 3) : 0;

  return {
    record: { attempts, retriesQueued, consecutiveMisses },
    shouldQueueRetry,
    shouldAutoOpenBlocks: consecutiveMisses >= 2,
    offset
  };
}

export function insertKotobaRetryOffset(queue, currentIndex, item, offset = 3) {
  if (!Array.isArray(queue) || !item) return Array.isArray(queue) ? [...queue] : [];
  const next = [...queue];
  const clampedOffset = Math.max(3, Math.min(5, Number(offset) || 3));
  const insertAt = Math.min(next.length, Math.max(0, Number(currentIndex) || 0) + 1 + clampedOffset);
  next.splice(insertAt, 0, { ...item, _isRetry: true });
  return next;
}

/**
 * Status ketuntasan Kotoba Bab khusus mode Isian / Recall (terpisah dari MCQ & Flip).
 */
export function getKotobaRecallBabStatus(babNum, kotobaProf, babEd2Cards) {
  const bab = Number(babNum) || 0;
  const prof = kotobaProf && typeof kotobaProf === "object" ? kotobaProf : {};
  const recallMasteredSet = new Set(Array.isArray(prof.recallMasteredIds) ? prof.recallMasteredIds : []);
  const scores = prof.recallChapterScores && typeof prof.recallChapterScores === "object" ? prof.recallChapterScores : {};
  const score = scores[`bab_${bab}`] || scores[String(bab)] || scores[bab] || null;
  const list = Array.isArray(babEd2Cards) ? babEd2Cards : [];
  const total = list.length;
  const masteredCount = list.filter((w) => w && recallMasteredSet.has(w.id)).length;
  const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;
  const bestPct = Number(score?.bestPct || 0);
  const passed = bestPct >= 80 || (total > 0 && masteredCount >= Math.ceil(total * 0.8));
  const isPerfect = bestPct === 100 || (total > 0 && masteredCount === total);
  return { bab, total, masteredCount, pct, bestPct, score, passed, isPerfect };
}

/**
 * 8 Achievement khusus Kotoba Isian / Recall N4 (Bab 26–50).
 */
export function summarizeKotobaRecallAchievements(kotobaProf, allEd2Cards = [], byBabMap = {}) {
  const prof = kotobaProf && typeof kotobaProf === "object" ? kotobaProf : {};
  const ed2 = Array.isArray(allEd2Cards) ? allEd2Cards : [];
  const rSet = new Set(Array.isArray(prof.recallMasteredIds) ? prof.recallMasteredIds : []);
  const totalMastered = ed2.filter((w) => w && rSet.has(w.id)).length;
  const totalCards = ed2.length;

  let passedBabs = 0;
  for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
    const babList = byBabMap?.[b] || byBabMap?.[String(b)] || ed2.filter((w) => Number(w?.bab) === b);
    const st = getKotobaRecallBabStatus(b, prof, babList);
    if (st.passed) passedBabs += 1;
  }

  const bestStreak = Math.max(0, Math.floor(Number(prof.recallBestStreak) || 0));
  const totalClean = Math.max(0, Math.floor(Number(prof.recallTotalClean) || 0));

  const defs = [
    {
      id: "recall_first_10",
      icon: "✍️",
      title: "Pemula Isian N4",
      desc: "Hafal ketik 10 kosakata N4 tanpa hint/bantuan",
      current: Math.min(totalMastered, 10),
      target: 10,
      unlocked: totalMastered >= 10
    },
    {
      id: "recall_50",
      icon: "🧱",
      title: "Fondasi Isian N4 (50)",
      desc: "Hafal ketik 50 kosakata aktif Edisi 2 N4",
      current: Math.min(totalMastered, 50),
      target: 50,
      unlocked: totalMastered >= 50
    },
    {
      id: "recall_150",
      icon: "⚡",
      title: "Memori Aktif 150",
      desc: "Hafal ketik 150 kosakata N4 bersih",
      current: Math.min(totalMastered, 150),
      target: 150,
      unlocked: totalMastered >= 150
    },
    {
      id: "recall_350",
      icon: "🏆",
      title: "Master Isian N4 (350)",
      desc: "Hafal ketik 350 kosakata aktif N4 tanpa hint",
      current: Math.min(totalMastered, 350),
      target: 350,
      unlocked: totalMastered >= 350
    },
    {
      id: "recall_streak_10",
      icon: "🔥",
      title: "Streak Isian 10+",
      desc: "Raih 10 jawaban ketik benar beruntun",
      current: Math.min(bestStreak, 10),
      target: 10,
      unlocked: bestStreak >= 10
    },
    {
      id: "recall_streak_25",
      icon: "☄️",
      title: "Streak Isian 25+",
      desc: "Raih 25 jawaban ketik benar beruntun",
      current: Math.min(bestStreak, 25),
      target: 25,
      unlocked: bestStreak >= 25
    },
    {
      id: "recall_bab_5",
      icon: "📘",
      title: "5 Bab Isian Tuntas",
      desc: "Tuntaskan ≥80% pada mode Isian di 5 bab N4",
      current: Math.min(passedBabs, 5),
      target: 5,
      unlocked: passedBabs >= 5
    },
    {
      id: "recall_bab_25",
      icon: "👑",
      title: "25/25 Bab Isian N4",
      desc: "Tuntaskan mode Isian di seluruh Bab 26–50",
      current: Math.min(passedBabs, BAB_RANGE.TOTAL),
      target: BAB_RANGE.TOTAL,
      unlocked: passedBabs >= BAB_RANGE.TOTAL
    }
  ];

  const achievements = defs.map((a) => ({
    ...a,
    progressText: a.id.includes("bab_")
      ? `${a.current}/${a.target} bab`
      : a.id.includes("streak_")
      ? `${a.current}/${a.target} streak`
      : `${a.current}/${a.target} kata`
  }));

  return {
    achievements,
    unlockedCount: achievements.filter((a) => a.unlocked).length,
    totalCount: achievements.length,
    totalMastered,
    totalCards,
    passedBabs,
    bestStreak,
    totalClean
  };
}

function stripKanjiBracketMarkup(jpStr) {
  return String(jpStr || "").replace(/\[[^\]]*\]/g, "").replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "$1").trim();
}

function extractKanjiBracketReading(jpStr) {
  return String(jpStr || "")
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "$2")
    .replace(/([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([^\]]+)\]/g, "$2")
    .trim();
}

function conciseKanjiMeaning(raw) {
  const cleaned = String(raw || "").replace(/\([^)]*\)|（[^）]*）/g, "").trim();
  const first = cleaned.split(/[;/]/)[0]?.trim() || cleaned;
  return first.length > 56 ? `${first.slice(0, 53).trim()}…` : first;
}

/**
 * Menggabungkan 250 Dek Kanji Inti N4 + Kanji yang muncul di Kotoba Bab 26–50.
 */
export function buildCombinedN4KanjiCatalog(coreKanji = [], kotobaByBab = {}) {
  const coreArr = Array.isArray(coreKanji) ? coreKanji : [];
  const wordsByChar = {};
  const babsByChar = {};

  const babKeys = Object.keys(kotobaByBab || {}).sort((a, b) => Number(a) - Number(b));
  for (const babKey of babKeys) {
    const babNum = Number(babKey);
    const list = Array.isArray(kotobaByBab[babKey]) ? kotobaByBab[babKey] : [];
    for (const w of list) {
      if (!w || isLegacyOnlyItem(w)) continue;
      const kanjiStr = String(w.kanji || "");
      const chars = [...new Set(kanjiStr.match(/[\u4e00-\u9faf]/g) || [])];
      for (const ch of chars) {
        if (!wordsByChar[ch]) wordsByChar[ch] = [];
        if (!wordsByChar[ch].some((x) => x.kanji === w.kanji && x.kana === w.kana)) {
          wordsByChar[ch].push({
            bab: babNum,
            kanji: w.kanji,
            kana: stripKotobaMeta(w.kana || "").split(/[（(／/]/)[0].trim(),
            romaji: w.romaji || "",
            arti: conciseKanjiMeaning(w.arti)
          });
        }
        if (!babsByChar[ch]) babsByChar[ch] = new Set();
        if (Number.isFinite(babNum) && babNum > 0) babsByChar[ch].add(babNum);
      }
    }
  }

  const coreBabsByChar = {};
  for (const k of coreArr) {
    if (!k || !k.kanji) continue;
    const bNum = Number(k.bab);
    if (!coreBabsByChar[k.kanji]) coreBabsByChar[k.kanji] = new Set();
    if (Number.isFinite(bNum) && bNum > 0) coreBabsByChar[k.kanji].add(bNum);
  }

  const seenChar = new Set();
  const out = [];

  for (const k of coreArr) {
    if (!k || !k.kanji || seenChar.has(k.kanji)) continue;
    seenChar.add(k.kanji);
    const exList = Array.isArray(k.examples) ? k.examples : [];
    const readingParts = [k.kun, k.on].filter((s) => typeof s === "string" && s.trim());
    out.push({
      id: k.id || `kn4_core_${k.kanji}`,
      kanji: k.kanji,
      cat: k.cat || "",
      bab: Number(k.bab) || 26,
      babs: Array.from(new Set([Number(k.bab) || 26, ...(coreBabsByChar[k.kanji] || []), ...(babsByChar[k.kanji] || [])])).sort((a, b) => a - b),
      coreBabCount: (coreBabsByChar[k.kanji] || new Set()).size,
      on: k.on || "",
      kun: k.kun || "",
      arti: k.arti || "",
      readingSummary: readingParts.join(" · "),
      primaryWord: exList[0] ? stripKanjiBracketMarkup(exList[0].jp) : k.kanji,
      primaryReading: exList[0] ? extractKanjiBracketReading(exList[0].jp) : (k.kun || k.on || ""),
      examples: exList,
      isCore: true,
      priority: "core",
      ed: Array.isArray(k.ed) ? k.ed : [1, 2]
    });
  }

  for (const ch of Object.keys(wordsByChar)) {
    if (!ch || seenChar.has(ch)) continue;
    seenChar.add(ch);
    const wList = wordsByChar[ch] || [];
    const babs = babsByChar[ch] ? Array.from(babsByChar[ch]).sort((a, b) => a - b) : [26];
    const primary = wList[0] || { bab: babs[0] || 26, kanji: ch, kana: "", romaji: "", arti: "Kosakata N4" };
    const primaryWord = stripKotobaMeta(primary.kanji || ch).split(/[（(]/)[0].trim() || ch;
    out.push({
      id: `kk_${ch}`,
      kanji: ch,
      bab: primary.bab || babs[0] || 26,
      babs,
      on: "",
      kun: "",
      arti: primary.arti || "Kosakata N4",
      readingSummary: primary.kana || "",
      primaryWord,
      primaryReading: primary.kana || "",
      examples: wList.slice(0, 3).map((w) => ({
        jp: w.kanji,
        kana: w.kana,
        romaji: w.romaji,
        arti: w.arti
      })),
      isCore: false,
      priority: "extra",
      ed: [1, 2]
    });
  }

  return out.sort((a, b) => a.bab - b.bab || (a.isCore === b.isCore ? 0 : a.isCore ? -1 : 1));
}

/**
 * Menandai seluruh entri mentah 250 Dek Kanji Inti N4 (`MNN_N4_KANJI`) sebagai Core
 * tanpa mendeduplikasi 19 kanji lintas-bab, serta menambahkan `coreBabCount`.
 */
export function tagCoreN4KanjiEntries(coreKanji = []) {
  const list = (Array.isArray(coreKanji) ? coreKanji : []).filter((k) => k && k.kanji);
  const counts = {};
  for (const k of list) {
    counts[k.kanji] = (counts[k.kanji] || 0) + 1;
  }
  return list.map((k) => ({
    ...k,
    bab: Number(k.bab) || 26,
    isCore: true,
    priority: "core",
    coreBabCount: counts[k.kanji] || 1
  }));
}

/**
 * Mencocokkan item kanji dengan filter kategori N4 (`all | kerja | benda | sifat | lain | on_only | lintas_bab`).
 */
export function matchesN4KanjiCategory(item, catFilter = "all") {
  if (!item) return false;
  const c = String(catFilter || "all");
  if (c === "all") return true;
  if (c === "on_only") return Boolean(item.on && !item.kun);
  if (c === "lintas_bab") return Number(item.coreBabCount) > 1;
  return item.cat === c;
}

/**
 * Menyembunyikan kanji target pada contoh kata/kalimat untuk Mode Uji Tulis Terkunci (anti-bocor).
 * @param {{ jp?: string, kana?: string, romaji?: string, arti?: string }} example
 * @param {string} targetKanji
 */
export function maskKanjiExampleForTest(example, targetKanji) {
  if (!example || typeof example !== "object") {
    return { maskedJp: "", reading: "", romaji: "", arti: "", speakText: "" };
  }
  const ch = String(targetKanji || "").trim();
  const bareJp = stripKanjiBracketMarkup(example.jp || "");
  const maskedJp = ch ? bareJp.split(ch).join("＿") : bareJp;
  const reading = String(example.kana || extractKanjiBracketReading(example.jp || "") || "").trim();
  return {
    maskedJp,
    reading,
    romaji: String(example.romaji || ""),
    arti: String(example.arti || ""),
    speakText: reading || bareJp || ""
  };
}

/**
 * Mengecek kecocokan item kanji dengan filter Bab 26–50.
 */
export function matchesN4KanjiBabFilter(item, babFilter = "all") {
  if (!item) return false;
  if (babFilter === undefined || babFilter === null || babFilter === "all" || babFilter === "") return true;
  const bNum = Number(babFilter);
  if (!Number.isInteger(bNum) || bNum < BAB_RANGE.MIN || bNum > BAB_RANGE.MAX) return true;
  if (Array.isArray(item.babs) && item.babs.length > 0) {
    return item.babs.includes(bNum);
  }
  return Number(item.bab) === bNum;
}

/**
 * Membangun playlist Kanji Writer khusus Core N4 (0 non-core leak), urut Bab 26–50.
 */
export function buildCoreN4KanjiWritePlaylist(catalogOrCore = [], babFilter = "all", strokesMap = null) {
  const arr = Array.isArray(catalogOrCore) ? catalogOrCore : [];
  const hasStrokes = strokesMap && typeof strokesMap === "object" && Object.keys(strokesMap).length > 0;
  return arr
    .filter((item) => {
      if (!item || !item.kanji) return false;
      const isCoreItem = item.isCore === true || item.priority === "core";
      if (!isCoreItem) return false;
      if (hasStrokes && !strokesMap[item.kanji]) return false;
      return matchesN4KanjiBabFilter(item, babFilter);
    })
    .map((item) => ({
      ...item,
      isCore: true,
      priority: "core",
      hasStroke: hasStrokes ? Boolean(strokesMap[item.kanji]) : true
    }))
    .sort((a, b) => (Number(a.bab) || 99) - (Number(b.bab) || 99));
}

/**
 * Memfilter pool Kuis Kanji N4 berdasarkan cakupan (`core`/`extra`/`all`/`custom`) & Bab (`all`/`26..50`).
 */
export function filterN4KanjiQuizPool(catalog = [], opts = {}) {
  const arr = Array.isArray(catalog) ? catalog : [];
  const scope = String(opts.scope || "core");
  const babFilter = opts.babFilter !== undefined ? opts.babFilter : "all";
  const selectedSet = new Set(Array.isArray(opts.selectedChars) ? opts.selectedChars : []);

  let base;
  if (scope === "core") {
    base = arr.filter((x) => x && (x.isCore === true || x.priority === "core"));
  } else if (scope === "extra") {
    base = arr.filter((x) => x && (x.isCore === false || x.priority === "extra"));
  } else if (scope === "custom") {
    base = arr.filter((x) => x && selectedSet.has(x.kanji));
  } else {
    base = arr.filter(Boolean);
  }

  if (babFilter !== undefined && babFilter !== null && babFilter !== "all" && babFilter !== "") {
    return base.filter((x) => matchesN4KanjiBabFilter(x, babFilter));
  }
  return base;
}

function pickDistinctStrings(correctStr, candidates, targetCount = 4, fallbackCandidates = []) {
  const cleanCorrect = String(correctStr || "").trim();
  const out = [cleanCorrect];
  const seen = new Set([cleanCorrect.toLowerCase()]);
  const fillFrom = (list) => {
    for (const cand of shuffleCopy(list)) {
      const s = String(cand || "").trim();
      if (!s || seen.has(s.toLowerCase())) continue;
      seen.add(s.toLowerCase());
      out.push(s);
      if (out.length >= targetCount) return true;
    }
    return false;
  };
  if (!fillFrom(candidates) && Array.isArray(fallbackCandidates) && fallbackCandidates.length > 0) {
    fillFrom(fallbackCandidates);
  }
  return out;
}

/**
 * Mengekstrak semua bacaan Hiragana ternormalisasi yang diterima untuk 1 item Kanji (on/kun/primary/extra).
 * @param {object | null} item
 * @param {string} [extraReading]
 */
export function extractKanjiAcceptedReadings(item, extraReading = "") {
  const out = new Set();
  const pushToken = (raw) => {
    const cleaned = String(raw || "").trim();
    if (!cleaned || cleaned === "—") return;
    cleaned.split(/[・/／,、\s]+/).forEach((part) => {
      const p = part.trim();
      if (!p || p === "—") return;
      const m = p.match(/^([^(（]+)[(（]([^)）]+)[)）]$/);
      if (m) {
        const stem = normalizeKanaCompare(m[1]);
        const full = normalizeKanaCompare(m[1] + m[2]);
        if (stem) out.add(stem);
        if (full) out.add(full);
      } else {
        const normVal = normalizeKanaCompare(p.replace(/[()（）]/g, ""));
        if (normVal) out.add(normVal);
      }
    });
  };
  if (item && typeof item === "object") {
    pushToken(item.on);
    pushToken(item.kun);
    pushToken(item.primaryReading);
    pushToken(item.readingSummary);
  }
  if (extraReading) pushToken(extraReading);
  return Array.from(out);
}

/**
 * Memeriksa jawaban ketik (Isian Murni) pada Kuis Kanji N4 (`meaning`, `read`, `jukugo`).
 */
export function isN4KanjiQuizInputCorrect(q, rawInput) {
  const raw = String(rawInput == null ? "" : rawInput).trim();
  if (!raw || !q) return false;
  if (q.mode === "meaning") {
    const targetText = String(q.meaningRaw || q.displayAnswer || "").trim();
    if (!targetText) return false;
    if (raw.toLowerCase() === targetText.toLowerCase()) return true;
    return isKotobaMeaningMatch({ arti: targetText }, raw);
  }
  const accepted = Array.isArray(q.acceptedReadings) ? q.acceptedReadings : [];
  const directNorm = normalizeKanaCompare(raw);
  const convertedNorm = normalizeKanaCompare(convertMixedRomajiToKana(raw));
  return (
    (Boolean(directNorm) && accepted.includes(directNorm)) ||
    (Boolean(convertedNorm) && accepted.includes(convertedNorm))
  );
}

/**
 * Mengelompokkan Kotoba berkanji per kata utuh tanpa duplikat kata (setara `kanji-word-grid` N5).
 */
export function buildKotobaKanjiWriteWordGroups(words = [], strokesMap = null) {
  const list = Array.isArray(words) ? words : [];
  const hasStrokes = strokesMap && typeof strokesMap === "object" && Object.keys(strokesMap).length > 0;
  const seenWords = new Set();
  const out = [];
  for (const w of list) {
    if (!w) continue;
    const wKey = String(w.id || `${w.kanji || ""}|${w.kana || ""}`).trim();
    if (!wKey || seenWords.has(wKey)) continue;
    seenWords.add(wKey);
    const rawChars = String(w.kanji || "").match(/[\u4e00-\u9faf\u3400-\u4dbf]/g) || [];
    const uniqChars = [...new Set(rawChars)].filter((ch) => (hasStrokes ? Boolean(strokesMap[ch]) : true));
    if (uniqChars.length === 0) continue;
    out.push({
      id: wKey,
      bab: Number(w.bab) || 26,
      kanji: String(w.kanji || ""),
      kana: String(w.kana || ""),
      romaji: String(w.romaji || ""),
      arti: String(w.arti || ""),
      chars: uniqChars
    });
  }
  return out;
}

/**
 * Meratakan kelompok kata berkanji menjadi daftar item tulis kanji yang 100% bebas duplikat karakter.
 */
export function extractUniqueWriteItemsFromWordGroups(wordGroups = [], selectedChars = [], strokesMap = null) {
  const groups = Array.isArray(wordGroups) ? wordGroups : [];
  const hasStrokes = strokesMap && typeof strokesMap === "object" && Object.keys(strokesMap).length > 0;
  const selSet = new Set(Array.isArray(selectedChars) ? selectedChars : []);
  const filterBySel = selSet.size > 0;
  const seenChars = new Set();
  const out = [];
  for (const w of groups) {
    if (!w || !Array.isArray(w.chars)) continue;
    for (const ch of w.chars) {
      if (!ch || seenChars.has(ch)) continue;
      if (filterBySel && !selSet.has(ch)) continue;
      if (hasStrokes && !strokesMap[ch]) continue;
      seenChars.add(ch);
      out.push({
        id: `kw_${w.bab}_${ch}`,
        kanji: ch,
        bab: w.bab,
        arti: w.arti || "",
        on: "",
        kun: w.kana || "",
        examples: [{ jp: w.kanji || w.kana, romaji: w.romaji || "", arti: w.arti || "" }],
        hasStroke: hasStrokes ? Boolean(strokesMap[ch]) : true
      });
    }
  }
  return out;
}

/**
 * Membangun dek Kuis Kanji N4 dalam 4 mode (`mix`, `read`, `meaning`, `jukugo`).
 * Anti-duplikat: `poolItems` dideduplikasi per karakter `kanji` sebelum diacak/diurutkan.
 * `opts`: `{ order?: "ordered" | "shuffle", distractorMode?: "pool_first" | "catalog", practiceMode?: "hafalan" | "locked", answerFormat?: "mcq" | "input" | "mix" }`.
 */
export function buildN4KanjiQuizDeck(poolItems, fullCatalog = [], quizMode = "mix", count = 15, opts = {}) {
  const seenKanji = new Set();
  const pool = [];
  for (const k of Array.isArray(poolItems) ? poolItems : []) {
    if (!k || !k.kanji || !k.arti || seenKanji.has(k.kanji)) continue;
    seenKanji.add(k.kanji);
    pool.push(k);
  }
  if (pool.length === 0) return [];
  const catalog = Array.isArray(fullCatalog) && fullCatalog.length > 0 ? fullCatalog : pool;
  const cfg = opts && typeof opts === "object" ? opts : {};
  const isOrdered = cfg.order === "ordered";
  const isPoolFirst = cfg.distractorMode === "pool_first";
  const practiceMode = cfg.practiceMode === "locked" ? "locked" : "hafalan";
  const answerFormat = ["mcq", "input", "mix"].includes(cfg.answerFormat) ? cfg.answerFormat : "mcq";

  const limit =
    String(count ?? "").trim().toLowerCase() === "all"
      ? pool.length
      : Math.min(pool.length, Math.max(1, Math.floor(Number(count) || 15)));
  const baseOrder = isOrdered
    ? [...pool].sort((a, b) => (Number(a.bab) || 99) - (Number(b.bab) || 99))
    : shuffleCopy(pool);
  const chosen = baseOrder.slice(0, limit);
  const modeCycle = ["meaning", "read", "jukugo"];

  const collectMeanings = (arr) => arr.map((it) => it.arti).filter(Boolean);
  const collectReadings = (arr) =>
    arr
      .map((it) => it.readingSummary || [it.on, it.kun].filter(Boolean).join(" · ") || it.primaryReading)
      .filter(Boolean);
  const collectWordReadings = (arr) =>
    arr
      .flatMap((it) => {
        const res = [];
        if (it.primaryReading) res.push(it.primaryReading);
        (it.examples || []).forEach((ex) => {
          const r = ex.kana || extractKanjiBracketReading(ex.jp);
          if (r) res.push(r);
        });
        return res;
      })
      .filter(Boolean);

  const poolMeanings = collectMeanings(pool);
  const allMeanings = collectMeanings(catalog);
  const poolReadings = collectReadings(pool);
  const allReadings = collectReadings(catalog);
  const poolWordReadings = collectWordReadings(pool);
  const allWordReadings = collectWordReadings(catalog);

  return chosen.map((item, idx) => {
    let qMode = ["mix", "read", "meaning", "jukugo"].includes(quizMode) ? quizMode : "mix";
    if (qMode === "mix") qMode = modeCycle[idx % modeCycle.length];
    const qFormat = answerFormat === "mix" ? (idx % 2 === 0 ? "mcq" : "input") : answerFormat;

    const exList = Array.isArray(item.examples) ? item.examples : [];
    const firstEx = exList.length > 0 ? exList[Math.floor(Math.random() * exList.length)] : null;
    const exRom = firstEx ? (firstEx.romaji || jpFuriganaToRomaji(firstEx.jp || "")) : "";
    const exSuffix = firstEx ? ` · Contoh: ${firstEx.jp}${exRom ? ` (${exRom})` : ""} = ${firstEx.arti}` : "";
    let prompt = item.kanji;
    let sub = "";
    let speakText = item.primaryReading || item.kanji;
    let correctText = "";
    let distPrimary = [];
    let distFallback = [];
    let explain = "";
    let acceptedReadings = [];

    if (qMode === "jukugo") {
      if (firstEx) {
        const bareWord = stripKanjiBracketMarkup(firstEx.jp) || item.primaryWord || item.kanji;
        const exRead = firstEx.kana || extractKanjiBracketReading(firstEx.jp) || item.primaryReading;
        if (bareWord && exRead) {
          const jRom = firstEx.romaji || jpFuriganaToRomaji(exRead);
          prompt = bareWord;
          sub = `Bab ${item.bab} · Apa cara baca kata/jukugo ini? (${firstEx.arti || item.arti})`;
          speakText = exRead;
          correctText = exRead;
          distPrimary = isPoolFirst ? poolWordReadings : allWordReadings;
          distFallback = allWordReadings;
          acceptedReadings = extractKanjiAcceptedReadings(null, exRead);
          explain = `${firstEx.jp} dibaca 「${exRead}」${jRom ? ` (${jRom})` : ""} = ${firstEx.arti || item.arti}.`;
        } else {
          qMode = "meaning";
        }
      } else {
        qMode = "meaning";
      }
    }

    if (qMode === "read") {
      const coreRead = item.readingSummary || [item.on, item.kun].filter(Boolean).join(" · ");
      if (item.isCore !== false && coreRead) {
        prompt = item.kanji;
        sub = `Inti N4 Bab ${item.bab} · ${qFormat === "input" ? "Ketik salah satu bacaan On / Kun kanji ini" : "Pilih bacaan On / Kun kanji ini"}`;
        speakText = item.primaryReading || item.kanji;
        correctText = coreRead;
        distPrimary = isPoolFirst ? poolReadings : allReadings;
        distFallback = allReadings;
        acceptedReadings = extractKanjiAcceptedReadings(item);
        explain = `Kanji ${item.kanji} (${item.arti}): On [${item.on || "—"}] · Kun [${item.kun || "—"}]${exSuffix}.`;
      } else if (item.primaryWord && item.primaryReading) {
        const pRom = jpFuriganaToRomaji(item.primaryReading);
        prompt = item.primaryWord;
        sub = `Kanji Kotoba Bab ${item.bab} (${item.kanji}) · ${qFormat === "input" ? "Ketik cara baca kata ini" : "Pilih cara baca kata ini"}`;
        speakText = item.primaryReading;
        correctText = item.primaryReading;
        distPrimary = isPoolFirst ? poolWordReadings : allWordReadings;
        distFallback = allWordReadings;
        acceptedReadings = extractKanjiAcceptedReadings(null, item.primaryReading);
        explain = `${firstEx?.jp || item.primaryWord} (kanji ${item.kanji}) dibaca 「${item.primaryReading}」${pRom ? ` (${pRom})` : ""} = ${item.arti}.`;
      } else {
        qMode = "meaning";
      }
    }

    if (qMode === "meaning") {
      prompt = item.isCore === false && item.primaryWord && item.primaryWord !== item.kanji
        ? `${item.kanji} (${item.primaryWord})`
        : item.kanji;
      sub = `Bab ${item.bab} · ${qFormat === "input" ? "Ketik arti Kanji" : "Pilih arti Kanji"}${item.isCore === false ? " (Kotoba N4)" : " (Inti N4)"}`;
      speakText = item.primaryReading || item.kanji;
      correctText = item.arti;
      distPrimary = isPoolFirst ? poolMeanings : allMeanings;
      distFallback = allMeanings;
      acceptedReadings = [];
      explain = `${item.kanji} = ${item.arti}${exSuffix}`;
    }

    const rawOpts = pickDistinctStrings(correctText, distPrimary, 4, distFallback);
    const mixedOpts = shuffleCopy(rawOpts);
    const answerIdx = mixedOpts.indexOf(correctText);

    return {
      id: `knq-${item.id}-${idx}`,
      itemKey: `${item.kanji}:${qMode}`,
      bab: item.bab,
      kanjiObj: item,
      kanji: item.kanji,
      isCore: item.isCore !== false,
      mode: qMode,
      qFormat,
      practiceMode,
      prompt,
      sub,
      speakText,
      displayAnswer: correctText,
      meaningRaw: item.arti,
      acceptedReadings,
      on: item.on || "",
      kun: item.kun || "",
      example: firstEx,
      options: mixedOpts.map((text, oi) => ({ id: `${item.id}_opt_${oi}`, text })),
      answer: Math.max(0, answerIdx),
      explain
    };
  });
}

export function buildKanjiQuizQuestions(kanjiItems, { count = 15, includeLegacyEdition = false, distractorPool = null } = {}) {
  const pool = filterTestablePool(kanjiItems, { includeLegacyEdition }).filter((k) => k && k.kanji && k.arti);
  if (pool.length === 0) return [];

  const targetCount = Math.min(pool.length, clampKotobaQuizCount(count));
  const distBase = Array.isArray(distractorPool) && distractorPool.length >= 4
    ? filterTestablePool(distractorPool, { includeLegacyEdition }).filter((k) => k && k.arti)
    : pool;

  const picked = shuffleCopy(pool).slice(0, targetCount);
  return picked.map((k) => {
    const ex = (k.examples || [])[0];
    const distractors = shuffleCopy(distBase.filter((x) => x.id !== k.id && norm(x.arti) !== norm(k.arti))).slice(0, 3);
    const opts = shuffleCopy([k, ...distractors]);
    return {
      id: `knq-${k.id}`,
      bab: k.bab,
      kanjiObj: k,
      kanji: k.kanji,
      mode: "meaning",
      prompt: k.kanji,
      sub: `Bab ${k.bab} · Arti & Bacaan`,
      on: k.on || "",
      kun: k.kun || "",
      example: ex || null,
    };
  });
}

export function defaultSkillSessionLabel(sessionNo) {
  if (sessionNo === 1) return "Dasar Buku";
  if (sessionNo === 2) return "Situasi Sehari-hari / Kerja";
  if (sessionNo === 3) return "Tantangan Gaya Ujian";
  return `Sesi ${sessionNo}`;
}

export function getSkillSessions(entry) {
  if (!entry || typeof entry !== "object") return [];
  const sessions = [];
  const hasTop = Array.isArray(entry.questions) || Boolean(entry.title) || Array.isArray(entry.passage);
  if (hasTop) {
    sessions.push({
      session: 1,
      label: entry.label || defaultSkillSessionLabel(1),
      title: entry.title || "",
      grammarFocus: entry.grammarFocus || "",
      passage: entry.passage,
      questions: Array.isArray(entry.questions) ? entry.questions : []
    });
  }
  const extra = Array.isArray(entry.extraSessions) ? entry.extraSessions : [];
  extra.forEach((s, idx) => {
    if (!s || typeof s !== "object") return;
    const sesNo = Number(s.session) || idx + 2;
    sessions.push({
      session: sesNo,
      label: s.label || defaultSkillSessionLabel(sesNo),
      title: s.title || entry.title || "",
      grammarFocus: s.grammarFocus || entry.grammarFocus || "",
      passage: s.passage,
      questions: Array.isArray(s.questions) ? s.questions : []
    });
  });
  return sessions.sort((a, b) => a.session - b.session);
}

export function extractNormalizedSkillSessionsMap(savedEntry) {
  const out = {};
  if (!savedEntry || typeof savedEntry !== "object") return out;
  if (savedEntry.sessions && typeof savedEntry.sessions === "object" && !Array.isArray(savedEntry.sessions)) {
    Object.keys(savedEntry.sessions).forEach((k) => {
      const s = savedEntry.sessions[k];
      if (!s || typeof s !== "object") return;
      const total = Math.max(0, Number(s.total) || 0);
      const bestPct = Math.max(0, Math.min(100, Number(s.bestPct) || 0));
      const bestCorrect = Number.isFinite(Number(s.bestCorrect))
        ? Math.max(0, Number(s.bestCorrect))
        : Number.isFinite(Number(s.correct))
        ? Math.max(0, Number(s.correct))
        : total > 0
        ? Math.round((bestPct / 100) * total)
        : 0;
      const attempts = Math.max(0, Number(s.attempts) || 0);
      out[String(k)] = { bestCorrect, total, bestPct, attempts };
    });
    return out;
  }
  if (
    Number.isFinite(Number(savedEntry.bestPct)) ||
    Number.isFinite(Number(savedEntry.correct)) ||
    Number.isFinite(Number(savedEntry.total))
  ) {
    const total = Math.max(0, Number(savedEntry.total) || 0);
    const bestPct = Math.max(0, Math.min(100, Number(savedEntry.bestPct) || 0));
    const rawCorrect = Number.isFinite(Number(savedEntry.correct))
      ? Math.max(0, Number(savedEntry.correct))
      : total > 0
      ? Math.round((bestPct / 100) * total)
      : 0;
    const fromPct = total > 0 ? Math.round((bestPct / 100) * total) : rawCorrect;
    const bestCorrect = total > 0 ? Math.min(total, Math.max(rawCorrect, fromPct)) : rawCorrect;
    const attempts = Math.max(1, Number(savedEntry.attempts) || 1);
    out["1"] = { bestCorrect, total, bestPct, attempts };
  }
  return out;
}

export function recordSkillSessionScore(prevEntry, sessionNo, right, total, allSessions) {
  const sessions = extractNormalizedSkillSessionsMap(prevEntry);
  const key = String(Number(sessionNo) || 1);
  const sesTotal = Math.max(0, Number(total) || 0);
  const sesRight = Math.max(0, sesTotal > 0 ? Math.min(sesTotal, Number(right) || 0) : Number(right) || 0);
  const sesPct = sesTotal > 0 ? Math.round((sesRight / sesTotal) * 100) : 0;

  const prevSes = sessions[key];
  const prevBestCorrect = prevSes
    ? Number.isFinite(Number(prevSes.bestCorrect))
      ? Number(prevSes.bestCorrect)
      : sesTotal > 0
      ? Math.round(((Number(prevSes.bestPct) || 0) / 100) * sesTotal)
      : 0
    : 0;
  const bestCorrect = Math.max(prevBestCorrect, sesRight);
  const bestPct = prevSes ? Math.max(Number(prevSes.bestPct) || 0, sesPct) : sesPct;
  const attempts = (prevSes && Number(prevSes.attempts) ? Number(prevSes.attempts) : 0) + 1;
  sessions[key] = { bestCorrect, total: sesTotal, bestPct, attempts };

  const sesList = Array.isArray(allSessions) && allSessions.length > 0 ? allSessions : null;
  let totalCorrect = 0;
  let totalQuestions = 0;
  let doneSessions = 0;

  if (sesList) {
    sesList.forEach((s) => {
      const sKey = String(Number(s.session) || 1);
      const sTotal = Array.isArray(s.questions) ? s.questions.length : Math.max(0, Number(s.total) || 0);
      totalQuestions += sTotal;
      const savedSes = sessions[sKey];
      if (savedSes) {
        const rawBest = Number.isFinite(Number(savedSes.bestCorrect))
          ? Number(savedSes.bestCorrect)
          : Math.round(((Number(savedSes.bestPct) || 0) / 100) * sTotal);
        totalCorrect += Math.max(0, Math.min(sTotal, rawBest));
        const hasAttempt = Number(savedSes.attempts) > 0 || (Number.isFinite(Number(savedSes.bestPct)) && Number(savedSes.bestPct) >= 0);
        if (hasAttempt) doneSessions += 1;
      }
    });
  } else {
    Object.values(sessions).forEach((savedSes) => {
      const sTotal = Math.max(0, Number(savedSes.total) || 0);
      totalQuestions += sTotal;
      totalCorrect += Math.max(0, Math.min(sTotal, Number(savedSes.bestCorrect) || 0));
      const hasAttempt = Number(savedSes.attempts) > 0 || (Number.isFinite(Number(savedSes.bestPct)) && Number(savedSes.bestPct) >= 0);
      if (hasAttempt) doneSessions += 1;
    });
  }

  const totalPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const totalAttempts = Object.values(sessions).reduce((sum, x) => sum + (Number(x && x.attempts) || 0), 0);

  return {
    correct: totalCorrect,
    total: totalQuestions,
    bestPct: totalPct,
    attempts: totalAttempts,
    doneSessions,
    sessionCount: sesList ? sesList.length : Object.keys(sessions).length,
    sessions
  };
}

export function summarizeSkillBabProgress(savedEntry, allSessions) {
  const sessionsMap = extractNormalizedSkillSessionsMap(savedEntry);
  const sesList = Array.isArray(allSessions) && allSessions.length > 0 ? allSessions : null;
  const bySession = {};
  let totalCorrect = 0;
  let totalQuestions = 0;
  let doneSessions = 0;

  if (sesList) {
    sesList.forEach((s) => {
      const key = String(Number(s.session) || 1);
      const sTotal = Array.isArray(s.questions) ? s.questions.length : Math.max(0, Number(s.total) || 0);
      totalQuestions += sTotal;
      const raw = sessionsMap[key];
      if (raw) {
        const bestCorrect = Math.max(0, Math.min(sTotal, Number(raw.bestCorrect) || 0));
        const bestPct = Number.isFinite(Number(raw.bestPct))
          ? Math.max(0, Math.min(100, Number(raw.bestPct)))
          : sTotal > 0
          ? Math.round((bestCorrect / sTotal) * 100)
          : 0;
        const attempts = Math.max(0, Number(raw.attempts) || 0);
        const done = attempts > 0 || Number.isFinite(Number(raw.bestPct));
        if (done) doneSessions += 1;
        totalCorrect += bestCorrect;
        bySession[key] = { bestCorrect, total: sTotal, bestPct, attempts, done };
      } else {
        bySession[key] = { bestCorrect: 0, total: sTotal, bestPct: 0, attempts: 0, done: false };
      }
    });
  } else {
    Object.keys(sessionsMap).forEach((key) => {
      const raw = sessionsMap[key];
      const sTotal = Math.max(0, Number(raw.total) || 0);
      const bestCorrect = Math.max(0, Math.min(sTotal, Number(raw.bestCorrect) || 0));
      const bestPct = Math.max(0, Math.min(100, Number(raw.bestPct) || 0));
      const attempts = Math.max(0, Number(raw.attempts) || 0);
      const done = attempts > 0 || Number.isFinite(Number(raw.bestPct));
      totalQuestions += sTotal;
      totalCorrect += bestCorrect;
      if (done) doneSessions += 1;
      bySession[key] = { bestCorrect, total: sTotal, bestPct, attempts, done };
    });
  }

  const totalPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const sessionCount = sesList ? sesList.length : Object.keys(sessionsMap).length;
  return {
    totalCorrect,
    totalQuestions,
    totalPct,
    doneSessions,
    sessionCount,
    isTuntas: totalPct >= 75,
    bySession
  };
}

/**
 * Bangun deck kuis interaktif pilihan ganda 4 opsi dari referensi N4.
 * @param {Array} refs - window.MNN_N4_REFERENCES
 * @param {{ scope?: string, count?: number, direction?: "mix"|"jp2id"|"id2jp", rng?: () => number }} opts
 */
export function buildN4RefQuizDeck(refs, { scope = "all", count = 10, direction = "mix", rng = Math.random } = {}) {
  const list = Array.isArray(refs) ? refs : [];
  const allItems = [];
  list.forEach((r) => {
    (r.items || []).forEach((it, itemIdx) => {
      if (!it || !it.jp || !it.id) return;
      allItems.push({
        refId: r.id,
        refCategory: r.category || "",
        refTitle: r.title || "",
        jp: String(it.jp),
        read: String(it.read || ""),
        id: String(it.id),
        note: String(it.note || ""),
        audio: String(it.audio || it.jp),
        itemKey: `${r.id}#${itemIdx}`
      });
    });
  });

  if (allItems.length === 0) return [];

  let scopedPool = allItems;
  if (scope === "buku") {
    scopedPool = allItems.filter((it) => it.refCategory === "buku_hidup" || it.refCategory === "buku_lampiran");
  } else if (scope === "survive") {
    scopedPool = allItems.filter((it) => !it.refCategory.startsWith("buku_"));
  } else if (scope && scope !== "all") {
    scopedPool = allItems.filter((it) => it.refId === scope);
  }
  if (scopedPool.length === 0) return [];

  const shuffleWithRng = (arr) => {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  };

  const targetCount = Math.max(1, Math.min(Number(count) || 10, scopedPool.length));
  const pickedTargets = shuffleWithRng(scopedPool).slice(0, targetCount);

  return pickedTargets.map((target, idx) => {
    const dir = direction === "mix" ? (idx % 2 === 0 ? "jp2id" : "id2jp") : direction;
    const seenJp = new Set([target.jp.trim().toLowerCase()]);
    const seenId = new Set([target.id.trim().toLowerCase()]);
    const distractors = [];

    const tiers = [
      allItems.filter((x) => x.refId === target.refId && x.itemKey !== target.itemKey),
      allItems.filter((x) => x.refId !== target.refId && x.refCategory === target.refCategory),
      allItems.filter((x) => x.refCategory !== target.refCategory)
    ];

    for (const tier of tiers) {
      if (distractors.length >= 3) break;
      for (const cand of shuffleWithRng(tier)) {
        if (distractors.length >= 3) break;
        const cJp = cand.jp.trim().toLowerCase();
        const cId = cand.id.trim().toLowerCase();
        if (seenJp.has(cJp) || seenId.has(cId)) continue;
        seenJp.add(cJp);
        seenId.add(cId);
        distractors.push(cand);
      }
    }

    const rawOpts = shuffleWithRng([
      { ...target, isCorrect: true },
      ...distractors.map((d) => ({ ...d, isCorrect: false }))
    ]);

    const options = rawOpts.map((opt) =>
      dir === "jp2id"
        ? { label: opt.id, subLabel: "", isJp: false, isCorrect: opt.isCorrect }
        : { label: opt.jp, subLabel: opt.read, isJp: true, isCorrect: opt.isCorrect }
    );
    const correctIdx = options.findIndex((o) => o.isCorrect);

    return {
      id: `refq_${idx}_${target.refId}`,
      dir,
      refId: target.refId,
      refTitle: target.refTitle,
      promptLabel: dir === "jp2id"
        ? "Pilih arti Indonesia yang paling tepat:"
        : "Pilih ungkapan / istilah Jepang yang paling tepat:",
      promptJp: dir === "jp2id" ? target.jp : "",
      promptRomaji: dir === "jp2id" ? target.read : "",
      promptId: dir === "id2jp" ? target.id : "",
      audio: target.audio,
      explain: target.note || `${target.jp} (${target.read}) = ${target.id}`,
      answerJp: target.jp,
      answerRomaji: target.read,
      answerId: target.id,
      options,
      correctIdx
    };
  });
}

export function sanitizeKotobaSearchDir(dir) {
  return dir === "jp-id" || dir === "id-jp" ? dir : "all";
}

function scoreSearchMatchN4(target, q, isCompact) {
  if (!target || !q) return 0;
  if (target === q) return 1;
  if (target.startsWith(q)) return 2;
  if (!isCompact) {
    const words = target.split(/[\s,;/()（）・「」『』、。.!！?？\-]+/);
    for (let i = 0; i < words.length; i++) {
      if (words[i] && words[i].startsWith(q)) return 2;
    }
  }
  if (target.includes(q)) return 3;
  return 0;
}

export function searchGlobalKotobaN4(items, query, opts = {}) {
  const dir = sanitizeKotobaSearchDir(opts && opts.dir);
  const rawQ = String(query || "").trim();
  if (!rawQ) {
    return { query: "", dir, total: 0, results: [], hasMore: false };
  }
  const list = Array.isArray(items) ? items : [];
  const qLow = rawQ.toLowerCase();
  const qCompact = qLow.replace(/[\s'-]+/g, "");
  const qHira = katakanaToHiragana(rawQ).toLowerCase().replace(/\s+/g, "");

  const matched = [];
  for (let idx = 0; idx < list.length; idx++) {
    const item = list[idx];
    if (!item || typeof item !== "object") continue;

    const jpSource = String(item.kanji || item.jp || "");
    const jpPlain = stripKanjiBracketMarkup(jpSource).toLowerCase();
    const jpPlainAlt = item.jp ? stripKanjiBracketMarkup(String(item.jp)).toLowerCase() : "";
    const kanaRaw = String(
      item.kana
      || (jpSource ? extractKanjiBracketReading(jpSource) : "")
      || stripKanjiBracketMarkup(String(item.jp || ""))
      || ""
    );
    const kanaLow = kanaRaw.toLowerCase();
    const kanaHira = katakanaToHiragana(kanaRaw).toLowerCase().replace(/\s+/g, "");
    const jpHira = jpSource ? katakanaToHiragana(stripKanjiBracketMarkup(jpSource)).toLowerCase().replace(/\s+/g, "") : "";
    const furiganaReadHira = jpSource ? katakanaToHiragana(extractKanjiBracketReading(jpSource)).toLowerCase().replace(/\s+/g, "") : "";
    const romajiRaw = item.romaji != null ? String(item.romaji) : (jpSource ? jpFuriganaToRomaji(jpSource) : "");
    const romajiLow = romajiRaw.toLowerCase().trim();
    const romajiCompact = romajiLow.replace(/[\s'-]+/g, "");

    const artiRaw = item.arti != null
      ? String(item.arti)
      : (item.meaning != null
        ? String(item.meaning)
        : (item.jp != null ? String(item.id || "") : ""));
    const artiLow = artiRaw.toLowerCase();

    let jpScore = 0;
    if (dir === "all" || dir === "jp-id") {
      const scores = [
        scoreSearchMatchN4(jpPlain, qLow, false),
        jpPlainAlt ? scoreSearchMatchN4(jpPlainAlt, qLow, false) : 0,
        scoreSearchMatchN4(kanaLow, qLow, false),
        scoreSearchMatchN4(kanaHira, qHira, true),
        jpHira ? scoreSearchMatchN4(jpHira, qHira, true) : 0,
        furiganaReadHira ? scoreSearchMatchN4(furiganaReadHira, qHira, true) : 0,
        scoreSearchMatchN4(romajiLow, qLow, false),
        qCompact ? scoreSearchMatchN4(romajiCompact, qCompact, true) : 0
      ];
      for (let s = 0; s < scores.length; s++) {
        if (scores[s] > 0 && (jpScore === 0 || scores[s] < jpScore)) jpScore = scores[s];
      }
    }

    let idScore = 0;
    if (dir === "all" || dir === "id-jp") {
      idScore = scoreSearchMatchN4(artiLow, qLow, false);
    }

    let best = 0;
    if (dir === "jp-id") best = jpScore;
    else if (dir === "id-jp") best = idScore;
    else best = jpScore && idScore ? Math.min(jpScore, idScore) : (jpScore || idScore);

    if (best > 0) {
      matched.push({
        item,
        rank: best,
        bab: Number(item.bab || item.babNum) || 0,
        idx
      });
    }
  }

  matched.sort((a, b) => (a.rank - b.rank) || (a.bab - b.bab) || (a.idx - b.idx));
  const total = matched.length;
  const rawLimit = opts ? opts.limit : undefined;
  const limit = rawLimit === 0 || rawLimit === "all"
    ? total
    : (Number.isFinite(Number(rawLimit)) && Number(rawLimit) > 0 ? Math.floor(Number(rawLimit)) : 20);
  const sliced = matched.slice(0, limit).map((m) => m.item);
  return {
    query: rawQ,
    dir,
    total,
    results: sliced,
    hasMore: total > sliced.length
  };
}
