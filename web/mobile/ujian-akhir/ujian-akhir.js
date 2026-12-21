/**
 * Ujian Akhir N4 Mobile — Setup Fleksibel (Bab 26–50), Audio Gate Kondisional Choukai,
 * Engine Multi-Kategori, Auto-Save Draft (`mnn_n4_mobile_final_draft_v1`), & Sinkron Profil N4.
 */

import { BAB_RANGE, STORAGE_KEYS } from "../../core/config.js";
import { formatExamDurationLabel } from "../../core/final-exam.js";
import { escapeHtml, jpFuriganaToRomaji, renderFuriganaHtml, stripFuriganaForTts } from "../../core/furigana.js";
import { getQuestionQuickAnswer, renderOptionBreakdownHtml } from "../../core/question-explain.js";
import {
  incrementSeenCount,
  loadPrefs,
  loadProfileStore,
  loadTheme,
  persistPrefs,
  persistProfileStore,
  persistTheme,
  recordProfileHistory
} from "../../core/store.js";
import {
  isRecallAnswerCorrect,
  norm,
  summarizeSeenCounts
} from "../../core/study-engines.js";
import {
  assessAudioSupport,
  computeSafetyTimeoutMs,
  isFatalSpeechError,
  resolveJapaneseVoice
} from "../../core/voice-router.js";
import {
  applyKomplit4SkillPreset,
  assembleMobileFinalExam,
  sanitizeMobileFinalSetup,
  validateMobileFinalSetup
} from "./ujian-akhir-sampler.js";

export const LISTENING_MAX_PLAYS_END = 2;
export const TOTAL_60_SECONDS = 3600;

export const CATEGORY_META = Object.freeze([
  { key: "bank", title: "Bank Soal Bab" },
  { key: "kaiwa", title: "Kaiwa" },
  { key: "dokkai", title: "Dokkai" },
  { key: "choukai", title: "Choukai" }
]);

export function canSkipAudioGate(questions) {
  const list = Array.isArray(questions) ? questions : [];
  return !list.some((q) => q && q.category === "choukai");
}

export function canPlayMobileChoukai({ correctionMode, playsMap, uid, maxPlays = LISTENING_MAX_PLAYS_END }) {
  if (!uid) return false;
  if (correctionMode === "drill") return true;
  const used = Number(playsMap && playsMap[uid]) || 0;
  return used < Math.max(1, Number(maxPlays) || LISTENING_MAX_PLAYS_END);
}

export function gradeFinalQuestion(q, rawAnswer) {
  if (!q) return false;
  const rec = rawAnswer && typeof rawAnswer === "object" ? rawAnswer : { selectedOption: rawAnswer, inputValue: rawAnswer };
  if (q.type === "mcq") {
    return Number.isInteger(rec.selectedOption) && rec.selectedOption === q.answer;
  }
  const rawText = String(rec.inputValue || "").trim();
  if (!rawText) return false;
  const accepted = Array.isArray(q.accepted) ? q.accepted : [];
  if (accepted.some((a) => norm(a) === norm(rawText))) return true;
  return accepted.some((a) => isRecallAnswerCorrect({ kana: a, kanji: a }, rawText, "id2jp"));
}

export function computeMobileFinalScore(questions, answersMap) {
  const list = Array.isArray(questions) ? questions : [];
  const ans = answersMap && typeof answersMap === "object" ? answersMap : {};

  const categories = CATEGORY_META.map((cat) => {
    const qs = list.filter((q) => q && q.category === cat.key);
    const correct = qs.filter((q) => Boolean(ans[q.uid]?.ok)).length;
    const total = qs.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { key: cat.key, title: cat.title, correct, total, pct };
  }).filter((c) => c.total > 0);

  const totalQuestions = list.length;
  const totalCorrect = list.filter((q) => Boolean(ans[q.uid]?.ok)).length;
  const pct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const babStats = new Map();
  list.forEach((q) => {
    const b = Number(q && q.bab);
    if (!Number.isInteger(b) || b < BAB_RANGE.MIN || b > BAB_RANGE.MAX) return;
    const st = babStats.get(b) || { bab: b, wrongCount: 0, totalCount: 0 };
    st.totalCount += 1;
    if (!ans[q.uid]?.ok) st.wrongCount += 1;
    babStats.set(b, st);
  });
  const weakBabs = [...babStats.values()]
    .filter((x) => x.wrongCount > 0)
    .sort((a, b) => b.wrongCount - a.wrongCount || a.bab - b.bab)
    .slice(0, 5);

  return { totalCorrect, totalQuestions, pct, categories, weakBabs };
}

export function formatClock(totalSec) {
  const s = Math.max(0, Math.floor(Number(totalSec) || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function sanitizeFlaggedMap(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (k && v) out[String(k)] = true;
  }
  return out;
}

export function serializeDraft(session) {
  if (!session || !Array.isArray(session.questions) || session.questions.length === 0) return "";
  return JSON.stringify({
    version: 1,
    savedAt: Date.now(),
    setup: session.setup || null,
    questions: session.questions,
    step: Math.max(0, Math.min(session.questions.length - 1, Number(session.step) || 0)),
    answers: session.answers || {},
    flagged: sanitizeFlaggedMap(session.flagged),
    timeLeftSec: Math.max(0, Number(session.timeLeftSec) || 0),
    elapsedSec: Math.max(0, Math.floor(Number(session.elapsedSec) || 0)),
    timerMode: session.timerMode === "total_60" ? "total_min" : session.timerMode || "none",
    perQSeconds: Math.max(5, Number(session.perQSeconds) || 30),
    totalMinutes: Math.max(1, Math.min(180, Math.floor(Number(session.totalMinutes) || 60))),
    correctionMode: session.correctionMode === "end" ? "end" : "drill",
    choukaiPlays: session.choukaiPlays || {},
    transcriptMode: Boolean(session.transcriptMode),
    isWrongRetry: Boolean(session.isWrongRetry)
  });
}

export function deserializeDraft(rawStr) {
  if (!rawStr) return null;
  try {
    const d = typeof rawStr === "string" ? JSON.parse(rawStr) : rawStr;
    if (!d || d.version !== 1 || !Array.isArray(d.questions) || d.questions.length === 0) return null;
    const step = Number.isInteger(d.step) ? Math.max(0, Math.min(d.questions.length - 1, d.step)) : 0;
    return {
      savedAt: Number(d.savedAt) || Date.now(),
      setup: d.setup || null,
      questions: d.questions,
      step,
      answers: d.answers && typeof d.answers === "object" ? d.answers : {},
      flagged: sanitizeFlaggedMap(d.flagged),
      timeLeftSec: Math.max(0, Number(d.timeLeftSec) || 0),
      elapsedSec: Math.max(0, Math.floor(Number(d.elapsedSec) || 0)),
      timerMode: (() => {
        const rawMode = d.timerMode === "total_60" ? "total_min" : d.timerMode;
        return ["none", "per_q", "total_min"].includes(rawMode) ? rawMode : "none";
      })(),
      perQSeconds: Math.max(5, Number(d.perQSeconds) || 30),
      totalMinutes: Math.max(1, Math.min(180, Math.floor(Number(d.totalMinutes) || 60))),
      correctionMode: d.correctionMode === "end" ? "end" : "drill",
      choukaiPlays: d.choukaiPlays && typeof d.choukaiPlays === "object" ? d.choukaiPlays : {},
      transcriptMode: Boolean(d.transcriptMode),
      isWrongRetry: Boolean(d.isWrongRetry)
    };
  } catch {
    return null;
  }
}

// ===== RUNTIME BROWSER (GUARDED FOR NODE IMPORT) =====
if (typeof document !== "undefined" && typeof window !== "undefined") {
  const esc = (v) => escapeHtml(v);
  const formatJpHtml = (v) => renderFuriganaHtml(v);

  function readWindowPools() {
    return {
      bankByBab: window.MNN_N4_BANK || {},
      kaiwaCasualExtra: window.MNN_N4_KAIWA_CASUAL_EXTRA || [],
      kaiwaSituasi: window.MNN_N4_KAIWA_SITUASI || [],
      kaiwaBookQuiz: window.MNN_N4_KAIWA_QUIZ || {},
      choukaiByBab: window.MNN_N4_CHOUKAI || {},
      dokkaiByBab: window.MNN_N4_DOKKAI || {}
    };
  }

  function getStoreAndPrefs() {
    const store = loadProfileStore(window.localStorage);
    const prefs = loadPrefs(window.localStorage);
    const active = store.profiles[store.activeId] || Object.values(store.profiles)[0];
    return { store, prefs, active };
  }

  const initial = getStoreAndPrefs();
  const state = {
    phase: "setup", // "setup" | "audio_gate" | "running" | "result"
    theme: loadTheme(window.localStorage),
    showRomaji: initial.prefs.readingAid === "romaji" || initial.prefs.kotobaRomajiMode !== "off",
    setup: sanitizeMobileFinalSetup(initial.prefs.mobileFinalSetup),
    assembled: null,
    setupError: "",
    // Audio gate
    audioTested: false,
    audioPlaying: false,
    audioStatus: "",
    transcriptFallback: false,
    // Running session
    session: null,
    drawerOpen: false,
    confirmOpen: false,
    // Result
    result: null,
    reviewFilter: "all",
    savedBanner: ""
  };

  let speakToken = 0;
  let safetyTimer = null;
  let gapTimer = null;
  let resumeTimer = null;
  let examTimerId = null;

  function clearAudioTimers() {
    if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    if (gapTimer) { clearTimeout(gapTimer); gapTimer = null; }
    if (resumeTimer) { clearInterval(resumeTimer); resumeTimer = null; }
  }

  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function stopAudio() {
    speakToken += 1;
    clearAudioTimers();
    state.audioPlaying = false;
    if ("speechSynthesis" in window && window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function saveSetupToPrefs() {
    try {
      const prefs = loadPrefs(window.localStorage);
      prefs.mobileFinalSetup = state.setup;
      persistPrefs(window.localStorage, prefs);
    } catch {}
  }

  function saveDraftNow() {
    if (state.phase !== "running" || !state.session) return;
    try {
      const payload = serializeDraft(state.session);
      if (payload) window.localStorage.setItem(STORAGE_KEYS.MOBILE_FINAL_DRAFT, payload);
    } catch {}
  }

  function clearDraft() {
    try { window.localStorage.removeItem(STORAGE_KEYS.MOBILE_FINAL_DRAFT); } catch {}
  }

  function readSavedDraft() {
    try {
      return deserializeDraft(window.localStorage.getItem(STORAGE_KEYS.MOBILE_FINAL_DRAFT));
    } catch {
      return null;
    }
  }

  function applyTheme(next) {
    state.theme = next === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.querySelector?.('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#141923" : "#f6f4ef");
    persistTheme(window.localStorage, state.theme);
    const btn = document.getElementById("btnUaTheme");
    if (btn) btn.textContent = state.theme === "dark" ? "🌙" : "☀️";
  }

  function syncTopBar() {
    const rBtn = document.getElementById("btnUaRomaji");
    if (rBtn) rBtn.textContent = state.showRomaji ? "R:ON" : "R:OFF";
    const sub = document.getElementById("uaHeaderSub");
    if (!sub) return;
    if (state.phase === "running" && state.session) {
      sub.textContent = `Soal ${state.session.step + 1}/${state.session.questions.length} · ${state.session.correctionMode === "drill" ? "Drill" : "Simulasi"}`;
    } else if (state.phase === "audio_gate") {
      sub.textContent = "Verifikasi Audio Choukai";
    } else if (state.phase === "result" && state.result) {
      sub.textContent = `Skor ${state.result.score.pct}% (${state.result.score.totalCorrect}/${state.result.score.totalQuestions})`;
    } else {
      sub.textContent = "Bab 26–50 · 4 Kategori Fleksibel";
    }
  }

  function persistFinalResultToProfile(questions, score) {
    try {
      const store = loadProfileStore(window.localStorage);
      const prof = store.profiles[store.activeId] || Object.values(store.profiles)[0];
      if (!prof) return false;
      prof.finalSeenCounts = prof.finalSeenCounts || {};
      (Array.isArray(questions) ? questions : []).forEach((q) => {
        const key = q && (q.seenKey || q.id);
        if (key) incrementSeenCount(prof.finalSeenCounts, key);
      });

      const prev = prof.finalExam;
      prof.finalExam = {
        correct: !prev || score.pct >= (prev.bestPct || 0) ? score.totalCorrect : prev.correct,
        total: !prev || score.pct >= (prev.bestPct || 0) ? score.totalQuestions : prev.total,
        bestPct: prev ? Math.max(prev.bestPct || 0, score.pct) : score.pct,
        attempts: (prev && prev.attempts ? prev.attempts : 0) + 1
      };

      recordProfileHistory(prof, {
        kind: "exam",
        scope: "mobile_final",
        label: `Ujian Akhir N4 Mobile (${score.totalQuestions} Soal)`,
        correct: score.totalCorrect,
        total: score.totalQuestions,
        pct: score.pct
      });
      const res = persistProfileStore(window.localStorage, store);
      return res.ok;
    } catch {
      return false;
    }
  }

  function speakUtterPromise(text, { gender = "female", slot = 0, prefs, token }) {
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

      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        clearTimeout(safetyTimer);
        safetyTimer = null;
        resolve(ok);
      };

      utter.onend = () => finish(true);
      utter.onerror = (ev) => finish(!isFatalSpeechError(ev) ? false : false);
      safetyTimer = setTimeout(() => finish(true), computeSafetyTimeoutMs(clean, utter.rate));

      try {
        synth.resume?.();
        setTimeout(() => {
          if (token !== speakToken || done) return;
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

  async function playAudioTestSample() {
    const support = assessAudioSupport(window);
    if (!support.supported || !support.canPlay) {
      state.audioTested = true;
      state.audioStatus = `⚠️ ${support.title} — ${support.message}`;
      render();
      return;
    }

    stopAudio();
    const token = speakToken;
    const prefs = loadPrefs(window.localStorage);
    state.audioPlaying = true;
    state.audioStatus = "Memutar contoh audio: 「こんにちは。テストの おとが きこえますか。」...";
    render();

    const synth = window.speechSynthesis;
    resumeTimer = setInterval(() => {
      if (synth && synth.paused) {
        try { synth.resume(); } catch {}
      }
    }, 3500);

    const ok = await speakUtterPromise("こんにちは。テストの おとが きこえますか。", {
      gender: "female",
      slot: 0,
      prefs,
      token
    });
    clearInterval(resumeTimer);
    resumeTimer = null;
    if (token !== speakToken) return;

    state.audioPlaying = false;
    state.audioTested = true;
    state.audioStatus = ok
      ? "✓ Contoh audio selesai diputar. Pastikan terdengar jelas di perangkat HP."
      : "⚠️ Audio gagal berbunyi. Periksa volume atau paket suara ja-JP di HP (bisa lanjut Mode Transkrip).";
    render();
  }

  async function playChoukaiQuestionAudio(q) {
    const s = state.session;
    if (!s || !q || q.category !== "choukai") return;
    if (!canPlayMobileChoukai({ correctionMode: s.correctionMode, playsMap: s.choukaiPlays, uid: q.uid })) {
      return;
    }

    stopAudio();
    const token = speakToken;
    s.choukaiPlays[q.uid] = (Number(s.choukaiPlays[q.uid]) || 0) + 1;
    saveDraftNow();

    const prefs = loadPrefs(window.localStorage);
    const lines = Array.isArray(q.audioLines) ? q.audioLines : [];
    state.audioPlaying = true;
    render();

    const synth = window.speechSynthesis;
    resumeTimer = setInterval(() => {
      if (synth && synth.paused) {
        try { synth.resume(); } catch {}
      }
    }, 3500);

    for (let i = 0; i < lines.length; i++) {
      if (token !== speakToken) break;
      const line = lines[i];
      await speakUtterPromise(line.jp, {
        gender: line.gender === "male" ? "male" : "female",
        slot: Number(line.slot) || i,
        prefs,
        token
      });
      if (token !== speakToken) break;
      await new Promise((r) => {
        gapTimer = setTimeout(r, 240);
      });
    }

    if (token === speakToken && q.prompt) {
      await speakUtterPromise(q.prompt, { gender: "female", slot: 0, prefs, token });
    }

    clearInterval(resumeTimer);
    resumeTimer = null;
    if (token !== speakToken) return;
    state.audioPlaying = false;
    render();
  }

  function startSessionTimer() {
    stopExamTimer();
    const s = state.session;
    if (!s) return;
    examTimerId = setInterval(() => {
      const cur = state.session;
      if (state.phase !== "running" || !cur) {
        stopExamTimer();
        return;
      }
      cur.elapsedSec = (cur.elapsedSec || 0) + 1;
      const clockEl = document.getElementById("uaClockBadge");

      if (cur.timerMode === "none") {
        if (clockEl) clockEl.textContent = `⏱ ${formatClock(cur.elapsedSec)}`;
        if (cur.elapsedSec % 5 === 0) saveDraftNow();
        return;
      }

      const activeQ = cur.questions[cur.step];
      if (cur.timerMode === "per_q" && cur.correctionMode === "drill" && activeQ && cur.answers[activeQ.uid]) {
        if (cur.elapsedSec % 5 === 0) saveDraftNow();
        return;
      }

      cur.timeLeftSec = Math.max(0, cur.timeLeftSec - 1);
      if (clockEl) clockEl.textContent = `⏱ ${formatClock(cur.timeLeftSec)}`;
      if (cur.timeLeftSec % 5 === 0 || cur.elapsedSec % 5 === 0) saveDraftNow();

      if (cur.timeLeftSec <= 0) {
        if (cur.timerMode === "total_min" || cur.timerMode === "total_60") {
          finishSession(`Waktu ${cur.totalMinutes || 60} menit habis`);
        } else if (cur.timerMode === "per_q") {
          const q = cur.questions[cur.step];
          if (q && !cur.answers[q.uid]) {
            cur.answers[q.uid] = { selectedOption: null, inputValue: "", ok: false, timedOut: true };
            saveDraftNow();
          }
          if (cur.step + 1 < cur.questions.length) {
            cur.step += 1;
            cur.timeLeftSec = cur.perQSeconds;
            saveDraftNow();
            render();
          } else {
            finishSession("Waktu soal terakhir habis");
          }
        }
      }
    }, 1000);
  }

  function beginExamSession({ setup, questions, isWrongRetry = false, transcriptMode = false }) {
    stopAudio();
    stopExamTimer();
    const timerMode = setup.timerMode === "total_60" ? "total_min" : setup.timerMode || "none";
    const perQSeconds = Math.max(5, Math.min(300, Number(setup.perQSeconds) || 30));
    const totalMinutes = Math.max(1, Math.min(180, Math.floor(Number(setup.totalMinutes) || 60)));
    const timeLeftSec = timerMode === "total_min" ? totalMinutes * 60 : timerMode === "per_q" ? perQSeconds : 0;

    state.session = {
      setup,
      questions,
      step: 0,
      answers: {},
      flagged: {},
      choukaiPlays: {},
      timerMode,
      perQSeconds,
      totalMinutes,
      elapsedSec: 0,
      timeLeftSec,
      correctionMode: setup.correctionMode === "end" ? "end" : "drill",
      transcriptMode: Boolean(transcriptMode),
      isWrongRetry
    };
    state.drawerOpen = false;
    state.confirmOpen = false;
    state.result = null;
    state.reviewFilter = "all";
    state.savedBanner = "";
    state.phase = "running";
    saveDraftNow();
    render();
    startSessionTimer();
  }

  function finishSession(reason = "Selesai dikerjakan") {
    const s = state.session;
    if (!s) return;
    stopAudio();
    stopExamTimer();
    clearDraft();

    const score = computeMobileFinalScore(s.questions, s.answers);
    const saved = persistFinalResultToProfile(s.questions, score);
    state.result = {
      questions: s.questions,
      answers: s.answers,
      flagged: sanitizeFlaggedMap(s.flagged),
      setup: s.setup,
      score,
      timerMode: s.timerMode === "total_60" ? "total_min" : s.timerMode || "none",
      perQSeconds: s.perQSeconds || 30,
      totalMinutes: s.totalMinutes || 60,
      elapsedSec: Math.max(0, Math.floor(Number(s.elapsedSec) || 0)),
      timeLeftSec: Math.max(0, Math.floor(Number(s.timeLeftSec) || 0)),
      finishReason: reason,
      correctionMode: s.correctionMode,
      isWrongRetry: s.isWrongRetry
    };
    state.savedBanner = saved
      ? "Skor & rotasi soal 0/N tersimpan ke Profil N4 (Statistik)."
      : "Selesai (gagal simpan localStorage).";
    state.session = null;
    state.drawerOpen = false;
    state.confirmOpen = false;
    state.phase = "result";
    state.reviewFilter = "all";
    render();
  }

  function renderSetupScreen() {
    const s = state.setup;
    const selectedSet = new Set(s.selectedBabs || []);
    const check = validateMobileFinalSetup(s);
    const { active } = getStoreAndPrefs();
    const seenCounts = active?.finalSeenCounts || {};
    const draft = readSavedDraft();

    let unseenNote = "";
    const bankSample = [];
    const bankObj = window.MNN_N4_BANK || {};
    (s.selectedBabs || []).forEach((b) => {
      (Array.isArray(bankObj[String(b)]) ? bankObj[String(b)] : []).forEach((q) => {
        if (q && q.id && !q.archiveEd1) bankSample.push({ id: `bank_${q.id}` });
      });
    });
    if (bankSample.length > 0) {
      const sum = summarizeSeenCounts(bankSample, seenCounts);
      unseenNote = `Rotasi 0/N: Ronde ${sum.round} · ${sum.remainingInRound}/${sum.total} soal Bank belum muncul.`;
    }

    const babGridHtml = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
      .map((b) => {
        const isChecked = selectedSet.has(b);
        return `
          <label class="ua-bab-pill ${isChecked ? "is-checked" : ""}" for="uaBab_${b}">
            <input type="checkbox" id="uaBab_${b}" data-ua-bab="${b}" ${isChecked ? "checked" : ""}>
            <span>Bab ${b}</span>
          </label>
        `;
      })
      .join("");

    return `
      ${
        draft
          ? `<section class="ua-card ua-banner is-warn">
              <strong>📌 Sesi Ujian Terakhir Tersimpan!</strong>
              <p class="ua-muted" style="margin:4px 0 10px;">
                Terhenti di Soal ${draft.step + 1} / ${draft.questions.length} (${draft.correctionMode === "drill" ? "Drill" : "Simulasi"}). Lanjutkan agar progres tidak hilang.
              </p>
              <div class="ua-row">
                <button type="button" class="ua-btn ua-btn-primary" id="btnUaResumeDraft">▶ Lanjutkan Ujian Terakhir</button>
                <button type="button" class="ua-btn" id="btnUaDiscardDraft">🗑 Buang Draft</button>
              </div>
            </section>`
          : ""
      }

      <section class="ua-card">
        <div class="ua-section-head">
          <div>
            <h2>1. Pilih Bab (${BAB_RANGE.MIN}–${BAB_RANGE.MAX})</h2>
            <p class="ua-muted" style="margin:2px 0 0;">Dipilih: <strong>${check.k} / ${BAB_RANGE.TOTAL} bab</strong> · Profil: <strong>${esc(active?.name || "Belajar N4")}</strong></p>
          </div>
        </div>
        <div class="ua-row">
          <button type="button" class="ua-chip" data-ua-preset="all">Semua 26–50</button>
          <button type="button" class="ua-chip" data-ua-preset="26-37">Bab 26–37</button>
          <button type="button" class="ua-chip" data-ua-preset="38-50">Bab 38–50</button>
          <button type="button" class="ua-chip" data-ua-preset="reset">Reset</button>
        </div>
        <div class="ua-bab-grid">${babGridHtml}</div>
      </section>

      <section class="ua-card">
        <div class="ua-section-head">
          <div>
            <h2>2. Kategori Soal &amp; Kuota</h2>
            <p class="ua-muted" style="margin:2px 0 0;">Gabungkan bebas atau pakai preset cepat. ${esc(unseenNote)}</p>
          </div>
        </div>

        <div class="ua-row" style="margin-bottom:10px;">
          <button type="button" class="ua-chip" id="btnUaCatPresetBank">⚡ Bank Saja (Cepat)</button>
          <button type="button" class="ua-chip" id="btnUaCatPresetAll">⚡ Komplit 4 Skill</button>
        </div>

        <div class="ua-choice-grid">
          <div class="ua-cat-card ${s.includeBank ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaBank" ${s.includeBank ? "checked" : ""}> 📘 Bank Bab (Edisi 2)</span>
              <span class="ua-badge">${s.includeBank ? `${s.totalDesired || 0} soal` : "Nonaktif"}</span>
            </label>
            ${
              s.includeBank
                ? `<div class="ua-input-row">
                    <div class="ua-field">
                      <label for="inpUaQuota">Kuota/Bab (1–10)</label>
                      <input type="number" class="ua-num-input" id="inpUaQuota" min="1" max="10" value="${esc(s.quotaInput ?? s.quotaPerBab)}">
                    </div>
                    <div class="ua-field">
                      <label for="inpUaTotal">Total Bank (maks ${Math.min(250, check.k * 10)})</label>
                      <input type="number" class="ua-num-input" id="inpUaTotal" min="1" max="250" value="${esc(s.totalInput ?? s.totalDesired)}">
                    </div>
                  </div>
                  <div class="ua-row">
                    <button type="button" class="ua-chip ${s.bankTypeFilter === "all" ? "is-active" : ""}" data-ua-bfilter="all">Campur (PG + Ketik)</button>
                    <button type="button" class="ua-chip ${s.bankTypeFilter === "mcq_only" ? "is-active" : ""}" data-ua-bfilter="mcq_only">Pilihan Ganda Saja</button>
                  </div>`
                : ""
            }
          </div>

          <div class="ua-cat-card ${s.includeKaiwa ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaKaiwa" ${s.includeKaiwa ? "checked" : ""}> 💬 Kaiwa (Buku + Situasi + Kasual)</span>
              <span class="ua-badge">${s.includeKaiwa ? `${s.kaiwaCount} soal` : "Opsional"}</span>
            </label>
            ${
              s.includeKaiwa
                ? `<div class="ua-row">
                    ${[4, 8, 12]
                      .map((n) => `<button type="button" class="ua-chip ${s.kaiwaCount === n ? "is-active" : ""}" data-ua-kaiwa="${n}">${n} Soal</button>`)
                      .join("")}
                  </div>`
                : ""
            }
          </div>

          <div class="ua-cat-card ${s.includeDokkai ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaDokkai" ${s.includeDokkai ? "checked" : ""}> 📖 Dokkai (Bacaan Utuh · 3 Sesi)</span>
              <span class="ua-badge">${s.includeDokkai ? `${s.dokkaiPassages} bacaan (${s.dokkaiPassages * 4} soal)` : "Opsional"}</span>
            </label>
            ${
              s.includeDokkai
                ? `<div class="ua-row">
                    ${[1, 2, 3]
                      .map((n) => `<button type="button" class="ua-chip ${s.dokkaiPassages === n ? "is-active" : ""}" data-ua-dokkai="${n}">${n} Bacaan (${n * 4} Soal)</button>`)
                      .join("")}
                  </div>`
                : ""
            }
          </div>

          <div class="ua-cat-card ${s.includeChoukai ? "is-on" : ""}">
            <label class="ua-cat-toggle">
              <span><input type="checkbox" id="chkUaChoukai" ${s.includeChoukai ? "checked" : ""}> 🎧 Choukai (Listening · 3 Sesi)</span>
              <span class="ua-badge">${s.includeChoukai ? `${s.choukaiCount} soal` : "Opsional"}</span>
            </label>
            ${
              s.includeChoukai
                ? `<div class="ua-row">
                    ${[4, 8, 12]
                      .map((n) => `<button type="button" class="ua-chip ${s.choukaiCount === n ? "is-active" : ""}" data-ua-choukai="${n}">${n} Soal</button>`)
                      .join("")}
                  </div>
                  <div class="ua-banner is-warn" style="font-size:12px;">
                    🔊 <strong>Peringatan Audio:</strong> Karena Choukai dicentang, tahap cek suara singkat (atau fallback Mode Transkrip) dijalankan sebelum ujian dimulai.
                  </div>`
                : ""
            }
          </div>
        </div>
      </section>

      <section class="ua-card">
        <div class="ua-section-head">
          <h2>3. Timer &amp; Mode Koreksi</h2>
        </div>

        <div class="ua-choice-grid" style="margin-bottom:10px;">
          <button type="button" class="ua-choice-card ${s.timerMode === "none" ? "is-selected" : ""}" data-ua-timer="none">
            <span class="ua-choice-title">🌿 Santai (Stopwatch)</span>
            <span class="ua-choice-desc">Tanpa batas waktu, jam stopwatch tetap berjalan naik.</span>
          </button>
          <button type="button" class="ua-choice-card ${s.timerMode === "per_q" ? "is-selected" : ""}" data-ua-timer="per_q">
            <span class="ua-choice-title">⏱ Waktu Per Soal (5–300 detik)</span>
            <span class="ua-choice-desc">Setiap soal memiliki hitungan mundur sendiri.</span>
          </button>
          <button type="button" class="ua-choice-card ${s.timerMode === "total_min" || s.timerMode === "total_60" ? "is-selected" : ""}" data-ua-timer="total_min">
            <span class="ua-choice-title">⌛ Total Menit Bebas (1–180m)</span>
            <span class="ua-choice-desc">Atur durasi bebas 1–180 menit atau preset cepat.</span>
          </button>
        </div>

        ${
          s.timerMode === "per_q"
            ? `<div class="ua-field" style="margin-bottom:12px;">
                <label for="inpUaPerQSec">Detik per Soal (5–300)</label>
                <div class="ua-row">
                  <input type="number" class="ua-num-input" style="max-width:110px;" id="inpUaPerQSec" min="5" max="300" value="${esc(s.perQSecondsInput ?? s.perQSeconds)}">
                  ${[15, 20, 30, 45, 60]
                    .map((sec) => `<button type="button" class="ua-chip ${Number(s.perQSeconds) === sec ? "is-active" : ""}" data-ua-psec="${sec}">${sec}d</button>`)
                    .join("")}
                </div>
              </div>`
            : s.timerMode === "total_min" || s.timerMode === "total_60"
            ? `<div class="ua-field" style="margin-bottom:12px;">
                <label for="inpUaTotalMin">Total Menit Ujian (1–180)</label>
                <div class="ua-row">
                  <input type="number" class="ua-num-input" style="max-width:110px;" id="inpUaTotalMin" min="1" max="180" value="${esc(s.totalMinutesInput ?? s.totalMinutes ?? 60)}">
                  ${[15, 30, 45, 60, 90]
                    .map((min) => `<button type="button" class="ua-chip ${Number(s.totalMinutes ?? 60) === min ? "is-active" : ""}" data-ua-pmin="${min}">${min}m</button>`)
                    .join("")}
                </div>
              </div>`
            : ""
        }

        <div class="ua-choice-grid">
          <button type="button" class="ua-choice-card ${s.correctionMode === "drill" ? "is-selected" : ""}" data-ua-corr="drill">
            <span class="ua-choice-title">⚡ Langsung Koreksi (Drill)</span>
            <span class="ua-choice-desc">Langsung tampil benar/salah + penjelasan lengkap tiap soal. Audio Choukai bebas putar ulang.</span>
          </button>
          <button type="button" class="ua-choice-card ${s.correctionMode === "end" ? "is-selected" : ""}" data-ua-corr="end">
            <span class="ua-choice-title">📝 Simulasi Akhir (Koreksi di Akhir)</span>
            <span class="ua-choice-desc">Bebas lompat nomor &amp; ubah jawaban. Audio Choukai maksimal 2×/soal. Pembahasan terbuka di akhir.</span>
          </button>
        </div>
      </section>

      ${
        check.errors.length > 0 || state.setupError
          ? `<section class="ua-card ua-banner is-danger">
              <strong>⚠️ Periksa Pengaturan:</strong>
              <ul style="margin:6px 0 0; padding-left:18px;">
                ${check.errors.map((e) => `<li>${esc(e)}</li>`).join("")}
                ${state.setupError ? `<li>${esc(state.setupError)}</li>` : ""}
              </ul>
            </section>`
          : ""
      }

      <section class="ua-card">
        <div class="ua-run-meta">
          <div>
            <strong>Total Estimasi: ${check.estimatedTotal} Soal</strong>
            <p class="ua-muted" style="margin:2px 0 0;">Urutan kategori rapi: Bank → Kaiwa → Dokkai → Choukai.</p>
          </div>
          <button type="button" class="ua-btn ua-btn-primary" id="btnUaLaunch" ${!check.valid ? "disabled" : ""}>
            ${s.includeChoukai ? "🔊 Cek Audio & Mulai →" : "Mulai Ujian Akhir →"}
          </button>
        </div>
      </section>
    `;
  }

  function renderAudioGateScreen() {
    const support = assessAudioSupport(window);
    const total = (state.assembled && state.assembled.questions.length) || 0;
    const cls = support.tone === "danger" ? "is-danger" : support.tone === "warn" ? "is-warn" : "is-ok";

    return `
      <section class="ua-card">
        <span class="ua-badge is-warn">🔊 Audio Gate Kondisional (Choukai Terpilih)</span>
        <h2 style="margin:8px 0 4px;">Pastikan Suara HP Siap Diputar</h2>
        <p class="ua-muted" style="margin:0 0 12px;">
          Paket ujianmu (${total} soal) mencakup soal <strong>Choukai (Listening)</strong>. Cek audio terlebih dahulu atau pilih Mode Transkrip jika perangkat tanpa TTS Jepang.
        </p>

        <div class="ua-banner ${cls}" style="margin-bottom:12px;">
          <strong>${esc(support.title)}:</strong> ${esc(support.message)}
        </div>

        <div class="ua-row">
          <button type="button" class="ua-btn ua-btn-primary" id="btnUaTestAudio" ${!support.canPlay ? "disabled" : ""}>
            ${state.audioPlaying ? "🔊 Memutar Contoh..." : "🔊 Tes Suara Jepang Sekarang"}
          </button>
          <button type="button" class="ua-btn" id="btnUaForceTranscript">📜 Lanjut Mode Transkrip</button>
          <button type="button" class="ua-btn" id="btnUaBackSetup">← Ubah Setup</button>
        </div>

        <p class="ua-muted" style="margin:10px 0 0;">
          ${esc(state.audioStatus || "Klik tombol Tes Suara untuk mendengar: 「こんにちは。テストの おとが きこえますか。」")}
        </p>

        ${
          state.audioTested
            ? `<div class="ua-row" style="margin-top:12px;">
                <button type="button" class="ua-btn ua-btn-ok" id="btnUaAudioOk">✓ Suara Jelas → Mulai Ujian</button>
              </div>`
            : ""
        }
      </section>
    `;
  }

  function renderRunningScreen() {
    const s = state.session;
    if (!s) return "";
    const q = s.questions[s.step];
    const total = s.questions.length;
    const isDrill = s.correctionMode === "drill";
    const rec = s.answers[q.uid] || null;
    const isAnswered = Boolean(rec);
    const answeredCount = Object.keys(s.answers).length;
    const pct = Math.round(((s.step + 1) / total) * 100);

    let extraTopHtml = "";
    if (q.category === "dokkai" && Array.isArray(q.passage)) {
      const showTrans = isDrill && isAnswered;
      extraTopHtml = `
        <details class="ua-passage-details" open>
          <summary>📖 Bacaan Dokkai: ${esc(q.passageTitle || "Teks Bacaan")}</summary>
          <div style="margin-top:6px;">
            ${q.passage
              .map(
                (line, li) => `
              <div class="ua-passage-row">
                <span class="ua-passage-num">${li + 1}</span>
                <div style="flex:1;">
                  <div style="font-family:var(--font-jp); font-size:15px;">${formatJpHtml(line.jp)}</div>
                  ${showTrans && line.id ? `<div class="ua-muted">${esc(line.id)}</div>` : ""}
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </details>
      `;
    } else if (q.category === "choukai") {
      const usedPlays = Number(s.choukaiPlays[q.uid]) || 0;
      const canPlay = canPlayMobileChoukai({ correctionMode: s.correctionMode, playsMap: s.choukaiPlays, uid: q.uid });
      const remText = isDrill
        ? `Diputar ${usedPlays}× (Bebas ulang)`
        : `Sisa Putar: ${Math.max(0, LISTENING_MAX_PLAYS_END - usedPlays)} / ${LISTENING_MAX_PLAYS_END}`;
      const showTranscriptNow = s.transcriptMode || (isDrill && isAnswered);
      extraTopHtml = `
        <div class="ua-listen-box">
          <div class="ua-run-meta" style="margin-bottom:6px;">
            <strong>🎧 Audio Listening${s.transcriptMode ? " · Mode Transkrip" : ""}</strong>
            <span class="ua-badge is-accent">${esc(remText)}</span>
          </div>
          <p class="ua-muted" style="margin:0 0 8px;">
            ${s.transcriptMode ? "Mode Transkrip aktif — dialog ditampilkan langsung." : isDrill ? "Transkrip akan terbuka otomatis setelah kamu menjawab." : "Mode Simulasi: Transkrip disembunyikan hingga selesai."}
          </p>
          <div class="ua-row">
            ${
              state.audioPlaying
                ? `<button type="button" class="ua-btn ua-btn-danger" id="btnUaStopPlay">⏹ Hentikan</button>`
                : `<button type="button" class="ua-btn ua-btn-primary" id="btnUaPlayChoukai" ${!canPlay ? "disabled" : ""}>${canPlay ? "🎧 Putar Audio Soal" : "🔒 Batas 2× Habis"}</button>`
            }
          </div>
          ${
            showTranscriptNow && Array.isArray(q.audioLines)
              ? `<div style="margin-top:8px; padding-top:8px; border-top:1px solid var(--color-border);">
                  ${q.audioLines
                    .map(
                      (l) => `<div style="margin-top:4px;">
                        <strong>${formatJpHtml(l.speaker || "A")}:</strong> ${formatJpHtml(l.jp)}
                        ${isAnswered && l.id ? `<div class="ua-muted">${esc(l.id)}</div>` : ""}
                      </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      `;
    }

    let questionBodyHtml = "";
    if (q.type === "input") {
      const val = rec ? rec.inputValue || "" : "";
      const inputCls = isDrill && isAnswered ? (rec.ok ? "is-correct" : "is-wrong") : "";
      questionBodyHtml = `
        <div class="ua-field" style="margin-top:10px;">
          <input type="text" class="ua-text-input ${inputCls}" id="uaTextInput" value="${esc(val)}" placeholder="${esc(q.placeholder || "Ketik jawaban...")}" autocomplete="off" ${isDrill && isAnswered ? "disabled" : ""}>
          ${!(isDrill && isAnswered) ? `<button type="button" class="ua-btn ua-btn-primary" id="btnUaSubmitInput" style="margin-top:6px;">Periksa Jawaban</button>` : ""}
        </div>
      `;
    } else {
      const hideOptFurigana = q.category === "choukai" && !isDrill && !s.transcriptMode;
      questionBodyHtml = `
        <div class="ua-opt-list">
          ${(q.options || [])
            .map((opt, oi) => {
              let cls = "ua-opt-btn";
              if (rec && rec.selectedOption === oi) cls += " is-selected";
              if (isDrill && isAnswered) {
                if (oi === q.answer) cls += " is-correct";
                else if (rec && rec.selectedOption === oi) cls += " is-wrong";
              }
              const optHtml = hideOptFurigana ? esc(stripFuriganaForTts(opt.jp)) : formatJpHtml(opt.jp);
              return `
                <button type="button" class="${cls}" data-ua-opt="${oi}" ${isDrill && isAnswered ? "disabled" : ""}>
                  <span class="ua-opt-letter">${"ABCD"[oi]}</span>
                  <div style="flex:1;">
                    <div style="font-family:var(--font-jp);">${optHtml}</div>
                    ${state.showRomaji && opt.romaji && !hideOptFurigana ? `<div class="ua-muted" style="font-size:12px;">${esc(opt.romaji)}</div>` : ""}
                  </div>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }

    let drillFeedbackHtml = "";
    if (isDrill && isAnswered) {
      const quick = getQuestionQuickAnswer(q);
      drillFeedbackHtml = `
        <div class="ua-banner ${rec.ok ? "is-ok" : "is-danger"}" style="margin-top:12px;">
          <strong>${rec.ok ? "✓ Benar!" : rec.timedOut ? "⏱ Waktu Soal Habis!" : "✕ Belum Tepat"}</strong>
          ${quick ? `<div style="margin-top:4px;"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(quick)}</div>` : ""}
          ${q.explain && q.explain !== quick ? `<div style="margin-top:4px;">${formatJpHtml(q.explain)}</div>` : ""}
          ${q.type === "mcq" ? renderOptionBreakdownHtml(q, rec.selectedOption, { clsPrefix: "ua-opt-exp", showRomaji: state.showRomaji, showOptionId: true }) : ""}
        </div>
      `;
    }

    const isSim = s.correctionMode === "end";
    const flaggedMap = sanitizeFlaggedMap(s.flagged);
    const isCurFlagged = Boolean(flaggedMap[q.uid]);
    const flaggedCount = s.questions.filter((item) => Boolean(flaggedMap[item.uid])).length;
    const unansweredCount = Math.max(0, total - answeredCount);
    const firstEmptyIdx = s.questions.findIndex((item) => !s.answers[item.uid]);
    const firstFlagIdx = s.questions.findIndex((item) => Boolean(flaggedMap[item.uid]));

    const drawerHtml = state.drawerOpen
      ? `<div class="ua-drawer-overlay" id="uaDrawerOverlay">
          <div class="ua-drawer-sheet">
            <div class="ua-run-meta">
              <strong>Peta Nomor (${answeredCount}/${total} Terjawab${isSim && flaggedCount > 0 ? ` · 🚩 Ragu: ${flaggedCount}` : ""})</strong>
              <button type="button" class="ua-chip" id="btnUaCloseDrawer">✕ Tutup</button>
            </div>
            <div class="ua-num-grid">
              ${s.questions
                .map((item, idx) => {
                  const ans = Boolean(s.answers[item.uid]);
                  const cur = idx === s.step;
                  const flg = isSim && Boolean(flaggedMap[item.uid]);
                  return `<button type="button" class="ua-num-cell ${cur ? "is-current" : ""} ${ans ? "is-answered" : ""} ${flg ? "is-flagged" : ""}" data-ua-jump="${idx}" ${s.timerMode === "per_q" ? "disabled" : ""}>${idx + 1}</button>`;
                })
                .join("")}
            </div>
            ${
              isSim
                ? `<div class="ua-drawer-footer">
                    <button type="button" class="ua-btn ua-btn-ok" id="btnUaFinishDrawer" style="width:100%;">✓ Selesaikan &amp; Kumpulkan Ujian (${answeredCount}/${total})</button>
                  </div>`
                : ""
            }
          </div>
        </div>`
      : "";

    const confirmModalHtml = state.confirmOpen
      ? `<div class="ua-modal-overlay" id="uaConfirmModal" role="dialog" aria-modal="true" aria-labelledby="uaConfirmTitle">
          <div class="ua-modal-card">
            <h3 id="uaConfirmTitle" style="margin:0;">Apakah kamu yakin ingin menyelesaikan ujian?</h3>
            <div class="ua-muted">Terjawab: <strong>${answeredCount} / ${total}</strong></div>
            ${
              unansweredCount > 0
                ? `<div class="ua-confirm-box is-warn">
                    <div>⚠️ Masih ada <strong>${unansweredCount} soal</strong> belum dijawab.</div>
                    ${s.timerMode !== "per_q" && firstEmptyIdx >= 0 ? `<button type="button" class="ua-chip" id="btnUaConfirmJumpEmpty">Cek Soal Kosong #${firstEmptyIdx + 1}</button>` : ""}
                  </div>`
                : `<div class="ua-confirm-box is-ok">✓ Semua soal sudah terjawab.</div>`
            }
            ${
              isSim && flaggedCount > 0
                ? `<div class="ua-confirm-box is-flag">
                    <div>🚩 Ada <strong>${flaggedCount} soal</strong> ditandai ragu-ragu.</div>
                    ${s.timerMode !== "per_q" && firstFlagIdx >= 0 ? `<button type="button" class="ua-chip is-flag" id="btnUaConfirmJumpFlag">Cek Soal Ragu #${firstFlagIdx + 1}</button>` : ""}
                  </div>`
                : ""
            }
            <div class="ua-modal-actions">
              <button type="button" class="ua-btn" id="btnUaConfirmCancel">← Lanjut Kerjakan</button>
              <button type="button" class="ua-btn ua-btn-ok" id="btnUaConfirmOk">✓ Ya, Selesai &amp; Lihat Skor</button>
            </div>
          </div>
        </div>`
      : "";

    return `
      <section class="ua-card">
        <div class="ua-run-meta">
          <div class="ua-row">
            <span class="ua-badge is-accent">${formatJpHtml(q.badge || q.category)}</span>
            <span class="ua-badge">${s.step + 1} / ${total}</span>
            <span class="ua-badge ua-clock ${s.timerMode === "none" ? "is-stopwatch" : "is-warn"}" id="uaClockBadge">⏱ ${formatClock(s.timerMode === "none" ? s.elapsedSec || 0 : s.timeLeftSec)}</span>
            ${isSim && flaggedCount > 0 ? `<span class="ua-badge is-flag">🚩 ${flaggedCount}</span>` : ""}
          </div>
          <div class="ua-row">
            <button type="button" class="ua-chip" id="btnUaOpenDrawer">☰ Nomor</button>
            ${isSim ? `<button type="button" class="ua-chip is-finish-top" id="btnUaFinishTop">✓ Selesai (${answeredCount}/${total})</button>` : ""}
          </div>
        </div>
        <div class="ua-progress-track"><div class="ua-progress-fill" style="width:${pct}%"></div></div>
      </section>

      <section class="ua-card">
        ${isSim ? `<div class="ua-flag-row"><button type="button" class="ua-chip ua-flag-btn ${isCurFlagged ? "is-flagged" : ""}" id="btnUaFlag">${isCurFlagged ? "🚩 Ditandai Ragu" : "🏳️ Tandai Ragu-ragu"}</button></div>` : ""}
        ${extraTopHtml}
        ${q.sub ? `<div class="ua-muted" style="margin-top:6px;">${formatJpHtml(q.sub)}</div>` : ""}
        <div class="ua-prompt-jp">${formatJpHtml(q.prompt)}</div>
        ${state.showRomaji && (q.promptRomaji || q.category === "choukai") ? `<div class="ua-muted">${esc(q.promptRomaji || jpFuriganaToRomaji(q.prompt || ""))}</div>` : ""}
        ${questionBodyHtml}
        ${drillFeedbackHtml}
      </section>

      <section class="ua-card">
        <div class="ua-run-meta">
          <button type="button" class="ua-btn" id="btnUaPrev" ${s.step <= 0 || s.timerMode === "per_q" ? "disabled" : ""}>← Sebelumnya</button>
          ${
            s.step + 1 < total
              ? `<button type="button" class="ua-btn ua-btn-primary" id="btnUaNext">Berikutnya →</button>`
              : `<button type="button" class="ua-btn ua-btn-ok" id="btnUaFinishLast">✓ Selesai &amp; Lihat Skor</button>`
          }
        </div>
      </section>
      ${drawerHtml}
      ${confirmModalHtml}
    `;
  }

  function renderResultScreen() {
    const r = state.result;
    if (!r) return "";
    const sc = r.score;
    const flaggedMap = sanitizeFlaggedMap(r.flagged);
    const wrongs = r.questions.filter((q) => !r.answers[q.uid]?.ok);
    const flaggedList = r.questions.filter((q) => Boolean(flaggedMap[q.uid]));
    const showFlagFilter = r.correctionMode === "end" || flaggedList.length > 0;
    const listToShow =
      state.reviewFilter === "wrong"
        ? wrongs
        : state.reviewFilter === "flagged"
        ? flaggedList
        : r.questions;
    const remLabel =
      r.timerMode === "total_min" || r.timerMode === "total_60"
        ? formatExamDurationLabel(r.timeLeftSec || 0)
        : r.timerMode === "per_q"
        ? `Per Soal (${r.perQSeconds || 30}d/soal)`
        : "Tanpa Batas (Stopwatch)";

    return `
      <section class="ua-card ua-banner ${sc.pct >= 75 ? "is-ok" : "is-warn"}">
        <span class="ua-badge ${sc.pct >= 75 ? "is-ok" : "is-warn"}">${esc(r.finishReason)}</span>
        <h2 style="margin:6px 0 4px;">Skor Akhir N4: ${sc.pct}% (${sc.totalCorrect} / ${sc.totalQuestions} Benar)</h2>
        <p class="ua-muted" style="margin:0;">${esc(state.savedBanner)}</p>
        <div class="ua-time-summary">
          <div class="ua-stat-box">
            <span class="ua-time-lbl">⏱ Waktu Mengerjakan</span>
            <strong>${esc(formatExamDurationLabel(r.elapsedSec || 0))}</strong>
          </div>
          <div class="ua-stat-box">
            <span class="ua-time-lbl">⌛ Waktu Sisa</span>
            <strong>${esc(remLabel)}</strong>
          </div>
        </div>
        <div class="ua-stat-grid">
          ${sc.categories
            .map(
              (c) => `<div class="ua-stat-box">
                <strong>${esc(c.title)}</strong>
                <div>${c.correct} / ${c.total} (${c.pct}%)</div>
              </div>`
            )
            .join("")}
        </div>
        ${
          sc.weakBabs.length > 0
            ? `<div style="margin-top:10px;font-size:12.5px;">
                <strong>🎯 Bab Perlu Penguatan:</strong>
                ${sc.weakBabs.map((w) => `Bab ${w.bab} (${w.wrongCount} salah)`).join(" · ")}
              </div>`
            : ""
        }
        <div class="ua-row" style="margin-top:12px;">
          ${wrongs.length > 0 ? `<button type="button" class="ua-btn ua-btn-primary" id="btnUaRetryWrong">🔁 Ulangi ${wrongs.length} Soal Salah</button>` : ""}
          <button type="button" class="ua-btn" id="btnUaBackToSetup">⚙️ Setup Baru</button>
          <a class="ua-btn" href="../">← Mode Mobile</a>
        </div>
      </section>

      <section class="ua-card">
        <div class="ua-run-meta" style="margin-bottom:10px;">
          <strong>Pembahasan Lengkap (${listToShow.length})</strong>
          <div class="ua-row">
            <button type="button" class="ua-chip ${state.reviewFilter === "all" ? "is-active" : ""}" data-ua-rfilter="all">Semua (${r.questions.length})</button>
            <button type="button" class="ua-chip ${state.reviewFilter === "wrong" ? "is-active" : ""}" data-ua-rfilter="wrong">Salah Saja (${wrongs.length})</button>
            ${showFlagFilter ? `<button type="button" class="ua-chip ${state.reviewFilter === "flagged" ? "is-active" : ""}" data-ua-rfilter="flagged">🚩 Ragu-ragu (${flaggedList.length})</button>` : ""}
          </div>
        </div>
        <div class="ua-choice-grid">
          ${listToShow
            .map((q) => {
              const rec = r.answers[q.uid] || {};
              const ok = Boolean(rec.ok);
              const isFlg = Boolean(flaggedMap[q.uid]);
              const quick = getQuestionQuickAnswer(q);
              return `
                <article class="ua-review-item ${ok ? "is-ok" : "is-bad"}">
                  <div class="ua-run-meta">
                    <span class="ua-badge">${formatJpHtml(q.badge || q.category)} · #${q.number}</span>
                    <div class="ua-row">
                      ${isFlg ? `<span class="ua-badge is-flag">🚩 Ditandai Ragu</span>` : ""}
                      <span class="ua-badge ${ok ? "is-ok" : "is-danger"}">${ok ? "✓ Benar" : "✕ Salah"}</span>
                    </div>
                  </div>
                  <div style="font-family:var(--font-jp);font-weight:700;">${formatJpHtml(q.prompt)}</div>
                  ${quick ? `<div style="font-size:12.5px;"><strong>⚡ Kunci Cepat:</strong> ${formatJpHtml(quick)}</div>` : ""}
                  ${q.explain && q.explain !== quick ? `<div style="font-size:12.5px;margin-top:2px;">${formatJpHtml(q.explain)}</div>` : ""}
                  ${q.type === "input" ? `<div class="ua-muted">Jawabanmu: <strong>${esc(rec.inputValue || "(kosong)")}</strong> · Benar: <strong>${esc(q.displayAnswer || q.accepted?.[0] || "")}</strong></div>` : ""}
                  ${q.type === "mcq" ? renderOptionBreakdownHtml(q, rec.selectedOption, { clsPrefix: "ua-opt-exp", showRomaji: state.showRomaji, showOptionId: true }) : ""}
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
  }

  function render() {
    const root = document.getElementById("uaRoot");
    if (!root) return;
    syncTopBar();
    if (state.phase === "audio_gate") root.innerHTML = renderAudioGateScreen();
    else if (state.phase === "running") root.innerHTML = renderRunningScreen();
    else if (state.phase === "result") root.innerHTML = renderResultScreen();
    else root.innerHTML = renderSetupScreen();
  }

  function recordCurrentMcqAnswer(optIdx) {
    const s = state.session;
    if (!s) return;
    const q = s.questions[s.step];
    if (!q || q.type !== "mcq") return;
    if (s.correctionMode === "drill" && s.answers[q.uid]) return;
    const ok = gradeFinalQuestion(q, { selectedOption: optIdx });
    s.answers[q.uid] = { selectedOption: optIdx, ok };
    saveDraftNow();
    render();
  }

  function recordCurrentInputAnswer(val) {
    const s = state.session;
    if (!s) return;
    const q = s.questions[s.step];
    if (!q || q.type !== "input") return;
    const raw = String(val || "").trim();
    if (!raw) return;
    const ok = gradeFinalQuestion(q, { inputValue: raw });
    s.answers[q.uid] = { inputValue: raw, ok };
    saveDraftNow();
    render();
  }

  function bindUi() {
    applyTheme(state.theme);
    document.getElementById("btnUaTheme")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
    document.getElementById("btnUaRomaji")?.addEventListener("click", () => {
      state.showRomaji = !state.showRomaji;
      render();
    });

    const root = document.getElementById("uaRoot");
    if (!root) return;

    root.addEventListener("change", (e) => {
      const t = e.target;
      if (t.matches("[data-ua-bab]")) {
        const bab = Number(t.getAttribute("data-ua-bab"));
        const set = new Set(state.setup.selectedBabs || []);
        if (t.checked) set.add(bab);
        else set.delete(bab);
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, selectedBabs: [...set] });
        saveSetupToPrefs();
        render();
      } else if (t.id === "chkUaBank" || t.id === "chkUaKaiwa" || t.id === "chkUaDokkai" || t.id === "chkUaChoukai") {
        const keyMap = {
          chkUaBank: "includeBank",
          chkUaKaiwa: "includeKaiwa",
          chkUaDokkai: "includeDokkai",
          chkUaChoukai: "includeChoukai"
        };
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, [keyMap[t.id]]: Boolean(t.checked) });
        saveSetupToPrefs();
        render();
      }
    });

    root.addEventListener("input", (e) => {
      const t = e.target;
      if (t.id === "inpUaQuota") {
        const q = Math.max(1, Math.min(10, Math.floor(Number(t.value) || 1)));
        const tot = Math.min(250, (state.setup.selectedBabs?.length || 0) * q);
        state.setup = { ...state.setup, syncMode: "quota", quotaPerBab: q, quotaInput: t.value, totalDesired: tot, totalInput: String(tot) };
        saveSetupToPrefs();
      } else if (t.id === "inpUaTotal") {
        const tot = Math.max(1, Math.min(250, Math.floor(Number(t.value) || 1)));
        state.setup = { ...state.setup, syncMode: "custom_total", totalDesired: tot, totalInput: t.value };
        saveSetupToPrefs();
      } else if (t.id === "inpUaPerQSec") {
        const sec = Math.max(5, Math.min(300, Math.floor(Number(t.value) || 30)));
        state.setup = { ...state.setup, perQSeconds: sec, perQSecondsInput: t.value };
        saveSetupToPrefs();
      } else if (t.id === "inpUaTotalMin") {
        const min = Math.floor(Number(t.value));
        state.setup = {
          ...state.setup,
          totalMinutes: Number.isFinite(min) ? min : state.setup.totalMinutes,
          totalMinutesInput: t.value
        };
        saveSetupToPrefs();
      }
    });

    root.addEventListener("click", (e) => {
      if (e.target && e.target.id === "uaConfirmModal") {
        state.confirmOpen = false;
        render();
        return;
      }
      if (e.target && e.target.id === "uaDrawerOverlay") {
        state.drawerOpen = false;
        render();
        return;
      }
      const presetBtn = e.target.closest("[data-ua-preset]");
      if (presetBtn) {
        const p = presetBtn.getAttribute("data-ua-preset");
        let babs = [];
        if (p === "all") babs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
        else if (p === "26-37") babs = Array.from({ length: 12 }, (_, i) => 26 + i);
        else if (p === "38-50") babs = Array.from({ length: 13 }, (_, i) => 38 + i);
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, selectedBabs: babs });
        saveSetupToPrefs();
        render();
        return;
      }

      if (e.target.closest("#btnUaCatPresetBank")) {
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, includeBank: true, includeKaiwa: false, includeDokkai: false, includeChoukai: false });
        saveSetupToPrefs();
        render();
        return;
      }
      if (e.target.closest("#btnUaCatPresetAll")) {
        state.setup = applyKomplit4SkillPreset(state.setup);
        saveSetupToPrefs();
        render();
        return;
      }

      const bf = e.target.closest("[data-ua-bfilter]");
      if (bf) {
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, bankTypeFilter: bf.getAttribute("data-ua-bfilter") });
        saveSetupToPrefs();
        render();
        return;
      }
      const kCnt = e.target.closest("[data-ua-kaiwa]");
      if (kCnt) {
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, kaiwaCount: Number(kCnt.getAttribute("data-ua-kaiwa")) });
        saveSetupToPrefs();
        render();
        return;
      }
      const dCnt = e.target.closest("[data-ua-dokkai]");
      if (dCnt) {
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, dokkaiPassages: Number(dCnt.getAttribute("data-ua-dokkai")) });
        saveSetupToPrefs();
        render();
        return;
      }
      const cCnt = e.target.closest("[data-ua-choukai]");
      if (cCnt) {
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, choukaiCount: Number(cCnt.getAttribute("data-ua-choukai")) });
        saveSetupToPrefs();
        render();
        return;
      }
      const tm = e.target.closest("[data-ua-timer]");
      if (tm) {
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, timerMode: tm.getAttribute("data-ua-timer") });
        saveSetupToPrefs();
        render();
        return;
      }
      const psec = e.target.closest("[data-ua-psec]");
      if (psec) {
        const sVal = Number(psec.getAttribute("data-ua-psec"));
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, perQSeconds: sVal, perQSecondsInput: String(sVal) });
        saveSetupToPrefs();
        render();
        return;
      }
      const pmin = e.target.closest("[data-ua-pmin]");
      if (pmin) {
        const mVal = Number(pmin.getAttribute("data-ua-pmin"));
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, totalMinutes: mVal, totalMinutesInput: String(mVal) });
        saveSetupToPrefs();
        render();
        return;
      }
      const corr = e.target.closest("[data-ua-corr]");
      if (corr) {
        state.setup = sanitizeMobileFinalSetup({ ...state.setup, correctionMode: corr.getAttribute("data-ua-corr") });
        saveSetupToPrefs();
        render();
        return;
      }

      const btn = e.target.closest("button");
      if (!btn) return;
      const id = btn.id;

      if (id === "btnUaResumeDraft") {
        const draft = readSavedDraft();
        if (draft) {
          state.session = draft;
          state.phase = "running";
          render();
          startSessionTimer();
        }
      } else if (id === "btnUaDiscardDraft") {
        clearDraft();
        render();
      } else if (id === "btnUaLaunch") {
        state.setupError = "";
        const { active } = getStoreAndPrefs();
        const assembled = assembleMobileFinalExam(state.setup, readWindowPools(), {
          seenCounts: active?.finalSeenCounts || {}
        });
        if (!assembled.valid) {
          state.setupError = assembled.errors.join(" ");
          render();
          return;
        }
        state.assembled = assembled;
        if (canSkipAudioGate(assembled.questions)) {
          beginExamSession({ setup: assembled.setup, questions: assembled.questions });
        } else {
          state.audioTested = false;
          state.audioStatus = "";
          state.phase = "audio_gate";
          render();
        }
      } else if (id === "btnUaTestAudio") {
        playAudioTestSample();
      } else if (id === "btnUaBackSetup" || id === "btnUaBackToSetup") {
        stopAudio();
        stopExamTimer();
        state.confirmOpen = false;
        state.drawerOpen = false;
        state.phase = "setup";
        render();
      } else if (id === "btnUaAudioOk" && state.assembled) {
        beginExamSession({ setup: state.assembled.setup, questions: state.assembled.questions, transcriptMode: false });
      } else if (id === "btnUaForceTranscript" && state.assembled) {
        beginExamSession({ setup: state.assembled.setup, questions: state.assembled.questions, transcriptMode: true });
      } else if (id === "btnUaPlayChoukai" && state.session) {
        playChoukaiQuestionAudio(state.session.questions[state.session.step]);
      } else if (id === "btnUaStopPlay") {
        stopAudio();
        render();
      } else if (btn.hasAttribute("data-ua-opt")) {
        recordCurrentMcqAnswer(Number(btn.getAttribute("data-ua-opt")));
      } else if (id === "btnUaSubmitInput") {
        const inp = document.getElementById("uaTextInput");
        recordCurrentInputAnswer(inp?.value || "");
      } else if (id === "btnUaPrev" && state.session && state.session.step > 0) {
        stopAudio();
        state.session.step -= 1;
        if (state.session.timerMode === "per_q") state.session.timeLeftSec = state.session.perQSeconds;
        saveDraftNow();
        render();
      } else if (id === "btnUaNext" && state.session && state.session.step + 1 < state.session.questions.length) {
        stopAudio();
        state.session.step += 1;
        if (state.session.timerMode === "per_q") state.session.timeLeftSec = state.session.perQSeconds;
        saveDraftNow();
        render();
      } else if (id === "btnUaOpenDrawer" && state.session) {
        state.drawerOpen = true;
        render();
      } else if (id === "btnUaCloseDrawer") {
        state.drawerOpen = false;
        render();
      } else if (btn.hasAttribute("data-ua-jump") && state.session) {
        stopAudio();
        state.session.step = Number(btn.getAttribute("data-ua-jump")) || 0;
        state.drawerOpen = false;
        if (state.session.timerMode === "per_q") state.session.timeLeftSec = state.session.perQSeconds;
        saveDraftNow();
        render();
      } else if (id === "btnUaFlag" && state.session && state.session.correctionMode === "end") {
        const curQ = state.session.questions[state.session.step];
        if (curQ) {
          state.session.flagged = sanitizeFlaggedMap(state.session.flagged);
          if (state.session.flagged[curQ.uid]) delete state.session.flagged[curQ.uid];
          else state.session.flagged[curQ.uid] = true;
          saveDraftNow();
          render();
        }
      } else if (id === "btnUaFinishTop" || id === "btnUaFinishDrawer" || id === "btnUaFinishLast") {
        state.drawerOpen = false;
        state.confirmOpen = true;
        render();
      } else if (id === "btnUaConfirmOk") {
        finishSession("Diselesaikan peserta");
      } else if (id === "btnUaConfirmCancel") {
        state.confirmOpen = false;
        render();
      } else if (id === "btnUaConfirmJumpEmpty" && state.session) {
        const idx = state.session.questions.findIndex((item) => !state.session.answers[item.uid]);
        state.confirmOpen = false;
        if (idx >= 0) {
          stopAudio();
          state.session.step = idx;
          saveDraftNow();
        }
        render();
      } else if (id === "btnUaConfirmJumpFlag" && state.session) {
        const fMap = sanitizeFlaggedMap(state.session.flagged);
        const idx = state.session.questions.findIndex((item) => Boolean(fMap[item.uid]));
        state.confirmOpen = false;
        if (idx >= 0) {
          stopAudio();
          state.session.step = idx;
          saveDraftNow();
        }
        render();
      } else if (e.target.id === "uaConfirmModal") {
        state.confirmOpen = false;
        render();
      } else if (btn.hasAttribute("data-ua-rfilter")) {
        const rf = btn.getAttribute("data-ua-rfilter");
        state.reviewFilter = rf === "wrong" || rf === "flagged" ? rf : "all";
        render();
      } else if (id === "btnUaRetryWrong" && state.result) {
        const wrongs = state.result.questions
          .filter((q) => !state.result.answers[q.uid]?.ok)
          .map((q, idx) => ({ ...q, uid: `mob_ua_retry_${idx + 1}`, number: idx + 1 }));
        if (wrongs.length > 0) {
          beginExamSession({ setup: state.result.setup, questions: wrongs, isWrongRetry: true });
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.confirmOpen) {
          state.confirmOpen = false;
          render();
        } else if (state.drawerOpen) {
          state.drawerOpen = false;
          render();
        }
      }
    });

    window.__N4_BOOTED__ = true;
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindUi, { once: true });
  } else {
    bindUi();
  }
}
