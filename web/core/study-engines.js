/**
 * Mesin belajar bersama (Desktop & Mobile) untuk:
 * - Kotoba Flashcard Flip bergelombang (auto-requeue maksimal 2 kali)
 * - Normalisasi & evaluasi Recall ketik kana/kanji/romaji
 * - Kuis Kotoba (MCQ / Recall / Campuran, batas 1..50)
 * - Kuis Kanji N4 Deck
 * Menggunakan policy Edisi 2 dari ./edition.js secara ketat.
 */

import { filterTestablePool, isLegacyOnlyItem } from "./edition.js";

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

export function buildKotobaQuizQuestions(items, { count = 20, mode = "mcq", dir = null, includeLegacyEdition = false, distractorPool = null } = {}) {
  const pool = filterTestablePool(items, { includeLegacyEdition }).filter((w) => w && w.arti && (w.kanji || w.kana));
  if (pool.length === 0) return [];

  const targetCount = Math.min(pool.length, clampKotobaQuizCount(count));
  const distBase = Array.isArray(distractorPool) && distractorPool.length >= 4
    ? filterTestablePool(distractorPool, { includeLegacyEdition }).filter((w) => w && w.arti && (w.kanji || w.kana))
    : pool;

  const picked = shuffleCopy(pool).slice(0, targetCount);
  return picked.map((card, idx) => {
    const qType = mode === "mixed" ? (idx % 2 === 0 ? "mcq" : "recall") : mode === "recall" ? "recall" : "mcq";
    const resolvedDir = dir === "mix"
      ? (idx % 2 === 0 ? "jp2id" : "id2jp")
      : (dir === "jp2id" || dir === "id2jp" ? dir : (qType === "recall" ? "id2jp" : "jp2id"));

    if (qType === "recall") {
      if (resolvedDir === "jp2id") {
        const promptWord = card.kanji || card.kana;
        const kanaSub = card.kanji && card.kana && card.kanji !== card.kana ? card.kana : "";
        return {
          id: `kq-${card.id}`,
          kind: "recall",
          dir: "jp2id",
          bab: card.bab,
          card,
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
        prompt: card.arti,
        kanaSub: "",
        hint: `Bab ${card.bab} · Ketik Kana / Kanji / Romaji`,
        placeholder: "Ketik Kana / Kanji / Romaji...",
        answerText: card.kanji || card.kana,
        romaji: card.romaji || ""
      };
    }

    const distractors = shuffleCopy(
      distBase.filter((x) => x.id !== card.id && norm(x.arti) !== norm(card.arti))
    ).slice(0, 3);
    const opts = shuffleCopy([card, ...distractors]);

    if (resolvedDir === "id2jp") {
      return {
        id: `kq-${card.id}`,
        kind: "mcq",
        dir: "id2jp",
        bab: card.bab,
        card,
        prompt: card.arti,
        romaji: "",
        options: opts.map((o) => ({
          id: o.id,
          text: o.kanji || o.kana,
          sub: o.kanji && o.kana && o.kanji !== o.kana ? o.kana : ""
        })),
        answer: opts.findIndex((o) => o.id === card.id)
      };
    }

    return {
      id: `kq-${card.id}`,
      kind: "mcq",
      dir: "jp2id",
      bab: card.bab,
      card,
      prompt: card.kanji || card.kana,
      romaji: card.romaji || "",
      options: opts.map((o) => ({ id: o.id, text: o.arti })),
      answer: opts.findIndex((o) => o.id === card.id)
    };
  });
}

export function shouldShowKotobaPromptEmoji({
  scope = "bab",
  mode = "mcq",
  dir = "jp2id",
  emojiSize = "large",
  quizEmojiOnId2Jp = false
} = {}) {
  if (!emojiSize || emojiSize === "off") return false;
  if (scope === "all") return false;
  if (dir !== "id2jp") return false;
  if (mode === "mcq" || mode === "recall") return Boolean(quizEmojiOnId2Jp);
  return false;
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

const FALLBACK_KANA_DISTRACTORS = ["あ", "い", "う", "え", "お", "か", "き", "く", "け", "こ", "さ", "し", "す", "た", "て", "と", "な", "に", "の", "は", "ま", "み", "ら", "り", "る", "ん", "ー"];

export function buildKotobaKanaBlocks(card, extraPool = []) {
  const sourceKana = (card && (card.kana || card.kanji)) || "";
  const units = splitKotobaKanaUnits(sourceKana);
  if (units.length === 0) return { units: [], blocks: [] };

  const targetSet = new Set(units);
  const extraUnits = [];
  for (const item of Array.isArray(extraPool) ? extraPool : []) {
    if (!item || (card && item.id === card.id)) continue;
    for (const u of splitKotobaKanaUnits(item.kana || item.kanji || "")) {
      if (!targetSet.has(u) && !extraUnits.includes(u)) {
        extraUnits.push(u);
      }
    }
    if (extraUnits.length >= 12) break;
  }

  for (const fb of FALLBACK_KANA_DISTRACTORS) {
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
      on: k.on || "",
      kun: k.kun || "",
      example: ex || null,
      options: opts.map((o) => ({ id: o.id, text: `${o.arti}${o.kun || o.on ? ` (${[o.on, o.kun].filter(Boolean).join(" / ")})` : ""}` })),
      answer: opts.findIndex((o) => o.id === k.id),
      explain: `${k.kanji} = ${k.arti}${ex ? ` · Contoh: ${ex.jp} (${ex.arti})` : ""}`
    };
  });
}
