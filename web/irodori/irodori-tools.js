/* Irodori A2 (初級 1 & 2) — Utilitas Murni, 4 Mode Baca, Store 2-Jilid, Achievement, & Uji Can-do
 * Storage terisolasi: mnn_n4_irodori_a2_v1 (zero mutation ke mnn_n4_profiles_v1).
 */
(function (root) {
  "use strict";

  var STORAGE_KEY = "mnn_n4_irodori_a2_v1";
  var READING_AIDS = ["furigana", "kanji_only", "kana_only", "romaji"];
  var MAX_CANDO_LOG = 250;
  var FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf\u3005\u30f6]+|[0-9０-９]+(?:つ|キロ)|[A-Za-z][A-Za-z0-9-]*)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g;

  var CANDO_ACHIEVEMENTS = [
    { id: "klaim-pertama", icon: "☆", title: "Klaim Pertama A2", desc: "Menandai 1 Can-do sebagai ☆☆☆ Mandiri." },
    { id: "klaim-15", icon: "✍️", title: "15 Can-do Mandiri", desc: "Menandai 15 Can-do sebagai ☆☆☆ Mandiri." },
    { id: "klaim-35", icon: "📘", title: "35 Can-do Mandiri", desc: "Menandai separuh Can-do satu jilid sebagai ☆☆☆ Mandiri." },
    { id: "klaim-s1-all", icon: "🏅", title: "Shokyuu 1 Mandiri (69/69)", desc: "Seluruh 69 Can-do Shokyuu 1 berstatus Mandiri." },
    { id: "klaim-s2-all", icon: "🥇", title: "Shokyuu 2 Mandiri (78/78)", desc: "Seluruh 78 Can-do Shokyuu 2 berstatus Mandiri." },
    { id: "teruji-pertama", icon: "✅", title: "Lulus Uji Pertama", desc: "Lulus Uji Can-do pertamamu tanpa hint." },
    { id: "teruji-10", icon: "🧪", title: "Teruji 10 Can-do", desc: "10 Can-do berstatus ✅ Teruji." },
    { id: "teruji-25", icon: "🎯", title: "Teruji 25 Can-do", desc: "25 Can-do berstatus ✅ Teruji." },
    { id: "teruji-50", icon: "🚀", title: "Teruji 50 Can-do", desc: "50 Can-do berstatus ✅ Teruji." },
    { id: "teruji-s1-all", icon: "👑", title: "Master Shokyuu 1", desc: "Seluruh 69 Can-do Shokyuu 1 lulus uji." },
    { id: "teruji-s2-all", icon: "🏆", title: "Master Shokyuu 2", desc: "Seluruh 78 Can-do Shokyuu 2 lulus uji." },
    { id: "teruji-a2-all", icon: "💎", title: "Legenda Irodori A2 (147)", desc: "Seluruh 147 Can-do gabungan A2 lulus uji." },
    { id: "gelombang-1", icon: "🌊", title: "Gelombang 1 Teruji", desc: "Semua Can-do Bab 1–6 pada jilid aktif lulus uji." },
    { id: "gelombang-2", icon: "🌊", title: "Gelombang 2 Teruji", desc: "Semua Can-do Bab 7–12 pada jilid aktif lulus uji." },
    { id: "gelombang-3", icon: "🌊", title: "Gelombang 3 Teruji", desc: "Semua Can-do Bab 13–18 pada jilid aktif lulus uji." },
    { id: "comeback", icon: "💪", title: "Bangkit Kembali", desc: "Lulus uji sebuah Can-do setelah sebelumnya gagal." },
    { id: "uji-ulang", icon: "🔁", title: "Tuntas Ulang", desc: "Lulus uji dua kali pada Can-do yang sama." },
    { id: "kuis-pertama", icon: "🎯", title: "Kuis Bab Pertama", desc: "Menyelesaikan Kuis pada 1 Bab." },
    { id: "kuis-9-bab", icon: "📗", title: "Separuh Kuis Jilid", desc: "Menyelesaikan Kuis pada 9 Bab berbeda." },
    { id: "kuis-18-bab", icon: "🎖️", title: "Semua Kuis 18 Bab", desc: "Menyelesaikan Kuis pada seluruh 18 Bab satu jilid." },
    { id: "kuis-sempurna", icon: "💯", title: "Kuis Bab Sempurna", desc: "Meraih skor 100% pada salah satu Kuis Bab." },
    { id: "gabungan-pertama", icon: "🧩", title: "Kuis Hub Pertama", desc: "Menyelesaikan 1 sesi Kuis Gabungan." },
    { id: "gabungan-lulus", icon: "🔥", title: "Skenario A2 Mantap", desc: "Meraih skor ≥80% pada Kuis Gabungan." },
    { id: "drill-pertama", icon: "⌨️", title: "Latihan Ketik Pertama", desc: "Menyelesaikan 1 sesi Latihan Ketik." },
    { id: "drill-lulus", icon: "⚡", title: "Ketik Cepat Mantap", desc: "Meraih skor ≥80% pada Latihan Ketik." },
    { id: "vocab-100", icon: "📚", title: "100 Kosakata A2", desc: "Menandai 100 kata/ungkapan Irodori A2 sebagai Hafal." }
  ];

  function isPlainObject(v) {
    return Boolean(v) && typeof v === "object" && !Array.isArray(v);
  }

  function escapeHtml(raw) {
    return String(raw == null ? "" : raw)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripToPureKana(rawText) {
    return String(rawText == null ? "" : rawText)
      .replace(FURIGANA_PAIR_RE, "$2")
      .replace(/\{[^|}]+\|([^}]+)\}/g, "$1");
  }

  function stripToKanjiText(rawText) {
    return String(rawText == null ? "" : rawText)
      .replace(FURIGANA_PAIR_RE, "$1")
      .replace(/\{([^|}]+)\|[^}]+\}/g, "$1");
  }

  function katakanaToHiragana(rawText) {
    return String(rawText == null ? "" : rawText).replace(/[\u30a1-\u30f6]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0x60);
    });
  }

  function sanitizeSearchDir(dir) {
    return dir === "jp-id" || dir === "id-jp" ? dir : "all";
  }

  function scoreIrodoriText(target, q, isCompact) {
    if (!target || !q) return 0;
    if (target === q) return 1;
    if (target.indexOf(q) === 0) return 2;
    if (!isCompact) {
      var words = target.split(/[\s,;/()（）・「」『』、。.!！?？\-]+/);
      for (var i = 0; i < words.length; i++) {
        if (words[i] && words[i].indexOf(q) === 0) return 2;
      }
    }
    if (target.indexOf(q) >= 0) return 3;
    return 0;
  }

  function searchIrodoriKotoba(items, query, opts) {
    var safeOpts = opts || {};
    var dir = sanitizeSearchDir(safeOpts.dir);
    var rawQ = String(query == null ? "" : query).trim();
    if (!rawQ) {
      return { query: "", dir: dir, total: 0, results: [], hasMore: false };
    }
    var list = Array.isArray(items) ? items : [];
    var qLow = rawQ.toLowerCase();
    var qCompact = qLow.replace(/[\s'-]+/g, "");
    var qHira = katakanaToHiragana(rawQ).toLowerCase().replace(/\s+/g, "");
    var matched = [];

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (!it || typeof it !== "object") continue;
      var jpRaw = String(it.jp || (it.item && it.item.jp) || "");
      var romRaw = String(it.romaji || (it.item && it.item.romaji) || "");
      var idRaw = it.arti != null
        ? String(it.arti)
        : (it.item && it.item.id != null ? String(it.item.id) : (it.id != null ? String(it.id) : ""));

      var jpKanji = stripToKanjiText(jpRaw).toLowerCase();
      var jpKana = stripToPureKana(jpRaw).toLowerCase();
      var jpKanaHira = katakanaToHiragana(jpKana).replace(/\s+/g, "");
      var romLow = romRaw.toLowerCase().trim();
      var romCompact = romLow.replace(/[\s'-]+/g, "");
      var idLow = idRaw.toLowerCase();

      var jpScore = 0;
      if (dir === "all" || dir === "jp-id") {
        var scores = [
          scoreIrodoriText(jpKanji, qLow, false),
          scoreIrodoriText(jpKana, qLow, false),
          scoreIrodoriText(jpKanaHira, qHira, true),
          scoreIrodoriText(romLow, qLow, false),
          qCompact ? scoreIrodoriText(romCompact, qCompact, true) : 0
        ];
        for (var s = 0; s < scores.length; s++) {
          if (scores[s] > 0 && (jpScore === 0 || scores[s] < jpScore)) jpScore = scores[s];
        }
      }

      var idScore = (dir === "all" || dir === "id-jp") ? scoreIrodoriText(idLow, qLow, false) : 0;
      var best = dir === "jp-id" ? jpScore : (dir === "id-jp" ? idScore : (jpScore && idScore ? Math.min(jpScore, idScore) : (jpScore || idScore)));
      if (best > 0) {
        matched.push({
          item: it,
          rank: best,
          volRank: (it.vol === "s2" ? 2 : 1),
          bab: Number(it.babNum || it.bab) || 0,
          idx: i
        });
      }
    }

    matched.sort(function (a, b) {
      return (a.rank - b.rank) || (a.volRank - b.volRank) || (a.bab - b.bab) || (a.idx - b.idx);
    });
    var total = matched.length;
    var rawLimit = safeOpts.limit;
    var limit = (rawLimit === 0 || rawLimit === "all")
      ? total
      : (Number.isFinite(Number(rawLimit)) && Number(rawLimit) > 0 ? Math.floor(Number(rawLimit)) : 20);
    var sliced = matched.slice(0, limit).map(function (m) { return m.item; });
    return { query: rawQ, dir: dir, total: total, results: sliced, hasMore: total > sliced.length };
  }

  function renderJpByAid(rawText, readingAid) {
    var aid = READING_AIDS.indexOf(readingAid) >= 0 ? readingAid : "furigana";
    var escaped = escapeHtml(rawText == null ? "" : rawText);
    if (aid === "kanji_only") {
      return escaped
        .replace(FURIGANA_PAIR_RE, "$1")
        .replace(/\{([^|}]+)\|[^}]+\}/g, "$1");
    }
    if (aid === "kana_only") {
      return escaped
        .replace(FURIGANA_PAIR_RE, "$2")
        .replace(/\{[^|}]+\|([^}]+)\}/g, "$1");
    }
    return escaped
      .replace(FURIGANA_PAIR_RE, "<ruby>$1<rt>$2</rt></ruby>")
      .replace(/\{([^|}]+)\|([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>");
  }

  function clampCandoLevel(val) {
    var n = Math.floor(Number(val) || 0);
    return Math.max(0, Math.min(3, n));
  }

  function dedupeStrings(arr) {
    if (!Array.isArray(arr)) return [];
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var s = String(arr[i] == null ? "" : arr[i]).trim();
      if (s && !seen[s]) { seen[s] = true; out.push(s); }
    }
    return out;
  }

  function createEmptyVolumeStore() {
    return {
      candoLevels: {},
      candoVerified: {},
      candoLog: [],
      vocabMastered: [],
      cardMastered: [],
      quizScores: {},
      wrongIds: [],
      hubBest: {},
      drillBest: {},
      seenCounts: {},
      history: []
    };
  }

  function normalizeVolumeStore(raw) {
    var base = createEmptyVolumeStore();
    if (!isPlainObject(raw)) return base;

    if (isPlainObject(raw.candoLevels)) {
      Object.keys(raw.candoLevels).forEach(function (k) {
        var lvl = clampCandoLevel(raw.candoLevels[k]);
        if (lvl > 0) base.candoLevels[String(k)] = lvl;
      });
    }
    if (isPlainObject(raw.candoVerified)) {
      Object.keys(raw.candoVerified).forEach(function (k) {
        var v = raw.candoVerified[k];
        if (v === true) base.candoVerified[String(k)] = { at: 0, score: "" };
        else if (isPlainObject(v)) {
          base.candoVerified[String(k)] = {
            at: Math.max(0, Math.floor(Number(v.at) || 0)),
            score: String(v.score || "")
          };
        }
      });
    }
    base.candoLog = Array.isArray(raw.candoLog)
      ? raw.candoLog.filter(isPlainObject).slice(0, MAX_CANDO_LOG)
      : [];
    base.vocabMastered = dedupeStrings(raw.vocabMastered);
    base.cardMastered = dedupeStrings(raw.cardMastered);
    base.quizScores = isPlainObject(raw.quizScores) ? Object.assign({}, raw.quizScores) : {};
    base.wrongIds = dedupeStrings(raw.wrongIds);
    base.hubBest = isPlainObject(raw.hubBest) ? Object.assign({}, raw.hubBest) : {};
    base.drillBest = isPlainObject(raw.drillBest) ? Object.assign({}, raw.drillBest) : {};
    base.seenCounts = isPlainObject(raw.seenCounts) ? Object.assign({}, raw.seenCounts) : {};
    base.history = Array.isArray(raw.history) ? raw.history.filter(isPlainObject).slice(0, 60) : [];
    return base;
  }

  function normalizeStore(raw) {
    var s = isPlainObject(raw) ? raw : {};
    var activeVolume = s.activeVolume === "s2" ? "s2" : "s1";
    var readingAid = READING_AIDS.indexOf(s.readingAid) >= 0 ? s.readingAid : "furigana";
    var rate = Number(s.speechRate);
    if (!Number.isFinite(rate) || (rate !== 0.75 && rate !== 1.0)) rate = 1.0;
    var vols = isPlainObject(s.volumes) ? s.volumes : {};
    return {
      version: 1,
      activeVolume: activeVolume,
      readingAid: readingAid,
      showRomaji: s.showRomaji !== false,
      speechRate: rate,
      achievements: dedupeStrings(s.achievements),
      volumes: {
        s1: normalizeVolumeStore(vols.s1),
        s2: normalizeVolumeStore(vols.s2)
      }
    };
  }

  function getCandoLevel(volStore, no) {
    if (!volStore || !volStore.candoLevels) return 0;
    return clampCandoLevel(volStore.candoLevels[String(no)]);
  }

  function setCandoLevel(volStore, no, level) {
    if (!volStore) return;
    volStore.candoLevels = volStore.candoLevels || {};
    var key = String(no);
    var lvl = clampCandoLevel(level);
    if (lvl === 0) delete volStore.candoLevels[key];
    else volStore.candoLevels[key] = lvl;
  }

  function getCandoVerified(volStore, no) {
    if (!volStore || !volStore.candoVerified) return null;
    return volStore.candoVerified[String(no)] || null;
  }

  function setCandoVerified(volStore, no, score) {
    if (!volStore) return;
    volStore.candoVerified = volStore.candoVerified || {};
    volStore.candoVerified[String(no)] = { at: Date.now(), score: String(score || "") };
  }

  function resetCandoVerified(volStore, no) {
    if (!volStore || !volStore.candoVerified) return;
    delete volStore.candoVerified[String(no)];
  }

  function resetLessonVerified(volStore, candoIds) {
    if (!volStore || !volStore.candoVerified) return;
    (candoIds || []).forEach(function (no) { delete volStore.candoVerified[String(no)]; });
  }

  function resetAllVerified(volStore) {
    if (!volStore) return;
    volStore.candoVerified = {};
  }

  function appendCandoLog(volStore, entry) {
    if (!volStore) return;
    volStore.candoLog = Array.isArray(volStore.candoLog) ? volStore.candoLog : [];
    volStore.candoLog.unshift({
      no: String(entry.no || ""),
      pass: Boolean(entry.pass),
      score: String(entry.score || ""),
      at: Date.now()
    });
    if (volStore.candoLog.length > MAX_CANDO_LOG) {
      volStore.candoLog = volStore.candoLog.slice(0, MAX_CANDO_LOG);
    }
  }

  function recordAttempt(volStore, id, isCorrect) {
    if (!volStore) return;
    var key = String(id || "");
    if (!key) return;
    volStore.seenCounts = volStore.seenCounts || {};
    volStore.seenCounts[key] = (Number(volStore.seenCounts[key]) || 0) + 1;
    var wrongs = new Set(volStore.wrongIds || []);
    if (isCorrect) wrongs.delete(key);
    else wrongs.add(key);
    volStore.wrongIds = Array.from(wrongs);
  }

  function recordSessionHistory(volStore, entry) {
    if (!volStore) return;
    volStore.history = Array.isArray(volStore.history) ? volStore.history : [];
    volStore.history.unshift({
      kind: String(entry.kind || "quiz"),
      label: String(entry.label || ""),
      correct: Math.max(0, Math.floor(Number(entry.correct) || 0)),
      total: Math.max(0, Math.floor(Number(entry.total) || 0)),
      pct: entry.total ? Math.round(((Number(entry.correct) || 0) / Number(entry.total)) * 100) : 0,
      at: Date.now()
    });
    if (volStore.history.length > 60) volStore.history = volStore.history.slice(0, 60);
  }

  function orderLeastSeen(items, seenCounts) {
    var map = seenCounts || {};
    return (items || []).slice().sort(function (a, b) {
      var ka = String((a && a.id) || "");
      var kb = String((b && b.id) || "");
      return (Number(map[ka]) || 0) - (Number(map[kb]) || 0);
    });
  }

  function shuffleCopy(arr) {
    var out = (arr || []).slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function prepareQuizQuestion(q) {
    if (!q || !Array.isArray(q.options)) return q;
    var indexed = q.options.map(function (text, idx) {
      return {
        text: text,
        romaji: Array.isArray(q.optionRomajis) ? q.optionRomajis[idx] || "" : "",
        isAns: idx === Number(q.answer)
      };
    });
    var shuffled = shuffleCopy(indexed);
    return Object.assign({}, q, {
      options: shuffled.map(function (x) { return x.text; }),
      optionRomajis: shuffled.map(function (x) { return x.romaji; }),
      answer: shuffled.findIndex(function (x) { return x.isAns; })
    });
  }

  function normalizeAnswerInput(raw) {
    return String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/[\s　。、,.!?！？「」『』・~〜]/g, "");
  }

  function isCandoTypeAnswerCorrect(item, userInput) {
    var normUser = normalizeAnswerInput(userInput);
    if (!normUser) return false;
    var acceptedList = Array.isArray(item && item.accepted) ? item.accepted.slice() : [];
    if (item && item.answer) {
      acceptedList.push(item.answer);
      acceptedList.push(stripToPureKana(item.answer));
      acceptedList.push(stripToKanjiText(item.answer));
    }
    return acceptedList.some(function (cand) {
      var cNorm = normalizeAnswerInput(cand);
      return cNorm && cNorm === normUser;
    });
  }

  function buildPhraseKanaBlocks(rawText) {
    var kana = stripToPureKana(rawText).replace(/[\s　。、,.!?！？「」『』]/g, "");
    var chars = Array.from(kana);
    var chunks = [];
    for (var i = 0; i < chars.length; i += 2) {
      chunks.push(chars.slice(i, i + 2).join(""));
    }
    var distPool = ["ます", "です", "した", "ない", "から", "まで", "して", "れる"];
    var distractors = [];
    for (var d = 0; d < distPool.length && distractors.length < 2; d++) {
      if (chunks.indexOf(distPool[d]) < 0) distractors.push(distPool[d]);
    }
    return {
      chunks: chunks,
      answer: kana,
      blocks: shuffleCopy(chunks.concat(distractors)).map(function (text, idx) {
        return { text: text, uid: idx + "-" + text };
      })
    };
  }

  function summarizeVolumeStats(volStore, volMeta) {
    var vs = volStore || createEmptyVolumeStore();
    var candos = (volMeta && volMeta.candos) || [];
    var lessons = (volMeta && volMeta.lessons) || [];
    var total = candos.length;
    var mandiri = 0;
    var almost = 0;
    var help = 0;
    var verified = 0;
    candos.forEach(function (c) {
      var lvl = getCandoLevel(vs, c.no);
      if (lvl === 3) mandiri++;
      else if (lvl === 2) almost++;
      else if (lvl === 1) help++;
      if (getCandoVerified(vs, c.no)) verified++;
    });
    var quizDone = Object.keys(vs.quizScores || {}).length;
    var quizPerfect = Object.values(vs.quizScores || {}).some(function (s) { return Number(s && s.bestPct) === 100; });
    var waveVerified = { 1: true, 2: true, 3: true };
    [1, 2, 3].forEach(function (w) {
      var wCandos = lessons.filter(function (l) { return l.wave === w; }).reduce(function (acc, l) {
        return acc.concat(l.candoIds || []);
      }, []);
      waveVerified[w] = wCandos.length > 0 && wCandos.every(function (no) { return Boolean(getCandoVerified(vs, no)); });
    });
    return {
      total: total,
      mandiri: mandiri,
      almost: almost,
      help: help,
      verified: verified,
      vocabMastered: (vs.vocabMastered || []).length,
      cardMastered: (vs.cardMastered || []).length,
      quizDone: quizDone,
      quizPerfect: quizPerfect,
      wrongCount: (vs.wrongIds || []).length,
      waveVerified: waveVerified
    };
  }

  function summarizeCombinedA2Stats(store, meta) {
    var vols = (meta && meta.volumes) || {};
    var s1Meta = vols.s1 || { candos: [], lessons: [] };
    var s2Meta = vols.s2 || { candos: [], lessons: [] };
    var s1Stats = summarizeVolumeStats(store && store.volumes && store.volumes.s1, s1Meta);
    var s2Stats = summarizeVolumeStats(store && store.volumes && store.volumes.s2, s2Meta);
    return {
      s1: s1Stats,
      s2: s2Stats,
      totalCandos: s1Stats.total + s2Stats.total,
      totalMandiri: s1Stats.mandiri + s2Stats.mandiri,
      totalVerified: s1Stats.verified + s2Stats.verified,
      totalVocabMastered: s1Stats.vocabMastered + s2Stats.vocabMastered,
      totalQuizDone: s1Stats.quizDone + s2Stats.quizDone
    };
  }

  function evaluateCandoAchievements(store, meta) {
    var comb = summarizeCombinedA2Stats(store, meta);
    var s1Store = (store && store.volumes && store.volumes.s1) || createEmptyVolumeStore();
    var s2Store = (store && store.volumes && store.volumes.s2) || createEmptyVolumeStore();
    var failMap = {};
    var passMap = {};
    [["s1", s1Store.candoLog || []], ["s2", s2Store.candoLog || []]].forEach(function (pair) {
      var volPrefix = pair[0];
      pair[1].forEach(function (l) {
        var key = volPrefix + ":" + String(l && l.no || "");
        if (l && l.pass) passMap[key] = (passMap[key] || 0) + 1;
        else failMap[key] = true;
      });
    });
    var hasComeback = Object.keys(passMap).some(function (key) { return failMap[key]; });
    var hasRepeatPass = Object.values(passMap).some(function (n) { return n >= 2; });
    var hubVals = Object.values(s1Store.hubBest || {}).concat(Object.values(s2Store.hubBest || {}));
    var drillVals = Object.values(s1Store.drillBest || {}).concat(Object.values(s2Store.drillBest || {}));

    var unlockCheck = {
      "klaim-pertama": comb.totalMandiri >= 1,
      "klaim-15": comb.totalMandiri >= 15,
      "klaim-35": Math.max(comb.s1.mandiri, comb.s2.mandiri) >= 35,
      "klaim-s1-all": comb.s1.total > 0 && comb.s1.mandiri >= comb.s1.total,
      "klaim-s2-all": comb.s2.total > 0 && comb.s2.mandiri >= comb.s2.total,
      "teruji-pertama": comb.totalVerified >= 1,
      "teruji-10": comb.totalVerified >= 10,
      "teruji-25": comb.totalVerified >= 25,
      "teruji-50": comb.totalVerified >= 50,
      "teruji-s1-all": comb.s1.total > 0 && comb.s1.verified >= comb.s1.total,
      "teruji-s2-all": comb.s2.total > 0 && comb.s2.verified >= comb.s2.total,
      "teruji-a2-all": comb.totalCandos > 0 && comb.totalVerified >= comb.totalCandos,
      "gelombang-1": comb.s1.waveVerified[1] || comb.s2.waveVerified[1],
      "gelombang-2": comb.s1.waveVerified[2] || comb.s2.waveVerified[2],
      "gelombang-3": comb.s1.waveVerified[3] || comb.s2.waveVerified[3],
      "comeback": hasComeback,
      "uji-ulang": hasRepeatPass,
      "kuis-pertama": comb.totalQuizDone >= 1,
      "kuis-9-bab": Math.max(comb.s1.quizDone, comb.s2.quizDone) >= 9,
      "kuis-18-bab": Math.max(comb.s1.quizDone, comb.s2.quizDone) >= 18,
      "kuis-sempurna": comb.s1.quizPerfect || comb.s2.quizPerfect,
      "gabungan-pertama": hubVals.length >= 1,
      "gabungan-lulus": hubVals.some(function (h) { return Number(h && h.bestPct) >= 80; }),
      "drill-pertama": drillVals.length >= 1,
      "drill-lulus": drillVals.some(function (d) { return Number(d && d.bestPct) >= 80; }),
      "vocab-100": comb.totalVocabMastered >= 100
    };

    var existing = new Set((store && store.achievements) || []);
    var newlyUnlocked = [];
    CANDO_ACHIEVEMENTS.forEach(function (a) {
      if (unlockCheck[a.id] && !existing.has(a.id)) {
        existing.add(a.id);
        newlyUnlocked.push(a);
      }
    });
    if (store) store.achievements = Array.from(existing);
    return {
      list: CANDO_ACHIEVEMENTS.map(function (a) {
        return Object.assign({}, a, { unlocked: existing.has(a.id) });
      }),
      newlyUnlocked: newlyUnlocked
    };
  }

  function buildBackupJson(store) {
    return {
      app: "mnn-n4-irodori-a2",
      version: 1,
      exportedAt: new Date().toISOString(),
      data: normalizeStore(store)
    };
  }

  function parseBackupJson(text) {
    try {
      var parsed = JSON.parse(String(text || ""));
      if (!isPlainObject(parsed) || parsed.app !== "mnn-n4-irodori-a2" || !isPlainObject(parsed.data)) {
        return { ok: false, error: "File bukan backup Irodori A2 (mnn-n4-irodori-a2) yang valid." };
      }
      return { ok: true, store: normalizeStore(parsed.data) };
    } catch (e) {
      return { ok: false, error: "Gagal membaca file JSON backup." };
    }
  }

  root.MNN_IRODORI_TOOLS = {
    STORAGE_KEY: STORAGE_KEY,
    READING_AIDS: READING_AIDS,
    CANDO_ACHIEVEMENTS: CANDO_ACHIEVEMENTS,
    escapeHtml: escapeHtml,
    renderJpByAid: renderJpByAid,
    stripToPureKana: stripToPureKana,
    stripToKanjiText: stripToKanjiText,
    katakanaToHiragana: katakanaToHiragana,
    sanitizeSearchDir: sanitizeSearchDir,
    searchIrodoriKotoba: searchIrodoriKotoba,
    normalizeStore: normalizeStore,
    normalizeVolumeStore: normalizeVolumeStore,
    getCandoLevel: getCandoLevel,
    setCandoLevel: setCandoLevel,
    getCandoVerified: getCandoVerified,
    setCandoVerified: setCandoVerified,
    resetCandoVerified: resetCandoVerified,
    resetLessonVerified: resetLessonVerified,
    resetAllVerified: resetAllVerified,
    appendCandoLog: appendCandoLog,
    evaluateCandoAchievements: evaluateCandoAchievements,
    recordAttempt: recordAttempt,
    recordSessionHistory: recordSessionHistory,
    orderLeastSeen: orderLeastSeen,
    prepareQuizQuestion: prepareQuizQuestion,
    isCandoTypeAnswerCorrect: isCandoTypeAnswerCorrect,
    buildPhraseKanaBlocks: buildPhraseKanaBlocks,
    summarizeVolumeStats: summarizeVolumeStats,
    summarizeCombinedA2Stats: summarizeCombinedA2Stats,
    buildBackupJson: buildBackupJson,
    parseBackupJson: parseBackupJson
  };
})(typeof window !== "undefined" ? window : globalThis);
