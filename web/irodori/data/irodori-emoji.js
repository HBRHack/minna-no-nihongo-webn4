/* Irodori A2 (初級 1 & 初級 2) — Pemetaan Emoji Terkurasi (Unicode <= 13) */
(function (root) {
  "use strict";

  var TOPIC_EMOJI = {
    s1: { t1: "👋", t2: "🌦️", t3: "🏘️", t4: "🚃", t5: "📖", t6: "🍱", t7: "💼", t8: "🏥", t9: "🎁" },
    s2: { t1: "🤝", t2: "🍽️", t3: "🧳", t4: "🏮", t5: "🎎", t6: "🛍️", t7: "🏛️", t8: "🌏", t9: "🌟" }
  };

  var LESSON_EMOJI = {
    s1: {
      1: "👋", 2: "🎮", 3: "🌸", 4: "🌧️", 5: "🏙️", 6: "🗺️",
      7: "⏰", 8: "⚾", 9: "📚", 10: "🏫", 11: "🥩", 12: "🍱",
      13: "💻", 14: "📅", 15: "🤒", 16: "🥗", 17: "🏠", 18: "🎁"
    },
    s2: {
      1: "🧑‍💼", 2: "👀", 3: "⚠️", 4: "🥢", 5: "✈️", 6: "📸",
      7: "📋", 8: "🎪", 9: "🎉", 10: "👔", 11: "💳", 12: "🧹",
      13: "📚", 14: "✂️", 15: "♻️", 16: "🚨", 17: "📈", 18: "🚀"
    }
  };

  var KEYWORD_EMOJI = [
    [/あめ|雨|たいふう|台風|ゆき|雪/, "🌧️"],
    [/あつ|暑|さむ|寒|はる|春|なつ|夏|あき|秋|ふゆ|冬|さくら|桜/, "🌤️"],
    [/たべ|食|りょうり|料理|べんとう|弁当|やさい|野菜|にく|肉|たまご|卵/, "🍱"],
    [/アレルギー|わさび|さしみ|刺身|しょうゆ|ぎょうざ|餃子/, "🍽️"],
    [/でんしゃ|電車|えき|駅|きっぷ|切符|ばす|バス|みち|道/, "🚃"],
    [/びょういん|病院|くすり|薬|ねつ|熱|けんこう|健康|のど/, "🏥"],
    [/しごと|仕事|かいしゃ|会社|しょくば|職場|パソコン|こぴー|コピー|かいぎ|会議/, "💼"],
    [/りょこう|旅行|かんこう|観光|よやく|予約|とまり|泊/, "🧳"],
    [/かいもの|買い物|スーパー|コンビニ|ポイント|フリマ|でんき|掃除機/, "🛍️"],
    [/じしん|地震|ひなん|避難|さいがい|災害|ぼうさい|防災/, "🚨"],
    [/ごみ|環境|エコ|みず|水/, "♻️"],
    [/びよういん|美容院|かみ|髪/, "✂️"],
    [/としょかん|図書館|しりょう|資料|じむ|ジム/, "🏛️"],
    [/にほんご|日本語|べんきょう|勉強|かんじ|漢字/, "📚"],
    [/プレゼント|おみやげ|土産|おめでと|そうべつ|送別/, "🎁"],
    [/ゆめ|夢|しょうらい|将来/, "🚀"]
  ];

  function getTopicEmoji(vol, topicId) {
    var v = TOPIC_EMOJI[vol] || TOPIC_EMOJI.s1;
    return v[topicId] || "📘";
  }

  function getLessonEmoji(vol, lessonNum) {
    var v = LESSON_EMOJI[vol] || LESSON_EMOJI.s1;
    return v[Number(lessonNum)] || "💬";
  }

  function inferEmoji(text, fallback) {
    var s = String(text || "");
    for (var i = 0; i < KEYWORD_EMOJI.length; i++) {
      if (KEYWORD_EMOJI[i][0].test(s)) return KEYWORD_EMOJI[i][1];
    }
    return fallback || "💡";
  }

  root.MNN_IRODORI_A2_EMOJI = {
    TOPIC_EMOJI: TOPIC_EMOJI,
    LESSON_EMOJI: LESSON_EMOJI,
    getTopicEmoji: getTopicEmoji,
    getLessonEmoji: getLessonEmoji,
    inferEmoji: inferEmoji
  };
})(typeof window !== "undefined" ? window : globalThis);
