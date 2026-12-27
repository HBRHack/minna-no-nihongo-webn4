/* Irodori A2 Shokyuu 1 (初級 1) — Kosakata & Ungkapan Gelombang 1 (Bab 1–6)
 * Selaras dengan Can-do 01–19 (Topik 1–3).
 * Aturan ketat: 0 bare kanji (seluruh Kanji memakai format 漢字[かな]), audio 100% Kana murni.
 */
(function (root) {
  "use strict";
  const V = ((root.MNN_IRODORI_A2_VOCAB = root.MNN_IRODORI_A2_VOCAB || { s1: {}, s2: {} }).s1 = root.MNN_IRODORI_A2_VOCAB.s1 || {});

  V[1] = [
    {
      group: "Salam Lama Tak Bertemu",
      items: [
        { jp: "お久[ひさ]しぶりです", romaji: "ohisashiburi desu", id: "lama tidak bertemu (sopan)", audio: "おひさしぶりです", emoji: "👋", kind: "statement" },
        { jp: "ひさしぶり！", romaji: "hisashiburi!", id: "lama tidak bertemu! (akrab)", audio: "ひさしぶり", emoji: "😄", kind: "statement" },
        { jp: "ご無沙汰[ぶさた]しております", romaji: "gobusata shite orimasu", id: "sudah lama tidak berkabar (sangat sopan)", audio: "ごぶさたしております", emoji: "🙇", kind: "statement" },
        { jp: "お元気[げんき]でしたか", romaji: "ogenki deshita ka", id: "apakah Anda sehat-sehat saja?", audio: "おげんきでしたか", emoji: "🙂", kind: "statement" },
        { jp: "おかげさまで元気[げんき]です", romaji: "okagesama de genki desu", id: "syukurlah saya sehat berkat doa Anda", audio: "おかげさまでげんきです", emoji: "😊", kind: "statement" },
        { jp: "お変[か]わりありませんか", romaji: "okawari arimasen ka", id: "apakah keadaan Anda baik-baik saja?", audio: "おかわりありませんか", emoji: "🤝", kind: "statement" },
        { jp: "また会[あ]えてうれしいです", romaji: "mata aete ureshii desu", id: "senang bisa bertemu lagi", audio: "またあえてうれしいです", emoji: "🥰", kind: "statement" }
      ]
    },
    {
      group: "Kabar Terbaru & Lama Tinggal",
      items: [
        { jp: "近況[きんきょう]", romaji: "kinkyou", id: "kabar terbaru / keadaan terkini", audio: "きんきょう", emoji: "📰", kind: "word" },
        { jp: "日本[にほん]に来[き]てどのぐらいですか", romaji: "Nihon ni kite donogurai desu ka", id: "sudah berapa lama sejak datang ke Jepang?", audio: "にほんにきてどのぐらいですか", emoji: "🇯🇵", kind: "statement" },
        { jp: "もう半年[はんとし]になります", romaji: "mou hantoshi ni narimasu", id: "sudah berjalan setengah tahun", audio: "もうはんとしになります", emoji: "🗓️", kind: "statement" },
        { jp: "来月[らいげつ]で一年[いちねん]です", romaji: "raigetsu de ichinen desu", id: "bulan depan genap satu tahun", audio: "らいげつでいちねんです", emoji: "📅", kind: "statement" },
        { jp: "生活[せいかつ]に慣[な]れましたか", romaji: "seikatsu ni naremashita ka", id: "apakah sudah terbiasa dengan kehidupan di sini?", audio: "せいかつになれましたか", emoji: "🏡", kind: "statement" },
        { jp: "だいぶ慣[な]れてきました", romaji: "daibu narete kimashita", id: "sudah lumayan terbiasa", audio: "だいぶなれてきました", emoji: "😌", kind: "statement" },
        { jp: "最近[さいきん]はどうですか", romaji: "saikin wa dou desu ka", id: "belakangan ini bagaimana kabarmu?", audio: "さいきんはどうですか", emoji: "💬", kind: "statement" }
      ]
    },
    {
      group: "Pekerjaan & Bidang Usaha",
      items: [
        { jp: "工場[こうじょう]", romaji: "koujou", id: "pabrik", audio: "こうじょう", emoji: "🏭", kind: "word" },
        { jp: "ホテル", romaji: "hoteru", id: "hotel", audio: "ほてる", emoji: "🏨", kind: "word" },
        { jp: "介護[かいご]", romaji: "kaigo", id: "perawatan lansia", audio: "かいご", emoji: "🧑‍⚕️", kind: "word" },
        { jp: "建設[けんせつ]", romaji: "kensetsu", id: "konstruksi / pembangunan", audio: "けんせつ", emoji: "🏗️", kind: "word" },
        { jp: "清掃[せいそう]", romaji: "seisou", id: "kebersihan / tata graha", audio: "せいそう", emoji: "🧹", kind: "word" },
        { jp: "飲食店[いんしょくてん]", romaji: "inshokuten", id: "tempat makan / restoran", audio: "いんしょくてん", emoji: "🍽️", kind: "word" },
        { jp: "アルバイト", romaji: "arubaito", id: "kerja paruh waktu", audio: "あるばいと", emoji: "⏱️", kind: "word" },
        { jp: "正社員[せいしゃいん]", romaji: "seishain", id: "karyawan tetap", audio: "せいしゃいん", emoji: "🪪", kind: "word" }
      ]
    },
    {
      group: "Aktivitas & Shift Kerja",
      items: [
        { jp: "働[はたら]いています", romaji: "hataraite imasu", id: "sedang bekerja", audio: "はたらいています", emoji: "💼", kind: "statement" },
        { jp: "シフト", romaji: "shifuto", id: "jadwal shift", audio: "しふと", emoji: "📋", kind: "word" },
        { jp: "夜勤[やきん]", romaji: "yakin", id: "shift malam", audio: "やきん", emoji: "🌙", kind: "word" },
        { jp: "残業[ざんぎょう]", romaji: "zangyou", id: "lembur", audio: "ざんぎょう", emoji: "🌃", kind: "word" },
        { jp: "接客[せっきゃく]", romaji: "sekkyaku", id: "pelayanan pelanggan", audio: "せっきゃく", emoji: "🛎️", kind: "word" },
        { jp: "職場[しょくば]", romaji: "shokuba", id: "tempat kerja", audio: "しょくば", emoji: "🏢", kind: "word" },
        { jp: "同僚[どうりょう]", romaji: "douryou", id: "rekan kerja", audio: "どうりょう", emoji: "🧑‍🤝‍🧑", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Saling Bertanya & Dukungan",
      items: [
        { jp: "仕事[しごと]は大変[たいへん]ですか", romaji: "shigoto wa taihen desu ka", id: "apakah pekerjaannya berat?", audio: "しごとはたいへんですか", emoji: "😅", kind: "statement" },
        { jp: "忙[いそが]しいですが楽[たの]しいです", romaji: "isogashii desu ga tanoshii desu", id: "sibuk, tetapi menyenangkan", audio: "いそがしいですがたのしいです", emoji: "🔥", kind: "statement" },
        { jp: "日本語[にほんご]が上手[じょうず]になりましたね", romaji: "nihongo ga jouzu ni narimashita ne", id: "bahasa Jepangmu sudah makin mahir ya", audio: "にほんごがじょうずになりましたね", emoji: "👏", kind: "statement" },
        { jp: "いえ、まだまだです", romaji: "ie, madamada desu", id: "tidak, masih belum seberapa", audio: "いえ、まだまだです", emoji: "🙈", kind: "statement" },
        { jp: "体[からだ]に気[き]をつけてください", romaji: "karada ni ki o tsukete kudasai", id: "jaga kesehatan selalu ya", audio: "からだにきをつけてください", emoji: "💚", kind: "statement" },
        { jp: "応援[おうえん]しています", romaji: "ouen shite imasu", id: "saya mendukungmu", audio: "おうえんしています", emoji: "📣", kind: "statement" },
        { jp: "連絡[れんらく]を取[と]り合[あ]いましょう", romaji: "renraku o toriaimashou", id: "mari tetap saling menghubungi", audio: "れんらくをとりあいましょう", emoji: "📱", kind: "statement" }
      ]
    }
  ];

  V[2] = [
    {
      group: "Hobi & Hal yang Disukai",
      items: [
        { jp: "趣味[しゅみ]", romaji: "shumi", id: "hobi", audio: "しゅみ", emoji: "✨", kind: "word" },
        { jp: "ゲーム", romaji: "geemu", id: "gim / permainan video", audio: "げーむ", emoji: "🎮", kind: "word" },
        { jp: "料理[りょうり]", romaji: "ryouri", id: "memasak / masakan", audio: "りょうり", emoji: "🍳", kind: "word" },
        { jp: "写真[しゃしん]", romaji: "shashin", id: "foto / fotografi", audio: "しゃしん", emoji: "📷", kind: "word" },
        { jp: "読書[どくしょ]", romaji: "dokusho", id: "membaca buku", audio: "どくしょ", emoji: "📚", kind: "word" },
        { jp: "釣[つ]り", romaji: "tsuri", id: "memancing", audio: "つり", emoji: "🎣", kind: "word" },
        { jp: "散歩[さんぽ]", romaji: "sanpo", id: "jalan-jalan santai", audio: "さんぽ", emoji: "🚶", kind: "word" },
        { jp: "お菓子[かし]作[づく]り", romaji: "okashizukuri", id: "membuat kue / camilan", audio: "おかしづくり", emoji: "🧁", kind: "word" }
      ]
    },
    {
      group: "Olahraga & Hiburan",
      items: [
        { jp: "バドミントン", romaji: "badominton", id: "bulu tangkis", audio: "ばどみんとん", emoji: "🏸", kind: "word" },
        { jp: "サッカー", romaji: "sakkaa", id: "sepak bola", audio: "さっかー", emoji: "⚽", kind: "word" },
        { jp: "ランニング", romaji: "ranningu", id: "lari santai / joging", audio: "らんにんぐ", emoji: "🏃", kind: "word" },
        { jp: "アニメ", romaji: "anime", id: "anime", audio: "あにめ", emoji: "📺", kind: "word" },
        { jp: "映画[えいが]", romaji: "eiga", id: "film", audio: "えいが", emoji: "🎬", kind: "word" },
        { jp: "カラオケ", romaji: "karaoke", id: "karaoke", audio: "からおけ", emoji: "🎤", kind: "word" },
        { jp: "ギター", romaji: "gitaa", id: "gitar", audio: "ぎたー", emoji: "🎸", kind: "word" }
      ]
    },
    {
      group: "Menghabiskan Hari Libur",
      items: [
        { jp: "過[す]ごす", romaji: "sugosu", id: "menghabiskan (waktu)", audio: "すごす", emoji: "⏳", kind: "word" },
        { jp: "のんびりする", romaji: "nonbiri suru", id: "bersantai tanpa terburu-buru", audio: "のんびりする", emoji: "🛋️", kind: "word" },
        { jp: "出[で]かける", romaji: "dekakeru", id: "pergi keluar", audio: "でかける", emoji: "🚪", kind: "word" },
        { jp: "買[か]い物[もの]", romaji: "kaimono", id: "berbelanja", audio: "かいもの", emoji: "🛍️", kind: "word" },
        { jp: "洗濯[せんたく]", romaji: "sentaku", id: "mencuci pakaian", audio: "せんたく", emoji: "🧺", kind: "word" },
        { jp: "掃除[そうじ]", romaji: "souji", id: "bersih-bersih", audio: "そうじ", emoji: "🧽", kind: "word" },
        { jp: "昼寝[ひるね]", romaji: "hirune", id: "tidur siang", audio: "ひるね", emoji: "😴", kind: "word" }
      ]
    },
    {
      group: "Kosakata Profil Staf & Keluarga",
      items: [
        { jp: "自己紹介[じこしょうかい]", romaji: "jikoshoukai", id: "perkenalan diri", audio: "じこしょうかい", emoji: "🪪", kind: "word" },
        { jp: "スタッフ", romaji: "sutaffu", id: "staf", audio: "すたっふ", emoji: "🧑‍💼", kind: "word" },
        { jp: "出身[しゅっしん]", romaji: "shusshin", id: "asal daerah / negara", audio: "しゅっしん", emoji: "🌍", kind: "word" },
        { jp: "家族[かぞく]", romaji: "kazoku", id: "keluarga", audio: "かぞく", emoji: "👨‍👩‍👧‍👦", kind: "word" },
        { jp: "ペット", romaji: "petto", id: "hewan peliharaan", audio: "ぺっと", emoji: "🐾", kind: "word" },
        { jp: "特技[とくぎ]", romaji: "tokugi", id: "keahlian khusus", audio: "とくぎ", emoji: "🏆", kind: "word" },
        { jp: "好[す]きな食[た]べ物[もの]", romaji: "suki na tabemono", id: "makanan kesukaan", audio: "すきなたべもの", emoji: "🍜", kind: "word" }
      ]
    },
    {
      group: "Kalimat Percakapan Hobi & Libur",
      items: [
        { jp: "ゲームをするのが好[す]きです", romaji: "geemu o suru no ga suki desu", id: "saya suka bermain gim", audio: "げーむをするのがすきです", emoji: "🕹️", kind: "statement" },
        { jp: "趣味[しゅみ]は料理[りょうり]をすることです", romaji: "shumi wa ryouri o suru koto desu", id: "hobi saya adalah memasak", audio: "しゅみはりょうりをすることです", emoji: "👨‍🍳", kind: "statement" },
        { jp: "休[やす]みの日[ひ]は何[なに]をしますか", romaji: "yasumi no hi wa nani o shimasu ka", id: "kalau hari libur melakukan apa?", audio: "やすみのひはなにをしますか", emoji: "🗓️", kind: "statement" },
        { jp: "家[いえ]で動画[どうが]を見[み]ています", romaji: "ie de douga o mite imasu", id: "saya menonton video di rumah", audio: "いえでどうがをみています", emoji: "📱", kind: "statement" },
        { jp: "猫[ねこ]を二匹[にひき]飼[か]っています", romaji: "neko o nihiki katte imasu", id: "saya memelihara dua ekor kucing", audio: "ねこをにひきかっています", emoji: "🐱", kind: "statement" },
        { jp: "よかったら今度[こんど]一緒[いっしょ]にしましょう", romaji: "yokattara kondo issho ni shimashou", id: "kalau mau, lain kali kita lakukan bersama", audio: "よかったらこんどいっしょにしましょう", emoji: "🤝", kind: "statement" },
        { jp: "どうぞよろしくお願[ねが]いします", romaji: "douzo yoroshiku onegai shimasu", id: "mohon kerja sama dan bimbingannya", audio: "どうぞよろしくおねがいします", emoji: "🙇", kind: "statement" }
      ]
    }
  ];

  V[3] = [
    {
      group: "Empat Musim & Musim Tropis",
      items: [
        { jp: "四季[しき]", romaji: "shiki", id: "empat musim", audio: "しき", emoji: "🔄", kind: "word" },
        { jp: "春[はる]", romaji: "haru", id: "musim semi", audio: "はる", emoji: "🌸", kind: "word" },
        { jp: "夏[なつ]", romaji: "natsu", id: "musim panas", audio: "なつ", emoji: "☀️", kind: "word" },
        { jp: "秋[あき]", romaji: "aki", id: "musim gugur", audio: "あき", emoji: "🍁", kind: "word" },
        { jp: "冬[ふゆ]", romaji: "fuyu", id: "musim dingin", audio: "ふゆ", emoji: "⛄", kind: "word" },
        { jp: "雨季[うき]", romaji: "uki", id: "musim hujan", audio: "うき", emoji: "🌧️", kind: "word" },
        { jp: "乾季[かんき]", romaji: "kanki", id: "musim kemarau", audio: "かんき", emoji: "🏜️", kind: "word" }
      ]
    },
    {
      group: "Ciri Alam & Pemandangan Musiman",
      items: [
        { jp: "桜[さくら]", romaji: "sakura", id: "bunga sakura", audio: "さくら", emoji: "🌺", kind: "word" },
        { jp: "紅葉[もみじ]", romaji: "momiji", id: "daun merah musim gugur (momiji)", audio: "もみじ", emoji: "🍂", kind: "word" },
        { jp: "雪[ゆき]", romaji: "yuki", id: "salju", audio: "ゆき", emoji: "❄️", kind: "word" },
        { jp: "咲[さ]く", romaji: "saku", id: "mekar (bunga)", audio: "さく", emoji: "🌷", kind: "word" },
        { jp: "散[ち]る", romaji: "chiru", id: "berguguran (bunga atau daun)", audio: "ちる", emoji: "🍃", kind: "word" },
        { jp: "景色[けしき]", romaji: "keshiki", id: "pemandangan", audio: "けしき", emoji: "🏞️", kind: "word" },
        { jp: "海[うみ]", romaji: "umi", id: "laut / pantai", audio: "うみ", emoji: "🏖️", kind: "word" },
        { jp: "山[やま]", romaji: "yama", id: "gunung", audio: "やま", emoji: "⛰️", kind: "word" }
      ]
    },
    {
      group: "Suhu & Suasana Musim",
      items: [
        { jp: "暖[あたた]かい", romaji: "atatakai", id: "hangat (udara/musim)", audio: "あたたかい", emoji: "🌤️", kind: "word" },
        { jp: "涼[すず]しい", romaji: "suzushii", id: "sejuk", audio: "すずしい", emoji: "🌬️", kind: "word" },
        { jp: "蒸[む]し暑[あつ]い", romaji: "mushiatsui", id: "panas gerah / lembap", audio: "むしあつい", emoji: "🥵", kind: "word" },
        { jp: "寒[さむ]い", romaji: "samui", id: "dingin (udara)", audio: "さむい", emoji: "🥶", kind: "word" },
        { jp: "乾燥[かんそう]", romaji: "kansou", id: "kering (kelembapan rendah)", audio: "かんそう", emoji: "💨", kind: "word" },
        { jp: "過[す]ごしやすい", romaji: "sugoshiyasui", id: "nyaman untuk dijalani", audio: "すごしやすい", emoji: "😌", kind: "word" },
        { jp: "一日中[いちにちじゅう]", romaji: "ichinichijuu", id: "sepanjang hari", audio: "いちにちじゅう", emoji: "🕰️", kind: "word" }
      ]
    },
    {
      group: "Acara & Hal Khas Tiap Musim",
      items: [
        { jp: "お花見[はなみ]", romaji: "ohanami", id: "piknik menikmati bunga sakura", audio: "おはなみ", emoji: "🧺", kind: "word" },
        { jp: "花火大会[はなびたいかい]", romaji: "hanabi taikai", id: "festival kembang api", audio: "はなびたいかい", emoji: "🎆", kind: "word" },
        { jp: "盆踊[ぼんおど]り", romaji: "bon odori", id: "tarian Bon Odori musim panas", audio: "ぼんおどり", emoji: "🏮", kind: "word" },
        { jp: "スキー", romaji: "sukii", id: "bermain ski", audio: "すきー", emoji: "⛷️", kind: "word" },
        { jp: "鍋料理[なべりょうり]", romaji: "nabe ryouri", id: "masakan panci panas (nabe)", audio: "なべりょうり", emoji: "🍲", kind: "word" },
        { jp: "スイカ", romaji: "suika", id: "semangka", audio: "すいか", emoji: "🍉", kind: "word" },
        { jp: "エアコン", romaji: "eakon", id: "penyejuk udara / AC", audio: "えあこん", emoji: "🧊", kind: "word" }
      ]
    },
    {
      group: "Kalimat Perbandingan & Musim Favorit",
      items: [
        { jp: "冬[ふゆ]はとても寒[さむ]くなります", romaji: "fuyu wa totemo samuku narimasu", id: "musim dingin menjadi sangat dingin", audio: "ふゆはとてもさむくなります", emoji: "🧣", kind: "statement" },
        { jp: "春[はる]は桜[さくら]の花[はな]が咲[さ]きます", romaji: "haru wa sakura no hana ga sakimasu", id: "di musim semi bunga sakura bermekaran", audio: "はるはさくらのはながさきます", emoji: "🌼", kind: "statement" },
        { jp: "あなたの国[くに]にどんな季節[きせつ]がありますか", romaji: "anata no kuni ni donna kisetsu ga arimasu ka", id: "di negaramu ada musim apa saja?", audio: "あなたのくににどんなきせつがありますか", emoji: "🌏", kind: "statement" },
        { jp: "一年中[いちねんじゅう]暑[あつ]いです", romaji: "ichinenjuu atsui desu", id: "sepanjang tahun terasa panas", audio: "いちねんじゅうあついです", emoji: "🔥", kind: "statement" },
        { jp: "一番[いちばん]好[す]きな季節[きせつ]は秋[あき]です", romaji: "ichiban suki na kisetsu wa aki desu", id: "musim yang paling saya suka adalah musim gugur", audio: "いちばんすきなきせつはあきです", emoji: "❤️", kind: "statement" },
        { jp: "もみじの景色[けしき]がきれいですから", romaji: "momiji no keshiki ga kirei desu kara", id: "karena pemandangan daun momiji sangat indah", audio: "もみじのけしきがきれいですから", emoji: "📸", kind: "statement" },
        { jp: "旬[しゅん]の果物[くだもの]がおいしいです", romaji: "shun no kudamono ga oishii desu", id: "buah musiman terasa sangat lezat", audio: "しゅんのくだものがおいしいです", emoji: "🍇", kind: "statement" }
      ]
    }
  ];

  V[4] = [
    {
      group: "Kondisi Cuaca Harian",
      items: [
        { jp: "晴[は]れ", romaji: "hare", id: "cerah", audio: "はれ", emoji: "☀️", kind: "word" },
        { jp: "曇[くも]り", romaji: "kumori", id: "berawan / mendung", audio: "くもり", emoji: "☁️", kind: "word" },
        { jp: "雨[あめ]", romaji: "ame", id: "hujan", audio: "あめ", emoji: "🌧️", kind: "word" },
        { jp: "大雨[おおあめ]", romaji: "ooame", id: "hujan deras", audio: "おおあめ", emoji: "⛈️", kind: "word" },
        { jp: "台風[たいふう]", romaji: "taifuu", id: "angin topan / taifun", audio: "たいふう", emoji: "🌀", kind: "word" },
        { jp: "雷[かみなり]", romaji: "kaminari", id: "petir / guntur", audio: "かみなり", emoji: "⚡", kind: "word" },
        { jp: "強風[きょうふう]", romaji: "kyoufuu", id: "angin kencang", audio: "きょうふう", emoji: "🌬️", kind: "word" },
        { jp: "霧[きり]", romaji: "kiri", id: "kabut", audio: "きり", emoji: "🌫️", kind: "word" }
      ]
    },
    {
      group: "Istilah Prakiraan Cuaca",
      items: [
        { jp: "天気予報[てんきよほう]", romaji: "tenki yohou", id: "prakiraan cuaca", audio: "てんきよほう", emoji: "📺", kind: "word" },
        { jp: "気温[きおん]", romaji: "kion", id: "suhu udara", audio: "きおん", emoji: "🌡️", kind: "word" },
        { jp: "最高気温[さいこうきおん]", romaji: "saikou kion", id: "suhu tertinggi", audio: "さいこうきおん", emoji: "🔺", kind: "word" },
        { jp: "最低気温[さいていきおん]", romaji: "saitei kion", id: "suhu terendah", audio: "さいていきおん", emoji: "🔻", kind: "word" },
        { jp: "湿度[しつど]", romaji: "shitsudo", id: "kelembapan udara", audio: "しつど", emoji: "💧", kind: "word" },
        { jp: "降水確率[こうすいかくりつ]", romaji: "kousui kakuritsu", id: "peluang turun hujan", audio: "こうすいかくりつ", emoji: "📊", kind: "word" },
        { jp: "注意報[ちゅういほう]", romaji: "chuuihou", id: "peringatan waspada cuaca", audio: "ちゅういほう", emoji: "⚠️", kind: "word" },
        { jp: "傘[かさ]", romaji: "kasa", id: "payung", audio: "かさ", emoji: "☂️", kind: "word" }
      ]
    },
    {
      group: "Kata Kerja & Keadaan Cuaca",
      items: [
        { jp: "降[ふ]る", romaji: "furu", id: "turun (hujan / salju)", audio: "ふる", emoji: "☔", kind: "word" },
        { jp: "止[や]む", romaji: "yamu", id: "reda / berhenti (hujan)", audio: "やむ", emoji: "🌤️", kind: "word" },
        { jp: "晴[は]れる", romaji: "hareru", id: "menjadi cerah", audio: "はれる", emoji: "🌞", kind: "word" },
        { jp: "吹[ふ]く", romaji: "fuku", id: "bertiup (angin)", audio: "ふく", emoji: "💨", kind: "word" },
        { jp: "ぬれる", romaji: "nureru", id: "menjadi basah", audio: "ぬれる", emoji: "💦", kind: "word" },
        { jp: "すべる", romaji: "suberu", id: "licin / terpeleset", audio: "すべる", emoji: "🧊", kind: "word" }
      ]
    },
    {
      group: "Kosakata Media Sosial (SNS) Cuaca",
      items: [
        { jp: "SNS", romaji: "esu-enu-esu (SNS)", id: "media sosial", audio: "えすえぬえす", emoji: "📲", kind: "word" },
        { jp: "投稿[とうこう]", romaji: "toukou", id: "unggahan / postingan", audio: "とうこう", emoji: "📝", kind: "word" },
        { jp: "書[か]き込[こ]み", romaji: "kakikomi", id: "komentar / tulisan unggahan", audio: "かきこみ", emoji: "💭", kind: "word" },
        { jp: "空[そら]", romaji: "sora", id: "langit", audio: "そら", emoji: "🌌", kind: "word" },
        { jp: "虹[にじ]", romaji: "niji", id: "pelangi", audio: "にじ", emoji: "🌈", kind: "word" },
        { jp: "びしょぬれ", romaji: "bishonure", id: "basah kuyup sekali", audio: "びしょぬれ", emoji: "🫗", kind: "word" },
        { jp: "電車[でんしゃ]が遅[おく]れる", romaji: "densha ga okureru", id: "kereta mengalami keterlambatan", audio: "でんしゃがおくれる", emoji: "🚆", kind: "statement" }
      ]
    },
    {
      group: "Kalimat Basa-basi & Prediksi Cuaca",
      items: [
        { jp: "朝[あさ]から暑[あつ]いですね", romaji: "asa kara atsui desu ne", id: "dari pagi sudah panas ya", audio: "あさからあついですね", emoji: "🥵", kind: "statement" },
        { jp: "きのうはすごい雨[あめ]でしたね", romaji: "kinou wa sugoi ame deshita ne", id: "kemarin hujannya deras sekali ya", audio: "きのうはすごいあめでしたね", emoji: "🌊", kind: "statement" },
        { jp: "いい天気[てんき]ですね", romaji: "ii tenki desu ne", id: "cuacanya bagus ya", audio: "いいてんきですね", emoji: "😊", kind: "statement" },
        { jp: "急[きゅう]に寒[さむ]くなりましたね", romaji: "kyuu ni samuku narimashita ne", id: "tiba-tiba jadi dingin ya", audio: "きゅうにさむくなりましたね", emoji: "🥶", kind: "statement" },
        { jp: "明日[あした]は晴[は]れるでしょう", romaji: "ashita wa hareru deshou", id: "besok kemungkinan akan cerah", audio: "あしたははれるでしょう", emoji: "🌅", kind: "statement" },
        { jp: "午後[ごご]から雨[あめ]になりそうです", romaji: "gogo kara ame ni narisou desu", id: "mulai sore sepertinya akan hujan", audio: "ごごからあめになりそうです", emoji: "🌦️", kind: "statement" },
        { jp: "台風[たいふう]が来[き]ています", romaji: "taifuu ga kite imasu", id: "taifun sedang datang", audio: "たいふうがきています", emoji: "🚨", kind: "statement" }
      ]
    }
  ];

  V[5] = [
    {
      group: "Kata Sifat Kesan Kota",
      items: [
        { jp: "にぎやか", romaji: "nigiyaka", id: "ramai / meriah", audio: "にぎやか", emoji: "🎉", kind: "word" },
        { jp: "静[しず]か", romaji: "shizuka", id: "tenang / sepi", audio: "しずか", emoji: "🤫", kind: "word" },
        { jp: "便利[べんり]", romaji: "benri", id: "praktis / mudah aksesnya", audio: "べんり", emoji: "👍", kind: "word" },
        { jp: "不便[ふべん]", romaji: "fuben", id: "kurang praktis / repot aksesnya", audio: "ふべん", emoji: "😕", kind: "word" },
        { jp: "有名[ゆうめい]", romaji: "yuumei", id: "terkenal", audio: "ゆうめい", emoji: "⭐", kind: "word" },
        { jp: "自然[しぜん]", romaji: "shizen", id: "alam", audio: "しぜん", emoji: "🌳", kind: "word" },
        { jp: "交通[こうつう]", romaji: "koutsuu", id: "transportasi / lalu lintas", audio: "こうつう", emoji: "🚌", kind: "word" },
        { jp: "住[す]みやすい", romaji: "sumiyasui", id: "nyaman untuk ditinggali", audio: "すみやすい", emoji: "🏡", kind: "word" }
      ]
    },
    {
      group: "Tempat & Fasilitas Umum di Kota",
      items: [
        { jp: "駅[えき]", romaji: "eki", id: "stasiun", audio: "えき", emoji: "🚉", kind: "word" },
        { jp: "商店街[しょうてんがい]", romaji: "shoutengai", id: "kawasan pertokoan", audio: "しょうてんがい", emoji: "🏬", kind: "word" },
        { jp: "公園[こうえん]", romaji: "kouen", id: "taman", audio: "こうえん", emoji: "🏞️", kind: "word" },
        { jp: "図書館[としょかん]", romaji: "toshokan", id: "perpustakaan", audio: "としょかん", emoji: "📖", kind: "word" },
        { jp: "病院[びょういん]", romaji: "byouin", id: "rumah sakit", audio: "びょういん", emoji: "🏥", kind: "word" },
        { jp: "市役所[しやくしょ]", romaji: "shiyakusho", id: "balai kota", audio: "しやくしょ", emoji: "🏛️", kind: "word" },
        { jp: "スーパー", romaji: "suupaa", id: "supermarket", audio: "すーぱー", emoji: "🛒", kind: "word" },
        { jp: "コインランドリー", romaji: "koin randorii", id: "binatu koin", audio: "こいんらんどりー", emoji: "🧺", kind: "word" }
      ]
    },
    {
      group: "Wisata & Peta Kota (Town Map)",
      items: [
        { jp: "案内図[あんないず]", romaji: "annaizu", id: "peta petunjuk / denah", audio: "あんないず", emoji: "🗺️", kind: "word" },
        { jp: "名所[めいしょ]", romaji: "meisho", id: "tempat terkenal / ikon wisata", audio: "めいしょ", emoji: "📍", kind: "word" },
        { jp: "神社[じんじゃ]", romaji: "jinja", id: "kuil Shinto", audio: "じんじゃ", emoji: "⛩️", kind: "word" },
        { jp: "お寺[てら]", romaji: "otera", id: "kuil Buddha", audio: "おてら", emoji: "🛕", kind: "word" },
        { jp: "博物館[はくぶつかん]", romaji: "hakubutsukan", id: "museum", audio: "はくぶつかん", emoji: "🏺", kind: "word" },
        { jp: "お土産[みやげ]", romaji: "omiyage", id: "oleh-oleh", audio: "おみやげ", emoji: "🎁", kind: "word" },
        { jp: "営業時間[えいぎょうじかん]", romaji: "eigyou jikan", id: "jam operasional", audio: "えいぎょうじかん", emoji: "🕐", kind: "word" }
      ]
    },
    {
      group: "Informasi Tambahan & Keterangan",
      items: [
        { jp: "おすすめ", romaji: "osusume", id: "rekomendasi", audio: "おすすめ", emoji: "💡", kind: "word" },
        { jp: "定休日[ていきゅうび]", romaji: "teikyuubi", id: "hari tutup tetap", audio: "ていきゅうび", emoji: "🚫", kind: "word" },
        { jp: "入場料[にゅうじょうりょう]", romaji: "nyuujouryou", id: "biaya tiket masuk", audio: "にゅうじょうりょう", emoji: "🎫", kind: "word" },
        { jp: "無料[むりょう]", romaji: "muryou", id: "gratis", audio: "むりょう", emoji: "🆓", kind: "word" },
        { jp: "予約[よやく]", romaji: "yoyaku", id: "reservasi / pemesanan", audio: "よやく", emoji: "📝", kind: "word" },
        { jp: "行列[ぎょうれつ]", romaji: "gyouretsu", id: "antrean panjang", audio: "ぎょうれつ", emoji: "🚶‍♂️", kind: "word" }
      ]
    },
    {
      group: "Kalimat Kesan & Rekomendasi Kota",
      items: [
        { jp: "この町[まち]はどうですか", romaji: "kono machi wa dou desu ka", id: "kota ini bagaimana menurutmu?", audio: "このまちはどうですか", emoji: "🏘️", kind: "statement" },
        { jp: "とてもにぎやかで便利[べんり]です", romaji: "totemo nigiyaka de benri desu", id: "sangat ramai dan praktis", audio: "とてもにぎやかでべんりです", emoji: "🌆", kind: "statement" },
        { jp: "場所[ばしょ]は不便[ふべん]だけどきれいですよ", romaji: "basho wa fuben dakedo kirei desu yo", id: "lokasinya kurang praktis, tapi indah lho", audio: "ばしょはふべんだけどきれいですよ", emoji: "✨", kind: "statement" },
        { jp: "駅[えき]の近[ちか]くにいいカフェがあります", romaji: "eki no chikaku ni ii kafe ga arimasu", id: "di dekat stasiun ada kafe yang bagus", audio: "えきのちかくにいいかふぇがあります", emoji: "☕", kind: "statement" },
        { jp: "週末[しゅうまつ]は人[ひと]が多[おお]いです", romaji: "shuumatsu wa hito ga ooi desu", id: "saat akhir pekan orangnya ramai", audio: "しゅうまつはひとがおおいです", emoji: "👥", kind: "statement" },
        { jp: "家賃[やちん]が安[やす]くて助[たす]かります", romaji: "yachin ga yasukute tasukarimasu", id: "sewa rumahnya murah jadi sangat membantu", audio: "やちんがやすくてたすかります", emoji: "💴", kind: "statement" },
        { jp: "今度[こんど]ぜひ行[い]ってみてください", romaji: "kondo zehi itte mite kudasai", id: "lain kali silakan coba kunjungi ya", audio: "こんどぜひいってみてください", emoji: "🙌", kind: "statement" }
      ]
    }
  ];

  V[6] = [
    {
      group: "Patokan Jalan & Lalu Lintas",
      items: [
        { jp: "バス停[てい]", romaji: "basutei", id: "halte bus", audio: "ばすてい", emoji: "🚏", kind: "word" },
        { jp: "郵便局[ゆうびんきょく]", romaji: "yuubinkyoku", id: "kantor pos", audio: "ゆうびんきょく", emoji: "🏣", kind: "word" },
        { jp: "交差点[こうさてん]", romaji: "kousaten", id: "persimpangan / perempatan", audio: "こうさてん", emoji: "🔀", kind: "word" },
        { jp: "信号[しんごう]", romaji: "shingou", id: "lampu lalu lintas", audio: "しんごう", emoji: "🚦", kind: "word" },
        { jp: "横断歩道[おうだんほどう]", romaji: "oudan hodou", id: "zebra cross", audio: "おうだんほどう", emoji: "🚸", kind: "word" },
        { jp: "角[かど]", romaji: "kado", id: "sudut / belokan", audio: "かど", emoji: "📐", kind: "word" },
        { jp: "橋[はし]", romaji: "hashi", id: "jembatan", audio: "はし", emoji: "🌉", kind: "word" },
        { jp: "坂[さか]", romaji: "saka", id: "tanjakan / turunan", audio: "さか", emoji: "⛰️", kind: "word" }
      ]
    },
    {
      group: "Arah & Urutan Belokan",
      items: [
        { jp: "まっすぐ", romaji: "massugu", id: "lurus terus", audio: "まっすぐ", emoji: "⬆️", kind: "word" },
        { jp: "右[みぎ]", romaji: "migi", id: "kanan", audio: "みぎ", emoji: "➡️", kind: "word" },
        { jp: "左[ひだり]", romaji: "hidari", id: "kiri", audio: "ひだり", emoji: "⬅️", kind: "word" },
        { jp: "曲[ま]がる", romaji: "magaru", id: "berbelok", audio: "まがる", emoji: "↪️", kind: "word" },
        { jp: "渡[わた]る", romaji: "wataru", id: "menyeberang", audio: "わたる", emoji: "🚶", kind: "word" },
        { jp: "突[つ]き当[あ]たり", romaji: "tsukiatari", id: "ujung jalan / pertigaan buntu", audio: "つきあたり", emoji: "🚧", kind: "word" },
        { jp: "一[ひと]つ目[め]", romaji: "hitotsume", id: "yang pertama", audio: "ひとつめ", emoji: "1️⃣", kind: "word" },
        { jp: "二[ふた]つ目[め]", romaji: "futatsume", id: "yang kedua", audio: "ふたつめ", emoji: "2️⃣", kind: "word" }
      ]
    },
    {
      group: "Posisi & Jarak",
      items: [
        { jp: "隣[となり]", romaji: "tonari", id: "tepat di sebelah", audio: "となり", emoji: "🏘️", kind: "word" },
        { jp: "向[む]かい", romaji: "mukai", id: "di seberang / berhadapan", audio: "むかい", emoji: "↔️", kind: "word" },
        { jp: "奥[おく]", romaji: "oku", id: "bagian dalam / ujung belakang", audio: "おく", emoji: "🚪", kind: "word" },
        { jp: "手前[てまえ]", romaji: "temae", id: "sisi sebelum / lebih dekat", audio: "てまえ", emoji: "📍", kind: "word" },
        { jp: "この先[さき]", romaji: "kono saki", id: "sedikit di depan sana", audio: "このさき", emoji: "🔭", kind: "word" },
        { jp: "徒歩[とほ]", romaji: "toho", id: "berjalan kaki", audio: "とほ", emoji: "👟", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Telepon & Navigasi Mobil",
      items: [
        { jp: "目的地[もくてきち]", romaji: "mokutekichi", id: "tempat tujuan", audio: "もくてきち", emoji: "🎯", kind: "word" },
        { jp: "駐車場[ちゅうしゃじょう]", romaji: "chuushajou", id: "tempat parkir", audio: "ちゅうしゃじょう", emoji: "🅿️", kind: "word" },
        { jp: "乗[の]せてください", romaji: "nosete kudasai", id: "tolong tumpangi / antar saya", audio: "のせてください", emoji: "🚗", kind: "statement" },
        { jp: "ここで降[お]ります", romaji: "koko de orimasu", id: "saya turun di sini", audio: "ここでおります", emoji: "🛑", kind: "statement" },
        { jp: "そちらに行[い]きたいんですが…", romaji: "sochira ni ikitai n desu ga...", id: "saya ingin pergi ke tempat Anda...", audio: "そちらにいきたいんですが", emoji: "📞", kind: "statement" },
        { jp: "道[みち]に迷[まよ]いました", romaji: "michi ni mayoimashita", id: "saya tersesat", audio: "みちにまよいました", emoji: "😵", kind: "statement" },
        { jp: "もう少[すこ]し進[すす]んでください", romaji: "mou sukoshi susunde kudasai", id: "silakan maju sedikit lagi", audio: "もうすこしすすんでください", emoji: "⏩", kind: "statement" }
      ]
    },
    {
      group: "Kalimat Bertanya & Memberi Arah",
      items: [
        { jp: "すみません、バス停[てい]はどこですか", romaji: "sumimasen, basutei wa doko desu ka", id: "permisi, halte busnya di mana ya?", audio: "すみません、ばすていはどこですか", emoji: "❓", kind: "statement" },
        { jp: "郵便局[ゆうびんきょく]はどう行[い]ったらいいですか", romaji: "yuubinkyoku wa dou ittara ii desu ka", id: "ke kantor pos sebaiknya lewat mana ya?", audio: "ゆうびんきょくはどういったらいいですか", emoji: "🧭", kind: "statement" },
        { jp: "信号[しんごう]を右[みぎ]に曲[ま]がってください", romaji: "shingou o migi ni magatte kudasai", id: "silakan belok kanan di lampu lalu lintas", audio: "しんごうをみぎにまがってください", emoji: "↩️", kind: "statement" },
        { jp: "この道[みち]をまっすぐ行[い]ってください", romaji: "kono michi o massugu itte kudasai", id: "silakan lurus terus di jalan ini", audio: "このみちをまっすぐいってください", emoji: "🛣️", kind: "statement" },
        { jp: "この先[さき]に白[しろ]くて大[おお]きな家[いえ]があります", romaji: "kono saki ni shirokute ookina ie ga arimasu", id: "di depan sana ada rumah besar berwarna putih", audio: "このさきにしろくておおきないえがあります", emoji: "🏠", kind: "statement" },
        { jp: "歩[ある]いて五分[ごふん]ぐらいです", romaji: "aruite gofun gurai desu", id: "kira-kira lima menit berjalan kaki", audio: "あるいてごふんぐらいです", emoji: "⏱️", kind: "statement" },
        { jp: "分[わ]かりました、ありがとうございます", romaji: "wakarimashita, arigatou gozaimasu", id: "baik saya mengerti, terima kasih banyak", audio: "わかりました、ありがとうございます", emoji: "🙏", kind: "statement" }
      ]
    }
  ];

  V[7] = [
    {
      group: "Waktu & Tempat Janjian",
      items: [
        { jp: "待[ま]ち合[あ]わせ", romaji: "machiawase", id: "janjian bertemu / titik temu", audio: "まちあわせ", emoji: "📍", kind: "word" },
        { jp: "改札[かいさつ]", romaji: "kaisatsu", id: "gerbang tiket stasiun", audio: "かいさつ", emoji: "🎟️", kind: "word" },
        { jp: "北口[きたぐち]", romaji: "kitaguchi", id: "pintu keluar utara", audio: "きたぐち", emoji: "⬆️", kind: "word" },
        { jp: "南口[みなみぐち]", romaji: "minamiguchi", id: "pintu keluar selatan", audio: "みなみぐち", emoji: "⬇️", kind: "word" },
        { jp: "東口[ひがしぐち]", romaji: "higashiguchi", id: "pintu keluar timur", audio: "ひがしぐち", emoji: "➡️", kind: "word" },
        { jp: "西口[にしぐち]", romaji: "nishiguchi", id: "pintu keluar barat", audio: "にしぐち", emoji: "⬅️", kind: "word" },
        { jp: "駅前[えきまえ]", romaji: "ekimae", id: "depan stasiun", audio: "えきまえ", emoji: "🚉", kind: "word" }
      ]
    },
    {
      group: "Menentukan & Mengubah Jadwal",
      items: [
        { jp: "相談[そうだん]する", romaji: "soudan suru", id: "berdiskusi / berkonsultasi", audio: "そうだんする", emoji: "🗣️", kind: "word" },
        { jp: "決[き]める", romaji: "kimeru", id: "menentukan / memutuskan", audio: "きめる", emoji: "✅", kind: "word" },
        { jp: "都合[つごう]", romaji: "tsugou", id: "kecocokan waktu / kelonggaran jadwal", audio: "つごう", emoji: "📅", kind: "word" },
        { jp: "予定[よてい]", romaji: "yotei", id: "rencana / jadwal", audio: "よてい", emoji: "🗓️", kind: "word" },
        { jp: "時間[じかん]変更[へんこう]", romaji: "jikan henkou", id: "perubahan jam", audio: "じかんへんこう", emoji: "🔄", kind: "word" },
        { jp: "目印[めじるし]", romaji: "mejirushi", id: "penanda lokasi / patokan", audio: "めじるし", emoji: "🚩", kind: "word" },
        { jp: "早[はや]め", romaji: "hayame", id: "agak lebih awal", audio: "はやめ", emoji: "⏰", kind: "word" }
      ]
    },
    {
      group: "Alasan Keterlambatan & Transportasi",
      items: [
        { jp: "遅刻[ちこく]", romaji: "chikoku", id: "terlambat", audio: "ちこく", emoji: "😓", kind: "word" },
        { jp: "遅[おく]れる", romaji: "okureru", id: "datang terlambat", audio: "おくれる", emoji: "⌛", kind: "word" },
        { jp: "電車[でんしゃ]が止[と]まる", romaji: "densha ga tomaru", id: "kereta berhenti", audio: "でんしゃがとまる", emoji: "🚃", kind: "word" },
        { jp: "事故[じこ]", romaji: "jiko", id: "kecelakaan", audio: "じこ", emoji: "⚠️", kind: "word" },
        { jp: "渋滞[じゅうたい]", romaji: "juutai", id: "kemacetan lalu lintas", audio: "じゅうたい", emoji: "🚗", kind: "word" },
        { jp: "乗[の]り遅[おく]れる", romaji: "noriokureru", id: "ketinggalan kereta/bus", audio: "のりおくれる", emoji: "🏃", kind: "word" },
        { jp: "寝坊[ねぼう]する", romaji: "nebou suru", id: "kesiangan bangun", audio: "ねぼうする", emoji: "😴", kind: "word" },
        { jp: "道[みち]に迷[まよ]う", romaji: "michi ni mayou", id: "tersesat di jalan", audio: "みちにまよう", emoji: "🧭", kind: "word" }
      ]
    },
    {
      group: "Pesan Singkat & Status Kehadiran",
      items: [
        { jp: "メッセージ", romaji: "messeeji", id: "pesan singkat", audio: "めっせーじ", emoji: "💬", kind: "word" },
        { jp: "着[つ]く", romaji: "tsuku", id: "tiba / sampai", audio: "つく", emoji: "🏁", kind: "word" },
        { jp: "待[ま]つ", romaji: "matsu", id: "menunggu", audio: "まつ", emoji: "🧍", kind: "word" },
        { jp: "先[さき]に入[はい]る", romaji: "saki ni hairu", id: "masuk duluan", audio: "さきにはいる", emoji: "🚪", kind: "word" },
        { jp: "今[いま]向[む]かっています", romaji: "ima mukatte imasu", id: "sekarang saya sedang menuju ke sana", audio: "いまむかっています", emoji: "🚶", kind: "statement" },
        { jp: "連絡[れんらく]ありがとう", romaji: "renraku arigatou", id: "terima kasih sudah mengabari", audio: "れんらくありがとう", emoji: "🙏", kind: "statement" },
        { jp: "気[き]をつけて来[き]てね", romaji: "ki o tsukete kite ne", id: "hati-hati di jalan ya", audio: "きをつけてきてね", emoji: "🫶", kind: "statement" }
      ]
    },
    {
      group: "Kalimat Janjian & Kabar Terlambat",
      items: [
        { jp: "何時[なんじ]にどこですか", romaji: "nanji ni doko desu ka", id: "jam berapa dan di mana?", audio: "なんじにどこですか", emoji: "❓", kind: "statement" },
        { jp: "明日[あした]、何時[なんじ]にしますか", romaji: "ashita, nanji ni shimasu ka", id: "besok kita janjian jam berapa?", audio: "あした、なんじにしますか", emoji: "🤝", kind: "statement" },
        { jp: "改札[かいさつ]の前[まえ]はどうですか", romaji: "kaisatsu no mae wa dou desu ka", id: "bagaimana kalau di depan gerbang tiket?", audio: "かいさつのまえはどうですか", emoji: "💡", kind: "statement" },
        { jp: "ごめんなさい、ちょっと遅[おく]れます", romaji: "gomen nasai, chotto okuremasu", id: "maaf, saya akan sedikit terlambat", audio: "ごめんなさい、ちょっとおくれます", emoji: "🙇", kind: "statement" },
        { jp: "あと30分[ぷん]ぐらいで着[つ]きます", romaji: "ato sanjuppun gurai de tsukimasu", id: "sekitar 30 menit lagi saya sampai", audio: "あとさんじゅっぷんぐらいでつきます", emoji: "⏱️", kind: "statement" },
        { jp: "先[さき]に店[みせ]に入[はい]っていてください", romaji: "saki ni mise ni haitte ite kudasai", id: "silakan masuk ke tokonya duluan ya", audio: "さきにみせにはいっていてください", emoji: "☕", kind: "statement" },
        { jp: "大丈夫[だいじょうぶ]ですよ、待[ま]っています", romaji: "daijoubu desu yo, matte imasu", id: "tidak apa-apa, saya tunggu ya", audio: "だいじょうぶですよ、まっています", emoji: "😊", kind: "statement" }
      ]
    }
  ];

  V[8] = [
    {
      group: "Aktivitas & Acara Jalan Bersama",
      items: [
        { jp: "野球[やきゅう]", romaji: "yakyuu", id: "bisbol", audio: "やきゅう", emoji: "⚾", kind: "word" },
        { jp: "動物園[どうぶつえん]", romaji: "doubutsuen", id: "kebun binatang", audio: "どうぶつえん", emoji: "🐼", kind: "word" },
        { jp: "水族館[すいぞくかん]", romaji: "suizokukan", id: "akuarium wisata", audio: "すいぞくかん", emoji: "🐠", kind: "word" },
        { jp: "美術館[びじゅつかん]", romaji: "bijutsukan", id: "museum seni", audio: "びじゅつかん", emoji: "🖼️", kind: "word" },
        { jp: "遊園地[ゆうえんち]", romaji: "yuuenchi", id: "taman hiburan", audio: "ゆうえんち", emoji: "🎡", kind: "word" },
        { jp: "お祭[まつ]り", romaji: "omatsuri", id: "festival tradisional", audio: "おまつり", emoji: "🏮", kind: "word" },
        { jp: "イベント", romaji: "ibento", id: "acara / kegiatan", audio: "いべんと", emoji: "🎪", kind: "word" }
      ]
    },
    {
      group: "Pengalaman, Minat & Ajakan",
      items: [
        { jp: "経験[けいけん]", romaji: "keiken", id: "pengalaman", audio: "けいけん", emoji: "📘", kind: "word" },
        { jp: "興味[きょうみ]", romaji: "kyoumi", id: "minat / ketertarikan", audio: "きょうみ", emoji: "🔍", kind: "word" },
        { jp: "誘[さそ]う", romaji: "sasou", id: "mengajak", audio: "さそう", emoji: "🤝", kind: "word" },
        { jp: "参加[さんか]する", romaji: "sanka suru", id: "ikut serta / berpartisipasi", audio: "さんかする", emoji: "🙌", kind: "word" },
        { jp: "一回[いっかい]", romaji: "ikkai", id: "satu kali", audio: "いっかい", emoji: "1️⃣", kind: "word" },
        { jp: "まだ", romaji: "mada", id: "belum", audio: "まだ", emoji: "⏳", kind: "word" },
        { jp: "ぜひ", romaji: "zehi", id: "tentu sekali / sangat ingin", audio: "ぜひ", emoji: "🤩", kind: "word" }
      ]
    },
    {
      group: "Rencana Langkah Berikutnya",
      items: [
        { jp: "このあと", romaji: "kono ato", id: "setelah ini", audio: "このあと", emoji: "⏭️", kind: "word" },
        { jp: "外出[がいしゅつ]", romaji: "gaishutsu", id: "pergi keluar / bepergian", audio: "がいしゅつ", emoji: "🚶", kind: "word" },
        { jp: "お茶[ちゃ]をする", romaji: "ocha o suru", id: "minum teh / nongkrong di kafe", audio: "おちゃをする", emoji: "🍵", kind: "word" },
        { jp: "ごはんを食[た]べる", romaji: "gohan o taberu", id: "makan bersama", audio: "ごはんをたべる", emoji: "🍚", kind: "word" },
        { jp: "休憩[きゅうけい]する", romaji: "kyuukei suru", id: "beristirahat sejenak", audio: "きゅうけいする", emoji: "🪑", kind: "word" },
        { jp: "寄[よ]る", romaji: "yoru", id: "mampir", audio: "よる", emoji: "🛍️", kind: "word" },
        { jp: "帰[かえ]る", romaji: "kaeru", id: "pulang", audio: "かえる", emoji: "🏠", kind: "word" }
      ]
    },
    {
      group: "Kata Sifat Kesan Acara",
      items: [
        { jp: "かわいい", romaji: "kawaii", id: "lucu / menggemaskan", audio: "かわいい", emoji: "🥰", kind: "word" },
        { jp: "迫力[はくりょく]がある", romaji: "hakuryoku ga aru", id: "mengesankan / spektakuler", audio: "はくりょくがある", emoji: "🔥", kind: "word" },
        { jp: "おもしろい", romaji: "omoshiroi", id: "menarik / seru", audio: "おもしろい", emoji: "😄", kind: "word" },
        { jp: "楽[たの]しい", romaji: "tanoshii", id: "menyenangkan", audio: "たのしい", emoji: "🎉", kind: "word" },
        { jp: "疲[つか]れる", romaji: "tsukareru", id: "lelah", audio: "つかれる", emoji: "😮‍💨", kind: "word" },
        { jp: "混[こ]んでいる", romaji: "konde iru", id: "ramai / padat pengunjung", audio: "こんでいる", emoji: "👥", kind: "word" },
        { jp: "最高[さいこう]", romaji: "saikou", id: "paling keren / luar biasa", audio: "さいこう", emoji: "🏆", kind: "word" },
        { jp: "感動[かんどう]する", romaji: "kandou suru", id: "terharu / sangat kagum", audio: "かんどうする", emoji: "🥹", kind: "word" }
      ]
    },
    {
      group: "Kalimat Ajakan, Diskusi & Kesan",
      items: [
        { jp: "野球[やきゅう]、したことありますか", romaji: "yakyuu, shita koto arimasu ka", id: "apakah kamu pernah main bisbol?", audio: "やきゅう、したことありますか", emoji: "❓", kind: "statement" },
        { jp: "もう行[い]きましたか", romaji: "mou ikimashita ka", id: "apakah kamu sudah pergi ke sana?", audio: "もういきましたか", emoji: "🗺️", kind: "statement" },
        { jp: "今度[こんど]いっしょに行[い]きませんか", romaji: "kondo issho ni ikimasen ka", id: "lain kali mau pergi bersama tidak?", audio: "こんどいっしょにいきませんか", emoji: "💌", kind: "statement" },
        { jp: "このあと、どうしますか", romaji: "kono ato, dou shimasu ka", id: "setelah ini mau melakukan apa?", audio: "このあと、どうしますか", emoji: "🤔", kind: "statement" },
        { jp: "カフェで少[すこ]し休[やす]みましょうか", romaji: "kafe de sukoshi yasumimashou ka", id: "mau istirahat sebentar di kafe?", audio: "かふぇですこしやすみましょうか", emoji: "☕", kind: "statement" },
        { jp: "パンダがかわいかったです", romaji: "panda ga kawaikatta desu", id: "pandanya lucu sekali", audio: "ぱんだがかわいかったです", emoji: "😍", kind: "statement" },
        { jp: "今日[きょう]はすごく楽[たの]しかったです", romaji: "kyou wa sugoku tanoshikatta desu", id: "hari ini benar-benar menyenangkan", audio: "きょうはすごくたのしかったです", emoji: "🌟", kind: "statement" }
      ]
    }
  ];

  V[9] = [
    {
      group: "Keterampilan & Materi Bahasa Jepang",
      items: [
        { jp: "会話[かいわ]", romaji: "kaiwa", id: "percakapan", audio: "かいわ", emoji: "💬", kind: "word" },
        { jp: "発音[はつおん]", romaji: "hatsuon", id: "pelafalan / pengucapan", audio: "はつおん", emoji: "🗣️", kind: "word" },
        { jp: "文法[ぶんぽう]", romaji: "bunpou", id: "tata bahasa", audio: "ぶんぽう", emoji: "📐", kind: "word" },
        { jp: "漢字[かんじ]", romaji: "kanji", id: "huruf kanji", audio: "かんじ", emoji: "✍️", kind: "word" },
        { jp: "敬語[けいご]", romaji: "keigo", id: "bahasa sopan / hormat", audio: "けいご", emoji: "🙇", kind: "word" },
        { jp: "読[よ]み方[かた]", romaji: "yomikata", id: "cara membaca", audio: "よみかた", emoji: "📖", kind: "word" },
        { jp: "意味[いみ]", romaji: "imi", id: "arti / makna", audio: "いみ", emoji: "💡", kind: "word" }
      ]
    },
    {
      group: "Kelebihan, Kesulitan & Pengalaman",
      items: [
        { jp: "得意[とくい]", romaji: "tokui", id: "mahir / pandai", audio: "とくい", emoji: "💪", kind: "word" },
        { jp: "苦手[にがて]", romaji: "nigate", id: "kurang mahir / lemah", audio: "にがて", emoji: "😅", kind: "word" },
        { jp: "難[むずか]しい", romaji: "muzukashii", id: "sulit", audio: "むずかしい", emoji: "🧩", kind: "word" },
        { jp: "簡単[かんたん]", romaji: "kantan", id: "mudah / sederhana", audio: "かんたん", emoji: "👌", kind: "word" },
        { jp: "覚[おぼ]える", romaji: "oboeru", id: "menghafal / mengingat", audio: "おぼえる", emoji: "🧠", kind: "word" },
        { jp: "忘[わす]れる", romaji: "wasureru", id: "lupa", audio: "わすれる", emoji: "😶", kind: "word" },
        { jp: "学習[がくしゅう]", romaji: "gakushuu", id: "pembelajaran", audio: "がくしゅう", emoji: "🎓", kind: "word" }
      ]
    },
    {
      group: "Bantuan & Pengecekan Bahasa",
      items: [
        { jp: "教[おし]える", romaji: "oshieru", id: "mengajari / memberi tahu", audio: "おしえる", emoji: "👩‍🏫", kind: "word" },
        { jp: "手伝[てつだ]う", romaji: "tetsudau", id: "membantu", audio: "てつだう", emoji: "🤝", kind: "word" },
        { jp: "チェックする", romaji: "chekku suru", id: "memeriksa / mengoreksi", audio: "ちぇっくする", emoji: "✔️", kind: "word" },
        { jp: "直[なお]す", romaji: "naosu", id: "memperbaiki", audio: "なおす", emoji: "✏️", kind: "word" },
        { jp: "質問[しつもん]", romaji: "shitsumon", id: "pertanyaan", audio: "しつもん", emoji: "❓", kind: "word" },
        { jp: "困[こま]る", romaji: "komaru", id: "kesulitan / bingung", audio: "こまる", emoji: "😟", kind: "word" },
        { jp: "助[たす]かる", romaji: "tasukaru", id: "sangat terbantu", audio: "たすかる", emoji: "🙌", kind: "word" }
      ]
    },
    {
      group: "Alat, Aplikasi & Forum Belajar",
      items: [
        { jp: "アプリ", romaji: "apuri", id: "aplikasi", audio: "あぷり", emoji: "📱", kind: "word" },
        { jp: "辞書[じしょ]", romaji: "jisho", id: "kamus", audio: "じしょ", emoji: "📕", kind: "word" },
        { jp: "字幕[じまく]", romaji: "jimaku", id: "takarir / subtitle", audio: "じまく", emoji: "📺", kind: "word" },
        { jp: "掲示板[けいじばん]", romaji: "keijiban", id: "forum / papan pengumuman", audio: "けいじばん", emoji: "📋", kind: "word" },
        { jp: "練習[れんしゅう]", romaji: "renshuu", id: "latihan", audio: "れんしゅう", emoji: "🔁", kind: "word" },
        { jp: "方法[ほうほう]", romaji: "houhou", id: "cara / metode", audio: "ほうほう", emoji: "🗺️", kind: "word" },
        { jp: "毎日[まいにち]続[つづ]ける", romaji: "mainichi tsuzukeru", id: "melanjutkan setiap hari", audio: "まいにちつづける", emoji: "🔥", kind: "statement" },
        { jp: "音読[おんどく]する", romaji: "ondoku suru", id: "membaca nyaring", audio: "おんどくする", emoji: "🔊", kind: "word" }
      ]
    },
    {
      group: "Kalimat Diskusi Belajar & Minta Bantu",
      items: [
        { jp: "どこで日本語[にほんご]を勉強[べんきょう]しましたか", romaji: "doko de nihongo o benkyou shimashita ka", id: "di mana kamu belajar bahasa Jepang?", audio: "どこでにほんごをべんきょうしましたか", emoji: "🏫", kind: "statement" },
        { jp: "会話[かいわ]は得意[とくい]ですが漢字[かんじ]が苦手[にがて]です", romaji: "kaiwa wa tokui desu ga kanji ga nigate desu", id: "percakapan mahir, tetapi kanji kurang mahir", audio: "かいわはとくいですがかんじがにがてです", emoji: "📊", kind: "statement" },
        { jp: "この読[よ]み方[かた]を教[おし]えてもらえませんか", romaji: "kono yomikata o oshiete moraemasen ka", id: "bolehkah tolong beri tahu cara membaca ini?", audio: "このよみかたをおしえてもらえませんか", emoji: "🙏", kind: "statement" },
        { jp: "この日本語[にほんご]をチェックしてもらえませんか", romaji: "kono nihongo o chekku shite moraemasen ka", id: "bolehkah tolong periksa bahasa Jepang ini?", audio: "このにほんごをちぇっくしてもらえませんか", emoji: "📝", kind: "statement" },
        { jp: "いい練習[れんしゅう]のし方[かた]がありますか", romaji: "ii renshuu no shikata ga arimasu ka", id: "apakah ada cara latihan yang bagus?", audio: "いいれんしゅうのしかたがありますか", emoji: "🤔", kind: "statement" },
        { jp: "アニメを字幕[じまく]付[つ]きで見[み]るといいですよ", romaji: "anime o jimakutsuki de miru to ii desu yo", id: "bagus lho menonton anime pakai subtitle", audio: "あにめをじまくつきでみるといいですよ", emoji: "🎬", kind: "statement" },
        { jp: "おかげでよく分[わ]かりました", romaji: "okage de yoku wakarimashita", id: "berkat bantuanmu jadi sangat paham", audio: "おかげでよくわかりました", emoji: "😊", kind: "statement" }
      ]
    }
  ];

  V[10] = [
    {
      group: "Kursus, Kelas & Kegiatan Komunitas",
      items: [
        { jp: "日本語[にほんご]教室[きょうしつ]", romaji: "nihongo kyoushitsu", id: "kelas bahasa Jepang", audio: "にほんごきょうしつ", emoji: "🏫", kind: "word" },
        { jp: "公民館[こうみんかん]", romaji: "kouminkan", id: "balai warga", audio: "こうみんかん", emoji: "🏛️", kind: "word" },
        { jp: "講座[こうざ]", romaji: "kouza", id: "kursus / kelas pelatihan", audio: "こうざ", emoji: "📚", kind: "word" },
        { jp: "合気道[あいきどう]", romaji: "aikidou", id: "aikido (bela diri Jepang)", audio: "あいきどう", emoji: "🥋", kind: "word" },
        { jp: "書道[しょどう]", romaji: "shodou", id: "kaligrafi Jepang", audio: "しょどう", emoji: "🖌️", kind: "word" },
        { jp: "茶道[さどう]", romaji: "sadou", id: "upacara minum teh", audio: "さどう", emoji: "🍵", kind: "word" },
        { jp: "ボランティア", romaji: "borantia", id: "relawan / pengajar sukarela", audio: "ぼらんてぃあ", emoji: "🤝", kind: "word" }
      ]
    },
    {
      group: "Info Brosur & Pendaftaran",
      items: [
        { jp: "案内[あんない]", romaji: "annai", id: "informasi / panduan", audio: "あんない", emoji: "📄", kind: "word" },
        { jp: "日時[にちじ]", romaji: "nichiji", id: "hari, tanggal, dan jam", audio: "にちじ", emoji: "🗓️", kind: "word" },
        { jp: "会場[かいじょう]", romaji: "kaijou", id: "lokasi acara / tempat kelas", audio: "かいじょう", emoji: "📍", kind: "word" },
        { jp: "定員[ていいん]", romaji: "teiin", id: "kuota peserta", audio: "ていいん", emoji: "👥", kind: "word" },
        { jp: "参加費[さんかひ]", romaji: "sankahi", id: "biaya keikutsertaan", audio: "さんかひ", emoji: "💴", kind: "word" },
        { jp: "持[も]ち物[もの]", romaji: "mochimono", id: "barang bawaan wajib", audio: "もちもの", emoji: "🎒", kind: "word" },
        { jp: "締[し]め切[き]り", romaji: "shimekiri", id: "batas akhir pendaftaran", audio: "しめきり", emoji: "⏰", kind: "word" },
        { jp: "申[もう]し込[こ]み", romaji: "moushikomi", id: "pendaftaran", audio: "もうしこみ", emoji: "📝", kind: "word" }
      ]
    },
    {
      group: "Loket Kantor & Tanya Info",
      items: [
        { jp: "窓口[まどぐち]", romaji: "madoguchi", id: "loket pelayanan", audio: "まどぐち", emoji: "🪟", kind: "word" },
        { jp: "役所[やくしょ]", romaji: "yakusho", id: "kantor pemerintah kota/distrik", audio: "やくしょ", emoji: "🏢", kind: "word" },
        { jp: "地域[ちいき]", romaji: "chiiki", id: "wilayah / lingkungan sekitar", audio: "ちいき", emoji: "🏘️", kind: "word" },
        { jp: "対象[たいしょう]", romaji: "taishou", id: "sasaran peserta", audio: "たいしょう", emoji: "🎯", kind: "word" },
        { jp: "初心者[しょしんしゃ]", romaji: "shoshinsha", id: "pemula", audio: "しょしんしゃ", emoji: "🌱", kind: "word" },
        { jp: "見学[けんがく]", romaji: "kengaku", id: "kunjungan / coba lihat dulu", audio: "けんがく", emoji: "👀", kind: "word" },
        { jp: "受付[うけつけ]", romaji: "uketsuke", id: "meja resepsionis / penerimaan", audio: "うけつけ", emoji: "🛎️", kind: "word" }
      ]
    },
    {
      group: "Wawancara, Riwayat & Target Belajar",
      items: [
        { jp: "インタビュー", romaji: "intabyuu", id: "wawancara", audio: "いんたびゅー", emoji: "🎤", kind: "word" },
        { jp: "学習歴[がくしゅうれき]", romaji: "gakushuureki", id: "riwayat belajar", audio: "がくしゅうれき", emoji: "📜", kind: "word" },
        { jp: "希望[きぼう]", romaji: "kibou", id: "harapan / keinginan", audio: "きぼう", emoji: "🌟", kind: "word" },
        { jp: "目標[もくひょう]", romaji: "mokuhyou", id: "target / tujuan", audio: "もくひょう", emoji: "🏁", kind: "word" },
        { jp: "レベル", romaji: "reberu", id: "tingkat / level", audio: "れべる", emoji: "📶", kind: "word" },
        { jp: "高校[こうこう]", romaji: "koukou", id: "SMA / sekolah menengah atas", audio: "こうこう", emoji: "🎓", kind: "word" },
        { jp: "独学[どくがく]", romaji: "dokugaku", id: "belajar otodidak", audio: "どくがく", emoji: "📖", kind: "word" }
      ]
    },
    {
      group: "Kalimat Pendaftaran & Wawancara Kelas",
      items: [
        { jp: "日本語[にほんご]教室[きょうしつ]に参加[さんか]したいんですが…", romaji: "nihongo kyoushitsu ni sanka shitai n desu ga...", id: "saya ingin ikut kelas bahasa Jepang...", audio: "にほんごきょうしつにさんかしたいんですが", emoji: "🙋", kind: "statement" },
        { jp: "合気道[あいきどう]をやってみたいんですが…", romaji: "aikidou o yatte mitai n desu ga...", id: "saya ingin mencoba kelas aikido...", audio: "あいきどうをやってみたいんですが", emoji: "💬", kind: "statement" },
        { jp: "初心者[しょしんしゃ]でも大丈夫[だいじょうぶ]ですか", romaji: "shoshinsha demo daijoubu desu ka", id: "apakah pemula juga boleh ikut?", audio: "しょしんしゃでもだいじょうぶですか", emoji: "❓", kind: "statement" },
        { jp: "毎週[まいしゅう]土曜日[どようび]の午前中[ごぜんちゅう]です", romaji: "maishuu doyoubi no gozenchuu desu", id: "setiap hari Sabtu pagi", audio: "まいしゅうどようびのごぜんちゅうです", emoji: "📅", kind: "statement" },
        { jp: "地域[ちいき]の日本語[にほんご]クラスはどうですか", romaji: "chiiki no nihongo kurasu wa dou desu ka", id: "bagaimana kelas bahasa Jepang di daerah sini?", audio: "ちいきのにほんごくらすはどうですか", emoji: "🗣️", kind: "statement" },
        { jp: "高校[こうこう]のとき、少[すこ]し勉強[べんきょう]しました", romaji: "koukou no toki, sukoshi benkyou shimashita", id: "waktu SMA, saya pernah belajar sedikit", audio: "こうこうのとき、すこしべんきょうしました", emoji: "✨", kind: "statement" },
        { jp: "もっと話[はな]せるようになりたいです", romaji: "motto hanaseru you ni naritai desu", id: "saya ingin bisa berbicara lebih lancar", audio: "もっとはなせるようになりたいです", emoji: "🚀", kind: "statement" }
      ]
    }
  ];

  V[11] = [
    {
      group: "Acara Kumpul & Pembagian Belanja",
      items: [
        { jp: "バーベキュー", romaji: "baabekyuu", id: "barbeku / BBQ", audio: "ばーべきゅー", emoji: "🍖", kind: "word" },
        { jp: "ホームパーティー", romaji: "hoomupaatii", id: "pesta makan di rumah", audio: "ほーむぱーてぃー", emoji: "🥳", kind: "word" },
        { jp: "準備[じゅんび]", romaji: "junbi", id: "persiapan", audio: "じゅんび", emoji: "📋", kind: "word" },
        { jp: "買[か]って行[い]く", romaji: "katte iku", id: "membeli lalu membawa", audio: "かっていく", emoji: "🛍️", kind: "word" },
        { jp: "持[も]って行[い]く", romaji: "motte iku", id: "membawa pergi", audio: "もっていく", emoji: "🧺", kind: "word" },
        { jp: "紙皿[かみざら]", romaji: "kamizara", id: "piring kertas", audio: "かみざら", emoji: "🍽️", kind: "word" },
        { jp: "割[わ]り箸[ばし]", romaji: "waribashi", id: "sumpit sekali pakai", audio: "わりばし", emoji: "🥢", kind: "word" }
      ]
    },
    {
      group: "Bahan Makanan Umum",
      items: [
        { jp: "肉[にく]", romaji: "niku", id: "daging", audio: "にく", emoji: "🥩", kind: "word" },
        { jp: "野菜[やさい]", romaji: "yasai", id: "sayuran", audio: "やさい", emoji: "🥦", kind: "word" },
        { jp: "卵[たまご]", romaji: "tamago", id: "telur", audio: "たまご", emoji: "🥚", kind: "word" },
        { jp: "豚肉[ぶたにく]", romaji: "butaniku", id: "daging babi", audio: "ぶたにく", emoji: "🐖", kind: "word" },
        { jp: "牛肉[ぎゅうにく]", romaji: "gyuuniku", id: "daging sapi", audio: "ぎゅうにく", emoji: "🐄", kind: "word" },
        { jp: "鶏肉[とりにく]", romaji: "toriniku", id: "daging ayam", audio: "とりにく", emoji: "🐔", kind: "word" },
        { jp: "牛乳[ぎゅうにゅう]", romaji: "gyuunyuu", id: "susu sapi", audio: "ぎゅうにゅう", emoji: "🥛", kind: "word" },
        { jp: "小麦[こむぎ]", romaji: "komugi", id: "gandum / terigu", audio: "こむぎ", emoji: "🌾", kind: "word" }
      ]
    },
    {
      group: "Label Pangan & Alergen",
      items: [
        { jp: "食品[しょくひん]表示[ひょうじ]", romaji: "shokuhin hyouji", id: "label informasi pangan", audio: "しょくひんひょうじ", emoji: "🏷️", kind: "word" },
        { jp: "原材料[げんざいりょう]", romaji: "genzairyou", id: "bahan baku penyusun", audio: "げんざいりょう", emoji: "🧾", kind: "word" },
        { jp: "消費[しょうひ]期限[きげん]", romaji: "shouhi kigen", id: "batas aman konsumsi", audio: "しょうひきげん", emoji: "⚠️", kind: "word" },
        { jp: "賞味[しょうみ]期限[きげん]", romaji: "shoumi kigen", id: "batas rasa terbaik", audio: "しょうみきげん", emoji: "📅", kind: "word" },
        { jp: "アレルギー", romaji: "arerugii", id: "alergi", audio: "あれるぎー", emoji: "🚫", kind: "word" },
        { jp: "お酒[さけ]", romaji: "osake", id: "alkohol / minuman keras", audio: "おさけ", emoji: "🍶", kind: "word" },
        { jp: "えび", romaji: "ebi", id: "udang", audio: "えび", emoji: "🦐", kind: "word" }
      ]
    },
    {
      group: "Kondisi, Penyimpanan & Pilihan Beli",
      items: [
        { jp: "保存[ほぞん]方法[ほうほう]", romaji: "hozon houhou", id: "cara penyimpanan", audio: "ほぞんほうほう", emoji: "❄️", kind: "word" },
        { jp: "要冷蔵[ようれいぞう]", romaji: "you reizou", id: "wajib simpan di kulkas", audio: "ようれいぞう", emoji: "🧊", kind: "word" },
        { jp: "確認[かくにん]する", romaji: "kakunin suru", id: "memastikan / memeriksa", audio: "かくにんする", emoji: "🔍", kind: "word" },
        { jp: "入[はい]っている", romaji: "haitte iru", id: "mengandung / ada di dalam", audio: "はいっている", emoji: "📦", kind: "word" },
        { jp: "使[つか]う", romaji: "tsukau", id: "menggunakan", audio: "つかう", emoji: "🍳", kind: "word" },
        { jp: "飲[の]み物[もの]", romaji: "nomimono", id: "minuman", audio: "のみもの", emoji: "🥤", kind: "word" },
        { jp: "お菓子[かし]", romaji: "okashi", id: "camilan / kue", audio: "おかし", emoji: "🍪", kind: "word" }
      ]
    },
    {
      group: "Kalimat Patungan & Cek Bahan",
      items: [
        { jp: "だれが何[なに]を持[も]って行[い]きますか", romaji: "dare ga nani o motte ikimasu ka", id: "siapa yang membawa apa?", audio: "だれがなにをもっていきますか", emoji: "❓", kind: "statement" },
        { jp: "肉[にく]と野菜[やさい]は私[わたし]が買[か]って行[い]きます", romaji: "niku to yasai wa watashi ga katte ikimasu", id: "daging dan sayur biar saya yang beli lalu bawa", audio: "にくとやさいはわたしがかっていきます", emoji: "🙋", kind: "statement" },
        { jp: "どっちがいいですか", romaji: "docchi ga ii desu ka", id: "lebih baik yang mana?", audio: "どっちがいいですか", emoji: "⚖️", kind: "statement" },
        { jp: "この料理[りょうり]、卵[たまご]を使[つか]ってますか", romaji: "kono ryouri, tamago o tsukatte masu ka", id: "masakan ini pakai telur tidak?", audio: "このりょうり、たまごをつかってますか", emoji: "💬", kind: "statement" },
        { jp: "豚肉[ぶたにく]は入[はい]っていませんか", romaji: "butaniku wa haitte imasen ka", id: "apakah tidak mengandung daging babi?", audio: "ぶたにくははいっていませんか", emoji: "🛑", kind: "statement" },
        { jp: "いつまで食[た]べられますか", romaji: "itsu made taberaremasu ka", id: "sampai kapan ini bisa dimakan?", audio: "いつまでたべられますか", emoji: "⏳", kind: "statement" },
        { jp: "食[た]べられないものはありませんか", romaji: "taberarenai mono wa arimasen ka", id: "apakah ada bahan yang tidak bisa dimakan?", audio: "たべられないものはありませんか", emoji: "💚", kind: "statement" }
      ]
    }
  ];

  V[12] = [
    {
      group: "Rasa & Tekstur Makanan",
      items: [
        { jp: "甘[あま]い", romaji: "amai", id: "manis", audio: "あまい", emoji: "🍯", kind: "word" },
        { jp: "辛[から]い", romaji: "karai", id: "pedas", audio: "からい", emoji: "🌶️", kind: "word" },
        { jp: "しょっぱい", romaji: "shoppai", id: "asin", audio: "しょっぱい", emoji: "🧂", kind: "word" },
        { jp: "酸[す]っぱい", romaji: "suppai", id: "asam", audio: "すっぱい", emoji: "🍋", kind: "word" },
        { jp: "苦[にが]い", romaji: "nigai", id: "pahit", audio: "にがい", emoji: "☕", kind: "word" },
        { jp: "薄[うす]い", romaji: "usui", id: "hambar / rasanya ringan", audio: "うすい", emoji: "💧", kind: "word" },
        { jp: "濃[こ]い", romaji: "koi", id: "pekat / kuat rasanya", audio: "こい", emoji: "🫙", kind: "word" },
        { jp: "やわらかい", romaji: "yawarakai", id: "lembut / empuk", audio: "やわらかい", emoji: "🍞", kind: "word" }
      ]
    },
    {
      group: "Kesan Tampilan & Penyajian",
      items: [
        { jp: "お弁当[べんとう]", romaji: "obentou", id: "bekal makan (bento)", audio: "おべんとう", emoji: "🍱", kind: "word" },
        { jp: "見[み]た目[め]", romaji: "mitame", id: "tampilan luar", audio: "みため", emoji: "👀", kind: "word" },
        { jp: "味[あじ]", romaji: "aji", id: "rasa", audio: "あじ", emoji: "👅", kind: "word" },
        { jp: "香[かお]り", romaji: "kaori", id: "aroma / wangi", audio: "かおり", emoji: "🌬️", kind: "word" },
        { jp: "おいしそう", romaji: "oishisou", id: "kelihatannya enak", audio: "おいしそう", emoji: "🤤", kind: "word" },
        { jp: "辛[から]そう", romaji: "karasou", id: "kelihatannya pedas", audio: "からそう", emoji: "🥵", kind: "word" },
        { jp: "いい色[いろ]", romaji: "ii iro", id: "warnanya bagus / menggoda", audio: "いいいろ", emoji: "🎨", kind: "word" }
      ]
    },
    {
      group: "Makanan Instan & Peralatan",
      items: [
        { jp: "カップ焼[や]きそば", romaji: "kappu yakisoba", id: "mi goreng instan cup", audio: "かっぷやきそば", emoji: "🍜", kind: "word" },
        { jp: "インスタント食品[しょくひん]", romaji: "insutanto shokuhin", id: "makanan instan", audio: "いんすたんとしょくひん", emoji: "🥫", kind: "word" },
        { jp: "お湯[ゆ]", romaji: "oyu", id: "air panas", audio: "おゆ", emoji: "♨️", kind: "word" },
        { jp: "ふた", romaji: "futa", id: "tutup wadah", audio: "ふた", emoji: "🥘", kind: "word" },
        { jp: "かやく", romaji: "kayaku", id: "bumbu sayur/topping kering", audio: "かやく", emoji: "🥬", kind: "word" },
        { jp: "ソース", romaji: "soosu", id: "saus", audio: "そーす", emoji: "🧴", kind: "word" },
        { jp: "湯切[ゆぎ]り口[ぐち]", romaji: "yugiriguchi", id: "lubang tiris air panas", audio: "ゆぎりぐち", emoji: "🚰", kind: "word" }
      ]
    },
    {
      group: "Langkah & Kata Kerja Memasak",
      items: [
        { jp: "手順[てじゅん]", romaji: "tejun", id: "urutan langkah", audio: "てじゅん", emoji: "📋", kind: "word" },
        { jp: "作[つく]り方[かた]", romaji: "tsukurikata", id: "cara membuat", audio: "つくりかた", emoji: "👨‍🍳", kind: "word" },
        { jp: "開[あ]ける", romaji: "akeru", id: "membuka", audio: "あける", emoji: "📂", kind: "word" },
        { jp: "注[そそ]ぐ", romaji: "sosogu", id: "menuangkan (air)", audio: "そそぐ", emoji: "🫖", kind: "word" },
        { jp: "捨[す]てる", romaji: "suteru", id: "membuang (air tirisan)", audio: "すてる", emoji: "🗑️", kind: "word" },
        { jp: "入[い]れる", romaji: "ireru", id: "memasukkan", audio: "いれる", emoji: "➕", kind: "word" },
        { jp: "まぜる", romaji: "mazeru", id: "mengaduk rata", audio: "まぜる", emoji: "🥄", kind: "word" }
      ]
    },
    {
      group: "Kalimat Komentar Rasa & Cara Masak",
      items: [
        { jp: "お弁当[べんとう]、おいしそうですね", romaji: "obentou, oishisou desu ne", id: "bekalnya kelihatan enak ya", audio: "おべんとう、おいしそうですね", emoji: "😊", kind: "statement" },
        { jp: "甘[あま]くておいしいですね", romaji: "amakute oishii desu ne", id: "manis dan enak ya", audio: "あまくておいしいですね", emoji: "😋", kind: "statement" },
        { jp: "ちょっと辛[から]いですが好[す]きです", romaji: "chotto karai desu ga suki desu", id: "agak pedas, tapi saya suka", audio: "ちょっとからいですがすきです", emoji: "👍", kind: "statement" },
        { jp: "卵[たまご]の料理[りょうり]です", romaji: "tamago no ryouri desu", id: "ini masakan berbahan telur", audio: "たまごのりょうりです", emoji: "🍳", kind: "statement" },
        { jp: "どのぐらい待[ま]ちますか", romaji: "donogurai machimasu ka", id: "menunggu kira-kira berapa lama?", audio: "どのぐらいまちますか", emoji: "⏱️", kind: "statement" },
        { jp: "お湯[ゆ]を線[せん]まで注[そそ]ぎます", romaji: "oyu o sen made sosogimasu", id: "tuang air panas sampai garis batas", audio: "おゆをせんまでそそぎます", emoji: "📏", kind: "statement" },
        { jp: "よくまぜてできあがりです", romaji: "yoku mazete dekiagari desu", id: "aduk rata dan selesai siap disajikan", audio: "よくまぜてできあがりです", emoji: "✨", kind: "statement" }
      ]
    }
  ];

  V[13] = [
    {
      group: "Masalah Kerja & Kondisi Alat",
      items: [
        { jp: "パソコン", romaji: "pasokon", id: "komputer / laptop", audio: "ぱそこん", emoji: "💻", kind: "word" },
        { jp: "コピー機[き]", romaji: "kopiiki", id: "mesin fotokopi", audio: "こぴーき", emoji: "🖨️", kind: "word" },
        { jp: "紙[かみ]詰[づ]まり", romaji: "kamizumari", id: "kertas macet", audio: "かみづまり", emoji: "📄", kind: "word" },
        { jp: "故障[こしょう]", romaji: "koshou", id: "kerusakan / tidak berfungsi", audio: "こしょう", emoji: "🔧", kind: "word" },
        { jp: "トラブル", romaji: "toraburu", id: "masalah / kendala", audio: "とらぶる", emoji: "⚠️", kind: "word" },
        { jp: "電源[でんげん]", romaji: "dengen", id: "daya / tombol power", audio: "でんげん", emoji: "🔌", kind: "word" },
        { jp: "調子[ちょうし]", romaji: "choushi", id: "kondisi (mesin / alat)", audio: "ちょうし", emoji: "📉", kind: "word" },
        { jp: "動[うご]く", romaji: "ugoku", id: "berjalan / menyala berfungsi", audio: "うごく", emoji: "⚙️", kind: "word" }
      ]
    },
    {
      group: "Progres & Persiapan Tugas",
      items: [
        { jp: "作業[さぎょう]", romaji: "sagyou", id: "pengerjaan tugas", audio: "さぎょう", emoji: "🛠️", kind: "word" },
        { jp: "状況[じょうきょう]", romaji: "joukyou", id: "situasi / kondisi terkini", audio: "じょうきょう", emoji: "📊", kind: "word" },
        { jp: "会議[かいぎ]", romaji: "kaigi", id: "rapat", audio: "かいぎ", emoji: "👥", kind: "word" },
        { jp: "準備[じゅんび]", romaji: "junbi", id: "persiapan", audio: "じゅんび", emoji: "📋", kind: "word" },
        { jp: "資料[しりょう]", romaji: "shiryou", id: "dokumen / materi", audio: "しりょう", emoji: "📑", kind: "word" },
        { jp: "指示[しじ]", romaji: "shiji", id: "instruksi / arahan", audio: "しじ", emoji: "🧭", kind: "word" },
        { jp: "終[お]わる", romaji: "owaru", id: "selesai", audio: "おわる", emoji: "✅", kind: "word" }
      ]
    },
    {
      group: "Operasi Mesin & Kata Kerja",
      items: [
        { jp: "押[お]す", romaji: "osu", id: "menekan (tombol)", audio: "おす", emoji: "👆", kind: "word" },
        { jp: "電源[でんげん]を入[い]れる", romaji: "dengen o ireru", id: "menyalakan daya", audio: "でんげんをいれる", emoji: "🟢", kind: "word" },
        { jp: "電源[でんげん]を切[き]る", romaji: "dengen o kiru", id: "mematikan daya", audio: "でんげんをきる", emoji: "🔴", kind: "word" },
        { jp: "開[ひら]く", romaji: "hiraku", id: "membuka (file / penutup mesin)", audio: "ひらく", emoji: "📂", kind: "word" },
        { jp: "並[なら]べる", romaji: "naraberu", id: "menyusun / menata", audio: "ならべる", emoji: "🗂️", kind: "word" },
        { jp: "確認[かくにん]する", romaji: "kakunin suru", id: "memeriksa / memastikan", audio: "かくにんする", emoji: "🔍", kind: "word" },
        { jp: "直[なお]す", romaji: "naosu", id: "memperbaiki", audio: "なおす", emoji: "🧰", kind: "word" }
      ]
    },
    {
      group: "Email & Komunikasi Kerja",
      items: [
        { jp: "上司[じょうし]", romaji: "joushi", id: "atasan", audio: "じょうし", emoji: "🧑‍💼", kind: "word" },
        { jp: "連絡[れんらく]", romaji: "renraku", id: "kontak / pemberitahuan", audio: "れんらく", emoji: "📞", kind: "word" },
        { jp: "メール", romaji: "meeru", id: "email", audio: "めーる", emoji: "📧", kind: "word" },
        { jp: "お知[し]らせ", romaji: "oshirase", id: "pengumuman / pemberitahuan", audio: "おしらせ", emoji: "📢", kind: "word" },
        { jp: "添付[てんぷ]ファイル", romaji: "tenpu fairu", id: "lampiran file", audio: "てんぷふぁいる", emoji: "📎", kind: "word" },
        { jp: "返信[へんしん]", romaji: "henshin", id: "balasan pesan", audio: "へんしん", emoji: "↩️", kind: "word" },
        { jp: "締[し]め切[き]り", romaji: "shimekiri", id: "tenggat waktu (deadline)", audio: "しめきり", emoji: "⏰", kind: "word" }
      ]
    },
    {
      group: "Kalimat Lapor & Tanya Cara Pakai",
      items: [
        { jp: "パソコンが動[うご]かないんですが…", romaji: "pasokon ga ugokanai n desu ga...", id: "maaf, komputernya tidak mau menyala...", audio: "ぱそこんがうごかないんですが", emoji: "🆘", kind: "statement" },
        { jp: "どのぐらいかかりそうですか", romaji: "donogurai kakarisou desu ka", id: "kira-kira butuh berapa lama lagi?", audio: "どのぐらいかかりそうですか", emoji: "⏱️", kind: "statement" },
        { jp: "あと10分[ぷん]ぐらいで終[お]わりそうです", romaji: "ato juppun gurai de owarisou desu", id: "kira-kira selesai dalam 10 menit lagi", audio: "あとじゅっぷんぐらいでおわりそうです", emoji: "⌛", kind: "statement" },
        { jp: "コピー機[き]の使[つか]い方[かた]を教[おし]えてもらえませんか", romaji: "kopiiki no tsukaikata o oshiete moraemasen ka", id: "bisakah ajari saya cara pakai mesin fotokopi?", audio: "こぴーきのつかいかたをおしえてもらえませんか", emoji: "🙋", kind: "statement" },
        { jp: "会議[かいぎ]の準備[じゅんび]は、どうしますか", romaji: "kaigi no junbi wa, dou shimasu ka", id: "bagaimana persiapan rapatnya?", audio: "かいぎのじゅんびは、どうしますか", emoji: "💬", kind: "statement" },
        { jp: "まず資料[しりょう]をコピーしてください", romaji: "mazu shiryou o kopii shite kudasai", id: "tolong fotokopi materinya terlebih dahulu", audio: "まずしりょうをこぴーしてください", emoji: "1️⃣", kind: "statement" },
        { jp: "メールを確認[かくにん]いたしました", romaji: "meeru o kakunin itashimashita", id: "saya sudah memeriksa emailnya", audio: "めーるをかくにんいたしました", emoji: "📩", kind: "statement" }
      ]
    }
  ];

  V[14] = [
    {
      group: "Keterlambatan & Ketidakhadiran",
      items: [
        { jp: "遅刻[ちこく]", romaji: "chikoku", id: "terlambat hadir", audio: "ちこく", emoji: "⏰", kind: "word" },
        { jp: "欠勤[けっきん]", romaji: "kekkin", id: "tidak masuk kerja / absen", audio: "けっきん", emoji: "🚫", kind: "word" },
        { jp: "早退[そうたい]", romaji: "soutai", id: "pulang lebih awal", audio: "そうたい", emoji: "🏃", kind: "word" },
        { jp: "体調[たいちょう]不良[ふりょう]", romaji: "taichou furyou", id: "kondisi badan kurang fit", audio: "たいちょうふりょう", emoji: "🤒", kind: "word" },
        { jp: "渋滞[じゅうたい]", romaji: "juutai", id: "kemacetan lalu lintas", audio: "じゅうたい", emoji: "🚗", kind: "word" },
        { jp: "電車[でんしゃ]の遅[おく]れ", romaji: "densha no okure", id: "keterlambatan kereta", audio: "でんしゃのおくれ", emoji: "🚃", kind: "word" },
        { jp: "急[きゅう]な用事[ようじ]", romaji: "kyuu na youji", id: "urusan mendadak", audio: "きゅうなようじ", emoji: "⚡", kind: "word" },
        { jp: "理由[りゆう]", romaji: "riyuu", id: "alasan", audio: "りゆう", emoji: "💡", kind: "word" }
      ]
    },
    {
      group: "Jenis Cuti & Jadwal Kerja",
      items: [
        { jp: "休暇[きゅうか]", romaji: "kyuuka", id: "cuti / masa libur kerja", audio: "きゅうか", emoji: "🏖️", kind: "word" },
        { jp: "有給[ゆうきゅう]休暇[きゅうか]", romaji: "yuukyuu kyuuka", id: "cuti berbayar", audio: "ゆうきゅうきゅうか", emoji: "🗓️", kind: "word" },
        { jp: "休[やす]み", romaji: "yasumi", id: "libur / istirahat", audio: "やすみ", emoji: "😴", kind: "word" },
        { jp: "午前[ごぜん]", romaji: "gozen", id: "pagi / sebelum siang", audio: "ごぜん", emoji: "🌅", kind: "word" },
        { jp: "午後[ごご]", romaji: "gogo", id: "siang sampai sore", audio: "ごご", emoji: "🌇", kind: "word" },
        { jp: "シフト", romaji: "shifuto", id: "jadwal giliran kerja (shift)", audio: "しふと", emoji: "🔄", kind: "word" },
        { jp: "持[も]ち場[ば]", romaji: "mochiba", id: "posisi / area tugas", audio: "もちば", emoji: "📍", kind: "word" }
      ]
    },
    {
      group: "Izin & Dokumen Pengajuan",
      items: [
        { jp: "許可[きょか]", romaji: "kyoka", id: "izin / persetujuan", audio: "きょか", emoji: "👍", kind: "word" },
        { jp: "休暇届[きゅうかとどけ]", romaji: "kyuuka todoke", id: "formulir pengajuan cuti", audio: "きゅうかとどけ", emoji: "📝", kind: "word" },
        { jp: "書類[しょるい]", romaji: "shorui", id: "dokumen / berkas", audio: "しょるい", emoji: "📄", kind: "word" },
        { jp: "記入[きにゅう]", romaji: "kinyuu", id: "pengisian formulir", audio: "きにゅう", emoji: "✍️", kind: "word" },
        { jp: "提出[ていしゅつ]", romaji: "teishutsu", id: "penyerahan berkas", audio: "ていしゅつ", emoji: "📤", kind: "word" },
        { jp: "印鑑[いんかん]", romaji: "inkan", id: "stempel nama", audio: "いんかん", emoji: "🔴", kind: "word" },
        { jp: "サイン", romaji: "sain", id: "tanda tangan", audio: "さいん", emoji: "🖊️", kind: "word" }
      ]
    },
    {
      group: "Kata Kerja & Istilah Formulir",
      items: [
        { jp: "休[やす]みを取[と]る", romaji: "yasumi o toru", id: "mengambil cuti / libur", audio: "やすみをとる", emoji: "📅", kind: "word" },
        { jp: "離[はな]れる", romaji: "hanareru", id: "meninggalkan (posisi kerja)", audio: "はなれる", emoji: "🚶", kind: "word" },
        { jp: "戻[もど]る", romaji: "modoru", id: "kembali", audio: "もどる", emoji: "↩️", kind: "word" },
        { jp: "事前[じぜん]に", romaji: "jizen ni", id: "sebelumnya / lebih awal", audio: "じぜんに", emoji: "⏳", kind: "word" },
        { jp: "代[か]わりに", romaji: "kawari ni", id: "sebagai pengganti", audio: "かわりに", emoji: "🔁", kind: "word" },
        { jp: "日付[ひづけ]", romaji: "hizuke", id: "tanggal", audio: "ひづけ", emoji: "📆", kind: "word" },
        { jp: "氏名[しめい]", romaji: "shimei", id: "nama lengkap", audio: "しめい", emoji: "🪪", kind: "word" }
      ]
    },
    {
      group: "Kalimat Telepon, Izin & Isi Formulir",
      items: [
        { jp: "少[すこ]し遅[おそ]くなります", romaji: "sukoshi osoku narimasu", id: "saya akan sedikit terlambat", audio: "すこしおそくなります", emoji: "📞", kind: "statement" },
        { jp: "申[もう]し訳[わけ]ございません", romaji: "moushiwake gozaimasen", id: "mohon maaf sebesar-besarnya", audio: "もうしわけございません", emoji: "🙇", kind: "statement" },
        { jp: "トイレに行[い]って来[き]てもいいですか", romaji: "toire ni itte kite mo ii desu ka", id: "bolehkah saya izin ke toilet sebentar?", audio: "といれにいってきてもいいですか", emoji: "🚻", kind: "statement" },
        { jp: "明日[あした]の午後[ごご]、早退[そうたい]してもいいでしょうか", romaji: "ashita no gogo, soutai shite mo ii deshou ka", id: "bolehkah besok siang saya pulang cepat?", audio: "あしたのごご、そうたいしてもいいでしょうか", emoji: "🙏", kind: "statement" },
        { jp: "休[やす]みを取[と]ってもいいでしょうか", romaji: "yasumi o totte mo ii deshou ka", id: "bolehkah saya mengambil cuti?", audio: "やすみをとってもいいでしょうか", emoji: "💬", kind: "statement" },
        { jp: "休暇届[きゅうかとどけ]を出[だ]してください", romaji: "kyuuka todoke o dashite kudasai", id: "tolong serahkan formulir cuti Anda", audio: "きゅうかとどけをだしてください", emoji: "📋", kind: "statement" },
        { jp: "ここには何[なに]を書[か]けばいいですか", romaji: "koko ni wa nani o kakeba ii desu ka", id: "di bagian ini sebaiknya ditulis apa?", audio: "ここにはなにをかけばいいですか", emoji: "❓", kind: "statement" }
      ]
    }
  ];

  V[15] = [
    {
      group: "Gejala & Keluhan Sakit",
      items: [
        { jp: "熱[ねつ]", romaji: "netsu", id: "demam", audio: "ねつ", emoji: "🌡️", kind: "word" },
        { jp: "せき", romaji: "seki", id: "batuk", audio: "せき", emoji: "😮‍💨", kind: "word" },
        { jp: "のどが痛[いた]い", romaji: "nodo ga itai", id: "tenggorokan sakit", audio: "のどがいたい", emoji: "🧣", kind: "word" },
        { jp: "頭痛[ずつう]", romaji: "zutsuu", id: "sakit kepala", audio: "ずつう", emoji: "🤕", kind: "word" },
        { jp: "腹痛[ふくつう]", romaji: "fukutsuu", id: "sakit perut", audio: "ふくつう", emoji: "🤢", kind: "word" },
        { jp: "鼻水[はなみず]", romaji: "hanamizu", id: "pilek / hidung meler", audio: "はなみず", emoji: "🤧", kind: "word" },
        { jp: "めまい", romaji: "memai", id: "pusing berputar", audio: "めまい", emoji: "😵‍💫", kind: "word" },
        { jp: "症状[しょうじょう]", romaji: "shoujou", id: "gejala penyakit", audio: "しょうじょう", emoji: "🩺", kind: "word" }
      ]
    },
    {
      group: "Klinik, Resepsionis & MyNa",
      items: [
        { jp: "病院[びょういん]", romaji: "byouin", id: "rumah sakit / klinik", audio: "びょういん", emoji: "🏥", kind: "word" },
        { jp: "受付[うけつけ]", romaji: "uketsuke", id: "meja resepsionis", audio: "うけつけ", emoji: "🛎️", kind: "word" },
        { jp: "マイナ保険[ほけん]証[しょう]", romaji: "maina hokenshou", id: "kartu asuransi kesehatan MyNumber (MyNa)", audio: "まいなほけんしょう", emoji: "💳", kind: "word" },
        { jp: "問診票[もんしんひょう]", romaji: "monshinhyou", id: "formulir kuesioner medis", audio: "もんしんひょう", emoji: "📋", kind: "word" },
        { jp: "医者[いしゃ]", romaji: "isha", id: "dokter", audio: "いしゃ", emoji: "👨‍⚕️", kind: "word" },
        { jp: "インフルエンザ", romaji: "infuruenza", id: "influenza / flu berat", audio: "いんふるえんざ", emoji: "🦠", kind: "word" },
        { jp: "アレルギー", romaji: "arerugii", id: "alergi", audio: "あれるぎー", emoji: "⚠️", kind: "word" }
      ]
    },
    {
      group: "Apotek, Jenis & Dosis Obat",
      items: [
        { jp: "薬局[やっきょく]", romaji: "yakkyoku", id: "apotek", audio: "やっきょく", emoji: "🏪", kind: "word" },
        { jp: "処方箋[しょほうせん]", romaji: "shohousen", id: "resep dokter", audio: "しょほうせん", emoji: "🧾", kind: "word" },
        { jp: "飲[の]み薬[ぐすり]", romaji: "nomigusuri", id: "obat minum", audio: "のみぐすり", emoji: "💊", kind: "word" },
        { jp: "粉薬[こなぐすり]", romaji: "konagusuri", id: "obat puyer / bubuk", audio: "こなぐすり", emoji: "🧂", kind: "word" },
        { jp: "用法[ようほう]", romaji: "youhou", id: "aturan cara pakai obat", audio: "ようほう", emoji: "📖", kind: "word" },
        { jp: "用量[ようりょう]", romaji: "youryou", id: "dosis / takaran obat", audio: "ようりょう", emoji: "📏", kind: "word" },
        { jp: "注意点[ちゅういてん]", romaji: "chuuiten", id: "hal yang perlu diperhatikan", audio: "ちゅういてん", emoji: "🔍", kind: "word" }
      ]
    },
    {
      group: "Waktu Minum Obat & Arahan",
      items: [
        { jp: "食前[しょくぜん]", romaji: "shokuzen", id: "sebelum makan", audio: "しょくぜん", emoji: "🍽️", kind: "word" },
        { jp: "食後[しょくご]", romaji: "shokugo", id: "setelah makan", audio: "しょくご", emoji: "🍚", kind: "word" },
        { jp: "寝[ね]る前[まえ]", romaji: "neru mae", id: "sebelum tidur", audio: "ねるまえ", emoji: "🌙", kind: "word" },
        { jp: "1日[にち]3回[かい]", romaji: "ichinichi sankai", id: "3 kali sehari", audio: "いちにちさんかい", emoji: "3️⃣", kind: "word" },
        { jp: "1回[かい]2錠[じょう]", romaji: "ikkai nijou", id: "2 tablet sekali minum", audio: "いっかいにじょう", emoji: "2️⃣", kind: "word" },
        { jp: "熱[ねつ]を下[さ]げる", romaji: "netsu o sageru", id: "menurunkan demam", audio: "ねつをさげる", emoji: "❄️", kind: "word" },
        { jp: "運転[うんてん]する", romaji: "unten suru", id: "mengemudi", audio: "うんてんする", emoji: "🚗", kind: "word" }
      ]
    },
    {
      group: "Kalimat Konsultasi & Aturan Obat",
      items: [
        { jp: "今日[きょう]はどうしましたか", romaji: "kyou wa dou shimashita ka", id: "hari ini ada keluhan apa?", audio: "きょうはどうしましたか", emoji: "💬", kind: "statement" },
        { jp: "熱[ねつ]があってのどが痛[いた]いんです", romaji: "netsu ga atte nodo ga itai n desu", id: "saya demam dan tenggorokan sakit", audio: "ねつがあってのどがいたいんです", emoji: "🤒", kind: "statement" },
        { jp: "マイナ保険[ほけん]証[しょう]を持[も]って来[き]ました", romaji: "maina hokenshou o motte kimashita", id: "saya membawa kartu asuransi MyNa", audio: "まいなほけんしょうをもってきました", emoji: "🪪", kind: "statement" },
        { jp: "いつからですか", romaji: "itsu kara desu ka", id: "mulai sejak kapan?", audio: "いつからですか", emoji: "⏳", kind: "statement" },
        { jp: "問診票[もんしんひょう]に記入[きにゅう]してください", romaji: "monshinhyou ni kinyuu shite kudasai", id: "silakan isi formulir kuesioner medisnya", audio: "もんしんひょうにきにゅうしてください", emoji: "✍️", kind: "statement" },
        { jp: "飲[の]んだあと眠[ねむ]くなります", romaji: "nonda ato nemuku narimasu", id: "setelah minum obat ini akan mengantuk", audio: "のんだあとねむくなります", emoji: "😴", kind: "statement" },
        { jp: "お大事[だいじ]になさってください", romaji: "odaiji ni nasatte kudasai", id: "semoga lekas sembuh", audio: "おだいじになさってください", emoji: "🙏", kind: "statement" }
      ]
    }
  ];

  V[16] = [
    {
      group: "Kebiasaan Hidup Sehat",
      items: [
        { jp: "健康[けんこう]", romaji: "kenkou", id: "kesehatan", audio: "けんこう", emoji: "💚", kind: "word" },
        { jp: "運動[うんどう]", romaji: "undou", id: "olahraga", audio: "うんどう", emoji: "🏃", kind: "word" },
        { jp: "睡眠[すいみん]", romaji: "suimin", id: "tidur / istirahat", audio: "すいみん", emoji: "😴", kind: "word" },
        { jp: "食事[しょくじ]", romaji: "shokuji", id: "pola makan", audio: "しょくじ", emoji: "🥗", kind: "word" },
        { jp: "ストレッチ", romaji: "sutorecchi", id: "peregangan badan", audio: "すとれっち", emoji: "🧘", kind: "word" },
        { jp: "ストレス", romaji: "sutoresu", id: "stres", audio: "すとれす", emoji: "🤯", kind: "word" },
        { jp: "毎日[まいにち]", romaji: "mainichi", id: "setiap hari", audio: "まいにち", emoji: "📅", kind: "word" },
        { jp: "気[き]をつける", romaji: "ki o tsukeru", id: "berhati-hati / menjaga", audio: "きをつける", emoji: "👀", kind: "word" }
      ]
    },
    {
      group: "Saran & Perawatan Saat Kurang Fit",
      items: [
        { jp: "具合[ぐあい]", romaji: "guai", id: "kondisi badan", audio: "ぐあい", emoji: "🤒", kind: "word" },
        { jp: "対処法[たいしょほう]", romaji: "taishohou", id: "cara penanganan", audio: "たいしょほう", emoji: "🩹", kind: "word" },
        { jp: "水分[すいぶん]補給[ほきゅう]", romaji: "suibun hokyuu", id: "asupan cairan tubuh", audio: "すいぶんほきゅう", emoji: "💧", kind: "word" },
        { jp: "栄養[えいよう]", romaji: "eiyou", id: "gizi / nutrisi", audio: "えいよう", emoji: "🍎", kind: "word" },
        { jp: "ゆっくり休[やす]む", romaji: "yukkuri yasumu", id: "beristirahat dengan tenang", audio: "ゆっくりやすむ", emoji: "🛌", kind: "word" },
        { jp: "温[あたた]かい", romaji: "atatakai", id: "hangat", audio: "あたたかい", emoji: "☕", kind: "word" },
        { jp: "無理[むり]をしない", romaji: "muri o shinai", id: "tidak memaksakan diri", audio: "むりをしない", emoji: "🛑", kind: "word" }
      ]
    },
    {
      group: "Penyakit Musiman & Berita Wabah",
      items: [
        { jp: "流行[りゅうこう]", romaji: "ryuukou", id: "tren / sedang mewabah", audio: "りゅうこう", emoji: "📈", kind: "word" },
        { jp: "食中毒[しょくちゅうどく]", romaji: "shokuchuudoku", id: "keracunan makanan", audio: "しょくちゅうどく", emoji: "🦠", kind: "word" },
        { jp: "熱中症[ねっちゅうしょう]", romaji: "necchuushou", id: "sengatan panas (heatstroke)", audio: "ねっちゅうしょう", emoji: "🥵", kind: "word" },
        { jp: "花粉症[かふんしょう]", romaji: "kafunshou", id: "alergi serbuk sari", audio: "かふんしょう", emoji: "🌸", kind: "word" },
        { jp: "病名[びょうめい]", romaji: "byoumei", id: "nama penyakit", audio: "びょうめい", emoji: "🏷️", kind: "word" },
        { jp: "下痢[げり]", romaji: "geri", id: "diare", audio: "げり", emoji: "🚽", kind: "word" },
        { jp: "吐[は]き気[け]", romaji: "hakike", id: "rasa mual", audio: "はきけ", emoji: "🤢", kind: "word" }
      ]
    },
    {
      group: "Pencegahan & Poster Kesehatan",
      items: [
        { jp: "予防[よぼう]", romaji: "yobou", id: "pencegahan", audio: "よぼう", emoji: "🛡️", kind: "word" },
        { jp: "手洗[てあら]い", romaji: "tearai", id: "cuci tangan", audio: "てあらい", emoji: "🧼", kind: "word" },
        { jp: "うがい", romaji: "ugai", id: "berkumur membersihkan tenggorokan", audio: "うがい", emoji: "🚰", kind: "word" },
        { jp: "マスク", romaji: "masuku", id: "masker", audio: "ますく", emoji: "😷", kind: "word" },
        { jp: "換気[かんき]", romaji: "kanki", id: "ventilasi udara", audio: "かんき", emoji: "🪟", kind: "word" },
        { jp: "消毒[しょうどく]", romaji: "shoudoku", id: "disinfeksi / sanitasi", audio: "しょうどく", emoji: "🧴", kind: "word" },
        { jp: "ポスター", romaji: "posutaa", id: "poster", audio: "ぽすたー", emoji: "📌", kind: "word" }
      ]
    },
    {
      group: "Kalimat Saran & Kebiasaan Sehat",
      items: [
        { jp: "具合[ぐあい]が悪[わる]そうですね", romaji: "guai ga warusou desu ne", id: "Anda terlihat kurang enak badan ya", audio: "ぐあいがわるそうですね", emoji: "😟", kind: "statement" },
        { jp: "早[はや]めに帰[かえ]って休[やす]んだほうがいいですよ", romaji: "hayame ni kaette yasunda hou ga ii desu yo", id: "sebaiknya pulang lebih cepat dan istirahat", audio: "はやめにかえってやすんだほうがいいですよ", emoji: "🏠", kind: "statement" },
        { jp: "夜[よる]は早[はや]く寝[ね]るようにしています", romaji: "yoru wa hayaku neru you ni shite imasu", id: "malam hari saya berusaha tidur lebih awal", audio: "よるははやくねるようにしています", emoji: "🌙", kind: "statement" },
        { jp: "食[た]べすぎないようにしています", romaji: "tabesuginai you ni shite imasu", id: "saya berusaha tidak makan berlebihan", audio: "たべすぎないようにしています", emoji: "⚖️", kind: "statement" },
        { jp: "毎日[まいにち]30分[ぷん]歩[ある]くようにしています", romaji: "mainichi sanjuppun aruku you ni shite imasu", id: "saya berusaha berjalan kaki 30 menit setiap hari", audio: "まいにちさんじゅっぷんあるくようにしています", emoji: "🚶", kind: "statement" },
        { jp: "食中毒[しょくちゅうどく]が増[ふ]えています", romaji: "shokuchuudoku ga fuete imasu", id: "kasus keracunan makanan sedang meningkat", audio: "しょくちゅうどくがふえています", emoji: "⚠️", kind: "statement" },
        { jp: "外[そと]から帰[かえ]ったら手洗[てあら]いをしましょう", romaji: "soto kara kaettara tearai o shimashou", id: "setelah pulang dari luar mari cuci tangan", audio: "そとからかえったらてあらいをしましょう", emoji: "✨", kind: "statement" }
      ]
    }
  ];

  V[17] = [
    {
      group: "Bertamu & Etika Rumah",
      items: [
        { jp: "訪問[ほうもん]", romaji: "houmon", id: "kunjungan / bertamu", audio: "ほうもん", emoji: "🚪", kind: "word" },
        { jp: "招待[しょうたい]", romaji: "shoutai", id: "undangan", audio: "しょうたい", emoji: "💌", kind: "word" },
        { jp: "玄関[げんかん]", romaji: "genkan", id: "pintu masuk / area lepas sepatu", audio: "げんかん", emoji: "👟", kind: "word" },
        { jp: "スリッパ", romaji: "surippa", id: "sandal dalam rumah", audio: "すりっぱ", emoji: "🥿", kind: "word" },
        { jp: "リビング", romaji: "ribingu", id: "ruang tamu / keluarga", audio: "りびんぐ", emoji: "🛋️", kind: "word" },
        { jp: "お茶[ちゃ]", romaji: "ocha", id: "teh", audio: "おちゃ", emoji: "🍵", kind: "word" },
        { jp: "案内[あんない]する", romaji: "annai suru", id: "memandu / mempersilakan masuk", audio: "あんないする", emoji: "🧭", kind: "word" },
        { jp: "帰[かえ]る", romaji: "kaeru", id: "pulang", audio: "かえる", emoji: "🚶", kind: "word" }
      ]
    },
    {
      group: "Oleh-oleh & Penjelasannya",
      items: [
        { jp: "お土産[みやげ]", romaji: "omiyage", id: "oleh-oleh", audio: "おみやげ", emoji: "🛍️", kind: "word" },
        { jp: "名物[めいぶつ]", romaji: "meibutsu", id: "produk / makanan khas daerah", audio: "めいぶつ", emoji: "🍡", kind: "word" },
        { jp: "お菓子[かし]", romaji: "okashi", id: "camilan / kue", audio: "おかし", emoji: "🍪", kind: "word" },
        { jp: "地元[じもと]", romaji: "jimoto", id: "daerah asal / lokal", audio: "じもと", emoji: "🏘️", kind: "word" },
        { jp: "有名[ゆうめい]", romaji: "yuumei", id: "terkenal", audio: "ゆうめい", emoji: "⭐", kind: "word" },
        { jp: "人気[にんき]", romaji: "ninki", id: "populer / digemari", audio: "にんき", emoji: "🔥", kind: "word" },
        { jp: "渡[わた]す", romaji: "watasu", id: "menyerahkan", audio: "わたす", emoji: "🤲", kind: "word" }
      ]
    },
    {
      group: "Barang Kesayangan & Asalnya",
      items: [
        { jp: "お守[まも]り", romaji: "omamori", id: "jimat keberuntungan / keselamatan", audio: "おまもり", emoji: "🧧", kind: "word" },
        { jp: "持[も]ち物[もの]", romaji: "mochimono", id: "barang bawaan / milik pribadi", audio: "もちもの", emoji: "🎒", kind: "word" },
        { jp: "アクセサリー", romaji: "akusesarii", id: "aksesori", audio: "あくせさりー", emoji: "💍", kind: "word" },
        { jp: "キーホルダー", romaji: "kiihorudaa", id: "gantungan kunci", audio: "きーほるだー", emoji: "🔑", kind: "word" },
        { jp: "家族[かぞく]", romaji: "kazoku", id: "keluarga", audio: "かぞく", emoji: "👨‍👩‍👧", kind: "word" },
        { jp: "友達[ともだち]", romaji: "tomodachi", id: "teman", audio: "ともだち", emoji: "🧑‍🤝‍🧑", kind: "word" },
        { jp: "もらう", romaji: "morau", id: "menerima (dari orang lain)", audio: "もらう", emoji: "🎁", kind: "word" }
      ]
    },
    {
      group: "Ucapan & Email Terima Kasih",
      items: [
        { jp: "お礼[れい]", romaji: "orei", id: "rasa terima kasih / balasan budi", audio: "おれい", emoji: "🙏", kind: "word" },
        { jp: "楽[たの]しい時間[じかん]", romaji: "tanoshii jikan", id: "waktu yang menyenangkan", audio: "たのしいじかん", emoji: "😊", kind: "word" },
        { jp: "ごちそう", romaji: "gochisou", id: "jamuan makan istimewa", audio: "ごちそう", emoji: "🍱", kind: "word" },
        { jp: "お世話[せわ]", romaji: "osewa", id: "bantuan / perhatian yang diterima", audio: "おせわ", emoji: "💛", kind: "word" },
        { jp: "料理[りょうり]", romaji: "ryouri", id: "masakan", audio: "りょうり", emoji: "🍳", kind: "word" },
        { jp: "素敵[すてき]", romaji: "suteki", id: "bagus / indah / menawan", audio: "すてき", emoji: "✨", kind: "word" },
        { jp: "招待[しょうたい]メール", romaji: "shoutai meeru", id: "email undangan", audio: "しょうたいめーる", emoji: "📧", kind: "word" }
      ]
    },
    {
      group: "Kalimat Bertamu, Oleh-oleh & Terima Kasih",
      items: [
        { jp: "ごめんください", romaji: "gomen kudasai", id: "permisi (salam bertamu di pintu)", audio: "ごめんください", emoji: "🔔", kind: "statement" },
        { jp: "おじゃまします", romaji: "ojama shimasu", id: "permisi mengganggu (saat masuk rumah)", audio: "おじゃまします", emoji: "🙇", kind: "statement" },
        { jp: "これ、お土産[みやげ]です", romaji: "kore, omiyage desu", id: "ini, oleh-oleh untuk Anda", audio: "これ、おみやげです", emoji: "🎀", kind: "statement" },
        { jp: "国[くに]の有名[ゆうめい]なお菓子[かし]です", romaji: "kuni no yuumei na okashi desu", id: "ini kue terkenal dari negara saya", audio: "くにのゆうめいなおかしです", emoji: "🍰", kind: "statement" },
        { jp: "兄[あに]がくれたお守[まも]りです", romaji: "ani ga kureta omamori desu", id: "ini jimat yang diberikan kakak laki-laki saya", audio: "あにがくれたおまもりです", emoji: "💬", kind: "statement" },
        { jp: "誕生日[たんじょうび]に、友達[ともだち]にもらったんです", romaji: "tanjoubi ni, tomodachi ni moratta n desu", id: "saya menerimanya dari teman saat ulang tahun", audio: "たんじょうびに、ともだちにもらったんです", emoji: "🎂", kind: "statement" },
        { jp: "きのうはありがとうございました", romaji: "kinou wa arigatou gozaimashita", id: "terima kasih banyak untuk kemarin", audio: "きのうはありがとうございました", emoji: "📩", kind: "statement" }
      ]
    }
  ];

  V[18] = [
    {
      group: "Perayaan & Ucapan Selamat",
      items: [
        { jp: "お祝[いわ]い", romaji: "oiwai", id: "perayaan / ucapan selamat", audio: "おいわい", emoji: "🎉", kind: "word" },
        { jp: "誕生日[たんじょうび]", romaji: "tanjoubi", id: "ulang tahun", audio: "たんじょうび", emoji: "🎂", kind: "word" },
        { jp: "結婚[けっこん]", romaji: "kekkon", id: "pernikahan", audio: "けっこん", emoji: "💒", kind: "word" },
        { jp: "出産[しゅっさん]", romaji: "shussan", id: "kelahiran bayi", audio: "しゅっさん", emoji: "👶", kind: "word" },
        { jp: "卒業[そつぎょう]", romaji: "sotsugyou", id: "kelulusan", audio: "そつぎょう", emoji: "🎓", kind: "word" },
        { jp: "合格[ごうかく]", romaji: "goukaku", id: "lulus ujian", audio: "ごうかく", emoji: "🏆", kind: "word" },
        { jp: "昇進[しょうしん]", romaji: "shoushin", id: "kenaikan jabatan", audio: "しょうしん", emoji: "📈", kind: "word" },
        { jp: "乾杯[かんぱい]", romaji: "kanpai", id: "bersulang", audio: "かんぱい", emoji: "🥂", kind: "word" }
      ]
    },
    {
      group: "Acara Perpisahan & Kenang-kenangan",
      items: [
        { jp: "送別会[そうべつかい]", romaji: "soubetsukai", id: "pesta perpisahan", audio: "そうべつかい", emoji: "👋", kind: "word" },
        { jp: "色紙[しきし]", romaji: "shikishi", id: "papan karton ucapan bersama", audio: "しきし", emoji: "🖼️", kind: "word" },
        { jp: "メッセージカード", romaji: "messeeji kaado", id: "kartu ucapan", audio: "めっせーじかーど", emoji: "💌", kind: "word" },
        { jp: "花束[はなたば]", romaji: "hanataba", id: "buket bunga", audio: "はなたば", emoji: "💐", kind: "word" },
        { jp: "記念[きねん]写真[しゃしん]", romaji: "kinen shashin", id: "foto kenang-kenangan", audio: "きねんしゃしん", emoji: "📸", kind: "word" },
        { jp: "応援[おうえん]", romaji: "ouen", id: "dukungan / semangat", audio: "おうえん", emoji: "📣", kind: "word" },
        { jp: "寂[さび]しい", romaji: "sabishii", id: "merasa sedih karena berpisah", audio: "さびしい", emoji: "😢", kind: "word" }
      ]
    },
    {
      group: "Pilihan Hadiah & E-Gift",
      items: [
        { jp: "贈[おく]り物[もの]", romaji: "okurimono", id: "hadiah / bingkisan", audio: "おくりもの", emoji: "🎁", kind: "word" },
        { jp: "プレゼント", romaji: "purezento", id: "kado", audio: "ぷれぜんと", emoji: "🎀", kind: "word" },
        { jp: "デジタルギフトカード", romaji: "dejitaru gifuto kaado", id: "kartu hadiah digital (e-gift)", audio: "でじたるぎふとかーど", emoji: "📲", kind: "word" },
        { jp: "eギフト", romaji: "iigifuto", id: "e-gift / hadiah elektronik", audio: "いーぎふと", emoji: "💳", kind: "word" },
        { jp: "商品券[しょうひんけん]", romaji: "shouhinken", id: "kupon / voucher belanja", audio: "しょうひんけん", emoji: "🎫", kind: "word" },
        { jp: "マグカップ", romaji: "magukappu", id: "cangkir mug", audio: "まぐかっぷ", emoji: "☕", kind: "word" },
        { jp: "タオル", romaji: "taoru", id: "handuk", audio: "たおる", emoji: "🧺", kind: "word" }
      ]
    },
    {
      group: "Memilih, Memberi & Menerima Kado",
      items: [
        { jp: "選[えら]ぶ", romaji: "erabu", id: "memilih", audio: "えらぶ", emoji: "🛍️", kind: "word" },
        { jp: "予算[よさん]", romaji: "yosan", id: "anggaran / bujet", audio: "よさん", emoji: "💰", kind: "word" },
        { jp: "あげる", romaji: "ageru", id: "memberi", audio: "あげる", emoji: "🤲", kind: "word" },
        { jp: "喜[よろこ]ぶ", romaji: "yorokobu", id: "merasa senang / gembira", audio: "よろこぶ", emoji: "😄", kind: "word" },
        { jp: "大切[たいせつ]にする", romaji: "taisetsu ni suru", id: "menjaga dengan baik / menghargai", audio: "たいせつにする", emoji: "💎", kind: "word" },
        { jp: "投稿[とうこう]", romaji: "toukou", id: "unggahan media sosial", audio: "とうこう", emoji: "📱", kind: "word" },
        { jp: "コメント", romaji: "komento", id: "komentar", audio: "こめんと", emoji: "💭", kind: "word" }
      ]
    },
    {
      group: "Kalimat Selamat, Kado & Perpisahan",
      items: [
        { jp: "おめでとうございます", romaji: "omedetou gozaimasu", id: "selamat ya!", audio: "おめでとうございます", emoji: "🥳", kind: "statement" },
        { jp: "何[なに]かプレゼントをあげませんか", romaji: "nani ka purezento o agemasen ka", id: "bagaimana kalau kita memberi hadiah?", audio: "なにかぷれぜんとをあげませんか", emoji: "💡", kind: "statement" },
        { jp: "デジタルギフトカードにしましょう", romaji: "dejitaru gifuto kaado ni shimashou", id: "mari kita pilih kartu hadiah digital saja", audio: "でじたるぎふとかーどにしましょう", emoji: "✅", kind: "statement" },
        { jp: "送別会[そうべつかい]をしませんか", romaji: "soubetsukai o shimasen ka", id: "bagaimana kalau kita adakan pesta perpisahan?", audio: "そうべつかいをしませんか", emoji: "🗓️", kind: "statement" },
        { jp: "いろいろお世話[せわ]になりました", romaji: "iroiro osewa ni narimashita", id: "terima kasih atas segala bantuannya selama ini", audio: "いろいろおせわになりました", emoji: "🙇", kind: "statement" },
        { jp: "大切[たいせつ]にします", romaji: "taisetsu ni shimasu", id: "akan saya jaga baik-baik", audio: "たいせつにします", emoji: "❤️", kind: "statement" },
        { jp: "お元気[げんき]で頑張[がんば]ってください", romaji: "ogenki de ganbatte kudasai", id: "tetap sehat dan semangat selalu ya!", audio: "おげんきでがんばってください", emoji: "✨", kind: "statement" }
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
