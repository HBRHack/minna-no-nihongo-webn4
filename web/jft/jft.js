/**
 * JFT-Basic A2 · N4 Tryout (Ruang Ujian Terisolasi · 2 Mode: Full A2 [N5+N4] & Only N4)
 * Tahap 1: Pre-Flight & Draft Resume
 * Tahap 2: Audio Gate Wajib (ja-JP)
 * Tahap 3: CAT 4 Seksi (60:00 · Kunci Seksi 1-Arah · Listening maks 2×/soal · Auto-Save Draft)
 * Tahap 4: Skoring 10–250 (Lulus >= 200), Breakdown N5 vs N4, Pembahasan & PDF A4
 */

import { STORAGE_KEYS } from "../core/config.js";
import { detectDeviceProfile } from "../core/device.js";
import { escapeHtml, renderFuriganaHtml, stripFuriganaForTts } from "../core/furigana.js";
import {
  incrementSeenCount,
  loadPrefs,
  loadProfileStore,
  loadTheme,
  persistProfileStore,
  persistTheme,
  recordProfileHistory
} from "../core/store.js";
import {
  assessAudioSupport,
  computeSafetyTimeoutMs,
  KAIWA_TIMING,
  resolveJapaneseVoice
} from "../core/voice-router.js";
import { openJftPdfPreviewModal, printJftDocument } from "./jft-pdf.js";
import {
  assembleJftExam,
  buildJftN4Pools,
  JFT_PACK_PRESETS,
  JFT_SCOPE_META,
  JFT_SECTION_BLUEPRINT,
  loadN5JftPack
} from "./jft-sampler.js";

export const JFT_TOTAL_SECONDS = 3600;
export const JFT_LISTENING_MAX_PLAYS = 2;
export const JFT_PASS_SCORE = 200;
export const JFT_MIN_SCORE = 10;
export const JFT_MAX_SCORE = 250;

/**
 * Menentukan apakah perangkat & lebar viewport diizinkan masuk ruang CAT Desktop.
 */
export function isJftDesktopAllowed(deviceInfo, viewportWidth) {
  if (deviceInfo && deviceInfo.isHardPhone) return false;
  const width = Number(viewportWidth);
  if (Number.isFinite(width) && width > 0 && width < 760) return false;
  return true;
}

/**
 * Validasi gerbang masuk Tahap 2 (Audio Gate).
 */
export function canEnterAudioGate(st) {
  if (!st || !st.selectedPackId || st.packLocked !== true) return false;
  if (st.assembledPack !== undefined && st.assembledPack !== null) {
    return Boolean(st.assembledPack.validation && st.assembledPack.validation.valid);
  }
  return true;
}

/**
 * Validasi gerbang masuk Tahap 3 (Ujian CAT).
 */
export function canStartJftExam(st) {
  return Boolean(canEnterAudioGate(st) && st && st.audioTested === true && st.audioConfirmed === true);
}

/**
 * Memformat detik menjadi MM:SS.
 */
export function formatJftClock(totalSec) {
  const s = Math.max(0, Math.floor(Number(totalSec) || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

/**
 * Mengecek kuota putar soal Listening Seksi 3 (maks 2×/soal).
 */
export function canPlayListeningQuestion(playsMap, uid, maxPlays = JFT_LISTENING_MAX_PLAYS) {
  if (!uid) return false;
  const used = Number(playsMap && playsMap[uid]) || 0;
  return used < Math.max(1, Number(maxPlays) || JFT_LISTENING_MAX_PLAYS);
}

/**
 * Aturan CAT satu arah: hanya boleh melompat ke soal dalam seksi aktif.
 */
export function canNavigateToQuestion(targetSection, activeSection) {
  return Number(targetSection) === Number(activeSection);
}

function resolveQuestionLevel(q) {
  const raw = String(q?.level || q?.sourceLevel || "").trim().toUpperCase();
  if (raw === "N5" || raw === "N4") return raw;
  const bab = Number(q?.bab);
  if (Number.isFinite(bab) && bab >= 1 && bab <= 25) return "N5";
  return "N4";
}

/**
 * Menghitung skor skala JFT 10–250 (ambang >= 200), rincian 4 seksi,
 * breakdown level N5 vs N4, serta bab terlemah (Bab 1–50).
 */
export function computeJftScore(questions, answersMap) {
  const list = Array.isArray(questions) ? questions : [];
  const ans = answersMap && typeof answersMap === "object" ? answersMap : {};

  const sectionsWithRatio = JFT_SECTION_BLUEPRINT.map((bp) => {
    const qs = list.filter((q) => Number(q && q.section) === bp.section);
    const correct = qs.filter((q) => Number.isInteger(ans[q.uid]) && ans[q.uid] === q.answer).length;
    const total = qs.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return {
      section: bp.section,
      key: bp.key,
      jpTitle: bp.jpTitle,
      title: bp.title,
      correct,
      total,
      pct,
      ratio: total > 0 ? correct / total : 0
    };
  });

  const activeSecs = sectionsWithRatio.filter((s) => s.total > 0);
  const avgRatio =
    activeSecs.length > 0
      ? activeSecs.reduce((sum, s) => sum + s.ratio, 0) / activeSecs.length
      : 0;
  const scaledScore = Math.max(
    JFT_MIN_SCORE,
    Math.min(JFT_MAX_SCORE, Math.round(JFT_MIN_SCORE + avgRatio * (JFT_MAX_SCORE - JFT_MIN_SCORE)))
  );
  const passed = scaledScore >= JFT_PASS_SCORE;
  const totalCorrect = sectionsWithRatio.reduce((sum, s) => sum + s.correct, 0);
  const totalQuestions = sectionsWithRatio.reduce((sum, s) => sum + s.total, 0);
  const rawPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const byLevel = {
    N5: { correct: 0, total: 0, pct: 0 },
    N4: { correct: 0, total: 0, pct: 0 }
  };
  const babStats = new Map();

  list.forEach((q) => {
    if (!q) return;
    const lvl = resolveQuestionLevel(q);
    const isOk = Number.isInteger(ans[q.uid]) && ans[q.uid] === q.answer;
    byLevel[lvl].total += 1;
    if (isOk) byLevel[lvl].correct += 1;

    const b = Number(q.bab);
    if (Number.isInteger(b) && b >= 1 && b <= 50) {
      const rec = babStats.get(b) || {
        bab: b,
        level: b <= 25 ? "N5" : "N4",
        wrongCount: 0,
        totalCount: 0
      };
      rec.totalCount += 1;
      if (!isOk) rec.wrongCount += 1;
      babStats.set(b, rec);
    }
  });

  byLevel.N5.pct = byLevel.N5.total > 0 ? Math.round((byLevel.N5.correct / byLevel.N5.total) * 100) : 0;
  byLevel.N4.pct = byLevel.N4.total > 0 ? Math.round((byLevel.N4.correct / byLevel.N4.total) * 100) : 0;

  const weakBabs = [...babStats.values()]
    .filter((x) => x.wrongCount > 0)
    .sort((a, b) => b.wrongCount - a.wrongCount || a.bab - b.bab)
    .slice(0, 5);

  return {
    scaledScore,
    passed,
    passScore: JFT_PASS_SCORE,
    totalCorrect,
    totalQuestions,
    rawPct,
    sections: sectionsWithRatio.map(({ ratio, ...rest }) => rest),
    byLevel,
    weakBabs
  };
}

function sanitizeAnswersMap(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [uid, val] of Object.entries(raw)) {
    if (uid && Number.isInteger(val) && val >= 0 && val <= 3) {
      out[uid] = val;
    }
  }
  return out;
}

function sanitizePlaysMap(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [uid, val] of Object.entries(raw)) {
    const n = Math.floor(Number(val));
    if (uid && Number.isFinite(n) && n >= 0) {
      out[uid] = n;
    }
  }
  return out;
}

function sanitizeFlaggedArray(raw) {
  const src = raw instanceof Set ? [...raw] : Array.isArray(raw) ? raw : [];
  const seen = new Set();
  const out = [];
  for (const uid of src) {
    const clean = typeof uid === "string" ? uid.trim() : "";
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  }
  return out;
}

/**
 * Serialisasi state ujian CAT ke JSON draft (`version === 1`) untuk `mnn_n4_jft_draft_v1`.
 */
export function serializeJftDraft(draftState) {
  if (
    !draftState ||
    !draftState.assembledPack ||
    !Array.isArray(draftState.assembledPack.questions) ||
    draftState.assembledPack.questions.length === 0
  ) {
    return "";
  }

  const scope =
    (draftState.scope || draftState.assembledPack.scope) === "n4_only" ? "n4_only" : "full_a2";
  const packId = String(
    draftState.packId || draftState.selectedPackId || draftState.assembledPack.packId || "pack_1"
  );
  const activeSecNum = Math.floor(Number(draftState.activeSection));
  const activeSection = activeSecNum >= 1 && activeSecNum <= 4 ? activeSecNum : 1;
  const qs = draftState.assembledPack.questions;
  const fallbackQ = qs.find((q) => Number(q.section) === activeSection) || qs[0];
  const rawUid = typeof draftState.activeUid === "string" ? draftState.activeUid : "";
  const activeUid = qs.some((q) => q && q.uid === rawUid) ? rawUid : fallbackQ.uid;

  const remNum = Math.floor(Number(draftState.remainingSec));
  const remainingSec = Number.isFinite(remNum)
    ? Math.max(0, Math.min(JFT_TOTAL_SECONDS, remNum))
    : JFT_TOTAL_SECONDS;

  return JSON.stringify({
    version: 1,
    savedAt: Date.now(),
    scope,
    packId,
    assembledPack: draftState.assembledPack,
    activeSection,
    activeUid,
    answers: sanitizeAnswersMap(draftState.answers),
    flagged: sanitizeFlaggedArray(draftState.flagged),
    listeningPlays: sanitizePlaysMap(draftState.listeningPlays),
    remainingSec,
    startedAt: Number(draftState.startedAt) || Date.now(),
    audioTested: Boolean(draftState.audioTested),
    audioConfirmed: Boolean(draftState.audioConfirmed)
  });
}

/**
 * Memulihkan dan memvalidasi draft JSON ujian CAT (`version === 1`).
 */
export function deserializeJftDraft(rawStr) {
  if (!rawStr) return null;
  try {
    const d = typeof rawStr === "string" ? JSON.parse(rawStr) : rawStr;
    if (!d || typeof d !== "object" || d.version !== 1) return null;
    if (
      !d.assembledPack ||
      typeof d.assembledPack !== "object" ||
      !Array.isArray(d.assembledPack.questions) ||
      d.assembledPack.questions.length === 0
    ) {
      return null;
    }

    const qs = d.assembledPack.questions;
    const scope = (d.scope || d.assembledPack.scope) === "n4_only" ? "n4_only" : "full_a2";
    const packId = String(d.packId || d.assembledPack.packId || "pack_1");
    const secNum = Math.floor(Number(d.activeSection));
    const activeSection = secNum >= 1 && secNum <= 4 ? secNum : 1;
    const fallbackQ = qs.find((q) => Number(q.section) === activeSection) || qs[0];
    const activeUid =
      typeof d.activeUid === "string" && qs.some((q) => q && q.uid === d.activeUid)
        ? d.activeUid
        : fallbackQ.uid;

    const remNum = Math.floor(Number(d.remainingSec));
    const remainingSec = Number.isFinite(remNum)
      ? Math.max(0, Math.min(JFT_TOTAL_SECONDS, remNum))
      : JFT_TOTAL_SECONDS;

    return {
      version: 1,
      savedAt: Number(d.savedAt) || Date.now(),
      scope,
      packId,
      assembledPack: d.assembledPack,
      activeSection,
      activeUid,
      answers: sanitizeAnswersMap(d.answers),
      flagged: sanitizeFlaggedArray(d.flagged),
      listeningPlays: sanitizePlaysMap(d.listeningPlays),
      remainingSec,
      startedAt: Number(d.startedAt) || Date.now(),
      audioTested: Boolean(d.audioTested),
      audioConfirmed: Boolean(d.audioConfirmed)
    };
  } catch {
    return null;
  }
}

// ===== RUNTIME BROWSER (GUARDED FOR NODE IMPORT) =====
if (typeof document !== "undefined" && typeof window !== "undefined") {
  const esc = (val) => escapeHtml(val);
  const formatJpHtml = (val) => renderFuriganaHtml(val);

  function stripFuriganaPreserveLines(raw) {
    const text = String(raw ?? "");
    if (!text) return "";
    return text
      .split(/\r?\n/)
      .map((line) => stripFuriganaForTts(line))
      .join("\n");
  }

  function renderPromptHtml(raw, showFurigana = true) {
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
          if (!m) return `<div>${renderFuriganaHtml(line)}</div>`;
          const spk = m[1] === "Ａ" ? "A" : m[1] === "Ｂ" ? "B" : m[1];
          return `<div class="jft-conv-turn"><span class="jft-conv-speaker">${esc(spk)}</span><span>${renderFuriganaHtml(m[2])}</span></div>`;
        })
        .join("");
      return `<div class="jft-conv-block">${inner}</div>`;
    }
    return renderFuriganaHtml(text);
  }

  const state = {
    phase: "select_pack", // "select_pack" | "audio_gate" | "exam" | "result"
    scope: "full_a2", // "full_a2" (default) | "n4_only"
    selectedPackId: "pack_1",
    packLocked: false,
    lockedPackSnapshot: null,
    assembledPack: null,
    isAssemblingPack: false,
    packAssembleError: "",
    resumingFromDraft: false,
    audioTested: false,
    audioConfirmed: false,
    audioIssueReported: false,
    audioPlaying: false,
    audioStatusText: "",
    theme: "dark",
    // CAT runtime
    activeSection: 1,
    activeUid: "",
    answers: {},
    flagged: new Set(),
    listeningPlays: {},
    remainingSec: JFT_TOTAL_SECONDS,
    startedAt: 0,
    pendingLockConfirm: false,
    examResult: null,
    reviewFilter: "all", // "all" | "wrong" | "sec1".."sec4" | "n5" | "n4"
    savedBanner: ""
  };

  let speakToken = 0;
  let safetyTimer = null;
  let watchdogTimer = null;
  let speakDelayTimer = null;
  let gapTimer = null;
  let queueTimer = null;
  let examIntervalId = null;

  function clearAudioTimers() {
    if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    if (watchdogTimer) { clearTimeout(watchdogTimer); watchdogTimer = null; }
    if (speakDelayTimer) { clearTimeout(speakDelayTimer); speakDelayTimer = null; }
    if (gapTimer) { clearTimeout(gapTimer); gapTimer = null; }
    if (queueTimer) { clearTimeout(queueTimer); queueTimer = null; }
  }

  function stopExamTimer() {
    if (examIntervalId) {
      clearInterval(examIntervalId);
      examIntervalId = null;
    }
  }

  function stopJftAudio() {
    speakToken += 1;
    clearAudioTimers();
    state.audioPlaying = false;
    if ("speechSynthesis" in window && window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function getActiveProfile() {
    const store = loadProfileStore(window.localStorage);
    return store.profiles[store.activeId] || Object.values(store.profiles)[0] || null;
  }

  function readActiveProfileName() {
    const prof = getActiveProfile();
    return (prof && prof.name) || "Belajar N4";
  }

  function readProfileJftSeenCounts() {
    const prof = getActiveProfile();
    const sc = prof && prof.jftSeenCounts;
    return sc && typeof sc === "object" && !Array.isArray(sc) ? sc : {};
  }

  function readWindowPools() {
    return {
      kotobaByBab: window.MNN_N4_KOTOBA || {},
      kanjiList: window.MNN_N4_KANJI || [],
      bankByBab: window.MNN_N4_BANK || {},
      kaiwaBookQuiz: window.MNN_N4_KAIWA_QUIZ || {},
      kaiwaSituasi: window.MNN_N4_KAIWA_SITUASI || [],
      kaiwaCasualExtra: window.MNN_N4_KAIWA_CASUAL_EXTRA || [],
      choukaiByBab: window.MNN_N4_CHOUKAI || {},
      dokkaiByBab: window.MNN_N4_DOKKAI || {}
    };
  }

  function saveDraftNow() {
    if (state.phase !== "exam" || !state.assembledPack) return;
    try {
      const payload = serializeJftDraft({
        scope: state.scope,
        packId: state.selectedPackId,
        assembledPack: state.assembledPack,
        activeSection: state.activeSection,
        activeUid: state.activeUid,
        answers: state.answers,
        flagged: state.flagged,
        listeningPlays: state.listeningPlays,
        remainingSec: state.remainingSec,
        startedAt: state.startedAt,
        audioTested: state.audioTested,
        audioConfirmed: state.audioConfirmed
      });
      if (payload) {
        window.localStorage.setItem(STORAGE_KEYS.JFT_DRAFT, payload);
      }
    } catch {
      // Abaikan jika storage diblokir/penuh
    }
  }

  function clearSavedDraft() {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.JFT_DRAFT);
    } catch {}
  }

  function readSavedDraft() {
    try {
      return deserializeJftDraft(window.localStorage.getItem(STORAGE_KEYS.JFT_DRAFT));
    } catch {
      return null;
    }
  }

  function persistJftResultToProfile(pack, score, durationSec, finishReason) {
    try {
      const store = loadProfileStore(window.localStorage);
      const prof = store.profiles[store.activeId] || Object.values(store.profiles)[0];
      if (!prof) return { ok: false, message: "Profil aktif tidak ditemukan." };

      if (!Array.isArray(prof.jftHistory)) prof.jftHistory = [];
      if (!prof.jftSeenCounts || typeof prof.jftSeenCounts !== "object") prof.jftSeenCounts = {};

      (pack && Array.isArray(pack.questions) ? pack.questions : []).forEach((q) => {
        if (q && q.sourceId) {
          incrementSeenCount(prof.jftSeenCounts, q.sourceId);
        }
      });

      const scope = pack.scope === "n4_only" ? "n4_only" : "full_a2";
      const scopeLabel = pack.scopeLabel || JFT_SCOPE_META[scope].title;

      prof.jftHistory.unshift({
        id: `jft_${Date.now()}`,
        ts: Date.now(),
        scope,
        scopeLabel,
        packId: pack.packId,
        packTitle: pack.packTitle,
        scaledScore: score.scaledScore,
        passed: score.passed,
        totalCorrect: score.totalCorrect,
        totalQuestions: score.totalQuestions,
        rawPct: score.rawPct,
        durationSec,
        finishReason,
        sections: score.sections,
        byLevel: score.byLevel
      });
      if (prof.jftHistory.length > 100) {
        prof.jftHistory = prof.jftHistory.slice(0, 100);
      }

      recordProfileHistory(prof, {
        kind: "jft_to",
        scope,
        label: `JFT A2 (${JFT_SCOPE_META[scope].shortLabel} · ${pack.packTitle}) — Skor ${score.scaledScore}/250`,
        correct: score.totalCorrect,
        total: score.totalQuestions,
        pct: Math.round((score.scaledScore / JFT_MAX_SCORE) * 100)
      });

      return persistProfileStore(window.localStorage, store);
    } catch {
      return { ok: false, message: "Gagal menulis hasil ujian ke localStorage." };
    }
  }

  function applyTheme(nextTheme) {
    state.theme = nextTheme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.querySelector?.('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#141923" : "#f6f4ef");
    persistTheme(window.localStorage, state.theme);
    const btn = document.getElementById("btnJftTheme");
    if (btn) {
      btn.setAttribute("aria-pressed", state.theme === "dark" ? "true" : "false");
      btn.textContent = state.theme === "dark" ? "🌙 Gelap" : "☀️ Terang";
    }
  }

  function syncTopChrome(desktopAllowed) {
    const badge = document.getElementById("jftProfileBadge");
    if (badge) badge.textContent = `👤 Profil: ${readActiveProfileName()}`;
    const exitLink = document.getElementById("jftExitLink");
    if (exitLink) {
      const locked = desktopAllowed && state.phase === "exam";
      exitLink.hidden = locked;
      exitLink.setAttribute("aria-hidden", locked ? "true" : "false");
    }
  }

  function formatPackSummaryText(pack) {
    if (!pack || !pack.summary) return "51 soal (15 + 12 + 12 + 12)";
    const s = pack.summary.bySection || {};
    const lvl = pack.summary.byLevel || {};
    const lvlTag =
      pack.scope === "full_a2"
        ? `N5 ${lvl.N5 || 0} + N4 ${lvl.N4 || 0}`
        : `100% N4 (${lvl.N4 || 0})`;
    return `${pack.summary.total || 51} soal · ${s[1] || 0}+${s[2] || 0}+${s[3] || 0}+${s[4] || 0} · ${lvlTag}`;
  }

  function renderStepperHtml() {
    const s1 = state.phase === "select_pack" ? "is-active" : "is-done";
    const s2 =
      state.phase === "audio_gate"
        ? "is-active"
        : state.phase === "exam" || state.phase === "result"
        ? "is-done"
        : "";
    const s3 = state.phase === "exam" ? "is-active" : state.phase === "result" ? "is-done" : "";
    const s4 = state.phase === "result" ? "is-active" : "";
    return `
      <div class="jft-stepper" aria-label="Tahapan Tryout JFT-Basic A2">
        <div class="jft-step ${s1}">1. Pre-Flight &amp; Cakupan</div>
        <div class="jft-step ${s2}">2. Tes Audio Wajib (ja-JP)</div>
        <div class="jft-step ${s3}">3. CAT 4 Seksi (60:00)</div>
        <div class="jft-step ${s4}">4. Skor 10–250 &amp; PDF A4</div>
      </div>
    `;
  }

  function renderMobileGuard(deviceInfo) {
    const reason =
      deviceInfo && deviceInfo.isHardPhone
        ? "Perangkat terdeteksi sebagai ponsel (HP)."
        : "Lebar layar terlalu sempit (< 760px) untuk ruang ujian CAT 4 seksi.";
    return `
      <section class="jft-card">
        <span class="jft-pill is-accent">🖥️ Khusus Desktop / Layar Lebar</span>
        <h1 style="margin-top:12px;">Ruang Tryout JFT-Basic A2 Khusus Desktop</h1>
        <p class="jft-muted">
          ${esc(reason)} Simulasi JFT-Basic A2 dirancang untuk layar lebar (PC / Laptop / Tablet lanskap ≥ 760px) agar navigasi 4 seksi, bacaan panjang Seksi 4, dan pembahasan PDF A4 terbaca nyaman tanpa distraksi.
        </p>
        <div class="jft-banner is-warn">
          <strong>Info:</strong> Untuk belajar dan ujian lewat HP, gunakan <strong>Mode Mobile N4</strong> beserta fitur <strong>🎓 Ujian Akhir N4 Mobile</strong>.
        </div>
        <div class="jft-actions">
          <a class="jft-btn jft-btn-primary" href="../mobile/">📱 Buka Mode Mobile N4</a>
          <a class="jft-btn" href="../?mode=desktop#/">🖥️ Buka Studio Desktop (jika di Tablet/PC)</a>
        </div>
      </section>
    `;
  }

  function renderSelectPackStage() {
    const scopeMeta = JFT_SCOPE_META[state.scope] || JFT_SCOPE_META.full_a2;
    const activePack = JFT_PACK_PRESETS.find((p) => p.id === state.selectedPackId) || JFT_PACK_PRESETS[0];
    const totalCount = JFT_SECTION_BLUEPRINT.reduce((acc, s) => acc + s.count, 0);
    const savedDraft = readSavedDraft();
    const seenMap = readProfileJftSeenCounts();
    const seenCountTotal = Object.keys(seenMap).length;

    const draftScopeMeta = savedDraft
      ? JFT_SCOPE_META[savedDraft.scope] || JFT_SCOPE_META.full_a2
      : null;
    const draftAnsweredCount = savedDraft
      ? Object.keys(savedDraft.answers || {}).length
      : 0;
    const draftTotalQs = savedDraft
      ? (savedDraft.assembledPack?.questions || []).length
      : 51;

    return `
      ${renderStepperHtml()}

      ${savedDraft ? `
        <section class="jft-card" style="border-color: var(--accent);">
          <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:8px;">
            <span class="jft-pill is-accent">💾 Draft Ujian Tersimpan</span>
            <span class="jft-pill">⏱️ Sisa Waktu: ${formatJftClock(savedDraft.remainingSec)}</span>
          </div>
          <h2 style="margin-bottom:6px;">Lanjutkan Simulasi yang Belum Selesai?</h2>
          <p class="jft-muted" style="margin:0 0 12px;">
            Mode <strong>${esc(draftScopeMeta.title)}</strong> · ${esc(savedDraft.assembledPack?.packTitle || savedDraft.packId)} ·
            Seksi ${savedDraft.activeSection} · Terjawab <strong>${draftAnsweredCount} / ${draftTotalQs}</strong> soal.
          </p>
          <div class="jft-actions" style="margin-top:0;">
            <button type="button" class="jft-btn jft-btn-primary" id="btnJftResumeDraft">▶ Lanjutkan Ujian Tersimpan</button>
            <button type="button" class="jft-btn jft-btn-danger" id="btnJftDiscardDraft">🗑️ Buang Draft</button>
          </div>
        </section>
      ` : ""}

      <section class="jft-card">
        <div class="jft-top-actions" style="margin-bottom:10px;">
          <span class="jft-pill is-accent">🛡️ Ruang Simulasi Terisolasi · Tahap 1 Pre-Flight</span>
          <span class="jft-pill">Total ${totalCount} Soal · 60 Menit</span>
        </div>
        <h1>Pilih Cakupan &amp; Paket Soal Tryout JFT-Basic A2</h1>
        <p class="jft-muted">
          Halaman ini terpisah total dari sidebar materi Bab 26–50 agar fokus murni simulasi ujian. Pilih mode cakupan dan paket di bawah sebelum mengunci soal.
        </p>

        <h3 style="margin:18px 0 6px;">1. Pilih Mode Cakupan Soal</h3>
        <div class="jft-mode-grid" role="radiogroup" aria-label="Mode Cakupan Soal JFT">
          ${Object.values(JFT_SCOPE_META)
            .map((m) => {
              const sel = state.scope === m.id;
              return `
                <button type="button" class="jft-pack-card ${sel ? "is-selected" : ""}" data-jft-scope="${esc(m.id)}" role="radio" aria-checked="${sel ? "true" : "false"}">
                  <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:6px;">
                    <span class="jft-pack-title">${esc(m.title)}</span>
                    <span class="jft-pill ${sel ? "is-accent" : ""}">${esc(m.shortLabel)}</span>
                  </div>
                  <div class="jft-pack-desc">${esc(m.subtitle)}</div>
                </button>
              `;
            })
            .join("")}
        </div>

        <h3 style="margin:18px 0 6px;">2. Struktur 4 Seksi (${esc(scopeMeta.shortLabel)} · ${totalCount} Soal · 60 Menit)</h3>
        <div class="jft-blueprint-grid">
          ${JFT_SECTION_BLUEPRINT.map((sec) => {
            const cfg = state.scope === "full_a2" ? sec.fullA2 : sec.n4Only;
            let detailLine = "";
            if (sec.section === 4) {
              detailLine =
                state.scope === "full_a2"
                  ? `${sec.count} soal (${cfg.n5Passages} bacaan N5 + ${cfg.n4Passages} bacaan N4)`
                  : `${sec.count} soal (${cfg.n4Passages} bacaan N4)`;
            } else if (state.scope === "full_a2") {
              detailLine = `${sec.count} soal (${cfg.n5} N5 + ${cfg.n4} N4)${sec.section === 3 ? " · maks 2×" : ""}`;
            } else {
              detailLine = `${sec.count} soal (100% N4)${sec.section === 3 ? " · maks 2×" : ""}`;
            }
            return `
              <div class="jft-sec-box">
                <strong>Seksi ${sec.section}: ${esc(sec.jpTitle)}</strong>
                <span>${esc(sec.title)}</span>
                <span>${esc(detailLine)}</span>
              </div>
            `;
          }).join("")}
        </div>

        <h3 style="margin:18px 0 6px;">3. Pilih Paket Simulasi</h3>
        <div class="jft-pack-grid" role="radiogroup" aria-label="Pilih paket tryout JFT A2">
          ${JFT_PACK_PRESETS.map((p) => {
            const sel = p.id === state.selectedPackId;
            const badgeText = p.id === "smart_rare" ? `Adaptif · ${seenCountTotal} pernah keluar` : p.badge;
            return `
              <button type="button" class="jft-pack-card ${sel ? "is-selected" : ""}" data-jft-pack="${esc(p.id)}" role="radio" aria-checked="${sel ? "true" : "false"}">
                <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:6px;">
                  <span class="jft-pack-title">${esc(p.title)}</span>
                  <span class="jft-pill ${sel ? "is-accent" : ""}">${esc(badgeText)}</span>
                </div>
                <div class="jft-pack-desc">${esc(p.desc)}</div>
              </button>
            `;
          }).join("")}
        </div>

        <div class="jft-banner is-warn">
          <strong>Pilihan aktif:</strong> ${esc(scopeMeta.title)} · ${esc(activePack.title)}.
          Mengunci paket ini akan merakit 51 soal (${state.scope === "full_a2" ? "memuat paket N5 + pool N4" : "100% pool N4 Bab 26–50"}) lalu masuk ke <strong>Tahap 2 (Tes Audio Wajib)</strong>.
        </div>

        ${state.packAssembleError ? `
          <div class="jft-banner is-danger" role="alert">
            <strong>⚠️ Gagal merakit paket soal:</strong> ${esc(state.packAssembleError)}
          </div>
        ` : ""}

        <div class="jft-actions-row">
          <a class="jft-btn" href="../#/">← Kembali ke Studio Materi N4</a>
          <button type="button" class="jft-btn jft-btn-primary" id="btnLockJftPack" ${state.isAssemblingPack ? "disabled" : ""}>
            ${state.isAssemblingPack ? "⏳ Merakit 51 Soal..." : `📦 Ambil &amp; Kunci Paket (${esc(scopeMeta.shortLabel)}) →`}
          </button>
        </div>
      </section>
    `;
  }

  function renderAudioGateStage() {
    const support = assessAudioSupport(window);
    const pack = state.lockedPackSnapshot || JFT_PACK_PRESETS[0];
    const scopeMeta = JFT_SCOPE_META[state.scope] || JFT_SCOPE_META.full_a2;
    const toneClass =
      support.tone === "danger" || support.status === "no_jp_voice"
        ? "is-danger"
        : support.tone === "ok"
        ? "is-ok"
        : "is-warn";

    return `
      ${renderStepperHtml()}
      <section class="jft-card">
        <div class="jft-top-actions" style="margin-bottom:10px;">
          <span class="jft-pill is-ok">✓ Paket Terkunci: ${esc(pack.title)}</span>
          <span class="jft-pill">${esc(scopeMeta.shortLabel)}</span>
          ${state.assembledPack ? `<span class="jft-pill">${esc(formatPackSummaryText(state.assembledPack))}</span>` : ""}
          <span class="jft-pill is-accent">Tahap 2 · Gerbang Audio Wajib</span>
        </div>
        <h1>🎧 Peringatan &amp; Tes Audio Sebelum Memulai Ujian</h1>
        <p class="jft-muted">
          Seksi 3 (Listening Comprehension · 12 soal) diputar <strong>tanpa transkrip</strong> dengan batas putar maksimal <strong>2× per soal</strong>. Selama ujian berlangsung, indikator level N5/N4 disembunyikan dan Anda tidak dapat kembali ke seksi sebelumnya.
        </p>

        <div class="jft-banner ${toneClass}" role="status">
          <strong>${esc(support.title)}</strong><br>
          <span>${esc(support.message)}</span>
        </div>

        ${(!support.canPlay || support.status === "no_jp_voice" || state.audioIssueReported) ? `
          <div class="jft-banner is-danger" role="alert">
            <strong>⚠️ Audio Belum Siap / Bermasalah:</strong>
            <ul style="margin:6px 0 0 18px; padding:0;">
              <li>Pastikan volume perangkat aktif dan tab browser tidak dalam mode bisu (<em>muted</em>).</li>
              <li>Pastikan paket suara Bahasa Jepang (<code>ja-JP</code>) aktif di OS/browser (Chrome / Edge / Safari).</li>
              <li>Jika tetap hening, hentikan di sini dan perbaiki audio perangkat sebelum memulai Listening.</li>
            </ul>
          </div>
        ` : ""}

        <div class="jft-actions">
          <button type="button" class="jft-btn jft-btn-primary" id="btnJftTestAudio" ${!support.supported ? "disabled" : ""}>
            ${state.audioPlaying ? "🔊 Memutar Contoh Suara..." : "🔊 Tes Suara Ujian Sekarang"}
          </button>
          <button type="button" class="jft-btn" id="btnJftChangePack">← Ganti Mode / Paket</button>
        </div>

        <p class="jft-muted" id="jftAudioStatusMsg" style="margin-top:10px;">
          ${esc(state.audioStatusText || "Klik tombol Tes Suara Ujian Sekarang untuk memutar kalimat contoh: 「こんにちは。テストの音[おと]が 聞[き]こえますか。」")}
        </p>

        ${state.audioTested ? `
          <div class="jft-actions">
            <button type="button" class="jft-btn jft-btn-ok" id="btnJftConfirmAudioOk">
              ${state.resumingFromDraft
                ? `✓ Suara Terdengar Jelas → Lanjutkan Ujian (${formatJftClock(state.remainingSec)})`
                : "✓ Suara Terdengar Jelas → Mulai Ujian (60:00)"}
            </button>
            <button type="button" class="jft-btn jft-btn-danger" id="btnJftConfirmAudioFail">✕ Tidak Bunyi / Bermasalah</button>
          </div>
        ` : ""}
      </section>
    `;
  }

  function startExamInterval() {
    stopExamTimer();
    examIntervalId = setInterval(() => {
      if (state.phase !== "exam") {
        stopExamTimer();
        return;
      }
      state.remainingSec = Math.max(0, state.remainingSec - 1);
      const clockEl = document.getElementById("jftClockBadge");
      if (clockEl) {
        clockEl.textContent = `⏱️ ${formatJftClock(state.remainingSec)}`;
        clockEl.classList.toggle("is-warn", state.remainingSec <= 600 && state.remainingSec > 300);
        clockEl.classList.toggle("is-danger", state.remainingSec <= 300);
      }
      if (state.remainingSec > 0 && state.remainingSec % 5 === 0) {
        saveDraftNow();
      }
      if (state.remainingSec <= 0) {
        finishJftExam("Waktu 60 menit habis");
      }
    }, 1000);
  }

  function startJftExamSession() {
    const pack = state.assembledPack;
    if (!pack || !Array.isArray(pack.questions) || !pack.questions.length) return;
    stopJftAudio();
    stopExamTimer();
    state.phase = "exam";
    if (!state.resumingFromDraft) {
      state.activeSection = 1;
      const firstQ = pack.questions.find((q) => Number(q.section) === 1) || pack.questions[0];
      state.activeUid = firstQ.uid;
      state.answers = {};
      state.flagged = new Set();
      state.listeningPlays = {};
      state.remainingSec = JFT_TOTAL_SECONDS;
      state.startedAt = Date.now();
    }
    state.resumingFromDraft = false;
    state.pendingLockConfirm = false;
    state.examResult = null;
    state.reviewFilter = "all";
    state.savedBanner = "";

    saveDraftNow();
    startExamInterval();
    render();
  }

  function finishJftExam(reason = "Diselesaikan peserta") {
    if (state.phase !== "exam") return;
    stopJftAudio();
    stopExamTimer();
    clearSavedDraft();

    const pack = state.assembledPack;
    const qs = (pack && pack.questions) || [];
    const score = computeJftScore(qs, state.answers);
    const durationSec = Math.min(
      JFT_TOTAL_SECONDS,
      Math.max(1, JFT_TOTAL_SECONDS - state.remainingSec)
    );
    const persistRes = persistJftResultToProfile(pack, score, durationSec, reason);
    state.phase = "result";
    state.pendingLockConfirm = false;
    state.examResult = {
      score,
      durationSec,
      finishReason: reason,
      scope: pack.scope
    };
    state.savedBanner = persistRes.ok
      ? "Tersimpan ke profil & riwayat N4."
      : `Selesai (${persistRes.message || "gagal menulis ke localStorage"}).`;
    render();
  }

  function speakUtterPromise(text, { gender = "female", slot = 0, tempo = "normal", prefs, token }) {
    return new Promise((resolve) => {
      if (token !== speakToken) return resolve(false);
      const clean = stripFuriganaForTts(text);
      if (!clean) return resolve(true);
      const synth = window.speechSynthesis;
      if (!synth || typeof window.SpeechSynthesisUtterance !== "function") return resolve(false);

      const voices = typeof synth.getVoices === "function" ? synth.getVoices() || [] : [];
      const plan = resolveJapaneseVoice(voices, {
        gender,
        slot,
        tempo,
        baseRate: prefs?.speechRate || 1.0,
        swapGender: Boolean(prefs?.voiceSwapGender),
        manualMaleURI: prefs?.voiceMaleURI || "",
        manualFemaleURI: prefs?.voiceFemaleURI || ""
      });

      const utter = new window.SpeechSynthesisUtterance(clean);
      utter.lang = "ja-JP";
      utter.rate = plan.rate;
      utter.pitch = plan.pitch;
      if (plan.voice) utter.voice = plan.voice;

      let started = false;
      let doneFlag = false;
      const finish = (ok) => {
        if (doneFlag) return;
        doneFlag = true;
        if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
        if (watchdogTimer) { clearTimeout(watchdogTimer); watchdogTimer = null; }
        if (speakDelayTimer) { clearTimeout(speakDelayTimer); speakDelayTimer = null; }
        resolve(ok);
      };

      utter.onstart = () => {
        started = true;
        if (watchdogTimer) { clearTimeout(watchdogTimer); watchdogTimer = null; }
      };
      utter.onend = () => finish(true);
      utter.onerror = () => finish(false);

      const wdMs = KAIWA_TIMING.STARTUP_WATCHDOG_MS || 3800;
      watchdogTimer = setTimeout(() => {
        if (!started && !synth.speaking && token === speakToken && !doneFlag) {
          try { synth.cancel?.(); } catch {}
          finish(false);
        }
      }, wdMs);

      safetyTimer = setTimeout(() => finish(true), computeSafetyTimeoutMs(clean, utter.rate));

      try {
        synth.resume?.();
        speakDelayTimer = setTimeout(() => {
          speakDelayTimer = null;
          if (token !== speakToken || doneFlag) return;
          try {
            synth.speak(utter);
          } catch {
            finish(false);
          }
        }, 50);
      } catch {
        finish(false);
      }
    });
  }

  async function playExamListeningQuestion(q) {
    if (!q || !canPlayListeningQuestion(state.listeningPlays, q.uid, JFT_LISTENING_MAX_PLAYS)) return;
    const wasActive = Boolean(state.audioPlaying || (window.speechSynthesis && window.speechSynthesis.speaking));
    stopJftAudio();
    const token = speakToken;
    state.listeningPlays[q.uid] = (Number(state.listeningPlays[q.uid]) || 0) + 1;
    state.audioPlaying = true;
    saveDraftNow();
    render();

    if (wasActive) {
      await new Promise((r) => { gapTimer = setTimeout(r, 50); });
    }
    const prefs = loadPrefs(window.localStorage);
    const queue = [
      ...(Array.isArray(q.audioLines) ? q.audioLines : []).map((l) => ({
        jp: l.tts || l.jp,
        gender: l.gender || "female",
        slot: Number(l.slot) || 0,
        tempo: l.tempo || "normal"
      })),
      { jp: q.prompt, gender: "female", slot: 2, tempo: "tenang" }
    ];

    for (const item of queue) {
      if (token !== speakToken || state.phase !== "exam") return;
      const ok = await speakUtterPromise(item.jp, {
        gender: item.gender,
        slot: item.slot,
        tempo: item.tempo,
        prefs,
        token
      });
      if (!ok || token !== speakToken) break;
      await new Promise((r) => { queueTimer = setTimeout(r, 260); });
    }

    if (token === speakToken) {
      state.audioPlaying = false;
      render();
    }
  }

  function renderCatExamStage() {
    const pack = state.assembledPack;
    const allQs = (pack && pack.questions) || [];
    const secQs = allQs.filter((q) => Number(q.section) === state.activeSection);
    const activeQ = secQs.find((q) => q.uid === state.activeUid) || secQs[0];
    if (!activeQ) return `<section class="jft-card"><p>Soal tidak ditemukan.</p></section>`;
    state.activeUid = activeQ.uid;

    const activeIdxInSec = secQs.findIndex((q) => q.uid === activeQ.uid);
    const secInfo =
      JFT_SECTION_BLUEPRINT.find((b) => b.section === state.activeSection) || JFT_SECTION_BLUEPRINT[0];
    const answeredInSec = secQs.filter((q) => Number.isInteger(state.answers[q.uid])).length;
    const unansweredInSec = secQs.length - answeredInSec;
    const clockCls = state.remainingSec <= 300 ? "is-danger" : state.remainingSec <= 600 ? "is-warn" : "";
    const pickedOpt = state.answers[activeQ.uid];

    let bodyContentHtml = "";
    if (Number(activeQ.section) === 3) {
      const usedPlays = Number(state.listeningPlays[activeQ.uid]) || 0;
      const remPlays = Math.max(0, JFT_LISTENING_MAX_PLAYS - usedPlays);
      const canPlayNow = canPlayListeningQuestion(
        state.listeningPlays,
        activeQ.uid,
        JFT_LISTENING_MAX_PLAYS
      );
      bodyContentHtml = `
        <div class="jft-listening-box">
          <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:8px;">
            <strong>🎧 Seksi 3 Listening — Dengarkan Dialog &amp; Pertanyaan</strong>
            <span class="jft-pill ${remPlays === 0 ? "" : "is-accent"}">Sisa Putar: ${remPlays} / ${JFT_LISTENING_MAX_PLAYS}</span>
          </div>
          <p class="jft-muted" style="margin:0 0 10px;">
            Transkrip, situasi, teks pertanyaan, dan furigana opsi disembunyikan selama ujian berlangsung. Maksimal ${JFT_LISTENING_MAX_PLAYS}× putar per soal.
          </p>
          <div class="jft-actions" style="margin-top:0;">
            ${state.audioPlaying
              ? `<button type="button" class="jft-btn jft-btn-danger" id="btnJftExamStopAudio">⏹️ Hentikan Audio</button>`
              : `<button type="button" class="jft-btn jft-btn-primary" id="btnJftExamPlayAudio" ${!canPlayNow ? "disabled" : ""}>${canPlayNow ? `🎧 Putar Audio Soal (${remPlays}× tersisa)` : "🔒 Batas Putar 2× Habis"}</button>`
            }
          </div>
        </div>
      `;
    } else if (Number(activeQ.section) === 4 && Array.isArray(activeQ.passage)) {
      bodyContentHtml = `
        <div class="jft-passage-box" aria-label="Teks Bacaan Reading">
          <div style="font-weight:700; margin-bottom:8px;">📖 ${esc(activeQ.passageTitle || "Bacaan Seksi 4")}</div>
          ${activeQ.passage
            .map(
              (line, li) => `
            <div class="jft-passage-row">
              <span class="jft-passage-num">${li + 1}</span>
              <div style="flex:1; font-family:'Noto Sans JP',sans-serif; font-size:15.5px; line-height:1.95;">${formatJpHtml(line.jp)}</div>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="jft-prompt-jp">${renderPromptHtml(activeQ.prompt, true)}</div>
      `;
    } else {
      const showFuri = !activeQ.hidePromptFuriganaInExam;
      bodyContentHtml = `<div class="jft-prompt-jp">${renderPromptHtml(activeQ.prompt, showFuri)}</div>`;
    }

    const optsHtml = (activeQ.options || [])
      .map((opt, oi) => {
        const cls = Number.isInteger(pickedOpt) && pickedOpt === oi ? "jft-opt-btn is-selected" : "jft-opt-btn";
        const optText = typeof opt === "string" ? opt : opt?.text ?? "";
        const optLabelHtml =
          Number(activeQ.section) === 3
            ? esc(stripFuriganaForTts(optText))
            : formatJpHtml(optText);
        return `
          <button type="button" class="${cls}" data-jft-opt="${oi}">
            <span class="jft-opt-letter">${"ABCD"[oi]}</span>
            <span style="font-family:'Noto Sans JP',sans-serif;">${optLabelHtml}</span>
          </button>
        `;
      })
      .join("");

    const isLastSection = state.activeSection === 4;
    const flaggedInSecQs = secQs.filter((q) => state.flagged.has(q.uid));
    const flaggedInSec = flaggedInSecQs.length;
    const firstEmptyInSecIdx = secQs.findIndex((q) => !Number.isInteger(state.answers[q.uid]));
    const firstFlagInSecIdx = secQs.findIndex((q) => state.flagged.has(q.uid));
    const actionLabel = isLastSection
      ? "✅ Kumpulkan Ujian JFT"
      : `🔒 Kunci Seksi ${state.activeSection} & Lanjut Seksi ${state.activeSection + 1} →`;
    const confirmModalHtml = state.pendingLockConfirm
      ? `<div class="jft-modal-backdrop" id="jftConfirmModal" role="dialog" aria-modal="true" aria-labelledby="jftConfirmTitle">
          <div class="jft-modal-card">
            <h3 id="jftConfirmTitle" style="margin:0;">${isLastSection ? "Apakah kamu yakin ingin menyelesaikan ujian?" : `Kunci Seksi ${state.activeSection} & lanjut ke Seksi ${state.activeSection + 1}?`}</h3>
            <div class="jft-muted">Terjawab di Seksi ${state.activeSection}: <strong>${answeredInSec} / ${secQs.length}</strong></div>
            ${
              unansweredInSec > 0
                ? `<div class="jft-confirm-box is-warn">
                    <div>⚠️ Masih ada <strong>${unansweredInSec} soal</strong> belum dijawab di Seksi ${state.activeSection}.</div>
                    ${firstEmptyInSecIdx >= 0 ? `<button type="button" class="jft-btn" id="btnJftConfirmJumpEmpty">Cek Soal Kosong #${firstEmptyInSecIdx + 1}</button>` : ""}
                  </div>`
                : `<div class="jft-confirm-box is-ok">✓ Semua soal Seksi ${state.activeSection} sudah terjawab.</div>`
            }
            ${
              flaggedInSec > 0
                ? `<div class="jft-confirm-box is-flag">
                    <div>🚩 Ada <strong>${flaggedInSec} soal</strong> ditandai ragu-ragu di Seksi ${state.activeSection}.</div>
                    ${firstFlagInSecIdx >= 0 ? `<button type="button" class="jft-btn jft-btn-warn" id="btnJftConfirmJumpFlag">Cek Soal Ragu #${firstFlagInSecIdx + 1}</button>` : ""}
                  </div>`
                : ""
            }
            <p class="jft-muted" style="font-size:12px; margin:0;">${isLastSection ? "Skor & pembahasan lengkap akan langsung ditampilkan." : "Seksi yang sudah dikunci tidak dapat dibuka kembali (aturan CAT)."}</p>
            <div class="jft-modal-actions">
              <button type="button" class="jft-btn" id="btnJftCancelAdvance">← Lanjut Kerjakan</button>
              <button type="button" class="jft-btn jft-btn-ok" id="btnJftConfirmAdvance">
                ${isLastSection ? "✓ Ya, Selesai & Lihat Skor" : `✓ Ya, Kunci & Masuk Seksi ${state.activeSection + 1}`}
              </button>
            </div>
          </div>
        </div>`
      : "";

    return `
      ${renderStepperHtml()}
      <div class="jft-cat-hud">
        <div>
          <div style="font-size:12px; color:var(--ink-muted); margin-bottom:6px;">
            🔒 Mode Lockdown · ${esc(pack.scopeLabel || "JFT-Basic A2")} · ${esc(pack.packTitle || "")}
          </div>
          <div class="jft-sec-tabs" role="tablist" aria-label="Seksi Ujian CAT">
            ${JFT_SECTION_BLUEPRINT.map((b) => {
              const cls =
                b.section === state.activeSection
                  ? "is-active"
                  : b.section < state.activeSection
                  ? "is-locked-done"
                  : "";
              return `<span class="jft-sec-tab ${cls}">S${b.section}. ${esc(b.title)}${b.section < state.activeSection ? " ✓" : ""}</span>`;
            }).join("")}
          </div>
        </div>
        <div class="jft-clock ${clockCls}" id="jftClockBadge">⏱️ ${formatJftClock(state.remainingSec)}</div>
      </div>

      <div class="jft-cat-layout">
        <section class="jft-card" style="margin-bottom:0;">
          <div class="jft-top-actions" style="justify-content:space-between;">
            <span class="jft-pill is-accent">Seksi ${secInfo.section} (${esc(secInfo.jpTitle)}) · Soal ${activeIdxInSec + 1} / ${secQs.length}</span>
            <button type="button" class="jft-btn ${state.flagged.has(activeQ.uid) ? "jft-btn-warn" : ""}" id="btnJftFlag">
              ${state.flagged.has(activeQ.uid) ? "🚩 Ditandai Ragu" : "🏳️ Tandai Ragu-ragu"}
            </button>
          </div>

          ${bodyContentHtml}
          <div class="jft-opt-list">${optsHtml}</div>

          <div class="jft-actions" style="justify-content:space-between; margin-top:18px;">
            <button type="button" class="jft-btn" id="btnJftPrevQ" ${activeIdxInSec <= 0 ? "disabled" : ""}>← Sebelumnya</button>
            <button type="button" class="jft-btn jft-btn-primary" id="btnJftNextQ" ${activeIdxInSec >= secQs.length - 1 ? "disabled" : ""}>Berikutnya →</button>
          </div>
        </section>

        <aside class="jft-card jft-nav-panel" style="margin-bottom:0;">
          <h3 style="margin-bottom:4px;">Peta Seksi ${state.activeSection}</h3>
          <div class="jft-muted" style="font-size:12.5px;">Terjawab: <strong>${answeredInSec}/${secQs.length}</strong>${flaggedInSec > 0 ? ` · <span class="jft-pill is-flag" style="padding:1px 7px; font-size:11px;">🚩 Ragu: ${flaggedInSec}</span>` : ""}</div>
          <div class="jft-num-grid">
            ${secQs
              .map((q, idx) => {
                const cls = [
                  "jft-num-btn",
                  q.uid === activeQ.uid ? "is-active" : "",
                  Number.isInteger(state.answers[q.uid]) ? "is-answered" : "",
                  state.flagged.has(q.uid) ? "is-flagged" : ""
                ]
                  .filter(Boolean)
                  .join(" ");
                return `<button type="button" class="${cls}" data-jft-jump="${esc(q.uid)}">${idx + 1}</button>`;
              })
              .join("")}
          </div>

          <p class="jft-muted" style="font-size:12px;">Seksi yang sudah dikunci tidak dapat dibuka kembali (aturan CAT).</p>

          <button type="button" class="jft-btn ${isLastSection ? "jft-btn-ok" : "jft-btn-primary"}" id="btnJftAdvanceSection" style="width:100%;">
            ${actionLabel}
          </button>
        </aside>
      </div>
      ${confirmModalHtml}
    `;
  }

  function renderResultAndReviewStage() {
    const res = state.examResult;
    const pack = state.assembledPack;
    if (!res || !pack) return "";
    const sc = res.score;
    const allQs = pack.questions || [];
    const hasMixedLevels = pack.scope === "full_a2" || sc.byLevel.N5.total > 0;

    const flaggedTotal = allQs.filter((q) => state.flagged.has(q.uid)).length;
    const filteredQs = allQs.filter((q) => {
      const ok = Number.isInteger(state.answers[q.uid]) && state.answers[q.uid] === q.answer;
      if (state.reviewFilter === "wrong") return !ok;
      if (state.reviewFilter === "flagged") return state.flagged.has(q.uid);
      if (/^sec[1-4]$/.test(state.reviewFilter)) {
        return Number(q.section) === Number(state.reviewFilter.slice(3));
      }
      if (state.reviewFilter === "n5") return resolveQuestionLevel(q) === "N5";
      if (state.reviewFilter === "n4") return resolveQuestionLevel(q) === "N4";
      return true;
    });

    const filterBtns = [
      ["all", "Semua"],
      ["wrong", `Salah Saja (${sc.totalQuestions - sc.totalCorrect})`],
      ["flagged", `🚩 Ragu-ragu (${flaggedTotal})`],
      ["sec1", "S1 Vocab"],
      ["sec2", "S2 Kaiwa"],
      ["sec3", "S3 Listening"],
      ["sec4", "S4 Reading"],
      ...(hasMixedLevels
        ? [
            ["n5", `N5 (${sc.byLevel.N5.total})`],
            ["n4", `N4 (${sc.byLevel.N4.total})`]
          ]
        : [])
    ];

    return `
      ${renderStepperHtml()}
      <section class="jft-card">
        <div class="jft-score-hero">
          <div>
            <div class="jft-top-actions" style="margin-bottom:8px;">
              <span class="jft-pill ${sc.passed ? "is-ok" : "is-accent"}">
                ${sc.passed ? "🎉 合格 · LULUS SIMULASI JFT A2" : "📘 BELUM LULUS (Target ≥ 200)"}
              </span>
              <span class="jft-pill">${esc(pack.scopeLabel || "JFT-Basic A2")}</span>
              <span class="jft-pill">${esc(pack.packTitle || "")}</span>
              <span class="jft-pill">⏱️ ${formatJftClock(res.durationSec)}</span>
            </div>
            <div class="jft-big-score">${sc.scaledScore} <span style="font-size:20px; color:var(--ink-muted);">/ 250</span></div>
            <p class="jft-muted" style="margin:6px 0 0;">
              Benar Total: <strong>${sc.totalCorrect} / ${sc.totalQuestions} (${sc.rawPct}%)</strong> · ${esc(res.finishReason)} · ${esc(state.savedBanner)}
            </p>
          </div>
          <div class="jft-actions" style="margin-top:0;">
            <button type="button" class="jft-btn jft-btn-primary" id="btnJftOpenPdf" title="Buka pratinjau dokumen A4 siap cetak / Save as PDF">
              📄 Pratinjau &amp; Simpan PDF A4
            </button>
            <button type="button" class="jft-btn" id="btnJftPrintPdf" title="Cetak langsung ke PDF A4">
              🖨️ Cetak Langsung
            </button>
            <button type="button" class="jft-btn" id="btnJftRestartNew">🔁 Tryout Baru</button>
          </div>
        </div>

        <div class="jft-blueprint-grid" style="margin-top:18px; margin-bottom:0;">
          ${sc.sections
            .map(
              (s) => `
            <div class="jft-sec-box">
              <strong>S${s.section}. ${esc(s.title)}</strong>
              <span>${s.correct} / ${s.total} benar (${s.pct}%)</span>
              <div class="jft-bar-track"><div class="jft-bar-fill" style="width:${s.pct}%"></div></div>
            </div>
          `
            )
            .join("")}
        </div>

        ${hasMixedLevels ? `
          <div class="jft-level-breakdown" aria-label="Breakdown Level N5 vs N4">
            <div class="jft-level-breakdown-title">📊 Breakdown Level Fondasi N5 vs Materi N4 (Mode Full A2)</div>
            <div class="jft-level-grid">
              <div class="jft-level-card is-n5">
                <div class="jft-level-card-head">
                  <span><span class="jft-level-pill is-n5">[N5]</span> Fondasi N5 (Bab 1–25)</span>
                  <span>${sc.byLevel.N5.correct} / ${sc.byLevel.N5.total} (${sc.byLevel.N5.pct}%)</span>
                </div>
                <div class="jft-bar-track"><div class="jft-bar-fill is-n5" style="width:${sc.byLevel.N5.pct}%"></div></div>
              </div>
              <div class="jft-level-card is-n4">
                <div class="jft-level-card-head">
                  <span><span class="jft-level-pill is-n4">[N4]</span> Materi N4 (Bab 26–50)</span>
                  <span>${sc.byLevel.N4.correct} / ${sc.byLevel.N4.total} (${sc.byLevel.N4.pct}%)</span>
                </div>
                <div class="jft-bar-track"><div class="jft-bar-fill is-n4" style="width:${sc.byLevel.N4.pct}%"></div></div>
              </div>
            </div>
          </div>
        ` : ""}

        ${sc.weakBabs.length > 0 ? `
          <div class="jft-banner is-warn" style="margin-top:14px; margin-bottom:0;">
            <strong>📌 Rekomendasi Bab untuk Diulang:</strong>
            ${sc.weakBabs
              .map(
                (w) =>
                  `<span class="jft-pill" style="margin-left:6px;"><span class="jft-level-pill is-${(w.level || "N4").toLowerCase()}">[${esc(w.level || "N4")}]</span> Bab ${w.bab} (${w.wrongCount} salah)</span>`
              )
              .join("")}
          </div>
        ` : ""}
      </section>

      <section class="jft-card">
        <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:14px;">
          <h2 style="margin:0;">📖 Pembahasan Lengkap (${filteredQs.length} / ${allQs.length} Soal)</h2>
          <div class="jft-top-actions">
            ${filterBtns
              .map(
                ([fid, lbl]) => `
              <button type="button" class="jft-btn ${state.reviewFilter === fid ? "jft-btn-primary" : ""}" data-jft-rfilter="${fid}">${esc(lbl)}</button>
            `
              )
              .join("")}
          </div>
        </div>

        ${filteredQs
          .map((q) => {
            const picked = state.answers[q.uid];
            const isOk = Number.isInteger(picked) && picked === q.answer;
            const isFlg = state.flagged.has(q.uid);
            const lvl = resolveQuestionLevel(q);
            return `
            <article class="jft-review-item ${isOk ? "is-ok" : "is-bad"}">
              <div class="jft-top-actions" style="justify-content:space-between; margin-bottom:6px;">
                <div class="jft-top-actions">
                  <span class="jft-level-pill is-${lvl.toLowerCase()}">[${lvl}]</span>
                  <span class="jft-pill">#${q.number} · ${formatJpHtml(q.badge || `Seksi ${q.section}`)}${q.bab ? ` · Bab ${q.bab}` : ""}</span>
                  ${isFlg ? `<span class="jft-pill is-flag">🚩 Ditandai Ragu</span>` : ""}
                </div>
                <span class="jft-pill ${isOk ? "is-ok" : "is-danger"}">
                  ${isOk
                    ? "✓ Benar"
                    : Number.isInteger(picked)
                    ? `✕ Jawaban Anda: ${"ABCD"[picked]} · Kunci: ${"ABCD"[q.answer]}`
                    : `⚠ Kosong · Kunci: ${"ABCD"[q.answer]}`}
                </span>
              </div>

              ${Number(q.section) === 3 && q.situation ? `<div class="jft-muted" style="margin-bottom:6px;"><strong>Situasi:</strong> ${esc(q.situation)}</div>` : ""}
              ${Number(q.section) === 3 && Array.isArray(q.audioLines) && q.audioLines.length ? `
                <div class="jft-passage-box" style="max-height:none; margin-bottom:10px;">
                  <strong>📜 Transkrip Listening:</strong>
                  ${q.audioLines
                    .map(
                      (l) => `
                    <div class="jft-passage-row">
                      <span style="font-weight:700; min-width:85px;">${formatJpHtml(l.speaker || "A")}</span>
                      <div style="flex:1;">
                        <div>${formatJpHtml(l.jp)}</div>
                        ${l.romaji ? `<div class="jft-muted" style="font-size:12px;"><em>${esc(l.romaji)}</em></div>` : ""}
                        ${l.id ? `<div class="jft-muted" style="font-size:12px;">${esc(l.id)}</div>` : ""}
                      </div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              ` : ""}

              ${Number(q.section) === 4 && Array.isArray(q.passage) ? `
                <details style="margin-bottom:10px;">
                  <summary style="cursor:pointer; font-weight:600;">📖 Lihat Teks &amp; Terjemahan Bacaan (${esc(q.passageTitle || "Bacaan Seksi 4")})</summary>
                  <div class="jft-passage-box" style="margin-top:8px; max-height:none;">
                    ${q.passage
                      .map(
                        (l, li) => `
                      <div class="jft-passage-row">
                        <span class="jft-passage-num">${li + 1}</span>
                        <div style="flex:1;">
                          <div>${formatJpHtml(l.jp)}</div>
                          ${l.id ? `<div class="jft-muted" style="font-size:12px;">${esc(l.id)}</div>` : ""}
                        </div>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </details>
              ` : ""}

              <div class="jft-prompt-jp" style="font-size:16.5px; margin:6px 0;">${renderPromptHtml(q.prompt, true)}</div>
              ${q.promptId ? `<div class="jft-muted" style="margin-bottom:8px;">🇮🇩 ${esc(q.promptId)}</div>` : ""}

              <div class="jft-banner is-ok" style="padding:10px 12px; margin:8px 0;">
                <strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(q.quickAnswer)}
              </div>
              <div class="jft-muted" style="margin-bottom:6px;">${formatJpHtml(q.explain)}</div>
              <ul class="jft-explain-list">
                ${(q.options || [])
                  .map((o, oi) => {
                    const optText = typeof o === "string" ? o : o?.text ?? "";
                    const optRomaji = typeof o === "object" && o ? o.romaji ?? "" : "";
                    const optIdText = typeof o === "object" && o ? o.idText ?? "" : "";
                    return `
                  <li>
                    <strong>${"ABCD"[oi]}.</strong> ${formatJpHtml(optText)}${optRomaji ? ` <em>(${esc(optRomaji)})</em>` : ""}${optIdText ? ` — ${esc(optIdText)}` : ""}
                    ${oi === q.answer
                      ? ` <strong style="color:var(--ok);">[✓ KUNCI BENAR]</strong>`
                      : oi === picked
                      ? ` <strong style="color:var(--danger);">[✗ JAWABAN ANDA]</strong>`
                      : ""}
                    <div class="jft-muted" style="font-size:12px;">${formatJpHtml((q.optionExplains || [])[oi] || "")}</div>
                  </li>
                `;
                  })
                  .join("")}
              </ul>
            </article>
          `;
          })
          .join("") || `<p class="jft-muted">Tidak ada soal pada filter ini.</p>`}
      </section>
    `;
  }

  function playTestAudioSample() {
    const support = assessAudioSupport(window);
    if (!support.supported) {
      state.audioTested = true;
      state.audioIssueReported = true;
      state.audioStatusText = "⚠️ Web Speech API tidak didukung di browser ini.";
      render();
      return;
    }

    const wasActive = Boolean(state.audioPlaying || (window.speechSynthesis && window.speechSynthesis.speaking));
    stopJftAudio();
    const token = speakToken;
    const text = "こんにちは。テストの おとが きこえますか。";
    const prefs = loadPrefs(window.localStorage);

    state.audioPlaying = true;
    state.audioStatusText = "Memutar contoh suara Jepang: 「こんにちは。テストの おとが きこえますか。」...";
    render();

    const run = async () => {
      if (wasActive) {
        await new Promise((r) => { gapTimer = setTimeout(r, 50); });
      }
      const ok = await speakUtterPromise(text, { gender: "female", slot: 0, tempo: "tenang", prefs, token });
      if (token !== speakToken) return;
      state.audioPlaying = false;
      state.audioTested = true;
      state.audioStatusText = ok
        ? "✓ Contoh audio selesai diputar. Konfirmasi di bawah apakah suara terdengar jelas."
        : "⚠️ Gagal memutar audio. Pastikan suara Bahasa Jepang (ja-JP) aktif.";
      if (!ok) state.audioIssueReported = true;
      render();
    };
    run();
  }

  function render() {
    const container = document.getElementById("jftRoot");
    if (!container) return;

    const deviceInfo = detectDeviceProfile();
    const desktopAllowed = isJftDesktopAllowed(deviceInfo, window.innerWidth);
    syncTopChrome(desktopAllowed);

    if (!desktopAllowed) {
      if (state.phase === "exam") {
        saveDraftNow();
        stopJftAudio();
        stopExamTimer();
      }
      container.innerHTML = renderMobileGuard(deviceInfo);
      return;
    }

    if (state.phase === "audio_gate" && canEnterAudioGate(state)) {
      container.innerHTML = renderAudioGateStage();
      wireAudioGateEvents();
      return;
    }

    if (state.phase === "exam" && canStartJftExam(state)) {
      container.innerHTML = renderCatExamStage();
      wireCatExamEvents();
      return;
    }

    if (state.phase === "result" && state.examResult) {
      container.innerHTML = renderResultAndReviewStage();
      wireResultEvents();
      return;
    }

    state.phase = "select_pack";
    container.innerHTML = renderSelectPackStage();
    wireSelectPackEvents();
  }

  function wireSelectPackEvents() {
    document.querySelectorAll("[data-jft-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-jft-scope");
        if (next === "full_a2" || next === "n4_only") {
          state.scope = next;
          state.packAssembleError = "";
          render();
        }
      });
    });

    document.querySelectorAll("[data-jft-pack]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedPackId = btn.getAttribute("data-jft-pack") || "pack_1";
        state.packAssembleError = "";
        render();
      });
    });

    const btnResume = document.getElementById("btnJftResumeDraft");
    if (btnResume) {
      btnResume.addEventListener("click", () => {
        const draft = readSavedDraft();
        if (!draft) {
          clearSavedDraft();
          render();
          return;
        }
        const preset =
          JFT_PACK_PRESETS.find((p) => p.id === draft.packId) || JFT_PACK_PRESETS[0];
        state.scope = draft.scope;
        state.selectedPackId = draft.packId;
        state.packLocked = true;
        state.lockedPackSnapshot = preset;
        state.assembledPack = draft.assembledPack;
        state.packAssembleError = "";
        state.activeSection = draft.activeSection;
        state.activeUid = draft.activeUid;
        state.answers = { ...draft.answers };
        state.flagged = new Set(draft.flagged || []);
        state.listeningPlays = { ...draft.listeningPlays };
        state.remainingSec = draft.remainingSec > 0 ? draft.remainingSec : 1;
        state.startedAt = draft.startedAt;
        state.resumingFromDraft = true;
        state.audioTested = Boolean(draft.audioTested);
        state.audioConfirmed = Boolean(draft.audioConfirmed);
        state.audioIssueReported = false;
        state.audioStatusText = "";

        if (canStartJftExam(state)) {
          startJftExamSession();
        } else {
          state.phase = "audio_gate";
          render();
        }
      });
    }

    const btnDiscard = document.getElementById("btnJftDiscardDraft");
    if (btnDiscard) {
      btnDiscard.addEventListener("click", () => {
        clearSavedDraft();
        render();
      });
    }

    const lockBtn = document.getElementById("btnLockJftPack");
    if (lockBtn) {
      lockBtn.addEventListener("click", async () => {
        if (state.isAssemblingPack) return;
        const picked = JFT_PACK_PRESETS.find((p) => p.id === state.selectedPackId) || JFT_PACK_PRESETS[0];
        state.isAssemblingPack = true;
        state.packAssembleError = "";
        state.resumingFromDraft = false;
        render();

        try {
          let n5Pack = null;
          if (state.scope === "full_a2") {
            n5Pack = await loadN5JftPack();
            if (!n5Pack) {
              throw new Error("Data N5 JFT Pack gagal dimuat.");
            }
          }
          const n4Pools = buildJftN4Pools(readWindowPools());
          const pack = assembleJftExam({
            scope: state.scope,
            packId: picked.id,
            seenCounts: readProfileJftSeenCounts(),
            n4Pools,
            n5Pack
          });

          if (!pack || !pack.validation || !pack.validation.valid) {
            const errs = (pack && pack.validation && pack.validation.errors) || [
              "Paket gagal divalidasi (51 soal wajib lengkap)."
            ];
            state.packAssembleError = errs.slice(0, 3).join(" | ");
            state.isAssemblingPack = false;
            render();
            return;
          }

          state.selectedPackId = picked.id;
          state.packLocked = true;
          state.lockedPackSnapshot = picked;
          state.assembledPack = pack;
          state.packAssembleError = "";
          state.audioTested = false;
          state.audioConfirmed = false;
          state.audioIssueReported = false;
          state.audioStatusText = "";
          state.phase = "audio_gate";
        } catch (err) {
          state.packAssembleError = err?.message || "Gagal merakit paket soal JFT.";
        } finally {
          state.isAssemblingPack = false;
          render();
        }
      });
    }
  }

  function wireAudioGateEvents() {
    const btnTest = document.getElementById("btnJftTestAudio");
    if (btnTest) btnTest.addEventListener("click", playTestAudioSample);

    const btnBack = document.getElementById("btnJftChangePack");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        stopJftAudio();
        state.packLocked = false;
        state.lockedPackSnapshot = null;
        state.assembledPack = null;
        state.packAssembleError = "";
        state.resumingFromDraft = false;
        state.audioTested = false;
        state.audioConfirmed = false;
        state.audioIssueReported = false;
        state.audioStatusText = "";
        state.phase = "select_pack";
        render();
      });
    }

    const btnOk = document.getElementById("btnJftConfirmAudioOk");
    if (btnOk) {
      btnOk.addEventListener("click", () => {
        stopJftAudio();
        state.audioConfirmed = true;
        if (canStartJftExam(state)) startJftExamSession();
      });
    }

    const btnFail = document.getElementById("btnJftConfirmAudioFail");
    if (btnFail) {
      btnFail.addEventListener("click", () => {
        stopJftAudio();
        state.audioConfirmed = false;
        state.audioIssueReported = true;
        state.audioStatusText = "⚠️ Audio tidak terdengar/bermasalah. Perbaiki perangkat suara sebelum memulai ujian.";
        render();
      });
    }
  }

  function wireCatExamEvents() {
    const pack = state.assembledPack;
    const allQs = (pack && pack.questions) || [];
    const secQs = allQs.filter((q) => Number(q.section) === state.activeSection);
    const activeQ = secQs.find((q) => q.uid === state.activeUid) || secQs[0];
    if (!activeQ) return;
    const activeIdx = secQs.findIndex((q) => q.uid === activeQ.uid);

    document.querySelectorAll("[data-jft-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopJftAudio();
        state.answers[activeQ.uid] = Number(btn.getAttribute("data-jft-opt"));
        state.pendingLockConfirm = false;
        saveDraftNow();
        render();
      });
    });

    document.querySelectorAll("[data-jft-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-jft-jump");
        const target = allQs.find((q) => q.uid === uid);
        if (!target || !canNavigateToQuestion(target.section, state.activeSection)) return;
        stopJftAudio();
        state.activeUid = uid;
        state.pendingLockConfirm = false;
        saveDraftNow();
        render();
      });
    });

    const btnPrev = document.getElementById("btnJftPrevQ");
    if (btnPrev && activeIdx > 0) {
      btnPrev.addEventListener("click", () => {
        stopJftAudio();
        state.activeUid = secQs[activeIdx - 1].uid;
        state.pendingLockConfirm = false;
        saveDraftNow();
        render();
      });
    }

    const btnNext = document.getElementById("btnJftNextQ");
    if (btnNext && activeIdx < secQs.length - 1) {
      btnNext.addEventListener("click", () => {
        stopJftAudio();
        state.activeUid = secQs[activeIdx + 1].uid;
        state.pendingLockConfirm = false;
        saveDraftNow();
        render();
      });
    }

    const btnFlag = document.getElementById("btnJftFlag");
    if (btnFlag) {
      btnFlag.addEventListener("click", () => {
        if (state.flagged.has(activeQ.uid)) state.flagged.delete(activeQ.uid);
        else state.flagged.add(activeQ.uid);
        saveDraftNow();
        render();
      });
    }

    const btnPlay = document.getElementById("btnJftExamPlayAudio");
    if (btnPlay) btnPlay.addEventListener("click", () => playExamListeningQuestion(activeQ));

    const btnStop = document.getElementById("btnJftExamStopAudio");
    if (btnStop) {
      btnStop.addEventListener("click", () => {
        stopJftAudio();
        render();
      });
    }

    const btnAdv = document.getElementById("btnJftAdvanceSection");
    if (btnAdv) {
      btnAdv.addEventListener("click", () => {
        state.pendingLockConfirm = true;
        render();
      });
    }

    const btnConfAdv = document.getElementById("btnJftConfirmAdvance");
    if (btnConfAdv) {
      btnConfAdv.addEventListener("click", () => {
        stopJftAudio();
        state.pendingLockConfirm = false;
        if (state.activeSection < 4) {
          state.activeSection += 1;
          const nextFirst = allQs.find((q) => Number(q.section) === state.activeSection);
          if (nextFirst) state.activeUid = nextFirst.uid;
          saveDraftNow();
          render();
        } else {
          finishJftExam("Diselesaikan peserta");
        }
      });
    }

    const btnCancelAdv = document.getElementById("btnJftCancelAdvance");
    if (btnCancelAdv) {
      btnCancelAdv.addEventListener("click", () => {
        state.pendingLockConfirm = false;
        render();
      });
    }

    const modalBackdrop = document.getElementById("jftConfirmModal");
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (ev) => {
        if (ev.target === modalBackdrop) {
          state.pendingLockConfirm = false;
          render();
        }
      });
    }

    const btnJumpEmpty = document.getElementById("btnJftConfirmJumpEmpty");
    if (btnJumpEmpty) {
      btnJumpEmpty.addEventListener("click", () => {
        const target = secQs.find((q) => !Number.isInteger(state.answers[q.uid]));
        state.pendingLockConfirm = false;
        if (target) {
          stopJftAudio();
          state.activeUid = target.uid;
          saveDraftNow();
        }
        render();
      });
    }

    const btnJumpFlag = document.getElementById("btnJftConfirmJumpFlag");
    if (btnJumpFlag) {
      btnJumpFlag.addEventListener("click", () => {
        const target = secQs.find((q) => state.flagged.has(q.uid));
        state.pendingLockConfirm = false;
        if (target) {
          stopJftAudio();
          state.activeUid = target.uid;
          saveDraftNow();
        }
        render();
      });
    }
  }

  function wireResultEvents() {
    document.querySelectorAll("[data-jft-rfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.getAttribute("data-jft-rfilter") || "all";
        render();
      });
    });

    const btnOpenPdf = document.getElementById("btnJftOpenPdf");
    if (btnOpenPdf) {
      btnOpenPdf.addEventListener("click", () => {
        openJftPdfPreviewModal(state.assembledPack, state.examResult, state.answers, {
          profileName: readActiveProfileName(),
          scope: state.assembledPack.scope,
          scopeLabel: state.assembledPack.scopeLabel,
          packTitle: state.assembledPack.packTitle
        });
      });
    }

    const btnPrintPdf = document.getElementById("btnJftPrintPdf");
    if (btnPrintPdf) {
      btnPrintPdf.addEventListener("click", () => {
        printJftDocument(state.assembledPack, state.examResult, state.answers, {
          profileName: readActiveProfileName(),
          scope: state.assembledPack.scope,
          scopeLabel: state.assembledPack.scopeLabel,
          packTitle: state.assembledPack.packTitle
        });
      });
    }

    const btnRestart = document.getElementById("btnJftRestartNew");
    if (btnRestart) {
      btnRestart.addEventListener("click", () => {
        stopJftAudio();
        stopExamTimer();
        state.phase = "select_pack";
        state.packLocked = false;
        state.lockedPackSnapshot = null;
        state.assembledPack = null;
        state.packAssembleError = "";
        state.resumingFromDraft = false;
        state.audioTested = false;
        state.audioConfirmed = false;
        state.audioIssueReported = false;
        state.audioStatusText = "";
        state.examResult = null;
        render();
      });
    }
  }

  function boot() {
    applyTheme(loadTheme(window.localStorage));

    const themeBtn = document.getElementById("btnJftTheme");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    }

    window.addEventListener("beforeunload", (ev) => {
      if (state.phase === "exam") {
        saveDraftNow();
        ev.preventDefault();
        ev.returnValue = "";
      }
    });

    window.addEventListener("resize", () => {
      if (state.phase !== "exam") render();
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && state.pendingLockConfirm) {
        state.pendingLockConfirm = false;
        render();
      }
    });

    if (
      "speechSynthesis" in window &&
      window.speechSynthesis &&
      typeof window.speechSynthesis.addEventListener === "function"
    ) {
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        if (state.phase === "audio_gate") render();
      });
    }

    window.__N4_BOOTED__ = true;
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
}
