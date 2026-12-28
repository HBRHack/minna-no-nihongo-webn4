/* View Modul Chapter (Materi, Kotoba, Kaiwa, Choukai, Dokkai, Lab, Quiz Bab — Desktop N4).
 * Zero-Build Native ES Module. Diekstrak dari web/app.js (Issue 04 modularisasi-app-js).
 * 0 circular import & 0 cross-view import.
 */
import { BAB_RANGE, CHAPTER_QUIZ_MAX, EXPECTED_QUESTIONS_PER_BAB } from "../core/config.js";
import { clampChapterQuizCount, sampleChapterQuizQuestions } from "../core/final-exam.js";
import { escapeHtml, jpFuriganaToRomaji, renderFuriganaHtml, stripFuriganaForTts } from "../core/furigana.js";
import { getLabByBab } from "../core/navigation-lab.js";
import {
  incrementSeenCount,
  persistPrefs,
  persistProfileStore,
  recordProfileHistory,
  upsertBestScore
} from "../core/store.js";
import {
  getSkillSessions,
  recordSkillSessionScore,
  summarizeSeenCounts,
  summarizeSkillBabProgress
} from "../core/study-engines.js";
import {
  assessAudioSupport,
  describeVoiceRouterStatus,
  extractKaiwaTtsText,
  filterJapaneseVoices,
  voiceKeyOf
} from "../core/voice-router.js";

export function createChapterView(ctx) {
  const { state, data, storage, audio, ui } = ctx;
  const { getAllModulesMap, getKotobaByBab, getBankByBab, getKaiwaByBab } = data;
  const { getActiveProfile } = storage;
  const {
    stopSpeech,
    renderAudioSupportBannerHtml,
    speakJapanese,
    playFullKaiwa,
    playChoukaiQuestion
  } = audio;
  const {
    $,
    renderMultilineEscHtml,
    showQuotaBanner,
    renderQuestionExplainBox,
    renderSidebar,
    renderFormulaBoxHtml,
    renderNonExamplesHtml,
    renderMiniCheckHtml,
    renderCheatSheetTablesHtml,
    renderLabStageHtml,
    renderKotobaTab,
    renderWorkspace
  } = ui;

  function renderMateriTab(mod) {
    if (!mod) {
      return `<section class="block-card"><p>Materi bab ini belum tersedia.</p></section>`;
    }
    const lab = getLabByBab(mod.num);

    const grammarCards = (mod.grammar || []).map((g, gIdx) => {
      const exRows = (g.examples || []).map(
        (ex) => `
          <div class="example-row">
            <div class="toolbar-row">
              <div class="jp-main">${renderFuriganaHtml(ex.jp)}</div>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
            </div>
            <div class="romaji">${renderMultilineEscHtml(ex.romaji || "")}</div>
            <div style="font-size:13px;color:var(--color-ink-muted);margin-top:3px;">${renderFuriganaHtml(ex.id || "")}</div>
          </div>
        `
      ).join("");

      const hasHumanFlow = Boolean(g.why || g.analogy);
      if (hasHumanFlow) {
        return `
          <article class="grammar-card">
            <div class="pill-row"><span class="edition-pill">${escapeHtml(g.num || "POIN")}</span></div>
            <h3 style="font-size:17px;">${renderFuriganaHtml(g.title || "")}</h3>
            ${g.why ? `
              <div class="why-box">
                <div class="human-step-label">1 · Konteks &amp; Alasan</div>
                <p>${renderFuriganaHtml(g.why)}</p>
              </div>
            ` : ""}
            ${g.analogy ? `
              <div class="analogy-box">
                <div class="human-step-label">2 · Analogi / Model Mental</div>
                <p>${renderFuriganaHtml(g.analogy)}</p>
              </div>
            ` : ""}
            <div class="human-step-label">3 · Rumus Inti &amp; Penjelasan</div>
            ${renderFormulaBoxHtml(g)}
            ${g.explain ? `<p style="font-size:13.5px;">${renderFuriganaHtml(g.explain)}</p>` : ""}
            ${exRows}
            ${renderNonExamplesHtml(g.nonExamples)}
            ${g.trap ? `<div class="trap-box"><strong>⚠️ Jebakan N4:</strong> ${renderFuriganaHtml(g.trap)}</div>` : ""}
            ${renderMiniCheckHtml(g.miniCheck, `bab${mod.num}_g${gIdx}`)}
          </article>
        `;
      }

      return `
        <article class="grammar-card">
          <div class="pill-row"><span class="edition-pill">${escapeHtml(g.num || "POIN")}</span></div>
          <h3 style="font-size:17px;">${renderFuriganaHtml(g.title || "")}</h3>
          ${renderFormulaBoxHtml(g)}
          <p style="font-size:13.5px;">${renderFuriganaHtml(g.explain || "")}</p>
          ${exRows}
          ${renderNonExamplesHtml(g.nonExamples)}
          ${g.trap ? `<div class="trap-box"><strong>⚠️ Jebakan N4:</strong> ${renderFuriganaHtml(g.trap)}</div>` : ""}
          ${renderMiniCheckHtml(g.miniCheck, `bab${mod.num}_g${gIdx}`)}
        </article>
      `;
    }).join("");

    return `
      <section class="block-card">
        <div class="toolbar-row">
          <span class="edition-pill">Cheat Sheet Cepat</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="pill-btn" data-open-cheat="${mod.num}">⚡ Buka di Modal</button>
            <button type="button" class="pill-btn" data-open-cheat="master">⭐ Master N4</button>
            ${lab ? `<button type="button" class="pill-btn pill-btn-accent" data-ctab="lab">🧪 Buka Lab Konjugasi Bab ${mod.num}</button>` : ""}
          </div>
        </div>
        <div style="margin-top:10px;">${renderCheatSheetTablesHtml(mod)}</div>
      </section>
      <section class="block-card" style="display:flex;flex-direction:column;gap:14px;">
        <h2>Pembahasan Tata Bahasa (Bunpou)</h2>
        ${grammarCards}
      </section>
    `;
  }

  function renderChoukaiAudioGateHtml(bab, chData, support) {
    const hardWarn = Boolean(state.choukaiAudioWarned) || !support.canPlay;
    const statusCls = hardWarn ? "is-bad" : support.status === "ready" ? "is-ok" : "is-pending";
    const qCount = Array.isArray(chData?.questions) ? chData.questions.length : 0;
    return `
      <section class="block-card choukai-gate-card">
        <div class="choukai-gate-head">
          <div class="choukai-gate-icon" aria-hidden="true">🎧</div>
          <div>
            <div class="choukai-gate-eyebrow">CHOUKAI BAB ${bab} · TES AUDIO</div>
            <h2>Pastikan Suara Jepang Terdengar Dulu</h2>
            <p class="page-lead">Choukai adalah uji dengar murni tanpa teks. Kalau audio tidak berbunyi, latihan ini tidak akan efektif.</p>
          </div>
        </div>

        <div class="choukai-gate-status ${statusCls}">
          <span>Status audio</span>
          <strong>${escapeHtml(support.title)}</strong>
        </div>

        ${hardWarn ? `
          <div class="choukai-gate-warn" role="alert">
            <strong>⚠️ Audio Tidak Terdeteksi — Choukai Tidak Disarankan</strong>
            <p>Choukai dirancang untuk melatih pendengaran tanpa bantuan teks. Tanpa suara Jepang, kamu hanya akan menebak dari tulisan.</p>
            <ul>
              <li>Cek volume tab dan volume perangkat.</li>
              <li>Aktifkan paket suara TTS Jepang (ja-JP), misalnya Google TTS.</li>
              <li>Coba Chrome di Android/Windows/macOS yang mendukung suara Jepang.</li>
            </ul>
          </div>
        ` : ""}

        <div class="choukai-gate-test">
          <button type="button" class="pill-btn pill-btn-accent choukai-gate-primary" id="btnChoukaiTestAudio" ${!support.canPlay ? "disabled" : ""}>🔊 Tes Bunyi Audio Sekarang</button>
          <span class="choukai-gate-test-status" id="choukaiTestStatus">${escapeHtml(state.choukaiTestStatusText || "Memutar contoh kalimat Jepang singkat: 「こんにちは。テストです。」")}</span>
        </div>

        ${state.choukaiAudioTested ? `
          <div class="choukai-gate-actions">
            <button type="button" class="pill-btn pill-btn-accent choukai-gate-primary" id="btnChoukaiAudioOk">✓ Suara Terdengar Jelas → Mulai Choukai</button>
            <button type="button" class="pill-btn choukai-gate-secondary" id="btnChoukaiAudioFail">✕ Tidak Bunyi / Suara Patah-Patah</button>
          </div>
        ` : ""}

        <div class="choukai-gate-fallback">
          <button type="button" class="pill-btn" id="btnChoukaiGoDokkai">📖 Buka Dokkai Bab ${bab}</button>
          <button type="button" class="pill-btn" id="btnChoukaiGoKaiwa">💬 Buka Kaiwa (Dengan Teks)</button>
          <button type="button" class="pill-btn" id="btnChoukaiForceTranscript">📜 Tetap Lanjut Mode Transkrip</button>
          ${hardWarn ? `<button type="button" class="pill-btn" id="btnChoukaiRetryAudio">🔄 Tes Ulang Deteksi Audio</button>` : ""}
        </div>

        <p class="choukai-gate-note">Bab ${bab} · ${qCount} soal dengar. Tes ini cukup sekali per sesi browser.</p>
      </section>
    `;
  }

  function renderChoukaiTab(bab) {
    const support = assessAudioSupport(window);
    const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(bab)];
    const sessions = chData ? getSkillSessions(chData) : [];
    if (!chData || sessions.length === 0 || sessions.every((s) => !s.questions || s.questions.length === 0)) {
      return `<section class="block-card"><p>Soal Choukai Bab ${bab} belum tersedia.</p></section>`;
    }

    const activeSes = sessions.find((s) => s.session === (state.choukaiSessionNo || 1)) || sessions[0];
    state.choukaiSessionNo = activeSes.session;
    const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
    const savedEntry = getActiveProfile().choukai?.[String(bab)];
    const sum = summarizeSkillBabProgress(savedEntry, sessions);
    const sesProg = sum.bySession[String(activeSes.session)];
    const qs = activeSes.questions || [];

    if (!state.choukaiSession || state.choukaiSession.bab !== bab || state.choukaiSession.sessionNo !== activeSes.session) {
      state.choukaiSession = {
        bab,
        sessionNo: activeSes.session,
        questions: qs,
        idx: 0,
        answers: {},
        peekTranscript: Boolean(state.choukaiForceTranscript),
        finished: false
      };
    }
    const ses = state.choukaiSession;
    if (!ses.finished && !state.choukaiAudioVerified) {
      return renderChoukaiAudioGateHtml(bab, chData, support);
    }
    const isPlayingChoukai = Boolean(state.speakingId && state.speakingId.startsWith("choukai-"));

    const sessionPillsHtml = sessions.length > 1
      ? `<div class="filter-chips" role="tablist" aria-label="Pilih Sesi Choukai">
          ${sessions.map((s) => {
            const sp = sum.bySession[String(s.session)];
            const isAct = s.session === activeSes.session;
            const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
            return `<button type="button" class="filter-chip ${isAct ? "is-active" : ""}" data-ckses="${s.session}" role="tab" aria-selected="${isAct}">Sesi ${s.session}: ${escapeHtml(s.label)} (${escapeHtml(badge)})</button>`;
          }).join("")}
        </div>`
      : "";

    if (ses.finished) {
      const ok = ses.questions.filter((q, i) => ses.answers[i] === q.answer).length;
      const pct = ses.questions.length ? Math.round((ok / ses.questions.length) * 100) : 0;
      const recapRowsHtml = ses.questions.map((rq, qi) => {
        const userIdx = ses.answers[qi];
        const isRight = userIdx === rq.answer;
        const correctText = rq.options?.[rq.answer] || "";
        const correctId = Array.isArray(rq.optionsId) && rq.optionsId[rq.answer] ? rq.optionsId[rq.answer] : "";
        const userText = userIdx !== undefined && rq.options?.[userIdx] ? rq.options[userIdx] : "—";
        return `
          <div class="example-row" style="padding:10px 12px;border-left:3px solid ${isRight ? "var(--zone-green-border)" : "var(--zone-red-border)"};">
            <div class="toolbar-row" style="align-items:flex-start;gap:8px;">
              <div style="flex:1;min-width:0;">
                <div style="font-size:12px;font-weight:700;">${isRight ? "✅" : "❌"} Soal ${qi + 1}</div>
                <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(rq.prompt || "")}</div>
                ${rq.promptId ? `<div class="stat-lbl">🇮🇩 ${renderFuriganaHtml(rq.promptId)}</div>` : ""}
                <div class="stat-lbl" style="margin-top:4px;">Jawaban benar: <strong class="jp-main" style="font-size:14px;">${renderFuriganaHtml(correctText)}</strong>${correctId ? ` (${escapeHtml(correctId)})` : ""}${!isRight ? ` · Pilihanmu: ${renderFuriganaHtml(userText)}` : ""}</div>
                ${rq.explain ? `<div class="stat-lbl" style="margin-top:3px;">💡 ${renderFuriganaHtml(rq.explain)}</div>` : ""}
              </div>
              <button type="button" class="pill-btn" data-choukai-replay-q="${qi}" ${!support.canPlay ? "disabled" : ""} title="Putar ulang dialog soal ini">🔊</button>
            </div>
          </div>
        `;
      }).join("");
      return `
        <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
          ${sessionPillsHtml}
          <div class="pill-row">
            <span class="edition-pill">🎧 Choukai Bab ${bab} · Sesi ${activeSes.session}</span>
            <span class="edition-pill ${sum.isTuntas ? "mastery-pill" : ""}">Total Bab ${bab}: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
            ${sesProg && sesProg.done ? `<span class="edition-pill mastery-pill">Terbaik Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
          </div>
          <div class="example-row" style="border-color:var(--zone-green-border);">
            <h2>Skor Choukai Bab ${bab} (Sesi ${activeSes.session}): ${pct}% (${ok} / ${ses.questions.length} benar)</h2>
            <p class="page-lead">${pct >= 75 ? "Telinga N4 kamu makin tajam! Skor dan lencana sudah diperbarui." : "Putar ulang audio dialog tiap soal di rekap bawah untuk melatih detail pendengaran."}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              ${nextSes ? `<button type="button" class="pill-btn pill-btn-accent" id="btnChoukaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : bab < BAB_RANGE.MAX ? `<button type="button" class="pill-btn pill-btn-accent" data-open-bab="${bab + 1}">Lanjut Choukai Bab ${bab + 1} →</button>` : ""}
              <button type="button" class="pill-btn ${nextSes || bab < BAB_RANGE.MAX ? "" : "pill-btn-accent"}" id="btnRestartChoukai">🔁 Ulangi Sesi ${activeSes.session}</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <strong style="font-size:13.5px;">📋 Rekap &amp; Pembahasan Sesi ${activeSes.session}:</strong>
            ${recapRowsHtml}
          </div>
        </section>
      `;
    }

    const q = ses.questions[ses.idx];
    const picked = ses.answers[ses.idx];
    const answered = picked !== undefined;
    const revealQuestion = Boolean(answered || state.choukaiForceTranscript);
    const showTranscript = Boolean(answered || ses.peekTranscript || state.choukaiForceTranscript);
    const letters = ["A", "B", "C", "D"];

    const transcriptHtml = showTranscript
      ? `
        <div class="choukai-transcript">
          <div class="toolbar-row" style="margin-bottom:6px;">
            <strong>📜 Transkrip Audio Dialog &amp; Arti</strong>
            <span class="stat-lbl">${answered ? "Terbuka otomatis setelah jawab" : "Mode Transkrip aktif"}</span>
          </div>
          ${(q.audioLines || []).map((l, li) => {
            const lineRomaji = l.romaji || jpFuriganaToRomaji(l.jp || "");
            return `
            <div class="example-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div style="flex:1 1 auto;min-width:0;">
                <div style="font-size:12px;font-weight:700;color:var(--color-accent);">${renderFuriganaHtml(l.speaker || "")}</div>
                <div class="jp-main" style="font-size:16px;">${renderFuriganaHtml(l.jp || "")}</div>
                ${lineRomaji ? `<div class="romaji" style="font-size:12.5px;">${escapeHtml(lineRomaji)}</div>` : ""}
                <div style="font-size:13px;color:var(--color-ink-muted);margin-top:2px;">🇮🇩 ${escapeHtml(l.id || "")}</div>
              </div>
              <button type="button" class="pill-btn" data-choukai-speak-line="${li}" ${!support.canPlay ? "disabled" : ""}>🔊</button>
            </div>
          `;
          }).join("")}
        </div>
      `
      : `<div class="stat-lbl">🙈 Transkrip disembunyikan selama soal aktif agar telinga terlatih. Ketuk <strong>▶ Putar Audio Soal</strong> terlebih dahulu.</div>`;

    const optsHtml = (q.options || []).map((opt, idx) => {
      let cls = "quiz-opt-btn";
      if (answered) {
        if (idx === q.answer) cls += " is-correct";
        else if (idx === picked) cls += " is-wrong";
      }
      const optId = answered && Array.isArray(q.optionsId) && q.optionsId[idx] ? q.optionsId[idx] : "";
      const optTextHtml = renderFuriganaHtml(opt);
      const optRomaji = (Array.isArray(q.optionsRomaji) && q.optionsRomaji[idx]) || jpFuriganaToRomaji(opt);
      return `
        <button type="button" class="${cls}" data-ch-opt="${idx}" ${answered ? "disabled" : ""}>
          <div class="dokkai-opt-wrap">
            <div style="font-family:var(--font-jp);font-size:15.5px;font-weight:600;">${letters[idx] || idx + 1}. ${optTextHtml}</div>
            ${optRomaji ? `<div class="romaji">${escapeHtml(optRomaji)}</div>` : ""}
            ${optId ? `<div class="dokkai-opt-id">🇮🇩 ${renderFuriganaHtml(optId)}</div>` : ""}
          </div>
          ${answered && idx === q.answer ? "<span>✅</span>" : answered && idx === picked ? "<span>❌</span>" : ""}
        </button>
      `;
    }).join("");

    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        ${sessionPillsHtml}
        <div class="toolbar-row">
          <div>
            <div class="pill-row">
              <span class="edition-pill">🎧 Choukai (聴解) Bab ${bab} · Sesi ${activeSes.session}</span>
              <span class="edition-pill">${renderFuriganaHtml(q.mondaiLabel || q.mondaiType)}</span>
              <span class="edition-pill ${sum.isTuntas ? "mastery-pill" : ""}">${sum.doneSessions}/${sum.sessionCount} sesi (${sum.totalPct}%)</span>
              ${sesProg && sesProg.done ? `<span class="edition-pill mastery-pill">Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
              ${state.choukaiForceTranscript ? `<span class="edition-pill is-ed1">📜 Mode Transkrip</span>` : ""}
            </div>
            <h2 style="margin-top:6px;">${renderFuriganaHtml(activeSes.title || chData.title || `聴解 Bab ${bab}`)}</h2>
            <div class="stat-lbl">Fokus: ${renderFuriganaHtml(activeSes.grammarFocus || chData.grammarFocus || "")}</div>
          </div>
          <span class="edition-pill">Soal ${ses.idx + 1} / ${ses.questions.length}</span>
        </div>

        <div class="choukai-stage">
          <div class="toolbar-row">
            <div style="font-size:13px;color:var(--color-ink-muted);">
              ${
                revealQuestion
                  ? `📜 <strong>${answered ? "Pembahasan &amp; Transkrip Terbuka" : "Mode Transkrip Aktif"}</strong> — Dengarkan ulang audio untuk mencocokkan pelafalan.`
                  : `🎧 <strong>Mode Uji Dengar Murni</strong> — Situasi &amp; pertanyaan dibacakan lewat audio, teks terbuka setelah kamu menjawab.`
              }
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select id="selectKaiwaRate" class="search-input" style="flex:0 0 auto;min-width:85px;">
                ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${Number(state.kaiwaRate) === r ? "selected" : ""}>${r}×</option>`).join("")}
              </select>
              ${
                isPlayingChoukai
                  ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStopAudio">⏹ Hentikan Audio</button>`
                  : `<button type="button" class="pill-btn pill-btn-accent" id="btnPlayChoukaiQ" ${!support.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>▶ Putar Audio Soal (${(q.audioLines || []).length} baris + pertanyaan)</button>`
              }
              ${!answered ? `<button type="button" class="pill-btn" id="btnToggleChoukaiTranscript">${ses.peekTranscript ? "🙈 Tutup Transkrip" : "👀 Mode Transkrip"}</button>` : ""}
              <button type="button" class="pill-btn" id="btnChoukaiOpenGate">${state.choukaiForceTranscript ? "🎧 Kembali ke Mode Dengar" : "🎧 Tes Audio"}</button>
            </div>
          </div>
          ${state.kaiwaStatusText ? `<div class="trap-box">${escapeHtml(state.kaiwaStatusText)}</div>` : ""}
          ${transcriptHtml}
        </div>

        <div>
          ${
            revealQuestion
              ? `
                ${q.situation ? `<div class="choukai-situation-box"><strong>Situasi:</strong> ${renderFuriganaHtml(q.situation)}</div>` : ""}
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-top:8px;">
                  <div style="flex:1;min-width:0;">
                    <div class="jp-main" style="font-size:18px;">${renderFuriganaHtml(q.prompt || "")}</div>
                    <div class="romaji" style="font-size:13px;margin-top:3px;">${escapeHtml(q.promptRomaji || jpFuriganaToRomaji(q.prompt || ""))}</div>
                  </div>
                  <button type="button" class="pill-btn" id="btnPlayChoukaiPrompt" ${!support.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""} title="Putar ulang pertanyaan">🔊</button>
                </div>
                ${answered && q.promptId ? `<div class="dokkai-q-id">🇮🇩 ${renderFuriganaHtml(q.promptId)}</div>` : ""}
              `
              : `
                <div class="choukai-listen-card">
                  <div class="choukai-listen-icon" aria-hidden="true">🎧</div>
                  <div class="choukai-listen-body">
                    <strong>Pertanyaan dibacakan melalui audio</strong>
                    <p>Pertanyaan dibacakan melalui audio — dengarkan dialog dan pertanyaan sebelum memilih A/B/C/D.</p>
                  </div>
                  <button type="button" class="pill-btn" id="btnPlayChoukaiPrompt" ${!support.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>🔊 Putar Ulang Pertanyaan</button>
                </div>
              `
          }
          <div class="quiz-opt-list">${optsHtml}</div>
          ${answered ? renderQuestionExplainBox(q, picked, { showRomaji: state.prefs?.readingAid === "romaji", showOptionId: false }) : ""}
        </div>

        ${
          answered
            ? `<div class="toolbar-row">
                <span class="stat-lbl">${picked === q.answer ? "✅ Jawabanmu benar!" : "❌ Kurang tepat — cek transkrip dialog di atas."}</span>
                <button type="button" class="pill-btn pill-btn-accent" id="btnNextChoukai">${ses.idx + 1 < ses.questions.length ? "Soal Choukai Berikutnya →" : "Selesaikan & Simpan Skor"}</button>
              </div>`
            : ""
        }
      </section>
    `;
  }

  function renderKaiwaTab(bab) {
    const audioSupport = assessAudioSupport(window);
    const kaiwa = getKaiwaByBab(bab);
    if (!kaiwa) return `<section class="block-card"><p>Skrip Kaiwa Bab ${bab} belum tersedia.</p></section>`;

    const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
    const jpVoices = filterJapaneseVoices(voices);
    const voiceOpts = (sel) =>
      `<option value="">Otomatis (3-Layer Router)</option>` +
      jpVoices.map((v) => `<option value="${escapeHtml(voiceKeyOf(v))}" ${sel === voiceKeyOf(v) ? "selected" : ""}>${escapeHtml(v.name)}</option>`).join("");

    const routerStatus = describeVoiceRouterStatus(voices, {
      baseRate: state.kaiwaRate,
      swapGender: state.kaiwaSwapGender,
      manualMaleURI: state.kaiwaMaleURI,
      manualFemaleURI: state.kaiwaFemaleURI
    });

    const roleMap = new Map((kaiwa.roles || []).map((r) => [r.id, r]));
    const linesHtml = (kaiwa.lines || []).map((line, i) => {
      const role = roleMap.get(line.speakerId);
      const active = state.speakingId === `line-${i}`;
      return `
        <article class="kaiwa-line" style="${active ? "border-color:var(--color-accent);" : ""}">
          <div class="kaiwa-avatar" aria-hidden="true">${escapeHtml(role?.avatar || "💬")}</div>
          <div>
            <div style="font-size:12px;font-weight:700;color:var(--color-accent);margin-bottom:2px;">
              ${renderFuriganaHtml(line.speaker)} <span class="stat-lbl">(${escapeHtml(role?.label || line.gender || "")})</span>
            </div>
            <div class="jp-main">${renderFuriganaHtml(line.jp)}</div>
            <div class="romaji">${escapeHtml(line.romaji || "")}</div>
            ${!state.kaiwaHideId ? `<div style="font-size:13.5px;color:var(--color-ink-muted);margin-top:4px;">${escapeHtml(line.id || "")}</div>` : ""}
            ${line.note ? `<div style="font-size:12px;color:var(--color-ink-subtle);margin-top:4px;">💡 ${renderFuriganaHtml(line.note)}</div>` : ""}
          </div>
          <button type="button" class="pill-btn" data-kspeak-idx="${i}" ${!audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>🔊</button>
        </article>
      `;
    }).join("");

    const withIntro = state.prefs?.kaiwaWithIntro !== false;
    const isPlayingAll = Boolean(state.speakingId && (state.speakingId === "intro" || state.speakingId === "outro" || state.speakingId.startsWith("line-")));
    const isIntroSpeaking = state.speakingId === "intro";
    const isOutroSpeaking = state.speakingId === "outro";
    const activeNar = isOutroSpeaking && kaiwa.outro ? kaiwa.outro : kaiwa.intro;

    const rolesChipsHtml = (kaiwa.roles || []).map((r) => {
      const g = r.gender === "female" ? "female" : "male";
      return `<span class="kaiwa-role-chip ${g === "female" ? "is-female" : ""}">${escapeHtml(r.avatar || (g === "female" ? "👩" : "👨"))} <strong>${renderFuriganaHtml(r.name || r.label || r.id)}</strong> <span class="stat-lbl">${g === "female" ? "Wanita" : "Pria"}</span></span>`;
    }).join("");

    const narratorHtml = activeNar
      ? `<div class="kaiwa-narrator-card ${isIntroSpeaking || isOutroSpeaking ? "is-speaking-line" : ""} ${!withIntro ? "is-muted-intro" : ""}">
          <div class="toolbar-row">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>🎙️</span>
              <strong>${renderFuriganaHtml(activeNar.speaker || "ナレーター (Narator CD)")}</strong>
              <span class="edition-pill">${isIntroSpeaking ? "🔊 Intro CD Berjalan" : isOutroSpeaking ? "🔊 Penutup CD" : withIntro ? "Aktif di Awal & Akhir" : "Dilewati (OFF)"}</span>
            </div>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(extractKaiwaTtsText(activeNar))}" ${!audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>🔊 Putar Narator</button>
          </div>
          <div class="jp-main" style="font-size:17px;">${renderFuriganaHtml(activeNar.jp || "")}</div>
          <div class="romaji">${escapeHtml(activeNar.romaji || "")}</div>
          ${!state.kaiwaHideId ? `<div class="stat-lbl">${escapeHtml(activeNar.id || "")}</div>` : ""}
        </div>`
      : "";

    const isCasual = state.kaiwaStyle === "casual";
    const isSituasi = state.kaiwaStyle === "situasi";
    const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
    const casualExtraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
    const casualExtraObj = isCasual && Number.isInteger(state.kaiwaCasualExtraIdx)
      ? casualExtraList[state.kaiwaCasualExtraIdx] || null
      : null;
    const bookQuizQuestions = isCasual
      ? (casualExtraObj ? (casualExtraObj.quiz || []) : (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(bab)] || []))
      : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(bab)] || []);
    const situasiObj = situasiList[Math.max(0, Math.min(state.kaiwaSituasiIdx || 0, Math.max(0, situasiList.length - 1)))];
    const activeKaiwaQuizPool = isSituasi ? (situasiObj?.quiz || []) : bookQuizQuestions;
    const kqSes = state.kaiwaQuizSession;
    const kqMatchesContext =
      kqSes &&
      kqSes.style === state.kaiwaStyle &&
      (isSituasi
        ? kqSes.situasiIdx === state.kaiwaSituasiIdx
        : isCasual
        ? kqSes.bab === bab && (kqSes.casualExtraId || "") === (casualExtraObj?.id || "")
        : kqSes.bab === bab);

    let kaiwaQuizHtml = "";
    if (activeKaiwaQuizPool.length > 0) {
      if (!kqMatchesContext) {
        const kqScope = isSituasi
          ? `situasi_${situasiObj?.id || 0}`
          : isCasual
          ? casualExtraObj
            ? `casual_extra_${casualExtraObj.id}`
            : `bab_${bab}_casual`
          : String(bab);
        const savedKq = getActiveProfile().kaiwaQuiz?.[kqScope];
        kaiwaQuizHtml = `
          <div class="example-row" style="margin-top:8px;border:1px solid var(--color-accent-border);">
            <div class="toolbar-row">
              <div>
                <strong>⚡ Kuis Pemahaman Kaiwa (${activeKaiwaQuizPool.length} Soal)</strong>
                <div class="stat-lbl">${isSituasi ? `Uji pemahaman Situasi #${situasiObj?.no}: ${situasiObj?.category}` : casualExtraObj ? `Uji pemahaman Kasual Ekstra #${casualExtraObj.no}: ${casualExtraObj.category}` : `Uji pemahaman dialog Buku Bab ${bab} & versi Kasualnya.`}${savedKq ? ` · Terbaik: ${savedKq.bestPct}%` : ""}</div>
              </div>
              <button type="button" class="pill-btn pill-btn-accent" id="btnStartKaiwaQuiz">⚡ Mulai Kuis Kaiwa (${activeKaiwaQuizPool.length})</button>
            </div>
          </div>
        `;
      } else if (kqSes.finished) {
        const ok = kqSes.questions.filter((q, i) => kqSes.answers[i] === q.answer).length;
        const pct = kqSes.questions.length ? Math.round((ok / kqSes.questions.length) * 100) : 0;
        const nextSit = isSituasi && (state.kaiwaSituasiIdx || 0) + 1 < situasiList.length ? situasiList[(state.kaiwaSituasiIdx || 0) + 1] : null;
        const recapHtml = kqSes.questions.map((rq, qi) => {
          const pickedIdx = kqSes.answers[qi];
          const isRight = pickedIdx === rq.answer;
          const ansOpt = rq.options?.[rq.answer];
          const ansText = ansOpt ? (ansOpt.jp || ansOpt) : "";
          return `
            <div style="font-size:12.5px;padding:6px 8px;border-radius:8px;background:var(--color-paper-muted);">
              <strong>${isRight ? "✅" : "❌"} #${qi + 1}:</strong> ${renderFuriganaHtml(rq.prompt || "")}
              <div class="stat-lbl">Benar: <span class="jp-main" style="font-size:13.5px;">${renderFuriganaHtml(ansText)}</span>${rq.explain ? ` · ${renderFuriganaHtml(rq.explain)}` : ""}</div>
            </div>
          `;
        }).join("");
        kaiwaQuizHtml = `
          <div class="example-row" style="margin-top:8px;border:1px solid var(--zone-green-border);display:flex;flex-direction:column;gap:8px;">
            <div class="toolbar-row">
              <div>
                <strong>Skor Kuis Kaiwa: ${pct}% (${ok}/${kqSes.questions.length})</strong>
                <div class="stat-lbl">Tersimpan ke progres Kaiwa &amp; Riwayat profil aktif.</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${nextSit ? `<button type="button" class="pill-btn pill-btn-accent" id="btnNextKaiwaSituasi">Situasi #${nextSit.no} →</button>` : ""}
                <button type="button" class="pill-btn ${nextSit ? "" : "pill-btn-accent"}" id="btnStartKaiwaQuiz">Ulangi</button>
                <button type="button" class="pill-btn" id="btnCloseKaiwaQuiz">Tutup</button>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:5px;">${recapHtml}</div>
          </div>
        `;
      } else {
        const kq = kqSes.questions[kqSes.idx];
        const picked = kqSes.answers[kqSes.idx];
        const done = picked !== undefined;
        kaiwaQuizHtml = `
          <div class="example-row" style="margin-top:8px;border:1.5px solid var(--color-accent-border);">
            <div class="toolbar-row" style="margin-bottom:8px;">
              <span class="edition-pill">⚡ Kuis Kaiwa ${kqSes.idx + 1} / ${kqSes.questions.length}${kq.mode ? ` · ${escapeHtml(kq.mode)}` : ""}</span>
              <button type="button" class="pill-btn" id="btnCloseKaiwaQuiz">Tutup Kuis</button>
            </div>
            <div class="jp-main" style="font-size:17.5px;">${renderFuriganaHtml(kq.prompt || "")}</div>
            ${kq.promptRomaji ? `<div class="romaji">${escapeHtml(kq.promptRomaji)}</div>` : ""}
            ${kq.sub ? `<div class="stat-lbl" style="margin-top:4px;">${renderFuriganaHtml(kq.sub)}</div>` : ""}
            <div class="quiz-opt-list" style="margin-top:10px;">
              ${(kq.options || []).map((opt, idx) => {
                let cls = "quiz-opt-btn";
                if (done) {
                  if (idx === kq.answer) cls += " is-correct";
                  else if (idx === picked) cls += " is-wrong";
                }
                return `
                  <button type="button" class="${cls}" data-kaiwa-quiz-opt="${idx}" ${done ? "disabled" : ""}>
                    <div>
                      <div style="font-family:var(--font-jp);font-size:15.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || opt)}</div>
                      ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
                    </div>
                    ${done && idx === kq.answer ? "<span>✅</span>" : done && idx === picked ? "<span>❌</span>" : ""}
                  </button>
                `;
              }).join("")}
            </div>
            ${done ? renderQuestionExplainBox(kq, picked) : ""}
            ${done ? `<div style="margin-top:10px;"><button type="button" class="pill-btn pill-btn-accent" id="btnNextKaiwaQuiz">${kqSes.idx + 1 < kqSes.questions.length ? "Soal Berikutnya →" : "Simpan Skor Kuis Kaiwa"}</button></div>` : ""}
          </div>
        `;
      }
    }

    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <div>
            <span class="edition-pill">${
              isSituasi
                ? `🌍 Situasi Nyata N4 #${situasiObj?.no || 1} — ${escapeHtml(situasiObj?.category || "Luar Buku")}`
                : isCasual
                ? "😎 Mode Kasual (タメ口 / Sehari-hari)"
                : "👔 Mode Sopan (Buku Minna no Nihongo II Ed. 2)"
            }</span>
            <h2 style="margin-top:6px;">${renderFuriganaHtml(kaiwa.title || "")}</h2>
            <p class="page-lead">${renderFuriganaHtml(kaiwa.scene || "")}</p>
            ${isSituasi && kaiwa.grammarFocus ? `<div class="stat-lbl">Pola kunci: ${renderFuriganaHtml(kaiwa.grammarFocus)}</div>` : ""}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="pill-btn ${isPlayingAll ? "pill-btn-warn" : "pill-btn-accent"}" id="${isPlayingAll ? "btnStopAudio" : "btnPlayAllKaiwa"}" ${!isPlayingAll && !audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia di browser ini'" : ""}>
              ${isPlayingAll ? "⏹ Hentikan Dialog" : "▶ Putar Seluruh Dialog"}
            </button>
            <button type="button" class="pill-btn ${withIntro ? "pill-btn-accent" : ""}" id="btnKaiwaToggleIntro" aria-pressed="${withIntro}" title="Nyalakan/matikan pengantar &amp; penutup Narator ala CD">
              🎙️ Intro CD: ${withIntro ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        ${renderAudioSupportBannerHtml(audioSupport)}

        <div class="filter-chips">
          <button type="button" class="filter-chip ${!isCasual && !isSituasi ? "is-active" : ""}" data-kstyle="formal">👔 Formal / Sopan (25 Bab)</button>
          <button type="button" class="filter-chip ${isCasual ? "is-active" : ""}" data-kstyle="casual">😎 Kasual (${25 + casualExtraList.length} Dialog)</button>
          <button type="button" class="filter-chip ${isSituasi ? "is-active" : ""}" data-kstyle="situasi">🌍 ${situasiList.length || 30} Situasi Nyata (Luar Buku)</button>
        </div>
        ${
          isSituasi
            ? (() => {
                const sitFormalCnt = situasiList.filter((s) => (s.register || "formal") === "formal").length;
                const sitCasualCnt = situasiList.filter((s) => s.register === "casual").length;
                const curFilter = state.kaiwaSituasiFilter || "all";
                const filteredSit = situasiList
                  .map((s, si) => ({ s, si }))
                  .filter(({ s }) => curFilter === "all" || (s.register || "formal") === curFilter);
                return `<div style="display:flex;flex-direction:column;gap:6px;">
                  <div class="filter-chips">
                    <button type="button" class="filter-chip ${curFilter === "all" ? "is-active" : ""}" data-ksit-filter="all">Semua (${situasiList.length})</button>
                    <button type="button" class="filter-chip ${curFilter === "formal" ? "is-active" : ""}" data-ksit-filter="formal">👔 Formal (${sitFormalCnt})</button>
                    <button type="button" class="filter-chip ${curFilter === "casual" ? "is-active" : ""}" data-ksit-filter="casual">😎 Kasual (${sitCasualCnt})</button>
                  </div>
                  <div class="filter-chips">${filteredSit.map(({ s, si }) => `<button type="button" class="filter-chip ${state.kaiwaSituasiIdx === si ? "is-active" : ""}" data-ksituasi="${si}">#${s.no} ${escapeHtml(s.category)}</button>`).join("")}</div>
                </div>`;
              })()
            : isCasual
            ? `<div style="display:flex;flex-direction:column;gap:6px;">
                <div class="filter-chips">
                  <button type="button" class="filter-chip ${!Number.isInteger(state.kaiwaCasualExtraIdx) ? "is-active" : ""}" data-kcasual-extra="">📖 Kasual Bab ${bab}</button>
                  ${casualExtraList.map((ex, ei) => `<button type="button" class="filter-chip ${state.kaiwaCasualExtraIdx === ei ? "is-active" : ""}" data-kcasual-extra="${ei}">✨ Ekstra #${ex.no}: ${escapeHtml(ex.category)}</button>`).join("")}
                </div>
                <div class="stat-lbl">😎 ${casualExtraObj ? `Dialog Kasual Ekstra di luar buku (${escapeHtml(casualExtraObj.category)}).` : `Bentuk biasa (普通形 / タメ口) alami antar teman sesuai pola Bab ${bab}.`}</div>
              </div>`
            : ""
        }

        ${rolesChipsHtml ? `<div class="kaiwa-roles-bar">${rolesChipsHtml}</div>` : ""}

        <div class="example-row" style="display:flex;flex-direction:column;gap:8px;">
          <div class="toolbar-row">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="filter-chip ${state.kaiwaListenRepeat ? "is-active" : ""}" id="btnToggleKaiwaLR">🔁 Mode Tirukan (4 dtk): ${state.kaiwaListenRepeat ? "ON" : "OFF"}</button>
              <button type="button" class="filter-chip ${state.kaiwaHideId ? "is-active" : ""}" id="btnToggleKaiwaHideId">${state.kaiwaHideId ? "👀 Tampilkan Arti" : "🙈 Sembunyikan Arti"}</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="filter-chip ${state.kaiwaMuteGender === "off" ? "is-active" : ""}" data-kmute="off">🔊 Semua Suara</button>
              <button type="button" class="filter-chip ${state.kaiwaMuteGender === "male" ? "is-active" : ""}" data-kmute="male">🎭 Bisukan Pria</button>
              <button type="button" class="filter-chip ${state.kaiwaMuteGender === "female" ? "is-active" : ""}" data-kmute="female">🎭 Bisukan Wanita</button>
            </div>
          </div>
          <div class="toolbar-row">
            <span class="stat-lbl">${escapeHtml(routerStatus)}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select id="selectKaiwaRate" class="search-input" style="flex:0 0 auto;min-width:95px;">
                ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${Number(state.kaiwaRate) === r ? "selected" : ""}>${r}×</option>`).join("")}
              </select>
              <button type="button" class="pill-btn ${state.kaiwaSwapGender ? "pill-btn-warn" : ""}" id="btnToggleSwapVoice">🔀 Tukar Pria↔Wanita</button>
            </div>
          </div>
          ${jpVoices.length > 0 ? `<div class="toolbar-row"><select id="selectKaiwaMaleVoice" class="search-input">${voiceOpts(state.kaiwaMaleURI)}</select><select id="selectKaiwaFemaleVoice" class="search-input">${voiceOpts(state.kaiwaFemaleURI)}</select></div>` : ""}
          ${state.kaiwaStatusText ? `<div class="trap-box">${escapeHtml(state.kaiwaStatusText)}</div>` : ""}
        </div>

        ${narratorHtml}

        ${linesHtml}

        ${
          kaiwa.outro
            ? `<div class="example-row" style="${isOutroSpeaking ? "border-color:var(--color-accent);" : ""}${!withIntro ? "opacity:0.65;" : ""}">
                <div class="toolbar-row">
                  <div style="flex:1;">
                    <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(kaiwa.outro.jp || "")}</div>
                    <div class="romaji">${escapeHtml(kaiwa.outro.romaji || "")}</div>
                    ${!state.kaiwaHideId ? `<div class="stat-lbl"><strong>Penutup CD:</strong> ${escapeHtml(kaiwa.outro.id || "")}</div>` : ""}
                  </div>
                  <button type="button" class="pill-btn" data-speak="${escapeHtml(extractKaiwaTtsText(kaiwa.outro))}">🔊 Penutup</button>
                </div>
              </div>`
            : ""
        }

        ${
          (kaiwa.tips || []).length
            ? `<div class="trap-box"><strong>Tips Percakapan:</strong><ul style="margin:6px 0 0 18px;">${kaiwa.tips.map((t) => `<li>${renderFuriganaHtml(t)}</li>`).join("")}</ul></div>`
            : ""
        }
        ${kaiwaQuizHtml}
      </section>
    `;
  }

  function startQuiz(bab, mode = "full") {
    const pool = getBankByBab(bab);
    const profile = getActiveProfile();
    const wrongIds = new Set(profile.wrongBank?.[String(bab)] || []);
    const seenCountsOrIds = profile.seenBankCounts?.[String(bab)] || profile.seenBankIds?.[String(bab)] || {};
    const seenSet = new Set(profile.seenBankIds?.[String(bab)] || []);
    const cap = clampChapterQuizCount(state.quizSetupLimit);
    let selected;
    if (mode === "wrong" && wrongIds.size) {
      const wrongPool = pool.filter((q) => wrongIds.has(q.id));
      selected = sampleChapterQuizQuestions(wrongPool, [], Math.min(CHAPTER_QUIZ_MAX, wrongPool.length), { shuffle: state.quizShuffle });
    } else if (mode === "unseen") {
      const unseenPool = pool.filter((q) => !q?.id || !seenSet.has(q.id));
      selected = sampleChapterQuizQuestions(unseenPool.length ? unseenPool : pool, seenCountsOrIds, cap, { shuffle: state.quizShuffle });
    } else {
      selected = sampleChapterQuizQuestions(pool, seenCountsOrIds, cap, { shuffle: state.quizShuffle });
    }
    state.quiz = {
      bab,
      mode,
      questions: selected,
      idx: 0,
      answers: {},
      finished: false
    };
    renderWorkspace();
  }

  function finishQuizAndSave() {
    const quiz = state.quiz;
    if (!quiz) return;
    quiz.finished = true;
    let correct = 0;
    const profile = getActiveProfile();
    const babKey = String(quiz.bab);
    const newWrong = new Set(profile.wrongBank?.[babKey] || []);
    const newSeen = new Set(profile.seenBankIds?.[babKey] || []);
    profile.seenBankCounts = profile.seenBankCounts || {};
    profile.seenBankCounts[babKey] = profile.seenBankCounts[babKey] || {};
    quiz.questions.forEach((q, i) => {
      if (q?.id) {
        newSeen.add(q.id);
        incrementSeenCount(profile.seenBankCounts[babKey], q.id);
      }
      const picked = quiz.answers[i];
      if (picked === q.answer) {
        correct += 1;
        newWrong.delete(q.id);
      } else {
        newWrong.add(q.id);
      }
    });
    profile.chapters = profile.chapters || {};
    profile.chapters[babKey] = upsertBestScore(
      profile.chapters[babKey],
      correct,
      quiz.questions.length
    );
    profile.wrongBank = profile.wrongBank || {};
    profile.wrongBank[babKey] = [...newWrong];
    profile.seenBankIds = profile.seenBankIds || {};
    profile.seenBankIds[babKey] = [...newSeen];
    recordProfileHistory(profile, {
      kind: "modul",
      scope: babKey,
      label: `Kuis Modul Bab ${quiz.bab} (${quiz.mode})`,
      correct,
      total: quiz.questions.length
    });
    const res = persistProfileStore(window.localStorage, state.store);
    showQuotaBanner(res);
    renderSidebar();
    renderWorkspace();
  }

  function renderQuizTab(bab) {
    const pool = getBankByBab(bab);
    const profile = getActiveProfile();
    const babKey = String(bab);
    const best = profile.chapters?.[babKey];
    const wrongList = profile.wrongBank?.[babKey] || [];
    const seenSum = summarizeSeenCounts(pool, profile.seenBankCounts?.[babKey] || {});
    const seenSet = new Set(profile.seenBankIds?.[babKey] || []);
    const seenCount = seenSum.seenAtLeastOnce || pool.filter((q) => q?.id && seenSet.has(q.id)).length;
    const unseenCount = Math.max(0, pool.length - seenCount);
    state.quizSetupLimit = clampChapterQuizCount(state.quizSetupLimit);

    if (!state.quiz || state.quiz.bab !== bab) {
      return `
        <section class="block-card" style="display:flex;flex-direction:column;gap:14px;">
          <div class="pill-row">
            <span class="edition-pill">${pool.length} / ${EXPECTED_QUESTIONS_PER_BAB} Soal Bank Edisi 2</span>
            <span class="edition-pill ${unseenCount === 0 ? "mastery-pill" : ""}">🔄 Ronde ${seenSum.currentRound} · Sisa ${seenSum.remainingInRound}/${seenSum.total}${unseenCount === 0 ? ` · ✓ ${seenCount}/${pool.length} Terkuras!` : ` · Baru: ${unseenCount}`}</span>
            ${best ? `<span class="edition-pill">Skor Terbaik: ${best.bestPct}% (${best.correct}/${best.total})</span>` : ""}
          </div>
          <h2>Kuis Evaluasi Bab ${bab} (Maks ${CHAPTER_QUIZ_MAX} Soal / Sesi · Unseen-First)</h2>
          <p class="page-lead">Standar fokus per bab: setiap sesi menyajikan maksimal <strong>15–${CHAPTER_QUIZ_MAX} soal acak</strong> (soal yang belum pernah muncul selalu diprioritaskan lebih dulu) tanpa batas waktu. Untuk ujian panjang 50–250 soal, gunakan menu <strong>🏆 Tes Akhir Bab 26–50</strong>.</p>
          <div class="toolbar-row">
            <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;">
              <span>Jumlah Soal per Sesi (maks ${CHAPTER_QUIZ_MAX}):</span>
              <select id="selectQuizLimit" class="search-input" style="flex:0 0 auto;min-width:160px;">
                ${[15, 20, 25].map((n) => `<option value="${n}" ${state.quizSetupLimit === n ? "selected" : ""}>${Math.min(n, pool.length)} Soal Acak</option>`).join("")}
              </select>
            </label>
            <label style="display:flex;align-items:center;gap:6px;font-size:13.5px;">
              <input type="checkbox" id="chkQuizShuffle" ${state.quizShuffle ? "checked" : ""}> Acak urutan soal
            </label>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartQuizFull">Mulai ${Math.min(state.quizSetupLimit, pool.length)} Soal Bab ${bab}</button>
            ${unseenCount > 0 ? `<button type="button" class="pill-btn" id="btnDrillUnseen">🎯 Kuras Soal Baru (sisa ${unseenCount}, maks ${CHAPTER_QUIZ_MAX}/sesi)</button>` : ""}
            ${wrongList.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStartQuizWrong">🔁 Latih Soal Salah (${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)})</button>` : ""}
            ${seenCount > 0 ? `<button type="button" class="pill-btn" id="btnResetSeenBank">🔄 Reset Riwayat Terlihat</button>` : ""}
          </div>
        </section>
      `;
    }

    const quiz = state.quiz;
    if (quiz.finished) {
      let correct = 0;
      quiz.questions.forEach((q, i) => {
        if (quiz.answers[i] === q.answer) correct += 1;
      });
      const pct = quiz.questions.length ? Math.round((correct / quiz.questions.length) * 100) : 0;
      return `
        <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="pill-row"><span class="edition-pill">Selesai · Bab ${bab}</span></div>
          <h2>Skor Anda: ${pct}% (${correct} / ${quiz.questions.length} benar)</h2>
          <p class="page-lead">${pct >= 80 ? "Mantap! Bab ini tercatat tuntas (≥80%)." : "Terus berlatih atau ulangi soal yang masih salah untuk mencapai ≥80%."}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnResetQuiz">Kembali ke Pengaturan Kuis</button>
            ${wrongList.length ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStartQuizWrong">Latih Soal Salah (${Math.min(CHAPTER_QUIZ_MAX, wrongList.length)})</button>` : ""}
          </div>
        </section>
      `;
    }

    const q = quiz.questions[quiz.idx];
    const picked = quiz.answers[quiz.idx];
    const answered = picked !== undefined;
    const optsHtml = (q.options || []).map((opt, idx) => {
      let cls = "quiz-opt-btn";
      if (answered) {
        if (idx === q.answer) cls += " is-correct";
        else if (idx === picked) cls += " is-wrong";
      }
      return `
        <button type="button" class="${cls}" data-pick-opt="${idx}" ${answered ? "disabled" : ""}>
          <div>
            <div style="font-family:var(--font-jp);font-size:16.5px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp || "")}</div>
            ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
          </div>
          ${answered && idx === q.answer ? "<span>✅</span>" : answered && idx === picked ? "<span>❌</span>" : ""}
        </button>
      `;
    }).join("");

    return `
      <section class="block-card">
        <div class="toolbar-row" style="margin-bottom:10px;">
          <div class="pill-row" style="margin:0;">
            <span class="edition-pill">Soal ${quiz.idx + 1} / ${quiz.questions.length}</span>
            <span class="edition-pill">${renderFuriganaHtml(q.badge || `Bab ${bab}`)}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="pill-btn" data-open-cheat="${bab}">⚡ Intip Rumus Bab ${bab}</button>
            <button type="button" class="pill-btn" id="btnResetQuiz">Keluar Kuis</button>
          </div>
        </div>
        <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
        ${q.promptRomaji ? `<div class="romaji">${escapeHtml(q.promptRomaji)}</div>` : ""}
        ${q.sub ? `<p class="page-lead" style="margin-top:6px;">${renderFuriganaHtml(q.sub)}</p>` : ""}
        <div class="quiz-opt-list">${optsHtml}</div>
        ${answered ? renderQuestionExplainBox(q, picked) : ""}
        <div class="toolbar-row" style="margin-top:14px;">
          <button type="button" class="pill-btn" id="btnQuizPrev" ${quiz.idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
          ${
            quiz.idx + 1 < quiz.questions.length
              ? `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizNext">Soal Berikutnya →</button>`
              : `<button type="button" class="pill-btn pill-btn-accent" id="btnQuizFinish">Selesaikan &amp; Simpan Skor</button>`
          }
        </div>
      </section>
    `;
  }

  function getDokkai(bab) {
    return (window.MNN_N4_DOKKAI && window.MNN_N4_DOKKAI[String(bab)]) || null;
  }

  function getDokkaiSession(bab, sessionNo = 1) {
    const safeNo = Number(sessionNo) || 1;
    if (!state.dokkaiSession || state.dokkaiSession.bab !== bab || state.dokkaiSession.sessionNo !== safeNo) {
      state.dokkaiSession = { bab, sessionNo: safeNo, picked: {}, checked: false, peekedLines: {}, peekedPrompts: {} };
    }
    if (!state.dokkaiSession.peekedLines) state.dokkaiSession.peekedLines = {};
    if (!state.dokkaiSession.peekedPrompts) state.dokkaiSession.peekedPrompts = {};
    return state.dokkaiSession;
  }

  function renderDokkaiTab(bab) {
    const audioSupport = assessAudioSupport(window);
    const dk = getDokkai(bab);
    const sessions = dk ? getSkillSessions(dk) : [];
    if (!dk || sessions.length === 0) return `<section class="block-card"><p>Bacaan Dokkai Bab ${bab} belum tersedia.</p></section>`;
    const activeSes = sessions.find((s) => s.session === (state.dokkaiSessionNo || 1)) || sessions[0];
    state.dokkaiSessionNo = activeSes.session;
    const nextSes = sessions.find((s) => s.session > activeSes.session) || null;
    const ses = getDokkaiSession(bab, activeSes.session);
    const questions = activeSes.questions || [];
    const passage = activeSes.passage || [];
    const savedEntry = getActiveProfile().dokkai?.[String(bab)];
    const sum = summarizeSkillBabProgress(savedEntry, sessions);
    const sesProg = sum.bySession[String(activeSes.session)];
    const answeredCount = Object.keys(ses.picked).length;
    const correctCount = questions.filter((q, i) => ses.picked[i] === q.answer).length;
    const fullText = passage.map((p) => stripFuriganaForTts(p.jp || "")).join(" ");
    // Terjemahan hanya muncul lewat tombol 🇮🇩 per kalimat/soal atau Mode Belajar.
    // Jawaban (opsi A–D) selalu tampil dalam bahasa Jepang agar tidak duplikat.
    const revealAll = Boolean(state.dokkaiShowId);

    const sessionPillsHtml = sessions.length > 1
      ? `<div class="filter-chips" role="tablist" aria-label="Pilih Sesi Dokkai">
          ${sessions.map((s) => {
            const sp = sum.bySession[String(s.session)];
            const isAct = s.session === activeSes.session;
            const badge = sp && sp.done ? `✓ ${sp.bestPct}%` : `${(s.questions || []).length} soal`;
            return `<button type="button" class="filter-chip ${isAct ? "is-active" : ""}" data-dkses="${s.session}" role="tab" aria-selected="${isAct}">Sesi ${s.session}: ${escapeHtml(s.label)} (${escapeHtml(badge)})</button>`;
          }).join("")}
        </div>`
      : "";

    const passageHtml = passage.map((p, pi) => {
      const lineRevealed = revealAll || Boolean(ses.peekedLines?.[pi]);
      return `
        <div class="example-row dokkai-line-card">
          <div class="dokkai-line-num">${pi + 1}</div>
          <div style="flex:1 1 auto;min-width:0;">
            <div class="jp-main">${renderFuriganaHtml(p.jp || "")}</div>
            ${state.dokkaiShowRomaji ? `<div class="romaji" style="font-size:12.5px;margin-top:2px;">${escapeHtml(p.romaji || jpFuriganaToRomaji(p.jp || ""))}</div>` : ""}
            ${
              lineRevealed && p.id
                ? `<div class="dokkai-id-text">🇮🇩 ${escapeHtml(p.id)}</div>`
                : ""
            }
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
            ${
              !revealAll
                ? `<button type="button" class="pill-btn ${lineRevealed ? "pill-btn-accent" : ""}" data-dk-peek-line="${pi}" title="Intip terjemahan kalimat ini">🇮🇩</button>`
                : ""
            }
            <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(p.jp || ""))}" title="Putar kalimat">🔊</button>
          </div>
        </div>
      `;
    }).join("");

    const questionsHtml = questions.map((q, qi) => {
      const picked = ses.picked[qi];
      const promptRevealed = revealAll || Boolean(ses.peekedPrompts?.[qi]);
      const letters = ["A", "B", "C", "D"];
      const optsHtml = (q.options || []).map((o, oi) => {
        let cls = "quiz-opt-btn";
        let style = "";
        if (ses.checked) {
          if (oi === q.answer) cls += " is-correct";
          else if (oi === picked) cls += " is-wrong";
        } else if (picked === oi) {
          style = "border-color:var(--color-accent);background:var(--color-accent-soft);";
        }
        // Terjemahan opsi hanya dibuka saat Mode Belajar; jawaban tetap Jepang.
        const optIdText = revealAll && Array.isArray(q.optionsId) && q.optionsId[oi] ? q.optionsId[oi] : "";
        return `
          <button type="button" class="${cls}" style="${style}" data-dk-q="${qi}" data-dk-opt="${oi}" ${ses.checked ? "disabled" : ""}>
            <div class="dokkai-opt-wrap">
              <div><strong>${letters[oi] || oi + 1}.</strong> ${renderFuriganaHtml(o)}</div>
              ${optIdText ? `<div class="dokkai-opt-id">🇮🇩 ${renderFuriganaHtml(optIdText)}</div>` : ""}
            </div>
            ${ses.checked && oi === q.answer ? "<span>✅</span>" : ses.checked && oi === picked ? "<span>❌</span>" : ""}
          </button>
        `;
      }).join("");
      return `
        <div class="example-row" style="margin-top:10px;">
          <div class="toolbar-row" style="align-items:center;">
            <div style="font-size:12px;font-weight:700;color:var(--color-accent);">Soal ${qi + 1} / ${questions.length}</div>
            ${
              !revealAll
                ? `<button type="button" class="pill-btn ${promptRevealed ? "pill-btn-accent" : ""}" data-dk-peek-q="${qi}" title="Intip terjemahan soal ini">🇮🇩 Terjemahan soal</button>`
                : ""
            }
          </div>
          <div class="jp-main" style="font-size:17px;">${renderFuriganaHtml(q.prompt || "")}</div>
          ${promptRevealed && q.promptId ? `<div class="dokkai-q-id">🇮🇩 ${renderFuriganaHtml(q.promptId)}</div>` : ""}
          <div class="quiz-opt-list">${optsHtml}</div>
          ${ses.checked ? renderQuestionExplainBox(q, picked, { showRomaji: false, showOptionId: false }) : ""}
        </div>
      `;
    }).join("");

    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        ${sessionPillsHtml}
        <div class="toolbar-row">
          <div>
            <div class="pill-row">
              <span class="edition-pill">📖 Dokkai · 読解 Bab ${bab} · Sesi ${activeSes.session}</span>
              ${activeSes.grammarFocus ? `<span class="edition-pill">${renderFuriganaHtml(activeSes.grammarFocus)}</span>` : ""}
              <span class="edition-pill ${sum.isTuntas ? "mastery-pill" : ""}">Total: ${sum.totalCorrect}/${sum.totalQuestions} (${sum.totalPct}%) · ${sum.doneSessions}/${sum.sessionCount} sesi</span>
              ${sesProg && sesProg.done ? `<span class="edition-pill mastery-pill">Sesi ${activeSes.session}: ${sesProg.bestPct}%</span>` : ""}
            </div>
            <h2 style="margin-top:6px;">${escapeHtml(activeSes.title || dk.title || "")}</h2>
            <p class="page-lead">${
              ses.checked
                ? "🎉 Jawaban diperiksa! Pembahasan tiap soal sudah terbuka. Butuh arti? Ketuk tombol 🇮🇩 pada kalimat atau pada soal — terjemahan tidak ditampilkan otomatis agar tidak duplikat."
                : state.dokkaiShowId
                ? "🇮🇩 Mode Belajar aktif: terjemahan Bahasa Indonesia ditampilkan agar mudah memahami struktur kalimat."
                : "🎯 Mode Uji aktif: baca teks Jepang tanpa klu terlebih dahulu (ketuk 🇮🇩 per kalimat atau per soal untuk mengintip), lalu klik Periksa Jawaban. Jawaban selalu dalam bahasa Jepang."
            }</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <div class="dokkai-mode-bar" role="group" aria-label="Mode Tampilan Terjemahan Dokkai">
              <button type="button" class="filter-chip ${!state.dokkaiShowId ? "is-active" : ""}" data-dk-mode="uji">🎯 Mode Uji</button>
              <button type="button" class="filter-chip ${state.dokkaiShowId ? "is-active" : ""}" data-dk-mode="belajar">🇮🇩 Mode Belajar (Terjemahan ID)</button>
            </div>
            <button type="button" class="pill-btn ${state.dokkaiShowId ? "pill-btn-accent" : ""}" id="btnDokkaiToggleId">${state.dokkaiShowId ? "🙈 Tutup Terjemahan" : "🇮🇩 Buka Semua Terjemahan"}</button>
            <button type="button" class="filter-chip ${state.dokkaiShowRomaji ? "is-active" : ""}" id="btnDokkaiToggleRomaji">📖 Romaji</button>
            <select id="selectDokkaiRate" class="search-input" style="flex:0 0 auto;min-width:78px;" aria-label="Kecepatan baca Dokkai">
              ${[0.85, 1.0, 1.15].map((r) => `<option value="${r}" ${Number(state.kaiwaRate) === r ? "selected" : ""}>${r}×</option>`).join("")}
            </select>
            ${state.speakingId === "dokkai-all"
              ? `<button type="button" class="pill-btn pill-btn-warn" id="btnStopAudio">⏹ Hentikan Audio</button>`
              : `<button type="button" class="pill-btn" id="btnDokkaiPlayAll" ${!audioSupport.canPlay ? "disabled title='Audio TTS tidak tersedia'" : ""}>🔊 Putar Semua</button>`}
          </div>
        </div>
        ${!audioSupport.canPlay ? renderAudioSupportBannerHtml(audioSupport) : ""}
        <div style="display:flex;flex-direction:column;gap:8px;">${passageHtml}</div>
        <div>
          <strong>Soal Pemahaman Bacaan (${questions.length} Soal)</strong>
          ${questionsHtml}
        </div>
        <div class="toolbar-row">
          <span class="stat-lbl">${ses.checked ? `Hasil Sesi ${activeSes.session}: ${correctCount} / ${questions.length} benar (${questions.length ? Math.round((correctCount / questions.length) * 100) : 0}%)` : `Terjawab ${answeredCount} / ${questions.length}`}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${ses.checked && nextSes ? `<button type="button" class="pill-btn pill-btn-accent" id="btnDokkaiNextSes">Lanjut ke Sesi ${nextSes.session} →</button>` : ses.checked && !nextSes && bab < BAB_RANGE.MAX ? `<button type="button" class="pill-btn pill-btn-accent" data-open-bab="${bab + 1}">Lanjut Dokkai Bab ${bab + 1} →</button>` : ""}
            ${ses.checked
              ? `<button type="button" class="pill-btn ${nextSes || bab < BAB_RANGE.MAX ? "" : "pill-btn-accent"}" id="btnDokkaiReset">🔁 Ulangi Sesi ${activeSes.session}</button>`
              : `<button type="button" class="pill-btn pill-btn-accent" id="btnDokkaiCheck" ${answeredCount < questions.length ? "disabled" : ""}>✓ Periksa Jawaban</button>`}
          </div>
        </div>
      </section>
    `;
  }

  function renderChapterView() {
    const bab = state.activeBab;
    const mod = getAllModulesMap().get(bab);
    const lab = getLabByBab(bab);
    const dokkai = getDokkai(bab);
    const choukai = window.MNN_N4_CHOUKAI?.[String(bab)];
    if (state.chapterTab === "lab" && !lab) state.chapterTab = "materi";
    if (state.chapterTab === "dokkai" && !dokkai) state.chapterTab = "materi";
    if (state.chapterTab === "choukai" && !choukai) state.chapterTab = "materi";

    const kotobaCount = getKotobaByBab(bab).length;
    const bankCount = getBankByBab(bab).length;
    const chTotalQ = choukai ? getSkillSessions(choukai).reduce((acc, s) => acc + (s.questions || []).length, 0) : 0;
    const dkTotalQ = dokkai ? getSkillSessions(dokkai).reduce((acc, s) => acc + (s.questions || []).length, 0) : 0;
    const prevDis = bab <= BAB_RANGE.MIN ? "disabled" : "";
    const nextDis = bab >= BAB_RANGE.MAX ? "disabled" : "";

    let tabBody = "";
    if (state.chapterTab === "materi") tabBody = renderMateriTab(mod);
    else if (state.chapterTab === "kotoba") tabBody = renderKotobaTab(bab);
    else if (state.chapterTab === "kaiwa") tabBody = renderKaiwaTab(bab);
    else if (state.chapterTab === "choukai" && choukai) tabBody = renderChoukaiTab(bab);
    else if (state.chapterTab === "dokkai" && dokkai) tabBody = renderDokkaiTab(bab);
    else if (state.chapterTab === "lab" && lab) tabBody = renderLabStageHtml(lab);
    else tabBody = renderQuizTab(bab);

    return `
      <section class="hero-card">
        <div class="toolbar-row">
          <div>
            <div class="pill-row">
              <span class="edition-pill">Bab ${bab} · Edisi 2 (第2版)</span>
              <span class="edition-pill">${kotobaCount} Kotoba · ${bankCount} Soal</span>
            </div>
            <h1 class="page-title">${renderFuriganaHtml(mod?.title || `Bab ${bab}`)}</h1>
            <p class="page-lead">${renderFuriganaHtml(mod?.shortSummary || "")}</p>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="pill-btn" data-open-bab="${bab - 1}" ${prevDis}>← Bab ${bab - 1}</button>
            <button type="button" class="pill-btn" data-open-bab="${bab + 1}" ${nextDis}>Bab ${bab + 1} →</button>
          </div>
        </div>
        <div class="tab-strip" style="margin-top:14px;">
          <button type="button" class="tab-btn ${state.chapterTab === "materi" ? "is-active" : ""}" data-ctab="materi">📖 Materi &amp; Bunpou</button>
          <button type="button" class="tab-btn ${state.chapterTab === "kotoba" ? "is-active" : ""}" data-ctab="kotoba">🗂 Kotoba (${kotobaCount})</button>
          <button type="button" class="tab-btn ${state.chapterTab === "kaiwa" ? "is-active" : ""}" data-ctab="kaiwa">💬 Kaiwa</button>
          ${choukai ? `<button type="button" class="tab-btn ${state.chapterTab === "choukai" ? "is-active" : ""}" data-ctab="choukai">🎧 Choukai (${chTotalQ})</button>` : ""}
          ${dokkai ? `<button type="button" class="tab-btn ${state.chapterTab === "dokkai" ? "is-active" : ""}" data-ctab="dokkai">📖 Dokkai (${dkTotalQ})</button>` : ""}
          ${lab ? `<button type="button" class="tab-btn ${state.chapterTab === "lab" ? "is-active" : ""}" data-ctab="lab">🧪 Lab Konjugasi</button>` : ""}
          <button type="button" class="tab-btn ${state.chapterTab === "quiz" ? "is-active" : ""}" data-ctab="quiz">📝 Kuis (${bankCount} Soal)</button>
        </div>
      </section>
      ${tabBody}
    `;
  }

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $("workspace")?.addEventListener("click", (e) => {
      const kmuteBtn = e.target.closest("[data-kmute]");
      if (kmuteBtn) {
        state.kaiwaMuteGender = kmuteBtn.getAttribute("data-kmute") || "off";
        renderWorkspace();
        return;
      }
      const kstyleBtn = e.target.closest("[data-kstyle]");
      if (kstyleBtn) {
        stopSpeech();
        const val = kstyleBtn.getAttribute("data-kstyle");
        state.kaiwaStyle = val === "casual" || val === "situasi" ? val : "formal";
        state.kaiwaQuizSession = null;
        renderWorkspace();
        return;
      }
      const chSpeakLine = e.target.closest("[data-choukai-speak-line]");
      if (chSpeakLine && state.choukaiSession) {
        const li = Number(chSpeakLine.getAttribute("data-choukai-speak-line"));
        const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
        const line = q?.audioLines?.[li];
        if (line) speakJapanese(line, { gender: line.gender || "neutral", slot: Number(line.slot) || 0 });
        return;
      }
      const chReplayBtn = e.target.closest("[data-choukai-replay-q]");
      if (chReplayBtn && state.choukaiSession) {
        const qi = Number(chReplayBtn.getAttribute("data-choukai-replay-q"));
        const rq = state.choukaiSession.questions?.[qi];
        if (rq) playChoukaiQuestion(rq);
        return;
      }
      const chOptBtn = e.target.closest("[data-ch-opt]");
      if (chOptBtn && state.choukaiSession && !state.choukaiSession.finished) {
        const ses = state.choukaiSession;
        if (ses.answers[ses.idx] === undefined) {
          ses.answers[ses.idx] = Number(chOptBtn.getAttribute("data-ch-opt"));
          stopSpeech();
          renderWorkspace();
        }
        return;
      }
      const ksitFilterBtn = e.target.closest("[data-ksit-filter]");
      if (ksitFilterBtn) {
        stopSpeech();
        const flt = ksitFilterBtn.getAttribute("data-ksit-filter");
        state.kaiwaSituasiFilter = flt === "formal" || flt === "casual" ? flt : "all";
        const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
        const curItem = list[state.kaiwaSituasiIdx || 0];
        if (state.kaiwaSituasiFilter !== "all" && curItem && (curItem.register || "formal") !== state.kaiwaSituasiFilter) {
          const firstIdx = list.findIndex((s) => (s.register || "formal") === state.kaiwaSituasiFilter);
          if (firstIdx >= 0) state.kaiwaSituasiIdx = firstIdx;
        }
        state.kaiwaQuizSession = null;
        renderWorkspace();
        return;
      }
      const ksitBtn = e.target.closest("[data-ksituasi]");
      if (ksitBtn) {
        stopSpeech();
        state.kaiwaSituasiIdx = Math.max(0, Number(ksitBtn.getAttribute("data-ksituasi")) || 0);
        state.kaiwaQuizSession = null;
        renderWorkspace();
        return;
      }
      const kcasExBtn = e.target.closest("[data-kcasual-extra]");
      if (kcasExBtn) {
        stopSpeech();
        const raw = kcasExBtn.getAttribute("data-kcasual-extra");
        state.kaiwaCasualExtraIdx = raw === "" ? null : Math.max(0, Number(raw) || 0);
        state.kaiwaQuizSession = null;
        renderWorkspace();
        return;
      }
      const ckSesBtn = e.target.closest("[data-ckses]");
      if (ckSesBtn) {
        stopSpeech();
        state.choukaiSessionNo = Number(ckSesBtn.getAttribute("data-ckses")) || 1;
        state.choukaiSession = null;
        renderWorkspace();
        return;
      }
      const dkSesBtn = e.target.closest("[data-dkses]");
      if (dkSesBtn) {
        stopSpeech();
        state.dokkaiSessionNo = Number(dkSesBtn.getAttribute("data-dkses")) || 1;
        state.dokkaiSession = null;
        renderWorkspace();
        return;
      }
      const kqOptBtn = e.target.closest("[data-kaiwa-quiz-opt]");
      if (kqOptBtn && state.kaiwaQuizSession && !state.kaiwaQuizSession.finished) {
        const kqs = state.kaiwaQuizSession;
        if (kqs.answers[kqs.idx] === undefined) {
          kqs.answers[kqs.idx] = Number(kqOptBtn.getAttribute("data-kaiwa-quiz-opt"));
          renderWorkspace();
        }
        return;
      }
      const ctabBtn = e.target.closest("[data-ctab]");
      if (ctabBtn) {
        stopSpeech();
        state.chapterTab = ctabBtn.getAttribute("data-ctab");
        renderWorkspace();
        return;
      }
      const optBtn = e.target.closest("[data-pick-opt]");
      if (optBtn && state.quiz && !state.quiz.finished) {
        const idx = Number(optBtn.getAttribute("data-pick-opt"));
        state.quiz.answers[state.quiz.idx] = idx;
        renderWorkspace();
        return;
      }
      const dkModeBtn = e.target.closest("[data-dk-mode]");
      if (dkModeBtn) {
        state.dokkaiShowId = dkModeBtn.getAttribute("data-dk-mode") === "belajar";
        renderWorkspace();
        return;
      }
      const dkPeekBtn = e.target.closest("[data-dk-peek-line]");
      if (dkPeekBtn) {
        const ses = getDokkaiSession(state.activeBab, state.dokkaiSessionNo || 1);
        const li = Number(dkPeekBtn.getAttribute("data-dk-peek-line"));
        ses.peekedLines[li] = !ses.peekedLines[li];
        renderWorkspace();
        return;
      }
      const dkPeekQBtn = e.target.closest("[data-dk-peek-q]");
      if (dkPeekQBtn) {
        const ses = getDokkaiSession(state.activeBab, state.dokkaiSessionNo || 1);
        const qi = Number(dkPeekQBtn.getAttribute("data-dk-peek-q"));
        ses.peekedPrompts[qi] = !ses.peekedPrompts[qi];
        renderWorkspace();
        return;
      }
      const dkOpt = e.target.closest("[data-dk-opt]");
      if (dkOpt) {
        const ses = getDokkaiSession(state.activeBab, state.dokkaiSessionNo || 1);
        if (!ses.checked) {
          ses.picked[Number(dkOpt.getAttribute("data-dk-q"))] = Number(dkOpt.getAttribute("data-dk-opt"));
          renderWorkspace();
        }
        return;
      }
      const dkCtl = e.target.closest("#btnDokkaiCheck, #btnDokkaiReset, #btnDokkaiToggleId, #btnDokkaiToggleRomaji, #btnDokkaiPlayAll, #btnDokkaiNextSes");
      if (dkCtl) {
        const dk = getDokkai(state.activeBab);
        const sessions = dk ? getSkillSessions(dk) : [];
        const activeSes = sessions.find((s) => s.session === (state.dokkaiSessionNo || 1)) || sessions[0];
        const ses = getDokkaiSession(state.activeBab, activeSes?.session || 1);
        const qs = activeSes?.questions || [];
        if (dkCtl.id === "btnDokkaiToggleId") {
          state.dokkaiShowId = !state.dokkaiShowId;
        } else if (dkCtl.id === "btnDokkaiToggleRomaji") {
          state.dokkaiShowRomaji = !state.dokkaiShowRomaji;
        } else if (dkCtl.id === "btnDokkaiPlayAll") {
          const passageTxt = (activeSes?.passage || []).map((p) => stripFuriganaForTts(p.jp || "")).join(" ");
          if (passageTxt) {
            stopSpeech();
            state.speakingId = "dokkai-all";
            renderWorkspace();
            speakJapanese(passageTxt, {
              gender: "neutral",
              onEnd: () => { if (state.speakingId === "dokkai-all") { state.speakingId = null; renderWorkspace(); } },
              onError: () => { if (state.speakingId === "dokkai-all") { state.speakingId = null; renderWorkspace(); } }
            });
          }
          return;
        } else if (dkCtl.id === "btnDokkaiNextSes") {
          const nextSes = sessions.find((s) => s.session > (activeSes?.session || 1));
          if (nextSes) {
            state.dokkaiSessionNo = nextSes.session;
            state.dokkaiSession = null;
          }
        } else if (dkCtl.id === "btnDokkaiReset") {
          state.dokkaiSession = { bab: state.activeBab, sessionNo: activeSes?.session || 1, picked: {}, checked: false, peekedLines: {}, peekedPrompts: {} };
        } else if (activeSes && !ses.checked && Object.keys(ses.picked).length >= qs.length) {
          ses.checked = true;
          const ok = qs.filter((q, i) => ses.picked[i] === q.answer).length;
          const prof = getActiveProfile();
          prof.dokkai = prof.dokkai || {};
          prof.dokkai[String(state.activeBab)] = recordSkillSessionScore(
            prof.dokkai[String(state.activeBab)],
            activeSes.session,
            ok,
            qs.length,
            sessions
          );
          recordProfileHistory(prof, {
            kind: "dokkai",
            scope: `${state.activeBab}_s${activeSes.session}`,
            label: `Dokkai Bab ${state.activeBab} Sesi ${activeSes.session}`,
            correct: ok,
            total: qs.length
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
        return;
      }

      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "btnStartKaiwaQuiz") {
        const isSituasi = state.kaiwaStyle === "situasi";
        const isCasual = state.kaiwaStyle === "casual";
        const situasiList = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
        const casualExtraList = Array.isArray(window.MNN_N4_KAIWA_CASUAL_EXTRA) ? window.MNN_N4_KAIWA_CASUAL_EXTRA : [];
        const casualExtraObj = isCasual && Number.isInteger(state.kaiwaCasualExtraIdx)
          ? casualExtraList[state.kaiwaCasualExtraIdx] || null
          : null;
        const sit = situasiList[state.kaiwaSituasiIdx || 0];
        const pool = isSituasi
          ? (sit?.quiz || [])
          : isCasual
          ? (casualExtraObj ? (casualExtraObj.quiz || []) : (window.MNN_N4_KAIWA_QUIZ?.casual?.[String(state.activeBab)] || []))
          : (window.MNN_N4_KAIWA_QUIZ?.formal?.[String(state.activeBab)] || []);
        if (pool.length > 0) {
          state.kaiwaQuizSession = {
            style: state.kaiwaStyle,
            bab: state.activeBab,
            situasiIdx: state.kaiwaSituasiIdx || 0,
            situasiId: sit?.id || "",
            casualExtraId: casualExtraObj?.id || "",
            casualExtraNo: casualExtraObj?.no || 0,
            questions: pool,
            idx: 0,
            answers: {},
            finished: false
          };
          renderWorkspace();
        }
      } else if (tId === "btnNextKaiwaQuiz" && state.kaiwaQuizSession) {
        const kqs = state.kaiwaQuizSession;
        if (kqs.idx + 1 < kqs.questions.length) {
          kqs.idx += 1;
        } else {
          kqs.finished = true;
          const ok = kqs.questions.filter((q, i) => kqs.answers[i] === q.answer).length;
          const isSituasi = kqs.style === "situasi";
          const isCasual = kqs.style === "casual";
          const scope = isSituasi
            ? `situasi_${kqs.situasiId || kqs.situasiIdx}`
            : isCasual
            ? kqs.casualExtraId
              ? `casual_extra_${kqs.casualExtraId}`
              : `bab_${kqs.bab}_casual`
            : String(kqs.bab);
          const prof = getActiveProfile();
          prof.kaiwaQuiz = prof.kaiwaQuiz || {};
          prof.kaiwaQuiz[scope] = upsertBestScore(prof.kaiwaQuiz[scope], ok, kqs.questions.length);
          recordProfileHistory(prof, {
            kind: "kaiwa",
            scope,
            label: isSituasi
              ? `Kuis Kaiwa Situasi #${(kqs.situasiIdx || 0) + 1}`
              : kqs.casualExtraId
              ? `Kuis Kaiwa Kasual Ekstra #${kqs.casualExtraNo || 1}`
              : `Kuis Kaiwa Bab ${kqs.bab} (${kqs.style})`,
            correct: ok,
            total: kqs.questions.length
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
      } else if (tId === "btnCloseKaiwaQuiz") {
        state.kaiwaQuizSession = null;
        renderWorkspace();
      } else if (tId === "btnNextKaiwaSituasi") {
        const list = Array.isArray(window.MNN_N4_KAIWA_SITUASI) ? window.MNN_N4_KAIWA_SITUASI : [];
        if ((state.kaiwaSituasiIdx || 0) + 1 < list.length) {
          stopSpeech();
          state.kaiwaSituasiIdx = (state.kaiwaSituasiIdx || 0) + 1;
          state.kaiwaQuizSession = null;
          renderWorkspace();
        }
      } else if (tId === "btnToggleSwapVoice") {
        state.kaiwaSwapGender = !state.kaiwaSwapGender;
        state.prefs.voiceSwapGender = state.kaiwaSwapGender;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderWorkspace();
      } else if (tId === "btnKaiwaToggleIntro") {
        state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderWorkspace();
      } else if (tId === "btnToggleKaiwaLR") {
        state.kaiwaListenRepeat = !state.kaiwaListenRepeat;
        renderWorkspace();
      } else if (tId === "btnToggleKaiwaHideId") {
        state.kaiwaHideId = !state.kaiwaHideId;
        renderWorkspace();
      } else if (e.target.closest("[data-kspeak-idx]")) {
        const idx = Number(e.target.closest("[data-kspeak-idx]").getAttribute("data-kspeak-idx"));
        const kaiwa = getKaiwaByBab(state.activeBab);
        const line = kaiwa?.lines?.[idx];
        if (line) speakJapanese(line, { gender: line.gender || "neutral", slot: 0 });
      } else if (tId === "btnPlayAllKaiwa") playFullKaiwa(getKaiwaByBab(state.activeBab));
      else if (tId === "btnChoukaiTestAudio") {
        const support = assessAudioSupport(window);
        if (!support.canPlay) {
          state.choukaiAudioWarned = true;
          state.choukaiTestStatusText = `${support.title} — ${support.message}`;
          renderWorkspace();
          return;
        }
        state.choukaiAudioTested = true;
        state.choukaiTestStatusText = "Memutar contoh audio…";
        renderWorkspace();
        speakJapanese("こんにちは。テストです。", {
          gender: "female",
          slot: 0,
          tempo: "normal",
          onStart: () => {
            state.choukaiTestStatusText = "🔊 Sedang memutar suara Jepang…";
            const el = $("choukaiTestStatus");
            if (el) el.textContent = state.choukaiTestStatusText;
          },
          onEnd: () => {
            state.choukaiTestStatusText = "Selesai. Apakah kamu mendengar suara Jepang dengan jelas?";
            const el = $("choukaiTestStatus");
            if (el) el.textContent = state.choukaiTestStatusText;
          },
          onError: () => {
            state.choukaiAudioWarned = true;
            state.choukaiTestStatusText = "⚠️ Audio tidak berbunyi atau gagal diputar.";
            renderWorkspace();
          }
        });
      } else if (tId === "btnChoukaiAudioOk") {
        stopSpeech();
        state.choukaiAudioVerified = true;
        state.choukaiAudioWarned = false;
        state.choukaiForceTranscript = false;
        if (state.choukaiSession) state.choukaiSession.peekTranscript = false;
        renderWorkspace();
      } else if (tId === "btnChoukaiAudioFail") {
        stopSpeech();
        state.choukaiAudioWarned = true;
        renderWorkspace();
      } else if (tId === "btnChoukaiGoDokkai") {
        stopSpeech();
        state.chapterTab = getDokkai(state.activeBab) ? "dokkai" : "materi";
        renderWorkspace();
      } else if (tId === "btnChoukaiGoKaiwa") {
        stopSpeech();
        state.chapterTab = "kaiwa";
        renderWorkspace();
      } else if (tId === "btnChoukaiForceTranscript") {
        stopSpeech();
        state.choukaiAudioVerified = true;
        state.choukaiForceTranscript = true;
        if (state.choukaiSession) state.choukaiSession.peekTranscript = true;
        renderWorkspace();
      } else if (tId === "btnChoukaiRetryAudio") {
        stopSpeech();
        state.choukaiAudioWarned = false;
        state.choukaiAudioTested = false;
        state.choukaiTestStatusText = "";
        renderWorkspace();
      } else if (tId === "btnChoukaiOpenGate") {
        stopSpeech();
        state.choukaiAudioVerified = false;
        state.choukaiAudioTested = false;
        state.choukaiAudioWarned = false;
        state.choukaiForceTranscript = false;
        state.choukaiTestStatusText = "";
        if (state.choukaiSession) state.choukaiSession.peekTranscript = false;
        renderWorkspace();
      } else if (tId === "btnPlayChoukaiPrompt" && state.choukaiSession && !state.choukaiSession.finished) {
        const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
        if (q?.prompt) speakJapanese(q.prompt, { gender: "female", slot: 0, tempo: "normal" });
      } else if (tId === "btnPlayChoukaiQ" && state.choukaiSession && !state.choukaiSession.finished) {
        const q = state.choukaiSession.questions?.[state.choukaiSession.idx];
        if (q) playChoukaiQuestion(q);
      } else if (tId === "btnToggleChoukaiTranscript" && state.choukaiSession) {
        state.choukaiSession.peekTranscript = !state.choukaiSession.peekTranscript;
        renderWorkspace();
      } else if (tId === "btnNextChoukai" && state.choukaiSession) {
        stopSpeech();
        const ses = state.choukaiSession;
        if (ses.idx + 1 < ses.questions.length) {
          ses.idx += 1;
          ses.peekTranscript = Boolean(state.choukaiForceTranscript);
        } else {
          ses.finished = true;
          const ok = ses.questions.filter((q, i) => ses.answers[i] === q.answer).length;
          const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(ses.bab)];
          const sessions = chData ? getSkillSessions(chData) : [];
          const sesNo = Number(ses.sessionNo) || 1;
          const prof = getActiveProfile();
          prof.choukai = prof.choukai || {};
          prof.choukai[String(ses.bab)] = recordSkillSessionScore(
            prof.choukai[String(ses.bab)],
            sesNo,
            ok,
            ses.questions.length,
            sessions
          );
          recordProfileHistory(prof, {
            kind: "choukai",
            scope: `${ses.bab}_s${sesNo}`,
            label: `Choukai Bab ${ses.bab} Sesi ${sesNo}`,
            correct: ok,
            total: ses.questions.length
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
      } else if (tId === "btnChoukaiNextSes") {
        stopSpeech();
        const chData = window.MNN_N4_CHOUKAI && window.MNN_N4_CHOUKAI[String(state.activeBab)];
        const sessions = chData ? getSkillSessions(chData) : [];
        const curNo = state.choukaiSession?.sessionNo || state.choukaiSessionNo || 1;
        const nextSes = sessions.find((s) => s.session > curNo);
        if (nextSes) {
          state.choukaiSessionNo = nextSes.session;
          state.choukaiSession = null;
          renderWorkspace();
        }
      } else if (tId === "btnRestartChoukai") {
        stopSpeech();
        state.choukaiSession = null;
        renderWorkspace();
      } else if (tId === "btnStartQuizFull") startQuiz(state.activeBab, "full");
      else if (tId === "btnDrillUnseen") startQuiz(state.activeBab, "unseen");
      else if (tId === "btnStartQuizWrong") startQuiz(state.activeBab, "wrong");
      else if (tId === "btnResetSeenBank") {
        const prof = getActiveProfile();
        const babKey = String(state.activeBab);
        if (prof.seenBankIds) delete prof.seenBankIds[babKey];
        if (prof.seenBankCounts) delete prof.seenBankCounts[babKey];
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderWorkspace();
      } else if (tId === "btnResetQuiz") {
        state.quiz = null;
        renderWorkspace();
      } else if (tId === "btnQuizPrev" && state.quiz && state.quiz.idx > 0) {
        state.quiz.idx -= 1;
        renderWorkspace();
      } else if (tId === "btnQuizNext" && state.quiz && state.quiz.idx + 1 < state.quiz.questions.length) {
        state.quiz.idx += 1;
        renderWorkspace();
      } else if (tId === "btnQuizFinish") finishQuizAndSave();
    });

    $("workspace")?.addEventListener("change", (e) => {
      if (e.target.id === "selectQuizLimit") state.quizSetupLimit = clampChapterQuizCount(e.target.value);
      else if (e.target.id === "chkQuizShuffle") state.quizShuffle = Boolean(e.target.checked);
      else if (e.target.id === "selectKaiwaRate" || e.target.id === "selectDokkaiRate") {
        state.kaiwaRate = Number(e.target.value) || 1.0;
        state.prefs.speechRate = state.kaiwaRate;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      } else if (e.target.id === "selectKaiwaMaleVoice") {
        state.kaiwaMaleURI = e.target.value;
        state.prefs.voiceMaleURI = e.target.value;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      } else if (e.target.id === "selectKaiwaFemaleVoice") {
        state.kaiwaFemaleURI = e.target.value;
        state.prefs.voiceFemaleURI = e.target.value;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
      }
    });
  }

  return {
    getDokkai,
    getDokkaiSession,
    renderChapterView,
    bindEvents
  };
}
