/**
 * Mesin Drill Fleksibel N4 (Multi-Pilih, Custom Loop 1x..Nx / Infinite, Mode Hafalan vs Testing,
 * Filter Kotoba Belum Hafal / Ditandai Ulang, Drill Kanji N4, & Drill Konjugasi/Partikel N4).
 */

import { N4_CONJUGATION_LABS } from "./navigation-lab.js";

function shuffleCopy(list) {
  const arr = [...(Array.isArray(list) ? list : [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Sanitasi target loop: `0` berarti Infinite (♾️), selain itu 1..20.
 * @param {unknown} val
 */
export function sanitizeLoopTarget(val) {
  if (val === 0 || val === "0" || val === Infinity) return 0;
  const raw = String(val == null ? "" : val).trim().toLowerCase();
  if (raw === "inf" || raw === "infinite") return 0;
  const n = parseInt(raw, 10);
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(20, n);
}

/**
 * Membangun deck berulang sesuai target loop (0 = 1 putaran yang di-recycle saat habis).
 * `opts.order`: `"ordered"` (tetap berurutan) | `"shuffle"` (acak, default).
 * @template T
 * @param {T[]} items
 * @param {number|string} loopTarget
 * @param {{ order?: "ordered" | "shuffle" }} [opts]
 */
export function buildLoopedDeck(items, loopTarget, opts = {}) {
  const base = Array.isArray(items) ? items.filter(Boolean) : [];
  if (!base.length) return [];
  const isOrdered = opts?.order === "ordered";
  const makeRound = () => (isOrdered ? [...base] : shuffleCopy(base));
  const loops = sanitizeLoopTarget(loopTarget);
  if (loops === 0) {
    return makeRound().map((it) => ({ ...it, _loopRound: 1 }));
  }
  const out = [];
  for (let r = 0; r < loops; r++) {
    makeRound().forEach((it) => {
      out.push({ ...it, _loopRound: r + 1 });
    });
  }
  return out;
}

/**
 * Menyisipkan ulang item yang salah beberapa langkah ke depan pada mode Hafalan (Loop).
 * Anti-duplikat: jika item dengan kunci sama sudah antre sebagai `_requeued`, tidak ditambah dua kali.
 */
export function queueRequeueItem(deck, curIdx, item, gap = 2) {
  if (!Array.isArray(deck) || !item) return deck;
  const start = Math.max(0, Number(curIdx) || 0) + 1;
  const key = String(item.itemKey || item.kanji || item.id || "").trim();
  if (key) {
    const alreadyQueued = deck.slice(start).some((x) => {
      if (!x || !x._requeued) return false;
      const xKey = String(x.itemKey || x.kanji || x.id || "").trim();
      return xKey === key;
    });
    if (alreadyQueued) return deck;
  }
  const insertAt = Math.min(deck.length, start + Math.max(1, Number(gap) || 2));
  deck.splice(insertAt, 0, { ...item, _requeued: true });
  return deck;
}

/**
 * Evaluasi antrean ulang penguasaan 2× benar beruntun (setara N5 `evaluateMasteryRetry`).
 * @param {Record<string, { wrongs: number, cleanAfterWrong: number, requeues: number, masteredAfterWrong: boolean }>} retryMap
 * @param {string} itemKey
 * @param {boolean} isCorrect
 * @param {{ needClean?: number, maxRequeues?: number }} [opts]
 */
export function evaluateMasteryRetry(retryMap, itemKey, isCorrect, opts = {}) {
  const map = retryMap && typeof retryMap === "object" ? retryMap : {};
  const key = String(itemKey || "").trim();
  const needClean = Math.max(1, Number(opts.needClean) || 2);
  const maxRequeues = Math.max(1, Number(opts.maxRequeues) || 5);
  if (!key) {
    return { shouldRequeue: false, gap: 2, stage: isCorrect ? "first_try_ok" : "capped", cleanCount: 0, needClean, requeues: 0 };
  }
  const prev =
    map[key] && typeof map[key] === "object"
      ? map[key]
      : { wrongs: 0, cleanAfterWrong: 0, requeues: 0, masteredAfterWrong: false };
  const rec = {
    wrongs: Number(prev.wrongs) || 0,
    cleanAfterWrong: Number(prev.cleanAfterWrong) || 0,
    requeues: Number(prev.requeues) || 0,
    masteredAfterWrong: Boolean(prev.masteredAfterWrong)
  };
  if (!isCorrect) {
    rec.wrongs += 1;
    rec.cleanAfterWrong = 0;
    rec.masteredAfterWrong = false;
    if (rec.requeues < maxRequeues) {
      rec.requeues += 1;
      map[key] = rec;
      return { shouldRequeue: true, gap: 2, stage: "wrong_retry", cleanCount: 0, needClean, requeues: rec.requeues };
    }
    map[key] = rec;
    return { shouldRequeue: false, gap: 2, stage: "capped", cleanCount: 0, needClean, requeues: rec.requeues };
  }
  if (rec.wrongs === 0) {
    map[key] = rec;
    return { shouldRequeue: false, gap: 2, stage: "first_try_ok", cleanCount: 0, needClean, requeues: 0 };
  }
  rec.cleanAfterWrong += 1;
  if (rec.cleanAfterWrong < needClean && rec.requeues < maxRequeues) {
    rec.requeues += 1;
    map[key] = rec;
    return { shouldRequeue: true, gap: 3, stage: "confirm_retry", cleanCount: rec.cleanAfterWrong, needClean, requeues: rec.requeues };
  }
  rec.masteredAfterWrong = true;
  map[key] = rec;
  return { shouldRequeue: false, gap: 3, stage: "graduated", cleanCount: rec.cleanAfterWrong, needClean, requeues: rec.requeues };
}

/**
 * Sanitasi filter Kotoba per bab: `"all" | "unmastered" | "review"`.
 * @param {unknown} val
 */
export function sanitizeKotobaPoolFilter(val) {
  const s = String(val || "all");
  return s === "unmastered" || s === "review" || s === "mastered" ? s : "all";
}

/**
 * Memfilter daftar Kotoba berdasarkan status Hafal (`masteredIds`) dan Ditandai Ulang (`reviewIds`).
 * @param {Array<{ id: string }>} words
 * @param {string} poolFilter
 * @param {Set<string> | string[]} masteredIds
 * @param {Set<string> | string[]} reviewIds
 */
export function filterKotobaPool(words, poolFilter, masteredIds, reviewIds) {
  const list = Array.isArray(words) ? words : [];
  const mSet = masteredIds instanceof Set ? masteredIds : new Set(Array.isArray(masteredIds) ? masteredIds : []);
  const rSet = reviewIds instanceof Set ? reviewIds : new Set(Array.isArray(reviewIds) ? reviewIds : []);
  const masteredList = list.filter((w) => w && mSet.has(w.id));
  const unmasteredList = list.filter((w) => w && !mSet.has(w.id));
  const reviewList = list.filter((w) => w && rSet.has(w.id));
  const mode = sanitizeKotobaPoolFilter(poolFilter);
  const filtered =
    mode === "unmastered"
      ? unmasteredList
      : mode === "review"
      ? reviewList
      : mode === "mastered"
      ? masteredList
      : list;

  return {
    mode,
    filtered,
    counts: {
      all: list.length,
      mastered: masteredList.length,
      unmastered: unmasteredList.length,
      review: reviewList.length
    }
  };
}

/**
 * Membangun 1 soal Drill Kanji N4 untuk mode:
 * - `"kanji2arti"`: lihat Kanji -> pilih arti Indonesia
 * - `"kanji2read"`: lihat Kanji -> pilih bacaan On/Kun
 * - `"arti2kanji"`: lihat arti + bacaan (disembunyikan jika testing) -> pilih Kanji
 */
export function buildKanjiDrillQuestion(item, allKanji, { mode = "kanji2arti", hideClue = false } = {}) {
  const pool = Array.isArray(allKanji) && allKanji.length ? allKanji : [item];
  const readingText = (k) => [k.kun ? `Kun: ${k.kun}` : "", k.on ? `On: ${k.on}` : ""].filter(Boolean).join(" · ") || k.kanji;

  const getValue = (k) => {
    if (mode === "kanji2read") return readingText(k);
    if (mode === "arti2kanji") return k.kanji;
    return k.arti || k.kanji;
  };

  const correctVal = getValue(item);
  const seen = new Set([correctVal]);
  const distractors = [];
  for (const cand of shuffleCopy(pool)) {
    if (distractors.length >= 3) break;
    if (!cand || cand.id === item.id) continue;
    const v = getValue(cand);
    if (!v || seen.has(v)) continue;
    seen.add(v);
    distractors.push({ jp: v, romaji: "" });
  }

  const options = shuffleCopy([{ jp: correctVal, romaji: "" }, ...distractors]);
  const answer = options.findIndex((o) => o.jp === correctVal);

  let prompt = item.kanji;
  let sub = "";
  if (mode === "kanji2read") {
    prompt = `Pilih bacaan On/Kun untuk Kanji 「${item.kanji}」`;
    sub = hideClue ? "" : `Arti: ${item.arti}`;
  } else if (mode === "arti2kanji") {
    prompt = `Pilih Kanji untuk arti 「${item.arti}」`;
    sub = hideClue ? "" : readingText(item);
  } else {
    prompt = `Pilih arti Kanji 「${item.kanji}」`;
    sub = hideClue ? "" : readingText(item);
  }

  const explain = `Kanji ${item.kanji} (${readingText(item)}) bermakna "${item.arti}" (Bab ${item.bab}).`;
  const optionExplains = options.map((o, idx) => {
    if (idx === answer) return explain;
    const match = pool.find((k) => getValue(k) === o.jp);
    if (match) return `Bukan ini — 「${o.jp}」 milik Kanji ${match.kanji} (${match.arti}, Bab ${match.bab}).`;
    return `Tidak cocok — jawaban tepat untuk ${item.kanji} adalah 「${correctVal}」.`;
  });

  return {
    id: `kd_${item.id}_${mode}`,
    item,
    mode,
    prompt,
    sub,
    options,
    answer,
    quickAnswer: `${item.kanji} = ${item.arti} (${readingText(item)}).`,
    explain,
    optionExplains
  };
}

/**
 * Mengumpulkan pool item Drill Konjugasi N4 berdasarkan daftar ID lab yang dipilih.
 * @param {string[]} selectedLabIds
 */
export function buildConjugationDrillPool(selectedLabIds) {
  const wanted = new Set(Array.isArray(selectedLabIds) && selectedLabIds.length ? selectedLabIds : N4_CONJUGATION_LABS.map((l) => l.id));
  const items = [];
  for (const lab of N4_CONJUGATION_LABS) {
    if (!wanted.has(lab.id)) continue;
    (lab.items || []).forEach((it, idx) => {
      items.push({
        ...it,
        id: `${lab.id}_${it.id || idx}`,
        labId: lab.id,
        labTitle: lab.title,
        bab: Array.isArray(lab.babs) && lab.babs.length ? lab.babs[0] : (lab.bab || 27),
        babsLabel: Array.isArray(lab.babs) && lab.babs.length ? lab.babs.join("–") : String(lab.bab || 27)
      });
    });
  }
  return items;
}

/**
 * Membangun 1 soal Drill Konjugasi N4 lengkap dengan `quickAnswer` & `optionExplains` 4 opsi.
 */
export function buildConjugationDrillQuestion(entry, allPool, { hideClue = false } = {}) {
  const pool = Array.isArray(allPool) && allPool.length ? allPool : [entry];
  const sameLab = pool.filter((x) => x.labId === entry.labId && x.id !== entry.id);
  const others = pool.filter((x) => x.labId !== entry.labId);
  const candidates = [...shuffleCopy(sameLab), ...shuffleCopy(others)];

  const correctJp = entry.targetForm;
  const seen = new Set([correctJp]);
  const distractors = [];
  for (const cand of candidates) {
    if (distractors.length >= 3) break;
    if (!cand?.targetForm || seen.has(cand.targetForm)) continue;
    seen.add(cand.targetForm);
    distractors.push({ jp: cand.targetForm, romaji: cand.targetRomaji || "", _src: cand });
  }

  const options = shuffleCopy([{ jp: correctJp, romaji: entry.targetRomaji || "", _src: entry }, ...distractors]);
  const answer = options.findIndex((o) => o.jp === correctJp);

  const isKeigo = entry.labId === "keigo";
  const ruleText = isKeigo
    ? `${entry.changeRule?.from || ""} ｜ ${entry.changeRule?.to || ""}`
    : entry.changeRule?.step || `${entry.changeRule?.from || ""} → ${entry.changeRule?.to || ""}`;
  const prompt = `Ubah ${entry.masu} (${entry.arti}) ke bentuk ${entry.labTitle.split("—")[0].trim()}!`;
  const sub = hideClue ? `Bab ${entry.babsLabel || entry.bab}` : `${entry.group} · ${ruleText}`;
  const explain = `${entry.masu} (${entry.group}) → ${entry.targetForm}: ${entry.ruleNote || ""}`;

  const optionExplains = options.map((o, idx) => {
    if (idx === answer) return `Benar: ${entry.masu} → ${entry.targetForm}. ${entry.ruleNote || ""}`;
    const src = o._src;
    if (src) return `Salah — ${o.jp} adalah bentuk target dari ${src.masu} (${src.arti}).`;
    return `Salah — bentuk yang tepat untuk ${entry.masu} adalah ${entry.targetForm}.`;
  });

  return {
    id: `cd_${entry.id}`,
    entry,
    prompt,
    sub,
    options: options.map(({ jp, romaji }) => ({ jp, romaji })),
    answer,
    quickAnswer: isKeigo
      ? `${entry.masu} → ${entry.targetForm} (${ruleText}).`
      : `${entry.masu} → ${entry.targetForm} (${entry.changeRule?.from || ""}→${entry.changeRule?.to || ""}).`,
    explain,
    optionExplains
  };
}
