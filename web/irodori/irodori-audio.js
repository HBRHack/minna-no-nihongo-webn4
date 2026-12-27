/* Irodori A2 — Engine Audio TTS ja-JP (Suara Pria/Wanita, Kecepatan 1.0x/0.75x, Kana Bersih)
 * Mengekspor window.MNN_IRODORI_AUDIO tanpa dependensi eksternal.
 */
(function (root) {
  "use strict";

  var FURIGANA_PAIR_RE = /([0-9０-９,]*[\u4e00-\u9faf\u3005\u30f6]+|[0-9０-９]+(?:つ|キロ)|[A-Za-z][A-Za-z0-9-]*)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g;
  var MALE_VOICE_RE = /ichiro|keita|otoya|hattori|daichi|naoki|takumi|kenji|male|man|男/i;
  var FEMALE_VOICE_RE = /haruka|ayumi|sayaka|kyoko|nanami|mayu|shiori|aoi|mizuki|o-ren|female|woman|女/i;
  var GOOGLE_FEMALE_RE = /google\s*日本語|google\s*japanese/i;

  var activeBtn = null;
  var safetyTimer = null;
  var queueTimer = null;
  var speakDelayTimer = null;
  var activeCancelFn = null;
  var lastCancelledAt = 0;

  var MALE_NAME_HINTS = /^(raka|budi|andi|kenji|tanaka|yamada|sato|takahashi|suzuki|watanabe|kobayashi|nakamura|kato|yoshida|ito|mori|daiki|kenta|sho|ren|haruto|minato|taro|pak|mr|bapak|mas|ayah|papa|kakek|kakak\s*l|adik\s*l|dokter|manajer|bos|staf\s*a|staff\s*a|a)$/i;
  var FEMALE_NAME_HINTS = /^(ayu|sari|rina|yuki|yui|hana|sakura|mio|mei|akari|haruka|mai|emi|kumi|mika|nana|ai|rika|ibu|bu|mrs|ms|mbak|mama|nenek|staf\s*b|staff\s*b|b)$/i;

  function getSynth() {
    try {
      return root && root.speechSynthesis ? root.speechSynthesis : null;
    } catch (e) {
      return null;
    }
  }

  function getUtterCtor() {
    try {
      return root && typeof root.SpeechSynthesisUtterance === "function"
        ? root.SpeechSynthesisUtterance
        : null;
    } catch (e) {
      return null;
    }
  }

  function clampRate(rate) {
    var n = Number(rate);
    if (!Number.isFinite(n) || n <= 0) return 1.0;
    return Math.max(0.5, Math.min(1.8, n));
  }

  function cleanSpeechText(raw) {
    var s = String(raw || "");
    if (!s) return "";
    // Ambil bacaan kana dari pasangan 漢字[かな] sebelum menghilangkan tag HTML/simbol.
    s = s.replace(/<rt[^>]*>[\s\S]*?<\/rt>/gi, "");
    s = s.replace(/<[^>]+>/g, " ");
    s = s.replace(/\{[^|}]+\|([^}]+)\}/g, "$1");
    s = s.replace(FURIGANA_PAIR_RE, "$2");
    s = s.replace(/[「」『』【】（）()［］[\]・]/g, " ");
    s = s.replace(/\s+/g, " ").trim();
    return s;
  }

  function calcSafetyTimeoutMs(text, rate) {
    var len = String(text || "").length;
    var r = clampRate(rate);
    return Math.min(45000, Math.max(12000, Math.round((len * 260) / r + 6000)));
  }

  function clearTimers() {
    if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    if (queueTimer) { clearTimeout(queueTimer); queueTimer = null; }
    if (speakDelayTimer) { clearTimeout(speakDelayTimer); speakDelayTimer = null; }
  }

  function resetButton(btn) {
    if (!btn) return;
    btn.classList.remove("is-playing");
    btn.removeAttribute("data-ir-playing");
  }

  function setButtonPlaying(btn) {
    if (activeBtn && activeBtn !== btn) resetButton(activeBtn);
    activeBtn = btn || null;
    if (activeBtn) {
      activeBtn.classList.add("is-playing");
      activeBtn.setAttribute("data-ir-playing", "1");
    }
  }

  function getVoices() {
    var synth = getSynth();
    if (!synth || typeof synth.getVoices !== "function") return [];
    try {
      var list = synth.getVoices() || [];
      return list.filter(function (v) {
        return v && /^ja(-|_|$)/i.test(String(v.lang || ""));
      });
    } catch (e) {
      return [];
    }
  }

  function assessSupport() {
    var synth = getSynth();
    var Utter = getUtterCtor();
    if (!synth || !Utter) {
      return {
        supported: false,
        hasJaVoice: false,
        voiceCount: 0,
        level: "none",
        message: "Browser ini belum mendukung pemutaran suara Jepang (Web Speech API)."
      };
    }
    var jaVoices = getVoices();
    if (jaVoices.length === 0) {
      return {
        supported: true,
        hasJaVoice: false,
        voiceCount: 0,
        level: "warn",
        message: "Suara Jepang (ja-JP) belum terdeteksi di perangkat ini. Audio mungkin diam sampai voice pack Jepang dipasang."
      };
    }
    return {
      supported: true,
      hasJaVoice: true,
      voiceCount: jaVoices.length,
      level: "ok",
      message: "Audio Jepang aktif (" + jaVoices.length + " suara ja-JP)."
    };
  }

  function inferGender(speaker, fallbackIdx) {
    var name = String(speaker || "").trim();
    if (!name) return fallbackIdx % 2 === 0 ? "male" : "female";
    if (MALE_NAME_HINTS.test(name)) return "male";
    if (FEMALE_NAME_HINTS.test(name)) return "female";
    return fallbackIdx % 2 === 0 ? "male" : "female";
  }

  function buildDialogSpeakerMap(lines) {
    var map = {};
    var seen = [];
    (lines || []).forEach(function (line) {
      var key = String((line && line.speaker) || "").trim() || "Speaker";
      if (!map[key]) {
        var idx = seen.length;
        seen.push(key);
        var explicit = line && (line.gender === "male" || line.gender === "female") ? line.gender : null;
        map[key] = { index: idx, gender: explicit || inferGender(key, idx) };
      }
    });
    return map;
  }

  function resolveVoiceForGender(gender, rate) {
    var jpVoices = getVoices();
    var safeRate = clampRate(rate);
    var g = gender === "female" ? "female" : "male";
    var males = jpVoices.filter(function (v) { return MALE_VOICE_RE.test((v.name || "") + " " + (v.voiceURI || "")); });
    var females = jpVoices.filter(function (v) { return FEMALE_VOICE_RE.test((v.name || "") + " " + (v.voiceURI || "")); });
    var chosen = null;
    var pitch = g === "male" ? 0.92 : 1.06;

    if (g === "male" && males.length) { chosen = males[0]; pitch = 1.0; }
    else if (g === "female" && females.length) { chosen = females[0]; pitch = 1.0; }
    else if (jpVoices.length >= 2) {
      var gFem = jpVoices.find(function (v) { return GOOGLE_FEMALE_RE.test(v.name || ""); });
      if (g === "female") { chosen = gFem || jpVoices[0]; pitch = 1.04; }
      else { chosen = jpVoices.find(function (v) { return v !== gFem; }) || jpVoices[1]; pitch = 0.9; }
    } else if (jpVoices.length === 1) {
      chosen = jpVoices[0];
      pitch = g === "male" ? 0.84 : 1.12;
    }

    return { voice: chosen, pitch: pitch, rate: safeRate, gender: g };
  }

  function describeVoiceStatus() {
    var st = assessSupport();
    if (!st.supported) return st.message;
    if (!st.hasJaVoice) return "Suara ja-JP belum ditemukan";
    return st.voiceCount + " suara ja-JP siap";
  }

  function isPlaying() {
    return Boolean(activeCancelFn);
  }

  function stop() {
    clearTimers();
    if (activeCancelFn) {
      var fn = activeCancelFn;
      activeCancelFn = null;
      fn();
    }
    var synth = getSynth();
    if (synth && typeof synth.cancel === "function") {
      try {
        synth.cancel();
        lastCancelledAt = Date.now();
      } catch (e) {}
    }
    if (activeBtn) {
      resetButton(activeBtn);
      activeBtn = null;
    }
  }

  function speakLine(rawText, opts) {
    opts = opts || {};
    stop();
    var text = cleanSpeechText(rawText);
    var synth = getSynth();
    var Utter = getUtterCtor();
    if (!text || !synth || !Utter) {
      if (typeof opts.onEnd === "function") opts.onEnd({ ok: false, reason: "unsupported" });
      return false;
    }

    var resolved = resolveVoiceForGender(opts.gender || "female", opts.rate || 1.0);
    setButtonPlaying(opts.button || null);
    var settled = false;

    function done(meta) {
      if (settled) return;
      settled = true;
      clearTimers();
      activeCancelFn = null;
      resetButton(opts.button || null);
      if (activeBtn === opts.button) activeBtn = null;
      if (typeof opts.onEnd === "function") opts.onEnd(meta || { ok: true });
    }

    activeCancelFn = function () {
      settled = true;
      clearTimers();
      resetButton(opts.button || null);
    };

    var launch = function () {
      if (settled) return;
      try {
        if (typeof synth.resume === "function") synth.resume();
        var utter = new Utter(text);
        utter.lang = "ja-JP";
        utter.rate = resolved.rate;
        utter.pitch = resolved.pitch;
        if (resolved.voice) utter.voice = resolved.voice;
        utter.onend = function () { done({ ok: true }); };
        utter.onerror = function (ev) {
          var err = ev && ev.error ? String(ev.error) : "error";
          done({ ok: false, reason: err });
        };
        safetyTimer = setTimeout(function () { done({ ok: false, reason: "timeout" }); }, calcSafetyTimeoutMs(text, resolved.rate));
        synth.speak(utter);
      } catch (e) {
        done({ ok: false, reason: "exception" });
      }
    };

    var sinceCancel = Date.now() - lastCancelledAt;
    if (sinceCancel < 50) speakDelayTimer = setTimeout(launch, 50);
    else launch();
    return true;
  }

  function playDialog(lines, opts) {
    opts = opts || {};
    stop();
    var arr = Array.isArray(lines) ? lines.filter(Boolean) : [];
    var synth = getSynth();
    var Utter = getUtterCtor();
    if (!arr.length || !synth || !Utter) {
      if (typeof opts.onFinish === "function") opts.onFinish({ ok: false });
      return false;
    }

    var speakerMap = buildDialogSpeakerMap(arr);
    var stopped = false;
    setButtonPlaying(opts.button || null);

    activeCancelFn = function () {
      stopped = true;
      clearTimers();
      resetButton(opts.button || null);
    };

    function runStep(idx) {
      if (stopped) return;
      if (idx >= arr.length) {
        activeCancelFn = null;
        resetButton(opts.button || null);
        if (typeof opts.onLine === "function") opts.onLine(-1);
        if (typeof opts.onFinish === "function") opts.onFinish({ ok: true });
        return;
      }
      var line = arr[idx];
      var text = cleanSpeechText(line.audio || line.jp || "");
      var spInfo = speakerMap[String(line.speaker || "").trim() || "Speaker"] || { gender: "female" };
      var resolved = resolveVoiceForGender(line.gender || spInfo.gender, opts.rate || 1.0);
      if (typeof opts.onLine === "function") opts.onLine(idx);

      if (!text) {
        queueTimer = setTimeout(function () { runStep(idx + 1); }, 250);
        return;
      }

      var stepped = false;
      var advance = function () {
        if (stopped || stepped) return;
        stepped = true;
        clearTimers();
        queueTimer = setTimeout(function () { runStep(idx + 1); }, opts.pauseMs || 420);
      };

      try {
        if (typeof synth.resume === "function") synth.resume();
        var utter = new Utter(text);
        utter.lang = "ja-JP";
        utter.rate = resolved.rate;
        utter.pitch = resolved.pitch;
        if (resolved.voice) utter.voice = resolved.voice;
        utter.onend = advance;
        utter.onerror = function (ev) {
          if (stopped || stepped) return;
          var err = ev && ev.error ? String(ev.error) : "error";
          if (err === "canceled" || err === "interrupted") return;
          stepped = true;
          stop();
          if (typeof opts.onLine === "function") opts.onLine(-1);
          if (typeof opts.onFinish === "function") opts.onFinish({ ok: false, reason: err });
        };
        safetyTimer = setTimeout(advance, calcSafetyTimeoutMs(text, resolved.rate));
        synth.speak(utter);
      } catch (e) {
        advance();
      }
    }

    var sinceCancel = Date.now() - lastCancelledAt;
    if (sinceCancel < 50) speakDelayTimer = setTimeout(function () { runStep(0); }, 50);
    else runStep(0);
    return true;
  }

  root.MNN_IRODORI_AUDIO = {
    cleanSpeechText: cleanSpeechText,
    assessSupport: assessSupport,
    describeVoiceStatus: describeVoiceStatus,
    buildDialogSpeakerMap: buildDialogSpeakerMap,
    resolveVoiceForGender: resolveVoiceForGender,
    getVoices: getVoices,
    isPlaying: isPlaying,
    stop: stop,
    speakLine: speakLine,
    playDialog: playDialog
  };
})(typeof window !== "undefined" ? window : globalThis);
