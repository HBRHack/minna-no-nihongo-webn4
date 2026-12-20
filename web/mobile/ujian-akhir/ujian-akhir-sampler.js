/**
 * Ujian Akhir N4 Mobile — Setup, Validator, Preset Komplit 4 Skill,
 * & Sampler 4 Kategori (Bank Ed.2, Kaiwa, Dokkai 3 Sesi Utuh, Choukai 3 Sesi)
 * dengan prioritas rotasi 0/N (finalSeenCounts).
 */

import { BAB_RANGE, FINAL_HARD_CAP, FINAL_MAX_PER_BAB } from "../../core/config.js";
import { filterTestablePool } from "../../core/edition.js";
import { jpFuriganaToRomaji } from "../../core/furigana.js";
import { getSkillSessions, orderSeenLeastFirst } from "../../core/study-engines.js";

function shuffleArr(arr, rng) {
  const out = Array.isArray(arr) ? arr.slice() : [];
  const rand = typeof rng === "function" ? rng : Math.random;
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function orderLeastSeen(items, seenMap, rng) {
  if (typeof rng !== "function") {
    return orderSeenLeastFirst(items, seenMap, (it) => it && (it.seenKey || it.id));
  }
  const arr = Array.isArray(items) ? items : [];
  const map = seenMap && typeof seenMap === "object" ? seenMap : {};
  const buckets = new Map();
  arr.forEach((it) => {
    const key = it && (it.seenKey || it.id);
    const c = Math.max(0, Math.floor(Number(key && map[key]) || 0));
    if (!buckets.has(c)) buckets.set(c, []);
    buckets.get(c).push(it);
  });
  const out = [];
  [...buckets.keys()]
    .sort((a, b) => a - b)
    .forEach((c) => {
      shuffleArr(buckets.get(c), rng).forEach((it) => out.push(it));
    });
  return out;
}

function shuffleMcqOptions(question, rng) {
  if (!question || question.type !== "mcq" || !Array.isArray(question.options) || question.options.length !== 4) {
    return question;
  }
  const explains =
    Array.isArray(question.optionExplains) && question.optionExplains.length === 4
      ? question.optionExplains
      : ["", "", "", ""];
  const tagged = question.options.map((opt, idx) => ({
    opt,
    exp: explains[idx],
    isCorrect: idx === question.answer
  }));
  const mixed = shuffleArr(tagged, rng);
  return {
    ...question,
    options: mixed.map((x) => x.opt),
    optionExplains: mixed.map((x) => x.exp),
    answer: Math.max(0, mixed.findIndex((x) => x.isCorrect))
  };
}

function sanitizeCountChoice(val, allowed, fallback) {
  const n = Math.floor(Number(val));
  return allowed.includes(n) ? n : fallback;
}

export function defaultMobileFinalSetup() {
  return {
    selectedBabs: Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i),
    includeBank: true,
    quotaPerBab: 2,
    totalDesired: 50,
    quotaInput: "2",
    totalInput: "50",
    syncMode: "quota",
    bankTypeFilter: "all", // "all" | "mcq_only"
    includeKaiwa: false,
    kaiwaCount: 4, // 4 | 8 | 12
    includeDokkai: false,
    dokkaiPassages: 1, // 1 | 2 | 3 (each = 4 sequential questions)
    includeChoukai: false,
    choukaiCount: 4, // 4 | 8 | 12
    timerMode: "none", // "none" | "per_q" | "total_min"
    perQSeconds: 30,
    perQSecondsInput: "30",
    totalMinutes: 60,
    totalMinutesInput: "60",
    correctionMode: "drill" // "drill" | "end"
  };
}

export function sanitizeMobileFinalSetup(raw) {
  const def = defaultMobileFinalSetup();
  if (!raw || typeof raw !== "object") return def;

  const rawBabs = Array.isArray(raw.selectedBabs) ? raw.selectedBabs : def.selectedBabs;
  const seen = new Set();
  const selectedBabs = [];
  rawBabs.forEach((b) => {
    const n = Math.floor(Number(b));
    if (n >= BAB_RANGE.MIN && n <= BAB_RANGE.MAX && !seen.has(n)) {
      seen.add(n);
      selectedBabs.push(n);
    }
  });
  selectedBabs.sort((a, b) => a - b);

  const includeBank = raw.includeBank !== false;
  const quotaNum = Math.floor(Number(raw.quotaPerBab));
  const quotaPerBab = Number.isFinite(quotaNum)
    ? Math.max(1, Math.min(FINAL_MAX_PER_BAB, quotaNum))
    : def.quotaPerBab;
  const syncMode = raw.syncMode === "custom_total" ? "custom_total" : "quota";

  const maxAllowed = Math.min(FINAL_HARD_CAP, Math.max(1, selectedBabs.length * FINAL_MAX_PER_BAB));
  const rawTotal = Math.floor(Number(raw.totalDesired));
  let totalDesired =
    Number.isFinite(rawTotal) && rawTotal >= 1
      ? Math.min(maxAllowed, rawTotal)
      : Math.min(FINAL_HARD_CAP, selectedBabs.length * quotaPerBab);
  if (selectedBabs.length === 0) totalDesired = 0;

  const bankTypeFilter = raw.bankTypeFilter === "mcq_only" ? "mcq_only" : "all";
  const includeKaiwa = Boolean(raw.includeKaiwa);
  const kaiwaCount = sanitizeCountChoice(raw.kaiwaCount, [4, 8, 12], 4);
  const includeDokkai = Boolean(raw.includeDokkai);
  const dokkaiPassages = sanitizeCountChoice(raw.dokkaiPassages, [1, 2, 3], 1);
  const includeChoukai = Boolean(raw.includeChoukai);
  const choukaiCount = sanitizeCountChoice(raw.choukaiCount, [4, 8, 12], 4);

  const rawTimerMode = raw.timerMode === "total_60" ? "total_min" : raw.timerMode;
  const timerMode = ["none", "per_q", "total_min"].includes(rawTimerMode) ? rawTimerMode : "none";
  const secNum = Math.floor(Number(raw.perQSeconds));
  const perQSeconds = Number.isFinite(secNum) ? Math.max(5, Math.min(300, secNum)) : 30;
  const minNum = Math.floor(Number(raw.totalMinutes));
  const totalMinutes = Number.isFinite(minNum) ? Math.max(1, Math.min(180, minNum)) : 60;
  const correctionMode = raw.correctionMode === "end" ? "end" : "drill";

  return {
    selectedBabs,
    includeBank,
    quotaPerBab,
    totalDesired,
    quotaInput: raw.quotaInput !== undefined ? String(raw.quotaInput) : String(quotaPerBab),
    totalInput: raw.totalInput !== undefined ? String(raw.totalInput) : String(totalDesired),
    syncMode,
    bankTypeFilter,
    includeKaiwa,
    kaiwaCount,
    includeDokkai,
    dokkaiPassages,
    includeChoukai,
    choukaiCount,
    timerMode,
    perQSeconds,
    perQSecondsInput: raw.perQSecondsInput !== undefined ? String(raw.perQSecondsInput) : String(perQSeconds),
    totalMinutes,
    totalMinutesInput: raw.totalMinutesInput !== undefined ? String(raw.totalMinutesInput) : String(totalMinutes),
    correctionMode
  };
}

export function applyKomplit4SkillPreset(rawSetup) {
  const base = sanitizeMobileFinalSetup(rawSetup);
  const selectedBabs =
    base.selectedBabs.length > 0
      ? base.selectedBabs
      : Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
  const quotaPerBab = 1;
  const totalDesired = Math.min(FINAL_HARD_CAP, selectedBabs.length * quotaPerBab);
  return sanitizeMobileFinalSetup({
    ...base,
    selectedBabs,
    includeBank: true,
    syncMode: "quota",
    quotaPerBab,
    quotaInput: String(quotaPerBab),
    totalDesired,
    totalInput: String(totalDesired),
    includeKaiwa: true,
    kaiwaCount: 8,
    includeDokkai: true,
    dokkaiPassages: 2,
    includeChoukai: true,
    choukaiCount: 8
  });
}

export function validateMobileFinalSetup(setup) {
  const errors = [];
  const s = setup || defaultMobileFinalSetup();
  const selectedBabs = Array.isArray(s.selectedBabs) ? s.selectedBabs : [];
  const k = selectedBabs.length;
  const maxForSelected = Math.min(FINAL_HARD_CAP, k * FINAL_MAX_PER_BAB);

  if (k === 0) {
    errors.push(`Pilih minimal 1 bab dari Bab ${BAB_RANGE.MIN}–${BAB_RANGE.MAX}.`);
  }

  const anyCategory = Boolean(s.includeBank || s.includeKaiwa || s.includeDokkai || s.includeChoukai);
  if (!anyCategory) {
    errors.push("Centang minimal 1 kategori soal (Bank Bab, Kaiwa, Dokkai, atau Choukai).");
  }

  let quota = 0;
  let total = 0;
  if (s.includeBank) {
    const quotaStr = String(s.quotaInput !== undefined ? s.quotaInput : s.quotaPerBab).trim();
    const totalStr = String(s.totalInput !== undefined ? s.totalInput : s.totalDesired).trim();
    quota = quotaStr === "" ? NaN : Number(quotaStr);
    total = totalStr === "" ? NaN : Number(totalStr);

    if (s.syncMode === "quota") {
      if (!Number.isInteger(quota) || quota < 1) {
        errors.push("Kuota Soal per Bab harus bilangan bulat minimal 1.");
      } else if (quota > FINAL_MAX_PER_BAB) {
        errors.push(`Kuota Soal per Bab (${quota}) melebihi batas ${FINAL_MAX_PER_BAB} soal/bab.`);
      }
    } else if (Number.isFinite(quota) && quota > FINAL_MAX_PER_BAB) {
      errors.push(`Kuota Soal per Bab (${quota}) melebihi batas ${FINAL_MAX_PER_BAB} soal/bab.`);
    }

    if (!Number.isInteger(total) || total <= 0) {
      errors.push("Total Soal Bank harus minimal 1 soal.");
    } else {
      if (total > FINAL_HARD_CAP) {
        errors.push(`Total Soal Bank (${total}) melebihi hard cap ${FINAL_HARD_CAP} soal.`);
      }
      if (k > 0 && total > k * FINAL_MAX_PER_BAB) {
        errors.push(`Total Soal Bank (${total}) melebihi batas ${k * FINAL_MAX_PER_BAB} untuk ${k} bab terpilih.`);
      }
    }
  }

  const normalizedTimerMode = s.timerMode === "total_60" ? "total_min" : s.timerMode;
  const secStr = String(s.perQSecondsInput !== undefined ? s.perQSecondsInput : s.perQSeconds).trim();
  const perQSeconds = secStr === "" ? NaN : Number(secStr);
  if (normalizedTimerMode === "per_q") {
    if (!Number.isInteger(perQSeconds) || perQSeconds < 5 || perQSeconds > 300) {
      errors.push("Waktu per soal harus bilangan bulat antara 5 hingga 300 detik.");
    }
  }

  const minStr = String(s.totalMinutesInput !== undefined ? s.totalMinutesInput : (s.totalMinutes ?? 60)).trim();
  const totalMinutes = minStr === "" ? NaN : Number(minStr);
  if (normalizedTimerMode === "total_min") {
    if (!Number.isInteger(totalMinutes) || totalMinutes < 1 || totalMinutes > 180) {
      errors.push("Total waktu ujian harus bilangan bulat antara 1 hingga 180 menit.");
    }
  }

  const estTotal =
    (s.includeBank && Number.isInteger(total) && total > 0 ? total : 0) +
    (s.includeKaiwa ? sanitizeCountChoice(s.kaiwaCount, [4, 8, 12], 4) : 0) +
    (s.includeDokkai ? sanitizeCountChoice(s.dokkaiPassages, [1, 2, 3], 1) * 4 : 0) +
    (s.includeChoukai ? sanitizeCountChoice(s.choukaiCount, [4, 8, 12], 4) : 0);

  if (estTotal > FINAL_HARD_CAP) {
    errors.push(`Gabungan total soal (${estTotal}) melebihi batas maksimal ${FINAL_HARD_CAP} soal.`);
  }

  return {
    valid: errors.length === 0,
    errors,
    k,
    maxForSelected,
    quota,
    total,
    estimatedTotal: estTotal,
    perQSeconds: Number.isInteger(perQSeconds) ? perQSeconds : 30,
    totalMinutes: Number.isInteger(totalMinutes) ? totalMinutes : 60
  };
}

export function allocateBankCounts(selectedBabs, totalDesired, poolsByBab, rng) {
  const counts = {};
  selectedBabs.forEach((b) => {
    counts[b] = 0;
  });
  const caps = {};
  selectedBabs.forEach((b) => {
    caps[b] = Math.min(FINAL_MAX_PER_BAB, (poolsByBab[b] || []).length);
  });
  let remaining = Math.min(
    totalDesired,
    selectedBabs.reduce((acc, b) => acc + caps[b], 0)
  );
  const k = selectedBabs.length;
  if (k === 0 || remaining <= 0) return counts;

  const base = Math.floor(remaining / k);
  selectedBabs.forEach((b) => {
    const give = Math.min(base, caps[b]);
    counts[b] += give;
    remaining -= give;
  });

  while (remaining > 0) {
    const eligible = shuffleArr(
      selectedBabs.filter((b) => counts[b] < caps[b]),
      rng
    );
    if (eligible.length === 0) break;
    for (const b of eligible) {
      if (remaining <= 0) break;
      counts[b] += 1;
      remaining -= 1;
    }
  }
  return counts;
}

function normalizeBankItem(q, babNum, rng) {
  if (!q || !q.id) return null;
  const key = `bank_${q.id}`;
  if (q.type === "input") {
    const accepted = Array.isArray(q.accepted) ? q.accepted.filter((x) => String(x || "").trim()) : [];
    if (accepted.length === 0) return null;
    return {
      id: key,
      seenKey: key,
      category: "bank",
      bab: Number(q.bab) || babNum,
      type: "input",
      badge: q.badge || `Bank Bab ${babNum}`,
      prompt: String(q.prompt || "").trim(),
      promptRomaji: String(q.promptRomaji || "").trim(),
      sub: String(q.sub || "").trim(),
      placeholder: String(q.placeholder || "").trim(),
      accepted,
      displayAnswer: String(q.displayAnswer || accepted[0] || "").trim(),
      quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
      explain: String(q.explain || q.quickAnswer || "").trim()
    };
  }

  if (!Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) return null;
  const opts = q.options.map((o) => {
    if (o && typeof o === "object") {
      const jp = String(o.jp || o.text || "").trim();
      return { jp, romaji: String(o.romaji || jpFuriganaToRomaji(jp) || "").trim(), idText: String(o.idText || "").trim() };
    }
    const jp = String(o || "").trim();
    return { jp, romaji: jpFuriganaToRomaji(jp), idText: "" };
  });
  if (opts.some((o) => !o.jp)) return null;

  const optionExplains =
    Array.isArray(q.optionExplains) && q.optionExplains.length === 4
      ? q.optionExplains.slice()
      : opts.map((o, idx) => (idx === q.answer ? `Benar: ${o.jp}.` : `Salah: bukan "${o.jp}".`));

  return shuffleMcqOptions(
    {
      id: key,
      seenKey: key,
      category: "bank",
      bab: Number(q.bab) || babNum,
      type: "mcq",
      badge: q.badge || `Bank Bab ${babNum}`,
      prompt: String(q.prompt || "").trim(),
      promptRomaji: String(q.promptRomaji || "").trim(),
      sub: String(q.sub || "").trim(),
      options: opts,
      answer: q.answer,
      quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
      explain: String(q.explain || q.quickAnswer || "").trim(),
      optionExplains
    },
    rng
  );
}

function normalizeKaiwaItem(qz, babNum, badge, rng) {
  if (!qz || !qz.id || !Array.isArray(qz.options) || qz.options.length !== 4 || !Number.isInteger(qz.answer)) {
    return null;
  }
  const opts = qz.options.map((o) => {
    const jp = String((o && (o.jp || o.text)) || o || "").trim();
    return { jp, romaji: String((o && o.romaji) || jpFuriganaToRomaji(jp) || "").trim(), idText: "" };
  });
  if (opts.some((o) => !o.jp)) return null;
  const optionExplains =
    Array.isArray(qz.optionExplains) && qz.optionExplains.length === 4
      ? qz.optionExplains.slice()
      : opts.map((o, idx) => (idx === qz.answer ? `Benar: ${o.jp}.` : `Salah: bukan "${o.jp}".`));

  const key = `kaiwa_${qz.id}`;
  return shuffleMcqOptions(
    {
      id: key,
      seenKey: key,
      category: "kaiwa",
      bab: Number(babNum) || 0,
      type: "mcq",
      badge,
      prompt: String(qz.prompt || "").trim(),
      promptRomaji: String(qz.promptRomaji || "").trim(),
      sub: String(qz.sub || "").trim(),
      options: opts,
      answer: qz.answer,
      quickAnswer: String(qz.quickAnswer || qz.explain || "").trim(),
      explain: String(qz.explain || qz.quickAnswer || "").trim(),
      optionExplains
    },
    rng
  );
}

export function collectKaiwaPool(selectedBabs, pools, seenCounts, rng) {
  const babSet = new Set(selectedBabs);
  const bookItems = [];
  const kqObj = (pools && pools.kaiwaBookQuiz) || {};

  // Format N4: { formal: { "26": [...] }, casual: { "26": [...] } }
  for (const styleKey of ["formal", "casual"]) {
    const map = kqObj[styleKey];
    if (!map || typeof map !== "object") continue;
    Object.keys(map).forEach((k) => {
      const b = Number(k);
      if (!babSet.has(b)) return;
      const list = Array.isArray(map[k]) ? map[k] : [];
      list.forEach((qz) => {
        const label = styleKey === "casual" ? `Kaiwa Kasual Bab ${b}` : `Kaiwa Buku Bab ${b}`;
        const item = normalizeKaiwaItem(qz, b, label, rng);
        if (item) bookItems.push(item);
      });
    });
  }

  const extraItems = [];
  const sitList = Array.isArray(pools && pools.kaiwaSituasi) ? pools.kaiwaSituasi : [];
  sitList.forEach((sc) => {
    (Array.isArray(sc?.quiz) ? sc.quiz : []).forEach((qz) => {
      const item = normalizeKaiwaItem(qz, 50, `Situasi #${sc.no || ""} · ${sc.category || "N4"}`, rng);
      if (item) extraItems.push(item);
    });
  });

  const casExtraList = Array.isArray(pools && pools.kaiwaCasualExtra) ? pools.kaiwaCasualExtra : [];
  casExtraList.forEach((sc) => {
    (Array.isArray(sc?.quiz) ? sc.quiz : []).forEach((qz) => {
      const item = normalizeKaiwaItem(qz, 40, `Kasual Ekstra · ${sc.category || "Harian"}`, rng);
      if (item) extraItems.push(item);
    });
  });

  return [...orderLeastSeen(bookItems, seenCounts, rng), ...orderLeastSeen(extraItems, seenCounts, rng)];
}

export function collectDokkaiPassages(selectedBabs, dokkaiByBab, seenCounts, rng) {
  const out = [];
  if (!dokkaiByBab || typeof dokkaiByBab !== "object") return out;

  selectedBabs.forEach((b) => {
    const entry = dokkaiByBab[String(b)] || dokkaiByBab[b];
    if (!entry) return;
    const sessions = getSkillSessions(entry);
    sessions.forEach((ses) => {
      const passage = Array.isArray(ses.passage) ? ses.passage : [];
      const qs = Array.isArray(ses.questions) ? ses.questions : [];
      if (passage.length === 0 || qs.length !== 4) return;
      const pid = `dok_b${b}_s${ses.session}`;
      const passageTitle = String(ses.title || entry.title || `Bacaan Bab ${b}`).trim();
      const normalized = [];
      for (const q of qs) {
        if (!q || !q.id || !Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) {
          return;
        }
        const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
        const opts = q.options.map((text, idx) => {
          const jp = String(text || "").trim();
          return { jp, romaji: jpFuriganaToRomaji(jp), idText: String(optsId[idx] || "").trim() };
        });
        if (opts.some((o) => !o.jp)) return;
        const optionExplains =
          Array.isArray(q.optionExplains) && q.optionExplains.length === 4
            ? q.optionExplains.slice()
            : opts.map((o, idx) => (idx === q.answer ? `Benar: ${o.jp}.` : `Salah: bukan "${o.jp}".`));
        const key = `dok_${q.id}`;
        normalized.push(
          shuffleMcqOptions(
            {
              id: key,
              seenKey: key,
              category: "dokkai",
              bab: b,
              sessionNo: ses.session,
              type: "mcq",
              badge: `Dokkai Bab ${b} · Sesi ${ses.session}`,
              passageId: pid,
              passageTitle,
              passage: passage.map((l) => ({ jp: l.jp, id: l.id || "" })),
              prompt: String(q.prompt || "").trim(),
              promptId: String(q.promptId || "").trim(),
              options: opts,
              answer: q.answer,
              quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
              explain: String(q.explain || q.quickAnswer || "").trim(),
              optionExplains
            },
            rng
          )
        );
      }
      if (normalized.length === 4) {
        const avgSeen =
          normalized.reduce((acc, q) => acc + Math.max(0, Number(seenCounts && seenCounts[q.seenKey]) || 0), 0) / 4;
        out.push({
          id: pid,
          seenKey: pid,
          bab: b,
          sessionNo: ses.session,
          avgSeen,
          questions: normalized
        });
      }
    });
  });

  const buckets = new Map();
  out.forEach((p) => {
    const k = Math.round(p.avgSeen * 4);
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(p);
  });
  const ordered = [];
  [...buckets.keys()]
    .sort((a, b) => a - b)
    .forEach((k) => {
      shuffleArr(buckets.get(k), rng).forEach((p) => ordered.push(p));
    });
  return ordered;
}

export function collectChoukaiPool(selectedBabs, choukaiByBab, seenCounts, rng) {
  const out = [];
  if (!choukaiByBab || typeof choukaiByBab !== "object") return out;

  selectedBabs.forEach((b) => {
    const entry = choukaiByBab[String(b)] || choukaiByBab[b];
    if (!entry) return;
    const sessions = getSkillSessions(entry);
    sessions.forEach((ses) => {
      (ses.questions || []).forEach((q) => {
        if (!q || !q.id || !Array.isArray(q.audioLines) || q.audioLines.length === 0) return;
        if (!Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer)) return;
        const optsId = Array.isArray(q.optionsId) ? q.optionsId : [];
        const opts = q.options.map((text, idx) => {
          const jp = String(text || "").trim();
          return {
            jp,
            romaji: (Array.isArray(q.optionsRomaji) && q.optionsRomaji[idx]) || jpFuriganaToRomaji(jp),
            idText: String(optsId[idx] || "").trim()
          };
        });
        if (opts.some((o) => !o.jp)) return;
        const optionExplains =
          Array.isArray(q.optionExplains) && q.optionExplains.length === 4
            ? q.optionExplains.slice()
            : opts.map((o, idx) => (idx === q.answer ? `Benar: ${o.jp}.` : `Salah: bukan "${o.jp}".`));
        const key = `cho_${q.id}`;
        out.push(
          shuffleMcqOptions(
            {
              id: key,
              seenKey: key,
              category: "choukai",
              bab: b,
              sessionNo: ses.session,
              type: "mcq",
              badge: `Choukai Bab ${b} · Sesi ${ses.session}`,
              situation: String(q.situation || "").trim(),
              audioLines: q.audioLines.map((l) => ({ ...l })),
              prompt: String(q.prompt || "").trim(),
              promptId: String(q.promptId || "").trim(),
              options: opts,
              answer: q.answer,
              quickAnswer: String(q.quickAnswer || q.explain || "").trim(),
              explain: String(q.explain || q.quickAnswer || "").trim(),
              optionExplains
            },
            rng
          )
        );
      });
    });
  });

  return orderLeastSeen(out, seenCounts, rng);
}

export function assembleMobileFinalExam(rawSetup, pools, opts = {}) {
  const setup = sanitizeMobileFinalSetup(rawSetup);
  const check = validateMobileFinalSetup(setup);
  if (!check.valid) {
    return { valid: false, errors: check.errors, questions: [], summary: null };
  }

  const rng = typeof opts.rng === "function" ? opts.rng : null;
  const seenCounts = opts.seenCounts && typeof opts.seenCounts === "object" ? opts.seenCounts : {};
  const selectedBabs = setup.selectedBabs;

  const bankQuestions = [];
  if (setup.includeBank) {
    const bankByBab = (pools && pools.bankByBab) || {};
    const filteredByBab = {};
    selectedBabs.forEach((b) => {
      const raw = Array.isArray(bankByBab[b]) ? bankByBab[b] : Array.isArray(bankByBab[String(b)]) ? bankByBab[String(b)] : [];
      const testable = filterTestablePool(raw, { includeLegacyEdition: false });
      const normalized = [];
      testable.forEach((q) => {
        if (setup.bankTypeFilter === "mcq_only" && q.type !== "mcq") return;
        const item = normalizeBankItem(q, b, rng);
        if (item) normalized.push(item);
      });
      filteredByBab[b] = orderLeastSeen(normalized, seenCounts, rng);
    });

    const counts = allocateBankCounts(selectedBabs, check.total, filteredByBab, rng);
    const picked = [];
    selectedBabs.forEach((b) => {
      const take = counts[b] || 0;
      if (take > 0) {
        filteredByBab[b].slice(0, take).forEach((item) => picked.push(item));
      }
    });
    shuffleArr(picked, rng).forEach((item) => bankQuestions.push(item));
  }

  const kaiwaQuestions = setup.includeKaiwa
    ? collectKaiwaPool(selectedBabs, pools, seenCounts, rng).slice(0, setup.kaiwaCount)
    : [];

  const dokkaiPassagesPicked = [];
  const dokkaiQuestions = [];
  if (setup.includeDokkai) {
    const orderedPassages = collectDokkaiPassages(selectedBabs, (pools && pools.dokkaiByBab) || {}, seenCounts, rng);
    orderedPassages.slice(0, setup.dokkaiPassages).forEach((p) => {
      dokkaiPassagesPicked.push(p.id);
      p.questions.forEach((q) => dokkaiQuestions.push(q));
    });
  }

  const choukaiQuestions = setup.includeChoukai
    ? collectChoukaiPool(selectedBabs, (pools && pools.choukaiByBab) || {}, seenCounts, rng).slice(0, setup.choukaiCount)
    : [];

  const combined = [...bankQuestions, ...kaiwaQuestions, ...dokkaiQuestions, ...choukaiQuestions].map((q, idx) => ({
    ...q,
    uid: `mob_ua_${idx + 1}`,
    number: idx + 1
  }));

  if (combined.length === 0) {
    return {
      valid: false,
      errors: ["Tidak ada soal valid yang dapat dirakit dari kombinasi bab dan kategori terpilih."],
      questions: [],
      summary: null
    };
  }

  return {
    valid: true,
    errors: [],
    setup,
    questions: combined,
    summary: {
      total: combined.length,
      categories: {
        bank: bankQuestions.length,
        kaiwa: kaiwaQuestions.length,
        dokkai: dokkaiQuestions.length,
        choukai: choukaiQuestions.length
      },
      dokkaiPassages: dokkaiPassagesPicked.length
    }
  };
}
