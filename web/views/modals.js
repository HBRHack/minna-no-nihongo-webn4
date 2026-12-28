/* View Modul Modal: Cheat Sheet / Master Rumus Cepat & Profil / Backup / Suara (Desktop N4).
 * Zero-Build Native ES Module. Diekstrak dari web/app.js (Issue 05 modularisasi-app-js).
 * 0 circular import & 0 cross-view import.
 */
import { BAB_RANGE, N5_PREREQ_URL, READING_AID_MODES } from "../core/config.js";
import { buildProfileBackupJson } from "../core/final-exam.js";
import { KOTOBA_EMOJI_SIZES } from "../core/emot-visual.js";
import { escapeHtml, stripFuriganaForTts } from "../core/furigana.js";
import { getLabByBab, isChapterMastered } from "../core/navigation-lab.js";
import {
  createEmptyProfile,
  generateProfileId,
  persistPrefs,
  persistProfileStore,
  validateImportPayload
} from "../core/store.js";
import {
  describeVoiceRouterStatus,
  filterJapaneseVoices,
  voiceKeyOf
} from "../core/voice-router.js";
import { MASTER_RUMUS_N4, filterMasterRumusTables } from "../core/master-rumus-n4.js";

export function createModalsView(ctx) {
  const { state, data, storage, audio, nav, ui } = ctx;
  const { READING_AID_LABELS, getAllModules, getAllModulesMap, getAllKotobaRaw } = data;
  const { getActiveProfile } = storage;
  const { speakJapanese } = audio;
  const { openView, clearFinalExamSession } = nav;
  const {
    $,
    showQuotaBanner,
    applyReadingAid,
    applyLegacyEditionToggle,
    getKotobaEmojiSize,
    setKotobaEmojiSize,
    renderSidebar,
    renderCheatSheetTablesHtml,
    renderWorkspace
  } = ui;

  function renderCheatModal() {
    const backdrop = $("cheatModalBackdrop");
    if (!backdrop) return;
    if (!state.cheatModalOpen) {
      backdrop.hidden = true;
      backdrop.innerHTML = "";
      return;
    }
    const isMaster = state.cheatModalBab === "master";
    const mod = isMaster ? null : (getAllModulesMap().get(state.cheatModalBab) || getAllModules()[0]);
    const bab = mod?.num || BAB_RANGE.MIN;
    const lab = !isMaster ? getLabByBab(bab) : null;
    const babOpts = [
      `<option value="master" ${isMaster ? "selected" : ""}>⭐ Master Rumus Cepat N4 (Bab 26–50)</option>`,
      ...getAllModules().map(
        (m) => `<option value="${m.num}" ${!isMaster && m.num === bab ? "selected" : ""}>Bab ${m.num} — ${escapeHtml(stripFuriganaForTts(m.title))}</option>`
      )
    ].join("");

    const masterTables = isMaster ? MASTER_RUMUS_N4.tables || [] : [];
    const filteredMasterTables = isMaster
      ? filterMasterRumusTables(MASTER_RUMUS_N4, { query: state.cheatMasterQuery, tableIdx: state.cheatMasterTableIdx })
      : [];
    const masterFilterHtml = isMaster
      ? `
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
          <div class="filter-chips">
            <button type="button" class="filter-chip ${state.cheatMasterTableIdx === "all" ? "is-active" : ""}" data-cheat-tbl="all">Semua (${masterTables.length})</button>
            ${masterTables.map((t, ti) => `<button type="button" class="filter-chip ${String(state.cheatMasterTableIdx) === String(ti) ? "is-active" : ""}" data-cheat-tbl="${ti}">${escapeHtml(t.shortLabel || `Tabel ${ti + 1}`)}</button>`).join("")}
          </div>
          <input type="search" id="inputCheatMasterSearch" class="search-input" placeholder="🔍 Cari pola rumus (mis. けいご, ため, ばかり, なら)..." value="${escapeHtml(state.cheatMasterQuery || "")}">
        </div>
      `
      : "";

    backdrop.hidden = false;
    backdrop.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;">
            <h2 id="cheatModalTitle" style="font-size:17px;">${isMaster ? "⭐ Master Rumus Cepat N4" : `⚡ Rumus Cepat Bab ${bab}`}</h2>
            <select id="selectCheatBab" class="search-input" style="max-width:340px;">${babOpts}</select>
            <button type="button" class="pill-btn ${isMaster ? "pill-btn-accent" : ""}" id="btnCheatSelectMaster">⭐ Master N4</button>
          </div>
          <button type="button" class="icon-btn" id="btnCloseCheatModal" aria-label="Tutup modal Rumus Cepat">✕</button>
        </div>
        <div class="modal-body">${isMaster
          ? `${masterFilterHtml}${filteredMasterTables.length > 0 ? renderCheatSheetTablesHtml({ ...MASTER_RUMUS_N4, tables: filteredMasterTables }) : `<div class="trap-box">Tidak ada rumus cocok untuk "${escapeHtml(state.cheatMasterQuery)}".</div>`}`
          : renderCheatSheetTablesHtml(mod)}</div>
        <div class="toolbar-row" style="padding-top:10px;border-top:1px solid var(--color-border);">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${isMaster
              ? `
                <button type="button" class="pill-btn pill-btn-accent" id="btnCheatGoFondasi">🧱 Buka Fondasi N4</button>
                <button type="button" class="pill-btn" id="btnCheatGoMasterLab">⚡ Buka Lab Konjugasi</button>
                <a class="pill-btn" href="${escapeHtml(N5_PREREQ_URL)}" target="_blank" rel="noopener noreferrer">📘 Dasar Bab 1–25 (N5)</a>
              `
              : `
                <button type="button" class="pill-btn pill-btn-accent" id="btnCheatGoMateri">Buka Materi Bab ${bab}</button>
                ${lab ? `<button type="button" class="pill-btn" id="btnCheatGoLab">🧪 Buka Lab Bab ${bab}</button>` : ""}
              `}
          </div>
          <button type="button" class="pill-btn" id="btnCloseCheatModalFooter">Tutup</button>
        </div>
      </div>
    `;
  }

  function openCheatModal(bab) {
    state.cheatModalBab = bab === "master"
      ? "master"
      : Math.max(BAB_RANGE.MIN, Math.min(BAB_RANGE.MAX, Number(bab || state.activeBab || 26)));
    state.cheatModalOpen = true;
    renderCheatModal();
  }

  function closeCheatModal() {
    state.cheatModalOpen = false;
    renderCheatModal();
  }

  function renderProfileModal() {
    const backdrop = $("profileModalBackdrop");
    if (!backdrop) return;
    if (!state.profileModalOpen) {
      backdrop.hidden = true;
      backdrop.innerHTML = "";
      return;
    }
    const store = state.store;
    const activeId = store.activeId;
    const profList = Object.values(store.profiles || {});
    const canDelete = profList.length > 1;
    const activeProf = getActiveProfile();
    const allMods = getAllModules();
    const masteredBabs = allMods.filter((m) => isChapterMastered(activeProf.chapters || {}, m.num)).length;
    const kStats = activeProf.kotoba || {};
    const kotobaBabsDone = allMods.filter((m) => (kStats.chapterScores?.[`bab_${m.num}`]?.bestPct || 0) >= 80).length;
    const totalKotobaCount = getAllKotobaRaw().length;
    const kanjiBest = activeProf.kanji?.all?.bestPct != null ? `${activeProf.kanji.all.bestPct}%` : "0%";
    const totalKanjiDeck = (window.MNN_N4_KANJI || []).length;
    const finalBest = activeProf.finalExam?.bestPct != null ? `${activeProf.finalExam.bestPct}%` : "-";
    const wrongTotal = Object.values(activeProf.wrongBank || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);

    const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices?.() || [] : [];
    const jpVoices = filterJapaneseVoices(voices);
    const voiceRouterDesc = describeVoiceRouterStatus(voices, {
      baseRate: state.kaiwaRate,
      swapGender: state.kaiwaSwapGender,
      manualMaleURI: state.kaiwaMaleURI,
      manualFemaleURI: state.kaiwaFemaleURI
    });
    const buildVoiceOpts = (sel) =>
      `<option value=""${!sel ? " selected" : ""}>Otomatis (3-Layer Router)</option>` +
      jpVoices.map((v) => {
        const key = voiceKeyOf(v);
        return `<option value="${escapeHtml(key)}"${sel === key ? " selected" : ""}>${escapeHtml(v.name || key)}${v.lang ? ` (${escapeHtml(v.lang)})` : ""}</option>`;
      }).join("");

    const rowsHtml = profList
      .map((p) => {
        const isActive = p.id === activeId;
        const done = Object.keys(p.chapters || {}).filter((k) => (p.chapters[k]?.bestPct || 0) >= 80).length;
        const kCount = p.kotoba?.masteredIds?.length || 0;
        return `
          <div class="profile-row ${isActive ? "is-active" : ""}">
            <div>
              <strong>${escapeHtml(p.name)}</strong> ${isActive ? `<span class="edition-pill">Aktif</span>` : ""}
              <div class="stat-lbl">${done}/25 bab tuntas · ${kCount} kotoba hafal · Mode ${p.userMode === "perbaikan" ? "Perbaikan" : "Teman"}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${!isActive ? `<button type="button" class="pill-btn pill-btn-accent" data-switch-profile="${escapeHtml(p.id)}">Pakai</button>` : ""}
              ${canDelete && !isActive ? `<button type="button" class="pill-btn" data-delete-profile="${escapeHtml(p.id)}">Hapus</button>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    backdrop.hidden = false;
    backdrop.innerHTML = `
      <div class="modal-card">
        <div class="modal-header">
          <h2 id="profileModalTitle" style="font-size:17px;">👤 Profil N4, Audio, Emot &amp; Backup JSON (v1)</h2>
          <button type="button" class="icon-btn" id="btnCloseProfileModal" aria-label="Tutup modal Profil">✕</button>
        </div>
        <div class="modal-body" style="display:flex;flex-direction:column;gap:14px;">
          ${state.profileModalError ? `<div class="trap-box" id="profileModalError" role="alert">❌ ${escapeHtml(state.profileModalError)}</div>` : ""}
          ${state.profileModalSuccess ? `<div class="trap-box" id="profileModalSuccess">✅ ${escapeHtml(state.profileModalSuccess)}</div>` : ""}

          <section class="profile-section">
            <h3>1. Ringkasan Skor Tersimpan (${escapeHtml(activeProf.name)})</h3>
            <div class="stat-mini-grid">
              <div class="stat-mini-box">
                <span class="stat-mini-val">${masteredBabs}/25</span>
                <span class="stat-mini-lbl">Bab Tuntas (≥80%)</span>
              </div>
              <div class="stat-mini-box">
                <span class="stat-mini-val">${kotobaBabsDone}/25</span>
                <span class="stat-mini-lbl">Kotoba (${(kStats.masteredIds || []).length}/${totalKotobaCount} · 🔥${kStats.bestStreak || 0})</span>
              </div>
              <div class="stat-mini-box">
                <span class="stat-mini-val">${escapeHtml(kanjiBest)}</span>
                <span class="stat-mini-lbl">Kuis Kanji N4 (${totalKanjiDeck} huruf)</span>
              </div>
              <div class="stat-mini-box">
                <span class="stat-mini-val">${escapeHtml(finalBest)}</span>
                <span class="stat-mini-lbl">Tes Akhir · ${wrongTotal} Soal Salah</span>
              </div>
            </div>
            <div class="stat-lbl">Semua data tersimpan terisolasi di key lokal <code>mnn_n4_*</code> (aman tidak tercampur N5).</div>
          </section>

          <section class="profile-section">
            <h3>2. Kelola, Ganti, &amp; Tambah Profil Lokal</h3>
            ${rowsHtml}
            <div class="toolbar-row">
              <input type="text" id="inputRenameProfile" class="search-input" maxlength="32" value="${escapeHtml(activeProf.name)}" placeholder="Ubah nama profil aktif...">
              <button type="button" class="pill-btn" id="btnRenameProfile">✏️ Ubah Nama</button>
            </div>
            <div class="toolbar-row">
              <input type="text" id="inputNewProfileName" class="search-input" maxlength="32" placeholder="Nama profil baru (mis. Ujian Juli)">
              <select id="selectNewProfileMode" class="search-input" style="flex:0 0 auto;min-width:140px;">
                <option value="teman">Mode Teman</option>
                <option value="perbaikan">Mode Perbaikan</option>
              </select>
              <button type="button" class="pill-btn pill-btn-accent" id="btnCreateProfile">+ Tambah Profil</button>
            </div>
          </section>

          <section class="profile-section">
            <h3>3. Pengaturan Audio Jepang (🔊), Intro CD, Emot Visual, &amp; Bacaan</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${[0.75, 1.0, 1.15].map((r) => `<button type="button" class="pill-btn ${Number(state.kaiwaRate) === r ? "pill-btn-accent" : ""}" data-prof-rate="${r}">${r === 0.75 ? "🐢 0.75× Lambat" : r === 1.0 ? "🐇 1.0× Normal" : "⚡ 1.15× Cepat"}</button>`).join("")}
              <button type="button" class="pill-btn ${state.kaiwaSwapGender ? "pill-btn-warn" : ""}" id="btnProfSwapVoice">${state.kaiwaSwapGender ? "⇄ Suara Ditukar (Aktif)" : "⇄ Tukar Pria ↔ Wanita"}</button>
              <button type="button" class="pill-btn" id="btnProfTestMale1">👨🔊 Tes Pria #1</button>
              <button type="button" class="pill-btn" id="btnProfTestMale2">👨🔊 Tes Pria #2</button>
              <button type="button" class="pill-btn" id="btnProfTestFemale">👩🔊 Tes Wanita</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="pill-btn ${state.prefs.kaiwaWithIntro !== false ? "pill-btn-accent" : ""}" id="btnProfToggleIntro">🎙️ Intro CD: ${state.prefs.kaiwaWithIntro !== false ? "ON" : "OFF"}</button>
              <button type="button" class="pill-btn" id="btnProfCycleAid">📖 ${escapeHtml(READING_AID_LABELS[state.prefs.readingAid] || "Furigana")}</button>
              <span class="stat-lbl" style="margin-left:4px;">Emot Kotoba:</span>
              ${KOTOBA_EMOJI_SIZES.map((s) => `<button type="button" class="filter-chip ${getKotobaEmojiSize() === s ? "is-active" : ""}" data-prof-emoji="${s}">${s === "large" ? "😀 Gede" : s === "normal" ? "🙂 Normal" : "🚫 OFF"}</button>`).join("")}
            </div>
            <div class="voice-select-grid">
              <label class="voice-select-field">
                <span>Pilih Suara Pria (Opsional)</span>
                <select id="selProfVoiceMale" class="search-input">${buildVoiceOpts(state.kaiwaMaleURI)}</select>
              </label>
              <label class="voice-select-field">
                <span>Pilih Suara Wanita (Opsional)</span>
                <select id="selProfVoiceFemale" class="search-input">${buildVoiceOpts(state.kaiwaFemaleURI)}</select>
              </label>
            </div>
            <div class="stat-lbl">${escapeHtml(voiceRouterDesc)}</div>
          </section>

          <section class="profile-section">
            <h3>4. Backup &amp; Pulihkan (JSON v1 Tervalidasi)</h3>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="pill-btn pill-btn-accent" id="btnExportProfileJson">⬇ Unduh Backup JSON</button>
              <label class="pill-btn" style="cursor:pointer;">
                ⬆ Impor Backup JSON
                <input type="file" id="inputImportProfileJson" accept=".json,application/json" style="display:none;">
              </label>
              <button type="button" class="pill-btn ${state.profileResetArmed ? "pill-btn-warn" : ""}" id="btnResetActiveProgress">
                ${state.profileResetArmed ? "⚠️ Klik Sekali Lagi: Konfirmasi Reset 0%" : "🗑 Reset Progres Profil Ini"}
              </button>
            </div>
          </section>
        </div>
        <div class="toolbar-row" style="padding-top:10px;border-top:1px solid var(--color-border);">
          <span class="stat-lbl">Schema v1 tervalidasi sebelum diterapkan.</span>
          <button type="button" class="pill-btn" id="btnCloseProfileModalFooter">Tutup</button>
        </div>
      </div>
    `;
  }

  function openProfileModal() {
    state.profileModalError = "";
    state.profileModalSuccess = "";
    state.profileResetArmed = false;
    state.profileModalOpen = true;
    renderProfileModal();
  }

  function closeProfileModal() {
    state.profileModalOpen = false;
    state.profileResetArmed = false;
    renderProfileModal();
  }

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;

    $("cheatModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "cheatModalBackdrop" || e.target.id === "btnCloseCheatModal" || e.target.id === "btnCloseCheatModalFooter") {
        closeCheatModal();
        return;
      }
      if (e.target.id === "btnCheatSelectMaster") {
        state.cheatModalBab = "master";
        renderCheatModal();
        return;
      }
      const cheatTblBtn = e.target.closest("[data-cheat-tbl]");
      if (cheatTblBtn) {
        state.cheatMasterTableIdx = cheatTblBtn.getAttribute("data-cheat-tbl") || "all";
        renderCheatModal();
        return;
      }
      if (e.target.id === "btnCheatGoFondasi") {
        closeCheatModal();
        openView("fondasi");
        return;
      }
      if (e.target.id === "btnCheatGoMasterLab") {
        closeCheatModal();
        openView("lab");
        return;
      }
      if (e.target.id === "btnCheatGoMateri") {
        const b = state.cheatModalBab;
        closeCheatModal();
        openView("chapter", b, "materi");
        return;
      }
      if (e.target.id === "btnCheatGoLab") {
        const b = state.cheatModalBab;
        closeCheatModal();
        openView("chapter", b, "lab");
      }
    });

    $("cheatModalBackdrop")?.addEventListener("change", (e) => {
      if (e.target.id === "selectCheatBab") {
        state.cheatModalBab = e.target.value === "master" ? "master" : (Number(e.target.value) || BAB_RANGE.MIN);
        renderCheatModal();
      }
    });

    $("cheatModalBackdrop")?.addEventListener("input", (e) => {
      if (e.target.id === "inputCheatMasterSearch") {
        state.cheatMasterQuery = e.target.value;
        renderCheatModal();
        const inp = $("inputCheatMasterSearch");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      }
    });

    $("profileModalBackdrop")?.addEventListener("click", (e) => {
      const tId = e.target.closest("button")?.id || e.target.id;
      if (tId === "profileModalBackdrop" || tId === "btnCloseProfileModal" || tId === "btnCloseProfileModalFooter") {
        closeProfileModal();
        return;
      }
      const switchBtn = e.target.closest("[data-switch-profile]");
      if (switchBtn) {
        const nextId = switchBtn.getAttribute("data-switch-profile");
        if (state.store.profiles[nextId]) {
          clearFinalExamSession();
          state.quiz = null;
          state.flashSession = null;
          state.kquizSession = null;
          state.kanjiQuizSession = null;
          state.store.activeId = nextId;
          state.profileResetArmed = false;
          state.profileModalError = "";
          state.profileModalSuccess = `Beralih ke profil "${state.store.profiles[nextId].name}".`;
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
          renderSidebar();
          renderWorkspace();
          renderProfileModal();
        }
        return;
      }
      const delBtn = e.target.closest("[data-delete-profile]");
      if (delBtn && Object.keys(state.store.profiles).length > 1) {
        const delId = delBtn.getAttribute("data-delete-profile");
        if (state.store.profiles[delId]) {
          const deletedName = state.store.profiles[delId].name;
          delete state.store.profiles[delId];
          if (state.store.activeId === delId) {
            state.store.activeId = Object.keys(state.store.profiles)[0];
          }
          state.profileModalError = "";
          state.profileModalSuccess = `Profil "${deletedName}" dihapus.`;
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
          renderSidebar();
          renderWorkspace();
          renderProfileModal();
        }
        return;
      }
      const profRateBtn = e.target.closest("[data-prof-rate]");
      if (profRateBtn) {
        const r = Number(profRateBtn.getAttribute("data-prof-rate")) || 1.0;
        state.kaiwaRate = r;
        state.prefs.speechRate = r;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderProfileModal();
        if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
        return;
      }
      const profEmojiBtn = e.target.closest("[data-prof-emoji]");
      if (profEmojiBtn) {
        setKotobaEmojiSize(profEmojiBtn.getAttribute("data-prof-emoji"));
        renderProfileModal();
        return;
      }
      if (tId === "btnProfSwapVoice") {
        state.kaiwaSwapGender = !state.kaiwaSwapGender;
        state.prefs.voiceSwapGender = state.kaiwaSwapGender;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderProfileModal();
        if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
        return;
      }
      if (tId === "btnProfTestMale1") {
        speakJapanese("これは 男性[だんせい]1番[ばん]の 声[こえ]です。", { gender: "male", slot: 0 });
        return;
      }
      if (tId === "btnProfTestMale2") {
        speakJapanese("こちらは 男性[だんせい]2番[ばん]の 声[こえ]です。", { gender: "male", slot: 1 });
        return;
      }
      if (tId === "btnProfTestFemale") {
        speakJapanese("こんにちは。女性[じょせい]の 声[こえ]です。", { gender: "female", slot: 0 });
        return;
      }
      if (tId === "btnProfToggleIntro") {
        state.prefs.kaiwaWithIntro = !(state.prefs.kaiwaWithIntro !== false);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderProfileModal();
        if (state.view === "chapter" && state.chapterTab === "kaiwa") renderWorkspace();
        return;
      }
      if (tId === "btnProfCycleAid") {
        const idx = READING_AID_MODES.indexOf(state.prefs.readingAid);
        const next = READING_AID_MODES[(idx + 1) % READING_AID_MODES.length];
        state.prefs.readingAid = next;
        applyReadingAid(next);
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderProfileModal();
        renderWorkspace();
        return;
      }
      if (tId === "btnRenameProfile") {
        const inp = $("inputRenameProfile");
        const newName = (inp?.value || "").trim().slice(0, 32);
        if (!newName) {
          state.profileModalError = "Nama profil tidak boleh kosong.";
          state.profileModalSuccess = "";
          renderProfileModal();
          return;
        }
        const activeProf = getActiveProfile();
        activeProf.name = newName;
        state.profileModalError = "";
        state.profileModalSuccess = `Nama profil diubah menjadi "${newName}".`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
        return;
      }
      if (tId === "btnCreateProfile") {
        const nameEl = $("inputNewProfileName");
        const modeEl = $("selectNewProfileMode");
        const rawName = (nameEl?.value || "").trim();
        if (!rawName) {
          state.profileModalError = "Nama profil baru tidak boleh kosong.";
          state.profileModalSuccess = "";
          renderProfileModal();
          return;
        }
        const id = generateProfileId();
        const created = createEmptyProfile(id, rawName, modeEl?.value || "teman");
        state.store.profiles[id] = created;
        state.store.activeId = id;
        clearFinalExamSession();
        state.quiz = null;
        state.profileResetArmed = false;
        state.profileModalError = "";
        state.profileModalSuccess = `Profil "${created.name}" berhasil dibuat dan diaktifkan.`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
        return;
      }
      if (tId === "btnExportProfileJson") {
        const prof = getActiveProfile();
        const payload = buildProfileBackupJson(prof, state.prefs);
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `mnn-n4-backup-${prof.id}-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        state.profileModalError = "";
        state.profileModalSuccess = `Backup JSON v1 untuk "${prof.name}" diunduh.`;
        renderProfileModal();
        return;
      }
      if (tId === "btnResetActiveProgress") {
        if (!state.profileResetArmed) {
          state.profileResetArmed = true;
          state.profileModalError = "";
          state.profileModalSuccess = "Klik tombol Reset sekali lagi untuk mengonfirmasi reset progres ke 0%.";
          renderProfileModal();
        } else {
          const cur = getActiveProfile();
          state.store.profiles[cur.id] = createEmptyProfile(cur.id, cur.name, cur.userMode);
          state.profileResetArmed = false;
          clearFinalExamSession();
          state.quiz = null;
          state.flashSession = null;
          state.kquizSession = null;
          state.kanjiQuizSession = null;
          state.dokkaiSession = null;
          state.profileModalError = "";
          state.profileModalSuccess = `Progres "${cur.name}" telah di-reset bersih ke 0%.`;
          showQuotaBanner(persistProfileStore(window.localStorage, state.store));
          renderSidebar();
          renderWorkspace();
          renderProfileModal();
        }
      }
    });

    $("profileModalBackdrop")?.addEventListener("change", async (e) => {
      if (e.target.id === "selProfVoiceMale") {
        state.kaiwaMaleURI = e.target.value;
        state.prefs.voiceMaleURI = e.target.value;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderProfileModal();
        if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
        return;
      }
      if (e.target.id === "selProfVoiceFemale") {
        state.kaiwaFemaleURI = e.target.value;
        state.prefs.voiceFemaleURI = e.target.value;
        showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        renderProfileModal();
        if (state.view === "chapter" && (state.chapterTab === "kaiwa" || state.chapterTab === "choukai")) renderWorkspace();
        return;
      }
      if (e.target.id !== "inputImportProfileJson") return;
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const validated = validateImportPayload(parsed);
        if (!validated.ok) {
          state.profileModalError = validated.error || "File backup JSON tidak valid.";
          state.profileModalSuccess = "";
          renderProfileModal();
          return;
        }
        const imported = validated.profile;
        const newId = imported.id && !state.store.profiles[imported.id] ? imported.id : generateProfileId();
        imported.id = newId;
        state.store.profiles[newId] = imported;
        state.store.activeId = newId;
        if (validated.prefs) {
          state.prefs = validated.prefs;
          state.kaiwaRate = Number(state.prefs.speechRate) || 1.0;
          state.kaiwaSwapGender = Boolean(state.prefs.voiceSwapGender);
          state.kaiwaMaleURI = state.prefs.voiceMaleURI || "";
          state.kaiwaFemaleURI = state.prefs.voiceFemaleURI || "";
          applyReadingAid(state.prefs.readingAid);
          applyLegacyEditionToggle(state.prefs.includeLegacyEdition);
          showQuotaBanner(persistPrefs(window.localStorage, state.prefs));
        }
        clearFinalExamSession();
        state.quiz = null;
        state.profileResetArmed = false;
        state.profileModalError = "";
        state.profileModalSuccess = `Profil "${imported.name}" berhasil diimpor dari Backup JSON v1.`;
        showQuotaBanner(persistProfileStore(window.localStorage, state.store));
        renderSidebar();
        renderWorkspace();
        renderProfileModal();
      } catch {
        state.profileModalError = "Gagal membaca JSON: pastikan file berformat JSON v1 yang utuh.";
        state.profileModalSuccess = "";
        renderProfileModal();
      }
    });
  }

  return {
    renderCheatModal,
    openCheatModal,
    closeCheatModal,
    renderProfileModal,
    openProfileModal,
    closeProfileModal,
    bindEvents
  };
}
