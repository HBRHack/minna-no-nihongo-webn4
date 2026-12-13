/**
 * Analitik Kelemahan & Achievement Performa Khusus JLPT N4 (Bab 26–50).
 * Modul murni tanpa ketergantungan DOM agar dapat dipakai bersama oleh Desktop & Mobile
 * serta diuji langsung dengan node:test.
 */

import { BAB_RANGE } from "./config.js";

function avg(nums) {
  if (!Array.isArray(nums) || nums.length === 0) return 0;
  return Math.round(nums.reduce((a, b) => a + b, 0) / nums.length);
}

function pillarStatus(pct, attempted) {
  if (!attempted) return "empty";
  if (pct >= 80) return "strong";
  if (pct >= 60) return "progress";
  return "weak";
}

/**
 * Menghitung kekuatan 6 Pilar Kompetensi N4 dari profil aktif.
 * @param {Record<string, any>} profile
 * @param {{ totalKotoba?: number, totalKanji?: number }} [totals]
 */
export function computeN4SkillPillars(profile, totals = {}) {
  const p = profile || {};
  const totalKotoba = Math.max(1, Number(totals.totalKotoba) || 950);
  const totalKanji = Math.max(1, Number(totals.totalKanji) || 250);

  // 1. Kotoba: kombinasi rasio hafal + rata-rata skor kuis kotoba per bab
  const masteredKotoba = Array.isArray(p.kotoba?.masteredIds) ? p.kotoba.masteredIds.length : 0;
  const kScores = Object.values(p.kotoba?.chapterScores || {})
    .map((v) => Number(v?.bestPct))
    .filter((n) => Number.isFinite(n));
  const kCoveragePct = Math.min(100, Math.round((masteredKotoba / totalKotoba) * 100));
  const kScoreAvg = avg(kScores);
  const kotobaAttempted = masteredKotoba > 0 || kScores.length > 0;
  const kotobaPct = !kotobaAttempted
    ? 0
    : kScores.length > 0
    ? Math.round(kScoreAvg * 0.6 + kCoveragePct * 0.4)
    : kCoveragePct;

  // 2. Kanji: kombinasi kuis baca + kanjiRead per huruf + tulis bersih
  const kanjiScores = Object.values(p.kanji || {})
    .map((v) => Number(v?.bestPct))
    .filter((n) => Number.isFinite(n));
  const krEntries = Object.values(p.kanjiRead || {}).filter((v) => (v?.attempts || 0) > 0);
  const krMastered = krEntries.filter((v) => v?.mastered).length;
  const kwEntries = Object.values(p.kanjiWrite || {}).filter((v) => (v?.attempts || 0) > 0);
  const kwMastered = kwEntries.filter((v) => v?.mastered).length;
  const krCoveragePct = Math.min(100, Math.round((krMastered / totalKanji) * 100));
  const kwCoveragePct = Math.min(100, Math.round((kwMastered / totalKanji) * 100));
  const readCombinedPct =
    kanjiScores.length > 0 && krEntries.length > 0
      ? Math.round(avg(kanjiScores) * 0.65 + krCoveragePct * 0.35)
      : kanjiScores.length > 0
      ? avg(kanjiScores)
      : krCoveragePct;
  const kanjiAttempted = kanjiScores.length > 0 || krEntries.length > 0 || kwEntries.length > 0;
  const kanjiPct = !kanjiAttempted
    ? 0
    : (kanjiScores.length > 0 || krEntries.length > 0) && kwEntries.length > 0
    ? Math.round(readCombinedPct * 0.6 + kwCoveragePct * 0.4)
    : kwEntries.length > 0
    ? kwCoveragePct
    : readCombinedPct;

  // 3. Tata Bahasa & Konjugasi (Kuis Modul Bab 26-50)
  const modEntries = Object.values(p.chapters || {})
    .map((v) => Number(v?.bestPct))
    .filter((n) => Number.isFinite(n));
  const modDone = modEntries.filter((n) => n >= 80).length;
  const modAttempted = modEntries.length > 0;
  const modPct = modAttempted ? Math.round(avg(modEntries) * 0.7 + Math.round((modDone / BAB_RANGE.TOTAL) * 100) * 0.3) : 0;

  // 4. Dokkai (Bacaan Bab 26-50)
  const dkEntries = Object.values(p.dokkai || {})
    .map((v) => Number(v?.bestPct))
    .filter((n) => Number.isFinite(n));
  const dkAttempted = dkEntries.length > 0;
  const dkPct = dkAttempted ? Math.round(avg(dkEntries) * 0.7 + Math.round((dkEntries.length / BAB_RANGE.TOTAL) * 100) * 0.3) : 0;

  // 5. Kaiwa (Buku Formal + Kasual + 10 Situasi Nyata)
  const kwQuizEntries = Object.values(p.kaiwaQuiz || {})
    .map((v) => Number(v?.bestPct))
    .filter((n) => Number.isFinite(n));
  const kwQuizAttempted = kwQuizEntries.length > 0;
  const kwQuizPct = kwQuizAttempted
    ? Math.round(avg(kwQuizEntries) * 0.75 + Math.min(100, Math.round((kwQuizEntries.length / 25) * 100)) * 0.25)
    : 0;

  // 6. Choukai (Listening Bab 26-50)
  const chEntries = Object.values(p.choukai || {})
    .map((v) => Number(v?.bestPct))
    .filter((n) => Number.isFinite(n));
  const chAttempted = chEntries.length > 0;
  const chPct = chAttempted ? Math.round(avg(chEntries) * 0.7 + Math.round((chEntries.length / BAB_RANGE.TOTAL) * 100) * 0.3) : 0;

  return [
    {
      id: "kotoba",
      icon: "🃏",
      label: "Kotoba N4",
      pct: kotobaPct,
      status: pillarStatus(kotobaPct, kotobaAttempted),
      detail: `${masteredKotoba} hafal · ${kScores.length} kuis (rata ${kScoreAvg}%)`
    },
    {
      id: "kanji",
      icon: "漢",
      label: "Kanji Baca & Tulis",
      pct: kanjiPct,
      status: pillarStatus(kanjiPct, kanjiAttempted),
      detail: `Baca: ${krMastered} hafal · Tulis: ${kwMastered} lulus (${kanjiScores.length} kuis)`
    },
    {
      id: "grammar",
      icon: "📐",
      label: "Tata Bahasa (Modul)",
      pct: modPct,
      status: pillarStatus(modPct, modAttempted),
      detail: `${modDone}/25 bab tuntas · rata ${avg(modEntries)}%`
    },
    {
      id: "dokkai",
      icon: "📖",
      label: "Dokkai (Bacaan)",
      pct: dkPct,
      status: pillarStatus(dkPct, dkAttempted),
      detail: `${dkEntries.length}/25 bab · rata ${avg(dkEntries)}%`
    },
    {
      id: "kaiwa",
      icon: "💬",
      label: "Kaiwa & Situasi",
      pct: kwQuizPct,
      status: pillarStatus(kwQuizPct, kwQuizAttempted),
      detail: `${kwQuizEntries.length} sesi kuis · rata ${avg(kwQuizEntries)}%`
    },
    {
      id: "choukai",
      icon: "🎧",
      label: "Choukai (Listening)",
      pct: chPct,
      status: pillarStatus(chPct, chAttempted),
      detail: `${chEntries.length}/25 bab · rata ${avg(chEntries)}%`
    }
  ];
}

/**
 * Mendeteksi Top 5 titik kelemahan paling mendesak pada profil N4
 * berdasarkan skor rendah (< 75%), bank soal salah terbanyak, dan kotoba yang ditandai ulang.
 * @param {Record<string, any>} profile
 * @param {{ kotobaByBab?: Record<string, Array<{ id: string }>> }} [ctx]
 */
export function detectN4Weaknesses(profile, ctx = {}) {
  const p = profile || {};
  const issues = [];
  const reviewSet = new Set(Array.isArray(p.kotoba?.reviewIds) ? p.kotoba.reviewIds : []);

  for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
    const key = String(b);
    const mod = p.chapters?.[key];
    const wrongCount = Array.isArray(p.wrongBank?.[key]) ? p.wrongBank[key].length : 0;
    const dk = p.dokkai?.[key];
    const ch = p.choukai?.[key];
    const kt = p.kotoba?.chapterScores?.[`bab_${b}`];

    if (mod && typeof mod.bestPct === "number" && mod.bestPct < 75) {
      issues.push({
        id: `weak_mod_${b}`,
        severity: 100 - mod.bestPct + Math.min(20, wrongCount * 2),
        bab: b,
        targetTab: "quiz",
        mobileTab: "mquiz",
        kind: "modul",
        title: `Tata Bahasa Bab ${b} masih ${mod.bestPct}%`,
        reason: wrongCount > 0 ? `Ada ${wrongCount} soal di Bank Salah Bab ${b} — ulangi pola intinya dulu.` : `Belum mencapai target tuntas 80% di Kuis Modul Bab ${b}.`,
        actionLabel: `Latih Kuis Bab ${b} →`
      });
    } else if (wrongCount >= 4) {
      issues.push({
        id: `weak_wrong_${b}`,
        severity: 55 + Math.min(35, wrongCount * 3),
        bab: b,
        targetTab: "quiz",
        mobileTab: "mquiz",
        kind: "modul",
        title: `Bank Salah Bab ${b} menumpuk (${wrongCount} soal)`,
        reason: `Selesaikan mode Drill Soal Salah Bab ${b} agar jebakan tata bahasa tidak terulang.`,
        actionLabel: `Bersihkan Bab ${b} →`
      });
    }

    if (ch && typeof ch.bestPct === "number" && ch.bestPct < 75) {
      issues.push({
        id: `weak_ch_${b}`,
        severity: 95 - ch.bestPct,
        bab: b,
        targetTab: "choukai",
        mobileTab: "choukai",
        kind: "choukai",
        title: `Choukai (Listening) Bab ${b} baru ${ch.bestPct}%`,
        reason: `Putar ulang audio dialog tanpa melihat transkrip untuk mempertajam telinga pola Bab ${b}.`,
        actionLabel: `Ulang Choukai Bab ${b} →`
      });
    }

    if (dk && typeof dk.bestPct === "number" && dk.bestPct < 75) {
      issues.push({
        id: `weak_dk_${b}`,
        severity: 90 - dk.bestPct,
        bab: b,
        targetTab: "dokkai",
        mobileTab: "mquiz",
        kind: "dokkai",
        title: `Dokkai (Bacaan) Bab ${b} baru ${dk.bestPct}%`,
        reason: `Tinjau ulang bacaan pendek Bab ${b} dan cek terjemahan opsi A–D yang mengecoh.`,
        actionLabel: `Buka Dokkai Bab ${b} →`
      });
    }

    if (kt && typeof kt.bestPct === "number" && kt.bestPct < 75) {
      issues.push({
        id: `weak_kt_${b}`,
        severity: 85 - kt.bestPct,
        bab: b,
        targetTab: "kotoba",
        mobileTab: "kotoba",
        kind: "kotoba",
        title: `Kuis Kotoba Bab ${b} masih ${kt.bestPct}%`,
        reason: `Hafalkan ulang kata Bab ${b} dengan Flip Grid 5–10 kartu lalu uji kembali.`,
        actionLabel: `Hafal Kotoba Bab ${b} →`
      });
    }

    const babWords = ctx.kotobaByBab?.[key];
    if (Array.isArray(babWords) && babWords.length > 0) {
      const revInBab = babWords.filter((w) => reviewSet.has(w.id)).length;
      if (revInBab >= 4) {
        issues.push({
          id: `weak_rev_${b}`,
          severity: 50 + Math.min(35, revInBab * 4),
          bab: b,
          targetTab: "kotoba",
          mobileTab: "kotoba",
          kind: "kotoba",
          title: `${revInBab} Kotoba Bab ${b} ditandai "Ulang"`,
          reason: `Gunakan filter 🔁 Ulang pada Flip Grid Kotoba Bab ${b} untuk menuntaskan kata yang sering lupa.`,
          actionLabel: `Drill Ulang Bab ${b} →`
        });
      }
    }
  }

  if (issues.length === 0) {
    for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
      if (!p.chapters?.[String(b)]) {
        issues.push({
          id: `suggest_next_${b}`,
          severity: 30,
          bab: b,
          targetTab: "materi",
          mobileTab: "kotoba",
          kind: "suggest",
          title: `Bab ${b} belum dikerjakan`,
          reason: `Belum ada kelemahan terdeteksi — lanjutkan belajar Bab ${b} agar analitik makin akurat.`,
          actionLabel: `Mulai Bab ${b} →`
        });
        break;
      }
    }
  }

  return issues.sort((a, b) => b.severity - a.severity).slice(0, 5);
}

/**
 * Menghitung tren akurasi dari riwayat sesi profil (5 sesi terakhir vs 5 sesi sebelumnya).
 * @param {Array<{ pct?: number }>} history
 */
export function computeN4Trend(history) {
  const list = Array.isArray(history) ? history.filter((h) => typeof h?.pct === "number") : [];
  if (list.length === 0) {
    return {
      direction: "none",
      recentAvg: 0,
      prevAvg: 0,
      delta: 0,
      totalSessions: 0,
      summary: "Belum ada riwayat sesi. Selesaikan 1–2 kuis atau Choukai untuk melihat tren akurasi."
    };
  }
  const recent = list.slice(0, 5).map((h) => h.pct);
  const prev = list.slice(5, 10).map((h) => h.pct);
  const recentAvg = avg(recent);
  if (prev.length === 0) {
    return {
      direction: "steady",
      recentAvg,
      prevAvg: recentAvg,
      delta: 0,
      totalSessions: list.length,
      summary: `Rata-rata ${recent.length} sesi awalmu: ${recentAvg}%. Selesaikan ≥6 sesi untuk perbandingan tren.`
    };
  }
  const prevAvg = avg(prev);
  const delta = recentAvg - prevAvg;
  const direction = delta >= 4 ? "up" : delta <= -4 ? "down" : "steady";
  const summary =
    direction === "up"
      ? `📈 Meningkat +${delta}%! Rata-rata 5 sesi terakhir ${recentAvg}% (sebelumnya ${prevAvg}%).`
      : direction === "down"
      ? `📉 Turun ${Math.abs(delta)}% (5 sesi terakhir ${recentAvg}% vs ${prevAvg}%). Fokus dulu ke daftar kelemahan di bawah.`
      : `➡️ Stabil di ${recentAvg}% (sebelumnya ${prevAvg}%). Pertahankan konsistensi latihan!`;
  return { direction, recentAvg, prevAvg, delta, totalSessions: list.length, summary };
}

/**
 * Mengevaluasi 12+ Achievement / Lencana Performa khusus N4 (Bab 26–50).
 * @param {Record<string, any>} profile
 */
export function evaluateN4Achievements(profile) {
  const p = profile || {};
  const babsMastered = Object.values(p.chapters || {}).filter((c) => (c?.bestPct || 0) >= 80).length;
  const kotobaMastered = Array.isArray(p.kotoba?.masteredIds) ? p.kotoba.masteredIds.length : 0;
  const bestStreak = Number(p.kotoba?.bestStreak || 0);
  const kanjiReadMastered = Object.values(p.kanjiRead || {}).filter((v) => v?.mastered).length;
  const kanjiWriteClean = Object.values(p.kanjiWrite || {}).filter((v) => (v?.attempts || 0) > 0 && v?.bestMistakes === 0).length;
  const kanjiWriteDone = Object.values(p.kanjiWrite || {}).filter((v) => (v?.attempts || 0) > 0).length;
  const dokkaiDone = Object.values(p.dokkai || {}).filter((d) => (d?.bestPct || 0) >= 75).length;
  const choukaiDone = Object.values(p.choukai || {}).filter((c) => (c?.bestPct || 0) >= 75).length;
  const situasiDone = Object.keys(p.kaiwaQuiz || {}).filter((k) => k.startsWith("situasi_") && (p.kaiwaQuiz[k]?.bestPct || 0) >= 70).length;
  const mensetsuDone = Array.isArray(p.mensetsu?.practicedIds) ? p.mensetsu.practicedIds.length : 0;
  const keigoBabs = [49, 50].filter((b) => (p.chapters?.[String(b)]?.bestPct || 0) >= 80).length;
  const totalSessions = Array.isArray(p.history) ? p.history.length : 0;
  const finalBest = Number(p.finalExam?.bestPct || 0);

  const defs = [
    {
      id: "first_step",
      icon: "🌱",
      category: "Umum",
      title: "Langkah Pertama N4",
      desc: "Selesaikan sesi latihan pertama di Studio N4.",
      current: Math.min(1, totalSessions),
      target: 1
    },
    {
      id: "bab_10",
      icon: "📘",
      category: "Tata Bahasa",
      title: "Penjelajah N4 (10 Bab)",
      desc: "Tuntaskan 10 bab Kuis Modul dengan skor ≥80%.",
      current: babsMastered,
      target: 10
    },
    {
      id: "bab_25",
      icon: "👑",
      category: "Tata Bahasa",
      title: "Penakluk Minna II (25/25)",
      desc: "Tuntaskan seluruh Bab 26–50 (≥80%).",
      current: babsMastered,
      target: 25
    },
    {
      id: "keigo_master",
      icon: "🙇",
      category: "Tata Bahasa",
      title: "Ahli Keigo (Bab 49–50)",
      desc: "Tuntaskan Sonkeigo Bab 49 & Kenjougo Bab 50 (≥80%).",
      current: keigoBabs,
      target: 2
    },
    {
      id: "kotoba_100",
      icon: "🃏",
      category: "Kotoba",
      title: "Kolektor 100 Kotoba",
      desc: "Tandai 100 kosakata N4 sebagai Sudah Hafal.",
      current: kotobaMastered,
      target: 100
    },
    {
      id: "kotoba_500",
      icon: "🔥",
      category: "Kotoba",
      title: "Master 500 Kotoba N4",
      desc: "Hafal 500 kosakata aktif Edisi 2 N4.",
      current: kotobaMastered,
      target: 500
    },
    {
      id: "streak_20",
      icon: "⚡",
      category: "Kotoba",
      title: "Streak Kilat 20+",
      desc: "Raih 20 jawaban benar beruntun di Kuis Kotoba.",
      current: bestStreak,
      target: 20
    },
    {
      id: "kanji_read_50",
      icon: "📖",
      category: "Kanji",
      title: "Pembaca 50 Kanji N4",
      desc: "Kuasai bacaan/arti 50 karakter Kanji N4 di Kuis Kanji (≥2× benar).",
      current: kanjiReadMastered,
      target: 50
    },
    {
      id: "kanji_write_50",
      icon: "✍️",
      category: "Kanji",
      title: "Kaligrafer 50 Kanji N4",
      desc: "Latih tulis 50 karakter Kanji N4 secara offline.",
      current: kanjiWriteDone,
      target: 50
    },
    {
      id: "kanji_clean_25",
      icon: "🎯",
      category: "Kanji",
      title: "25 Kanji Goresan Sempurna",
      desc: "Tulis 25 Kanji N4 tanpa salah goresan (0 salah).",
      current: kanjiWriteClean,
      target: 25
    },
    {
      id: "choukai_10",
      icon: "🎧",
      category: "Listening",
      title: "Telinga Tajam Choukai (10 Bab)",
      desc: "Capai skor ≥75% pada Choukai di 10 bab berbeda.",
      current: choukaiDone,
      target: 10
    },
    {
      id: "dokkai_15",
      icon: "📖",
      category: "Bacaan",
      title: "Pembaca Andal Dokkai (15 Bab)",
      desc: "Capai skor ≥75% pada Dokkai di 15 bab berbeda.",
      current: dokkaiDone,
      target: 15
    },
    {
      id: "work_ready",
      icon: "💼",
      category: "Praktik",
      title: "Siap Hidup & Kerja Jepang",
      desc: "Latih ≥10 poin Mensetsu & lulus ≥5 Situasi Nyata Kaiwa.",
      current: Math.min(10, mensetsuDone) + Math.min(5, situasiDone),
      target: 15
    }
  ];

  if (finalBest > 0) {
    defs.push({
      id: "final_pass",
      icon: "🏆",
      category: "Ujian",
      title: "Lulus Tes Akhir N4 (≥80%)",
      desc: "Raih skor ≥80% pada Tes Akhir Gabungan Bab 26–50.",
      current: Math.min(80, finalBest),
      target: 80
    });
  }

  return defs.map((a) => {
    const pct = a.target > 0 ? Math.min(100, Math.round((a.current / a.target) * 100)) : 0;
    return { ...a, pct, unlocked: a.current >= a.target };
  });
}
