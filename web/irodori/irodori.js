/* Irodori A2 (初級 1 & 2) — Shell Engine Mandiri
 * Storage terisolasi: mnn_n4_irodori_a2_v1 (zero mutation ke data Minna N4).
 * Mendukung 2 jilid (S1: 69 Can-do, S2: 78 Can-do = 147), lazy-load S2,
 * 4 mode baca (Furigana / Kanji Only / Kana Murni / Romaji), 7 tab bab,
 * Uji Can-do tanpa hint, Kotoba Studio, Buku Saku 4 tab, Statistik & Backup JSON.
 */
(function () {
  "use strict";

  var THEME_KEY = "mnn_n4_theme_mode_v1";
  var TAB_META = [
    { id: "cando", label: "✅ Can-do" },
    { id: "vocab", label: "📚 ことば" },
    { id: "dialog", label: "💬 Dialog & Frasa" },
    { id: "cards", label: "🪪 Kartu Situasi" },
    { id: "grammar", label: "📘 文法ノート" },
    { id: "tips", label: "🇯🇵 生活 TIPS" },
    { id: "quiz", label: "🎯 Kuis" }
  ];
  var POCKET_TABS = [
    { id: "emergency", label: "🆘 Frasa Darurat" },
    { id: "numbers", label: "🔢 Angka & Hitungan" },
    { id: "signs", label: "🪧 Papan & Rambu" },
    { id: "tasks", label: "✍️ Simulasi Praktik" }
  ];
  var AID_LABELS = {
    furigana: "あ Furigana",
    kanji_only: "漢 Kanji",
    kana_only: "かな Kana",
    romaji: "Ab Romaji"
  };
  var CANDO_LEVELS = [
    { level: 0, label: "Belum" },
    { level: 1, label: "☆ Bantuan" },
    { level: 2, label: "☆☆ Hampir" },
    { level: 3, label: "☆☆☆ Mandiri" }
  ];

  var META = window.MNN_IRODORI_A2_META || { volumes: { s1: { topics: [], lessons: [], candos: [] }, s2: { topics: [], lessons: [], candos: [] } } };
  var POCKET = window.MNN_IRODORI_A2_POCKET || { emergencyPhrases: [], numbersAndCounters: [], signboardGlossary: [], miniTasks: [] };
  var EMOJI = window.MNN_IRODORI_A2_EMOJI || null;
  var AUDIO = window.MNN_IRODORI_AUDIO || null;
  var T = window.MNN_IRODORI_TOOLS || null;
  var STORAGE_KEY = (T && T.STORAGE_KEY) || "mnn_n4_irodori_a2_v1";

  var state = {
    theme: "dark",
    store: null,
    view: "map", // "map" | "lesson" | "pocket" | "stats" | "cando_test" | "quiz_hub" | "drill"
    lessonNum: 1,
    lessonTab: "cando",
    pocketTab: "emergency",
    waveFilter: "all",
    vocabView: "grid", // "grid" | "table" | "flash"
    vocabFilter: "all", // "all" | "unmastered" | "word" | "statement"
    vocabSearchQuery: "",
    vocabSearchDir: "all",
    vocabFlashIdx: 0,
    vocabFlashFlipped: false,
    globalSearchQuery: "",
    globalSearchDir: "all",
    globalSearchShowAll: false,
    quizSession: null,
    quizHub: null,
    drillSession: null,
    drillInputMode: "type", // "type" | "blocks"
    candoTest: null,
    showHint: false,
    showExplain: false,
    backupMsg: "",
    backupErr: false,
    s2Loading: false,
    s2Loaded: false,
    s2LoadError: false,
    s2LoadPromise: null,
    deferredPrompt: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(v) {
    return T ? T.escapeHtml(v) : String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c];
    });
  }

  function jp(raw) {
    return T ? T.renderJpByAid(raw, state.store.readingAid) : esc(raw);
  }

  function activeVol() {
    return state.store && state.store.activeVolume === "s2" ? "s2" : "s1";
  }

  function getVolMeta(volId) {
    var v = volId || activeVol();
    return (META.volumes && META.volumes[v]) || { id: v, shortLabel: v, title: v, subtitle: "", candoTotal: 0, topics: [], lessons: [], candos: [] };
  }

  function getVolStore(volId) {
    var v = volId || activeVol();
    return state.store.volumes[v];
  }

  function getLessonData(volId, num) {
    var all = window.MNN_IRODORI_A2_LESSONS || {};
    return (all[volId] && all[volId][String(num)]) || null;
  }

  function getVocabData(volId, num) {
    var all = window.MNN_IRODORI_A2_VOCAB || {};
    return (all[volId] && all[volId][String(num)]) || null;
  }

  function getCandoTest(volId, no) {
    var all = window.MNN_IRODORI_A2_CANDO_TESTS || {};
    return (all[volId] && all[volId][String(no)]) || null;
  }

  function loadTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_KEY);
      return saved === "light" ? "light" : "dark";
    } catch (e) {
      return "dark";
    }
  }

  function applyTheme(next) {
    state.theme = next === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    var meta = document.querySelector && document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#141923" : "#f6f4ef");
    var btn = $("btnIrodoriTheme");
    if (btn) {
      btn.textContent = state.theme === "dark" ? "🌙 Gelap" : "☀️ Terang";
      btn.setAttribute("aria-pressed", String(state.theme === "dark"));
    }
    try { window.localStorage.setItem(THEME_KEY, state.theme); } catch (e) {}
  }

  function loadStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return T ? T.normalizeStore(parsed) : parsed;
    } catch (e) {
      return T.normalizeStore(null);
    }
  }

  function saveStore() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.store));
    } catch (e) {}
  }

  function syncTopChrome() {
    var aid = state.store.readingAid || "furigana";
    document.body.setAttribute("data-reading-aid", aid);
    document.body.classList.toggle("hide-romaji", !state.store.showRomaji && aid !== "romaji");

    var btnAid = $("btnIrodoriReadingAid");
    if (btnAid) btnAid.textContent = AID_LABELS[aid] || AID_LABELS.furigana;
    var btnRate = $("btnIrodoriRate");
    if (btnRate) {
      btnRate.textContent = state.store.speechRate === 0.75 ? "0.75×" : "1.0×";
      btnRate.setAttribute("aria-pressed", String(state.store.speechRate === 0.75));
    }
    var btnRom = $("btnIrodoriRomaji");
    if (btnRom) {
      btnRom.textContent = state.store.showRomaji ? "R: ON" : "R: OFF";
      btnRom.setAttribute("aria-pressed", String(state.store.showRomaji));
    }
    var sub = $("irHeaderSub");
    if (sub) {
      var comb = T.summarizeCombinedA2Stats(state.store, META);
      sub.textContent = "Hidup & Kerja · " + comb.totalMandiri + "/" + comb.totalCandos + " Mandiri · " + comb.totalVerified + " Teruji";
    }
  }

  function getAssetVersionQuery() {
    if (!document.querySelector) return "";
    var el =
      document.querySelector('script[src*="irodori.js?v="]') ||
      document.querySelector('script[src*="irodori-meta.js?v="]');
    if (!el || !el.getAttribute) return "";
    var src = el.getAttribute("src") || "";
    var m = src.match(/\?v=([A-Za-z0-9._-]+)/);
    return m ? "?v=" + m[1] : "";
  }

  function loadScriptSequentially(urls) {
    var verQ = getAssetVersionQuery();
    var idx = 0;
    var failedCount = 0;
    return new Promise(function (resolve) {
      function next() {
        if (idx >= urls.length) {
          resolve({ ok: failedCount === 0, failedCount: failedCount });
          return;
        }
        var rawSrc = urls[idx++];
        var src = verQ && rawSrc.indexOf("?") < 0 ? rawSrc + verQ : rawSrc;
        var s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.onload = next;
        s.onerror = function () {
          failedCount += 1;
          next();
        };
        if (document.body) document.body.appendChild(s);
        else resolve({ ok: false, failedCount: urls.length - idx + 1 });
      }
      next();
    });
  }

  function ensureVolumeLoaded(volId) {
    if (volId !== "s2") return Promise.resolve(true);
    var scripts = window.MNN_IRODORI_A2_S2_SCRIPTS || [];
    if (!scripts.length || state.s2Loaded) return Promise.resolve(true);
    if (state.s2LoadPromise) return state.s2LoadPromise;
    state.s2Loading = true;
    state.s2LoadError = false;
    renderCurrentView();
    state.s2LoadPromise = loadScriptSequentially(scripts).then(function (res) {
      state.s2Loading = false;
      state.s2LoadPromise = null;
      if (res && res.ok) {
        state.s2Loaded = true;
        state.s2LoadError = false;
      } else {
        state.s2Loaded = false;
        state.s2LoadError = true;
      }
      renderCurrentView();
      return Boolean(res && res.ok);
    });
    return state.s2LoadPromise;
  }

  function renderAudioBannerInner() {
    if (!AUDIO) return "";
    var st = AUDIO.assessSupport();
    if (st.level === "ok") return "";
    return '<div class="ir-banner" role="status">⚠️ ' + esc(st.message) + "</div>";
  }

  function renderAudioBanner() {
    return '<div id="irAudioBannerSlot">' + renderAudioBannerInner() + "</div>";
  }

  function refreshAudioBannerInPlace() {
    var slot = $("irAudioBannerSlot");
    if (slot) slot.innerHTML = renderAudioBannerInner();
  }

  function renderS2LoadErrorBanner() {
    if (!state.s2LoadError || activeVol() !== "s2") return "";
    return (
      '<div class="ir-banner" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;background:var(--ir-err-bg);border-color:var(--ir-err-border);color:var(--ir-err);">' +
      '<span>⚠️ Sebagian materi Shokyuu 2 gagal dimuat (periksa koneksi atau cache offline).</span>' +
      '<button type="button" class="ir-btn ir-btn-primary" id="btnIrRetryS2">🔁 Coba Muat Ulang Shokyuu 2</button>' +
      '</div>'
    );
  }

  function renderVolumeSwitcher() {
    var comb = T.summarizeCombinedA2Stats(state.store, META);
    var v = activeVol();
    return (
      '<div class="ir-vol-switcher" role="tablist" aria-label="Pilih Jilid Irodori A2">' +
      '<button type="button" class="ir-vol-btn ' + (v === "s1" ? "is-active" : "") + '" data-ir-vol="s1" role="tab" aria-selected="' + (v === "s1") + '">' +
      '<strong>📘 初級 1 · Shokyuu 1</strong>' +
      '<span>9 Topik · 18 Bab · ' + comb.s1.mandiri + '/' + comb.s1.total + ' Mandiri · ' + comb.s1.verified + ' Teruji</span>' +
      '</button>' +
      '<button type="button" class="ir-vol-btn ' + (v === "s2" ? "is-active" : "") + '" data-ir-vol="s2" role="tab" aria-selected="' + (v === "s2") + '">' +
      '<strong>📗 初級 2 · Shokyuu 2</strong>' +
      '<span>9 Topik · 18 Bab · ' + comb.s2.mandiri + '/' + comb.s2.total + ' Mandiri · ' + comb.s2.verified + ' Teruji</span>' +
      '</button>' +
      '</div>'
    );
  }

  function renderMapView() {
    var vol = activeVol();
    var vm = getVolMeta(vol);
    var vs = getVolStore(vol);
    var comb = T.summarizeCombinedA2Stats(state.store, META);
    var vStats = comb[vol];
    var pct = vStats.total ? Math.round((vStats.mandiri / vStats.total) * 100) : 0;

    var topicsHtml = (vm.topics || []).filter(function (t) {
      return state.waveFilter === "all" || String(t.wave) === String(state.waveFilter);
    }).map(function (t) {
      var lessonsInTopic = (vm.lessons || []).filter(function (l) { return l.topicId === t.id; });
      var cardsHtml = lessonsInTopic.map(function (l) {
        var mandiri = (l.candoIds || []).filter(function (no) { return T.getCandoLevel(vs, no) === 3; }).length;
        var verified = (l.candoIds || []).filter(function (no) { return Boolean(T.getCandoVerified(vs, no)); }).length;
        var hasContent = Boolean(getLessonData(vol, l.num));
        var icon = EMOJI ? EMOJI.getLessonEmoji(vol, l.num) : "💬";
        return (
          '<article class="ir-lesson-card">' +
          '<div class="ir-row-between">' +
          '<span class="ir-pill">' + icon + ' Bab ' + l.num + ' · G' + l.wave + '</span>' +
          '<span class="ir-pill ' + (verified === l.candoIds.length && l.candoIds.length ? "ir-pill-ok" : "") + '">' + mandiri + '/' + l.candoIds.length + ' · ✅' + verified + '</span>' +
          '</div>' +
          '<h3 class="jp">' + jp(l.titleJp) + '</h3>' +
          '<div class="ir-romaji">' + esc(l.titleRomaji) + '</div>' +
          '<p><strong>' + esc(l.titleId) + '</strong> — ' + esc(l.themeId) + '</p>' +
          '<div class="ir-row-between" style="margin-top:auto;">' +
          '<span style="font-size:11.5px;color:var(--ir-muted);">' + (hasContent ? "Materi lengkap siap" : "Target Can-do siap") + '</span>' +
          '<a class="ir-btn ir-btn-accent" href="#/bab/' + vol + '/' + l.num + '">Buka Bab ' + l.num + ' →</a>' +
          '</div>' +
          '</article>'
        );
      }).join("");

      return (
        '<section class="ir-topic-block">' +
        '<div class="ir-topic-head">' +
        '<div>' +
        '<span class="ir-pill">Topik ' + t.num + ' · Gelombang ' + t.wave + '</span>' +
        '<h2 style="margin-top:6px;">' + esc(t.icon) + ' <span class="jp">' + jp(t.titleJp) + '</span> — ' + esc(t.titleId) + '</h2>' +
        '<div class="ir-romaji">' + esc(t.titleRomaji) + ' · ' + esc(t.titleEn) + '</div>' +
        '</div>' +
        '</div>' +
        '<div class="ir-lesson-grid">' + cardsHtml + '</div>' +
        '</section>'
      );
    }).join("");

    return (
      renderAudioBanner() +
      '<section class="ir-hero">' +
      '<div class="ir-pill-row">' +
      '<span class="ir-pill">IRODORI A2 · JALUR PENDAMPING N4</span>' +
      '<span class="ir-pill ir-pill-ok">Total A2: ' + comb.totalMandiri + '/' + comb.totalCandos + ' Mandiri · ' + comb.totalVerified + ' Teruji</span>' +
      '</div>' +
      '<h1>' + esc(vm.shortLabel) + ' — <span class="jp">' + jp(vm.badge) + '</span></h1>' +
      '<p>Fokus praktik hidup &amp; kerja nyata di Jepang (berbasis <em>Can-do</em> resmi Japan Foundation). Gunakan tombol mode baca di atas untuk beralih antara Furigana, Kanji Only, Kana Murni, dan Romaji.</p>' +
      renderVolumeSwitcher() +
      '<div class="ir-stat-grid">' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + vStats.mandiri + '/' + vStats.total + '</span><span class="ir-stat-lbl">☆☆☆ Mandiri (' + pct + '%)</span></div>' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + vStats.verified + '/' + vStats.total + '</span><span class="ir-stat-lbl">✅ Lulus Uji Tanpa Hint</span></div>' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + vStats.vocabMastered + '</span><span class="ir-stat-lbl">📚 Kosakata Hafal</span></div>' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + vStats.quizDone + '/18</span><span class="ir-stat-lbl">🎯 Kuis Bab Selesai</span></div>' +
      '</div>' +
      '<div class="ir-progress" aria-label="Progres jilid"><div style="width:' + pct + '%"></div></div>' +
      '<div class="ir-hub-strip">' +
      ["all", "1", "2", "3"].map(function (w) {
        var lbl = w === "all" ? "Semua Topik" : "Gelombang " + w;
        return '<button type="button" class="ir-tab-btn ' + (state.waveFilter === w ? "is-active" : "") + '" data-ir-wave="' + w + '">' + lbl + '</button>';
      }).join("") +
      '<a class="ir-btn ir-btn-accent" href="#/quiz-hub">🧩 Kuis Gabungan</a>' +
      '<a class="ir-btn ir-btn-accent" href="#/drill">⌨️ Latihan Ketik</a>' +
      '<a class="ir-btn ir-btn-accent" href="#/pocket">⚡ Buku Saku 4 Tab</a>' +
      '<a class="ir-btn ir-btn-ghost" href="#/stats">📊 Statistik &amp; Achievement</a>' +
      '</div>' +
      '</section>' +
      '<section class="ir-card ir-gkb-panel" aria-label="Global Search Kotoba Irodori A2">' +
      '<div class="ir-row-between" style="flex-wrap:wrap;gap:8px;">' +
      '<div><strong>🔍 Global Search Kotoba &amp; Ungkapan Irodori A2</strong>' +
      '<div class="ir-gkb-sub">Cari cepat di seluruh <strong>Shokyuu 1' + (state.s2Loaded ? " &amp; Shokyuu 2" : "") + '</strong> dengan filter arah pencarian.</div></div>' +
      '<div class="ir-toolbar-group" role="group" aria-label="Arah pencarian kotoba">' +
      (!state.s2Loaded ? '<button type="button" class="ir-lvl-btn ir-btn-s2-load" id="btnIrLoadS2ForSearch">📗 + Muat &amp; Cari Shokyuu 2</button>' : '') +
      [["all", "Semua"], ["jp-id", "JP → ID"], ["id-jp", "ID → JP"]].map(function (d) {
        return '<button type="button" class="ir-lvl-btn ' + (state.globalSearchDir === d[0] ? "is-active" : "") + '" data-ir-gkdir="' + d[0] + '">' + d[1] + '</button>';
      }).join("") +
      '</div></div>' +
      '<div class="ir-gkb-input-wrap">' +
      '<input type="search" class="ir-gkb-input" id="irGlobalKotobaInput" value="' + esc(state.globalSearchQuery) + '" placeholder="🔍 Cari kanji, kana, romaji, atau arti Indonesia…" aria-label="Cari global kotoba Irodori A2">' +
      '<button type="button" class="ir-gkb-clear" id="btnIrGlobalKotobaClear" title="Hapus pencarian" ' + (state.globalSearchQuery ? "" : "hidden") + '>×</button>' +
      '</div>' +
      '<div id="irGlobalKotobaResults">' + renderGlobalKotobaResultsHtml() + '</div>' +
      '</section>' +
      (state.s2Loading ? '<div class="ir-card"><p>Memuat data Shokyuu 2...</p></div>' : renderS2LoadErrorBanner() + topicsHtml)
    );
  }

  function getAllIrodoriA2GlobalPool() {
    var all = window.MNN_IRODORI_A2_VOCAB || {};
    var vols = state.s2Loaded ? ["s1", "s2"] : (all.s2 && Object.keys(all.s2).length ? ["s1", "s2"] : ["s1"]);
    var out = [];
    vols.forEach(function (v) {
      var vObj = all[v];
      if (!vObj) return;
      for (var bab = 1; bab <= 18; bab++) {
        var groups = Array.isArray(vObj[bab]) ? vObj[bab] : [];
        groups.forEach(function (g, gi) {
          (g.items || []).forEach(function (it, ii) {
            if (!it || !it.jp) return;
            out.push({
              uid: "ir-a2-" + v + "-" + bab + "-" + gi + "-" + ii,
              vol: v,
              babNum: bab,
              jp: String(it.jp),
              romaji: String(it.romaji || ""),
              id: String(it.id || ""),
              audio: String(it.audio || it.jp),
              emoji: String(it.emoji || ""),
              kindLabel: it.kind === "statement" ? "Ungkapan" : "Kata",
              group: String(g.group || "")
            });
          });
        });
      }
    });
    return out;
  }

  function renderGlobalKotobaResultsHtml() {
    var q = String(state.globalSearchQuery || "").trim();
    if (!q || !T || typeof T.searchIrodoriKotoba !== "function") return "";
    var dir = T.sanitizeSearchDir(state.globalSearchDir);
    var res = T.searchIrodoriKotoba(getAllIrodoriA2GlobalPool(), q, {
      dir: dir,
      limit: state.globalSearchShowAll ? 0 : 20
    });
    if (!res.total) {
      var dLbl = dir === "jp-id" ? "JP → ID" : (dir === "id-jp" ? "ID → JP" : "Semua");
      return '<div class="ir-gkb-empty">Tidak ditemukan hasil untuk "<strong>' + esc(q) + '</strong>" (' + esc(dLbl) + ').' +
        (!state.s2Loaded ? ' Coba tekan <strong>+ Muat &amp; Cari Shokyuu 2</strong> di atas.' : '') + '</div>';
    }
    var cards = res.results.map(function (it) {
      var volLbl = it.vol === "s2" ? "A2-2" : "A2-1";
      var babPad = String(it.babNum).padStart(2, "0");
      return (
        '<article class="ir-gkb-card">' +
        '<div class="ir-row-between" style="gap:6px;flex-wrap:wrap;">' +
        '<span class="ir-pill ir-pill-a2">🎨 ' + volLbl + ' · Bab ' + babPad + '</span>' +
        '<span class="ir-pill">' + esc(it.kindLabel) + '</span>' +
        '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(it.audio || it.jp) + '" aria-label="Dengar audio" style="margin-left:auto;">🔊</button>' +
        '</div>' +
        '<div class="jp ir-gkb-jp">' + (it.emoji ? esc(it.emoji) + ' ' : '') + jp(it.jp) + '</div>' +
        (it.romaji ? '<div class="ir-romaji">' + esc(it.romaji) + '</div>' : '') +
        '<div class="ir-gkb-id">' + esc(it.id) + '</div>' +
        '<div class="ir-gkb-actions">' +
        '<a class="ir-btn ir-btn-ghost" href="#/bab/' + it.vol + '/' + it.babNum + '/vocab">Buka Bab ' + it.babNum + ' →</a>' +
        '<a class="ir-btn ir-btn-accent" href="#/bab/' + it.vol + '/' + it.babNum + '/vocab/flash">🃏 Flashcard</a>' +
        '</div></article>'
      );
    }).join("");
    var moreHtml = res.hasMore && !state.globalSearchShowAll
      ? '<div style="text-align:center;margin-top:8px;"><button type="button" class="ir-btn ir-btn-ghost" id="btnIrGkShowAll">Tampilkan semua (' + res.total + ' hasil)</button></div>'
      : "";
    return '<div class="ir-gkb-meta">Ditemukan <strong>' + res.total + '</strong> hasil' + (state.s2Loaded ? " (Shokyuu 1 &amp; 2)" : " (Shokyuu 1)") + '</div>' +
      '<div class="ir-gkb-grid">' + cards + '</div>' + moreHtml;
  }

  function updateGlobalKotobaResultsDom() {
    var box = $("irGlobalKotobaResults");
    if (box) box.innerHTML = renderGlobalKotobaResultsHtml();
    var clr = $("btnIrGlobalKotobaClear");
    if (clr) clr.hidden = !state.globalSearchQuery;
  }

  function renderLessonPlaceholder(lesson, tabLabel) {
    return (
      '<div class="ir-placeholder">' +
      '<strong>' + esc(tabLabel) + ' — Bab ' + lesson.num + ' (' + esc(getVolMeta().shortLabel) + ')</strong><br>' +
      'Materi lengkap bagian ini sedang disiapkan pada gelombang berikutnya. Daftar target <strong>✅ Can-do</strong> bab ini sudah aktif 100% dan bisa ditandai mandiri.' +
      '</div>'
    );
  }

  function buildHintHtml(item, kind) {
    if (kind === "type") {
      var pureKana = T.stripToPureKana(item.answer || "").replace(/[\s　。、,.!?！？「」『』]/g, "");
      var chars = Array.from(pureKana);
      var showN = Math.min(3, Math.max(1, Math.floor(chars.length / 3)));
      var prefix = chars.slice(0, showN).join("");
      var romWord = String(item.answerRomaji || "").trim().split(/\s+/)[0] || "";
      var romHint = romWord ? " · Romaji awal: <strong>" + esc(romWord.slice(0, Math.min(4, romWord.length))) + "…</strong>" : "";
      return 'Awalan: <strong class="jp">「' + esc(prefix) + '…」</strong> (' + chars.length + ' huruf)' + romHint;
    }
    if (item && item.audio) {
      return 'Transkrip audio: <strong class="jp">「' + esc(item.audio) + '」</strong>';
    }
    var babCue = item && item.bab ? " (materi Bab " + esc(item.bab) + ")" : "";
    return "Perhatikan kata kunci pada kalimat soal dan sesuaikan dengan konteks situasinya" + babCue + ".";
  }

  function renderHintControls(item, kind) {
    return (
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0;">' +
      '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrToggleHint">' + (state.showHint ? "🙈 Tutup Petunjuk" : "💡 Petunjuk") + '</button>' +
      '</div>' +
      (state.showHint ? '<div class="ir-hint-box" role="note">💡 ' + buildHintHtml(item, kind) + '</div>' : "")
    );
  }

  function renderExplainPanel(opts) {
    var ok = Boolean(opts.ok);
    var statusBg = ok ? "var(--ir-ok-bg)" : "var(--ir-err-bg)";
    var statusBorder = ok ? "var(--ir-ok-border)" : "var(--ir-err-border)";
    var statusColor = ok ? "var(--ir-ok)" : "var(--ir-err)";
    return (
      '<div class="ir-banner" style="margin-top:10px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;background:' + statusBg + ';border-color:' + statusBorder + ';color:' + statusColor + ';">' +
      '<span>' + (ok ? "✅ Benar!" : "❌ Belum tepat.") + '</span>' +
      '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrToggleExplain">' + (state.showExplain ? "📖 Sembunyikan Pembahasan" : "📖 Lihat Pembahasan") + '</button>' +
      '</div>' +
      (state.showExplain
        ? '<div class="ir-explain-box">' +
          '<div><strong>Jawaban Benar:</strong> <span class="jp">' + opts.correctHtml + '</span></div>' +
          (opts.audio ? '<div><strong>Transkrip Audio:</strong> <span class="jp">' + esc(opts.audio) + '</span></div>' : "") +
          (opts.explain ? '<div><strong>Pembahasan:</strong> ' + jp(opts.explain) + '</div>' : "") +
          '</div>'
        : "")
    );
  }

  function renderLessonTabBody(lesson, vol) {
    var vs = getVolStore(vol);
    var data = getLessonData(vol, lesson.num);
    var vocab = getVocabData(vol, lesson.num);

    if (state.lessonTab === "cando") {
      var candos = (getVolMeta(vol).candos || []).filter(function (c) { return c.lesson === lesson.num; });
      return (
        '<div class="ir-cando-list">' +
        candos.map(function (c) {
          var lvl = T.getCandoLevel(vs, c.no);
          var ver = T.getCandoVerified(vs, c.no);
          var hasTest = Boolean(getCandoTest(vol, c.no));
          return (
            '<article class="ir-cando-card ' + (ver ? "is-verified" : "") + '">' +
            '<div class="ir-cando-head">' +
            '<div>' +
            '<div class="ir-pill-row">' +
            '<span class="ir-pill">Can-do ' + esc(c.no) + '</span>' +
            (ver ? '<span class="ir-pill ir-pill-ok">✅ Teruji' + (ver.score ? " (" + esc(ver.score) + ")" : "") + '</span>' : "") +
            '</div>' +
            '<div style="font-size:13px;font-weight:700;margin-top:6px;" class="jp">' + jp(c.activityTitleJp || "") + '</div>' +
            '<div style="font-size:15px;margin-top:3px;" class="jp">' + jp(c.titleJp) + '</div>' +
            '<div class="ir-romaji">' + esc(c.titleRomaji) + '</div>' +
            '<p style="margin:6px 0 0;font-size:13.5px;color:var(--ir-muted);">' + esc(c.descId) + '</p>' +
            '</div>' +
            '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(c.audio || c.titleJp) + '">🔊</button>' +
            '</div>' +
            '<div class="ir-row-between">' +
            '<div class="ir-level-row">' +
            CANDO_LEVELS.map(function (lv) {
              return '<button type="button" class="ir-lvl-btn ' + (lvl === lv.level ? "is-active" : "") + '" data-ir-clvl="' + esc(c.no) + '" data-ir-lvl="' + lv.level + '">' + esc(lv.label) + '</button>';
            }).join("") +
            '</div>' +
            (hasTest
              ? '<a class="ir-btn ir-btn-primary" href="#/cando/' + vol + '/' + esc(c.no) + '">🧪 Uji Tanpa Hint</a>'
              : '<span style="font-size:11.5px;color:var(--ir-muted);">Uji menyusul di gelombang konten</span>') +
            '</div>' +
            '</article>'
          );
        }).join("") +
        '</div>'
      );
    }

    if (state.lessonTab === "vocab") {
      if (!Array.isArray(vocab) || !vocab.length) return renderLessonPlaceholder(lesson, "📚 ことば (Kotoba Studio)");
      var flatAll = [];
      vocab.forEach(function (grp) {
        (grp.items || []).forEach(function (it, i) {
          var vid = vol + "-b" + lesson.num + "-" + (grp.group || "g") + "-" + i;
          flatAll.push({
            vid: vid,
            group: grp.group || "Kosakata",
            item: it,
            done: (vs.vocabMastered || []).indexOf(vid) >= 0
          });
        });
      });
      var masteredCount = flatAll.filter(function (x) { return x.done; }).length;
      var filtered = flatAll.filter(function (x) {
        if (state.vocabFilter === "unmastered") return !x.done;
        if (state.vocabFilter === "word") return x.item.kind === "word";
        if (state.vocabFilter === "statement") return x.item.kind === "statement";
        return true;
      });
      var vsQ = String(state.vocabSearchQuery || "").trim();
      if (vsQ && T && typeof T.searchIrodoriKotoba === "function") {
        filtered = T.searchIrodoriKotoba(filtered, vsQ, { dir: state.vocabSearchDir, limit: 0 }).results;
      }
      var toolbarHtml =
        '<div class="ir-toolbar">' +
        '<div class="ir-toolbar-group" role="group" aria-label="Tampilan Kotoba">' +
        [["grid", "🗂️ Grid"], ["table", "📋 Tabel"], ["flash", "🃏 1-Kartu"]].map(function (vw) {
          return '<button type="button" class="ir-tab-btn ' + (state.vocabView === vw[0] ? "is-active" : "") + '" data-ir-vview="' + vw[0] + '">' + vw[1] + '</button>';
        }).join("") +
        '</div>' +
        '<div class="ir-toolbar-group" role="group" aria-label="Filter Kotoba">' +
        [["all", "Semua"], ["unmastered", "Belum Hafal"], ["word", "Kata"], ["statement", "Ungkapan"]].map(function (fl) {
          return '<button type="button" class="ir-lvl-btn ' + (state.vocabFilter === fl[0] ? "is-active" : "") + '" data-ir-vfilter="' + fl[0] + '">' + fl[1] + '</button>';
        }).join("") +
        '<span class="ir-pill ir-pill-ok">' + masteredCount + '/' + flatAll.length + ' Hafal</span>' +
        '</div>' +
        '</div>' +
        '<div class="ir-gkb-studio-row">' +
        '<input type="search" class="ir-gkb-input" id="irVocabStudioSearch" value="' + esc(state.vocabSearchQuery) + '" placeholder="🔍 Cari kosakata bab ini (JP / romaji / arti)…" aria-label="Cari kosakata bab">' +
        '<div class="ir-toolbar-group" role="group" aria-label="Arah pencarian kosakata bab">' +
        [["all", "Semua"], ["jp-id", "JP → ID"], ["id-jp", "ID → JP"]].map(function (d) {
          return '<button type="button" class="ir-lvl-btn ' + (state.vocabSearchDir === d[0] ? "is-active" : "") + '" data-ir-vsdir="' + d[0] + '">' + d[1] + '</button>';
        }).join("") +
        '</div></div>';

      if (!filtered.length) {
        return toolbarHtml + '<div class="ir-placeholder">Tidak ada item yang cocok dengan filter ini. Pilih <strong>Semua</strong> untuk melihat seluruh kosakata bab.</div>';
      }

      if (state.vocabView === "table") {
        return (
          toolbarHtml +
          '<div class="ir-table-wrap"><table class="ir-table">' +
          '<thead><tr><th>Jepang</th><th>Romaji</th><th>Arti</th><th>Aksi</th></tr></thead><tbody>' +
          filtered.map(function (x) {
            return (
              '<tr class="' + (x.done ? "is-unlocked" : "") + '">' +
              '<td class="jp"><strong>' + esc(x.item.emoji || "") + ' ' + jp(x.item.jp) + '</strong></td>' +
              '<td>' + esc(x.item.romaji || "") + '</td>' +
              '<td>' + esc(x.item.id || "") + '</td>' +
              '<td><div style="display:flex;gap:4px;">' +
              '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(x.item.audio || x.item.jp) + '">🔊</button>' +
              '<button type="button" class="ir-btn ' + (x.done ? "ir-btn-accent" : "ir-btn-ghost") + '" data-ir-vmark="' + esc(x.vid) + '">' + (x.done ? "✓" : "Hafal") + '</button>' +
              '</div></td></tr>'
            );
          }).join("") +
          '</tbody></table></div>'
        );
      }

      if (state.vocabView === "flash") {
        var fIdx = Math.max(0, Math.min(filtered.length - 1, state.vocabFlashIdx || 0));
        state.vocabFlashIdx = fIdx;
        var cur = filtered[fIdx];
        return (
          toolbarHtml +
          '<article class="ir-flash-card">' +
          '<div class="ir-row-between"><span class="ir-pill">' + esc(cur.group) + '</span><span class="ir-pill">' + (fIdx + 1) + ' / ' + filtered.length + '</span></div>' +
          '<div class="ir-flash-emoji">' + esc(cur.item.emoji || "📚") + '</div>' +
          '<div class="ir-flash-jp jp">' + jp(cur.item.jp) + '</div>' +
          '<div><button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(cur.item.audio || cur.item.jp) + '">🔊 Dengar</button></div>' +
          (state.vocabFlashFlipped
            ? '<div class="ir-flash-back"><div class="ir-romaji" style="display:block;font-size:14px;color:var(--ir-ink);font-weight:600;">' + esc(cur.item.romaji || "") + '</div><div style="font-size:16px;font-weight:700;margin-top:4px;">' + esc(cur.item.id || "") + '</div></div>'
            : '') +
          '<div><button type="button" class="ir-btn ir-btn-primary" id="btnIrFlashFlip">' + (state.vocabFlashFlipped ? "🙈 Tutup Jawaban" : "👀 Balik Kartu") + '</button></div>' +
          '<div class="ir-row-between" style="margin-top:6px;">' +
          '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrFlashPrev" ' + (fIdx <= 0 ? "disabled" : "") + '>← Sebelumnya</button>' +
          '<button type="button" class="ir-btn ' + (cur.done ? "ir-btn-accent" : "ir-btn-ghost") + '" data-ir-vmark="' + esc(cur.vid) + '">' + (cur.done ? "✓ Sudah Hafal" : "Tandai Hafal") + '</button>' +
          '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrFlashNext" ' + (fIdx + 1 >= filtered.length ? "disabled" : "") + '>Berikutnya →</button>' +
          '</div></article>'
        );
      }

      var grouped = {};
      var groupOrder = [];
      filtered.forEach(function (x) {
        if (!grouped[x.group]) { grouped[x.group] = []; groupOrder.push(x.group); }
        grouped[x.group].push(x);
      });
      return toolbarHtml + groupOrder.map(function (gName) {
        return (
          '<section class="ir-card" style="padding:14px;">' +
          '<h3 style="margin:0 0 10px;font-size:15px;">' + jp(gName) + '</h3>' +
          '<div class="ir-grid-2">' +
          grouped[gName].map(function (x) {
            return (
              '<div class="ir-item-box ' + (x.done ? "is-unlocked" : "") + '">' +
              '<div class="ir-row-between">' +
              '<strong class="jp" style="font-size:15px;">' + esc(x.item.emoji || "") + ' ' + jp(x.item.jp) + '</strong>' +
              '<div style="display:flex;gap:4px;">' +
              '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(x.item.audio || x.item.jp) + '">🔊</button>' +
              '<button type="button" class="ir-btn ' + (x.done ? "ir-btn-accent" : "ir-btn-ghost") + '" data-ir-vmark="' + esc(x.vid) + '">' + (x.done ? "✓" : "Hafal") + '</button>' +
              '</div></div>' +
              '<div class="ir-romaji">' + esc(x.item.romaji || "") + '</div>' +
              '<div style="font-size:13px;">' + esc(x.item.id || "") + '</div>' +
              '</div>'
            );
          }).join("") +
          '</div></section>'
        );
      }).join("");
    }

    if (state.lessonTab === "dialog") {
      if (!data || !Array.isArray(data.dialogs) || !data.dialogs.length) return renderLessonPlaceholder(lesson, "💬 Dialog & Frasa");
      return '<div class="ir-stack">' + data.dialogs.map(function (dlg, di) {
        return (
          '<article class="ir-card" style="padding:14px;">' +
          '<div class="ir-row-between">' +
          '<h3 style="margin:0;font-size:15.5px;">' + jp(dlg.title || ("Dialog " + (di + 1))) + '</h3>' +
          '<button type="button" class="ir-btn ir-btn-accent" data-ir-play-dialog="' + di + '">▶ Putar Dialog</button>' +
          '</div>' +
          (dlg.context ? '<p style="font-size:13px;color:var(--ir-muted);margin:6px 0 10px;">' + jp(dlg.context) + '</p>' : "") +
          '<div class="ir-stack">' +
          (dlg.lines || []).map(function (ln, li) {
            return (
              '<div class="ir-dialog-line" data-ir-dline="' + di + '-' + li + '">' +
              '<div class="ir-row-between">' +
              '<strong style="font-size:12px;color:var(--ir-accent);" class="jp">' + jp(ln.speaker || "A") + '</strong>' +
              '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(ln.audio || ln.jp) + '" data-ir-gender="' + esc(ln.gender || "") + '">🔊</button>' +
              '</div>' +
              '<div class="jp" style="font-size:16px;">' + jp(ln.jp) + '</div>' +
              '<div class="ir-romaji">' + esc(ln.romaji || "") + '</div>' +
              '<div style="font-size:13px;color:var(--ir-muted);">' + esc(ln.id || "") + '</div>' +
              '</div>'
            );
          }).join("") +
          '</div>' +
          (dlg.note ? '<div class="ir-banner" style="margin-top:10px;background:var(--ir-bg-muted);border-color:var(--ir-border);color:var(--ir-ink);font-weight:400;">💡 ' + jp(dlg.note) + '</div>' : "") +
          '</article>'
        );
      }).join("") + '</div>';
    }

    if (state.lessonTab === "cards") {
      if (!data || !Array.isArray(data.cards) || !data.cards.length) return renderLessonPlaceholder(lesson, "🪪 Kartu Situasi (Real-World Cards)");
      return '<div class="ir-grid-2">' + data.cards.map(function (card, ci) {
        return (
          '<article class="ir-card" style="padding:14px;">' +
          '<div class="ir-row-between"><span class="ir-pill">Kartu ' + (ci + 1) + '</span>' +
          (card.audio ? '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(card.audio) + '">🔊</button>' : "") + '</div>' +
          '<h3 style="margin:8px 0 4px;font-size:15px;">' + jp(card.title || "") + '</h3>' +
          '<div class="jp" style="font-size:15.5px;">' + jp(card.jp || "") + '</div>' +
          (card.romaji ? '<div class="ir-romaji">' + esc(card.romaji) + '</div>' : "") +
          '<p style="margin:6px 0 0;font-size:13px;color:var(--ir-muted);">' + esc(card.id || "") + '</p>' +
          '</article>'
        );
      }).join("") + '</div>';
    }

    if (state.lessonTab === "grammar") {
      if (!data || !Array.isArray(data.grammar) || !data.grammar.length) return renderLessonPlaceholder(lesson, "📘 文法ノート");
      return '<div class="ir-stack">' + data.grammar.map(function (g) {
        return (
          '<article class="ir-card" style="padding:14px;">' +
          '<h3 style="margin:0 0 6px;font-size:15.5px;" class="jp">' + jp(g.title || "") + '</h3>' +
          (g.pattern ? '<div class="ir-pill" style="margin-bottom:8px;">' + jp(g.pattern) + '</div>' : "") +
          '<p style="margin:0;font-size:13.5px;">' + jp(g.explain || "") + '</p>' +
          ((g.examples || []).length ? '<div class="ir-stack" style="margin-top:8px;">' + g.examples.map(function (ex) {
            return '<div class="ir-item-box"><div class="jp">' + jp(ex.jp || "") + '</div><div class="ir-romaji">' + esc(ex.romaji || "") + '</div><div style="font-size:12.5px;color:var(--ir-muted);">' + esc(ex.id || "") + '</div></div>';
          }).join("") + '</div>' : "") +
          '</article>'
        );
      }).join("") + '</div>';
    }

    if (state.lessonTab === "tips") {
      if (!data || !Array.isArray(data.tips) || !data.tips.length) return renderLessonPlaceholder(lesson, "🇯🇵 日本の生活 TIPS");
      return '<div class="ir-stack">' + data.tips.map(function (tip) {
        return '<article class="ir-card" style="padding:14px;"><h3 style="margin:0 0 6px;font-size:15px;">🇯🇵 ' + jp(tip.title || "") + '</h3><p style="margin:0;font-size:13.5px;color:var(--ir-muted);">' + jp(tip.body || "") + '</p></article>';
      }).join("") + '</div>';
    }

    if (state.lessonTab === "quiz") {
      if (!data || !Array.isArray(data.quiz) || !data.quiz.length) return renderLessonPlaceholder(lesson, "🎯 Kuis Bab");
      var qs = state.quizSession;
      if (!qs || qs.vol !== vol || qs.lessonNum !== lesson.num) {
        return (
          '<article class="ir-card">' +
          '<h3 style="margin:0 0 6px;">Kuis Skenario Bab ' + lesson.num + ' (' + data.quiz.length + ' soal)</h3>' +
          '<p style="margin:0 0 12px;font-size:13.5px;color:var(--ir-muted);">Uji pemahaman dialog, ungkapan, dan konteks hidup nyata bab ini.</p>' +
          '<button type="button" class="ir-btn ir-btn-primary" id="btnIrStartQuiz">▶ Mulai Kuis Bab ' + lesson.num + '</button>' +
          '</article>'
        );
      }
      if (qs.finished) {
        var qPct = qs.questions.length ? Math.round((qs.correct / qs.questions.length) * 100) : 0;
        return (
          '<article class="ir-card">' +
          '<h2>Hasil Kuis: ' + qs.correct + ' / ' + qs.questions.length + ' (' + qPct + '%)</h2>' +
          '<button type="button" class="ir-btn ir-btn-primary" id="btnIrStartQuiz">🔁 Ulangi Kuis</button>' +
          '</article>'
        );
      }
      var curQ = qs.questions[qs.idx];
      var picked = qs.answers[qs.idx];
      var done = picked !== undefined;
      var qCorrectHtml = jp((curQ.options || [])[curQ.answer] || "");
      return (
        '<article class="ir-card">' +
        '<div class="ir-row-between"><span class="ir-pill">Soal ' + (qs.idx + 1) + '/' + qs.questions.length + '</span></div>' +
        '<p class="jp" style="font-size:16.5px;font-weight:700;margin:10px 0;">' + jp(curQ.prompt || "") + '</p>' +
        (curQ.audio ? '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(curQ.audio) + '" style="margin-bottom:6px;">🔊 Putar Audio</button>' : "") +
        (!done ? renderHintControls(curQ, "choice") : "") +
        '<div class="ir-stack">' +
        (curQ.options || []).map(function (opt, oi) {
          var cls = "ir-opt-btn jp";
          if (done) {
            if (oi === curQ.answer) cls += " is-correct";
            else if (oi === picked) cls += " is-wrong";
          }
          var optRom = Array.isArray(curQ.optionRomajis) ? curQ.optionRomajis[oi] || "" : "";
          return '<button type="button" class="' + cls + '" data-ir-qopt="' + oi + '" ' + (done ? "disabled" : "") + '>' + jp(opt) + (optRom ? '<div class="ir-romaji">' + esc(optRom) + '</div>' : "") + '</button>';
        }).join("") +
        '</div>' +
        (done ? renderExplainPanel({ ok: picked === curQ.answer, correctHtml: qCorrectHtml, audio: curQ.audio, explain: curQ.explain }) : "") +
        (done ? '<div style="margin-top:12px;"><button type="button" class="ir-btn ir-btn-primary" id="btnIrNextQuiz">' + (qs.idx + 1 < qs.questions.length ? "Soal Berikutnya →" : "Lihat Skor") + '</button></div>' : "") +
        '</article>'
      );
    }

    return "";
  }

  function renderLessonView() {
    var vol = activeVol();
    var vm = getVolMeta(vol);
    var lesson = (vm.lessons || []).find(function (l) { return l.num === state.lessonNum; }) || vm.lessons[0];
    if (!lesson) return renderMapView();
    var prevDis = lesson.num <= 1 ? "disabled" : "";
    var nextDis = lesson.num >= 18 ? "disabled" : "";

    return (
      renderAudioBanner() +
      '<section class="ir-hero">' +
      '<div class="ir-row-between">' +
      '<a class="ir-btn ir-btn-ghost" href="#/">← Peta ' + esc(vm.shortLabel) + '</a>' +
      '<div style="display:flex;gap:6px;">' +
      '<button type="button" class="ir-btn ir-btn-ghost" data-ir-jump-bab="' + (lesson.num - 1) + '" ' + prevDis + '>← Bab ' + (lesson.num - 1) + '</button>' +
      '<button type="button" class="ir-btn ir-btn-ghost" data-ir-jump-bab="' + (lesson.num + 1) + '" ' + nextDis + '>Bab ' + (lesson.num + 1) + ' →</button>' +
      '</div></div>' +
      '<div class="ir-pill-row" style="margin-top:10px;"><span class="ir-pill">' + esc(vm.shortLabel) + ' · Bab ' + lesson.num + '</span></div>' +
      '<h1 class="jp">' + jp(lesson.titleJp) + '</h1>' +
      '<div class="ir-romaji">' + esc(lesson.titleRomaji) + ' · ' + esc(lesson.titleEn) + '</div>' +
      '<p style="margin-top:4px;"><strong>' + esc(lesson.titleId) + '</strong> — ' + esc(lesson.themeId) + '</p>' +
      '<div class="ir-tab-strip" role="tablist">' +
      TAB_META.map(function (tb) {
        return '<button type="button" class="ir-tab-btn ' + (state.lessonTab === tb.id ? "is-active" : "") + '" data-ir-ltab="' + tb.id + '">' + esc(tb.label) + '</button>';
      }).join("") +
      '</div>' +
      '</section>' +
      renderLessonTabBody(lesson, vol)
    );
  }

  function renderPocketView() {
    var tab = state.pocketTab;
    var bodyHtml = "";
    if (tab === "emergency") {
      bodyHtml = '<div class="ir-grid-2">' + (POCKET.emergencyPhrases || []).map(function (p) {
        return (
          '<article class="ir-item-box">' +
          '<div class="ir-row-between"><span class="ir-pill">' + jp(p.situation) + '</span>' +
          '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(p.audio) + '">🔊</button></div>' +
          '<div class="jp" style="font-size:16px;font-weight:700;margin-top:4px;">' + jp(p.jp) + '</div>' +
          '<div class="ir-romaji">' + esc(p.romaji) + '</div>' +
          '<div style="font-size:13px;">' + esc(p.id) + '</div>' +
          '</article>'
        );
      }).join("") + '</div>';
    } else if (tab === "numbers") {
      bodyHtml = '<div class="ir-stack">' + (POCKET.numbersAndCounters || []).map(function (grp) {
        return (
          '<article class="ir-card" style="padding:14px;">' +
          '<h3 style="margin:0 0 4px;">' + jp(grp.title) + '</h3>' +
          '<p style="margin:0 0 10px;font-size:13px;color:var(--ir-muted);">' + jp(grp.note) + '</p>' +
          '<div class="ir-grid-2">' +
          (grp.items || []).map(function (it) {
            return '<div class="ir-item-box"><div class="ir-row-between"><strong class="jp">' + jp(it.jp) + '</strong><button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(it.audio) + '">🔊</button></div><div class="ir-romaji">' + esc(it.romaji) + '</div><div style="font-size:12.5px;">' + esc(it.id) + '</div></div>';
          }).join("") + '</div></article>'
        );
      }).join("") + '</div>';
    } else if (tab === "signs") {
      bodyHtml = '<div class="ir-grid-2">' + (POCKET.signboardGlossary || []).map(function (sg) {
        return (
          '<article class="ir-item-box">' +
          '<div class="ir-row-between"><strong class="jp" style="font-size:17px;">' + jp(sg.jp) + '</strong>' +
          '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(sg.audio) + '">🔊</button></div>' +
          '<div class="ir-romaji">' + esc(sg.romaji) + '</div>' +
          '<div style="font-size:13.5px;font-weight:600;">' + esc(sg.id) + '</div>' +
          '<div style="font-size:12px;color:var(--ir-muted);" class="jp">' + jp(sg.note || "") + '</div>' +
          '</article>'
        );
      }).join("") + '</div>';
    } else {
      bodyHtml = '<div class="ir-stack">' + (POCKET.miniTasks || []).map(function (tk) {
        return (
          '<article class="ir-card" style="padding:14px;">' +
          '<div class="ir-row-between"><h3 style="margin:0;font-size:15.5px;">' + jp(tk.title) + '</h3>' +
          '<button type="button" class="ir-btn ir-btn-accent" data-ir-speak="' + esc(tk.audio) + '">🔊 Contoh Ucapan</button></div>' +
          '<p style="margin:6px 0 8px;font-size:13px;color:var(--ir-muted);">' + jp(tk.prompt) + '</p>' +
          '<div class="ir-item-box"><div class="jp" style="font-size:15.5px;">' + jp(tk.modelJp) + '</div><div class="ir-romaji">' + esc(tk.modelRomaji) + '</div><div style="font-size:13px;">' + esc(tk.modelId) + '</div></div>' +
          '</article>'
        );
      }).join("") + '</div>';
    }

    return (
      renderAudioBanner() +
      '<section class="ir-hero">' +
      '<a class="ir-btn ir-btn-ghost" href="#/">← Kembali ke Peta A2</a>' +
      '<h1 style="margin-top:10px;">⚡ Buku Saku Irodori A2</h1>' +
      '<p>Frasa darurat kerja/klinik, hitungan praktis, glosarium rambu Jepang, &amp; simulasi respons cepat.</p>' +
      '<div class="ir-tab-strip">' +
      POCKET_TABS.map(function (tb) {
        return '<button type="button" class="ir-tab-btn ' + (tab === tb.id ? "is-active" : "") + '" data-ir-ptab="' + tb.id + '">' + esc(tb.label) + '</button>';
      }).join("") +
      '</div></section>' +
      bodyHtml
    );
  }

  function renderStatsView() {
    var comb = T.summarizeCombinedA2Stats(state.store, META);
    var achRes = T.evaluateCandoAchievements(state.store, META);
    var unlocked = achRes.list.filter(function (a) { return a.unlocked; }).length;
    saveStore();

    return (
      '<section class="ir-hero">' +
      '<a class="ir-btn ir-btn-ghost" href="#/">← Kembali ke Peta A2</a>' +
      '<h1 style="margin-top:10px;">📊 Statistik, Achievement &amp; Backup Irodori A2</h1>' +
      '<p>Data tersimpan terpisah di <code>mnn_n4_irodori_a2_v1</code> — aman tidak memengaruhi skor Minna no Nihongo II (N4).</p>' +
      '<div class="ir-stat-grid">' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + comb.totalMandiri + '/' + comb.totalCandos + '</span><span class="ir-stat-lbl">Total Mandiri A2</span></div>' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + comb.totalVerified + '/' + comb.totalCandos + '</span><span class="ir-stat-lbl">Total Teruji Tanpa Hint</span></div>' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + comb.s1.mandiri + '/' + comb.s1.total + '</span><span class="ir-stat-lbl">Shokyuu 1 Mandiri</span></div>' +
      '<div class="ir-stat-box"><span class="ir-stat-num">' + comb.s2.mandiri + '/' + comb.s2.total + '</span><span class="ir-stat-lbl">Shokyuu 2 Mandiri</span></div>' +
      '</div></section>' +
      '<section class="ir-card">' +
      '<h2 style="margin:0 0 8px;font-size:16.5px;">💾 Cadangan Data Irodori A2 (.json)</h2>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" class="ir-btn ir-btn-accent" id="btnIrExport">⬇️ Download Backup</button>' +
      '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrImport">⬆️ Import Backup</button>' +
      '<input type="file" id="irImportInput" accept=".json,application/json" hidden>' +
      '</div>' +
      (state.backupMsg ? '<p style="margin:8px 0 0;font-size:13px;font-weight:700;color:' + (state.backupErr ? "var(--ir-err)" : "var(--ir-ok)") + ';">' + esc(state.backupMsg) + '</p>' : "") +
      '</section>' +
      '<section class="ir-card">' +
      '<h2 style="margin:0 0 10px;font-size:16.5px;">🏆 Achievement Irodori A2 (' + unlocked + '/' + achRes.list.length + ')</h2>' +
      '<div class="ir-grid-2">' +
      achRes.list.map(function (a) {
        return '<div class="ir-item-box ' + (a.unlocked ? "is-unlocked" : "") + '"><div class="ir-row-between"><strong>' + esc(a.icon) + ' ' + esc(a.title) + '</strong><span class="ir-pill ' + (a.unlocked ? "ir-pill-ok" : "") + '">' + (a.unlocked ? "✓" : "Terkunci") + '</span></div><span style="font-size:12.5px;color:var(--ir-muted);">' + esc(a.desc) + '</span></div>';
      }).join("") +
      '</div></section>'
    );
  }

  function renderCandoTestView() {
    var ct = state.candoTest;
    if (!ct) return renderMapView();
    var bank = getCandoTest(ct.vol, ct.no);
    if (!bank || !Array.isArray(bank.items) || !bank.items.length) return renderLessonView();
    if (ct.finished) {
      var passed = ct.correct === ct.items.length;
      return (
        '<section class="ir-card">' +
        '<h2>' + (passed ? "✅ Lulus Uji Can-do " + esc(ct.no) + "!" : "Belum Lulus Uji Can-do " + esc(ct.no)) + '</h2>' +
        '<p>Skor: <strong>' + ct.correct + ' / ' + ct.items.length + '</strong></p>' +
        '<a class="ir-btn ir-btn-primary" href="#/bab/' + ct.vol + '/' + bank.lesson + '">← Kembali ke Bab ' + bank.lesson + '</a>' +
        '</section>'
      );
    }
    var item = ct.items[ct.idx];
    var res = ct.results[ct.idx];
    return (
      '<section class="ir-card">' +
      '<div class="ir-row-between"><span class="ir-pill">Uji Can-do ' + esc(ct.no) + ' · Soal ' + (ct.idx + 1) + '/' + ct.items.length + '</span>' +
      '<a class="ir-btn ir-btn-ghost" href="#/bab/' + ct.vol + '/' + bank.lesson + '">Tutup</a></div>' +
      '<p style="font-size:13px;color:var(--ir-muted);margin:10px 0 4px;">' + jp(item.scenario || "") + '</p>' +
      '<h3 style="margin:0 0 10px;">' + jp(item.prompt || item.instruction || "") + '</h3>' +
      (item.audio ? '<button type="button" class="ir-btn ir-btn-accent" data-ir-speak="' + esc(item.audio) + '" style="margin-bottom:6px;">🔊 Putar Audio</button>' : "") +
      (!res ? renderHintControls(item, item.type === "type-answer" ? "type" : "choice") : "") +
      (item.type === "type-answer"
        ? '<input type="text" class="ir-input" id="irCandoInput" value="' + esc(ct.draft || "") + '" placeholder="Ketik jawaban Jepang (Kanji atau Kana)...">' +
          (!res ? '<div style="margin-top:8px;"><button type="button" class="ir-btn ir-btn-primary" id="btnIrCheckCando">Periksa Jawaban</button></div>' : "")
        : '<div class="ir-stack">' + (item.options || []).map(function (opt, oi) {
            var cls = "ir-opt-btn jp";
            if (res) {
              if (oi === item.answer) cls += " is-correct";
              else if (oi === res.picked) cls += " is-wrong";
            }
            var optRom = Array.isArray(item.optionRomajis) ? item.optionRomajis[oi] || "" : "";
            return '<button type="button" class="' + cls + '" data-ir-ctopt="' + oi + '" ' + (res ? "disabled" : "") + '>' + jp(opt) + (optRom ? '<div class="ir-romaji">' + esc(optRom) + '</div>' : "") + '</button>';
          }).join("") + '</div>') +
      (function () {
        if (!res) return "";
        var correctDisplay = item.type === "type-answer"
          ? jp(item.answer || "") + (item.answerRomaji ? ' <span class="ir-romaji">(' + esc(item.answerRomaji) + ')</span>' : "")
          : jp((item.options || [])[item.answer] || "");
        return (
          renderExplainPanel({ ok: res.ok, correctHtml: correctDisplay, audio: item.audio, explain: item.explain }) +
          '<div style="margin-top:10px;"><button type="button" class="ir-btn ir-btn-primary" id="btnIrNextCando">' + (ct.idx + 1 < ct.items.length ? "Soal Berikutnya →" : "Selesaikan Uji") + '</button></div>'
        );
      })() +
      '</section>'
    );
  }

  var HUB_MODES = [
    { id: "wave-1", title: "🌊 Gelombang 1 (Bab 1–6)", desc: "Gabungan soal skenario Bab 1 sampai Bab 6.", waves: [1] },
    { id: "wave-2", title: "🌊 Gelombang 2 (Bab 7–12)", desc: "Gabungan soal skenario Bab 7 sampai Bab 12.", waves: [2] },
    { id: "wave-3", title: "🌊 Gelombang 3 (Bab 13–18)", desc: "Gabungan soal skenario Bab 13 sampai Bab 18.", waves: [3] },
    { id: "all-10", title: "🎯 Acak Pintar (10 Soal)", desc: "Prioritas soal yang paling jarang keluar dari seluruh 18 bab.", waves: [1, 2, 3], limit: 10 },
    { id: "all-20", title: "🔥 Acak Pintar (20 Soal)", desc: "Latihan maraton 20 soal lintas 18 bab.", waves: [1, 2, 3], limit: 20 },
    { id: "wrong", title: "🔁 Ulangi Soal Salah", desc: "Fokus mengulang soal yang pernah meleset di jilid ini.", waves: [1, 2, 3], wrongOnly: true }
  ];
  var DRILL_MODES = [
    { id: "wave-1", title: "🌊 Gelombang 1 (Bab 1–6)", waves: [1], limit: 10 },
    { id: "wave-2", title: "🌊 Gelombang 2 (Bab 7–12)", waves: [2], limit: 10 },
    { id: "wave-3", title: "🌊 Gelombang 3 (Bab 13–18)", waves: [3], limit: 10 },
    { id: "all-10", title: "⚡ Acak Pintar (10 Item)", waves: [1, 2, 3], limit: 10 }
  ];

  function buildQuizHubPool(vol, modeId) {
    var mode = HUB_MODES.find(function (m) { return m.id === modeId; }) || HUB_MODES[0];
    var vm = getVolMeta(vol);
    var vs = getVolStore(vol);
    var babSet = {};
    (vm.lessons || []).forEach(function (l) {
      if (mode.waves.indexOf(l.wave) >= 0) babSet[String(l.num)] = true;
    });
    var pool = [];
    Object.keys(babSet).forEach(function (bKey) {
      var ld = getLessonData(vol, Number(bKey));
      if (!ld || !Array.isArray(ld.quiz)) return;
      ld.quiz.forEach(function (q, qi) {
        var qid = vol + "-b" + bKey + "-q" + qi;
        if (mode.wrongOnly && (vs.wrongIds || []).indexOf(qid) < 0) return;
        pool.push(Object.assign({}, q, { id: qid, bab: Number(bKey) }));
      });
    });
    var ordered = T.orderLeastSeen(pool, vs.seenCounts);
    var limit = mode.limit || Math.min(12, ordered.length);
    return {
      mode: mode,
      questions: ordered.slice(0, Math.min(limit, ordered.length)).map(T.prepareQuizQuestion)
    };
  }

  function buildDrillPool(vol, modeId) {
    var mode = DRILL_MODES.find(function (m) { return m.id === modeId; }) || DRILL_MODES[0];
    var vm = getVolMeta(vol);
    var vs = getVolStore(vol);
    var babSet = {};
    (vm.lessons || []).forEach(function (l) {
      if (mode.waves.indexOf(l.wave) >= 0) babSet[String(l.num)] = true;
    });
    var pool = [];
    (vm.candos || []).forEach(function (c) {
      if (!babSet[String(c.lesson)]) return;
      var bank = getCandoTest(vol, c.no);
      if (!bank || !Array.isArray(bank.items)) return;
      bank.items.forEach(function (it) {
        if (it.type !== "type-answer") return;
        pool.push(Object.assign({}, it, { candoNo: c.no, lesson: c.lesson, id: it.id || (vol + "-d-" + c.no) }));
      });
    });
    var ordered = T.orderLeastSeen(pool, vs.seenCounts);
    var picked = ordered.slice(0, Math.min(mode.limit || 10, ordered.length)).map(function (it) {
      return Object.assign({}, it, { blockData: T.buildPhraseKanaBlocks(it.answer || "") });
    });
    return { mode: mode, items: picked };
  }

  function renderQuizHubView() {
    var vol = activeVol();
    var vm = getVolMeta(vol);
    var vs = getVolStore(vol);
    var qh = state.quizHub;
    if (qh && qh.vol === vol) {
      if (qh.finished) {
        var qPct = qh.questions.length ? Math.round((qh.correct / qh.questions.length) * 100) : 0;
        return (
          '<section class="ir-card">' +
          '<div class="ir-pill-row"><span class="ir-pill">' + esc(vm.shortLabel) + ' · ' + esc(qh.label) + '</span></div>' +
          '<h2 style="margin:10px 0 6px;">Hasil Kuis Gabungan: ' + qh.correct + ' / ' + qh.questions.length + ' (' + qPct + '%)</h2>' +
          '<p style="margin:0 0 12px;font-size:13.5px;color:var(--ir-muted);">' + (qPct >= 80 ? "Mantap! Achievement Skenario A2 Mantap terbuka." : "Ulangi untuk mengejar skor ≥80%.") + '</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="ir-btn ir-btn-primary" id="btnIrHubBackLobby">← Pilih Mode Lain</button>' +
          '<a class="ir-btn ir-btn-ghost" href="#/">← Peta A2</a>' +
          '</div></section>'
        );
      }
      var curQ = qh.questions[qh.idx];
      var picked = qh.answers[qh.idx];
      var done = picked !== undefined;
      return (
        '<section class="ir-card">' +
        '<div class="ir-row-between"><span class="ir-pill">' + esc(qh.label) + ' · Soal ' + (qh.idx + 1) + '/' + qh.questions.length + ' (Bab ' + curQ.bab + ')</span>' +
        '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrHubBackLobby">Tutup</button></div>' +
        '<p class="jp" style="font-size:16.5px;font-weight:700;margin:10px 0;">' + jp(curQ.prompt || "") + '</p>' +
        (curQ.audio ? '<button type="button" class="ir-btn ir-btn-ghost" data-ir-speak="' + esc(curQ.audio) + '" style="margin-bottom:6px;">🔊 Putar Audio</button>' : "") +
        (!done ? renderHintControls(curQ, "choice") : "") +
        '<div class="ir-stack">' +
        (curQ.options || []).map(function (opt, oi) {
          var cls = "ir-opt-btn jp";
          if (done) {
            if (oi === curQ.answer) cls += " is-correct";
            else if (oi === picked) cls += " is-wrong";
          }
          var optRom = Array.isArray(curQ.optionRomajis) ? curQ.optionRomajis[oi] || "" : "";
          return '<button type="button" class="' + cls + '" data-ir-hubopt="' + oi + '" ' + (done ? "disabled" : "") + '>' + jp(opt) + (optRom ? '<div class="ir-romaji">' + esc(optRom) + '</div>' : "") + '</button>';
        }).join("") +
        '</div>' +
        (done ? renderExplainPanel({ ok: picked === curQ.answer, correctHtml: jp((curQ.options || [])[curQ.answer] || ""), audio: curQ.audio, explain: curQ.explain }) : "") +
        (done ? '<div style="margin-top:12px;"><button type="button" class="ir-btn ir-btn-primary" id="btnIrHubNext">' + (qh.idx + 1 < qh.questions.length ? "Soal Berikutnya →" : "Lihat Hasil") + '</button></div>' : "") +
        '</section>'
      );
    }

    var wrongCount = (vs.wrongIds || []).length;
    return (
      renderAudioBanner() +
      '<section class="ir-hero">' +
      '<a class="ir-btn ir-btn-ghost" href="#/">← Kembali ke Peta A2</a>' +
      '<h1 style="margin-top:10px;">🧩 Kuis Hub Gabungan — ' + esc(vm.shortLabel) + '</h1>' +
      '<p>Uji skenario lintas bab dengan prioritas soal yang paling jarang muncul (0/N).</p>' +
      renderVolumeSwitcher() +
      '</section>' +
      (state.s2Loading ? '<div class="ir-card"><p>Memuat bank soal Shokyuu 2...</p></div>' :
      renderS2LoadErrorBanner() + '<section class="ir-grid-2">' +
      HUB_MODES.map(function (m) {
        var best = vs.hubBest && vs.hubBest[m.id];
        var disabled = m.wrongOnly && wrongCount === 0;
        return (
          '<article class="ir-card" style="padding:14px;display:flex;flex-direction:column;gap:8px;">' +
          '<div class="ir-row-between"><strong>' + esc(m.title) + '</strong>' +
          (best ? '<span class="ir-pill ir-pill-ok">Terbaik ' + esc(best.bestPct) + '%</span>' : (m.wrongOnly ? '<span class="ir-pill">' + wrongCount + ' salah</span>' : "")) +
          '</div>' +
          '<p style="margin:0;font-size:13px;color:var(--ir-muted);">' + esc(m.desc) + '</p>' +
          '<div style="margin-top:auto;"><button type="button" class="ir-btn ir-btn-primary" data-ir-hub-start="' + m.id + '" ' + (disabled ? "disabled" : "") + '>' + (disabled ? "Belum ada soal salah" : "▶ Mulai Sesi") + '</button></div>' +
          '</article>'
        );
      }).join("") +
      '</section>')
    );
  }

  function renderDrillView() {
    var vol = activeVol();
    var vm = getVolMeta(vol);
    var vs = getVolStore(vol);
    var ds = state.drillSession;
    if (ds && ds.vol === vol) {
      if (ds.finished) {
        var dPct = ds.items.length ? Math.round((ds.correct / ds.items.length) * 100) : 0;
        return (
          '<section class="ir-card">' +
          '<div class="ir-pill-row"><span class="ir-pill">' + esc(vm.shortLabel) + ' · ' + esc(ds.label) + '</span></div>' +
          '<h2 style="margin:10px 0 6px;">Hasil Latihan Ketik: ' + ds.correct + ' / ' + ds.items.length + ' (' + dPct + '%)</h2>' +
          '<p style="margin:0 0 12px;font-size:13.5px;color:var(--ir-muted);">' + (dPct >= 80 ? "Keren! Achievement Ketik Cepat Mantap terbuka." : "Terus latih sampai ≥80% untuk membuka achievement.") + '</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="ir-btn ir-btn-primary" id="btnIrDrillBackLobby">← Pilih Gelombang Lain</button>' +
          '<a class="ir-btn ir-btn-ghost" href="#/">← Peta A2</a>' +
          '</div></section>'
        );
      }
      var it = ds.items[ds.idx];
      var res = ds.results[ds.idx];
      var inputUi = "";
      if (ds.inputMode === "blocks") {
        var bd = it.blockData || { blocks: [] };
        var pickedUids = ds.pickedBlocks || [];
        var joined = pickedUids.map(function (uid) {
          var found = bd.blocks.find(function (b) { return b.uid === uid; });
          return found ? found.text : "";
        }).join("");
        inputUi =
          '<div class="ir-block-preview jp">' + (joined ? esc(joined) : '<span style="font-size:13px;color:var(--ir-muted);font-weight:500;">Klik blok kana di bawah untuk menyusun jawaban...</span>') + '</div>' +
          '<div class="ir-block-row">' +
          bd.blocks.map(function (b) {
            var used = pickedUids.indexOf(b.uid) >= 0;
            return '<button type="button" class="ir-block-chip ' + (used ? "is-used" : "") + '" data-ir-block-pick="' + esc(b.uid) + '" ' + (used || res ? "disabled" : "") + '>' + esc(b.text) + '</button>';
          }).join("") +
          '</div>' +
          (!res ? '<div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;">' +
            '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrBlockPop">⌫ Hapus</button>' +
            '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrBlockClear">↺ Reset</button>' +
            '<button type="button" class="ir-btn ir-btn-primary" id="btnIrCheckDrill">Periksa Susunan</button>' +
            '</div>' : "");
      } else {
        inputUi =
          '<input type="text" class="ir-input" id="irDrillInput" value="' + esc(ds.draft || "") + '" placeholder="Ketik jawaban Jepang (Kanji atau Kana)...">' +
          (!res ? '<div style="margin-top:8px;"><button type="button" class="ir-btn ir-btn-primary" id="btnIrCheckDrill">Periksa Jawaban</button></div>' : "");
      }
      var ansDisplay = jp(it.answer || "") + (it.answerRomaji ? ' <span class="ir-romaji">(' + esc(it.answerRomaji) + ')</span>' : "");
      return (
        '<section class="ir-card">' +
        '<div class="ir-row-between"><span class="ir-pill">' + esc(ds.label) + ' · ' + (ds.inputMode === "blocks" ? "🧩 Blok Kana" : "⌨️ Ketik") + ' · ' + (ds.idx + 1) + '/' + ds.items.length + '</span>' +
        '<button type="button" class="ir-btn ir-btn-ghost" id="btnIrDrillBackLobby">Tutup</button></div>' +
        '<p style="font-size:13px;color:var(--ir-muted);margin:10px 0 4px;">' + jp(it.scenario || "") + '</p>' +
        '<h3 style="margin:0 0 10px;">' + jp(it.prompt || it.instruction || "") + '</h3>' +
        (!res ? renderHintControls(it, "type") : "") +
        inputUi +
        (res ? renderExplainPanel({ ok: res.ok, correctHtml: ansDisplay, audio: it.audio, explain: it.explain }) +
          '<div style="margin-top:10px;"><button type="button" class="ir-btn ir-btn-primary" id="btnIrNextDrill">' + (ds.idx + 1 < ds.items.length ? "Soal Berikutnya →" : "Lihat Skor") + '</button></div>' : "") +
        '</section>'
      );
    }

    return (
      renderAudioBanner() +
      '<section class="ir-hero">' +
      '<a class="ir-btn ir-btn-ghost" href="#/">← Kembali ke Peta A2</a>' +
      '<h1 style="margin-top:10px;">⌨️ Latihan Ketik &amp; Susun Blok Kana — ' + esc(vm.shortLabel) + '</h1>' +
      '<p>Latih respons aktif dari seluruh bank Uji Can-do (tanpa hint) dengan mode ketik langsung atau susun blok kana.</p>' +
      renderVolumeSwitcher() +
      '<div class="ir-tab-strip" style="margin-top:12px;">' +
      '<button type="button" class="ir-tab-btn ' + (state.drillInputMode === "type" ? "is-active" : "") + '" data-ir-drill-imode="type">⌨️ Ketik Langsung</button>' +
      '<button type="button" class="ir-tab-btn ' + (state.drillInputMode === "blocks" ? "is-active" : "") + '" data-ir-drill-imode="blocks">🧩 Susun Blok Kana</button>' +
      '</div></section>' +
      (state.s2Loading ? '<div class="ir-card"><p>Memuat bank latihan Shokyuu 2...</p></div>' :
      renderS2LoadErrorBanner() + '<section class="ir-grid-2">' +
      DRILL_MODES.map(function (m) {
        var best = vs.drillBest && vs.drillBest[m.id];
        return (
          '<article class="ir-card" style="padding:14px;display:flex;flex-direction:column;gap:8px;">' +
          '<div class="ir-row-between"><strong>' + esc(m.title) + '</strong>' +
          (best ? '<span class="ir-pill ir-pill-ok">Terbaik ' + esc(best.bestPct) + '%</span>' : "") +
          '</div>' +
          '<p style="margin:0;font-size:13px;color:var(--ir-muted);">10 soal respons aktif prioritas 0/N (' + (state.drillInputMode === "blocks" ? "susun blok kana" : "ketik Jepang") + ').</p>' +
          '<div style="margin-top:auto;"><button type="button" class="ir-btn ir-btn-primary" data-ir-drill-start="' + m.id + '">▶ Mulai Latihan</button></div>' +
          '</article>'
        );
      }).join("") +
      '</section>')
    );
  }

  function renderCurrentView() {
    syncTopChrome();
    var root = $("irodoriRoot");
    if (!root) return;
    if (state.view === "lesson") root.innerHTML = renderLessonView();
    else if (state.view === "pocket") root.innerHTML = renderPocketView();
    else if (state.view === "stats") root.innerHTML = renderStatsView();
    else if (state.view === "cando_test") root.innerHTML = renderCandoTestView();
    else if (state.view === "quiz_hub") root.innerHTML = renderQuizHubView();
    else if (state.view === "drill") root.innerHTML = renderDrillView();
    else root.innerHTML = renderMapView();
  }

  function applyHashRoute() {
    if (AUDIO) AUDIO.stop();
    state.showHint = false;
    state.showExplain = false;
    var h = String(window.location.hash || "#/").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "pocket") {
      state.view = "pocket";
    } else if (parts[0] === "stats") {
      state.view = "stats";
    } else if (parts[0] === "quiz-hub") {
      state.view = "quiz_hub";
      state.quizHub = null;
      if (activeVol() === "s2" && !state.s2Loaded) ensureVolumeLoaded("s2");
    } else if (parts[0] === "drill") {
      state.view = "drill";
      state.drillSession = null;
      if (activeVol() === "s2" && !state.s2Loaded) ensureVolumeLoaded("s2");
    } else if (parts[0] === "bab" && (parts[1] === "s1" || parts[1] === "s2")) {
      state.store.activeVolume = parts[1];
      saveStore();
      state.lessonNum = Math.max(1, Math.min(18, Number(parts[2]) || 1));
      var validTab = parts[3] && TAB_META.some(function (tm) { return tm.id === parts[3]; }) ? parts[3] : "cando";
      state.lessonTab = validTab;
      if (validTab === "vocab" && (parts[4] === "grid" || parts[4] === "table" || parts[4] === "flash")) {
        state.vocabView = parts[4];
        state.vocabFlashIdx = 0;
        state.vocabFlashFlipped = false;
      }
      state.view = "lesson";
      if (parts[1] === "s2") ensureVolumeLoaded("s2");
    } else if (parts[0] === "cando" && (parts[1] === "s1" || parts[1] === "s2") && parts[2]) {
      var bank = getCandoTest(parts[1], parts[2]);
      if (bank && Array.isArray(bank.items) && bank.items.length) {
        state.store.activeVolume = parts[1];
        state.candoTest = { vol: parts[1], no: parts[2], items: bank.items, idx: 0, correct: 0, results: {}, draft: "", finished: false };
        state.view = "cando_test";
      } else if (parts[1] === "s2" && !state.s2Loaded && (window.MNN_IRODORI_A2_S2_SCRIPTS || []).length) {
        state.store.activeVolume = "s2";
        saveStore();
        ensureVolumeLoaded("s2").then(function (ok) {
          if (ok && getCandoTest("s2", parts[2])) applyHashRoute();
        });
        return;
      } else {
        state.view = "map";
      }
    } else {
      state.view = "map";
    }
    renderCurrentView();
  }

  function bindEvents() {
    window.addEventListener("hashchange", applyHashRoute);

    try {
      if (window.speechSynthesis) {
        if (typeof window.speechSynthesis.addEventListener === "function") {
          window.speechSynthesis.addEventListener("voiceschanged", refreshAudioBannerInPlace);
        } else {
          window.speechSynthesis.onvoiceschanged = refreshAudioBannerInPlace;
        }
      }
    } catch (e) {}

    $("btnIrodoriTheme")?.addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    $("btnIrodoriReadingAid")?.addEventListener("click", function () {
      var list = T.READING_AIDS;
      var next = list[(list.indexOf(state.store.readingAid) + 1) % list.length];
      state.store.readingAid = next;
      if (next === "romaji") state.store.showRomaji = true;
      saveStore();
      renderCurrentView();
    });

    $("btnIrodoriRate")?.addEventListener("click", function () {
      state.store.speechRate = state.store.speechRate === 0.75 ? 1.0 : 0.75;
      saveStore();
      syncTopChrome();
    });

    $("btnIrodoriRomaji")?.addEventListener("click", function () {
      state.store.showRomaji = !state.store.showRomaji;
      saveStore();
      syncTopChrome();
    });

    window.addEventListener("beforeinstallprompt", function (ev) {
      ev.preventDefault();
      state.deferredPrompt = ev;
      var btn = $("btnIrodoriInstall");
      if (btn) btn.hidden = false;
    });
    $("btnIrodoriInstall")?.addEventListener("click", function () {
      if (!state.deferredPrompt) return;
      state.deferredPrompt.prompt();
      state.deferredPrompt = null;
      $("btnIrodoriInstall").hidden = true;
    });

    var rootEl = $("irodoriRoot");
    if (rootEl) {
      rootEl.addEventListener("input", function (e) {
        if (e.target.id === "irGlobalKotobaInput") {
          state.globalSearchQuery = e.target.value;
          state.globalSearchShowAll = false;
          updateGlobalKotobaResultsDom();
          return;
        }
        if (e.target.id === "irVocabStudioSearch") {
          state.vocabSearchQuery = e.target.value;
          state.vocabFlashIdx = 0;
          state.vocabFlashFlipped = false;
          var pos = e.target.selectionStart;
          renderCurrentView();
          var nx = $("irVocabStudioSearch");
          if (nx) {
            nx.focus();
            try { nx.setSelectionRange(pos, pos); } catch (err) {}
          }
          return;
        }
        if (e.target.id === "irCandoInput" && state.candoTest) {
          state.candoTest.draft = e.target.value;
        }
        if (e.target.id === "irDrillInput" && state.drillSession) {
          state.drillSession.draft = e.target.value;
        }
      });

      rootEl.addEventListener("change", function (e) {
        if (e.target.id !== "irImportInput") return;
        var file = e.target.files && e.target.files[0];
        e.target.value = "";
        if (!file || typeof file.text !== "function") return;
        file.text().then(function (txt) {
          var res = T.parseBackupJson(txt);
          if (!res.ok) {
            state.backupMsg = res.error;
            state.backupErr = true;
          } else {
            state.store = res.store;
            saveStore();
            state.backupMsg = "✅ Data backup Irodori A2 berhasil dipulihkan.";
            state.backupErr = false;
          }
          renderCurrentView();
        }).catch(function () {
          state.backupMsg = "Gagal membaca file backup.";
          state.backupErr = true;
          renderCurrentView();
        });
      });

      rootEl.addEventListener("click", function (e) {
        var speakBtn = e.target.closest("[data-ir-speak]");
        if (speakBtn && AUDIO) {
          AUDIO.speakLine(speakBtn.getAttribute("data-ir-speak"), {
            rate: state.store.speechRate,
            gender: speakBtn.getAttribute("data-ir-gender") || "female",
            button: speakBtn
          });
          return;
        }

        if (e.target.closest("#btnIrRetryS2") || e.target.closest("#btnIrLoadS2ForSearch")) {
          ensureVolumeLoaded("s2");
          return;
        }
        if (e.target.closest("#btnIrGlobalKotobaClear")) {
          state.globalSearchQuery = "";
          state.globalSearchShowAll = false;
          var gInp = $("irGlobalKotobaInput");
          if (gInp) { gInp.value = ""; gInp.focus(); }
          updateGlobalKotobaResultsDom();
          return;
        }
        var gkDirBtn = e.target.closest("[data-ir-gkdir]");
        if (gkDirBtn) {
          state.globalSearchDir = T.sanitizeSearchDir(gkDirBtn.getAttribute("data-ir-gkdir"));
          state.globalSearchShowAll = false;
          rootEl.querySelectorAll("[data-ir-gkdir]").forEach(function (b) {
            b.classList.toggle("is-active", b.getAttribute("data-ir-gkdir") === state.globalSearchDir);
          });
          updateGlobalKotobaResultsDom();
          return;
        }
        if (e.target.closest("#btnIrGkShowAll")) {
          state.globalSearchShowAll = true;
          updateGlobalKotobaResultsDom();
          return;
        }
        var vsDirBtn = e.target.closest("[data-ir-vsdir]");
        if (vsDirBtn) {
          state.vocabSearchDir = T.sanitizeSearchDir(vsDirBtn.getAttribute("data-ir-vsdir"));
          state.vocabFlashIdx = 0;
          state.vocabFlashFlipped = false;
          renderCurrentView();
          return;
        }

        var volBtn = e.target.closest("[data-ir-vol]");
        if (volBtn) {
          var nextVol = volBtn.getAttribute("data-ir-vol") === "s2" ? "s2" : "s1";
          state.store.activeVolume = nextVol;
          state.waveFilter = "all";
          saveStore();
          if (nextVol === "s2") ensureVolumeLoaded("s2");
          renderCurrentView();
          return;
        }

        var waveBtn = e.target.closest("[data-ir-wave]");
        if (waveBtn) {
          state.waveFilter = waveBtn.getAttribute("data-ir-wave") || "all";
          renderCurrentView();
          return;
        }

        var ltabBtn = e.target.closest("[data-ir-ltab]");
        if (ltabBtn) {
          if (AUDIO) AUDIO.stop();
          state.lessonTab = ltabBtn.getAttribute("data-ir-ltab") || "cando";
          renderCurrentView();
          return;
        }

        var ptabBtn = e.target.closest("[data-ir-ptab]");
        if (ptabBtn) {
          if (AUDIO) AUDIO.stop();
          state.pocketTab = ptabBtn.getAttribute("data-ir-ptab") || "emergency";
          renderCurrentView();
          return;
        }

        var jumpBtn = e.target.closest("[data-ir-jump-bab]");
        if (jumpBtn) {
          var nb = Math.max(1, Math.min(18, Number(jumpBtn.getAttribute("data-ir-jump-bab")) || 1));
          window.location.hash = "#/bab/" + activeVol() + "/" + nb;
          return;
        }

        var clvlBtn = e.target.closest("[data-ir-clvl]");
        if (clvlBtn) {
          var no = clvlBtn.getAttribute("data-ir-clvl");
          var lvl = Number(clvlBtn.getAttribute("data-ir-lvl")) || 0;
          T.setCandoLevel(getVolStore(), no, lvl);
          T.evaluateCandoAchievements(state.store, META);
          saveStore();
          renderCurrentView();
          return;
        }

        var vmarkBtn = e.target.closest("[data-ir-vmark]");
        if (vmarkBtn) {
          var vid = vmarkBtn.getAttribute("data-ir-vmark");
          var vs = getVolStore();
          var set = new Set(vs.vocabMastered || []);
          if (set.has(vid)) set.delete(vid); else set.add(vid);
          vs.vocabMastered = Array.from(set);
          T.evaluateCandoAchievements(state.store, META);
          saveStore();
          renderCurrentView();
          return;
        }

        var dlgBtn = e.target.closest("[data-ir-play-dialog]");
        if (dlgBtn && AUDIO) {
          var di = Number(dlgBtn.getAttribute("data-ir-play-dialog")) || 0;
          var dData = getLessonData(activeVol(), state.lessonNum);
          var dlg = dData && dData.dialogs && dData.dialogs[di];
          if (dlg && Array.isArray(dlg.lines)) {
            AUDIO.playDialog(dlg.lines, {
              rate: state.store.speechRate,
              button: dlgBtn,
              onLine: function (lineIdx) {
                rootEl.querySelectorAll(".ir-dialog-line.is-active").forEach(function (el) { el.classList.remove("is-active"); });
                if (lineIdx >= 0) {
                  var activeEl = rootEl.querySelector('[data-ir-dline="' + di + '-' + lineIdx + '"]');
                  if (activeEl) activeEl.classList.add("is-active");
                }
              }
            });
          }
          return;
        }

        if (e.target.closest("#btnIrToggleHint")) {
          state.showHint = !state.showHint;
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrToggleExplain")) {
          state.showExplain = !state.showExplain;
          renderCurrentView();
          return;
        }

        var qStart = e.target.closest("#btnIrStartQuiz");
        if (qStart) {
          var ld = getLessonData(activeVol(), state.lessonNum);
          if (ld && Array.isArray(ld.quiz) && ld.quiz.length) {
            state.showHint = false;
            state.showExplain = false;
            state.quizSession = {
              vol: activeVol(),
              lessonNum: state.lessonNum,
              questions: ld.quiz.map(T.prepareQuizQuestion),
              idx: 0,
              answers: {},
              correct: 0,
              finished: false
            };
            renderCurrentView();
          }
          return;
        }

        var qOpt = e.target.closest("[data-ir-qopt]");
        if (qOpt && state.quizSession && !state.quizSession.finished) {
          var oi = Number(qOpt.getAttribute("data-ir-qopt"));
          var qs = state.quizSession;
          if (qs.answers[qs.idx] === undefined) {
            qs.answers[qs.idx] = oi;
            var ok = oi === qs.questions[qs.idx].answer;
            if (ok) qs.correct += 1;
            state.showHint = false;
            state.showExplain = !ok;
            T.recordAttempt(getVolStore(qs.vol), qs.vol + "-b" + qs.lessonNum + "-q" + qs.idx, ok);
            saveStore();
            renderCurrentView();
          }
          return;
        }

        if (e.target.closest("#btnIrNextQuiz") && state.quizSession) {
          var q = state.quizSession;
          state.showHint = false;
          state.showExplain = false;
          if (q.idx + 1 < q.questions.length) {
            q.idx += 1;
          } else {
            q.finished = true;
            var vsQ = getVolStore(q.vol);
            var qPct = q.questions.length ? Math.round((q.correct / q.questions.length) * 100) : 0;
            var prev = vsQ.quizScores[String(q.lessonNum)];
            vsQ.quizScores[String(q.lessonNum)] = {
              bestPct: prev ? Math.max(Number(prev.bestPct) || 0, qPct) : qPct,
              correct: q.correct,
              total: q.questions.length
            };
            T.recordSessionHistory(vsQ, { kind: "quiz", label: "Kuis Bab " + q.lessonNum, correct: q.correct, total: q.questions.length });
            T.evaluateCandoAchievements(state.store, META);
            saveStore();
          }
          renderCurrentView();
          return;
        }

        if (e.target.closest("#btnIrCheckCando") && state.candoTest) {
          var ct = state.candoTest;
          var item = ct.items[ct.idx];
          var isOk = T.isCandoTypeAnswerCorrect(item, ct.draft || "");
          ct.results[ct.idx] = { ok: isOk, picked: ct.draft || "" };
          if (isOk) ct.correct += 1;
          state.showHint = false;
          state.showExplain = !isOk;
          renderCurrentView();
          return;
        }

        var ctOpt = e.target.closest("[data-ir-ctopt]");
        if (ctOpt && state.candoTest) {
          var ctt = state.candoTest;
          if (!ctt.results[ctt.idx]) {
            var p = Number(ctOpt.getAttribute("data-ir-ctopt"));
            var okCt = p === ctt.items[ctt.idx].answer;
            ctt.results[ctt.idx] = { ok: okCt, picked: p };
            if (okCt) ctt.correct += 1;
            state.showHint = false;
            state.showExplain = !okCt;
            renderCurrentView();
          }
          return;
        }

        if (e.target.closest("#btnIrNextCando") && state.candoTest) {
          var c = state.candoTest;
          state.showHint = false;
          state.showExplain = false;
          if (c.idx + 1 < c.items.length) {
            c.idx += 1;
            c.draft = "";
          } else {
            c.finished = true;
            var passAll = c.correct === c.items.length;
            var scoreStr = c.correct + "/" + c.items.length;
            var vsC = getVolStore(c.vol);
            T.appendCandoLog(vsC, { no: c.no, pass: passAll, score: scoreStr });
            if (passAll) T.setCandoVerified(vsC, c.no, scoreStr);
            T.evaluateCandoAchievements(state.store, META);
            saveStore();
          }
          renderCurrentView();
          return;
        }

        if (e.target.closest("#btnIrExport")) {
          var payload = T.buildBackupJson(state.store);
          var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "mnn-n4-irodori-a2-backup-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          state.backupMsg = "✅ File backup Irodori A2 berhasil diunduh.";
          state.backupErr = false;
          renderCurrentView();
          return;
        }

        if (e.target.closest("#btnIrImport")) {
          var inp = $("irImportInput");
          if (inp) inp.click();
          return;
        }

        // Kotoba Studio multi-mode & filter
        var vvBtn = e.target.closest("[data-ir-vview]");
        if (vvBtn) {
          state.vocabView = vvBtn.getAttribute("data-ir-vview") || "grid";
          state.vocabFlashIdx = 0;
          state.vocabFlashFlipped = false;
          renderCurrentView();
          return;
        }
        var vfBtn = e.target.closest("[data-ir-vfilter]");
        if (vfBtn) {
          state.vocabFilter = vfBtn.getAttribute("data-ir-vfilter") || "all";
          state.vocabFlashIdx = 0;
          state.vocabFlashFlipped = false;
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrFlashFlip")) {
          state.vocabFlashFlipped = !state.vocabFlashFlipped;
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrFlashPrev")) {
          state.vocabFlashIdx = Math.max(0, (state.vocabFlashIdx || 0) - 1);
          state.vocabFlashFlipped = false;
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrFlashNext")) {
          state.vocabFlashIdx = (state.vocabFlashIdx || 0) + 1;
          state.vocabFlashFlipped = false;
          renderCurrentView();
          return;
        }

        // Kuis Hub Gabungan
        var hubStart = e.target.closest("[data-ir-hub-start]");
        if (hubStart) {
          var hModeId = hubStart.getAttribute("data-ir-hub-start");
          var hBuilt = buildQuizHubPool(activeVol(), hModeId);
          if (hBuilt.questions.length) {
            state.showHint = false;
            state.showExplain = false;
            state.quizHub = {
              vol: activeVol(),
              mode: hBuilt.mode.id,
              label: hBuilt.mode.title,
              questions: hBuilt.questions,
              idx: 0,
              answers: {},
              correct: 0,
              finished: false
            };
            renderCurrentView();
          }
          return;
        }
        var hubOpt = e.target.closest("[data-ir-hubopt]");
        if (hubOpt && state.quizHub && !state.quizHub.finished) {
          var hoi = Number(hubOpt.getAttribute("data-ir-hubopt"));
          var qh = state.quizHub;
          if (qh.answers[qh.idx] === undefined) {
            qh.answers[qh.idx] = hoi;
            var hOk = hoi === qh.questions[qh.idx].answer;
            if (hOk) qh.correct += 1;
            state.showHint = false;
            state.showExplain = !hOk;
            T.recordAttempt(getVolStore(qh.vol), qh.questions[qh.idx].id, hOk);
            saveStore();
            renderCurrentView();
          }
          return;
        }
        if (e.target.closest("#btnIrHubNext") && state.quizHub) {
          var qhb = state.quizHub;
          state.showHint = false;
          state.showExplain = false;
          if (qhb.idx + 1 < qhb.questions.length) {
            qhb.idx += 1;
          } else {
            qhb.finished = true;
            var vsH = getVolStore(qhb.vol);
            var hPct = qhb.questions.length ? Math.round((qhb.correct / qhb.questions.length) * 100) : 0;
            var hPrev = vsH.hubBest[qhb.mode];
            vsH.hubBest[qhb.mode] = {
              bestPct: hPrev ? Math.max(Number(hPrev.bestPct) || 0, hPct) : hPct,
              correct: qhb.correct,
              total: qhb.questions.length
            };
            T.recordSessionHistory(vsH, { kind: "quiz_hub", label: qhb.label, correct: qhb.correct, total: qhb.questions.length });
            T.evaluateCandoAchievements(state.store, META);
            saveStore();
          }
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrHubBackLobby")) {
          state.quizHub = null;
          renderCurrentView();
          return;
        }

        // Latihan Ketik & Susun Blok Kana
        var drImode = e.target.closest("[data-ir-drill-imode]");
        if (drImode) {
          state.drillInputMode = drImode.getAttribute("data-ir-drill-imode") === "blocks" ? "blocks" : "type";
          renderCurrentView();
          return;
        }
        var drStart = e.target.closest("[data-ir-drill-start]");
        if (drStart) {
          var dModeId = drStart.getAttribute("data-ir-drill-start");
          var dBuilt = buildDrillPool(activeVol(), dModeId);
          if (dBuilt.items.length) {
            state.showHint = false;
            state.showExplain = false;
            state.drillSession = {
              vol: activeVol(),
              mode: dBuilt.mode.id,
              label: dBuilt.mode.title,
              inputMode: state.drillInputMode,
              items: dBuilt.items,
              idx: 0,
              draft: "",
              pickedBlocks: [],
              results: {},
              correct: 0,
              finished: false
            };
            renderCurrentView();
          }
          return;
        }
        var blkPick = e.target.closest("[data-ir-block-pick]");
        if (blkPick && state.drillSession && !state.drillSession.results[state.drillSession.idx]) {
          var uid = blkPick.getAttribute("data-ir-block-pick");
          if (state.drillSession.pickedBlocks.indexOf(uid) < 0) {
            state.drillSession.pickedBlocks.push(uid);
            renderCurrentView();
          }
          return;
        }
        if (e.target.closest("#btnIrBlockPop") && state.drillSession && !state.drillSession.results[state.drillSession.idx]) {
          state.drillSession.pickedBlocks.pop();
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrBlockClear") && state.drillSession && !state.drillSession.results[state.drillSession.idx]) {
          state.drillSession.pickedBlocks = [];
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrCheckDrill") && state.drillSession && !state.drillSession.results[state.drillSession.idx]) {
          var ds = state.drillSession;
          var dIt = ds.items[ds.idx];
          var userAns = ds.inputMode === "blocks"
            ? (ds.pickedBlocks || []).map(function (u) {
                var f = ((dIt.blockData && dIt.blockData.blocks) || []).find(function (b) { return b.uid === u; });
                return f ? f.text : "";
              }).join("")
            : (ds.draft || "");
          var dOk = T.isCandoTypeAnswerCorrect(dIt, userAns);
          ds.results[ds.idx] = { ok: dOk, picked: userAns };
          if (dOk) ds.correct += 1;
          state.showHint = false;
          state.showExplain = !dOk;
          T.recordAttempt(getVolStore(ds.vol), dIt.id, dOk);
          saveStore();
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrNextDrill") && state.drillSession) {
          var dr = state.drillSession;
          state.showHint = false;
          state.showExplain = false;
          if (dr.idx + 1 < dr.items.length) {
            dr.idx += 1;
            dr.draft = "";
            dr.pickedBlocks = [];
          } else {
            dr.finished = true;
            var vsD = getVolStore(dr.vol);
            var dPct = dr.items.length ? Math.round((dr.correct / dr.items.length) * 100) : 0;
            var dPrev = vsD.drillBest[dr.mode];
            vsD.drillBest[dr.mode] = {
              bestPct: dPrev ? Math.max(Number(dPrev.bestPct) || 0, dPct) : dPct,
              correct: dr.correct,
              total: dr.items.length
            };
            T.recordSessionHistory(vsD, { kind: "drill", label: dr.label, correct: dr.correct, total: dr.items.length });
            T.evaluateCandoAchievements(state.store, META);
            saveStore();
          }
          renderCurrentView();
          return;
        }
        if (e.target.closest("#btnIrDrillBackLobby")) {
          state.drillSession = null;
          renderCurrentView();
        }
      });
    }
  }

  function init() {
    state.theme = loadTheme();
    state.store = loadStore();
    applyTheme(state.theme);
    bindEvents();
    try {
      if (
        navigator.serviceWorker &&
        typeof navigator.serviceWorker.register === "function" &&
        window.location &&
        /^https?:$/i.test(String(window.location.protocol || ""))
      ) {
        navigator.serviceWorker.register("../sw.js").catch(function () {});
      }
    } catch (e) {}
    if (activeVol() === "s2") ensureVolumeLoaded("s2");
    applyHashRoute();
    window.__N4_BOOTED__ = true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
