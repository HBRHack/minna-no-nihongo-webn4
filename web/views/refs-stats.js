/* View Modul Lab Konjugasi, Fondasi, Statistik & Referensi 33 Topik (Desktop N4).
 * Zero-Build Native ES Module. Diekstrak dari web/app.js (Issue 05 modularisasi-app-js).
 * 0 circular import & 0 cross-view import.
 */
import { BAB_RANGE, N5_PREREQ_URL } from "../core/config.js";
import { escapeHtml, renderFuriganaHtml, stripFuriganaForTts } from "../core/furigana.js";
import { N4_CONJUGATION_LABS, getLabById } from "../core/navigation-lab.js";
import { persistProfileStore, recordProfileHistory, upsertBestScore } from "../core/store.js";
import {
  buildConjugationDrillPool,
  buildConjugationDrillQuestion,
  buildLoopedDeck,
  queueRequeueItem,
  sanitizeLoopTarget
} from "../core/drill-engine.js";
import { buildN4RefQuizDeck, summarizeKotobaRecallAchievements } from "../core/study-engines.js";
import {
  computeN4SkillPillars,
  computeN4Trend,
  detectN4Weaknesses,
  evaluateN4Achievements
} from "../core/analytics-engine.js";

export function createRefsStatsView(ctx) {
  const { state, data, storage, nav, ui } = ctx;
  const { getAllModules, getAllKotobaRaw, getKotobaByBab, getAllKotobaByBabMap } = data;
  const { getActiveProfile, ensureKotobaProfile } = storage;
  const { openView } = nav;
  const {
    $,
    renderMultilineEscHtml,
    showQuotaBanner,
    renderQuestionExplainBox,
    renderFormulaBoxHtml,
    renderNonExamplesHtml,
    renderMiniCheckHtml,
    renderWorkspace
  } = ui;

  function renderLabStageHtml(lab) {
    if (!lab || !(lab.items || []).length) {
      return `<section class="block-card"><p>Lab konjugasi tidak ditemukan.</p></section>`;
    }
    const idx = Math.max(0, Math.min(Number(state.labItemIdx[lab.id] || 0), lab.items.length - 1));
    const cur = lab.items[idx];

    const chipsHtml = lab.items
      .map(
        (item, i) => `
        <button type="button" class="lab-chip ${i === idx ? "is-active" : ""}" data-lab-pick="${lab.id}" data-lab-idx="${i}">
          <span style="font-family:var(--font-jp);font-size:15px;">${renderFuriganaHtml(item.masu)}</span>
          <span class="stat-lbl">${escapeHtml(item.arti)}</span>
        </button>
      `
      )
      .join("");

    const derivedHtml = (cur.derived || [])
      .map(
        (ex) => `
        <div class="derived-box">
          <div class="toolbar-row">
            <span class="stat-lbl"><strong>${escapeHtml(ex.label || "")}</strong></span>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(ex.jp)}">🔊</button>
          </div>
          <div class="jp-main" style="font-size:16.5px;">${renderFuriganaHtml(ex.jp)}</div>
          <div class="romaji">${escapeHtml(ex.romaji || "")}</div>
          <div class="stat-lbl">${escapeHtml(ex.id || "")}</div>
        </div>
      `
      )
      .join("");

    const formulaTableHtml = Array.isArray(lab.formulaTable) && lab.formulaTable.length
      ? `
        <div class="lab-formula-box">
          <div class="toolbar-row">
            <strong style="font-size:13.5px;">📐 Ringkasan Rumus Tertata</strong>
            <span class="stat-lbl">${lab.formulaTable.length} pola utama</span>
          </div>
          <div class="lab-formula-scroll">
            <table class="lab-formula-table">
              <thead>
                <tr>
                  <th>Golongan</th>
                  <th>Rumus Perubahan</th>
                  <th>Contoh Cepat</th>
                  <th>Catatan / Jebakan</th>
                </tr>
              </thead>
              <tbody>
                ${lab.formulaTable.map((row) => `
                  <tr>
                    <td><strong>${renderFuriganaHtml(row.group || "")}</strong></td>
                    <td>${renderFuriganaHtml(row.rule || "")}</td>
                    <td class="lab-formula-jp">${renderFuriganaHtml(row.example || "")}</td>
                    <td>${renderFuriganaHtml(row.trap || "")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `
      : "";

    const ruleBodyHtml = lab.id === "keigo"
      ? `
        <div class="pipe-keigo-split">
          <div>👑 ${renderFuriganaHtml(cur.changeRule.from || "")}</div>
          <div>🙇 ${renderFuriganaHtml(cur.changeRule.to || "")}</div>
        </div>
      `
      : `<strong>${renderFuriganaHtml(cur.changeRule.from)} → ${renderFuriganaHtml(cur.changeRule.to)}</strong>`;

    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <div>
            <span class="edition-pill">${renderFuriganaHtml(lab.badge)}</span>
            <h2 style="margin-top:6px;">${renderFuriganaHtml(lab.title)}</h2>
            <p class="stat-lbl">${renderFuriganaHtml(lab.summary)}</p>
          </div>
        </div>
        ${formulaTableHtml}
        <div class="lab-chips">${chipsHtml}</div>
        <div class="lab-stage">
          <div class="toolbar-row">
            <div>
              <span class="edition-pill">${escapeHtml(cur.group)}</span>
              <h3 style="margin-top:6px;font-size:18px;">
                <span style="font-family:var(--font-jp);">${renderFuriganaHtml(cur.masu)}</span>
                <span class="romaji" style="display:inline;">(${escapeHtml(cur.masuRomaji)})</span> — ${escapeHtml(cur.arti)}
              </h3>
            </div>
            <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.masu)}">🔊 Kata Dasar</button>
          </div>
          <div class="lab-pipeline">
            <div class="pipe-step">
              <span class="stat-lbl">1. Bentuk Dasar / ます</span>
              <div class="toolbar-row">
                <strong class="jp-main" style="font-size:17px;">${renderFuriganaHtml(cur.masu)}</strong>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.masu)}">🔊</button>
              </div>
              <span class="romaji">${escapeHtml(cur.masuRomaji)}</span>
            </div>
            <span class="pipe-arrow" aria-hidden="true">→</span>
            <div class="pipe-step pipe-step-accent">
              <span class="stat-lbl">2. Rumus Perubahan</span>
              ${cur.changeRule?.step ? `<div class="pipe-rule-step">${renderFuriganaHtml(cur.changeRule.step)}</div>` : ""}
              ${ruleBodyHtml}
            </div>
            <span class="pipe-arrow" aria-hidden="true">→</span>
            <div class="pipe-step pipe-step-result">
              <span class="stat-lbl">3. Hasil Bentuk N4</span>
              <div class="toolbar-row">
                <strong class="jp-main" style="font-size:17px;">${renderFuriganaHtml(cur.targetForm)}</strong>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.targetForm)}">🔊</button>
              </div>
              <span class="romaji">${escapeHtml(cur.targetRomaji)}</span>
            </div>
          </div>
          <div class="trap-box"><strong>Aturan Kritis:</strong> ${renderFuriganaHtml(cur.ruleNote || "")}</div>
          <div class="stat-lbl" style="font-weight:700;">Contoh Kalimat Pakai (${(cur.derived || []).length} Variasi)</div>
          <div class="lab-derived-grid">${derivedHtml}</div>
        </div>
      </section>
    `;
  }

  function renderLabDrillHtml() {
    const pool = buildConjugationDrillPool(state.labDrillLabs);
    const ses = state.labDrillSession;

    const pickerHtml = `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <div>
            <span class="edition-pill">Drill Konjugasi N4 (Multi-Pilih + Custom Loop)</span>
            <h2 style="margin-top:6px;">Pilih Pola Konjugasi, Jumlah Loop, &amp; Mode</h2>
          </div>
          <div class="filter-chips">
            <button type="button" class="filter-chip" id="btnLabDrillAll">Pilih Semua (${N4_CONJUGATION_LABS.length})</button>
            <button type="button" class="filter-chip" id="btnLabDrillClear">Kosongkan</button>
          </div>
        </div>
        <div class="filter-chips">
          ${N4_CONJUGATION_LABS.map((lab) => {
            const on = state.labDrillLabs.includes(lab.id);
            return `<button type="button" class="filter-chip ${on ? "is-active" : ""}" data-lab-drill-toggle="${escapeHtml(lab.id)}">${on ? "✓ " : ""}${renderFuriganaHtml(lab.badge)}</button>`;
          }).join("")}
        </div>
        <div class="toolbar-row">
          <div class="filter-chips" style="align-items:center;">
            <span class="stat-lbl">🔁 Loop:</span>
            ${[1, 2, 3, 5, 0].map((v) => `<button type="button" class="filter-chip ${Number(state.labDrillLoop) === v ? "is-active" : ""}" data-lab-drill-loop="${v}">${v === 0 ? "♾️ Infinite" : `${v}×`}</button>`).join("")}
            <input type="number" id="inputLabCustomLoop" class="search-input" min="1" max="20" value="${state.labDrillCustomLoop}" style="width:70px;min-width:70px;" title="Custom N× (1-20)">
            <button type="button" class="filter-chip" id="btnApplyLabCustomLoop">Set ${state.labDrillCustomLoop}×</button>
          </div>
          <div class="filter-chips" style="align-items:center;">
            <button type="button" class="filter-chip ${!state.labDrillHideClue ? "is-active" : ""}" data-lab-drill-clue="0">📖 Hafalan (Tampil Klu)</button>
            <button type="button" class="filter-chip ${state.labDrillHideClue ? "is-active" : ""}" data-lab-drill-clue="1">🎯 Testing (Tanpa Klu)</button>
          </div>
        </div>
        <div class="toolbar-row">
          <span class="stat-lbl">Total kartu tersedia dari lab terpilih: <strong>${pool.length}</strong> kata kerja (${sanitizeLoopTarget(state.labDrillLoop) === 0 ? "Loop ♾️ Infinite" : `${pool.length * sanitizeLoopTarget(state.labDrillLoop)} soal`}).</span>
          <button type="button" class="pill-btn pill-btn-accent" id="btnStartLabDrill" ${pool.length === 0 ? "disabled" : ""}>⚡ Mulai Drill Konjugasi</button>
        </div>
      </section>
    `;

    if (!ses) return pickerHtml;

    if (ses.finished) {
      const pct = ses.deck.length ? Math.round(((ses.correctCount || 0) / ses.deck.length) * 100) : 0;
      return `
        <section class="hero-card">
          <div class="pill-row"><span class="edition-pill">Drill Konjugasi N4 Selesai</span></div>
          <h1 class="page-title">Skor Drill: ${pct}% (${ses.correctCount || 0} / ${ses.deck.length})</h1>
          <p class="page-lead">Hasil sesi tersimpan ke Riwayat Belajar profil aktif.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="pill-btn pill-btn-accent" id="btnStartLabDrill">Ulangi Drill</button>
            <button type="button" class="pill-btn" id="btnResetLabDrill">Ubah Pengaturan</button>
          </div>
        </section>
      `;
    }

    const q = ses.currentQ;
    const picked = ses.picked;
    const done = picked !== undefined;
    return `
      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <div class="toolbar-row">
          <div class="pill-row" style="margin:0;">
            <span class="edition-pill">Kartu ${ses.idx + 1} / ${sanitizeLoopTarget(ses.loopTarget) === 0 ? `♾️ (Putaran #${ses.round || 1})` : ses.deck.length}</span>
            <span class="edition-pill">${escapeHtml(q.entry.labTitle || `Bab ${q.entry.bab}`)}</span>
            ${ses.hideClue ? `<span class="edition-pill">🎯 Mode Testing</span>` : `<span class="edition-pill">📖 Mode Hafalan</span>`}
          </div>
          <button type="button" class="pill-btn" id="btnResetLabDrill">Keluar Drill</button>
        </div>
        <div class="jp-main" style="font-size:21px;">${renderFuriganaHtml(q.prompt || "")}</div>
        ${q.sub ? `<div class="trap-box" style="margin:0;">${renderFuriganaHtml(q.sub)}</div>` : ""}
        <div class="quiz-opt-list">
          ${(q.options || []).map((opt, idx) => {
            let cls = "quiz-opt-btn";
            if (done) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            }
            return `
              <button type="button" class="${cls}" data-lab-drill-opt="${idx}" ${done ? "disabled" : ""}>
                <div>
                  <div style="font-family:var(--font-jp);font-size:17px;font-weight:600;">${String.fromCharCode(65 + idx)}. ${renderFuriganaHtml(opt.jp)}</div>
                  ${opt.romaji ? `<div class="romaji">${escapeHtml(opt.romaji)}</div>` : ""}
                </div>
                ${done && idx === q.answer ? "<span>✅</span>" : done && idx === picked ? "<span>❌</span>" : ""}
              </button>
            `;
          }).join("")}
        </div>
        ${done ? renderQuestionExplainBox(q, picked) : ""}
        ${
          done
            ? `<div class="toolbar-row">
                <span class="stat-lbl">Skor berjalan: ${ses.correctCount || 0} benar</span>
                <button type="button" class="pill-btn pill-btn-accent" id="btnNextLabDrill">${
                  sanitizeLoopTarget(ses.loopTarget) === 0 || ses.idx + 1 < ses.deck.length ? "Soal Berikutnya →" : "Selesaikan & Simpan Riwayat"
                }</button>
              </div>`
            : ""
        }
      </section>
    `;
  }

  function renderLabGlobalView() {
    const activeLab = getLabById(state.activeLabId) || N4_CONJUGATION_LABS[0];
    const tabsHtml = N4_CONJUGATION_LABS.map(
      (lab) => `
        <button type="button" class="tab-btn ${lab.id === activeLab.id ? "is-active" : ""}" data-lab-select="${lab.id}">
          ${renderFuriganaHtml(lab.badge)}
        </button>
      `
    ).join("");

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">7 Modul Lab Konjugasi N4 (PC/Desktop)</span>
        </div>
        <h1 class="page-title">Lab Konjugasi Lanjutan Minna no Nihongo II</h1>
        <p class="page-lead">Eksplor perubahan kata kerja inti N4 beserta audio, atau uji langsung konjugasi acak memakai Multi-Pilih + Custom Loop.</p>
        <div class="tab-strip" style="margin-top:12px;">
          <button type="button" class="tab-btn ${state.labViewMode === "explore" ? "is-active" : ""}" data-lab-view-mode="explore">🔎 Eksplorasi 7 Lab</button>
          <button type="button" class="tab-btn ${state.labViewMode === "drill" ? "is-active" : ""}" data-lab-view-mode="drill">⚡ Drill Konjugasi (Multi + Loop)</button>
        </div>
        ${state.labViewMode === "explore" ? `<div class="lab-tabs" style="margin-top:12px;">${tabsHtml}</div>` : ""}
      </section>
      ${state.labViewMode === "drill" ? renderLabDrillHtml() : renderLabStageHtml(activeLab)}
    `;
  }

  function renderN5BridgeAndBabSummaryHtml() {
    const mods = getAllModules();
    const blocks = [
      { label: "Blok 1 · Bab 26–30", from: 26, to: 30, desc: "Bentuk んです, Potensial (可能形), ～し, Otomatis vs Sengaja (～ています / ～てあります / ～ておきます)." },
      { label: "Blok 2 · Bab 31–35", from: 31, to: 35, desc: "Bentuk Maksud/Niat (～よう), Saran/Dugaan (～ほうがいい・～でしょう), Perintah/Larangan, ～とおりに, & Syarat ～ば." },
      { label: "Blok 3 · Bab 36–40", from: 36, to: 40, desc: "Kebiasaan ～ようにする, Pasif (受身形), Nomina ～の, Sebab ～て/～ので, & Kalimat tanya terselip." },
      { label: "Blok 4 · Bab 41–45", from: 41, to: 45, desc: "Memberi-menerima 3 level (～ていただく/～てくださる), Tujuan ために/のに, Dugaan visual ～そう, ～すぎる, & 場合/のに." },
      { label: "Blok 5 · Bab 46–50", from: 46, to: 50, desc: "Titik waktu ～ところ/～ばかり/～はず, Kabar ～そう/～よう, Kausatif (使役形), 尊敬語 (Bab 49), & 謙譲語 (Bab 50)." }
    ];
    const blockCards = blocks.map((blk) => {
      const chTitles = mods
        .filter((m) => m.num >= blk.from && m.num <= blk.to)
        .map((m) => `Bab ${m.num}: ${String(m.title || "").replace(/^Bab\s+\d+\s*[·—-]\s*/i, "").trim()}`)
        .slice(0, 5);
      return `
        <div class="bab-summary-card">
          <strong>${escapeHtml(blk.label)}</strong>
          <div>${escapeHtml(blk.desc)}</div>
          ${chTitles.length ? `<div class="stat-lbl" style="margin-top:2px;">${chTitles.map((t) => escapeHtml(t)).join(" · ")}</div>` : ""}
        </div>
      `;
    }).join("");

    return `
      <div class="n5-bridge-banner" role="note" aria-label="Arahkan ke dasar N5 Bab 1 sampai 25">
        <div style="flex:1 1 260px;">
          <strong>↩️ Butuh mengulang dasar Bab 1–25 dulu?</strong>
          <p>Untuk <strong>Hiragana/Katakana, Partikel Dasar (は・が・を・に・で), Perubahan て/た/ない/Kamus, &amp; Kata Sifat Dasar</strong>, silakan buka <strong>Studio Minna no Nihongo I (N5 · Bab 1–25)</strong> agar fondasi N4 lebih mudah dipahami.</p>
        </div>
        <a class="pill-btn pill-btn-accent" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer">Buka N5 (Bab 1–25) ↗</a>
      </div>
      <details class="bab-summary-digest">
        <summary>🧭 Kesimpulan Inti Bab 26–50 (Benang Merah 5 Blok JLPT N4)</summary>
        <div class="bab-summary-grid">${blockCards}</div>
      </details>
    `;
  }

  function renderFondasiView() {
    const data = window.MNN_N4_FONDASI || { title: "Fondasi N4", subtitle: "", categories: [], cards: [] };
    const cats = Array.isArray(data.categories) ? data.categories : [];
    const allCards = Array.isArray(data.cards) ? data.cards : [];
    const validCatIds = new Set(["all", ...cats.map((c) => c.id)]);
    const activeCat = validCatIds.has(state.fondasiCategory) ? state.fondasiCategory : "all";
    state.fondasiCategory = activeCat;
    const activeCatMeta = cats.find((c) => c.id === activeCat) || null;
    const visibleCards = activeCat === "all" ? allCards : allCards.filter((c) => c.category === activeCat);
    const countForCat = (cid) => cid === "all" ? allCards.length : allCards.filter((c) => c.category === cid).length;

    const cardsHtml = visibleCards.map((card) => {
      const pointsHtml = (card.points || []).map((pt) => `
        <div class="example-row" style="display:flex;flex-direction:column;gap:5px;">
          <div class="toolbar-row">
            <strong style="font-size:14px;color:var(--color-accent);">${renderFuriganaHtml(pt.label || "")}</strong>
            ${pt.audio ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(pt.audio)}">🔊</button>` : ""}
          </div>
          <div class="jp-main" style="font-size:16.5px;">${renderFuriganaHtml(pt.jp || "")}</div>
          ${pt.romaji ? `<div class="romaji">${renderMultilineEscHtml(pt.romaji)}</div>` : ""}
          <div style="font-size:13.5px;color:var(--color-ink);">${renderFuriganaHtml(pt.id || "")}</div>
          ${pt.note ? `<div class="stat-lbl">⚠️ ${renderFuriganaHtml(pt.note)}</div>` : ""}
        </div>
      `).join("");

      const exHtml = (card.examples || []).map((ex) => `
        <div class="example-row" style="border-left:3px solid var(--color-accent);padding-left:10px;">
          <div class="toolbar-row">
            <div class="jp-main" style="font-size:15.5px;">${renderFuriganaHtml(ex.jp || "")}</div>
            ${ex.audio ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(ex.audio)}">🔊</button>` : ""}
          </div>
          ${ex.romaji ? `<div class="romaji">${renderMultilineEscHtml(ex.romaji)}</div>` : ""}
          <div class="stat-lbl">${renderFuriganaHtml(ex.id || "")}</div>
        </div>
      `).join("");

      return `
        <article class="block-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="pill-row"><span class="edition-pill">${escapeHtml(card.badge || "Fondasi N4")}</span></div>
          <h2>${renderFuriganaHtml(card.title || "")}</h2>
          <p class="page-lead">${renderFuriganaHtml(card.summary || "")}</p>
          ${card.why ? `
            <div class="why-box">
              <div class="human-step-label">1 · Konteks &amp; Alasan</div>
              <p>${renderFuriganaHtml(card.why)}</p>
            </div>
          ` : ""}
          ${card.analogy ? `
            <div class="analogy-box">
              <div class="human-step-label">2 · Analogi / Model Mental</div>
              <p>${renderFuriganaHtml(card.analogy)}</p>
            </div>
          ` : ""}
          <div class="human-step-label">3 · Rumus Inti &amp; Peta Pilar</div>
          ${renderFormulaBoxHtml(card)}
          <div style="display:flex;flex-direction:column;gap:8px;">${pointsHtml}</div>
          ${exHtml ? `<div><strong>Contoh Penerapan N4:</strong><div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">${exHtml}</div></div>` : ""}
          ${renderNonExamplesHtml(card.nonExamples)}
          ${renderMiniCheckHtml(card.miniCheck, `fondasi_${card.id}`)}
        </article>
      `;
    }).join("");

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">Pengganti Bab 0 Pemula — Khusus Level N4</span>
        </div>
        <h1 class="page-title">${renderFuriganaHtml(data.title || "")}</h1>
        <p class="page-lead">${renderFuriganaHtml(data.subtitle || "")}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="pill-btn pill-btn-accent" data-open-cheat="master">⚡ Master Rumus Cepat N4</button>
          <button type="button" class="pill-btn" data-open-view="lab">🧪 Latih via Drill Konjugasi</button>
          <button type="button" class="pill-btn" data-open-refs-cat="mensetsu">🎤 Terapkan Keigo ke Mensetsu</button>
        </div>
        ${renderN5BridgeAndBabSummaryHtml()}
        ${cats.length ? `
          <div class="filter-chips" style="margin-top:12px;" role="tablist" aria-label="Kategori Fondasi N4">
            <button type="button" class="filter-chip ${activeCat === "all" ? "is-active" : ""}" data-fondasi-cat="all" role="tab">📚 Semua (${countForCat("all")})</button>
            ${cats.map((c) => `<button type="button" class="filter-chip ${activeCat === c.id ? "is-active" : ""}" data-fondasi-cat="${escapeHtml(c.id)}" role="tab">${renderFuriganaHtml(c.label)} (${countForCat(c.id)})</button>`).join("")}
          </div>
          ${activeCatMeta && activeCatMeta.desc ? `<p class="stat-lbl" style="margin-top:6px;">${renderFuriganaHtml(activeCatMeta.desc)}</p>` : ""}
        ` : ""}
      </section>
      ${cardsHtml || `<section class="block-card"><p>Data Fondasi N4 belum dimuat.</p></section>`}
    `;
  }

  function renderStatsView() {
    const prof = getActiveProfile();
    const chapters = prof.chapters || {};
    const dokkai = prof.dokkai || {};
    const kaiwaQuiz = prof.kaiwaQuiz || {};
    const choukai = prof.choukai || {};
    const kotobaScores = prof.kotoba?.chapterScores || {};
    const kanjiWrite = prof.kanjiWrite || {};
    const history = prof.history || [];

    const kotobaByBab = {};
    for (let b = BAB_RANGE.MIN; b <= BAB_RANGE.MAX; b++) {
      kotobaByBab[String(b)] = getKotobaByBab(b);
    }
    const pillars = computeN4SkillPillars(prof, {
      totalKotoba: getAllKotobaRaw().length,
      totalKanji: (window.MNN_N4_KANJI || []).length || 250
    });
    const weaknesses = detectN4Weaknesses(prof, { kotobaByBab });
    const trend = computeN4Trend(history);
    const achievements = evaluateN4Achievements(prof);
    const unlockedCount = achievements.filter((a) => a.unlocked).length;

    const pillarsHtml = pillars
      .map(
        (pl) => `
        <div class="pillar-card is-${escapeHtml(pl.status)}">
          <div class="toolbar-row">
            <strong>${pl.icon} ${escapeHtml(pl.label)}</strong>
            <span class="edition-pill ${pl.status === "strong" ? "mastery-pill" : ""}">${pl.pct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pl.pct}%"></div></div>
          <div class="stat-lbl">${escapeHtml(pl.detail)}</div>
        </div>
      `
      )
      .join("");

    const weaknessHtml = weaknesses
      .map(
        (w) => `
        <div class="weakness-card">
          <div style="flex:1 1 auto;min-width:0;">
            <strong>${escapeHtml(w.title)}</strong>
            <div class="stat-lbl" style="margin-top:2px;">${escapeHtml(w.reason)}</div>
          </div>
          <button type="button" class="pill-btn pill-btn-accent" data-weak-bab="${w.bab}" data-weak-tab="${escapeHtml(w.targetTab)}" data-weak-kind="${escapeHtml(w.kind || "")}">${escapeHtml(w.actionLabel)}</button>
        </div>
      `
      )
      .join("");

    const achievementsHtml = achievements
      .map(
        (a) => `
        <div class="achievement-card ${a.unlocked ? "is-unlocked" : "is-locked"}">
          <div class="toolbar-row">
            <span style="font-size:22px;" aria-hidden="true">${a.icon}</span>
            <span class="edition-pill ${a.unlocked ? "mastery-pill" : ""}">${a.unlocked ? "✓ Terbuka" : `${a.current}/${a.target}`}</span>
          </div>
          <strong style="font-size:14px;">${escapeHtml(a.title)}</strong>
          <div class="stat-lbl">${escapeHtml(a.desc)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${a.pct}%"></div></div>
        </div>
      `
      )
      .join("");

    const fmt = (obj) => (obj ? `${obj.bestPct}% (${obj.correct}/${obj.total})` : "—");
    const rowsHtml = Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i).map((b) => {
      const ch = chapters[String(b)];
      const kt = kotobaScores[`bab_${b}`];
      const dk = dokkai[String(b)];
      const chk = choukai[String(b)];
      const kwFormal = kaiwaQuiz[String(b)];
      const kwCasual = kaiwaQuiz[`bab_${b}_casual`];
      const kwDisplay = kwFormal && kwCasual
        ? `${kwFormal.bestPct}% · 😎${kwCasual.bestPct}%`
        : kwCasual
        ? `😎 ${fmt(kwCasual)}`
        : fmt(kwFormal);
      return `
        <tr>
          <td><button type="button" class="pill-btn" data-open-bab="${b}">Bab ${b}</button></td>
          <td><strong>${fmt(ch)}</strong></td>
          <td>${fmt(kt)}</td>
          <td>${fmt(dk)}</td>
          <td>${kwDisplay}</td>
          <td>${fmt(chk)}</td>
          <td>${(prof.wrongBank?.[String(b)] || []).length} salah</td>
        </tr>
      `;
    }).join("");

    const histHtml = history.slice(0, 30).map((h) => `
      <div class="example-row toolbar-row">
        <div>
          <strong>${escapeHtml(h.label || h.kind)}</strong>
          <div class="stat-lbl">${new Date(h.ts).toLocaleString("id-ID")} · Jenis: ${escapeHtml(h.kind)}</div>
        </div>
        <span class="edition-pill ${h.pct >= 80 ? "mastery-pill" : ""}">${h.pct}% (${h.correct}/${h.total})</span>
      </div>
    `).join("");

    const masteredRead = Object.values(prof.kanjiRead || {}).filter((v) => v?.mastered).length;
    const masteredWrite = Object.values(kanjiWrite).filter((v) => v.attempts > 0).length;
    const perfectWrite = Object.values(kanjiWrite).filter((v) => v.bestMistakes === 0).length;
    const situasiDone = Object.keys(kaiwaQuiz).filter((k) => k.startsWith("situasi_")).length;
    const choukaiDoneCount = Object.keys(choukai).length;
    const recallAchSummary = summarizeKotobaRecallAchievements(
      ensureKotobaProfile(prof),
      getAllKotobaRaw(),
      getAllKotobaByBabMap()
    );
    const jftHistory = Array.isArray(prof.jftHistory) ? prof.jftHistory : [];
    const jftFullBest = jftHistory.filter((j) => j?.scope === "full_a2");
    const jftN4Best = jftHistory.filter((j) => j?.scope === "n4_only");
    const bestFullScore = jftFullBest.length ? Math.max(...jftFullBest.map((j) => Number(j.scaledScore) || 0)) : null;
    const bestN4Score = jftN4Best.length ? Math.max(...jftN4Best.map((j) => Number(j.scaledScore) || 0)) : null;
    const recallAchHtml = recallAchSummary.achievements
      .map(
        (a) => `
        <div class="achievement-card ${a.unlocked ? "is-unlocked" : "is-locked"}">
          <div class="toolbar-row">
            <span style="font-size:20px;" aria-hidden="true">${a.icon}</span>
            <span class="edition-pill ${a.unlocked ? "mastery-pill" : ""}">${a.unlocked ? "✓ Terbuka" : escapeHtml(a.progressText)}</span>
          </div>
          <strong style="font-size:13.5px;">${escapeHtml(a.title)}</strong>
          <div class="stat-lbl">${escapeHtml(a.desc)}</div>
        </div>
      `
      )
      .join("");

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">Profil: ${escapeHtml(prof.name)} (Storage mnn_n4_* Terisolasi)</span>
          <span class="edition-pill mastery-pill">🏆 ${unlockedCount}/${achievements.length} Achievement</span>
        </div>
        <h1 class="page-title">📊 Analitik Kelemahan, Achievement N4, &amp; Statistik Per-Bab (26–50)</h1>
        <p class="page-lead">${escapeHtml(trend.summary)}</p>
        <div class="stat-mini-grid" style="margin-top:12px;">
          <div class="stat-mini-box"><span class="stat-mini-val">${(prof.kotoba?.masteredIds || []).length}</span><span class="stat-mini-lbl">Kotoba Hafal</span></div>
          <div class="stat-mini-box"><span class="stat-mini-val">${recallAchSummary.totalMastered}</span><span class="stat-mini-lbl">Kotoba Isian Hafal</span></div>
          <div class="stat-mini-box"><span class="stat-mini-val">${masteredRead} baca · ${masteredWrite} tulis (${perfectWrite} bersih)</span><span class="stat-mini-lbl">Kanji Baca &amp; Tulis</span></div>
          <div class="stat-mini-box"><span class="stat-mini-val">${choukaiDoneCount}/25</span><span class="stat-mini-lbl">Choukai Bab 26–50</span></div>
          <div class="stat-mini-box"><span class="stat-mini-val">${situasiDone}/30 · ${(prof.mensetsu?.practicedIds || []).length}/20</span><span class="stat-mini-lbl">Situasi &amp; Mensetsu</span></div>
        </div>
      </section>

      ${
        jftHistory.length > 0
          ? `<section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
              <div class="toolbar-row">
                <div>
                  <h2>🎓 Rekap Tryout JFT-Basic A2 (${jftHistory.length} Sesi)</h2>
                  <span class="stat-lbl">Ambang lulus resmi JFT-Basic: ≥ 200 / 250 · Full (N5+N4) &amp; Only N4</span>
                </div>
                <a class="pill-btn pill-btn-accent" href="./jft/">Buka Tryout JFT →</a>
              </div>
              <div class="stat-mini-grid">
                <div class="stat-mini-box"><span class="stat-mini-val">${bestFullScore != null ? `${bestFullScore}/250` : "—"}</span><span class="stat-mini-lbl">Terbaik Full (JFT A2)</span></div>
                <div class="stat-mini-box"><span class="stat-mini-val">${bestN4Score != null ? `${bestN4Score}/250` : "—"}</span><span class="stat-mini-lbl">Terbaik Only N4</span></div>
                <div class="stat-mini-box"><span class="stat-mini-val">${jftHistory[0].scaledScore}/250 (${escapeHtml(jftHistory[0].scopeLabel || (jftHistory[0].scope === "n4_only" ? "Only N4" : "Full"))})</span><span class="stat-mini-lbl">Terakhir: ${escapeHtml(jftHistory[0].packTitle || "")}</span></div>
              </div>
            </section>`
          : ""
      }

      <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
        <h2>🧭 Peta 6 Pilar Kompetensi N4</h2>
        <div class="pillar-grid">${pillarsHtml}</div>
      </section>

      <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="toolbar-row">
          <h2>🎯 Analitik Kelemahan &amp; Rekomendasi Latihan</h2>
          <span class="stat-lbl">Dihitung otomatis dari Bank Salah, skor &lt;75%, &amp; Kotoba ditandai Ulang</span>
        </div>
        <div class="weakness-list">
          ${weaknessHtml || `<div class="example-row">Semua bab yang dikerjakan sudah baik! Lanjutkan bab berikutnya atau uji Choukai.</div>`}
        </div>
      </section>

      <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="toolbar-row">
          <h2>🏆 Achievement Performa N4 (${unlockedCount} / ${achievements.length} Terbuka)</h2>
        </div>
        <div class="achievement-grid">${achievementsHtml}</div>
      </section>

      <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="toolbar-row">
          <h2>✍️ Achievement Kotoba Isian / Recall N4 (${recallAchSummary.unlockedCount} / ${recallAchSummary.totalCount} Terbuka)</h2>
          <span class="stat-lbl">Progres terpisah dari Pilihan Ganda · Streak terbaik Isian: ${recallAchSummary.bestStreak} · Lulus bersih: ${recallAchSummary.totalClean}×</span>
        </div>
        <div class="achievement-grid">${recallAchHtml}</div>
      </section>

      <section class="block-card">
        <h2>Rekap Skor Bab 26–50</h2>
        <div class="table-wrap" style="margin-top:10px;">
          <table class="n4-table">
            <thead><tr><th>Bab</th><th>Kuis Modul</th><th>Kuis Kotoba</th><th>Dokkai</th><th>Kuis Kaiwa</th><th>Choukai</th><th>Bank Salah</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>

      <section class="block-card" style="display:flex;flex-direction:column;gap:8px;">
        <h2>Riwayat Sesi Terbaru (${history.length} tercatat)</h2>
        ${histHtml || `<p class="stat-lbl">Belum ada riwayat sesi. Selesaikan Kuis Modul, Kotoba, Dokkai, Kuis Kaiwa, Choukai, Kanji, atau Drill Konjugasi untuk mencatat progres otomatis.</p>`}
      </section>
    `;
  }

  function renderRefsView() {
    const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
    const mensetsu = window.MNN_N4_MENSETSU || { meta: {}, categories: [], questions: [] };
    const cats = [
      { id: "all", label: "Semua" },
      { id: "buku_hidup", label: "📘 Buku Minna II · Hidup & Budaya" },
      { id: "buku_lampiran", label: "📚 Buku Minna II · Lampiran & Kata" },
      { id: "rambu", label: "🚧 Rambu & Publik" },
      { id: "administrasi", label: "📮 Alamat, Gaji & Dokumen" },
      { id: "komunikasi", label: "🗣️ Komunikasi & Kerja" },
      { id: "survive", label: "📡 Internet, NHK & Survive" },
      { id: "mensetsu", label: "🎤 Mensetsu Lanjutan (N4)" }
    ];
    const counts = {};
    cats.forEach((c) => {
      if (c.id === "all") counts[c.id] = allRefs.length;
      else if (c.id === "mensetsu") counts[c.id] = (mensetsu.questions || []).length;
      else counts[c.id] = allRefs.filter((r) => r.category === c.id).length;
    });

    const q = state.refSearch.trim().toLowerCase();
    const prof = getActiveProfile();
    const refScores = prof.refs || {};

    if (state.refQuizSession) {
      const rq = state.refQuizSession;
      const total = rq.questions.length;
      if (total === 0 || rq.idx >= total) {
        const pct = total > 0 ? Math.round((rq.correct / total) * 100) : 0;
        return `
          <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
            <div class="pill-row">
              <span class="edition-pill">HASIL KUIS REFERENSI · ${escapeHtml(rq.label)}</span>
            </div>
            <h1 class="page-title">${rq.correct} / ${total} <span style="font-size:20px;color:var(--color-accent);">(${pct}%)</span></h1>
            <p class="page-lead">${pct >= 80 ? "Mantap! Penguasaan istilah referensi N4 kamu sudah sangat kuat." : "Bagus! Cek kembali poin yang terlewat lalu ulangi kuisnya."}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-retry="1">🔁 Ulangi Kuis</button>
              <button type="button" class="pill-btn" data-ref-quiz-close="1">← Kembali ke Daftar Referensi</button>
            </div>
          </section>
        `;
      }
      const cur = rq.questions[rq.idx];
      const answered = rq.picked !== null;
      const isOk = answered && rq.picked === cur.correctIdx;
      return `
        <section class="block-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="toolbar-row">
            <span class="edition-pill">${escapeHtml(rq.label)} · Soal ${rq.idx + 1} / ${total}</span>
            <button type="button" class="pill-btn" data-ref-quiz-close="1">← Tutup Kuis</button>
          </div>
          <div class="stat-lbl">${escapeHtml(cur.refTitle)} · ${escapeHtml(cur.promptLabel)}</div>
          <div class="toolbar-row" style="align-items:flex-start;">
            <div style="flex:1 1 auto;">
              ${cur.promptJp ? `<div class="jp-main" style="font-size:22px;">${renderFuriganaHtml(cur.promptJp)}</div>` : ""}
              ${cur.promptRomaji ? `<div class="romaji" style="display:block;margin-top:4px;">${escapeHtml(cur.promptRomaji)}</div>` : ""}
              ${cur.promptId ? `<div style="font-size:19px;font-weight:700;color:var(--color-ink);">${escapeHtml(cur.promptId)}</div>` : ""}
            </div>
            ${cur.promptJp ? `<button type="button" class="pill-btn" data-speak="${escapeHtml(cur.audio)}">🔊</button>` : ""}
          </div>
          <div class="quiz-options">
            ${cur.options.map((opt, oi) => {
              let cls = "quiz-opt";
              if (answered) {
                if (oi === cur.correctIdx) cls += " is-correct";
                else if (oi === rq.picked) cls += " is-wrong";
              }
              return `
                <button type="button" class="${cls}" data-ref-quiz-opt="${oi}" ${answered ? "disabled" : ""}>
                  <span class="opt-key">${["A", "B", "C", "D"][oi] || oi + 1}</span>
                  <span style="display:flex;flex-direction:column;text-align:left;gap:2px;">
                    <span class="${opt.isJp ? "jp-main" : ""}" style="${opt.isJp ? "font-size:16px;" : "font-size:14.5px;"}">${opt.isJp ? renderFuriganaHtml(opt.label) : escapeHtml(opt.label)}</span>
                    ${opt.subLabel ? `<span class="romaji" style="font-size:12px;">${escapeHtml(opt.subLabel)}</span>` : ""}
                  </span>
                </button>
              `;
            }).join("")}
          </div>
          ${answered ? `
            <div class="${isOk ? "why-box" : "trap-box"}" style="display:flex;flex-direction:column;gap:6px;">
              <div class="toolbar-row">
                <strong>${isOk ? "✓ Jawaban Benar!" : "✗ Belum Tepat"}</strong>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(cur.audio)}">🔊 Dengar</button>
              </div>
              <div class="jp-main" style="font-size:16px;">${renderFuriganaHtml(cur.answerJp)}</div>
              ${cur.answerRomaji ? `<div class="romaji">${escapeHtml(cur.answerRomaji)}</div>` : ""}
              <div style="font-size:13.5px;font-weight:700;">${escapeHtml(cur.answerId)}</div>
              <div class="stat-lbl">💡 ${renderFuriganaHtml(cur.explain)}</div>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-next="1">${rq.idx + 1 >= total ? "Lihat Hasil Akhir →" : "Soal Berikutnya →"}</button>
            </div>
          ` : ""}
        </section>
      `;
    }

    let bodyHtml = "";
    if (state.refCategory === "mensetsu") {
      const practicedSet = new Set(prof.mensetsu?.practicedIds || []);
      const mCats = mensetsu.categories || [];
      const mQs = (mensetsu.questions || []).filter((item) => {
        if (state.mensetsuCategory !== "all" && item.category !== state.mensetsuCategory) return false;
        if (!q) return true;
        return [item.jp, item.romaji, item.idText, item.templateJp, item.templateId, item.tips, item.redFlagWarning]
          .some((f) => String(f || "").toLowerCase().includes(q));
      });

      const warnHtml = (mensetsu.meta?.criticalWarnings || []).map((w) => `
        <div class="trap-box">
          <strong>${renderFuriganaHtml(w.title || "")}</strong>
          <div class="stat-lbl" style="margin-top:3px;">${renderFuriganaHtml(w.detail || "")}</div>
        </div>
      `).join("");

      const mCards = mQs.map((it) => {
        const done = practicedSet.has(it.id);
        return `
          <article class="block-card ${it.isRedFlag ? "mensetsu-redflag-card" : ""}" style="display:flex;flex-direction:column;gap:10px;">
            <div class="toolbar-row">
              <div class="pill-row" style="margin:0;">
                <span class="edition-pill">No. ${it.no} · ${escapeHtml(it.category)}</span>
                ${it.isRedFlag ? `<span class="edition-pill" style="background:var(--zone-red-bg);color:var(--zone-red-fg);">⚠️ Red Flag Kritis</span>` : ""}
              </div>
              <button type="button" class="filter-chip ${done ? "is-active" : ""}" data-mensetsu-done="${escapeHtml(it.id)}">${done ? "✓ Terlatih" : "Tandai Terlatih"}</button>
            </div>
            <div class="toolbar-row">
              <div style="flex:1;">
                <div class="jp-main" style="font-size:17.5px;">${renderFuriganaHtml(it.jp || "")}</div>
                <div class="romaji">${escapeHtml(it.romaji || "")}</div>
                <div style="font-size:13.5px;color:var(--color-ink-muted);margin-top:2px;">${renderFuriganaHtml(it.idText || "")}</div>
              </div>
              <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(it.jp || ""))}">🔊 Soal</button>
            </div>
            <div class="example-row" style="border-left:3px solid var(--color-accent);padding-left:12px;">
              <div class="toolbar-row">
                <strong>Template Jawaban Keigo N4:</strong>
                <button type="button" class="pill-btn" data-speak="${escapeHtml(stripFuriganaForTts(it.templateJp || ""))}">🔊 Template</button>
              </div>
              <div class="jp-main" style="font-size:16px;margin-top:4px;">${renderFuriganaHtml(it.templateJp || "")}</div>
              <div class="romaji">${escapeHtml(it.templateRomaji || "")}</div>
              <div class="stat-lbl" style="margin-top:4px;">${renderFuriganaHtml(it.templateId || "")}</div>
            </div>
            ${it.tips ? `<div class="stat-lbl">💡 ${renderFuriganaHtml(it.tips)}</div>` : ""}
            ${it.redFlagWarning ? `<div class="trap-box" style="border-color:var(--zone-red-border);">${renderFuriganaHtml(it.redFlagWarning)}</div>` : ""}
          </article>
        `;
      }).join("");

      bodyHtml = `
        <section class="block-card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="toolbar-row">
            <div>
              <h2>${renderFuriganaHtml(mensetsu.meta?.title || "Simulasi Mensetsu Lanjutan N4")}</h2>
              <p class="stat-lbl">${renderFuriganaHtml(mensetsu.meta?.subtitle || "")}</p>
            </div>
            <span class="edition-pill mastery-pill">${practicedSet.size} / ${(mensetsu.questions || []).length} Terlatih</span>
          </div>
          <div class="filter-chips">
            ${mCats.map((c) => `<button type="button" class="filter-chip ${state.mensetsuCategory === c.id ? "is-active" : ""}" data-mensetsu-cat="${escapeHtml(c.id)}">${renderFuriganaHtml(c.label)}</button>`).join("")}
          </div>
          ${warnHtml}
        </section>
        ${mCards || `<section class="block-card"><p>Tidak ada pertanyaan Mensetsu yang cocok.</p></section>`}
      `;
    } else {
      const refs = allRefs.filter((r) => {
        if (state.refCategory !== "all" && r.category !== state.refCategory) return false;
        if (!q) return true;
        const blob = [
          r.title,
          r.subtitle,
          r.summary,
          ...(r.items || []).flatMap((it) => [it.jp, it.read, it.id, it.note])
        ].join(" ").toLowerCase();
        return blob.includes(q);
      });

      const catBadgeMap = {
        buku_hidup: "📘 Buku Minna II · Hidup & Budaya",
        buku_lampiran: "📚 Buku Minna II · Lampiran & Kata",
        rambu: "🚧 Rambu & Publik",
        administrasi: "📮 Alamat, Gaji & Dokumen",
        komunikasi: "🗣️ Komunikasi & Kerja",
        survive: "📡 Internet, NHK & Survive"
      };

      const cards = refs.map((ref) => {
        const rowsHtml = (ref.items || []).map((it) => `
          <div class="example-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
            <div style="flex:1 1 auto;min-width:0;">
              <div class="jp-main">${renderFuriganaHtml(it.jp || "")}</div>
              ${it.read ? `<div class="romaji" style="display:block;margin-top:2px;">${escapeHtml(it.read)}</div>` : ""}
              <div style="font-size:14px;font-weight:700;margin-top:4px;color:var(--color-ink);">${escapeHtml(it.id || "")}</div>
              ${it.note ? `<div style="font-size:12.5px;color:var(--color-ink-muted);margin-top:4px;">💡 ${renderFuriganaHtml(it.note)}</div>` : ""}
            </div>
            <button type="button" class="pill-btn" style="flex-shrink:0;" data-speak="${escapeHtml(it.audio || it.jp || "")}" title="Putar pelafalan">🔊</button>
          </div>
        `).join("");

        const sc = refScores[ref.id];
        const qCount = Math.min(10, (ref.items || []).length);
        return `
          <article class="block-card" style="display:flex;flex-direction:column;gap:10px;">
            <div class="toolbar-row">
              <div class="pill-row" style="margin:0;">
                <span class="edition-pill">${escapeHtml(catBadgeMap[ref.category] || "🇯🇵 Panduan Jepang")}</span>
                <span class="edition-pill">${(ref.items || []).length} poin praktis</span>
                ${sc ? `<span class="edition-pill mastery-pill">Best ${sc.bestPct}%</span>` : ""}
              </div>
              <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-start="${escapeHtml(ref.id)}">⚡ Kuis Topik (${qCount})</button>
            </div>
            <h2>${escapeHtml(ref.icon || "🇯🇵")} ${renderFuriganaHtml(ref.title || "")}</h2>
            ${ref.subtitle ? `<p style="font-size:13.5px;color:var(--color-ink-muted);margin:0;">${renderFuriganaHtml(ref.subtitle)}</p>` : ""}
            <div class="trap-box">${renderFuriganaHtml(ref.summary || "")}</div>
            <div style="display:flex;flex-direction:column;gap:8px;">${rowsHtml}</div>
          </article>
        `;
      }).join("");
      bodyHtml = cards || `<section class="block-card"><p>Tidak ada panduan yang cocok dengan pencarian "${escapeHtml(state.refSearch)}".</p></section>`;
    }

    return `
      <section class="hero-card">
        <div class="pill-row">
          <span class="edition-pill">${allRefs.length} Referensi Buku, Survive &amp; Ekstra + Mensetsu N4 + Kuis Interaktif</span>
        </div>
        <h1 class="page-title">Referensi Buku Minna II (Bab 26–50), Ekstra N4/SSW &amp; Mensetsu</h1>
        <p class="page-lead">Urutan belajar: <strong>Buku Minna no Nihongo II dulu</strong> (12 modul resmi), lalu 11 panduan survive Jepang, <strong>3 modul ekstra (Onomatope, Telepon/Email Kerja, Kasir/Kafe)</strong>, &amp; Mensetsu Bab 49–50. Lengkap dengan kuis acak 4 opsi!</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="pill-btn pill-btn-accent" data-ref-quiz-start="buku">🎲 Kuis Buku Minna II (20 Soal)</button>
          <button type="button" class="pill-btn" data-ref-quiz-start="all">🎲 Kuis Acak Semua (20 Soal)</button>
        </div>
        ${renderN5BridgeAndBabSummaryHtml()}
        <div class="toolbar-row" style="margin-top:10px;">
          <div class="filter-chips">
            ${cats.map((c) => `<button type="button" class="filter-chip ${state.refCategory === c.id ? "is-active" : ""}" data-ref-cat="${c.id}">${escapeHtml(c.label)} (${counts[c.id]})</button>`).join("")}
          </div>
          <input type="search" id="inputRefSearch" class="search-input" style="max-width:300px;" placeholder="Cari rambu, gaji, mensetsu..." value="${escapeHtml(state.refSearch)}">
        </div>
      </section>
      ${bodyHtml}
    `;
  }

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $("workspace")?.addEventListener("click", (e) => {
      const refQuizStartBtn = e.target.closest("[data-ref-quiz-start]");
      if (refQuizStartBtn) {
        const scope = refQuizStartBtn.getAttribute("data-ref-quiz-start") || "all";
        const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
        const count = scope === "all" || scope === "buku" ? 20 : 10;
        const targetRef = allRefs.find((r) => r.id === scope);
        const label = scope === "all"
          ? "Kuis Acak Semua Referensi"
          : scope === "buku"
          ? "Kuis Buku Minna II"
          : `Kuis · ${stripFuriganaForTts(targetRef?.title || scope)}`;
        const questions = buildN4RefQuizDeck(allRefs, { scope, count, direction: "mix" });
        if (questions.length > 0) {
          state.refQuizSession = { scope, label, questions, idx: 0, picked: null, correct: 0 };
          renderWorkspace();
        }
        return;
      }
      const refQuizOptBtn = e.target.closest("[data-ref-quiz-opt]");
      if (refQuizOptBtn && state.refQuizSession && state.refQuizSession.picked === null) {
        const pick = Number(refQuizOptBtn.getAttribute("data-ref-quiz-opt"));
        const cur = state.refQuizSession.questions[state.refQuizSession.idx];
        state.refQuizSession.picked = pick;
        if (cur && pick === cur.correctIdx) state.refQuizSession.correct += 1;
        renderWorkspace();
        return;
      }
      if (e.target.closest("[data-ref-quiz-next]") && state.refQuizSession) {
        const rq = state.refQuizSession;
        rq.idx += 1;
        rq.picked = null;
        if (rq.idx >= rq.questions.length) {
          const prof = getActiveProfile();
          prof.refs = prof.refs || {};
          prof.refs[rq.scope] = upsertBestScore(prof.refs[rq.scope], rq.correct, rq.questions.length);
          recordProfileHistory(prof, {
            kind: "refs",
            scope: rq.scope,
            label: rq.label,
            correct: rq.correct,
            total: rq.questions.length
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
        return;
      }
      if (e.target.closest("[data-ref-quiz-retry]") && state.refQuizSession) {
        const { scope, label } = state.refQuizSession;
        const allRefs = window.MNN_N4_REFERENCES || window.MNN_N4_REFERENSI || [];
        const count = scope === "all" || scope === "buku" ? 20 : 10;
        const questions = buildN4RefQuizDeck(allRefs, { scope, count, direction: "mix" });
        state.refQuizSession = { scope, label, questions, idx: 0, picked: null, correct: 0 };
        renderWorkspace();
        return;
      }
      if (e.target.closest("[data-ref-quiz-close]")) {
        state.refQuizSession = null;
        renderWorkspace();
        return;
      }
      const fondasiCatBtn = e.target.closest("[data-fondasi-cat]");
      if (fondasiCatBtn) {
        state.fondasiCategory = fondasiCatBtn.getAttribute("data-fondasi-cat") || "all";
        renderWorkspace();
        return;
      }
      const refCatBtn = e.target.closest("[data-ref-cat]");
      if (refCatBtn) {
        state.refCategory = refCatBtn.getAttribute("data-ref-cat") || "all";
        state.refQuizSession = null;
        renderWorkspace();
        return;
      }
      const weakBtn = e.target.closest("[data-weak-bab]");
      if (weakBtn) {
        const wb = Number(weakBtn.getAttribute("data-weak-bab")) || BAB_RANGE.MIN;
        const wt = weakBtn.getAttribute("data-weak-tab") || "materi";
        const wk = weakBtn.getAttribute("data-weak-kind") || "";
        openView("chapter", wb, wk === "choukai" ? "choukai" : wt);
        return;
      }
      const mensCatBtn = e.target.closest("[data-mensetsu-cat]");
      if (mensCatBtn) {
        state.mensetsuCategory = mensCatBtn.getAttribute("data-mensetsu-cat") || "all";
        renderWorkspace();
        return;
      }
      const mensDoneBtn = e.target.closest("[data-mensetsu-done]");
      if (mensDoneBtn) {
        const mid = mensDoneBtn.getAttribute("data-mensetsu-done");
        const prof = getActiveProfile();
        prof.mensetsu = prof.mensetsu || { practicedIds: [] };
        const set = new Set(prof.mensetsu.practicedIds || []);
        if (set.has(mid)) set.delete(mid);
        else set.add(mid);
        prof.mensetsu.practicedIds = [...set];
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderWorkspace();
        return;
      }
      const labViewBtn = e.target.closest("[data-lab-view-mode]");
      if (labViewBtn) {
        state.labViewMode = labViewBtn.getAttribute("data-lab-view-mode") === "drill" ? "drill" : "explore";
        renderWorkspace();
        return;
      }
      const labDrillTog = e.target.closest("[data-lab-drill-toggle]");
      if (labDrillTog) {
        const lid = labDrillTog.getAttribute("data-lab-drill-toggle");
        const set = new Set(state.labDrillLabs || []);
        if (set.has(lid)) set.delete(lid);
        else set.add(lid);
        state.labDrillLabs = [...set];
        state.labDrillSession = null;
        renderWorkspace();
        return;
      }
      const labLoopBtn = e.target.closest("[data-lab-drill-loop]");
      if (labLoopBtn) {
        state.labDrillLoop = sanitizeLoopTarget(labLoopBtn.getAttribute("data-lab-drill-loop"));
        renderWorkspace();
        return;
      }
      const labClueBtn = e.target.closest("[data-lab-drill-clue]");
      if (labClueBtn) {
        state.labDrillHideClue = labClueBtn.getAttribute("data-lab-drill-clue") === "1";
        renderWorkspace();
        return;
      }
      const labDrillOpt = e.target.closest("[data-lab-drill-opt]");
      if (labDrillOpt && state.labDrillSession && !state.labDrillSession.finished) {
        const ses = state.labDrillSession;
        if (ses.picked === undefined) {
          ses.picked = Number(labDrillOpt.getAttribute("data-lab-drill-opt"));
          const isOk = ses.picked === ses.currentQ.answer;
          if (isOk) {
            ses.correctCount = (ses.correctCount || 0) + 1;
          } else if (!ses.hideClue) {
            queueRequeueItem(ses.deck, ses.idx, ses.deck[ses.idx], 2);
          }
          renderWorkspace();
        }
        return;
      }
      const labSel = e.target.closest("[data-lab-select]");
      if (labSel) {
        state.activeLabId = labSel.getAttribute("data-lab-select");
        renderWorkspace();
        return;
      }
      const labPick = e.target.closest("[data-lab-pick]");
      if (labPick) {
        const lid = labPick.getAttribute("data-lab-pick");
        state.labItemIdx[lid] = Number(labPick.getAttribute("data-lab-idx"));
        renderWorkspace();
        return;
      }

      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "btnLabDrillAll") {
        state.labDrillLabs = N4_CONJUGATION_LABS.map((l) => l.id);
        renderWorkspace();
      } else if (tId === "btnLabDrillClear") {
        state.labDrillLabs = [];
        renderWorkspace();
      } else if (tId === "btnApplyLabCustomLoop") {
        const raw = $("inputLabCustomLoop")?.value ?? state.labDrillCustomLoop;
        state.labDrillCustomLoop = sanitizeLoopTarget(raw) || 1;
        state.labDrillLoop = state.labDrillCustomLoop;
        renderWorkspace();
      } else if (tId === "btnStartLabDrill") {
        const baseItems = buildConjugationDrillPool(state.labDrillLabs);
        const deck = buildLoopedDeck(baseItems, state.labDrillLoop);
        if (deck.length > 0) {
          state.labDrillSession = {
            baseItems,
            deck,
            idx: 0,
            round: 1,
            loopTarget: state.labDrillLoop,
            hideClue: state.labDrillHideClue,
            currentQ: buildConjugationDrillQuestion(deck[0], baseItems, { hideClue: state.labDrillHideClue }),
            picked: undefined,
            correctCount: 0,
            finished: false
          };
          renderWorkspace();
        }
      } else if (tId === "btnNextLabDrill" && state.labDrillSession) {
        const ses = state.labDrillSession;
        if (ses.idx + 1 < ses.deck.length) {
          ses.idx += 1;
          ses.picked = undefined;
          ses.currentQ = buildConjugationDrillQuestion(ses.deck[ses.idx], ses.baseItems, { hideClue: ses.hideClue });
        } else if (sanitizeLoopTarget(ses.loopTarget) === 0 && ses.baseItems.length > 0) {
          ses.round = (ses.round || 1) + 1;
          ses.deck = buildLoopedDeck(ses.baseItems, 1);
          ses.idx = 0;
          ses.picked = undefined;
          ses.currentQ = buildConjugationDrillQuestion(ses.deck[0], ses.baseItems, { hideClue: ses.hideClue });
        } else {
          ses.finished = true;
          const prof = getActiveProfile();
          recordProfileHistory(prof, {
            kind: "conjugation_drill",
            scope: `${state.labDrillLabs.length}_labs`,
            label: `Drill Konjugasi N4 (${state.labDrillLabs.length} lab)`,
            correct: ses.correctCount || 0,
            total: ses.deck.length
          });
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        }
        renderWorkspace();
      } else if (tId === "btnResetLabDrill") {
        state.labDrillSession = null;
        renderWorkspace();
      }
    });

    $("workspace")?.addEventListener("input", (e) => {
      if (e.target.id === "inputRefSearch") {
        state.refSearch = e.target.value;
        renderWorkspace();
        const inp = $("inputRefSearch");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      } else if (e.target.id === "inputLabCustomLoop") {
        state.labDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
      }
    });

    $("workspace")?.addEventListener("change", (e) => {
      if (e.target.id === "inputLabCustomLoop") {
        state.labDrillCustomLoop = sanitizeLoopTarget(e.target.value) || 1;
        state.labDrillLoop = state.labDrillCustomLoop;
        renderWorkspace();
      }
    });
  }

  return {
    renderLabStageHtml,
    renderLabDrillHtml,
    renderLabGlobalView,
    renderFondasiView,
    renderStatsView,
    renderRefsView,
    bindEvents
  };
}
