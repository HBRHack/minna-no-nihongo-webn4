/**
 * Utilitas rendering Furigana aman XSS — mendukung sintaks N5 v30 `漢字[かな]`
 * sekaligus `{漢字|かな}` menjadi `<ruby>漢字<rt>かな</rt></ruby>`,
 * serta pembersihan furigana sebelum dikirim ke Web Speech API (TTS).
 */

import { isEdition2Item, isLegacyOnlyItem } from "./edition.js";

export const FURIGANA_BRACE_RE = /\{([^{}|]+)\|([^{}|]+)\}/g;
export const FURIGANA_BRACKET_RE = /([0-9０-９,]*[\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー]+)\]/g;

/**
 * Escape karakter HTML berbahaya sebelum interpolasi markup internal.
 * @param {unknown} str
 * @returns {string}
 */
export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Mengubah teks bermarkup `{漢字|かな}` dan `漢字[かな]` menjadi HTML `<ruby>`.
 * HTML mentah selalu di-escape terlebih dahulu agar bebas DOM-XSS.
 * @param {unknown} text
 * @returns {string}
 */
export function renderFuriganaHtml(text) {
  const safe = escapeHtml(text);
  return safe
    .replace(FURIGANA_BRACE_RE, "<ruby>$1<rt>$2</rt></ruby>")
    .replace(FURIGANA_BRACKET_RE, "<ruby>$1<rt>$2</rt></ruby>")
    .replace(/\r?\n/g, "<br>");
}

/**
 * Menghapus bacaan furigana (`{漢字|かな}` / `漢字[かな]` -> `漢字`, `<rt>...</rt>`)
 * agar TTS tidak membaca Kanji ganda bersama furigananya.
 * @param {unknown} text
 * @returns {string}
 */
export function stripFuriganaForTts(text) {
  return String(text ?? "")
    .replace(FURIGANA_BRACE_RE, "$1")
    .replace(FURIGANA_BRACKET_RE, "$1")
    .replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi, "")
    .replace(/<\/?ruby\b[^>]*>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const KANA_ROMAJI_MAP = {
  きゃ: "kya", きゅ: "kyu", きょ: "kyo",
  ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
  しゃ: "sha", しゅ: "shu", しょ: "sho",
  じゃ: "ja", じゅ: "ju", じょ: "jo",
  ちゃ: "cha", ちゅ: "chu", ちょ: "cho",
  ぢゃ: "ja", ぢゅ: "ju", ぢょ: "jo",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo",
  ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
  びゃ: "bya", びゅ: "byu", びょ: "byo",
  ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
  みゃ: "mya", みゅ: "myu", みょ: "myo",
  りゃ: "rya", りゅ: "ryu", りょ: "ryo",
  ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo",
  てぃ: "ti", でぃ: "di", でゅ: "dyu",
  うぃ: "wi", うぇ: "we", うぉ: "wo",
  しぇ: "she", じぇ: "je", ちぇ: "che",
  つぁ: "tsa", つぃ: "tsi", つぇ: "tse", つぉ: "tso",
  ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo", ゔ: "vu",
  あ: "a", い: "i", う: "u", え: "e", お: "o",
  か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
  ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
  た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
  だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo",
  ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", を: "o",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
  ゃ: "ya", ゅ: "yu", ょ: "yo", ゎ: "wa"
};

const FULL_NUMBER_READING_RE = /^(?:いち|に|さん|よん|よ|ご|ろく|ろっ|なな|しち|はち|はっ|きゅう|く|じゅう|じゅっ|ついたち|ふつか|みっか|よっか|いつか|むいか|なのか|ようか|ここのか|とおか|はつか|ひとり|ふたり)/;

export function katakanaToHiragana(str) {
  return String(str || "").replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function kanaWordToRomaji(rawKana) {
  const k = katakanaToHiragana(rawKana);
  let out = "";
  let i = 0;
  while (i < k.length) {
    const ch = k[i];
    if (ch === "っ") {
      const nextTwo = k.slice(i + 1, i + 3);
      const nextOne = k[i + 1] || "";
      const nextRom = KANA_ROMAJI_MAP[nextTwo] || KANA_ROMAJI_MAP[nextOne] || "";
      if (nextRom.startsWith("ch")) out += "t";
      else if (/^[a-z]/.test(nextRom) && !"aiueo".includes(nextRom[0])) out += nextRom[0];
      i += 1;
      continue;
    }
    if (ch === "ん") {
      const nextTwo = k.slice(i + 1, i + 3);
      const nextOne = k[i + 1] || "";
      const nextRom = KANA_ROMAJI_MAP[nextTwo] || KANA_ROMAJI_MAP[nextOne] || "";
      out += nextRom && /^[aiueoy]/.test(nextRom) ? "n'" : "n";
      i += 1;
      continue;
    }
    if (ch === "ー") {
      const lastVowel = out.match(/[aiueo]$/);
      if (lastVowel) out += lastVowel[0];
      i += 1;
      continue;
    }
    const pair = k.slice(i, i + 2);
    if (KANA_ROMAJI_MAP[pair]) {
      out += KANA_ROMAJI_MAP[pair];
      i += 2;
      continue;
    }
    if (KANA_ROMAJI_MAP[ch]) {
      out += KANA_ROMAJI_MAP[ch];
      i += 1;
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

/**
 * Mengonversi teks Jepang bermarkup furigana (`漢字[かな]` atau `{漢字|かな}`) ke Romaji.
 * @param {unknown} raw
 * @returns {string}
 */
export function jpFuriganaToRomaji(raw) {
  let s = String(raw ?? "")
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/：/g, ":")
    .replace(FURIGANA_BRACE_RE, (_, _kanji, reading) => `\u0001${reading}\u0002`)
    .replace(/([0-9,]*)([\u4e00-\u9faf々ヶ]+)\[([\u3040-\u309f\u30a0-\u30ffー・]+)\]/g, (_, digits, _kanji, reading) => {
      const cleanRead = reading.replace(/・/g, " ");
      if (!digits) return `\u0001${cleanRead}\u0002`;
      const hiraRead = katakanaToHiragana(cleanRead);
      if (FULL_NUMBER_READING_RE.test(hiraRead)) return `\u0001${cleanRead}\u0002`;
      return `\u0001${digits}-${cleanRead}\u0002`;
    });

  s = s
    .replace(/([\u0002\u3040-\u309f\u30a0-\u30ffーA-Za-z0-9])(さん|くん|ちゃん)(?=$|[\s、。？！「」（）はがをにでともへのや])/g, "$1-$2")
    .replace(/([\u0002\u30a0-\u30ffーA-Za-z0-9])(から|まで|より|では|には|へは|ても|でも)(?=$|[\s、。？！「」（）])/g, "$1 $2")
    .replace(/([\u0002\u30a0-\u30ffーA-Za-z0-9])(は|が|を|に|で|へ|と|も|の|や)(?=$|[\s、。？！「」（）])/g, "$1 $2")
    .replace(/[\u0001\u0002]/g, "");

  s = s
    .replace(/、/g, ", ")
    .replace(/。/g, ". ")
    .replace(/？/g, "? ")
    .replace(/！/g, "! ")
    .replace(/・/g, " ")
    .replace(/「/g, " '")
    .replace(/」/g, "' ")
    .replace(/（/g, " (")
    .replace(/）/g, ") ");

  const tokens = s.split(/(\s+)/);
  const converted = tokens.map((tok) => {
    if (!tok || /^\s+$/.test(tok)) return tok;
    const m = /^(['"(]*)(.*?)([.,?!'")\]]*)$/.exec(tok);
    if (!m) return tok;
    const [, lead, core, trail] = m;
    if (!core || !/[\u3040-\u309f\u30a0-\u30ffー]/.test(core)) return tok;
    const hiraCore = katakanaToHiragana(core);
    let rom = "";
    if (core === "は") rom = "wa";
    else if (core === "へ") rom = "e";
    else if (core === "を") rom = "o";
    else if (hiraCore === "こんにちは") rom = "konnichiwa";
    else if (hiraCore === "こんばんは") rom = "konbanwa";
    else if (hiraCore === "では") rom = "dewa";
    else if (hiraCore === "へは") rom = "e wa";
    else if (hiraCore === "には") rom = "ni wa";
    else if (hiraCore === "はは") rom = "haha";
    else if (hiraCore === "どこへも") rom = "doko e mo";
    else if (core.length >= 3 && core.endsWith("へは")) {
      rom = `${kanaWordToRomaji(core.slice(0, -2))} e wa`;
    } else if (core.length >= 2 && core.endsWith("へ")) {
      rom = `${kanaWordToRomaji(core.slice(0, -1))} e`;
    } else if (core.length >= 2 && core.endsWith("は")) {
      rom = `${kanaWordToRomaji(core.slice(0, -1))} wa`;
    } else if (core.length >= 2 && core.endsWith("を")) {
      rom = `${kanaWordToRomaji(core.slice(0, -1))} o`;
    } else {
      rom = kanaWordToRomaji(core);
    }
    rom = rom
      .replace(/([a-z0-9-])desuka$/i, "$1 desu ka")
      .replace(/([a-z0-9-])deshita$/i, "$1 deshita")
      .replace(/([a-z0-9-])desu$/i, "$1 desu")
      .replace(/masendeshita$/i, "masen deshita")
      .replace(/masenka$/i, "masen ka")
      .replace(/mashitaka$/i, "mashita ka")
      .replace(/masuka$/i, "masu ka")
      .replace(/([a-z0-9])(san|kun|chan)$/i, "$1-$2");
    return `${lead}${rom}${trail}`;
  });

  const joined = converted
    .join("")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,?!')])/g, "$1")
    .replace(/(['(])\s+/g, "$1")
    .trim();
  return joined ? joined[0].toUpperCase() + joined.slice(1) : "";
}

/**
 * Menghasilkan badge HTML untuk membedakan item Edisi 2 vs Arsip/Referensi Edisi 1.
 * @param {Record<string, unknown> | null | undefined} item
 * @param {string} [baseCls="edition-pill"]
 * @returns {string}
 */
export function editionBadgeHtml(item, baseCls = "edition-pill") {
  if (isLegacyOnlyItem(item)) {
    return `<span class="${escapeHtml(baseCls)} is-ed1">Ref. Ed. 1</span>`;
  }
  if (isEdition2Item(item)) {
    const eds = Array.isArray(item?.ed) ? item.ed : [];
    if (!eds.includes(1)) {
      return `<span class="${escapeHtml(baseCls)} is-ed2">Ed. 2</span>`;
    }
  }
  return "";
}
