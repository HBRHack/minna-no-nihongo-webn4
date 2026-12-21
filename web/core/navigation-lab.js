/**
 * Logika murni navigasi peta Bab 26–50 (filter & urutan), rekomendasi lanjut belajar,
 * serta data Lab Konjugasi Lanjutan JLPT N4 (Bab 27, 31, 33, 35, 37, 48, 49–50).
 * Khusus Desktop/PC (tidak dimuat di /mobile/ sesuai ADR-0003).
 */

import { BAB_RANGE } from "./config.js";

export const CHAPTER_FILTER_MODES = Object.freeze(["all", "26-37", "38-50", "done", "todo"]);
export const CHAPTER_SORT_MODES = Object.freeze(["book", "todo_first"]);

/**
 * Menentukan apakah suatu bab sudah tuntas (skor terbaik >= 80%).
 * @param {Record<string, { bestPct?: number }> | null | undefined} chapterScores
 * @param {number} babNum
 * @returns {boolean}
 */
export function isChapterMastered(chapterScores, babNum) {
  if (!chapterScores || typeof chapterScores !== "object") return false;
  const entry = chapterScores[String(babNum)] ?? chapterScores[babNum];
  return Number(entry?.bestPct || 0) >= 80;
}

/**
 * Menyaring dan mengurutkan daftar modul Bab 26–50 untuk sidebar dan peta utama.
 * @template T extends { num: number }
 * @param {T[]} modules
 * @param {{ filter?: string, sort?: string, chapterScores?: Record<string, { bestPct?: number }> }} [opts]
 * @returns {T[]}
 */
export function filterAndSortChapters(modules, { filter = "all", sort = "book", chapterScores = {} } = {}) {
  const safeFilter = CHAPTER_FILTER_MODES.includes(filter) ? filter : "all";
  const safeSort = CHAPTER_SORT_MODES.includes(sort) ? sort : "book";
  const base = Array.isArray(modules) ? modules.filter((m) => m && Number.isInteger(m.num)) : [];

  const filtered = base.filter((m) => {
    if (safeFilter === "26-37") return m.num >= 26 && m.num <= 37;
    if (safeFilter === "38-50") return m.num >= 38 && m.num <= 50;
    if (safeFilter === "done") return isChapterMastered(chapterScores, m.num);
    if (safeFilter === "todo") return !isChapterMastered(chapterScores, m.num);
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (safeSort === "todo_first") {
      const aDone = isChapterMastered(chapterScores, a.num) ? 1 : 0;
      const bDone = isChapterMastered(chapterScores, b.num) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
      if (!aDone) {
        const aEntry = chapterScores?.[String(a.num)];
        const bEntry = chapterScores?.[String(b.num)];
        const aScore = aEntry ? Number(aEntry.bestPct ?? 0) : -1;
        const bScore = bEntry ? Number(bEntry.bestPct ?? 0) : -1;
        if (aScore !== bScore) return aScore - bScore;
      }
    }
    return a.num - b.num;
  });
}

/**
 * Memilih bab berikutnya yang disarankan untuk dipelajari (belum tuntas pertama setelah afterBab).
 * @template T extends { num: number }
 * @param {T[]} modules
 * @param {Record<string, { bestPct?: number }>} [chapterScores]
 * @param {number} [afterBab]
 * @returns {T | null}
 */
export function getNextRecommendedChapter(modules, chapterScores = {}, afterBab = BAB_RANGE.MIN - 1) {
  const ordered = filterAndSortChapters(modules, { filter: "all", sort: "book", chapterScores });
  if (ordered.length === 0) return null;

  const afterIdx = ordered.findIndex((m) => m.num === afterBab);
  const startIdx = afterIdx >= 0 ? (afterIdx + 1) % ordered.length : 0;

  for (let offset = 0; offset < ordered.length; offset++) {
    const candidate = ordered[(startIdx + offset) % ordered.length];
    if (!isChapterMastered(chapterScores, candidate.num)) return candidate;
  }
  return ordered[startIdx];
}

export const N4_CONJUGATION_LABS = Object.freeze([
  {
    id: "kanou",
    babs: [27],
    badge: "Bab 27 · 可能形[かのうけい]",
    title: "Lab Bentuk Potensial (可能形[かのうけい])",
    summary: "Ubah kata kerja dasar menjadi bentuk kemampuan ('bisa ~'). Ingat: objek di depan bentuk potensial memakai partikel が!",
    formulaTable: [
      {
        group: "Golongan I",
        rule: "Ubah bunyi vokal -i di akhir akar menjadi -e + ます",
        example: "書[か]きます → 書[か]けます ｜ 買[か]います → 買[か]えます",
        trap: "Jangan pakai られます! Akhiran -i selalu berubah ke baris -e (い → え + ます)."
      },
      {
        group: "Golongan II",
        rule: "Buang ます, lalu tambahkan られます",
        example: "食[た]べます → 食[た]べられます ｜ 見[み]ます → 見[み]られます",
        trap: "Di ujian resmi hindari bentuk singkat tanpa ら (seperti 食[た]べれます)."
      },
      {
        group: "Golongan III (する)",
        rule: "します langsung berubah menjadi できます",
        example: "します → できます ｜ 予約[よやく]します → 予約[よやく]が できます",
        trap: "Tidak pernah memakai bentuk しられます."
      },
      {
        group: "Golongan III (来[き]ます)",
        rule: "Ubah bacaan き menjadi こ, lalu tambahkan られます",
        example: "来[き]ます → 来[こ]られます",
        trap: "Wajib dibaca こられます (koraremasu), bukan きられます."
      },
      {
        group: "Partikel Wajib",
        rule: "Objek を pada kata kerja potensial diganti menjadi が",
        example: "漢字[かんじ]を 書[か]く → 漢字[かんじ]が 書[か]けます",
        trap: "Bedakan 見[み]られます (bisa/kesempatan menonton) vs 見[み]えます (terlihat alami)."
      }
    ],
    items: [
      {
        group: "Golongan I",
        masu: "書[か]きます",
        masuRomaji: "kakimasu",
        arti: "menulis",
        changeRule: { step: "Golongan I: vokal -i → -e + ます", from: "書[か]き + ます", to: "書[か]け + ます" },
        targetForm: "書[か]けます",
        targetRomaji: "kakemasu",
        ruleNote: "Vokal -i pada akhir akar Golongan I diganti menjadi -e + ます (tidak memakai られます).",
        derived: [
          { label: "Bisa ~ (Objek が)", jp: "漢字[かんじ]が きれいに 書[か]けます。", romaji: "Kanji ga kirei ni kakemasu.", id: "Saya bisa menulis Kanji dengan rapi." },
          { label: "Negatif (Tidak bisa)", jp: "まだ 早[はや]く 書[か]けません。", romaji: "Mada hayaku kakemasen.", id: "Belum bisa menulis cepat." },
          { label: "Tanya Pengalaman", jp: "メールは 日本語[にほんご]で 書[か]けますか。", romaji: "Meeru wa Nihongo de kakemasu ka.", id: "Apakah emailnya bisa ditulis dalam bahasa Jepang?" }
        ]
      },
      {
        group: "Golongan I",
        masu: "読[よ]みます",
        masuRomaji: "yomimasu",
        arti: "membaca",
        changeRule: { step: "Golongan I: vokal -mi → -me + ます", from: "読[よ]み + ます", to: "読[よ]め + ます" },
        targetForm: "読[よ]めます",
        targetRomaji: "yomemasu",
        ruleNote: "Akhiran -mi berubah menjadi -me + ます.",
        derived: [
          { label: "Bentuk Kamus Potensial", jp: "日本語[にほんご]の 新聞[しんぶん]が 読[よ]めるように なりました。", romaji: "Nihongo no shinbun ga yomeru you ni narimashita.", id: "Saya sudah menjadi bisa membaca koran Jepang." },
          { label: "Tanya Sopan", jp: "この 小説[しょうせつ]が 読[よ]めますか。", romaji: "Kono shousetsu ga yomemasu ka.", id: "Apakah bisa membaca novel ini?" },
          { label: "Tidak Terbaca", jp: "字[じ]が 小[ちい]さくて 読[よ]めません。", romaji: "Ji ga chiisakute yomemasen.", id: "Hurufnya terlalu kecil sehingga tidak bisa dibaca." }
        ]
      },
      {
        group: "Golongan I (い)",
        masu: "買[か]います",
        masuRomaji: "kaimasu",
        arti: "membeli",
        changeRule: { step: "Golongan I: vokal -i → -e + ます", from: "買[か]い + ます", to: "買[か]え + ます" },
        targetForm: "買[か]えます",
        targetRomaji: "kaemasu",
        ruleNote: "い menjadi え + ます (bukan 買[か]われます yang merupakan bentuk pasif!).",
        derived: [
          { label: "Kemungkinan Akses", jp: "その 切符[きっぷ]は 駅[えき]で 買[か]えます。", romaji: "Sono kippu wa eki de kaemasu.", id: "Tiket itu bisa dibeli di stasiun." },
          { label: "Lampau Negatif", jp: "高[たか]くて 買[か]えませんでした。", romaji: "Takakute kaemasen deshita.", id: "Karena mahal, tidak bisa membelinya." },
          { label: "Belanja Online", jp: "カードでも 買[か]えますか。", romaji: "Kaado demo kaemasu ka.", id: "Apakah bisa dibeli dengan kartu juga?" }
        ]
      },
      {
        group: "Golongan I",
        masu: "話[はな]します",
        masuRomaji: "hanashimasu",
        arti: "berbicara",
        changeRule: { step: "Golongan I: vokal -shi → -se + ます", from: "話[はな]し + ます", to: "話[はな]せ + ます" },
        targetForm: "話[はな]せます",
        targetRomaji: "hanasemasu",
        ruleNote: "し menjadi せ + ます (bukan 話[はな]させます yang merupakan kausatif).",
        derived: [
          { label: "Dengan しか (hanya bisa)", jp: "日本語[にほんご]が 少[すこ]ししか 話[はな]せません。", romaji: "Nihongo ga sukoshi shika hanasemasen.", id: "Saya hanya bisa berbicara bahasa Jepang sedikit." },
          { label: "Bisa Berbahasa", jp: "英語[えいご]が 話[はな]せます。", romaji: "Eigo ga hanasemasu.", id: "Bisa berbicara bahasa Inggris." },
          { label: "Percakapan Kerja", jp: "今[いま] 少[すこ]し 話[はな]せますか。", romaji: "Ima sukoshi hanasemasu ka.", id: "Apakah sekarang bisa bicara sebentar?" }
        ]
      },
      {
        group: "Golongan II",
        masu: "食[た]べます",
        masuRomaji: "tabemasu",
        arti: "makan",
        changeRule: { step: "Golongan II: buang ます + られます", from: "食[た]べ + ます", to: "食[た]べ + られます" },
        targetForm: "食[た]べられます",
        targetRomaji: "taberaremasu",
        ruleNote: "Semua kata kerja Golongan II mengganti ます dengan られます (hindari bentuk kasual tanpa ら pada ujian resmi).",
        derived: [
          { label: "Bentuk Sopan", jp: "生[なま]の 魚[さかな]が 食[た]べられます。", romaji: "Nama no sakana ga taberaremasu.", id: "Bisa makan ikan mentah." },
          { label: "Tidak Bisa", jp: "辛[から]すぎて 食[た]べられません。", romaji: "Karasugite taberaremasen.", id: "Terlalu pedas sehingga tidak bisa dimakan." },
          { label: "Alergi / Pantangan", jp: "わたしの 友[とも]だちは 肉[にく]が 食[た]べられません。", romaji: "Watashi no tomodachi wa niku ga taberaremasen.", id: "Teman saya tidak bisa makan daging." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat/menonton",
        changeRule: { step: "Golongan II: buang ます + られます", from: "見[み] + ます", to: "見[み] + られます" },
        targetForm: "見[み]られます",
        targetRomaji: "miraremasu",
        ruleNote: "Bedakan 見[み]られます (kesempatan/fasilitas untuk menonton) vs 見[み]えます (terlihat alami oleh mata).",
        derived: [
          { label: "Akses Menonton", jp: "この 美術館[びじゅつかん]で 名画[めいが]が 見[み]られます。", romaji: "Kono bijutsukan de meiga ga miraremasu.", id: "Di museum ini bisa melihat lukisan terkenal." },
          { label: "Bandingkan Alami (Bab 27)", jp: "窓[まど]から 山[やま]が 見[み]えます。", romaji: "Mado kara yama ga miemasu.", id: "Dari jendela gunung terlihat alami." },
          { label: "Tanya Fasilitas", jp: "スマートフォンで 動画[どうが]が 見[み]られますか。", romaji: "Sumaatofon de douga ga miraremasu ka.", id: "Apakah videonya bisa ditonton lewat ponsel?" }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { step: "Golongan III khusus: します → できます", from: "します", to: "できます" },
        targetForm: "できます",
        targetRomaji: "dekimasu",
        ruleNote: "します langsung berubah menjadi できます (tidak ada bentuk しられます).",
        derived: [
          { label: "Kata Benda する", jp: "インターネットで 予約[よやく]が できます。", romaji: "Intaanetto de yoyaku ga dekimasu.", id: "Pemesanan bisa dilakukan lewat internet." },
          { label: "Olahraga", jp: "スキーが できますか。", romaji: "Sukii ga dekimasu ka.", id: "Apakah bisa bermain ski?" },
          { label: "Tanya Kemampuan Kerja", jp: "パソコンの 入力[にゅうりょく]が できます。", romaji: "Pasokon no nyuuryoku ga dekimasu.", id: "Saya bisa mengetik/input data di komputer." }
        ]
      },
      {
        group: "Golongan III (来[き]ます)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { step: "Golongan III khusus: き → こ + られます", from: "来[き] + ます", to: "来[こ] + られます" },
        targetForm: "来[こ]られます",
        targetRomaji: "koraremasu",
        ruleNote: "Vokal 来[き] berubah menjadi こ (koraremasu), BUKAN kiraremasu!",
        derived: [
          { label: "Bisa Hadir", jp: "明日[あした]の 会議[かいぎ]に 来[こ]られますか。", romaji: "Ashita no kaigi ni koraremasu ka.", id: "Apakah Anda bisa datang ke rapat besok?" },
          { label: "Tidak Bisa Hadir", jp: "用事[ようじ]が あって 来[こ]られません。", romaji: "Youji ga atte koraremasen.", id: "Ada urusan sehingga tidak bisa datang." },
          { label: "Konfirmasi Jam", jp: "3時[じ]までに 来[こ]られます。", romaji: "Sanji made ni koraremasu.", id: "Saya bisa datang sebelum pukul 3." }
        ]
      }
    ]
  },
  {
    id: "ikou",
    babs: [31],
    badge: "Bab 31 · 意向形[いこうけい]",
    title: "Lab Bentuk Maksud (意向形[いこうけい])",
    summary: "Bentuk niat kasual ('ayo ~' / dasar rencana ～ようと 思[おも]っています). Cek jebakan Golongan I berakhiran -eru!",
    formulaTable: [
      {
        group: "Golongan I",
        rule: "Ubah bunyi vokal -i di akhir akar menjadi -o + う",
        example: "行[い]きます → 行[い]こう ｜ 飲[の]みます → 飲[の]もう",
        trap: "Kata kerja jebakan Golongan I seperti 帰[かえ]ります tetap menjadi 帰[かえ]ろう (bukan 帰[かえ]よう)!"
      },
      {
        group: "Golongan II",
        rule: "Buang ます, lalu tambahkan よう",
        example: "食[た]べます → 食[た]べよう ｜ 見[み]ます → 見[み]よう",
        trap: "Sangat teratur: seluruh Golongan II selalu diakhiri よう."
      },
      {
        group: "Golongan III (する)",
        rule: "します berubah menjadi しよう",
        example: "します → しよう ｜ 勉強[べんきょう]します → 勉強[べんきょう]しよう",
        trap: "Jangan sampai tertukar dengan される (pasif) atau させる (kausatif)."
      },
      {
        group: "Golongan III (来[き]ます)",
        rule: "Ubah bacaan き menjadi こ, lalu tambahkan よう",
        example: "来[き]ます → 来[こ]よう",
        trap: "Wajib dibaca こよう (koyou), bukan きよう."
      }
    ],
    items: [
      {
        group: "Golongan I",
        masu: "行[い]きます",
        masuRomaji: "ikimasu",
        arti: "pergi",
        changeRule: { step: "Golongan I: vokal -ki → -ko + う", from: "行[い]き + ます", to: "行[い]こ + う" },
        targetForm: "行[い]こう",
        targetRomaji: "ikou",
        ruleNote: "Konsonan vokal -i berubah ke baris -o + う.",
        derived: [
          { label: "Rencana (～ようと 思[おも]っています)", jp: "来年[らいねん] 日本[にほん]へ 行[い]こうと 思[おも]っています。", romaji: "Rainen Nihon e ikou to omotte imasu.", id: "Saya berencana pergi ke Jepang tahun depan." },
          { label: "Ajakan Kasual", jp: "そろそろ 行[い]こう。", romaji: "Sorosoro ikou.", id: "Ayo kita berangkat sekarang." },
          { label: "Pertanyaan Akrab", jp: "日曜[にちよう]は 海[うみ]へ 行[い]こうか。", romaji: "Nichiyou wa umi e ikou ka.", id: "Hari Minggu kita pergi ke pantai yuk?" }
        ]
      },
      {
        group: "Golongan I (Jebakan -eru)",
        masu: "帰[かえ]ります",
        masuRomaji: "kaerimasu",
        arti: "pulang",
        changeRule: { step: "Golongan I: vokal -ri → -ro + う", from: "帰[かえ]り + ます", to: "帰[かえ]ろ + う" },
        targetForm: "帰[かえ]ろう",
        targetRomaji: "kaerou",
        ruleNote: "Jebakan klasik: 帰[かえ]ります masuk Golongan I sehingga wajib 帰[かえ]ろう, bukan 帰[かえ]よう!",
        derived: [
          { label: "Niat Pulang", jp: "夏休[なつやす]みに 国[くに]へ 帰[かえ]ろうと 思[おも]っています。", romaji: "Natsuyasumi ni kuni e kaerou to omotte imasu.", id: "Saya berencana pulang ke negara asal saat libur musim panas." },
          { label: "Ajakan Akrab", jp: "いっしょに 帰[かえ]ろうか。", romaji: "Issho ni kaerou ka.", id: "Pulang bareng yuk?" },
          { label: "Batal Pulang Cepat", jp: "今日[きょう]は 遅[おそ]く 帰[かえ]ろうと 思[おも]います。", romaji: "Kyou wa osoku kaerou to omoimasu.", id: "Hari ini saya berniat pulang agak malam." }
        ]
      },
      {
        group: "Golongan I",
        masu: "買[か]います",
        masuRomaji: "kaimasu",
        arti: "membeli",
        changeRule: { step: "Golongan I: vokal -i → -o + う", from: "買[か]い + ます", to: "買[か]お + う" },
        targetForm: "買[か]おう",
        targetRomaji: "kaou",
        ruleNote: "い menjadi お + う (bukan kaoyou).",
        derived: [
          { label: "Niat Membeli", jp: "新[あたら]しい パソコンを 買[か]おうと 思[おも]います。", romaji: "Atarashii pasokon o kaou to omoimasu.", id: "Saya berniat membeli laptop baru." },
          { label: "Hendak Melakukan", jp: "プレゼントを 買[か]おうと しています。", romaji: "Purezento o kaou to shite imasu.", id: "Baru saja hendak membeli hadiah." },
          { label: "Rencana Bersama", jp: "駅[えき]で お 弁当[べんとう]を 買[か]おう。", romaji: "Eki de o-bentou o kaou.", id: "Ayo beli kotak bekal di stasiun." }
        ]
      },
      {
        group: "Golongan I",
        masu: "飲[の]みます",
        masuRomaji: "nomimasu",
        arti: "minum",
        changeRule: { step: "Golongan I: vokal -mi → -mo + う", from: "飲[の]み + ます", to: "飲[の]も + う" },
        targetForm: "飲[の]もう",
        targetRomaji: "nomou",
        ruleNote: "み menjadi も + う.",
        derived: [
          { label: "Ajakan Santai", jp: "週末[しゅうまつ] みんなで 飲[の]もうよ。", romaji: "Shuumatsu minna de nomou yo.", id: "Akhir pekan minum bersama yuk!" },
          { label: "Rencana", jp: "今日[きょう]は コーヒーを 飲[の]もうと 思[おも]います。", romaji: "Kyou wa koohii o nomou to omoimasu.", id: "Hari ini saya ingin minum kopi." },
          { label: "Menjaga Kesehatan", jp: "毎日[まいにち] 水[みず]を たくさん 飲[の]もうと 思[おも]っています。", romaji: "Mainichi mizu o takusan nomou to omotte imasu.", id: "Saya berencana minum banyak air setiap hari." }
        ]
      },
      {
        group: "Golongan II",
        masu: "食[た]べます",
        masuRomaji: "tabemasu",
        arti: "makan",
        changeRule: { step: "Golongan II: buang ます + よう", from: "食[た]べ + ます", to: "食[た]べ + よう" },
        targetForm: "食[た]べよう",
        targetRomaji: "tabeyou",
        ruleNote: "Semua kata kerja Golongan II mengganti ます dengan よう.",
        derived: [
          { label: "Ajakan Kasual", jp: "もう お 昼[ひる]を 食[た]べよう。", romaji: "Mou o-hiru o tabeyou.", id: "Ayo makan siang sekarang." },
          { label: "Rencana Berkelanjutan", jp: "もっと 野菜[やさい]を 食[た]べようと 思[おも]っています。", romaji: "Motto yasai o tabeyou to omotte imasu.", id: "Saya berniat makan lebih banyak sayuran." },
          { label: "Mencoba Restoran", jp: "駅[えき]の 前[まえ]の ラーメンを 食[た]べようか。", romaji: "Eki no mae no raamen o tabeyou ka.", id: "Makan ramen di depan stasiun yuk?" }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat/menonton",
        changeRule: { step: "Golongan II: buang ます + よう", from: "見[み] + ます", to: "見[み] + よう" },
        targetForm: "見[み]よう",
        targetRomaji: "miyou",
        ruleNote: "Akar satu suku kata み + よう.",
        derived: [
          { label: "Ajakan", jp: "今夜[こんや] 映画[えいが]を 見[み]ようか。", romaji: "Konya eiga o miyou ka.", id: "Malam ini nonton film yuk?" },
          { label: "Cek Jadwal", jp: "ニュースを 見[み]ようと 思[おも]います。", romaji: "Nyuusu o miyou to omoimasu.", id: "Saya berniat menonton berita." },
          { label: "Wisata", jp: "来月[らいげつ] 桜[さくら]を 見[み]ようと 思[おも]っています。", romaji: "Raigetsu sakura o miyou to omotte imasu.", id: "Bulan depan saya berencana melihat bunga sakura." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { step: "Golongan III khusus: します → しよう", from: "します", to: "しよう" },
        targetForm: "しよう",
        targetRomaji: "shiyou",
        ruleNote: "Kata kerja する selalu menjadi しよう.",
        derived: [
          { label: "Rencana", jp: "毎日[まいにち] 運動[うんどう]しようと 思[おも]っています。", romaji: "Mainichi undou shiyou to omotte imasu.", id: "Saya berencana berolahraga setiap hari." },
          { label: "Ajakan", jp: "ちょっと 休憩[きゅうけい]しよう。", romaji: "Chotto kyuukei shiyou.", id: "Ayo istirahat sebentar." },
          { label: "Persiapan Ujian", jp: "今日[きょう]から 復習[ふくしゅう]しよう。", romaji: "Kyou kara fukushuu shiyou.", id: "Ayo mulai mengulang pelajaran dari hari ini." }
        ]
      },
      {
        group: "Golongan III (来[き]ます)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { step: "Golongan III khusus: き → こ + よう", from: "来[き] + ます", to: "来[こ] + よう" },
        targetForm: "来[こ]よう",
        targetRomaji: "koyou",
        ruleNote: "Perhatikan bacaan 来[き] berubah menjadi こ + よう (bukan kiyou!).",
        derived: [
          { label: "Niat Datang Lagi", jp: "また ここへ 来[こ]ようと 思[おも]います。", romaji: "Mata koko e koyou to omoimasu.", id: "Saya berniat datang ke sini lagi." },
          { label: "Ajakan", jp: "明日[あした]も 早[はや]く 来[こ]よう。", romaji: "Ashita mo hayaku koyou.", id: "Besok datang lebih pagi yuk." },
          { label: "Janji Berkunjung", jp: "来週[らいしゅう]も 遊[あそ]びに 来[こ]ようよ。", romaji: "Raishuu mo asobi ni koyou yo.", id: "Minggu depan main ke sini lagi yuk!" }
        ]
      }
    ]
  },
  {
    id: "meirei_kinshi",
    babs: [33],
    badge: "Bab 33 · 命令[めいれい]・禁止形[きんしけい]",
    title: "Lab Perintah & Larangan (命令形[めいれいけい]・禁止形[きんしけい])",
    summary: "Bentuk perintah tegas untuk darurat/olahraga/maskulin serta papan larangan ('Dilarang ~!' memakai Bentuk Kamus + な).",
    formulaTable: [
      {
        group: "Golongan I",
        rule: "Perintah: vokal -i → -e ｜ Larangan: Bentuk Kamus + な",
        example: "走[はし]ります → 走[はし]れ ｜ 走[はし]るな",
        trap: "Jangan pakai akar ます + な; larangan selalu menempel pada Bentuk Kamus."
      },
      {
        group: "Golongan II",
        rule: "Perintah: Akar ます + ろ ｜ Larangan: Bentuk Kamus + な",
        example: "見[み]ます → 見[み]ろ ｜ 見[み]るな",
        trap: "Waspada jebakan Golongan II seperti 降[お]ります → wajib 降[お]りろ (bukan 降[お]りれ!)."
      },
      {
        group: "Golongan III (する)",
        rule: "Perintah: しろ ｜ Larangan: するな",
        example: "勉強[べんきょう]します → 勉強[べんきょう]しろ ｜ 心配[しんぱい]するな",
        trap: "Di tulisan sangat resmi kadang muncul せよ, tetapi di JLPT N4 cukup kuasai しろ."
      },
      {
        group: "Golongan III (来[き]ます)",
        rule: "Perintah: 来[こ]い ｜ Larangan: 来[く]るな",
        example: "来[き]ます → 来[こ]い ｜ 来[く]るな",
        trap: "Perbedaan bunyi kanji 来[き]: perintah dibaca こい (koi), larangan dibaca くるな (kuru na)!"
      }
    ],
    items: [
      {
        group: "Golongan I",
        masu: "走[はし]ります",
        masuRomaji: "hashirimasu",
        arti: "berlari",
        changeRule: { step: "Golongan I: -ri → -re (Perintah) ｜ Bentuk Kamus + な (Larangan)", from: "走[はし]り + ます", to: "Perintah: 走[はし]れ ｜ Larangan: 走[はし]るな" },
        targetForm: "走[はし]れ ・ 走[はし]るな",
        targetRomaji: "hashire / hashiru na",
        ruleNote: "Golongan I: vokal -i → -e untuk perintah; Bentuk Kamus + な untuk larangan.",
        derived: [
          { label: "Perintah Tegas", jp: "もっと 速[はや]く 走[はし]れ！", romaji: "Motto hayaku hashire!", id: "Lari lebih cepat!" },
          { label: "Larangan", jp: "廊下[ろうか]を 走[はし]るな！", romaji: "Rouka o hashiru na!", id: "Jangan berlari di koridor!" },
          { label: "Papan Peringatan", jp: "プールサイドで 走[はし]るなと 書[か]いて あります。", romaji: "Puuru saido de hashiru na to kaite arimasu.", id: "Tertulis larangan: Jangan berlari di tepi kolam." }
        ]
      },
      {
        group: "Golongan I",
        masu: "使[つか]います",
        masuRomaji: "tsukaimasu",
        arti: "menggunakan",
        changeRule: { step: "Golongan I: -i → -e (Perintah) ｜ Bentuk Kamus + な (Larangan)", from: "使[つか]い + ます", to: "Perintah: 使[つか]え ｜ Larangan: 使[つか]うな" },
        targetForm: "使[つか]え ・ 使[つか]うな",
        targetRomaji: "tsukae / tsukau na",
        ruleNote: "Digunakan pada rambu larangan setara 使用禁止[しようきんし] (使[つか]うな).",
        derived: [
          { label: "Rambu Larangan", jp: "この 機械[きかい]を 使[つか]うな。", romaji: "Kono kikai o tsukau na.", id: "Dilarang menggunakan mesin ini!" },
          { label: "Perintah Akrab", jp: "これ、使[つか]えよ。", romaji: "Kore, tsukae yo.", id: "Pakai yang ini saja!" },
          { label: "Aturan Keselamatan", jp: "故障[こしょう]中[ちゅう]だから 使[つか]うなと 言[い]われました。", romaji: "Koshou-chuu dakara tsukau na to iwaremashita.", id: "Saya diberitahu agar jangan memakainya karena sedang rusak." }
        ]
      },
      {
        group: "Golongan I",
        masu: "急[いそ]ぎます",
        masuRomaji: "isogimasu",
        arti: "bergegas",
        changeRule: { step: "Golongan I: -gi → -ge (Perintah) ｜ Bentuk Kamus + な (Larangan)", from: "急[いそ]ぎ + ます", to: "Perintah: 急[いそ]げ ｜ Larangan: 急[いそ]ぐな" },
        targetForm: "急[いそ]げ ・ 急[いそ]ぐな",
        targetRomaji: "isoge / isogu na",
        ruleNote: "ぎ berubah menjadi げ pada perintah, dan ぐな pada larangan.",
        derived: [
          { label: "Situasi Darurat", jp: "電車[でんしゃ]が 出[で]るぞ、急[いそ]げ！", romaji: "Densha ga deru zo, isoge!", id: "Keretanya mau berangkat, cepat!" },
          { label: "Tenang/Larangan", jp: "そんなに 急[いそ]ぐな。", romaji: "Sonna ni isogu na.", id: "Jangan terlalu terburu-buru!" },
          { label: "Instruksi Lomba", jp: "スタートの 合図[あいず]が 出[で]たら 急[いそ]げ！", romaji: "Sutaato no aizu ga detara isoge!", id: "Begitu aba-aba mulai terdengar, cepatlah!" }
        ]
      },
      {
        group: "Golongan II (Jebakan)",
        masu: "降[お]ります",
        masuRomaji: "orimasu",
        arti: "turun",
        changeRule: { step: "Golongan II: Akar ます + ろ ｜ Bentuk Kamus + な", from: "降[お]り + ます", to: "Perintah: 降[お]りろ ｜ Larangan: 降[お]りるな" },
        targetForm: "降[お]りろ ・ 降[お]りるな",
        targetRomaji: "oriro / oriru na",
        ruleNote: "Waspada: 降[お]ります masuk Golongan II, sehingga wajib 降[お]りろ (BUKAN 降[お]りれ!).",
        derived: [
          { label: "Darurat", jp: "危[あぶ]ない、すぐ 車[くるま]から 降[お]りろ！", romaji: "Abunai, sugu kuruma kara oriro!", id: "Bahaya, cepat turun dari mobil!" },
          { label: "Larangan", jp: "動[うご]いている 間[あいだ]は 降[お]りるな。", romaji: "Ugoite iru aida wa oriru na.", id: "Jangan turun selama kendaraan bergerak." },
          { label: "Tanda Stasiun", jp: "ドアが 開[あ]くまで 降[お]りるな。", romaji: "Doa ga aku made oriru na.", id: "Jangan turun sampai pintu terbuka." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { step: "Golongan II: Akar ます + ろ ｜ Bentuk Kamus + な", from: "見[み] + ます", to: "Perintah: 見[み]ろ ｜ Larangan: 見[み]るな" },
        targetForm: "見[み]ろ ・ 見[み]るな",
        targetRomaji: "miro / miru na",
        ruleNote: "Golongan II memakai + ろ untuk perintah dan Bentuk Kamus + な untuk larangan.",
        derived: [
          { label: "Perintah", jp: "あそこを 見[み]ろ！", romaji: "Asoko o miro!", id: "Lihat ke sebelah sana!" },
          { label: "Larangan", jp: "テスト中[ちゅう]に 辞書[じしょ]を 見[み]るな。", romaji: "Tesuto-chuu ni jisho o miru na.", id: "Jangan melihat kamus saat ujian!" },
          { label: "Instruksi Pelatih", jp: "ボールから 目[め]を 離[はな]さず よく 見[み]ろ。", romaji: "Booru kara me o hanasazu yoku miro.", id: "Perhatikan bola baik-baik tanpa mengalihkan pandangan." }
        ]
      },
      {
        group: "Golongan II",
        masu: "止[と]めます",
        masuRomaji: "tomemasu",
        arti: "menghentikan",
        changeRule: { step: "Golongan II: Akar ます + ろ ｜ Bentuk Kamus + な", from: "止[と]め + ます", to: "Perintah: 止[と]めろ ｜ Larangan: 止[と]めるな" },
        targetForm: "止[と]めろ ・ 止[と]めるな",
        targetRomaji: "tomero / tomeru na",
        ruleNote: "Transitif Golongan II: Akar ます + ろ (perintah) dan Bentuk Kamus + な (larangan).",
        derived: [
          { label: "Perintah", jp: "すぐ 車[くるま]を 止[と]めろ！", romaji: "Sugu kuruma o tomero!", id: "Segera hentikan mobilnya!" },
          { label: "Papan Parkir", jp: "ここに 自転車[じてんしゃ]を 止[と]めるな。", romaji: "Koko ni jitensha o tomeru na.", id: "Dilarang memarkir sepeda di sini." },
          { label: "Darurat Mesin", jp: "赤[あか]い ボタンを 押[お]して 機械[きかい]を 止[と]めろ！", romaji: "Akai botan o oshite kikai o tomero!", id: "Tekan tombol merah untuk menghentikan mesin!" }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { step: "Golongan III khusus: しろ (Perintah) ｜ するな (Larangan)", from: "します", to: "Perintah: しろ ｜ Larangan: するな" },
        targetForm: "しろ ・ するな",
        targetRomaji: "shiro / suru na",
        ruleNote: "Bentuk perintah & larangan paling sering keluar: 勉強[べんきょう]しろ / 心配[しんぱい]するな!",
        derived: [
          { label: "Semangat", jp: "もっと 練習[れんしゅう]しろ！", romaji: "Motto renshuu shiro!", id: "Berlatihlah lebih giat!" },
          { label: "Menenangkan Teman", jp: "心配[しんぱい]するな、大丈夫[だいじょうぶ]だよ。", romaji: "Shinpai suru na, daijoubu da yo.", id: "Jangan khawatir, pasti aman kok!" },
          { label: "Peringatan Kerja", jp: "勝手[かって]に 設定[せってい]を 変更[へんこう]するな。", romaji: "Katte ni settei o henkou suru na.", id: "Jangan mengubah pengaturan seenaknya." }
        ]
      },
      {
        group: "Golongan III (来[き]ます)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { step: "Golongan III khusus: 来[こ]い (Perintah) ｜ 来[く]るな (Larangan)", from: "来[き]ます", to: "Perintah: 来[こ]い ｜ Larangan: 来[く]るな" },
        targetForm: "来[こ]い ・ 来[く]るな",
        targetRomaji: "koi / kuru na",
        ruleNote: "Perbedaan bunyi kanji 来[き]: perintah dibaca こい (koi), sedangkan larangan dibaca くるな (kuru na)!",
        derived: [
          { label: "Memanggil", jp: "早[はや]く こっちへ 来[こ]い！", romaji: "Hayaku kocchi e koi!", id: "Cepat datang kemari!" },
          { label: "Larangan", jp: "危[あぶ]ないから 近[ちか]くへ 来[く]るな。", romaji: "Abunai kara chikaku e kuru na.", id: "Berbahaya, jangan mendekat kemari!" },
          { label: "Pengingat Tegas", jp: "明日[あした]は 絶対[ぜったい]に 遅[おそ]く 来[く]るなよ。", romaji: "Ashita wa zettai ni osoku kuru na yo.", id: "Besok pokoknya jangan datang terlambat ya!" }
        ]
      }
    ]
  },
  {
    id: "jouken",
    babs: [35],
    badge: "Bab 35 · 条件形[じょうけんけい] (～ば)",
    title: "Lab Bentuk Syarat (条件形[じょうけんけい] ～ば)",
    summary: "Mengubah kata kerja & kata sifat ke bentuk syarat 'kalau/apabila ~'. Wajib hafal pengecualian emas: いい → よければ!",
    formulaTable: [
      {
        group: "Golongan I",
        rule: "Ubah bunyi vokal -i menjadi -e + ば",
        example: "押[お]します → 押[お]せば ｜ 読[よ]みます → 読[よ]めば",
        trap: "Akarnya identik dengan bentuk potensial & perintah Golongan I (-e)."
      },
      {
        group: "Golongan II",
        rule: "Akar ます + れば",
        example: "見[み]ます → 見[み]れば ｜ 食[た]べます → 食[た]べれば",
        trap: "Jangan sampai kehilangan huruf れ (bukan 見[み]ば!)."
      },
      {
        group: "Golongan III",
        rule: "します → すれば ｜ 来[き]ます → 来[く]れば",
        example: "運動[うんどう]します → 運動[うんどう]すれば ｜ 来[き]ます → 来[く]れば",
        trap: "Bacaan 来[く]れば memakai く (kureba), bukan koreba atau kireba!"
      },
      {
        group: "Kata Sifat-い",
        rule: "Buang akhiran い, lalu tambahkan ければ",
        example: "安[やす]い → 安[やす]ければ ｜ いい → よければ",
        trap: "Pengecualian mutlak: いい wajib memakai akar よ → よければ (bukan いければ!)."
      },
      {
        group: "Kata Sifat-な & Kata Benda",
        rule: "Buang だ, lalu tambahkan なら",
        example: "暇[ひま]だ → 暇[ひま]なら ｜ 休[やす]み → 休[やす]みなら",
        trap: "Tidak memakai partikel な atau だ sebelum なら."
      }
    ],
    items: [
      {
        group: "Golongan I",
        masu: "押[お]します",
        masuRomaji: "oshimasu",
        arti: "menekan",
        changeRule: { step: "Golongan I: vokal -shi → -se + ば", from: "押[お]し + ます", to: "押[お]せ + ば" },
        targetForm: "押[お]せば",
        targetRomaji: "oseba",
        ruleNote: "Golongan I mengubah -i → -e + ば.",
        derived: [
          { label: "Prosedur Mesin", jp: "この ボタンを 押[お]せば、お 釣[つ]りが 出[で]ます。", romaji: "Kono botan o oseba, o-tsuri ga demasu.", id: "Kalau tombol ini ditekan, uang kembalian keluar." },
          { label: "Negatif (～なければ)", jp: "押[お]さなければ 出[で]ません。", romaji: "Osanakereba demasen.", id: "Kalau tidak ditekan, tidak keluar." },
          { label: "Petunjuk Lift", jp: "1階[かい]を 押[お]せば ロビーに 行[い]けます。", romaji: "Ikkai o oseba robii ni ikemasu.", id: "Kalau menekan lantai 1, bisa menuju lobi." }
        ]
      },
      {
        group: "Golongan I",
        masu: "読[よ]みます",
        masuRomaji: "yomimasu",
        arti: "membaca",
        changeRule: { step: "Golongan I: vokal -mi → -me + ば", from: "読[よ]み + ます", to: "読[よ]め + ば" },
        targetForm: "読[よ]めば",
        targetRomaji: "yomeba",
        ruleNote: "み → め + ば (identik dengan akar potensial/perintah Golongan I!).",
        derived: [
          { label: "Syarat Logis", jp: "説明書[せつめいしょ]を 読[よ]めば 分[わ]かりますよ。", romaji: "Setsumeisho o yomeba wakarimasu yo.", id: "Kalau membaca buku petunjuknya, pasti mengerti kok." },
          { label: "Makin ~ Makin (～ば ～ほど)", jp: "この 本[ほん]は 読[よ]めば 読[よ]むほど おもしろいです。", romaji: "Kono hon wa yomeba yomu hodo omoshiroi desu.", id: "Buku ini makin dibaca makin menarik." },
          { label: "Tanya Saran", jp: "この 漢字[かんじ]が 分[わ]からないとき、何[なに]を 読[よ]めば いいですか。", romaji: "Kono kanji ga wakaranai toki, nani o yomeba ii desu ka.", id: "Saat tidak tahu Kanji ini, sebaiknya membaca apa?" }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { step: "Golongan II: Akar ます + れば", from: "見[み] + ます", to: "見[み] + れば" },
        targetForm: "見[み]れば",
        targetRomaji: "mireba",
        ruleNote: "Semua Golongan II memakai Akar ます + れば (setara -ru → -reba).",
        derived: [
          { label: "Cek Info", jp: "地図[ちず]を 見[み]れば 道[みち]が 分[わ]かります。", romaji: "Chizu o mireba michi ga wakarimasu.", id: "Kalau melihat peta, jalannya langsung jelas." },
          { label: "Minta Saran (～ば いい)", jp: "どれを 見[み]れば いいですか。", romaji: "Dore o mireba ii desu ka.", id: "Sebaiknya melihat yang mana?" },
          { label: "Syarat Pengamatan", jp: "駅[えき]の 案内板[あんないばん]を 見[み]れば 時刻[じこく]が 分[わ]かります。", romaji: "Eki no annaiban o mireba jikoku ga wakarimasu.", id: "Kalau melihat papan informasi stasiun, jadwalnya langsung terlihat." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { step: "Golongan III khusus: します → すれば", from: "します", to: "すれば" },
        targetForm: "すれば",
        targetRomaji: "sureba",
        ruleNote: "Bentuk syarat kata kerja する selalu menjadi すれば.",
        derived: [
          { label: "Minta Saran", jp: "病気[びょうき]の とき、どう すれば いいですか。", romaji: "Byouki no toki, dou sureba ii desu ka.", id: "Saat sakit, sebaiknya harus bagaimana?" },
          { label: "Makin Latihan", jp: "練習[れんしゅう]すれば するほど 上手[じょうず]に なります。", romaji: "Renshuu sureba suru hodo jouzu ni narimasu.", id: "Makin banyak berlatih, makin mahir." },
          { label: "Aturan Diskon", jp: "早[はや]く 予約[よやく]すれば 安[やす]く なります。", romaji: "Hayaku yoyaku sureba yasuku narimasu.", id: "Kalau memesan lebih awal, harganya jadi lebih murah." }
        ]
      },
      {
        group: "Golongan III (来[き]ます)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { step: "Golongan III khusus: き → く + れば", from: "来[き] + ます", to: "来[く] + れば" },
        targetForm: "来[く]れば",
        targetRomaji: "kureba",
        ruleNote: "Bacaan berubah menjadi く + れば (bukan koreba / kireba!).",
        derived: [
          { label: "Harapan", jp: "もう 少[すこ]し 早[はや]く 来[く]れば よかったです。", romaji: "Mou sukoshi hayaku kureba yokatta desu.", id: "Andai tadi datang sedikit lebih awal." },
          { label: "Syarat Negatif", jp: "彼[かれ]が 来[こ]なければ 始[はじ]められません。", romaji: "Kare ga konakereba hajimeraremasen.", id: "Kalau dia tidak datang, tidak bisa dimulai." },
          { label: "Rencana Bertemu", jp: "10時[じ]に 来[く]れば 部長[ぶちょう]に 会[あ]えます。", romaji: "Juuji ni kureba buchou ni aemasu.", id: "Kalau datang pukul 10, bisa bertemu Pak Kepala Bagian." }
        ]
      },
      {
        group: "Kata Sifat-い",
        masu: "安[やす]い",
        masuRomaji: "yasui",
        arti: "murah",
        changeRule: { step: "Kata Sifat-い: buang い + ければ", from: "安[やす]い", to: "安[やす]ければ" },
        targetForm: "安[やす]ければ",
        targetRomaji: "yasukereba",
        ruleNote: "Kata Sifat-い mengganti akhiran い dengan ければ.",
        derived: [
          { label: "Belanja", jp: "安[やす]ければ 買[か]いたいです。", romaji: "Yasukereba kaitai desu.", id: "Kalau murah, saya ingin membelinya." },
          { label: "Bentuk Negatif", jp: "安[やす]くなければ 買[か]いません。", romaji: "Yasukunakereba kaimasen.", id: "Kalau tidak murah, tidak beli." },
          { label: "Pertimbangan Ongkos", jp: "バスが 安[やす]ければ バスで 行[い]きましょう。", romaji: "Basu ga yasukereba basu de ikimashou.", id: "Kalau naik bus lebih murah, ayo naik bus saja." }
        ]
      },
      {
        group: "Kata Sifat-い (Pengecualian Wajib!)",
        masu: "いい (よい)",
        masuRomaji: "ii (yoi)",
        arti: "bagus / baik",
        changeRule: { step: "Pengecualian: ganti いい → よ + ければ", from: "いい", to: "よければ" },
        targetForm: "よければ",
        targetRomaji: "yokereba",
        ruleNote: "WAJIB pakai akar よ → よければ (tidak pernah いければ!).",
        derived: [
          { label: "Cuaca", jp: "天気[てんき]が よければ、ハイキングに 行[い]きましょう。", romaji: "Tenki ga yokereba, haikingu ni ikimashou.", id: "Kalau cuacanya bagus, ayo pergi hiking!" },
          { label: "Tawaran Sopan", jp: "よければ、コーヒーを どうぞ。", romaji: "Yokereba, koohii o douzo.", id: "Kalau berkenan, silakan minum kopinya." },
          { label: "Kondisi Badan", jp: "気分[きぶん]が よければ 会議[かいぎ]に 参加[さんか]します。", romaji: "Kibun ga yokereba kaigi ni sanka shimasu.", id: "Kalau kondisi badan membaik, saya akan ikut rapat." }
        ]
      },
      {
        group: "Kata Sifat-な / Kata Benda",
        masu: "暇[ひま]だ",
        masuRomaji: "hima da",
        arti: "senggang",
        changeRule: { step: "Kata Benda & Kata Sifat-な: buang だ + なら", from: "暇[ひま]だ", to: "暇[ひま]なら" },
        targetForm: "暇[ひま]なら",
        targetRomaji: "hima nara",
        ruleNote: "Kata Benda & Kata Sifat-な memakai ～なら (atau ～であれば).",
        derived: [
          { label: "Syarat Keadaan", jp: "明日[あした] 暇[ひま]なら、手伝[てつだ]って ください。", romaji: "Ashita hima nara, tetsudatte kudasai.", id: "Kalau besok senggang, tolong bantu saya." },
          { label: "Topik Lawan Bicara", jp: "温泉[おんせん]なら、箱根[はこね]が いいですよ。", romaji: "Onsen nara, Hakone ga ii desu yo.", id: "Kalau soal pemandian air panas, Hakone bagus lho!" },
          { label: "Ajakan Santai", jp: "週末[しゅうまつ] 暇[ひま]なら 映画[えいが]を 見[み]ませんか。", romaji: "Shuumatsu hima nara eiga o mimasen ka.", id: "Kalau akhir pekan senggang, mau nonton film?" }
        ]
      }
    ]
  },
  {
    id: "ukemi",
    babs: [37],
    badge: "Bab 37 · 受身形[うけみけい]",
    title: "Lab Bentuk Pasif (受身形[うけみけい])",
    summary: "Pasif umum & pasif merasa dirugikan (迷惑[めいわく]の 受身[うけみ]). Waspadai jebakan vokal い → わ pada Golongan I!",
    formulaTable: [
      {
        group: "Golongan I",
        rule: "Ubah bunyi vokal -i menjadi -a + れます",
        example: "踏[ふ]みます → 踏[ふ]まれます ｜ 買[か]います → 買[か]われます",
        trap: "Jebakan wajib JLPT N4: akhiran -i menjadi わ + れます, bukan あ + れます!"
      },
      {
        group: "Golongan II",
        rule: "Akar ます + られます",
        example: "褒[ほ]めます → 褒[ほ]められます ｜ 見[み]ます → 見[み]られます",
        trap: "Bentuknya sama dengan potensial Golongan II; bedakan dari partikel pelaku に."
      },
      {
        group: "Golongan III (する)",
        rule: "します berubah menjadi されます",
        example: "招待[しょうたい]します → 招待[しょうたい]されます",
        trap: "Ingat: されます = pasif (di-), させます = kausatif (menyuruh)."
      },
      {
        group: "Golongan III (来[き]ます)",
        rule: "Ubah bacaan き menjadi こ, lalu tambahkan られます",
        example: "来[き]ます → 来[こ]られます",
        trap: "Dipakai untuk pasif merasa terganggu maupun 尊敬語[そんけいご] ringan."
      },
      {
        group: "Partikel Pelaku",
        rule: "Pelaku biasa pakai に ｜ Pencipta/penulis karya pakai によって",
        example: "母[はは]に 叱[しか]られた ｜ 紫式部[むらさきしきぶ]によって 書[か]かれた",
        trap: "Semua kata kerja hasil pasif otomatis berubah menjadi Golongan II."
      }
    ],
    items: [
      {
        group: "Golongan I",
        masu: "踏[ふ]みます",
        masuRomaji: "fumimasu",
        arti: "menginjak",
        changeRule: { step: "Golongan I: vokal -mi → -ma + れます", from: "踏[ふ]み + ます", to: "踏[ふ]ま + れます" },
        targetForm: "踏[ふ]まれます",
        targetRomaji: "fumaremasu",
        ruleNote: "Golongan I mengubah -i ke -a + れます (semua hasil pasif masuk Golongan II!).",
        derived: [
          { label: "Pasif Langsung", jp: "電車[でんしゃ]で 男[おとこ]の 人[ひと]に 足[あし]を 踏[ふ]まれました。", romaji: "Densha de otoko no hito ni ashi o fumaremashita.", id: "Di kereta kaki saya terinjak oleh seorang pria." },
          { label: "Pelaku Bertanda に", jp: "猫[ねこ]に 手[て]を かまれました。", romaji: "Neko ni te o kamaremashita.", id: "Tangan saya digigit kucing." },
          { label: "Keluhan Harian", jp: "満員[まんいん]電車[でんしゃ]で 靴[くつ]を 踏[ふ]まれて 困[こま]りました。", romaji: "Man'in densha de kutsu o fumarete komarimashita.", id: "Di kereta penuh sesak sepatu saya terinjak sehingga repot." }
        ]
      },
      {
        group: "Golongan I (Jebakan う→わ!)",
        masu: "買[か]います",
        masuRomaji: "kaimasu",
        arti: "membeli",
        changeRule: { step: "Golongan I: akhiran -i → -wa + れます", from: "買[か]い + ます", to: "買[か]わ + れます" },
        targetForm: "買[か]われます",
        targetRomaji: "kawaremasu",
        ruleNote: "Jebakan wajib JLPT N4: akhiran -i menjadi わ + れます, BUKAN あ + れます!",
        derived: [
          { label: "Fakta Umum", jp: "この パンは 毎朝[まいあさ] たくさん 買[か]われます。", romaji: "Kono pan wa maiasa takusan kawaremasu.", id: "Roti ini dibeli banyak orang setiap pagi." },
          { label: "Kalimat Tanya", jp: "どこで この 靴[くつ]は 買[か]われましたか。", romaji: "Doko de kono kutsu wa kawaremashita ka.", id: "Di mana sepatu ini dibeli?" },
          { label: "Produk Populer", jp: "この お 菓子[かし]は お 土産[みやげ]として よく 買[か]われます。", romaji: "Kono o-kashi wa o-miyage to shite yoku kawaremasu.", id: "Camilan ini sering dibeli sebagai oleh-oleh." }
        ]
      },
      {
        group: "Golongan I (Pasif Dirugikan)",
        masu: "降[ふ]ります",
        masuRomaji: "furimasu",
        arti: "turun (hujan)",
        changeRule: { step: "Golongan I: vokal -ri → -ra + れます", from: "降[ふ]り + ます", to: "降[ふ]ら + れます" },
        targetForm: "降[ふ]られます",
        targetRomaji: "furaremasu",
        ruleNote: "Kata kerja intransitif (hujan turun) bisa dipasifkan bila pembicara merasa dirugikan/kesal.",
        derived: [
          { label: "Kehujanan (迷惑[めいわく])", jp: "わたしは 雨[あめ]に 降[ふ]られました。", romaji: "Watashi wa ame ni furaremashita.", id: "Saya kehujanan (dan merasa terganggu)." },
          { label: "Contoh Lain", jp: "友[とも]だちに 帰[かえ]られて、さびしかったです。", romaji: "Tomodachi ni kaerarete, sabishikatta desu.", id: "Saya ditinggal pulang teman sehingga kesepian." },
          { label: "Saat Acara", jp: "試合[しあい]の 途中[とちゅう]で 雨[あめ]に 降[ふ]られました。", romaji: "Shiai no tochuu de ame ni furaremashita.", id: "Di tengah pertandingan kami kehujanan." }
        ]
      },
      {
        group: "Golongan I",
        masu: "書[か]きます",
        masuRomaji: "kakimasu",
        arti: "menulis",
        changeRule: { step: "Golongan I: vokal -ki → -ka + れます", from: "書[か]き + ます", to: "書[か]か + れます" },
        targetForm: "書[か]かれます",
        targetRomaji: "kakaremasu",
        ruleNote: "Bila menyebut penulis/pencipta karya, pelaku memakai ～によって!",
        derived: [
          { label: "Pencipta (によって)", jp: "この 小説[しょうせつ]は 紫式部[むらさきしきぶ]によって 書[か]かれました。", romaji: "Kono shousetsu wa Murasaki Shikibu ni yotte kakaremashita.", id: "Novel ini ditulis oleh Murasaki Shikibu." },
          { label: "Bahasa Asli", jp: "昔[むかし]の 本[ほん]は 漢字[かんじ]だけで 書[か]かれました。", romaji: "Mukashi no hon wa kanji dake de kakaremashita.", id: "Buku zaman dulu ditulis hanya dengan Kanji." },
          { label: "Aturan Formulir", jp: "書類[しょるい]は ボールペンで 書[か]かれなければ なりません。", romaji: "Shorui wa boorupen de kakarenakereba narimasen.", id: "Dokumen harus ditulis menggunakan pulpen." }
        ]
      },
      {
        group: "Golongan II",
        masu: "褒[ほ]めます",
        masuRomaji: "homemasu",
        arti: "memuji",
        changeRule: { step: "Golongan II: Akar ます + られます", from: "褒[ほ]め + ます", to: "褒[ほ]め + られます" },
        targetForm: "褒[ほ]められます",
        targetRomaji: "homeraremasu",
        ruleNote: "Golongan II selalu memakai + られます (sama bentuknya dengan potensial Golongan II; bedakan dari konteks & partikel に!).",
        derived: [
          { label: "Dipuji Atasan", jp: "わたしは 部長[ぶちょう]に 褒[ほ]められました。", romaji: "Watashi wa buchou ni homeraremashita.", id: "Saya dipuji oleh Pak Kepala Bagian." },
          { label: "Dimarahi (Golongan I)", jp: "母[はは]に 叱[しか]られました。", romaji: "Haha ni shikararemashita.", id: "Saya dimarahi ibu." },
          { label: "Hasil Kerja", jp: "発音[はつおん]が きれいだと 先生[せんせい]に 褒[ほ]められました。", romaji: "Hatsuon ga kirei da to sensei ni homeraremashita.", id: "Pelafalan saya dipuji bagus oleh guru." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { step: "Golongan II: Akar ます + られます", from: "見[み] + ます", to: "見[み] + られます" },
        targetForm: "見[み]られます",
        targetRomaji: "miraremasu",
        ruleNote: "Bila ada pelaku bertanda に dan rasa malu/dirugikan, itu Pasif (dilihat orang).",
        derived: [
          { label: "Dilihat Diam-diam", jp: "妹[いもうと]に 日記[にっき]を 見[み]られました。", romaji: "Imouto ni nikki o miraremashita.", id: "Buku harian saya dilihat oleh adik perempuan." },
          { label: "Ditemukan", jp: "先生[せんせい]に 見[み]つけられました。", romaji: "Sensei ni mitsukeraremashita.", id: "Ketahuan oleh guru." },
          { label: "Tertangkap Basah", jp: "課長[かちょう]に 居眠[いねむ]りを 見[み]られました。", romaji: "Kachou ni inemuri o miraremashita.", id: "Saya ketahuan mengantuk oleh kepala seksi." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "招待[しょうたい]します",
        masuRomaji: "shoutai shimasu",
        arti: "mengundang",
        changeRule: { step: "Golongan III khusus: します → されます", from: "招待[しょうたい] + します", to: "招待[しょうたい] + されます" },
        targetForm: "招待[しょうたい]されます",
        targetRomaji: "shoutai saremasu",
        ruleNote: "します → されます (sering dipakai untuk acara, penemuan, desain, & pembangunan).",
        derived: [
          { label: "Diundang", jp: "パーティーに 招待[しょうたい]されました。", romaji: "Paatii ni shoutai saremashita.", id: "Saya diundang ke pesta." },
          { label: "Dirancang (によって)", jp: "この 空港[くうこう]は イタリア人[じん]によって 設計[せっけい]されました。", romaji: "Kono kuukou wa Itaria-jin ni yotte sekkei saremashita.", id: "Bandara ini dirancang oleh arsitek Italia." },
          { label: "Acara Resmi", jp: "結婚式[けっこんしき]に 社長[しゃちょう]も 招待[しょうたい]されました。", romaji: "Kekkonshiki ni shachou mo shoutai saremashita.", id: "Pak Direktur juga diundang ke upacara pernikahan." }
        ]
      },
      {
        group: "Golongan III (来[き]ます)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { step: "Golongan III khusus: き → こ + られます", from: "来[き] + ます", to: "来[こ] + られます" },
        targetForm: "来[こ]られます",
        targetRomaji: "koraremasu",
        ruleNote: "Dipakai untuk pasif rugi ('didatangi tamu saat sibuk') dan juga menjadi 尊敬語[そんけいご] ringan di Bab 49.",
        derived: [
          { label: "Terganggu Kedatangan", jp: "忙[いそが]しい ときに 客[きゃく]に 来[こ]られました。", romaji: "Isogashii toki ni kyaku ni koraremashita.", id: "Saat sedang sibuk, saya kedatangan tamu." },
          { label: "Hormat (Bab 49)", jp: "社長[しゃちょう]は もう 来[こ]られましたか。", romaji: "Shachou wa mou koraremashita ka.", id: "Apakah Pak Direktur sudah datang?" },
          { label: "Kondisi Mendadak", jp: "夜遅[よるおそ]くに 親戚[しんせき]に 来[こ]られて 大変[たいへん]でした。", romaji: "Yoru osoku ni shinseki ni korarete taihen deshita.", id: "Malam-malam didatangi kerabat sehingga cukup repot." }
        ]
      }
    ]
  },
  {
    id: "shieki",
    babs: [48],
    badge: "Bab 48 · 使役形[しえきけい]",
    title: "Lab Bentuk Kausatif (使役形[しえきけい])",
    summary: "Menyuruh (強制[きょうせい]) vs Membiarkan/Mengizinkan (許可[きょか]). Cek partikel wajib: intransitif pakai を, transitif pakai に ... を!",
    formulaTable: [
      {
        group: "Golongan I",
        rule: "Ubah bunyi vokal -i menjadi -a + せます",
        example: "行[い]きます → 行[い]かせます ｜ 言[い]います → 言[い]わせます",
        trap: "Jebakan wajib: akhiran -i menjadi わ + せます, bukan あ + せます!"
      },
      {
        group: "Golongan II",
        rule: "Akar ます + させます",
        example: "食[た]べます → 食[た]べさせます ｜ 見[み]ます → 見[み]させます",
        trap: "Jangan tertukar 見[み]させます (biarkan melihat) dengan 見[み]せます (memperlihatkan)."
      },
      {
        group: "Golongan III (する)",
        rule: "します berubah menjadi させます",
        example: "します → させます ｜ 掃除[そうじ]します → 掃除[そうじ]させます",
        trap: "Ingat bedanya: させます = kausatif, されます = pasif."
      },
      {
        group: "Golongan III (来[き]ます)",
        rule: "Ubah bacaan き menjadi こ, lalu tambahkan させます",
        example: "来[き]ます → 来[こ]させます",
        trap: "Wajib dibaca こさせます (kosasemasu), bukan きさせます."
      },
      {
        group: "Partikel Orang",
        rule: "Intransitif: Orang + を ｜ Transitif: Orang + に + Objek + を",
        example: "息子[むすこ]を 行[い]かせる ｜ 学生[がくせい]に レポートを 書[か]かせる",
        trap: "Untuk mohon izin sangat sopan, gunakan Bentuk て kausatif + いただけませんか."
      }
    ],
    items: [
      {
        group: "Golongan I",
        masu: "行[い]きます",
        masuRomaji: "ikimasu",
        arti: "pergi",
        changeRule: { step: "Golongan I: vokal -ki → -ka + せます", from: "行[い]き + ます", to: "行[い]か + せます" },
        targetForm: "行[い]かせます",
        targetRomaji: "ikasemasu",
        ruleNote: "Intransitif (tidak punya objek を lain) → orang yang disuruh ditandai partikel を.",
        derived: [
          { label: "Menyuruh Pergi (を)", jp: "わたしは 息子[むすこ]を 塾[じゅく]へ 行[い]かせます。", romaji: "Watashi wa musuko o juku e ikasemasu.", id: "Saya menyuruh putra saya pergi ke tempat les." },
          { label: "Mengizinkan Pergi", jp: "娘[むすめ]を 留学[りゅうがく]させたいです。", romaji: "Musume o ryuugaku sasetai desu.", id: "Saya ingin mengizinkan putri saya belajar ke luar negeri." },
          { label: "Situasi Kerja", jp: "部長[ぶちょう]は 田中[たなか]さんを 東京[とうきょう]へ 出張[しゅっちょう]に 行[い]かせました。", romaji: "Buchou wa Tanaka-san o Toukyou e shucchou ni ikasemashita.", id: "Pak Kepala Bagian menugaskan Pak Tanaka pergi dinas ke Tokyo." }
        ]
      },
      {
        group: "Golongan I (Jebakan う→わ!)",
        masu: "言[い]います",
        masuRomaji: "iimasu",
        arti: "berkata",
        changeRule: { step: "Golongan I: akhiran -i → -wa + せます", from: "言[い]い + ます", to: "言[い]わ + せます" },
        targetForm: "言[い]わせます",
        targetRomaji: "iwasemasu",
        ruleNote: "Vokal -i pada kata kerja Golongan I berubah menjadi わ + せます, BUKAN あ!",
        derived: [
          { label: "Transitif (に + を)", jp: "先生[せんせい]は 生徒[せいと]に 感想[かんそう]を 言[い]わせました。", romaji: "Sensei wa seito ni kansou o iwasemashita.", id: "Guru menyuruh murid menyampaikan kesan." },
          { label: "Bentuk Tanya", jp: "なぜ 彼[かれ]に そう 言[い]わせたんですか。", romaji: "Naze kare ni sou iwaseta n desu ka.", id: "Mengapa Anda menyuruh dia berkata demikian?" },
          { label: "Mohon Izin Bicara", jp: "わたしにも 意見[いけん]を 言[い]わせて ください。", romaji: "Watashi ni mo iken o iwasete kudasai.", id: "Izinkan saya juga menyampaikan pendapat." }
        ]
      },
      {
        group: "Golongan I (Izin Kerja)",
        masu: "休[やす]みます",
        masuRomaji: "yasumimasu",
        arti: "libur/istirahat",
        changeRule: { step: "Golongan I: vokal -mi → -ma + せます", from: "休[やす]み + ます", to: "休[やす]ま + せます" },
        targetForm: "休[やす]ませます",
        targetRomaji: "yasumasemasu",
        ruleNote: "Ubah ke Bentuk て kausatif + いただけませんか untuk memohon izin sangat sopan kepada atasan.",
        derived: [
          { label: "Memohon Izin (～ていただけませんか)", jp: "午前中[ごぜんちゅう] 休[やす]ませて いただけませんか。", romaji: "Gozenchuu yasumasete itadakemasen ka.", id: "Bolehkah saya diizinkan cuti pada pagi hari?" },
          { label: "Memberi Istirahat", jp: "疲[つか]れたので、少[すこ]し 休[やす]ませました。", romaji: "Tsukareta node, sukoshi yasumasemashita.", id: "Karena lelah, saya membiarkannya beristirahat sebentar." },
          { label: "Perhatian Orang Tua", jp: "熱[ねつ]が あるので 子[こ]どもを 家[いえ]で 休[やす]ませました。", romaji: "Netsu ga aru node kodomo o ie de yasumasemashita.", id: "Karena demam, saya membiarkan anak beristirahat di rumah." }
        ]
      },
      {
        group: "Golongan I",
        masu: "書[か]きます",
        masuRomaji: "kakimasu",
        arti: "menulis",
        changeRule: { step: "Golongan I: vokal -ki → -ka + せます", from: "書[か]き + ます", to: "書[か]か + せます" },
        targetForm: "書[か]かせます",
        targetRomaji: "kakasemasu",
        ruleNote: "Sudah punya objek 漢字[かんじ]を → murid ditandai に (jangan sampai を muncul dua kali!).",
        derived: [
          { label: "Transitif (に ... を)", jp: "先生[せんせい]は 学生[がくせい]に レポートを 書[か]かせました。", romaji: "Sensei wa gakusei ni repooto o kakasemashita.", id: "Dosen menyuruh mahasiswa menulis laporan." },
          { label: "Mohon Izin", jp: "お 礼[れい]の 手紙[てがみ]を 書[か]かせて ください。", romaji: "O-rei no tegami o kakasete kudasai.", id: "Izinkan saya menulis surat ucapan terima kasih." },
          { label: "Latihan Memori", jp: "メモを 見[み]ないで 漢字[かんじ]を 書[か]かせます。", romaji: "Memo o minaide kanji o kakasemasu.", id: "Menyuruh menulis Kanji tanpa melihat catatan." }
        ]
      },
      {
        group: "Golongan II",
        masu: "食[た]べます",
        masuRomaji: "tabemasu",
        arti: "makan",
        changeRule: { step: "Golongan II: Akar ます + させます", from: "食[た]べ + ます", to: "食[た]べ + させます" },
        targetForm: "食[た]べさせます",
        targetRomaji: "tabesasemasu",
        ruleNote: "Semua Golongan II memakai させます.",
        derived: [
          { label: "Transitif (に + を)", jp: "母[はは]は 子[こ]どもに 野菜[やさい]を 食[た]べさせます。", romaji: "Haha wa kodomo ni yasai o tabesasemasu.", id: "Ibu menyuruh anak makan sayuran." },
          { label: "Mengizinkan Makan", jp: "好[す]きな ものを 食[た]べさせて あげました。", romaji: "Suki na mono o tabesasete agemashita.", id: "Saya membiarkannya makan makanan kesukaannya." },
          { label: "Perawatan Pasien", jp: "医者[いしゃ]は 患者[かんじゃ]に お かゆを 食[た]べさせました。", romaji: "Isha wa kanja ni o-kayu o tabesasemashita.", id: "Dokter menyuruh pasien makan bubur." }
        ]
      },
      {
        group: "Golongan II",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat",
        changeRule: { step: "Golongan II: Akar ます + させます", from: "見[み] + ます", to: "見[み] + させます" },
        targetForm: "見[み]させます",
        targetRomaji: "misasemasu",
        ruleNote: "Jangan tertukar dengan 見[み]せます ('memperlihatkan'); 見[み]させます = membiarkan/menyuruh melihat.",
        derived: [
          { label: "Membiarkan Menonton", jp: "子[こ]どもに テレビを 見[み]させます。", romaji: "Kodomo ni terebi o misasemasu.", id: "Saya membiarkan anak menonton TV." },
          { label: "Memohon Izin", jp: "その 資料[しりょう]を 見[み]させて いただけませんか。", romaji: "Sono shiryou o misasete itadakemasen ka.", id: "Bolehkah saya diizinkan melihat dokumen itu?" },
          { label: "Cek Ulang", jp: "新[あたら]しい 社員[しゃいん]に 現場[げんば]を 見[み]させました。", romaji: "Atarashii shain ni genba o misasemashita.", id: "Menyuruh karyawan baru meninjau lokasi kerja." }
        ]
      },
      {
        group: "Golongan III (する)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { step: "Golongan III khusus: します → させます", from: "します", to: "させます" },
        targetForm: "させます",
        targetRomaji: "sasemasu",
        ruleNote: "Kata kerja する menjadi させます (ingat: kausatif = させます, pasif = されます!).",
        derived: [
          { label: "Menugaskan", jp: "部下[ぶか]に 部屋[へや]を 掃除[そうじ]させます。", romaji: "Buka ni heya o souji sasemasu.", id: "Menyuruh bawahan membersihkan ruangan." },
          { label: "Mohon Sambutan", jp: "一言[ひとこと] ご 挨拶[あいさつ]させて いただけませんか。", romaji: "Hitokoto go-aisatsu sasete itadakemasen ka.", id: "Bolehkah saya diizinkan menyampaikan sepatah kata sambutan?" },
          { label: "Melatih Mandiri", jp: "子[こ]どもに 自分[じぶん]で 準備[じゅんび]させます。", romaji: "Kodomo ni jibun de junbi sasemasu.", id: "Membiarkan anak mempersiapkan sendiri." }
        ]
      },
      {
        group: "Golongan III (来[き]ます)",
        masu: "来[き]ます",
        masuRomaji: "kimasu",
        arti: "datang",
        changeRule: { step: "Golongan III khusus: き → こ + させます", from: "来[き] + ます", to: "来[こ] + させます" },
        targetForm: "来[こ]させます",
        targetRomaji: "kosasemasu",
        ruleNote: "Kanji 来[き] dibaca こ + させます (bukan kisasemasu).",
        derived: [
          { label: "Menyuruh Datang", jp: "担当[たんとう]の 者[もの]を こちらへ 来[こ]させます。", romaji: "Tantou no mono o kochira e kosasemasu.", id: "Saya akan menyuruh staf yang bertanggung jawab datang kemari." },
          { label: "Meminta Kehadiran", jp: "もう 一度[いちど] 来[こ]させて ください。", romaji: "Mou ichido kosasete kudasai.", id: "Tolong suruh/izinkan dia datang sekali lagi." },
          { label: "Koordinasi Rapat", jp: "必要[ひつよう]なら 技術者[ぎじゅつしゃ]も 来[こ]させます。", romaji: "Hitsuyou nara gijutsusha mo kosasemasu.", id: "Jika perlu, saya akan memanggil teknisinya juga." }
        ]
      }
    ]
  },
  {
    id: "keigo",
    babs: [49, 50],
    badge: "Bab 49–50 · 敬語[けいご]",
    title: "Lab Transformasi Keigo (尊敬語[そんけいご] ⇄ 謙譲語[けんじょうご])",
    summary: "Bandingkan langsung perubahan kata kerja dasar menjadi 尊敬語[そんけいご] (untuk tindakan atasan/tamu) vs 謙譲語[けんじょうご] (merendahkan diri sendiri).",
    formulaTable: [
      {
        group: "Pola Produktif 尊敬語[そんけいご]",
        rule: "お + Akar ます + に なります (atau bentuk pasif hormat ～れます)",
        example: "お 帰[かえ]りに なります ｜ 読[よ]まれます",
        trap: "Jangan pakai お～になります untuk kata kerja satu suku kata seperti 見[み]ます atau います."
      },
      {
        group: "Pola Produktif 謙譲語[けんじょうご]",
        rule: "お + Akar ます + します ｜ ご + Kata Benda 漢語[かんご] + します",
        example: "お 持[も]ち します ｜ ご 連絡[れんらく] します",
        trap: "Tidak ada partikel に sebelum します; hanya untuk tindakan diri sendiri demi atasan/tamu."
      },
      {
        group: "Khusus 尊敬語[そんけいご]",
        rule: "Bentuk hafalan khusus untuk meninggikan tindakan atasan/tamu",
        example: "いらっしゃいます ｜ 召[め]し 上[あ]がります ｜ おっしゃいます ｜ ご 覧[らん]に なります ｜ なさいます",
        trap: "Haram dipakai untuk tindakan diri sendiri atau anggota keluarga sendiri di depan pihak luar."
      },
      {
        group: "Khusus 謙譲語[けんじょうご]",
        rule: "Bentuk hafalan khusus untuk merendahkan tindakan diri sendiri",
        example: "参[まい]ります ｜ 伺[うかが]います ｜ おります ｜ いただきます ｜ 申[もう]します ｜ 拝見[はいけん]します ｜ いたします",
        trap: "伺[うかが]います khusus untuk mengunjungi/bertanya kepada pihak terhormat."
      }
    ],
    items: [
      {
        group: "Keigo Khusus (Lokasi/Gerak)",
        masu: "行[い]きます・来[き]ます",
        masuRomaji: "ikimasu / kimasu",
        arti: "pergi / datang",
        changeRule: { step: "Pasangan khusus gerak/lokasi (Bab 49–50)", from: "尊敬語[そんけいご]: いらっしゃいます", to: "謙譲語[けんじょうご]: 参[まい]ります / 伺[うかが]います" },
        targetForm: "いらっしゃいます ⇄ 参[まい]ります",
        targetRomaji: "irasshaimasu vs mairimasu",
        ruleNote: "PANTANGAN: Jangan pakai いらっしゃいます untuk diri sendiri; 伺[うかが]います khusus ke tempat pihak terhormat!",
        derived: [
          { label: "Tanya ke Tamu (尊敬語[そんけいご])", jp: "明日[あした] 何時[なんじ]に いらっしゃいますか。", romaji: "Ashita nanji ni irasshaimasu ka.", id: "Besok Bapak/Ibu datang pukul berapa?" },
          { label: "Jawab Diri Sendiri (謙譲語[けんじょうご])", jp: "10時[じ]ごろ 御社[おんしゃ]へ 伺[うかが]います。", romaji: "Juuji goro onsha e ukagaimasu.", id: "Sekitar pukul 10 saya akan berkunjung ke perusahaan Bapak." },
          { label: "Menyatakan Keberangkatan", jp: "ただいま そちらへ 参[まい]ります。", romaji: "Tadaima sochira e mairimasu.", id: "Saya akan segera menuju ke tempat Anda sekarang." }
        ]
      },
      {
        group: "Keigo Khusus (Keberadaan)",
        masu: "います",
        masuRomaji: "imasu",
        arti: "ada / berada",
        changeRule: { step: "Pasangan khusus keberadaan (Bab 49–50)", from: "尊敬語[そんけいご]: いらっしゃいます", to: "謙譲語[けんじょうご]: おります" },
        targetForm: "いらっしゃいます ⇄ おります",
        targetRomaji: "irasshaimasu vs orimasu",
        ruleNote: "Pihak internal kantor saat menjawab telepon pelanggan memakai おります ('Saya/Kabag sedang ada').",
        derived: [
          { label: "Menanyakan Atasan (尊敬語[そんけいご])", jp: "社長[しゃちょう]は 今[いま] いらっしゃいますか。", romaji: "Shachou wa ima irasshaimasu ka.", id: "Apakah Bapak Direktur ada sekarang?" },
          { label: "Merendahkan Diri (謙譲語[けんじょうご])", jp: "午後[ごご]は ずっと 事務所[じむしょ]に おります。", romaji: "Gogo wa zutto jimusho ni orimasu.", id: "Sepanjang sore saya berada di kantor." },
          { label: "Telepon Eksternal", jp: "山田[やまだ]は ただいま 会議中[かいぎちゅう]で おります。", romaji: "Yamada wa tadaima kaigi-chuu de orimasu.", id: "Pak Yamada saat ini sedang berada di dalam rapat." }
        ]
      },
      {
        group: "Keigo Khusus (Makan/Minum)",
        masu: "食[た]べます・飲[の]みます",
        masuRomaji: "tabemasu / nomimasu",
        arti: "makan / minum",
        changeRule: { step: "Pasangan khusus makan & minum (Bab 49–50)", from: "尊敬語[そんけいご]: 召[め]し 上[あ]がります", to: "謙譲語[けんじょうご]: いただきます" },
        targetForm: "召[め]し 上[あ]がります ⇄ いただきます",
        targetRomaji: "meshiagarimasu vs itadakimasu",
        ruleNote: "Jangan ucapkan お 食[た]べになります; wajib memakai 召[め]し 上[あ]がります untuk tamu/atasan.",
        derived: [
          { label: "Persilakan Tamu (尊敬語[そんけいご])", jp: "どうぞ ご 遠慮[えんりょ]なく 召[め]し 上[あ]がって ください。", romaji: "Douzo go-enryo naku meshiagatte kudasai.", id: "Silakan dinikmati tanpa sungkan-sungkan." },
          { label: "Terima Jamuan (謙譲語[けんじょうご])", jp: "おいしく いただきました。", romaji: "Oishiku itadakimashita.", id: "Sudah saya nikmati dengan sangat lezat." },
          { label: "Menanyakan Minuman Tamu", jp: "お 飲[の]み 物[もの]は 何[なに]を 召[め]し 上[あ]がりますか。", romaji: "O-nomimono wa nani o meshiagarimasu ka.", id: "Untuk minuman, Bapak/Ibu berkenan apa?" }
        ]
      },
      {
        group: "Keigo Khusus (Berkata/Nama)",
        masu: "言[い]います",
        masuRomaji: "iimasu",
        arti: "berkata / bernama",
        changeRule: { step: "Pasangan khusus berbicara & nama (Bab 49–50)", from: "尊敬語[そんけいご]: おっしゃいます", to: "謙譲語[けんじょうご]: 申[もう]します" },
        targetForm: "おっしゃいます ⇄ 申[もう]します",
        targetRomaji: "osshaimasu vs moushimasu",
        ruleNote: "Perkenalkan nama diri sendiri selalu dengan [Nama] と 申[もう]します.",
        derived: [
          { label: "Ucapan Atasan (尊敬語[そんけいご])", jp: "先生[せんせい]が おっしゃった とおりです。", romaji: "Sensei ga osshatta toori desu.", id: "Benar persis seperti yang dikatakan Pak Guru." },
          { label: "Perkenalan (謙譲語[けんじょうご])", jp: "IMCの ミラーと 申[もう]します。", romaji: "Ai-emu-shii no Miraa to moushimasu.", id: "Nama saya Miller dari IMC." },
          { label: "Meminta Pengulangan Sopan", jp: "もう 一度[いちど] おっしゃって いただけますか。", romaji: "Mou ichido osshatte itadakemasu ka.", id: "Bolehkah Anda mengatakannya sekali lagi?" }
        ]
      },
      {
        group: "Keigo Khusus (Melihat)",
        masu: "見[み]ます",
        masuRomaji: "mimasu",
        arti: "melihat / membaca",
        changeRule: { step: "Pasangan khusus melihat (Bab 49–50)", from: "尊敬語[そんけいご]: ご 覧[らん]に なります", to: "謙譲語[けんじょうご]: 拝見[はいけん]します" },
        targetForm: "ご 覧[らん]に なります ⇄ 拝見[はいけん]します",
        targetRomaji: "goran ni narimasu vs haiken shimasu",
        ruleNote: "見[み]ます hanya 1 mora (み), sehingga TIDAK BOLEH menjadi お 見[み]になります!",
        derived: [
          { label: "Mempersilakan Melihat (尊敬語[そんけいご])", jp: "こちらの カタログを ご 覧[らん]ください。", romaji: "Kochira no katarogu o goran kudasai.", id: "Silakan lihat katalog sebelah sini." },
          { label: "Melihat Karya Atasan (謙譲語[けんじょうご])", jp: "先生[せんせい]の 新[あたら]しい 本[ほん]を 拝見[はいけん]しました。", romaji: "Sensei no atarashii hon o haikenshimashita.", id: "Saya telah membaca buku baru Bapak Guru." },
          { label: "Konfirmasi Email", jp: "メールを 拝見[はいけん]いたしました。", romaji: "Meeru o haiken itashimashita.", id: "Email Bapak/Ibu sudah saya baca." }
        ]
      },
      {
        group: "Keigo Khusus (Mengetahui)",
        masu: "知[し]っています",
        masuRomaji: "shitte imasu",
        arti: "mengetahui",
        changeRule: { step: "Pasangan khusus mengetahui (Bab 49–50)", from: "尊敬語[そんけいご]: ご 存[ぞん]じです", to: "謙譲語[けんじょうご]: 存[ぞん]じております / 存[ぞん]じません" },
        targetForm: "ご 存[ぞん]じです ⇄ 存[ぞん]じません",
        targetRomaji: "gozonji desu vs zonjimasen",
        ruleNote: "Bentuk negatif wajib diperhatikan: ご 存[ぞん]じでは ありません (hormat) vs 存[ぞん]じません (merendah).",
        derived: [
          { label: "Bertanya Hormat", jp: "田中[たなか]先生[せんせい]の 電話[でんわ]番号[ばんごう]を ご 存[ぞん]じですか。", romaji: "Tanaka-sensei no denwa bangou o gozonji desu ka.", id: "Apakah Anda mengetahui nomor telepon Pak Tanaka?" },
          { label: "Menjawab Merendah", jp: "申[もう]し 訳[わけ] ございませんが、存[ぞん]じません。", romaji: "Moushiwake gozaimasen ga, zonjimasen.", id: "Mohon maaf sebesar-besarnya, saya tidak tahu." },
          { label: "Konfirmasi Sudah Tahu", jp: "その 件[けん]は すでに 存[ぞん]じて おります。", romaji: "Sono ken wa sude ni zonjite orimasu.", id: "Hal tersebut sudah saya ketahui sebelumnya." }
        ]
      },
      {
        group: "Keigo Khusus (Melakukan)",
        masu: "します",
        masuRomaji: "shimasu",
        arti: "melakukan",
        changeRule: { step: "Pasangan khusus melakukan (Bab 49–50)", from: "尊敬語[そんけいご]: なさいます", to: "謙譲語[けんじょうご]: いたします" },
        targetForm: "なさいます ⇄ いたします",
        targetRomaji: "nasaimasu vs itashimasu",
        ruleNote: "Untuk Kata Benda + します, hormat = ご/お + Kata Benda + なさいます, merendah = ご/お + Kata Benda + いたします.",
        derived: [
          { label: "Menanyakan Rencana Atasan", jp: "お 休[やす]みは どう なさいますか。", romaji: "O-yasumi wa dou nasaimasu ka.", id: "Liburannya Bapak mau bagaimana?" },
          { label: "Berterima Kasih Resmi", jp: "心[こころ]から 感謝[かんしゃ] いたします。", romaji: "Kokoro kara kansha itashimasu.", id: "Saya berterima kasih dari lubuk hati terdalam." },
          { label: "Menutup Presentasi", jp: "これより 説明[せつめい]を 開始[かいし] いたします。", romaji: "Kore yori setsumei o kaishi itashimasu.", id: "Dengan ini saya memulai penjelasannya." }
        ]
      },
      {
        group: "Rumus Produktif Umum",
        masu: "持[も]ちます・帰[かえ]ります",
        masuRomaji: "mochimasu / kaerimasu",
        arti: "membawa / pulang",
        changeRule: { step: "Pola umum memakai Akar ます (Bab 49–50)", from: "尊敬語[そんけいご]: お + Akar ます + に なります", to: "謙譲語[けんじょうご]: お + Akar ます + します" },
        targetForm: "お 帰[かえ]りに なります ⇄ お 持[も]ち します",
        targetRomaji: "o-kaeri ni narimasu vs o-mochi shimasu",
        ruleNote: "Tambahkan に なります untuk atasan, atau langsung + します tanpa に untuk aksi diri kita membantu atasan!",
        derived: [
          { label: "Tanya ke Atasan", jp: "社長[しゃちょう]は もう お 帰[かえ]りに なりましたか。", romaji: "Shachou wa mou o-kaeri ni narimashita ka.", id: "Apakah Pak Direktur sudah pulang?" },
          { label: "Menawarkan Bantuan", jp: "お 荷物[にもつ]を お 持[も]ち しましょうか。", romaji: "O-nimotsu o o-mochi shimashou ka.", id: "Mau saya bantu membawakan barangnya?" },
          { label: "Menunggu Tamu", jp: "ロビーで お 待[ま]ち いたします。", romaji: "Robii de o-machi itashimasu.", id: "Saya akan menunggu Bapak/Ibu di lobi." }
        ]
      }
    ]
  }
]);

const LAB_BY_BAB = new Map();
const LAB_BY_ID = new Map();
for (const lab of N4_CONJUGATION_LABS) {
  LAB_BY_ID.set(lab.id, lab);
  for (const b of lab.babs) LAB_BY_BAB.set(b, lab);
}

/**
 * Mengambil Lab Konjugasi N4 untuk bab tertentu bila ada (Bab 27, 31, 33, 35, 37, 48, 49, 50).
 * @param {number} babNum
 */
export function getLabByBab(babNum) {
  return LAB_BY_BAB.get(Number(babNum)) || null;
}

/**
 * Mengambil Lab Konjugasi N4 berdasarkan ID lab.
 * @param {string} labId
 */
export function getLabById(labId) {
  return LAB_BY_ID.get(labId) || null;
}
