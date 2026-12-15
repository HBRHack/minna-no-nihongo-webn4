/**
 * JFT-Basic A2 (N4 · 2-Mode) — Dedicated A4 Print Document Renderer & Preview Modal
 * Menghasilkan dokumen HTML5 A4 mandiri yang selalu terang (putih/hitam), 1 kolom,
 * anti-tabrakan furigana (<ruby> + line-height 2.08), anti-terpotong card,
 * deduplikasi bacaan Seksi 4, serta dukungan 2 mode cakupan:
 * - Full · JFT A2 (N5 + N4) dengan Breakdown Level N5 vs N4
 * - Only N4 · Bab 26–50
 */

import {
  escapeHtml,
  renderFuriganaHtml,
  stripFuriganaForTts
} from "../core/furigana.js";

const SCOPE_LABELS = {
  full_a2: "Full · JFT A2 (N5 + N4)",
  n4_only: "Only N4 · Bab 26–50"
};

const SECTION_TITLES = {
  1: "Seksi 1 — Script & Vocabulary (文字・語彙)",
  2: "Seksi 2 — Conversation & Expression (会話・表現)",
  3: "Seksi 3 — Listening Comprehension (聴解)",
  4: "Seksi 4 — Reading Comprehension (読解)"
};

const SECTION_SHORT_TITLES = {
  1: "文字と語彙 (Script & Vocabulary)",
  2: "会話と表現 (Conversation & Expression)",
  3: "聴解 (Listening Comprehension)",
  4: "読解 (Reading Comprehension)"
};

function stripFuriganaPreserveLines(raw) {
  const text = String(raw ?? "");
  if (!text) return "";
  return text
    .split(/\r?\n/)
    .map((line) => stripFuriganaForTts(line))
    .join("\n");
}

function renderJp(raw, showFurigana = true) {
  const text = showFurigana ? String(raw ?? "") : stripFuriganaPreserveLines(raw);
  return renderFuriganaHtml(text);
}

function renderPrompt(raw, showFurigana = true) {
  const text = showFurigana ? String(raw ?? "") : stripFuriganaPreserveLines(raw);
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const speakerLines = lines.filter((l) => /^[ABＡＢ]\s*[:：]\s*/.test(l));
  if (lines.length > 1 && speakerLines.length >= 2) {
    const inner = lines
      .map((line) => {
        const m = /^([ABＡＢ])\s*[:：]\s*(.*)$/.exec(line);
        if (!m) return `<div class="conv-note">${renderFuriganaHtml(line)}</div>`;
        const spk = m[1] === "Ａ" ? "A" : m[1] === "Ｂ" ? "B" : m[1];
        return `<div class="conv-turn"><span class="conv-speaker">${escapeHtml(spk)}</span><span class="conv-text">${renderFuriganaHtml(m[2])}</span></div>`;
      })
      .join("");
    return `<div class="conv-block">${inner}</div>`;
  }
  return renderFuriganaHtml(text);
}

function formatDurationId(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m} menit ${rem} detik`;
}

function resolveQuestionUid(q, idx) {
  return q?.uid || q?.id || `q_${idx + 1}`;
}

function resolveQuestionLevel(q) {
  const raw = String(q?.level || q?.sourceLevel || "").trim().toUpperCase();
  if (raw === "N5" || raw === "N4") return raw;
  const babNum = Number(q?.bab);
  if (Number.isFinite(babNum) && babNum > 0 && babNum <= 25) return "N5";
  return "N4";
}

function computeLevelStats(questions, answers) {
  const stats = {
    N5: { correct: 0, total: 0, pct: 0 },
    N4: { correct: 0, total: 0, pct: 0 }
  };
  questions.forEach((q, idx) => {
    const lvl = resolveQuestionLevel(q);
    const uid = resolveQuestionUid(q, idx);
    const picked = answers[uid];
    const isOk = Number.isInteger(picked) && picked === q.answer;
    stats[lvl].total += 1;
    if (isOk) stats[lvl].correct += 1;
  });
  stats.N5.pct = stats.N5.total > 0 ? Math.round((stats.N5.correct / stats.N5.total) * 100) : 0;
  stats.N4.pct = stats.N4.total > 0 ? Math.round((stats.N4.correct / stats.N4.total) * 100) : 0;
  return stats;
}

function normalizeLevelEntry(entry, fallback) {
  const src = entry && typeof entry === "object" ? entry : fallback;
  const total = Math.max(0, Number(src?.total) || 0);
  const correct = Math.max(0, Number(src?.correct) || 0);
  const pct = Number.isFinite(Number(src?.pct))
    ? Math.round(Number(src.pct))
    : total > 0
    ? Math.round((correct / total) * 100)
    : 0;
  return { correct, total, pct };
}

function buildSectionsFromQuestions(questions, answers) {
  return [1, 2, 3, 4].map((secNum) => {
    const inSec = questions.filter((q) => Number(q.section) === secNum);
    const correct = inSec.filter((q) => {
      const idx = questions.indexOf(q);
      const picked = answers[resolveQuestionUid(q, idx)];
      return Number.isInteger(picked) && picked === q.answer;
    }).length;
    const total = inSec.length;
    return {
      section: secNum,
      title: SECTION_SHORT_TITLES[secNum] || `Seksi ${secNum}`,
      correct,
      total,
      pct: total > 0 ? Math.round((correct / total) * 100) : 0
    };
  });
}

function normalizePrintArgs(packOrPayload, examResult, answersMap, opts = {}) {
  const isSinglePayload =
    arguments.length === 1 &&
    packOrPayload &&
    typeof packOrPayload === "object" &&
    !Array.isArray(packOrPayload.questions) &&
    ("pack" in packOrPayload ||
      "examResult" in packOrPayload ||
      "result" in packOrPayload ||
      "score" in packOrPayload ||
      "answersMap" in packOrPayload ||
      "answers" in packOrPayload);

  if (isSinglePayload) {
    const payload = packOrPayload;
    return {
      pack: payload.pack,
      examResult:
        payload.examResult ||
        payload.result ||
        (payload.score
          ? {
              score: payload.score,
              durationSec: payload.durationSec,
              finishReason: payload.finishReason,
              scope: payload.scope
            }
          : undefined),
      answersMap: payload.answersMap || payload.answers,
      opts: payload
    };
  }

  return {
    pack: packOrPayload,
    examResult,
    answersMap,
    opts: typeof opts === "string" ? { profileName: opts } : opts || {}
  };
}

function buildPrintableCss() {
  return `
    @page {
      size: A4 portrait;
      margin: 14mm 14mm 16mm 14mm;
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff !important;
      color: #111827 !important;
      color-scheme: light only;
      font-family: "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      font-size: 10pt;
      line-height: 1.55;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    @media screen {
      body {
        background: #ffffff !important;
        padding: 12px 10px 24px;
      }
      .pdf-doc {
        background: #ffffff;
        padding: 14mm;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        box-shadow: 0 4px 18px rgba(15, 23, 42, 0.1);
      }
    }
    @media print {
      body {
        background: #ffffff !important;
        padding: 0;
      }
      .pdf-doc {
        padding: 0;
        border: none;
        box-shadow: none;
      }
    }
    .pdf-doc {
      width: 100%;
      max-width: 180mm;
      margin: 0 auto;
      background: #ffffff;
      color: #111827;
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    .pdf-header {
      border-bottom: 2px solid #111827;
      padding-bottom: 8px;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .pdf-kicker-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 4px;
    }
    .pdf-kicker {
      font-size: 8.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #1d4ed8;
    }
    .pdf-scope-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid #1d4ed8;
      background: #eff6ff;
      color: #1e3a8a;
      font-size: 8pt;
      font-weight: 700;
    }
    .pdf-title {
      margin: 0 0 4px;
      font-size: 14.5pt;
      font-weight: 800;
      color: #111827;
    }
    .pdf-meta-line {
      font-size: 8.5pt;
      color: #374151;
      display: flex;
      flex-wrap: wrap;
      gap: 6px 14px;
    }
    .pdf-summary-box {
      border: 1.5px solid #cbd5e1;
      border-radius: 6px;
      padding: 10px 12px;
      background: #f8fafc;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .pdf-score-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }
    .pdf-score-main {
      font-size: 18pt;
      font-weight: 800;
      font-family: "JetBrains Mono", monospace, sans-serif;
      color: #111827;
    }
    .pdf-status-pill {
      display: inline-block;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 8.5pt;
      font-weight: 700;
      border: 1.5px solid #111827;
    }
    .pdf-status-pill.is-pass {
      border-color: #047857;
      background: #ecfdf5;
      color: #065f46;
    }
    .pdf-status-pill.is-fail {
      border-color: #b91c1c;
      background: #fef2f2;
      color: #991b1b;
    }
    .pdf-sec-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
      background: #ffffff;
      font-size: 8.5pt;
    }
    .pdf-sec-table th,
    .pdf-sec-table td {
      border: 1px solid #d1d5db;
      padding: 5px 8px;
      text-align: left;
    }
    .pdf-sec-table th {
      background: #f1f5f9;
      color: #1f2937;
      font-weight: 700;
    }
    .pdf-sec-table td.is-num,
    .pdf-sec-table th.is-num {
      text-align: right;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .pdf-breakdown-box {
      border: 1.5px solid #93c5fd;
      border-radius: 6px;
      padding: 9px 12px;
      background: #eff6ff;
      margin-bottom: 14px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .pdf-breakdown-title {
      font-size: 9pt;
      font-weight: 800;
      color: #1e3a8a;
      margin-bottom: 6px;
    }
    .pdf-breakdown-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .pdf-breakdown-item {
      border: 1px solid #bfdbfe;
      border-radius: 5px;
      padding: 6px 9px;
      background: #ffffff;
      font-size: 8.8pt;
    }
    .pdf-level-pill {
      display: inline-block;
      padding: 1px 6px;
      border-radius: 4px;
      font-size: 7.8pt;
      font-weight: 800;
      letter-spacing: 0.02em;
      margin-right: 4px;
    }
    .pdf-level-pill.is-n5 {
      background: #fef3c7;
      border: 1px solid #d97706;
      color: #92400e;
    }
    .pdf-level-pill.is-n4 {
      background: #dbeafe;
      border: 1px solid #2563eb;
      color: #1e40af;
    }
    .pdf-weak-babs {
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px dashed #cbd5e1;
      font-size: 8.5pt;
      color: #92400e;
    }
    .pdf-weak-chip {
      display: inline-block;
      padding: 1px 6px;
      border: 1px solid #d97706;
      border-radius: 4px;
      background: #fffbeb;
      color: #92400e;
      font-weight: 700;
      margin: 2px 4px 0 0;
    }
    .pdf-sec-header {
      margin: 14px 0 8px;
      padding: 5px 10px;
      border-left: 4px solid #1d4ed8;
      background: #eff6ff;
      color: #1e3a8a;
      font-size: 11pt;
      font-weight: 700;
      break-after: avoid;
      page-break-after: avoid;
    }
    .pdf-jp, .pdf-prompt {
      line-height: 2.08;
      font-size: 10.5pt;
      color: #111827;
    }
    .pdf-prompt {
      font-weight: 600;
      margin: 4px 0 6px;
    }
    ruby {
      ruby-position: over;
    }
    rt {
      font-size: 0.62em;
      font-weight: 500;
      color: #374151;
    }
    .conv-block {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .conv-turn {
      display: flex;
      gap: 6px;
      align-items: baseline;
    }
    .conv-speaker {
      font-weight: 700;
      min-width: 18px;
      color: #1d4ed8;
    }
    .pdf-passage-box, .pdf-transcript-box {
      border: 1px solid #cbd5e1;
      border-left: 3px solid #2563eb;
      border-radius: 5px;
      padding: 8px 10px;
      background: #f8fafc;
      margin: 8px 0 10px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .pdf-box-title {
      font-size: 8.8pt;
      font-weight: 700;
      color: #1e3a8a;
      margin-bottom: 5px;
    }
    .pdf-passage-row {
      display: flex;
      gap: 8px;
      padding: 3px 0;
      border-bottom: 1px solid #e5e7eb;
    }
    .pdf-passage-row:last-child {
      border-bottom: none;
    }
    .pdf-passage-num {
      font-weight: 700;
      font-size: 8.5pt;
      color: #4b5563;
      min-width: 18px;
      padding-top: 3px;
    }
    .pdf-passage-ref {
      font-size: 8.5pt;
      color: #1e40af;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 4px;
      padding: 3px 8px;
      margin-bottom: 6px;
      display: inline-block;
    }
    .pdf-q-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 9px 11px;
      margin-bottom: 10px;
      background: #ffffff;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .pdf-q-card.is-ok {
      border-left: 4px solid #047857;
    }
    .pdf-q-card.is-bad {
      border-left: 4px solid #b91c1c;
    }
    .pdf-q-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 5px;
      font-size: 8.5pt;
    }
    .pdf-q-meta {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;
    }
    .pdf-q-badge {
      font-weight: 700;
      color: #1f2937;
    }
    .pdf-q-verdict {
      font-weight: 700;
      padding: 1px 7px;
      border-radius: 999px;
      border: 1px solid #d1d5db;
    }
    .pdf-q-verdict.is-ok {
      color: #065f46;
      border-color: #047857;
      background: #ecfdf5;
    }
    .pdf-q-verdict.is-bad {
      color: #991b1b;
      border-color: #b91c1c;
      background: #fef2f2;
    }
    .pdf-muted {
      font-size: 8.5pt;
      color: #4b5563;
    }
    .pdf-quick-box {
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      border-radius: 4px;
      padding: 5px 8px;
      font-size: 9pt;
      color: #064e3b;
      margin: 6px 0;
    }
    .pdf-explain {
      font-size: 8.8pt;
      color: #374151;
      margin: 4px 0 6px;
    }
    .pdf-opt-list {
      list-style: none;
      margin: 6px 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .pdf-opt-item {
      padding: 4px 7px;
      border-radius: 4px;
      border: 1px solid #e5e7eb;
      background: #f9fafb;
      font-size: 9pt;
    }
    .pdf-opt-item.is-correct {
      border-color: #047857;
      background: #ecfdf5;
    }
    .pdf-opt-item.is-wrong {
      border-color: #b91c1c;
      background: #fef2f2;
    }
    .pdf-opt-tag-ok {
      display: inline-block;
      font-size: 7.8pt;
      font-weight: 700;
      color: #065f46;
      border: 1px solid #047857;
      border-radius: 3px;
      padding: 0 4px;
      margin-left: 4px;
    }
    .pdf-opt-tag-wrong {
      display: inline-block;
      font-size: 7.8pt;
      font-weight: 700;
      color: #991b1b;
      border: 1px dashed #b91c1c;
      border-radius: 3px;
      padding: 0 4px;
      margin-left: 4px;
    }
    .pdf-footer {
      margin-top: 14px;
      padding-top: 8px;
      border-top: 1px solid #cbd5e1;
      font-size: 8pt;
      color: #6b7280;
      text-align: center;
    }
  `;
}

function renderPassageContent(q, showFurigana) {
  if (Array.isArray(q.passage)) {
    return q.passage
      .map((line, li) => {
        const jpText = typeof line === "string" ? line : line?.jp ?? "";
        const idText = typeof line === "object" && line ? line.id || "" : "";
        return `
          <div class="pdf-passage-row">
            <span class="pdf-passage-num">${li + 1}</span>
            <div style="flex:1;">
              <div class="pdf-jp">${renderJp(jpText, showFurigana)}</div>
              ${idText ? `<div class="pdf-muted">${escapeHtml(idText)}</div>` : ""}
            </div>
          </div>`;
      })
      .join("");
  }
  if (typeof q.passage === "string" && q.passage.trim()) {
    return `<div class="pdf-jp">${renderJp(q.passage, showFurigana)}</div>`;
  }
  return "";
}

/**
 * Membangun dokumen HTML5 A4 mandiri (100% pure, tanpa ketergantungan DOM).
 * Mendukung signature `(pack, examResult, answersMap, opts)` maupun payload tunggal.
 * @param {object} packOrPayload
 * @param {object} [examResultArg]
 * @param {Record<string, number>} [answersMapArg]
 * @param {object} [optsArg]
 * @returns {string}
 */
export function buildJftPrintableHtml(packOrPayload, examResultArg, answersMapArg, optsArg = {}) {
  const { pack, examResult, answersMap, opts } = normalizePrintArgs(
    packOrPayload,
    examResultArg,
    answersMapArg,
    optsArg
  );

  const safePack =
    pack && Array.isArray(pack.questions)
      ? pack
      : { title: "JFT-Basic A2 Tryout", questions: [] };
  const questions = safePack.questions;
  const answers = answersMap && typeof answersMap === "object" ? answersMap : {};

  const rawScore =
    examResult?.score ||
    (examResult &&
    ("scaledScore" in examResult || "sections" in examResult || "byLevel" in examResult)
      ? examResult
      : null) ||
    {};

  const computedByLevel = computeLevelStats(questions, answers);
  const byLevel = {
    N5: normalizeLevelEntry(rawScore.byLevel?.N5 || rawScore.byLevel?.n5, computedByLevel.N5),
    N4: normalizeLevelEntry(rawScore.byLevel?.N4 || rawScore.byLevel?.n4, computedByLevel.N4)
  };

  const rawScope = opts.scope || safePack.scope || rawScore.scope || examResult?.scope;
  const scope =
    rawScope === "n4_only" || rawScope === "full_a2"
      ? rawScope
      : byLevel.N5.total > 0
      ? "full_a2"
      : "n4_only";
  const scopeLabel =
    opts.scopeLabel ||
    safePack.scopeLabel ||
    rawScore.scopeLabel ||
    SCOPE_LABELS[scope] ||
    SCOPE_LABELS.full_a2;
  const packTitle = String(opts.packTitle || safePack.title || safePack.packTitle || "JFT-Basic A2 Tryout");

  const totalQuestions = Number.isFinite(Number(rawScore.totalQuestions))
    ? Number(rawScore.totalQuestions)
    : questions.length;
  const computedCorrect = questions.reduce((sum, q, idx) => {
    const picked = answers[resolveQuestionUid(q, idx)];
    return sum + (Number.isInteger(picked) && picked === q.answer ? 1 : 0);
  }, 0);
  const totalCorrect = Number.isFinite(Number(rawScore.totalCorrect))
    ? Number(rawScore.totalCorrect)
    : computedCorrect;
  const rawPct = Number.isFinite(Number(rawScore.rawPct))
    ? Math.round(Number(rawScore.rawPct))
    : totalQuestions > 0
    ? Math.round((totalCorrect / totalQuestions) * 100)
    : 0;
  const passScore = Number(rawScore.passScore) || 200;
  const scaledScore = Number.isFinite(Number(rawScore.scaledScore))
    ? Math.max(10, Math.min(250, Math.round(Number(rawScore.scaledScore))))
    : Math.max(10, Math.min(250, Math.round(10 + (rawPct / 100) * 240)));
  const passed =
    typeof rawScore.passed === "boolean" ? rawScore.passed : scaledScore >= passScore;

  const sections =
    Array.isArray(rawScore.sections) && rawScore.sections.length > 0
      ? rawScore.sections
      : buildSectionsFromQuestions(questions, answers);

  const weakBabs = Array.isArray(rawScore.weakBabs) ? rawScore.weakBabs : [];
  const durationSec = examResult?.durationSec ?? 0;
  const finishReason = examResult?.finishReason || "Selesai";

  const rawFilter = opts.filterMode ?? opts.filter;
  const filterMode = rawFilter === "wrong" ? "wrong" : "all";
  const showFurigana = opts.showFurigana !== false;
  const showRomaji = opts.showRomaji !== false;
  const profileName = String(opts.profileName || "Peserta N4");
  const generatedAt =
    opts.generatedAt ||
    new Date().toLocaleString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

  const indexedQuestions = questions.map((q, idx) => ({
    q,
    idx,
    uid: resolveQuestionUid(q, idx),
    number: q.number ?? idx + 1,
    level: resolveQuestionLevel(q)
  }));

  const filteredItems = indexedQuestions.filter(({ q, uid }) => {
    if (filterMode === "wrong") {
      const picked = answers[uid];
      return !(Number.isInteger(picked) && picked === q.answer);
    }
    return true;
  });

  const passageQuestionNumbers = new Map();
  filteredItems.forEach(({ q, uid, number }) => {
    const hasPassage =
      (Array.isArray(q.passage) && q.passage.length > 0) ||
      (typeof q.passage === "string" && q.passage.trim().length > 0);
    if (Number(q.section) === 4 && hasPassage) {
      const pKey = q.passageId || `sec4_${q.passageTitle || uid}`;
      if (!passageQuestionNumbers.has(pKey)) passageQuestionNumbers.set(pKey, []);
      passageQuestionNumbers.get(pKey).push(`#${number}`);
    }
  });

  const renderedPassageIds = new Set();
  let currentSection = 0;

  const bodyCardsHtml = filteredItems.length
    ? filteredItems
        .map(({ q, uid, number, level }) => {
          const parts = [];
          const secNum = Number(q.section) || 1;
          if (secNum !== currentSection) {
            currentSection = secNum;
            parts.push(
              `<h2 class="pdf-sec-header">${escapeHtml(SECTION_TITLES[currentSection] || `Seksi ${currentSection}`)}</h2>`
            );
          }

          const hasPassage =
            (Array.isArray(q.passage) && q.passage.length > 0) ||
            (typeof q.passage === "string" && q.passage.trim().length > 0);
          const pKey = q.passageId || `sec4_${q.passageTitle || uid}`;

          if (secNum === 4 && hasPassage && !renderedPassageIds.has(pKey)) {
            renderedPassageIds.add(pKey);
            const refs = (passageQuestionNumbers.get(pKey) || [`#${number}`]).join(", ");
            parts.push(`
              <div class="pdf-passage-box" data-passage-id="${escapeHtml(pKey)}">
                <div class="pdf-box-title">
                  <span class="pdf-level-pill is-${level.toLowerCase()}">[${level}]</span>
                  📖 Bacaan Seksi 4: ${escapeHtml(q.passageTitle || "Teks Bacaan")}
                  <span class="pdf-muted" style="font-weight:500;"> · Soal ${escapeHtml(refs)}</span>
                </div>
                ${renderPassageContent(q, showFurigana)}
              </div>
            `);
          }

          const picked = answers[uid];
          const isOk = Number.isInteger(picked) && picked === q.answer;
          const pickedLetter = Number.isInteger(picked) ? "ABCD"[picked] || "?" : "Kosong";
          const answerLetter = "ABCD"[q.answer] || "A";
          const verdictText = isOk
            ? `✓ BENAR (Anda: ${pickedLetter} · Kunci: ${answerLetter})`
            : Number.isInteger(picked)
            ? `✗ SALAH (Anda: ${pickedLetter} · Kunci: ${answerLetter})`
            : `⚠ KOSONG (Anda: - · Kunci: ${answerLetter})`;

          const transcriptHtml =
            secNum === 3 && Array.isArray(q.audioLines) && q.audioLines.length
              ? `
                <div class="pdf-transcript-box">
                  <div class="pdf-box-title">📜 Transkrip Listening${q.situation ? ` — ${escapeHtml(q.situation)}` : ""}</div>
                  ${q.audioLines
                    .map(
                      (line) => `
                    <div class="pdf-passage-row">
                      <span class="pdf-passage-num" style="min-width:72px;">${renderJp(line.speaker || "A", showFurigana)}</span>
                      <div style="flex:1;">
                        <div class="pdf-jp">${renderJp(line.jp, showFurigana)}</div>
                        ${showRomaji && line.romaji ? `<div class="pdf-muted"><em>${escapeHtml(line.romaji)}</em></div>` : ""}
                        ${line.id ? `<div class="pdf-muted">${escapeHtml(line.id)}</div>` : ""}
                      </div>
                    </div>`
                    )
                    .join("")}
                </div>
              `
              : secNum === 3 && q.situation
              ? `<div class="pdf-muted" style="margin-bottom:4px;"><strong>Situasi:</strong> ${escapeHtml(q.situation)}</div>`
              : "";

          const passageRefHtml =
            secNum === 4 && (q.passageTitle || hasPassage)
              ? `<div class="pdf-passage-ref">📖 Mengacu ke Bacaan: ${escapeHtml(q.passageTitle || pKey)}</div>`
              : "";

          const optsHtml = (q.options || [])
            .map((o, oi) => {
              const isKey = oi === q.answer;
              const isUserWrong = oi === picked && !isOk;
              const cls = isKey ? "is-correct" : isUserWrong ? "is-wrong" : "";
              const tag = isKey
                ? `<span class="pdf-opt-tag-ok">[✓ KUNCI BENAR]</span>`
                : isUserWrong
                ? `<span class="pdf-opt-tag-wrong">[✗ JAWABAN ANDA]</span>`
                : "";
              const optText = typeof o === "string" ? o : o?.text ?? o?.jp ?? "";
              const optRomaji = typeof o === "object" && o ? o.romaji ?? "" : "";
              const optIdText = typeof o === "object" && o ? o.idText ?? o.id ?? "" : "";
              const exp = Array.isArray(q.optionExplains) ? q.optionExplains[oi] || "" : "";
              return `
                <li class="pdf-opt-item ${cls}">
                  <div class="pdf-jp">
                    <strong>${"ABCD"[oi] || oi + 1}.</strong> ${renderJp(optText, showFurigana)}${showRomaji && optRomaji ? ` <em>(${escapeHtml(optRomaji)})</em>` : ""}${optIdText ? ` — ${escapeHtml(optIdText)}` : ""}${tag}
                  </div>
                  ${exp ? `<div class="pdf-muted">${renderJp(exp, showFurigana)}</div>` : ""}
                </li>
              `;
            })
            .join("");

          const quickText = q.quickAnswer || `Kunci jawaban: ${answerLetter}`;

          parts.push(`
            <article class="pdf-q-card ${isOk ? "is-ok" : "is-bad"}">
              <div class="pdf-q-head">
                <div class="pdf-q-meta">
                  <span class="pdf-level-pill is-${level.toLowerCase()}">[${level}]</span>
                  <span class="pdf-q-badge">#${number} · ${escapeHtml(q.badge || `Seksi ${secNum}`)}${q.bab ? ` · Bab ${escapeHtml(q.bab)}` : ""}</span>
                </div>
                <span class="pdf-q-verdict ${isOk ? "is-ok" : "is-bad"}">${escapeHtml(verdictText)}</span>
              </div>
              ${transcriptHtml}
              ${passageRefHtml}
              <div class="pdf-prompt">${renderPrompt(q.prompt, showFurigana)}</div>
              ${q.promptId ? `<div class="pdf-muted" style="margin-bottom:4px;">🇮🇩 ${escapeHtml(q.promptId)}</div>` : ""}
              <div class="pdf-quick-box"><strong>⚡ Kunci Cepat:</strong> <span class="pdf-jp" style="font-size:9pt;">${renderJp(quickText, showFurigana)}</span></div>
              ${q.explain ? `<div class="pdf-explain">${renderJp(q.explain, showFurigana)}</div>` : ""}
              <ul class="pdf-opt-list">${optsHtml}</ul>
            </article>
          `);
          return parts.join("");
        })
        .join("")
    : `<div class="pdf-summary-box"><strong>🎉 Tidak ada soal yang salah!</strong> Semua soal pada filter ini dijawab benar.</div>`;

  const showLevelBreakdown = scope === "full_a2" || byLevel.N5.total > 0;
  const levelBreakdownHtml = showLevelBreakdown
    ? `
      <section class="pdf-breakdown-box" aria-label="Breakdown Level N5 vs N4">
        <div class="pdf-breakdown-title">📊 Breakdown Level N5 vs N4 (Cakupan JFT A2)</div>
        <div class="pdf-breakdown-grid">
          <div class="pdf-breakdown-item">
            <span class="pdf-level-pill is-n5">[N5]</span>
            <strong>Fondasi N5 (Bab 1–25):</strong>
            ${byLevel.N5.correct}/${byLevel.N5.total} benar (${byLevel.N5.pct}%)
          </div>
          <div class="pdf-breakdown-item">
            <span class="pdf-level-pill is-n4">[N4]</span>
            <strong>Materi N4 (Bab 26–50):</strong>
            ${byLevel.N4.correct}/${byLevel.N4.total} benar (${byLevel.N4.pct}%)
          </div>
        </div>
      </section>
    `
    : "";

  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Pembahasan ${escapeHtml(packTitle)} — ${escapeHtml(scopeLabel)}</title>
  <style>${buildPrintableCss()}</style>
</head>
<body>
  <main class="pdf-doc">
    <header class="pdf-header">
      <div class="pdf-kicker-row">
        <div class="pdf-kicker">Minna no Nihongo N4 · Pembahasan Tryout JFT-Basic A2</div>
        <span class="pdf-scope-badge">${escapeHtml(scopeLabel)}</span>
      </div>
      <h1 class="pdf-title">${escapeHtml(packTitle)} (${filterMode === "wrong" ? `Filter: Soal Salah Saja (${filteredItems.length})` : `Lengkap ${filteredItems.length} Soal`})</h1>
      <div class="pdf-meta-line">
        <span>🎯 Mode: <strong>${escapeHtml(scopeLabel)}</strong></span>
        <span>👤 Peserta: <strong>${escapeHtml(profileName)}</strong></span>
        <span>📅 Dicetak: ${escapeHtml(generatedAt)}</span>
        <span>⏱️ Durasi: ${escapeHtml(formatDurationId(durationSec))}</span>
        <span>📌 Status: ${escapeHtml(finishReason)}</span>
      </div>
    </header>

    <section class="pdf-summary-box">
      <div class="pdf-score-row">
        <div>
          <div class="pdf-muted">Skor Skala JFT-Basic (Ambang Lulus ≥ ${passScore}/250)</div>
          <div class="pdf-score-main">${scaledScore} / 250</div>
        </div>
        <div style="text-align:right;">
          <span class="pdf-status-pill ${passed ? "is-pass" : "is-fail"}">${passed ? "✓ LULUS STANDAR (≥200)" : "✕ BELUM LULUS (<200)"}</span>
          <div class="pdf-muted" style="margin-top:4px;">Benar Total: <strong>${totalCorrect} / ${totalQuestions} (${rawPct}%)</strong></div>
        </div>
      </div>

      <table class="pdf-sec-table" aria-label="Ringkasan 4 Seksi JFT-Basic">
        <thead>
          <tr>
            <th>Seksi</th>
            <th class="is-num">Benar / Total</th>
            <th class="is-num">Akurasi</th>
          </tr>
        </thead>
        <tbody>
          ${sections
            .map(
              (s) => `
            <tr>
              <td><strong>S${s.section}.</strong> ${escapeHtml(s.title)}</td>
              <td class="is-num">${s.correct} / ${s.total}</td>
              <td class="is-num">${s.pct}%</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>

      ${
        weakBabs.length > 0
          ? `
        <div class="pdf-weak-babs">
          <strong>📌 Rekomendasi Bab untuk Diulang:</strong>
          ${weakBabs.map((w) => `<span class="pdf-weak-chip">Bab ${escapeHtml(w.bab)} (${w.wrongCount} salah)</span>`).join("")}
        </div>`
          : ""
      }
    </section>

    ${levelBreakdownHtml}

    ${bodyCardsHtml}

    <footer class="pdf-footer">
      Minna no Nihongo N4 · Simulasi JFT-Basic A2 (${escapeHtml(scopeLabel)}) · Dokumen A4 di-generate otomatis dengan kertas terang (#ffffff).
    </footer>
  </main>
</body>
</html>`;
}

let activeModalEl = null;

function ensureModalStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("jftPdfModalStyles")) return;
  const style = document.createElement("style");
  style.id = "jftPdfModalStyles";
  style.textContent = `
    .jft-pdf-modal {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(15, 23, 42, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .jft-pdf-dialog {
      width: min(1080px, 100%);
      height: min(92vh, 920px);
      background: var(--surface, #ffffff);
      color: var(--ink, #131c2e);
      border: 1px solid var(--border, #d7e0ee);
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.38);
    }
    .jft-pdf-toolbar {
      padding: 12px 16px;
      border-bottom: 1px solid var(--border, #d7e0ee);
      background: var(--surface-soft, #eef2f9);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .jft-pdf-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .jft-pdf-select {
      padding: 7px 10px;
      border-radius: 9px;
      border: 1px solid var(--border, #d7e0ee);
      background: var(--surface, #ffffff);
      color: var(--ink, #131c2e);
      font-size: 13px;
    }
    .jft-pdf-check {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 13px;
      cursor: pointer;
    }
    .jft-pdf-stage {
      flex: 1;
      background: #d1d5db;
      overflow: hidden;
    }
    .jft-pdf-iframe {
      width: 100%;
      height: 100%;
      border: none;
      display: block;
    }
  `;
  document.head.appendChild(style);
}

function onEscKey(ev) {
  if (ev && ev.key === "Escape") closePreviewModal();
}

function closePreviewModal() {
  if (activeModalEl && activeModalEl.parentNode) {
    activeModalEl.parentNode.removeChild(activeModalEl);
  }
  activeModalEl = null;
  if (typeof document !== "undefined") {
    document.removeEventListener("keydown", onEscKey);
  }
}

/**
 * Mencetak dokumen A4 JFT-Basic secara langsung (dari iframe pratinjau atau iframe tersembunyi).
 * @param {object} packOrPayload
 * @param {object} [examResult]
 * @param {Record<string, number>} [answersMap]
 * @param {object} [opts]
 * @returns {boolean}
 */
export function printJftDocument(packOrPayload, examResult, answersMap, opts = {}) {
  if (typeof document === "undefined") return false;

  const normalized = normalizePrintArgs(packOrPayload, examResult, answersMap, opts);
  const existingFrame = normalized.opts?.frame;
  if (existingFrame && existingFrame.contentWindow) {
    existingFrame.contentWindow.focus();
    existingFrame.contentWindow.print();
    return true;
  }

  const html = buildJftPrintableHtml(
    normalized.pack,
    normalized.examResult,
    normalized.answersMap,
    normalized.opts
  );

  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";

  const cleanup = () => {
    setTimeout(() => {
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }, 1000);
  };

  iframe.addEventListener(
    "load",
    () => {
      try {
        const win = iframe.contentWindow;
        if (win) {
          win.addEventListener("afterprint", cleanup, { once: true });
          win.focus();
          win.print();
        }
      } finally {
        cleanup();
      }
    },
    { once: true }
  );

  document.body.appendChild(iframe);
  iframe.srcdoc = html;
  return true;
}

/**
 * Membuka modal pratinjau dokumen PDF A4 dengan filter Semua/Salah Saja,
 * toggle Furigana/Romaji, dan tombol Cetak / Save as PDF.
 * @param {object} pack
 * @param {object} examResult
 * @param {Record<string, number>} answersMap
 * @param {object|string} [opts]
 * @returns {{ close: () => void, element: HTMLElement } | null}
 */
export function openJftPdfPreviewModal(pack, examResult, answersMap, opts = {}) {
  if (typeof document === "undefined") return null;
  closePreviewModal();
  ensureModalStyles();

  const baseOpts = typeof opts === "string" ? { profileName: opts } : { ...(opts || {}) };
  const modalOpts = {
    ...baseOpts,
    filterMode: (baseOpts.filterMode ?? baseOpts.filter) === "wrong" ? "wrong" : "all",
    showFurigana: baseOpts.showFurigana !== false,
    showRomaji: baseOpts.showRomaji !== false,
    profileName: baseOpts.profileName || "Peserta N4"
  };

  const questions = (pack && Array.isArray(pack.questions) ? pack.questions : []);
  const answers = answersMap && typeof answersMap === "object" ? answersMap : {};
  const wrongCount = questions.filter((q, idx) => {
    const picked = answers[resolveQuestionUid(q, idx)];
    return !(Number.isInteger(picked) && picked === q.answer);
  }).length;
  const totalCount = questions.length;

  const modal = document.createElement("div");
  modal.className = "jft-pdf-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Pratinjau Dokumen PDF A4 Pembahasan JFT A2");

  modal.innerHTML = `
    <div class="jft-pdf-dialog">
      <div class="jft-pdf-toolbar">
        <div>
          <strong>📄 Pratinjau PDF Pembahasan A4</strong>
          <span class="jft-muted" style="margin-left:8px;">Pilih <em>Save as PDF</em> · Ukuran Kertas <em>A4</em> pada dialog cetak</span>
        </div>
        <div class="jft-pdf-controls">
          <select id="jftPdfFilterSelect" class="jft-pdf-select" aria-label="Filter soal PDF">
            <option value="all"${modalOpts.filterMode === "all" ? " selected" : ""}>Semua Soal (${totalCount})</option>
            <option value="wrong"${modalOpts.filterMode === "wrong" ? " selected" : ""}>Salah Saja (${wrongCount})</option>
          </select>
          <label class="jft-pdf-check"><input type="checkbox" id="jftPdfChkFurigana"${modalOpts.showFurigana ? " checked" : ""}> Furigana</label>
          <label class="jft-pdf-check"><input type="checkbox" id="jftPdfChkRomaji"${modalOpts.showRomaji ? " checked" : ""}> Romaji</label>
          <button type="button" class="jft-btn jft-btn-primary" id="btnJftPdfPrint">🖨️ Cetak / Save as PDF (A4)</button>
          <button type="button" class="jft-btn" id="btnJftPdfClose">✕ Tutup</button>
        </div>
      </div>
      <div class="jft-pdf-stage">
        <iframe id="jftPdfPreviewFrame" class="jft-pdf-iframe" title="Pratinjau Dokumen A4"></iframe>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  activeModalEl = modal;

  const frame = modal.querySelector("#jftPdfPreviewFrame");
  const refreshFrame = () => {
    if (!frame) return;
    frame.srcdoc = buildJftPrintableHtml(pack, examResult, answers, modalOpts);
  };
  refreshFrame();

  const selFilter = modal.querySelector("#jftPdfFilterSelect");
  const chkFuri = modal.querySelector("#jftPdfChkFurigana");
  const chkRoma = modal.querySelector("#jftPdfChkRomaji");
  const btnPrint = modal.querySelector("#btnJftPdfPrint");
  const btnClose = modal.querySelector("#btnJftPdfClose");

  selFilter?.addEventListener("change", () => {
    modalOpts.filterMode = selFilter.value === "wrong" ? "wrong" : "all";
    refreshFrame();
  });
  chkFuri?.addEventListener("change", () => {
    modalOpts.showFurigana = chkFuri.checked;
    refreshFrame();
  });
  chkRoma?.addEventListener("change", () => {
    modalOpts.showRomaji = chkRoma.checked;
    refreshFrame();
  });
  btnPrint?.addEventListener("click", () => {
    printJftDocument(pack, examResult, answers, { ...modalOpts, frame });
  });
  btnClose?.addEventListener("click", closePreviewModal);
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) closePreviewModal();
  });
  document.addEventListener("keydown", onEscKey);

  return { close: closePreviewModal, element: modal };
}
