/* View Modul Tes Akhir & Exit Exam Modal (Desktop N4).
 * Zero-Build Native ES Module. Diekstrak dari web/app.js (Issue 04 modularisasi-app-js).
 * 0 circular import & 0 cross-view import.
 */
import { BAB_RANGE, FINAL_HARD_CAP, FINAL_MAX_PER_BAB } from "../core/config.js";
import {
  buildFinalDistributionNote,
  buildFinalExamQuestions,
  formatExamDurationLabel,
  sampleChapterQuizQuestions,
  validateFinalSetup
} from "../core/final-exam.js";
import { escapeHtml, renderFuriganaHtml } from "../core/furigana.js";
import {
  incrementSeenCount,
  persistPrefs,
  persistProfileStore,
  recordProfileHistory,
  sanitizeFinalSetup,
  upsertBestScore
} from "../core/store.js";

export function createFinalExamView(ctx) {
  const { state, data, storage, ui } = ctx;
  const { getBankByBab } = data;
  const { getActiveProfile } = storage;
  const {
    $,
    showQuotaBanner,
    examBadgeLabel,
    renderQuestionExplainBox,
    renderSidebar,
    renderWorkspace
  } = ui;

  function stopFinalExamTimer() {
    if (state.finalExam?.timerId) {
      clearInterval(state.finalExam.timerId);
      state.finalExam.timerId = null;
    }
  }

  function clearFinalExamSession() {
    stopFinalExamTimer();
    state.finalConfirmOpen = false;
    state.finalExam = null;
  }

  function isFinalExamInProgress() {
    return Boolean(state.finalExam && !state.finalExam.finished);
  }

  function renderExitExamModal() {
    const backdrop = $("exitExamModalBackdrop");
    if (!backdrop) return;
    if (!state.exitExamModalOpen || !isFinalExamInProgress()) {
      backdrop.hidden = true;
      backdrop.innerHTML = "";
      return;
    }
    const fe = state.finalExam;
    const total = fe.questions?.length || 0;
    const answered = Object.keys(fe.answers || {}).length;
    const flagged = fe.flagged?.size || 0;
    backdrop.hidden = false;
    backdrop.innerHTML = `
      <div class="modal-card" style="max-width:460px;">
        <div class="modal-header">
          <h2 id="exitExamModalTitle" style="font-size:17px;">⚠️ Keluar dari Tes Akhir?</h2>
          <button type="button" class="icon-btn" id="btnCloseExitExamModal" aria-label="Tutup konfirmasi keluar">✕</button>
        </div>
        <div class="modal-body" style="display:flex;flex-direction:column;gap:12px;">
          <p style="margin:0;font-size:14px;line-height:1.55;">
            Simulasi Tes Akhir Bab 26–50 sedang berlangsung. Jika keluar sekarang, progres sesi ini akan dihentikan dan tidak disimpan.
          </p>
          <div class="trap-box" style="margin:0;">
            Terjawab: <strong>${answered} / ${total}</strong> soal${flagged > 0 ? ` · Ditandai ragu: <strong>${flagged}</strong>` : ""}
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
            <button type="button" class="pill-btn" id="btnExitExamCancel">Lanjutkan Tes</button>
            <button type="button" class="pill-btn pill-btn-warn" id="btnExitExamConfirm">Ya, Keluar &amp; Hentikan Tes</button>
          </div>
        </div>
      </div>
    `;
  }

  function openExitExamModal(onConfirm) {
    state.exitExamModalOpen = true;
    state.pendingExitExamAction = typeof onConfirm === "function" ? onConfirm : null;
    renderExitExamModal();
  }

  function closeExitExamModal() {
    state.exitExamModalOpen = false;
    state.pendingExitExamAction = null;
    renderExitExamModal();
  }

  function guardLeaveFinalExam(onProceed) {
    if (!isFinalExamInProgress()) {
      if (typeof onProceed === "function") onProceed();
      return true;
    }
    openExitExamModal(() => {
      clearFinalExamSession();
      if (typeof onProceed === "function") onProceed();
    });
    return false;
  }

  function formatExamClock(seconds) {
    const s = Math.max(0, Math.floor(Number(seconds) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function finishFinalExam(reason = "Diselesaikan peserta") {
    const fe = state.finalExam;
    if (!fe) return;
    stopFinalExamTimer();
    state.finalConfirmOpen = false;
    fe.finished = true;
    fe.finishReason = reason;
    let correct = 0;
    fe.questions.forEach((q, i) => {
      if (fe.answers[i] === q.answer) correct += 1;
    });
    const prof = getActiveProfile();
    prof.seenBankCounts = prof.seenBankCounts || {};
    prof.seenBankIds = prof.seenBankIds || {};
    fe.questions.forEach((q) => {
      if (q?.id && q?.bab) {
        const bKey = String(q.bab);
        prof.seenBankCounts[bKey] = prof.seenBankCounts[bKey] || {};
        incrementSeenCount(prof.seenBankCounts[bKey], q.id);
        const seenSet = new Set(prof.seenBankIds[bKey] || []);
        seenSet.add(q.id);
        prof.seenBankIds[bKey] = [...seenSet];
      }
    });
    prof.finalExam = upsertBestScore(prof.finalExam, correct, fe.questions.length);
    prof.finalExam.lastBabCount = fe.selectedBabs.length;
    prof.finalExam.lastReason = reason;
    recordProfileHistory(prof, {
      kind: "final_exam",
      scope: `${fe.selectedBabs.length}_bab`,
      label: `Tes Akhir N4 (${fe.selectedBabs.length} bab · ${fe.correctionMode === "drill" ? "Drill" : "Simulasi"})`,
      correct,
      total: fe.questions.length
    });
    showQuotaBanner(persistProfileStore(window.localStorage, state.store));
    renderSidebar();
    renderWorkspace();
  }

  function startFinalExamTimerInterval() {
    stopFinalExamTimer();
    const fe = state.finalExam;
    if (!fe || fe.finished) return;
    fe.timerId = setInterval(() => {
      const cur = state.finalExam;
      if (!cur || cur.finished) {
        stopFinalExamTimer();
        return;
      }
      cur.elapsedSec = (cur.elapsedSec || 0) + 1;
      const el = $("feTimerDisplay");
      if (cur.timerMode === "none") {
        if (el) el.textContent = `⏱ ${formatExamClock(cur.elapsedSec)}`;
        return;
      }
      if (cur.timerMode === "per_q" && cur.correctionMode === "drill" && cur.answers[cur.idx] !== undefined) {
        return;
      }
      cur.remainingSec = Math.max(0, cur.remainingSec - 1);
      if (el) el.textContent = `⏱ ${formatExamClock(cur.remainingSec)}`;
      if (cur.remainingSec <= 0) {
        if (cur.timerMode === "total_min" || cur.timerMode === "total_60") {
          finishFinalExam(`Waktu ${cur.totalMinutes || 60} menit habis`);
        } else if (cur.idx + 1 < cur.questions.length) {
          cur.idx += 1;
          cur.remainingSec = cur.perQSeconds;
          renderWorkspace();
        } else {
          finishFinalExam("Waktu soal terakhir habis");
        }
      }
    }, 1000);
  }

  function startFinalExam() {
    const draft = state.prefs.finalSetup;
    if (draft.timerMode === "total_60") {
      draft.timerMode = "total_min";
      draft.totalMinutes = Number(draft.totalMinutes) || 60;
      draft.totalMinutesInput = String(draft.totalMinutes);
    }
    const check = validateFinalSetup(draft);
    if (!check.valid) {
      renderWorkspace();
      return;
    }
    const norm = check.normalized;
    state.prefs.finalSetup = sanitizeFinalSetup(draft);
    showQuotaBanner(persistPrefs(window.localStorage, state.prefs));

    const poolsByBab = window.MNN_N4_BANK || {};
    const prof = getActiveProfile();
    const questions = buildFinalExamQuestions(norm.selectedBabs, norm.totalDesired, poolsByBab, {
      includeLegacyEdition: state.prefs.includeLegacyEdition,
      shuffleOptions: true,
      seenBankCountsByBab: prof.seenBankCounts || {}
    });
    if (!questions.length) return;

    const initSec = norm.timerMode === "total_min" ? norm.totalMinutes * 60 : norm.timerMode === "per_q" ? norm.perQSeconds : 0;
    clearFinalExamSession();
    state.finalReviewFilter = "all";
    state.finalExam = {
      selectedBabs: norm.selectedBabs,
      questions,
      idx: 0,
      answers: {},
      flagged: new Set(),
      timerMode: norm.timerMode,
      perQSeconds: norm.perQSeconds,
      totalMinutes: norm.totalMinutes,
      totalBudgetSec: norm.timerMode === "total_min" ? norm.totalMinutes * 60 : 0,
      elapsedSec: 0,
      remainingSec: initSec,
      timerId: null,
      correctionMode: norm.correctionMode,
      finished: false,
      finishReason: ""
    };
    startFinalExamTimerInterval();
    renderWorkspace();
  }

  function updateFinalSetupLiveUI() {
    const setup = state.prefs.finalSetup;
    const check = validateFinalSetup(setup);
    const countBadge = $("finalBabCountBadge");
    if (countBadge) countBadge.textContent = `${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)`;
    const maxHint = $("finalTotalMaxHint");
    if (maxHint) maxHint.textContent = `Maksimal: ${check.k} × ${FINAL_MAX_PER_BAB} = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap ${FINAL_HARD_CAP})`;
    const distNote = $("finalDistNote");
    if (distNote) distNote.innerHTML = buildFinalDistributionNote(setup, check);

    const qInput = $("inputFinalQuota");
    if (qInput) {
      const qBad = (Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB) || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
      qInput.classList.toggle("is-invalid", Boolean(qBad));
    }
    const tInput = $("inputFinalTotal");
    if (tInput) {
      const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
      tInput.classList.toggle("is-invalid", Boolean(tBad));
    }
    const sInput = $("inputPerQSeconds");
    if (sInput) {
      const sRaw = Number(String(setup.perQSecondsInput ?? setup.perQSeconds).trim());
      const sBad = setup.timerMode === "per_q" && (!Number.isInteger(sRaw) || sRaw < 5 || sRaw > 300);
      sInput.classList.toggle("is-invalid", Boolean(sBad));
    }
    const mInput = $("inputFinalTotalMinutes");
    if (mInput) {
      const mRaw = Number(String(setup.totalMinutesInput ?? setup.totalMinutes ?? 60).trim());
      const mBad = setup.timerMode === "total_min" && (!Number.isInteger(mRaw) || mRaw < 1 || mRaw > 180);
      mInput.classList.toggle("is-invalid", Boolean(mBad));
    }

    const warnBox = $("finalSetupWarnings");
    if (warnBox) {
      if (check.errors.length > 0) {
        warnBox.hidden = false;
        warnBox.innerHTML = `<strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong><ul>${check.errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("")}</ul>`;
      } else {
        warnBox.hidden = true;
        warnBox.innerHTML = "";
      }
    }

    const launchBtn = $("btnLaunchFinalExam");
    if (launchBtn) {
      launchBtn.disabled = !check.valid;
      const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";
      launchBtn.textContent = check.valid ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →` : "Perbaiki Pengaturan untuk Memulai";
    }
  }

  function nextFinalQ() {
    const fe = state.finalExam;
    if (!fe || fe.finished) return;
    if (fe.idx + 1 >= fe.questions.length) {
      state.finalConfirmOpen = true;
      renderWorkspace();
      return;
    }
    fe.idx += 1;
    if (fe.timerMode === "per_q") fe.remainingSec = fe.perQSeconds;
    renderWorkspace();
  }

  function renderFinalExamView() {
    const setup = state.prefs.finalSetup;
    const check = validateFinalSetup(setup);
    const profile = getActiveProfile();
    const best = profile.finalExam;

    if (!state.finalExam) {
      const selectedSet = new Set(setup.selectedBabs || []);
      const babGridHtml = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i)
        .map((b) => {
          const pool = getBankByBab(b);
          const checked = selectedSet.has(b);
          return `
            <label class="bab-check-card ${checked ? "is-checked" : ""}" for="finalBabCheck_${b}">
              <input type="checkbox" id="finalBabCheck_${b}" data-final-bab="${b}" ${checked ? "checked" : ""}>
              <span class="bab-check-meta">
                <span class="bab-check-name">Bab ${b}</span>
                <span class="bab-pool-tag is-bank50">${pool.length} soal · Bank</span>
              </span>
            </label>
          `;
        })
        .join("");

      const effectiveTimerMode = setup.timerMode === "total_60" ? "total_min" : setup.timerMode;
      const timerCustomHtml =
        effectiveTimerMode === "per_q"
          ? `<div class="final-timer-custom-row">
              <label for="inputPerQSeconds" style="font-size:13px;font-weight:700;">Atur Detik per Soal (5–300 detik):</label>
              <input type="number" class="final-num-input" id="inputPerQSeconds" min="5" max="300" value="${escapeHtml(setup.perQSecondsInput ?? setup.perQSeconds)}">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${[15, 20, 30, 45, 60].map((sec) => `<button type="button" class="filter-chip ${Number(setup.perQSecondsInput ?? setup.perQSeconds) === sec ? "is-active" : ""}" data-preset-sec="${sec}">${sec}d</button>`).join("")}
              </div>
            </div>`
          : effectiveTimerMode === "total_min"
          ? `<div class="final-timer-custom-row">
              <label for="inputFinalTotalMinutes" style="font-size:13px;font-weight:700;">Atur Total Waktu Ujian (1–180 menit):</label>
              <input type="number" class="final-num-input" id="inputFinalTotalMinutes" min="1" max="180" value="${escapeHtml(setup.totalMinutesInput ?? setup.totalMinutes ?? 60)}">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${[15, 30, 45, 60, 90].map((min) => `<button type="button" class="filter-chip ${Number(setup.totalMinutesInput ?? setup.totalMinutes ?? 60) === min ? "is-active" : ""}" data-preset-min="${min}">${min}m</button>`).join("")}
              </div>
            </div>`
          : "";

      const qBad = (Number.isFinite(check.quota) && check.quota > FINAL_MAX_PER_BAB) || (setup.syncMode === "quota" && (!Number.isInteger(check.quota) || check.quota < 1));
      const tBad = !Number.isInteger(check.total) || check.total <= 0 || check.total > FINAL_HARD_CAP || (check.k > 0 && check.total > check.k * FINAL_MAX_PER_BAB);
      const modeText = setup.correctionMode === "drill" ? "Langsung Koreksi" : "Simulasi Ujian";

      return `
        <section class="hero-card">
          <div class="pill-row">
            <span class="edition-pill">Simulasi Gabungan Bab 26–50</span>
            <span class="edition-pill">Maks ${FINAL_MAX_PER_BAB}/Bab · Hard Cap ${FINAL_HARD_CAP} Soal</span>
            ${best ? `<span class="edition-pill mastery-pill">Skor Terbaik: ${best.bestPct}% (${best.correct}/${best.total})</span>` : ""}
          </div>
          <h1 class="page-title">🏆 Atur &amp; Mulai Tes Akhir Gabungan Bab 26–50 (JLPT N4)</h1>
          <p class="page-lead">Setelan identik Studio N5: pilih bab bebas, tentukan kuota per bab atau total custom, pilih mode timer, serta pilih koreksi langsung (Drill) atau koreksi di akhir (Simulasi Ujian).</p>
        </section>

        <div class="final-setup-shell">
          <div class="final-setup-card">
            <section class="final-setup-section">
              <div class="final-setup-head">
                <div>
                  <h2 class="final-setup-title">1. Pilih Bab yang Diujikan (Custom Bab 26–50)</h2>
                  <p class="final-setup-sub">Centang bab sesuai kebutuhan atau gunakan preset cepat. Tes Akhir hanya mengambil pool Edisi 2 aktif.</p>
                </div>
                <span class="edition-pill" id="finalBabCountBadge">${check.k} / 25 bab dipilih (maks ${check.k * FINAL_MAX_PER_BAB} soal)</span>
              </div>
              <div class="final-preset-row">
                <button type="button" class="pill-btn" data-bab-preset="all">Semua Bab (26–50)</button>
                <button type="button" class="pill-btn" data-bab-preset="26-37">Bab 26–37</button>
                <button type="button" class="pill-btn" data-bab-preset="38-50">Bab 38–50</button>
                <button type="button" class="pill-btn pill-btn-warn" data-bab-preset="reset">Reset Pilihan</button>
              </div>
              <div class="final-bab-grid">${babGridHtml}</div>
            </section>

            <section class="final-setup-section">
              <div class="final-setup-head">
                <div>
                  <h2 class="final-setup-title">2 &amp; 3. Kuota per Bab &amp; Total Soal Diinginkan</h2>
                  <p class="final-setup-sub">Ubah kuota untuk hitung otomatis (Bab × Kuota), atau ketik total bebas untuk dibagi rata + sisa acak.</p>
                </div>
              </div>
              <div class="final-num-grid">
                <div class="final-num-field">
                  <label for="inputFinalQuota">Kuota Soal per Bab (Maks ${FINAL_MAX_PER_BAB} soal/bab)</label>
                  <input type="number" class="final-num-input ${qBad ? "is-invalid" : ""}" id="inputFinalQuota" min="1" max="${FINAL_MAX_PER_BAB}" value="${escapeHtml(setup.quotaInput ?? setup.quotaPerBab)}">
                  <span class="final-field-hint">Mengubah angka ini otomatis mengisi Total = Jumlah Bab × Kuota.</span>
                </div>
                <div class="final-num-field">
                  <label for="inputFinalTotal">Total Soal yang Diinginkan (Hard Cap ${FINAL_HARD_CAP})</label>
                  <input type="number" class="final-num-input ${tBad ? "is-invalid" : ""}" id="inputFinalTotal" min="1" max="${FINAL_HARD_CAP}" value="${escapeHtml(setup.totalInput ?? setup.totalDesired)}">
                  <span class="final-field-hint" id="finalTotalMaxHint">Maksimal: ${check.k} × ${FINAL_MAX_PER_BAB} = ${check.k * FINAL_MAX_PER_BAB} soal (hard cap ${FINAL_HARD_CAP})</span>
                </div>
              </div>
              <div class="final-dist-note" id="finalDistNote">${buildFinalDistributionNote(setup, check)}</div>
            </section>

            <section class="final-setup-section">
              <div class="final-setup-head">
                <div>
                  <h2 class="final-setup-title">4. Pilihan Timer (Khusus Tes Akhir)</h2>
                  <p class="final-setup-sub">Kuis per bab, Kotoba, Kanji, dan Referensi tetap santai tanpa timer.</p>
                </div>
              </div>
              <div class="final-choice-grid" role="radiogroup" aria-label="Pilihan timer Tes Akhir">
                <button type="button" class="final-choice-card ${effectiveTimerMode === "none" ? "is-selected" : ""}" data-final-timer="none">
                  <span class="final-choice-title">🌿 Santai (Stopwatch)</span>
                  <span class="final-choice-desc">Tanpa batas waktu, jam stopwatch tetap berjalan naik.</span>
                </button>
                <button type="button" class="final-choice-card ${effectiveTimerMode === "per_q" ? "is-selected" : ""}" data-final-timer="per_q">
                  <span class="final-choice-title">⏱ Waktu Per Soal (Detik Bebas)</span>
                  <span class="final-choice-desc">Atur detik/soal bebas (15, 20, 30, 45, atau 60 detik).</span>
                </button>
                <button type="button" class="final-choice-card ${effectiveTimerMode === "total_min" ? "is-selected" : ""}" data-final-timer="total_min">
                  <span class="final-choice-title">⌛ Total Menit Bebas (1–180m)</span>
                  <span class="final-choice-desc">Atur durasi bebas 1–180 menit atau preset 15/30/45/60/90m.</span>
                </button>
              </div>
              ${timerCustomHtml}
            </section>

            <section class="final-setup-section">
              <div class="final-setup-head">
                <div>
                  <h2 class="final-setup-title">5. Mode Koreksi Jawaban</h2>
                  <p class="final-setup-sub">Pilih koreksi langsung per soal atau simulasi ujian dengan pembahasan di akhir.</p>
                </div>
              </div>
              <div class="final-choice-grid" role="radiogroup" aria-label="Mode koreksi Tes Akhir">
                <button type="button" class="final-choice-card ${setup.correctionMode === "drill" ? "is-selected" : ""}" data-final-corr="drill">
                  <span class="final-choice-title">⚡ Langsung Koreksi (Drill)</span>
                  <span class="final-choice-desc">Begitu menjawab, langsung tampil benar/salah + penjelasan lengkap.</span>
                </button>
                <button type="button" class="final-choice-card ${setup.correctionMode === "end" ? "is-selected" : ""}" data-final-corr="end">
                  <span class="final-choice-title">📝 Koreksi di Akhir (Simulasi Ujian)</span>
                  <span class="final-choice-desc">Bebas pindah nomor &amp; ubah jawaban. Skor &amp; pembahasan terbuka setelah dikumpulkan.</span>
                </button>
              </div>
            </section>

            <div class="final-warning-box" id="finalSetupWarnings" ${check.errors.length > 0 ? "" : "hidden"}>
              ${check.errors.length > 0 ? `<strong>⚠️ Pengaturan belum valid — tombol Mulai dikunci:</strong><ul>${check.errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("")}</ul>` : ""}
            </div>

            <div class="final-launch-bar">
              <span class="stat-lbl">🎲 Soal tiap bab, urutan tes akhir, dan urutan opsi A–D diacak otomatis.</span>
              <button type="button" class="pill-btn pill-btn-accent" id="btnLaunchFinalExam" ${check.valid ? "" : "disabled"}>
                ${check.valid ? `Mulai Tes Akhir (${check.total} Soal · ${modeText}) →` : "Perbaiki Pengaturan untuk Memulai"}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    const fe = state.finalExam;
    if (fe.finished) {
      const correctCount = fe.questions.filter((q, i) => fe.answers[i] === q.answer).length;
      const wrongQuestions = fe.questions.filter((q, i) => fe.answers[i] !== q.answer);
      const pct = fe.questions.length ? Math.round((correctCount / fe.questions.length) * 100) : 0;
      const filter = state.finalReviewFilter || "all";
      const flaggedCount = fe.questions.filter((_, i) => fe.flagged.has(i)).length;
      const showFlagFilter = fe.correctionMode === "end" || flaggedCount > 0;
      const items = fe.questions
        .map((q, i) => ({ q, i, ok: fe.answers[i] === q.answer, isFlagged: fe.flagged.has(i) }))
        .filter((x) => (filter === "wrong" ? !x.ok : filter === "correct" ? x.ok : filter === "flagged" ? x.isFlagged : true));

      const reviewHtml = items
        .map(({ q, i, ok, isFlagged }) => {
          const picked = fe.answers[i];
          return `
            <article class="final-review-item ${ok ? "is-correct" : "is-wrong"}">
              <div class="toolbar-row">
                <strong>No. ${i + 1} · ${escapeHtml(examBadgeLabel(q))}</strong>
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  ${isFlagged ? `<span class="edition-pill flag-review-badge">🚩 Ditandai Ragu</span>` : ""}
                  <span class="edition-pill">${ok ? "✅ Benar" : picked === undefined ? "⚪ Tidak dijawab" : "❌ Salah"}</span>
                </div>
              </div>
              <div class="jp-main" style="font-size:16px;">${renderFuriganaHtml(q.prompt || "")}</div>
              <div class="stat-lbl">Jawaban Anda: ${picked !== undefined ? renderFuriganaHtml(q.options?.[picked]?.jp || "-") : "—"} ${!ok ? `· Kunci: <strong>${renderFuriganaHtml(q.options?.[q.answer]?.jp || "")}</strong>` : ""}</div>
              ${renderQuestionExplainBox(q, picked, { showRomaji: state.prefs.readingAid === "romaji" || state.prefs.kotobaRomajiMode !== "off", alwaysOpen: true })}
            </article>
          `;
        })
        .join("");

      const remainingLabel =
        fe.timerMode === "total_min" || fe.timerMode === "total_60"
          ? formatExamDurationLabel(fe.remainingSec)
          : fe.timerMode === "per_q"
          ? `Mode Per Soal (${fe.perQSeconds}d/soal)`
          : "Tanpa Batas (Stopwatch)";

      return `
        <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="pill-row">
            <span class="edition-pill">${escapeHtml(fe.finishReason || "Selesai")}</span>
            <span class="edition-pill">${fe.selectedBabs.length} Bab · ${fe.correctionMode === "drill" ? "Drill" : "Simulasi Ujian"}</span>
          </div>
          <h2>Hasil Tes Akhir N4: ${pct}% (${correctCount} / ${fe.questions.length} benar)</h2>
          <div class="final-time-summary">
            <div class="final-time-box">
              <span class="final-time-lbl">⏱ Waktu Mengerjakan</span>
              <strong>${escapeHtml(formatExamDurationLabel(fe.elapsedSec || 0))}</strong>
            </div>
            <div class="final-time-box">
              <span class="final-time-lbl">⌛ Waktu Sisa</span>
              <strong>${escapeHtml(remainingLabel)}</strong>
            </div>
          </div>
          <p class="page-lead">${pct >= 80 ? "Lulus ambang N4 (≥80%)! Skor terbaik tersimpan di profil aktif." : "Tinjau pembahasan tiap soal di bawah atau ulangi khusus soal yang salah."}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${wrongQuestions.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnFeRetryWrong">Ulangi ${wrongQuestions.length} Soal Salah Saja</button>` : ""}
            <button type="button" class="pill-btn pill-btn-accent" id="btnFeBackToSetup">⚙️ Atur Ulang Tes Akhir</button>
            <button type="button" class="pill-btn" id="btnFeRerunSame">🎲 Acak Paket Baru (Setelan Sama)</button>
            <button type="button" class="pill-btn" data-open-view="overview">← Kembali ke Peta Bab</button>
          </div>
        </section>
        <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="toolbar-row">
            <h3 style="margin:0;">Pembahasan Lengkap (${fe.questions.length} Soal)</h3>
            <div class="filter-chips">
              <button type="button" class="filter-chip ${filter === "all" ? "is-active" : ""}" data-fe-rev-filter="all">Semua (${fe.questions.length})</button>
              <button type="button" class="filter-chip ${filter === "wrong" ? "is-active" : ""}" data-fe-rev-filter="wrong">Salah (${wrongQuestions.length})</button>
              <button type="button" class="filter-chip ${filter === "correct" ? "is-active" : ""}" data-fe-rev-filter="correct">Benar (${correctCount})</button>
              ${showFlagFilter ? `<button type="button" class="filter-chip ${filter === "flagged" ? "is-active" : ""}" data-fe-rev-filter="flagged">🚩 Ragu-ragu (${flaggedCount})</button>` : ""}
            </div>
          </div>
          ${reviewHtml || `<p class="stat-lbl">Tidak ada soal pada filter ini.</p>`}
        </section>
      `;
    }

    const q = fe.questions[fe.idx];
    const picked = fe.answers[fe.idx];
    const answered = picked !== undefined;
    const isDrill = fe.correctionMode === "drill";
    const showFeedback = isDrill && answered;
    const flagged = fe.flagged.has(fe.idx);
    const totalQ = fe.questions.length;
    const answeredCount = Object.keys(fe.answers).length;
    const unansweredCount = Math.max(0, totalQ - answeredCount);
    const flaggedCount = fe.flagged.size;
    const firstEmptyIdx = fe.questions.findIndex((_, idx) => fe.answers[idx] === undefined);
    const firstFlagIdx = fe.questions.findIndex((_, idx) => fe.flagged.has(idx));
    const progressPct = totalQ ? Math.round(((fe.idx + 1) / totalQ) * 100) : 0;

    const dotsHtml = fe.questions
      .map((_, idx) => {
        const cls = [
          "exam-dot-btn",
          "sim-num-btn",
          idx === fe.idx ? "is-current" : "",
          fe.answers[idx] !== undefined ? "is-answered" : "",
          !isDrill && fe.flagged.has(idx) ? "is-flagged" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-fe-jump="${idx}" ${fe.timerMode === "per_q" ? "disabled" : ""}>${idx + 1}</button>`;
      })
      .join("");

    const navRightHtml =
      fe.idx + 1 < totalQ
        ? `<button type="button" class="pill-btn pill-btn-accent" id="btnFeNext">Berikutnya →</button>`
        : `<button type="button" class="pill-btn pill-btn-accent" id="btnFinalLastFinish">✓ Selesai &amp; Lihat Skor</button>`;

    const confirmModalHtml = state.finalConfirmOpen
      ? `<div class="exam-confirm-backdrop" id="finalConfirmModal" role="dialog" aria-modal="true" aria-labelledby="finalConfirmTitle">
          <div class="exam-confirm-card">
            <h3 id="finalConfirmTitle" style="margin:0;">Apakah kamu yakin ingin menyelesaikan ujian?</h3>
            <div class="exam-confirm-meta">Terjawab: <strong>${answeredCount} / ${totalQ}</strong></div>
            ${
              unansweredCount > 0
                ? `<div class="exam-confirm-box is-warn">
                    <div>⚠️ Masih ada <strong>${unansweredCount} soal</strong> yang belum dijawab.</div>
                    ${fe.timerMode !== "per_q" && firstEmptyIdx >= 0 ? `<button type="button" class="pill-btn" id="btnFinalConfirmJumpEmpty">Cek Soal Kosong #${firstEmptyIdx + 1}</button>` : ""}
                  </div>`
                : `<div class="exam-confirm-box is-ok">✓ Semua soal sudah terjawab.</div>`
            }
            ${
              !isDrill && flaggedCount > 0
                ? `<div class="exam-confirm-box is-flag">
                    <div>🚩 Ada <strong>${flaggedCount} soal</strong> ditandai ragu-ragu.</div>
                    ${fe.timerMode !== "per_q" && firstFlagIdx >= 0 ? `<button type="button" class="pill-btn pill-btn-warn" id="btnFinalConfirmJumpFlag">Cek Soal Ragu #${firstFlagIdx + 1}</button>` : ""}
                  </div>`
                : ""
            }
            <div class="exam-confirm-actions">
              <button type="button" class="pill-btn" id="btnFinalConfirmCancel">← Lanjut Kerjakan</button>
              <button type="button" class="pill-btn pill-btn-accent" id="btnFinalConfirmOk">✓ Ya, Selesai &amp; Lihat Skor</button>
            </div>
          </div>
        </div>`
      : "";

    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row quiz-mode-bar">
          <div class="pill-row" style="margin:0;">
            <span class="edition-pill">Soal ${fe.idx + 1} / ${totalQ}</span>
            <span class="edition-pill">${escapeHtml(examBadgeLabel(q))}</span>
            <span class="edition-pill exam-timer-pill ${fe.timerMode === "none" ? "is-stopwatch" : ""}" id="feTimerDisplay">⏱ ${formatExamClock(fe.timerMode === "none" ? fe.elapsedSec || 0 : fe.remainingSec)}</span>
            ${!isDrill && flaggedCount > 0 ? `<span class="edition-pill flag-review-badge">🚩 Ragu: ${flaggedCount}</span>` : ""}
          </div>
          <div class="quiz-top-actions">
            ${q.bab ? `<button type="button" class="pill-btn" data-open-cheat="${q.bab}">⚡ Intip Rumus Bab ${q.bab}</button>` : ""}
            ${!isDrill ? `<button type="button" class="pill-btn pill-btn-accent" id="btnSubmitAllFinal">✓ Selesai / Kumpulkan (${answeredCount}/${totalQ})</button>` : ""}
            <button type="button" class="pill-btn pill-btn-warn" id="btnFeQuit">✕ Keluar Tes</button>
          </div>
        </div>

        <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%"></div></div>

        ${!isDrill ? `<div class="exam-flag-bar">
          <button type="button" class="pill-btn final-flag-btn ${flagged ? "is-flagged" : ""}" id="btnFinalFlag">${flagged ? "🚩 Ditandai Ragu" : "🏳️ Tandai Ragu-ragu"}</button>
        </div>` : ""}

        <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
        ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
        <div class="quiz-opt-list">
          ${(q.options || [])
            .map((opt, idx) => {
              let cls = "quiz-opt-btn";
              if (showFeedback) {
                if (idx === q.answer) cls += " is-correct";
                else if (idx === picked) cls += " is-wrong";
              } else if (idx === picked) {
                cls += " is-correct";
              }
              const dis = showFeedback ? "disabled" : "";
              return `
                <button type="button" class="${cls}" data-fe-opt="${idx}" ${dis}>
                  <div>
                    <div style="font-family:var(--font-jp);font-size:16.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || "")}</div>
                    ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
                  </div>
                  ${showFeedback && idx === q.answer ? "<span>✅</span>" : showFeedback && idx === picked ? "<span>❌</span>" : !showFeedback && idx === picked ? "<span>●</span>" : ""}
                </button>
              `;
            })
            .join("")}
        </div>
        ${showFeedback ? renderQuestionExplainBox(q, picked, { showRomaji: state.prefs.readingAid === "romaji" || state.prefs.kotobaRomajiMode !== "off", alwaysOpen: true }) : ""}

        <div class="toolbar-row">
          <button type="button" class="pill-btn" id="btnFePrev" ${fe.idx === 0 || fe.timerMode === "per_q" ? "disabled" : ""}>← Sebelumnya</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${navRightHtml}
          </div>
        </div>
        <div class="exam-nav-dots" aria-label="Navigasi nomor soal">${dotsHtml}</div>
      </section>
      ${confirmModalHtml}
    `;
  }

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $("workspace")?.addEventListener("click", (e) => {
      const fePresetBtn = e.target.closest("[data-bab-preset]");
      if (fePresetBtn) {
        const p = fePresetBtn.getAttribute("data-bab-preset");
        const setup = state.prefs.finalSetup;
        if (p === "all") setup.selectedBabs = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);
        else if (p === "26-37") setup.selectedBabs = Array.from({ length: 12 }, (_, i) => 26 + i);
        else if (p === "38-50") setup.selectedBabs = Array.from({ length: 13 }, (_, i) => 38 + i);
        else if (p === "reset") setup.selectedBabs = [];
        if (setup.syncMode === "quota") {
          const calc = Math.min(FINAL_HARD_CAP, setup.selectedBabs.length * (Number(setup.quotaPerBab) || 2));
          setup.totalDesired = calc;
          setup.totalInput = String(calc);
        }
        persistPrefs(window.localStorage, state.prefs);
        renderWorkspace();
        return;
      }
      const feTimerCard = e.target.closest("[data-final-timer]");
      if (feTimerCard) {
        state.prefs.finalSetup.timerMode = feTimerCard.getAttribute("data-final-timer");
        persistPrefs(window.localStorage, state.prefs);
        renderWorkspace();
        return;
      }
      const feSecPreset = e.target.closest("[data-preset-sec]");
      if (feSecPreset) {
        const sec = Number(feSecPreset.getAttribute("data-preset-sec")) || 30;
        state.prefs.finalSetup.perQSeconds = sec;
        state.prefs.finalSetup.perQSecondsInput = String(sec);
        persistPrefs(window.localStorage, state.prefs);
        renderWorkspace();
        return;
      }
      const feMinPreset = e.target.closest("[data-preset-min]");
      if (feMinPreset) {
        const min = Number(feMinPreset.getAttribute("data-preset-min")) || 60;
        state.prefs.finalSetup.totalMinutes = min;
        state.prefs.finalSetup.totalMinutesInput = String(min);
        persistPrefs(window.localStorage, state.prefs);
        renderWorkspace();
        return;
      }
      const feCorrCard = e.target.closest("[data-final-corr]");
      if (feCorrCard) {
        state.prefs.finalSetup.correctionMode = feCorrCard.getAttribute("data-final-corr");
        persistPrefs(window.localStorage, state.prefs);
        renderWorkspace();
        return;
      }
      const feRevBtn = e.target.closest("[data-fe-rev-filter]");
      if (feRevBtn) {
        state.finalReviewFilter = feRevBtn.getAttribute("data-fe-rev-filter") || "all";
        renderWorkspace();
        return;
      }
      const feOpt = e.target.closest("[data-fe-opt]");
      if (feOpt && state.finalExam && !state.finalExam.finished) {
        const fe = state.finalExam;
        if (fe.correctionMode === "drill" && fe.answers[fe.idx] !== undefined) return;
        fe.answers[fe.idx] = Number(feOpt.getAttribute("data-fe-opt"));
        renderWorkspace();
        return;
      }
      const feJump = e.target.closest("[data-fe-jump]");
      if (feJump && state.finalExam && !state.finalExam.finished) {
        const targetIdx = Number(feJump.getAttribute("data-fe-jump"));
        if (targetIdx >= 0 && targetIdx < state.finalExam.questions.length) {
          state.finalExam.idx = targetIdx;
          if (state.finalExam.timerMode === "per_q") state.finalExam.remainingSec = state.finalExam.perQSeconds;
          renderWorkspace();
        }
        return;
      }

      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "btnLaunchFinalExam") startFinalExam();
      else if (tId === "btnFinalFlag" && state.finalExam && !state.finalExam.finished && state.finalExam.correctionMode === "end") {
        if (state.finalExam.flagged.has(state.finalExam.idx)) state.finalExam.flagged.delete(state.finalExam.idx);
        else state.finalExam.flagged.add(state.finalExam.idx);
        renderWorkspace();
      } else if (tId === "btnFePrev" && state.finalExam && state.finalExam.idx > 0) {
        state.finalExam.idx -= 1;
        if (state.finalExam.timerMode === "per_q") state.finalExam.remainingSec = state.finalExam.perQSeconds;
        renderWorkspace();
      } else if (tId === "btnFeNext" && state.finalExam) {
        nextFinalQ();
      } else if ((tId === "btnSubmitAllFinal" || tId === "btnFinalLastFinish") && state.finalExam && !state.finalExam.finished) {
        state.finalConfirmOpen = true;
        renderWorkspace();
      } else if (tId === "btnFinalConfirmOk" && state.finalExam && !state.finalExam.finished) {
        finishFinalExam("Diselesaikan peserta");
      } else if (tId === "btnFinalConfirmCancel" || e.target.id === "finalConfirmModal") {
        state.finalConfirmOpen = false;
        renderWorkspace();
      } else if (tId === "btnFinalConfirmJumpEmpty" && state.finalExam && !state.finalExam.finished) {
        const idx = state.finalExam.questions.findIndex((_, i) => state.finalExam.answers[i] === undefined);
        state.finalConfirmOpen = false;
        if (idx >= 0) state.finalExam.idx = idx;
        renderWorkspace();
      } else if (tId === "btnFinalConfirmJumpFlag" && state.finalExam && !state.finalExam.finished) {
        const idx = state.finalExam.questions.findIndex((_, i) => state.finalExam.flagged.has(i));
        state.finalConfirmOpen = false;
        if (idx >= 0) state.finalExam.idx = idx;
        renderWorkspace();
      } else if (tId === "btnFeQuit") {
        guardLeaveFinalExam(() => renderWorkspace());
      } else if (tId === "btnFeBackToSetup") {
        clearFinalExamSession();
        renderWorkspace();
      } else if (tId === "btnFeRetryWrong" && state.finalExam) {
        const wrongs = state.finalExam.questions.filter((q, i) => state.finalExam.answers[i] !== q.answer);
        if (wrongs.length) {
          const prev = state.finalExam;
          const initMin = Number(prev.totalMinutes) || 60;
          const normMode = prev.timerMode === "total_60" ? "total_min" : prev.timerMode;
          const initSec = normMode === "total_min" ? initMin * 60 : normMode === "per_q" ? prev.perQSeconds : 0;
          clearFinalExamSession();
          state.finalReviewFilter = "all";
          state.finalExam = {
            selectedBabs: prev.selectedBabs,
            questions: sampleChapterQuizQuestions(wrongs, [], wrongs.length, { shuffle: true }),
            idx: 0,
            answers: {},
            flagged: new Set(),
            timerMode: normMode,
            perQSeconds: prev.perQSeconds,
            totalMinutes: initMin,
            totalBudgetSec: normMode === "total_min" ? initMin * 60 : 0,
            elapsedSec: 0,
            remainingSec: initSec,
            timerId: null,
            correctionMode: prev.correctionMode,
            finished: false,
            finishReason: ""
          };
          startFinalExamTimerInterval();
          renderWorkspace();
        }
      } else if (tId === "btnFeRerunSame") {
        clearFinalExamSession();
        startFinalExam();
      }
    });

    $("workspace")?.addEventListener("input", (e) => {
      if (e.target.id === "inputFinalQuota") {
        const setup = state.prefs.finalSetup;
        setup.syncMode = "quota";
        setup.quotaInput = e.target.value;
        const qVal = Math.floor(Number(setup.quotaInput));
        if (Number.isFinite(qVal) && qVal >= 0) {
          const calc = setup.selectedBabs.length * qVal;
          setup.quotaPerBab = qVal;
          setup.totalDesired = calc;
          setup.totalInput = String(calc);
          const totalEl = $("inputFinalTotal");
          if (totalEl) totalEl.value = setup.totalInput;
        }
        persistPrefs(window.localStorage, state.prefs);
        updateFinalSetupLiveUI();
      } else if (e.target.id === "inputFinalTotal") {
        const setup = state.prefs.finalSetup;
        setup.syncMode = "custom_total";
        setup.totalInput = e.target.value;
        const parsed = Math.floor(Number(e.target.value));
        if (Number.isFinite(parsed)) setup.totalDesired = parsed;
        persistPrefs(window.localStorage, state.prefs);
        updateFinalSetupLiveUI();
      } else if (e.target.id === "inputPerQSeconds") {
        const setup = state.prefs.finalSetup;
        setup.perQSecondsInput = e.target.value;
        const parsed = Math.floor(Number(e.target.value));
        if (Number.isFinite(parsed)) setup.perQSeconds = parsed;
        persistPrefs(window.localStorage, state.prefs);
        updateFinalSetupLiveUI();
      } else if (e.target.id === "inputFinalTotalMinutes") {
        const setup = state.prefs.finalSetup;
        setup.totalMinutesInput = e.target.value;
        const parsed = Math.floor(Number(e.target.value));
        if (Number.isFinite(parsed)) setup.totalMinutes = parsed;
        persistPrefs(window.localStorage, state.prefs);
        updateFinalSetupLiveUI();
      }
    });

    $("workspace")?.addEventListener("change", (e) => {
      if (e.target.hasAttribute("data-final-bab")) {
        const setup = state.prefs.finalSetup;
        const b = Number(e.target.getAttribute("data-final-bab"));
        const set = new Set(setup.selectedBabs || []);
        if (e.target.checked) set.add(b);
        else set.delete(b);
        setup.selectedBabs = [...set].sort((a, x) => a - x);
        e.target.closest(".bab-check-card")?.classList.toggle("is-checked", e.target.checked);
        if (setup.syncMode === "quota") {
          const calc = Math.min(FINAL_HARD_CAP, setup.selectedBabs.length * (Number(setup.quotaPerBab) || 2));
          setup.totalDesired = calc;
          setup.totalInput = String(calc);
          const totalEl = $("inputFinalTotal");
          if (totalEl) totalEl.value = setup.totalInput;
        }
        persistPrefs(window.localStorage, state.prefs);
        updateFinalSetupLiveUI();
      }
    });

    $("exitExamModalBackdrop")?.addEventListener("click", (e) => {
      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "exitExamModalBackdrop" || tId === "btnExitExamCancel" || tId === "btnCloseExitExamModal") {
        closeExitExamModal();
        return;
      }
      if (tId === "btnExitExamConfirm") {
        const action = state.pendingExitExamAction;
        closeExitExamModal();
        if (typeof action === "function") action();
      }
    });

    window.addEventListener("beforeunload", (e) => {
      if (isFinalExamInProgress()) {
        e.preventDefault();
        e.returnValue = "";
      }
    });
  }

  return {
    stopFinalExamTimer,
    clearFinalExamSession,
    isFinalExamInProgress,
    renderExitExamModal,
    openExitExamModal,
    closeExitExamModal,
    guardLeaveFinalExam,
    nextFinalQ,
    renderFinalExamView,
    bindEvents
  };
}
