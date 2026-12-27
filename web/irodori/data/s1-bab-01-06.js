/* Irodori A2 Shokyuu 1 (初級 1) — Wave 1: Bab 1–6 (Can-do 01–19)
 * Konten orisinal berbahasa Indonesia dengan konteks Jepang modern 2025–2026.
 * Aturan ketat: 0 bare kanji (semua Kanji memakai 漢字[かな]), audio 100% Kana murni.
 */
(function (root) {
  "use strict";
  const L = ((root.MNN_IRODORI_A2_LESSONS = root.MNN_IRODORI_A2_LESSONS || { s1: {}, s2: {} }).s1 = root.MNN_IRODORI_A2_LESSONS.s1 || {});

  /* =========================================================================
   * BAB 1 — Sapa Lama & Kabar Kerja (Can-do 01–03)
   * ========================================================================= */
  L[1] = {
    dialogs: [
      {
        title: "お 久[ひさ]しぶりです — Reuni di Depan Stasiun",
        context: "Dimas berpapasan dengan さくら di pintu keluar selatan stasiun setelah enam bulan tidak bertemu.",
        note: "Untuk sapaan akrab kepada teman lama, 久[ひさ]しぶり atau 元気[げんき]？ sering dipakai. Saat menyapa senior atau rekan kerja, gunakan お 久[ひさ]しぶりです。",
        lines: [
          { speaker: "さくら", gender: "female", jp: "あ、ディマスさん！お 久[ひさ]しぶりです。", romaji: "A, Dimasu-san! O-hisashiburi desu.", id: "Eh, Dimas! Lama tidak bertemu.", audio: "あ、でぃますさん！おひさしぶりです。" },
          { speaker: "ディマス", gender: "male", jp: "さくらさん、お 久[ひさ]しぶりです。お 元気[げんき]でしたか。", romaji: "Sakura-san, o-hisashiburi desu. O-genki deshita ka.", id: "Sakura, lama tidak bertemu. Bagaimana kabarnya?", audio: "さくらさん、おひさしぶりです。おげんきでしたか。" },
          { speaker: "さくら", gender: "female", jp: "はい、おかげさまで 元気[げんき]です。ディマスさんは？", romaji: "Hai, okagesama de genki desu. Dimasu-san wa?", id: "Iya, berkat doanya saya sehat. Dimas bagaimana?", audio: "はい、おかげさまでげんきです。でぃますさんは？" },
          { speaker: "ディマス", gender: "male", jp: "はい、元気[げんき]ですよ。今[いま]、この 近[ちか]くに 住[す]んで いるんですか。", romaji: "Hai, genki desu yo. Ima, kono chikaku ni sunde iru n desu ka.", id: "Saya juga sehat. Sekarang tinggal di dekat sini?", audio: "はい、げんきですよ。いま、このちかくにすんでいるんですか。" },
          { speaker: "さくら", gender: "female", jp: "ええ、先月[せんげつ] 駅[えき]の そばに 引[ひ]っ越[こ]しました。", romaji: "Ee, sengetsu eki no soba ni hikkoshimashita.", id: "Iya, bulan lalu saya pindah ke dekat stasiun.", audio: "ええ、せんげつえきのそばにひっこしました。" },
          { speaker: "ディマス", gender: "male", jp: "そうなんですね。また ゆっくり 話[はな]しましょう！", romaji: "Sou nan desu ne. Mata yukkuri hanashimashou!", id: "Begitu ya. Kapan-kapan kita ngobrol santai lagi ya!", audio: "そうなんですね。またゆっくりはなしましょう！" }
        ]
      },
      {
        title: "カフェで 再会[さいかい] — Bertemu Mantan Teman Kelas",
        context: "Rani bertemu けんじ di kafe modern yang memakai pemesanan kode QR di meja.",
        note: "Pola 〜て います pada 住[す]んで います dan 勉強[べんきょう]して います menunjukkan keadaan yang masih berlangsung hingga sekarang.",
        lines: [
          { speaker: "けんじ", gender: "male", jp: "ラニさん、ここ、QR[きゅーあーる]コードで 注文[ちゅうもん]するんですね。", romaji: "Rani-san, koko, QR koodo de chuumon suru n desu ne.", id: "Rani, di sini pesan pakai kode QR ya.", audio: "らにさん、ここ、きゅーあーるこーどでちゅうもんするんですね。" },
          { speaker: "ラニ", gender: "female", jp: "あ、けんじさん！お 久[ひさ]しぶりです。びっくりしました。", romaji: "A, Kenji-san! O-hisashiburi desu. Bikkuri shimashita.", id: "Eh, Kenji! Lama tidak jumpa. Kaget saya.", audio: "あ、けんじさん！おひさしぶりです。びっくりしました。" },
          { speaker: "けんじ", gender: "male", jp: "本当[ほんとう]ですね。最近[さいきん]、どうですか。", romaji: "Hontou desu ne. Saikin, dou desu ka.", id: "Benar juga ya. Akhir-akhir ini bagaimana kabarnya?", audio: "ほんとうですね。さいきん、どうですか。" },
          { speaker: "ラニ", gender: "female", jp: "まあまあ 元気[げんき]です。今[いま]は 専門学校[せんもんがっこう]で 勉強[べんきょう]して います。", romaji: "Maamaa genki desu. Ima wa senmongakkou de benkyou shite imasu.", id: "Lumayan sehat. Sekarang sedang belajar di sekolah kejuruan.", audio: "まあまあげんきです。いまはせんもんがっこうでべんきょうしています。" },
          { speaker: "けんじ", gender: "male", jp: "いいですね。また あとで 連絡[れんらく]しても いいですか。", romaji: "Ii desu ne. Mata ato de renraku shite mo ii desu ka.", id: "Bagus sekali. Nanti boleh saya hubungi lagi?", audio: "いいですね。またあとでれんらくしてもいいですか。" }
        ]
      },
      {
        title: "日本[にほん]に 来[き]て どのぐらい？ — Kabar Terbaru di Jepang",
        context: "たなかさん menanyakan kabar terbaru dan berapa lama Bima sudah tinggal di Jepang.",
        note: "Untuk menanyakan durasi tinggal, 日本[にほん]に 来[き]て どのぐらいですか lebih alami daripada menanyakan tanggal kedatangan secara kaku.",
        lines: [
          { speaker: "たなか", gender: "female", jp: "ビマさん、日本[にほん]に 来[き]て どのぐらいですか。", romaji: "Bima-san, Nihon ni kite dono gurai desu ka.", id: "Bima, sudah berapa lama sejak datang ke Jepang?", audio: "びまさん、にほんにきてどのぐらいですか。" },
          { speaker: "ビマ", gender: "male", jp: "今月[こんげつ]で ちょうど 1年[いちねん]に なります。", romaji: "Kongetsu de choudo ichinen ni narimasu.", id: "Bulan ini genap satu tahun.", audio: "こんげつでちょうどいちねんになります。" },
          { speaker: "たなか", gender: "female", jp: "もう 1年[いちねん]ですか。早[はや]いですね。生活[せいかつ]には 慣[な]れましたか。", romaji: "Mou ichinen desu ka. Hayai desu ne. Seikatsu ni wa naremashita ka.", id: "Sudah setahun ya, cepat sekali. Sudah terbiasa dengan hidup di sini?", audio: "もういちねんですか。はやいですね。せいかつにはなれましたか。" },
          { speaker: "ビマ", gender: "male", jp: "はい、だいぶ 慣[な]れました。スマホの アプリも 便利[べんり]ですね。", romaji: "Hai, daibu naremashita. Sumaho no apuri mo benri desu ne.", id: "Iya, sudah cukup terbiasa. Aplikasi di ponsel juga sangat praktis.", audio: "はい、だいぶなれました。すまほのあぷりもべんりですね。" },
          { speaker: "たなか", gender: "female", jp: "それは よかったです。困[こま]った ことが あったら、いつでも 言[い]って ください。", romaji: "Sore wa yokatta desu. Komatta koto ga attara, itsudemo itte kudasai.", id: "Syukurlah kalau begitu. Kalau ada kesulitan, silakan bilang kapan saja.", audio: "それはよかったです。こまったことがあったら、いつでもいってください。" }
        ]
      },
      {
        title: "レストランで 働[はたら]いて います — Menceritakan Pekerjaan",
        context: "Bima menjelaskan pekerjaan paruh waktunya di restoran keluarga kepada ゆうこ.",
        note: "Untuk menyebutkan tempat bekerja saat ini, gunakan 〜で 働[はたら]いて います。",
        lines: [
          { speaker: "ゆうこ", gender: "female", jp: "ビマさん、今[いま] 日本[にほん]では 何[なに]を して いますか。", romaji: "Bima-san, ima Nihon de wa nani o shite imasu ka.", id: "Bima, sekarang di Jepang sedang melakukan apa?", audio: "びまさん、いまにほんではなにをしていますか。" },
          { speaker: "ビマ", gender: "male", jp: "駅前[えきまえ]の レストランで 働[はたら]いて います。", romaji: "Ekimae no resutoran de hataraite imasu.", id: "Saya bekerja di restoran depan stasiun.", audio: "えきまえのれすとらんではたらいています。" },
          { speaker: "ゆうこ", gender: "female", jp: "へえ、ホールですか、キッチンですか。", romaji: "Hee, hooru desu ka, kicchin desu ka.", id: "Oh, di bagian layanan atau dapur?", audio: "へえ、ほーるですか、きっちんですか。" },
          { speaker: "ビマ", gender: "male", jp: "ホールです。お客[きゃく]さんは タブレットで 注文[ちゅうもん]します。", romaji: "Hooru desu. O-kyakusan wa taburetto de chuumon shimasu.", id: "Di bagian layanan. Pelanggan memesan lewat tablet.", audio: "ほーるです。おきゃくさんはたぶれっとでちゅうもんします。" },
          { speaker: "ゆうこ", gender: "female", jp: "じゃあ、少[すこ]し 楽[らく]ですか。", romaji: "Jaa, sukoshi raku desu ka.", id: "Kalau begitu sedikit lebih ringan ya?", audio: "じゃあ、すこしらくですか。" },
          { speaker: "ビマ", gender: "male", jp: "週末[しゅうまつ]は 忙[いそが]しいですが、とても 楽[たの]しいです。", romaji: "Shuumatsu wa isogashii desu ga, totemo tanoshii desu.", id: "Akhir pekan sibuk, tetapi sangat menyenangkan.", audio: "しゅうまつはいそがしいですが、とてもたのしいです。" }
        ]
      },
      {
        title: "シフトは アプリで 確認[かくにん] — Pulang Kerja Bertemu Rekan Lama",
        context: "Nadia bertemu たくや di kereta dan bercerita tentang jadwal kerja digitalnya.",
        note: "Di Jepang tahun 2025–2026, banyak restoran dan toko memakai aplikasi shift (シフトアプリ) untuk cek jadwal dan tukar shift.",
        lines: [
          { speaker: "たくや", gender: "male", jp: "ナディアさん、仕事[しごと]の 帰[かえ]りですか。", romaji: "Nadia-san, shigoto no kaeri desu ka.", id: "Nadia, baru pulang kerja?", audio: "なでぃあさん、しごとのかえりですか。" },
          { speaker: "ナディア", gender: "female", jp: "はい、今日[きょう]は 5時[ごじ]まで でした。", romaji: "Hai, kyou wa goji made deshita.", id: "Iya, hari ini sampai jam lima.", audio: "はい、きょうはごじまででした。" },
          { speaker: "たくや", gender: "male", jp: "毎日[まいにち] 忙[いそが]しいですか。", romaji: "Mainichi isogashii desu ka.", id: "Apakah sibuk setiap hari?", audio: "まいにちいそがしいですか。" },
          { speaker: "ナディア", gender: "female", jp: "週[しゅう]に 4日[よっか] 働[はたら]いて います。シフトは アプリで 確認[かくにん]します。", romaji: "Shuu ni yokka hataraite imasu. Shifuto wa apuri de kakunin shimasu.", id: "Saya bekerja empat hari seminggu. Jadwal shift dicek lewat aplikasi.", audio: "しゅうによっかはたらいています。しふとはあぷりでかくにんします。" },
          { speaker: "たくや", gender: "male", jp: "今[いま]は デジタルで 便利[べんり]ですね。無理[むり]しないで くださいね。", romaji: "Ima wa dejitaru de benri desu ne. Muri shinaide kudasai ne.", id: "Sekarang serba digital dan praktis ya. Jangan memaksakan diri ya.", audio: "いまはでじたるでべんりですね。むりしないでくださいね。" }
        ]
      },
      {
        title: "新[あたら]しい 仕事[しごと] — Pindah Kerja ke Hotel",
        context: "Arif menceritakan bahwa ia kini bekerja di hotel dekat bandara setelah sebelumnya di pabrik.",
        note: "Kata 前[まえ]は dipakai untuk membandingkan pekerjaan lama dengan pekerjaan 今[いま]の 仕事[しごと]。",
        lines: [
          { speaker: "みほ", gender: "female", jp: "アリフさん、久[ひさ]しぶりです。今[いま]も 工場[こうじょう]で 働[はたら]いて いますか。", romaji: "Arifu-san, hisashiburi desu. Ima mo koujou de hataraite imasu ka.", id: "Arif, lama tak jumpa. Sekarang masih kerja di pabrik?", audio: "ありふさん、ひさしぶりです。いまもこうじょうではたらいていますか。" },
          { speaker: "アリフ", gender: "male", jp: "いいえ、前[まえ]は 工場[こうじょう]でしたが、今[いま]は ホテルで 働[はたら]いて います。", romaji: "Iie, mae wa koujou deshita ga, ima wa hoteru de hataraite imasu.", id: "Tidak, dulu di pabrik, tapi sekarang bekerja di hotel.", audio: "いいえ、まえはこうじょうでしたが、いまはほてるではたらいています。" },
          { speaker: "みほ", gender: "female", jp: "そうなんですか！どんな 仕事[しごと]ですか。", romaji: "Sou nan desu ka! Donna shigoto desu ka.", id: "Oh begitu! Pekerjaan seperti apa?", audio: "そうなんですか！どんなしごとですか。" },
          { speaker: "アリフ", gender: "male", jp: "フロントの 仕事[しごと]です。自動[じどう]チェックイン機[き]の 案内[あんない]を して います。", romaji: "Furonto no shigoto desu. Jidou chekkuin-ki no annai o shite imasu.", id: "Bagian resepsionis. Saya memandu tamu memakai mesin check-in otomatis.", audio: "ふろんとのしごとです。じどうちぇっくいんきのあんないをしています。" },
          { speaker: "みほ", gender: "female", jp: "かっこいいですね！外国[がいこく]の お客[きゃく]さんも 多[おお]いでしょう。", romaji: "Kakkoii desu ne! Gaikoku no o-kyakusan mo ooi deshou.", id: "Keren sekali! Pasti banyak tamu asing juga ya.", audio: "かっこいいですね！がいこくのおきゃくさんもおおいでしょう。" },
          { speaker: "アリフ", gender: "male", jp: "はい、毎日[まいにち] 英語[えいご]と 日本語[にほんご]を 使[つか]って います。", romaji: "Hai, mainichi Eigo to Nihongo o tsukatte imasu.", id: "Iya, setiap hari saya menggunakan bahasa Inggris dan Jepang.", audio: "はい、まいにちえいごとにほんごをつかっています。" }
        ]
      }
    ],
    cards: [
      { title: "Sapa Lama", jp: "お 久[ひさ]しぶりです。お 元気[げんき]でしたか。", romaji: "O-hisashiburi desu. O-genki deshita ka.", id: "Lama tidak bertemu. Bagaimana kabarnya?", audio: "おひさしぶりです。おげんきでしたか。" },
      { title: "Tanya Lama Tinggal", jp: "日本[にほん]に 来[き]て どのぐらいですか。", romaji: "Nihon ni kite dono gurai desu ka.", id: "Sudah berapa lama sejak datang ke Jepang?", audio: "にほんにきてどのぐらいですか。" },
      { title: "Jelaskan Pekerjaan", jp: "駅前[えきまえ]の レストランで 働[はたら]いて います。", romaji: "Ekimae no resutoran de hataraite imasu.", id: "Saya bekerja di restoran depan stasiun.", audio: "えきまえのれすとらんではたらいています。" },
      { title: "Jadwal Shift Digital", jp: "シフトは アプリで 確認[かくにん]して います。", romaji: "Shifuto wa apuri de kakunin shite imasu.", id: "Jadwal shift saya cek melalui aplikasi.", audio: "しふとはあぷりでかくにんしています。" }
    ],
    grammar: [
      {
        title: "〜て います (Pekerjaan & Keadaan)",
        pattern: "場所[ばしょ] で V-て います",
        explain: "Dipakai untuk menyatakan pekerjaan yang sedang dijalani atau kondisi menetap (tinggal, bekerja, belajar) yang berlangsung hingga kini.",
        examples: [
          { jp: "今[いま]、ホテルで 働[はたら]いて います。", romaji: "Ima, hoteru de hataraite imasu.", id: "Sekarang saya bekerja di hotel." },
          { jp: "東京[とうきょう]の 専門学校[せんもんがっこう]で 勉強[べんきょう]して います。", romaji: "Toukyou no senmongakkou de benkyou shite imasu.", id: "Saya sedang belajar di sekolah kejuruan di Tokyo." },
          { jp: "駅[えき]の 近[ちか]くに 住[す]んで います。", romaji: "Eki no chikaku ni sunde imasu.", id: "Saya tinggal di dekat stasiun." }
        ]
      },
      {
        title: "〜に 来[き]て 〜に なります",
        pattern: "場所[ばしょ] に 来[き]て + 時間[じかん] に なります",
        explain: "Menyatakan berapa lama waktu yang sudah berlalu sejak tiba di suatu tempat, terutama Jepang.",
        examples: [
          { jp: "日本[にほん]に 来[き]て 1年[いちねん]に なります。", romaji: "Nihon ni kite ichinen ni narimasu.", id: "Sudah satu tahun sejak saya datang ke Jepang." },
          { jp: "大阪[おおさか]に 来[き]て 半年[はんとし]に なります。", romaji: "Oosaka ni kite hantoshi ni narimasu.", id: "Sudah setengah tahun sejak saya datang ke Osaka." }
        ]
      },
      {
        title: "前[まえ]は 〜でしたが、今[いま]は 〜です",
        pattern: "前[まえ]は N1 でしたが、今[いま]は N2 です",
        explain: "Membandingkan kondisi atau pekerjaan di masa lalu dengan kondisi sekarang secara ringkas dan sopan.",
        examples: [
          { jp: "前[まえ]は 工場[こうじょう]でしたが、今[いま]は コンビニです。", romaji: "Mae wa koujou deshita ga, ima wa konbini desu.", id: "Dulu di pabrik, tetapi sekarang di minimarket." },
          { jp: "前[まえ]は 学生[がくせい]でしたが、今[いま]は 会社員[かいしゃいん]です。", romaji: "Mae wa gakusei deshita ga, ima wa kaishain desu.", id: "Dulu mahasiswa, sekarang pegawai perusahaan." }
        ]
      },
      {
        title: "まあまあ / おかげさまで",
        pattern: "おかげさまで 元気[げんき]です / まあまあです",
        explain: "Ungkapan penghalus untuk menjawab pertanyaan kabar atau perkembangan belajar/kerja dengan sopan.",
        examples: [
          { jp: "おかげさまで 元気[げんき]に して います。", romaji: "Okagesama de genki ni shite imasu.", id: "Berkat doanya saya dalam keadaan sehat." },
          { jp: "日本語[にほんご]は まあまあ 慣[な]れました。", romaji: "Nihongo wa maamaa naremashita.", id: "Dengan bahasa Jepang saya lumayan sudah terbiasa." }
        ]
      }
    ],
    tips: [
      {
        title: "Tingkat Kesopanan Sapaan Lama Tak Jumpa",
        body: "Gunakan お 久[ひさ]しぶりです kepada rekan kerja, guru, atau kenalan yang lebih tua. Kepada teman sebaya yang akrab, cukup 久[ひさ]しぶり！atau 元気[げんき]？ saja sudah sangat natural."
      },
      {
        title: "Aplikasi Shift Digital di Tempat Kerja 2025–2026",
        body: "Banyak restoran, hotel, dan konbini di Jepang kini memakai シフトアプリ di ponsel untuk mengajukan jadwal libur, mengecek jam kerja, serta menerima pengumuman dari 店長[てんちょう]."
      },
      {
        title: "Menjawab Pertanyaan Pekerjaan dengan Aman",
        body: "Saat berbincang santai dengan orang baru, cukup sebutkan jenis tempat kerja (レストラン、ホテル、工場[こうじょう]) dan bagian umum tanpa perlu membocorkan detail sensitif perusahaan."
      }
    ],
    quiz: [
      {
        prompt: "Lama tidak bertemu dengan mantan guru bahasa Jepang. Ucapan pembuka yang paling tepat adalah?",
        audio: "おひさしぶりです。おげんきでしたか。",
        options: ["はじめまして。よろしく お願[ねが]いします。", "お 久[ひさ]しぶりです。お 元気[げんき]でしたか。", "お 先[さき]に 失礼[しつれい]します。", "いただきます。"],
        optionRomajis: ["Hajimemashite. Yoroshiku onegai shimasu.", "O-hisashiburi desu. O-genki deshita ka.", "O-saki ni shitsurei shimasu.", "Itadakimasu."],
        answer: 1,
        explain: "お 久[ひさ]しぶりです dipakai saat bertemu kembali dengan orang yang lama tidak ditemui."
      },
      {
        prompt: "Arti dari 日本[にほん]に 来[き]て どのぐらいですか adalah?",
        audio: "にほんにきてどのぐらいですか。",
        options: ["Kapan pulang ke negara asal?", "Sudah berapa lama sejak datang ke Jepang?", "Di mana tinggal di Jepang?", "Apa hobi Anda di Jepang?"],
        optionRomajis: ["Kapan pulang ke negara asal?", "Sudah berapa lama sejak datang ke Jepang?", "Di mana tinggal di Jepang?", "Apa hobi Anda di Jepang?"],
        answer: 1,
        explain: "どのぐらい menanyakan durasi waktu sejak tiba di Jepang."
      },
      {
        prompt: "Lengkapi kalimat: 駅前[えきまえ]の コンビニ（　）働[はたら]いて います。",
        audio: "えきまえのこんびにではたらいています。",
        options: ["を", "に", "で", "へ"],
        optionRomajis: ["o", "ni", "de", "e"],
        answer: 2,
        explain: "Partikel で digunakan untuk menyatakan lokasi tempat melakukan aktivitas bekerja (働[はたら]く)."
      },
      {
        prompt: "Kalimat yang benar untuk menyatakan 'Bulan ini genap 1 tahun di Jepang' adalah?",
        audio: "こんげつでいちねんになります。",
        options: ["今月[こんげつ]で 1年[いちねん]に なります。", "今月[こんげつ]は 1年[いちねん]に しました。", "今月[こんげつ]に 1年[いちねん]が あります。", "今月[こんげつ]を 1年[いちねん]に します。"],
        optionRomajis: ["Kongetsu de ichinen ni narimasu.", "Kongetsu wa ichinen ni shimashita.", "Kongetsu ni ichinen ga arimasu.", "Kongetsu o ichinen ni shimasu."],
        answer: 0,
        explain: "Pola 〜に なります dipakai untuk menyatakan pencapaian durasi waktu."
      },
      {
        prompt: "Apa arti シフトは アプリで 確認[かくにん]します？",
        audio: "しふとはあぷりでかくにんします。",
        options: ["Jadwal kerja dicetak di kertas.", "Saya libur minggu ini.", "Jadwal shift dicek lewat aplikasi.", "Saya ingin melamar kerja lewat ponsel."],
        optionRomajis: ["Jadwal kerja dicetak di kertas.", "Saya libur minggu ini.", "Jadwal shift dicek lewat aplikasi.", "Saya ingin melamar kerja lewat ponsel."],
        answer: 2,
        explain: "確認[かくにん]します artinya memeriksa/mengonfirmasi, dan アプリ berarti aplikasi."
      },
      {
        prompt: "Jawaban sopan saat ditanya お 元気[げんき]ですか oleh senior adalah?",
        audio: "おかげさまでげんきです。",
        options: ["お 久[ひさ]しぶりです。", "おかげさまで 元気[げんき]です。", "ただいま 帰[かえ]りました。", "ごめんください。"],
        optionRomajis: ["O-hisashiburi desu.", "Okagesama de genki desu.", "Tadaima kaerimashita.", "Gomen kudasai."],
        answer: 1,
        explain: "おかげさまで adalah ungkapan sopan yang berarti 'berkat doa/dukungan Anda'."
      }
    ]
  };

  /* =========================================================================
   * BAB 2 — Hobi, Libur & Profil Staf (Can-do 04–07)
   * ========================================================================= */
  L[2] = {
    dialogs: [
      {
        title: "趣味[しゅみ]は 料理[りょうり]を すること — Berbagi Hobi Masak",
        context: "Dua rekan kerja mengobrol tentang hobi masing-masing di ruang istirahat.",
        note: "Untuk menjadikan kata kerja sebagai kata benda pada pola 趣味[しゅみ]は 〜です, ubah ke bentuk kamus lalu tambahkan こと。",
        lines: [
          { speaker: "あい", gender: "female", jp: "プトリさん、趣味[しゅみ]は 何[なん]ですか。", romaji: "Putori-san, shumi wa nan desu ka.", id: "Putri, hobinya apa?", audio: "ぷとりさん、しゅみはなんですか。" },
          { speaker: "プトリ", gender: "female", jp: "趣味[しゅみ]は 料理[りょうり]を することです。", romaji: "Shumi wa ryouri o suru koto desu.", id: "Hobi saya memasak.", audio: "しゅみはりょうりをすることです。" },
          { speaker: "あい", gender: "female", jp: "わあ、すごい！何[なに]を よく 作[つく]りますか。", romaji: "Waa, sugoi! Nani o yoku tsukurimasu ka.", id: "Wah, hebat! Sering masak apa?", audio: "わあ、すごい！なにをよくつくりますか。" },
          { speaker: "プトリ", gender: "female", jp: "SNS[えすえぬえす]の 短[みじか]い 動画[どうが]を 見[み]て、カレーや パスタを 作[つく]ります。", romaji: "SNS no mijikai douga o mite, karee ya pasuta o tsukurimasu.", id: "Saya melihat video pendek di SNS lalu memasak kari atau pasta.", audio: "えすえぬえすのみじかいどうがをみて、かれーやぱすたをつくります。" },
          { speaker: "あい", gender: "female", jp: "今度[こんど]、おすすめ レシピを 教[おし]えて くださいね。", romaji: "Kondo, osusume reshipi o oshiete kudasai ne.", id: "Kapan-kapan ajari saya resep rekomendasinya ya.", audio: "こんど、おすすめれしぴをおしえてくださいね。" }
        ]
      },
      {
        title: "ゲームを するのが 好[す]きです — Hobi Digital & Olahraga",
        context: "Raka dan しょうた membahas game dan olahraga lari memakai aplikasi pelacak.",
        note: "Saat menggunakan 好[す]きです setelah kata kerja, gunakan nominalisasi の (V-る のが 好[す]きです)。",
        lines: [
          { speaker: "しょうた", gender: "male", jp: "ラカさんは ゲームを するのが 好[す]きですか。", romaji: "Raka-san wa geemu o suru no ga suki desu ka.", id: "Raka suka bermain game?", audio: "らかさんはげーむをするのがすきですか。" },
          { speaker: "ラカ", gender: "male", jp: "はい、夜[よる] 友達[ともだち]と オンラインゲームを するのが 好[す]きです。", romaji: "Hai, yoru tomodachi to onrain geemu o suru no ga suki desu.", id: "Iya, saya suka main game online bersama teman di malam hari.", audio: "はい、よるともだちとおんらいんげーむをするのがすきです。" },
          { speaker: "しょうた", gender: "male", jp: "楽[たの]しそうですね。ほかにも 趣味[しゅみ]が ありますか。", romaji: "Tanoshisou desu ne. Hoka ni mo shumi ga arimasu ka.", id: "Kelihatannya seru ya. Ada hobi lain juga?", audio: "たのしそうですね。ほかにもしゅみがありますか。" },
          { speaker: "ラカ", gender: "male", jp: "朝[あさ] 走[はし]るのも 好[す]きです。アプリで 距離[きょり]を 記録[きろく]して います。", romaji: "Asa hashiru no mo suki desu. Apuri de kyori o kiroku shite imasu.", id: "Saya juga suka lari pagi. Jaraknya saya catat pakai aplikasi.", audio: "あさはしるのもすきです。あぷりできょりをきろくしています。" },
          { speaker: "しょうた", gender: "male", jp: "えらいですね！私[わたし]も 始[はじ]めて みようかな。", romaji: "Erai desu ne! Watashi mo hajimete miyou ka na.", id: "Hebat ya! Saya juga coba mulai ah.", audio: "えらいですね！わたしもはじめてみようかな。" }
        ]
      },
      {
        title: "休[やす]みの 日[ひ]の 過[す]ごし 方[かた] — Rencana Akhir Pekan",
        context: "まゆ dan イワン berbincang tentang cara menghabiskan hari libur.",
        note: "Pola 〜たり 〜たり します dipakai untuk menyebutkan beberapa contoh aktivitas tanpa urutan wajib.",
        lines: [
          { speaker: "まゆ", gender: "female", jp: "イワンさん、休[やす]みの 日[ひ]は いつも 何[なに]を しますか。", romaji: "Iwan-san, yasumi no hi wa itsumo nani o shimasu ka.", id: "Iwan, kalau hari libur biasanya ngapain?", audio: "いわんさん、やすみのひはいつもなにをしますか。" },
          { speaker: "イワン", gender: "male", jp: "公園[こうえん]を 散歩[さんぽ]したり、カフェで 音楽[おんがく]を 聞[き]いたり します。", romaji: "Kouen o sanpo shitari, kafe de ongaku o kiitari shimasu.", id: "Saya jalan-jalan di taman atau mendengarkan musik di kafe.", audio: "こうえんをさんぽしたり、かふぇでおんがくをきいたりします。" },
          { speaker: "まゆ", gender: "female", jp: "ゆっくりして いて いいですね。買[か]い 物[もの]は しますか。", romaji: "Yukkuri shite ite ii desu ne. Kaimono wa shimasu ka.", id: "Santai sekali ya. Apakah suka berbelanja?", audio: "ゆっくりしていていいですね。かいものはしますか。" },
          { speaker: "イワン", gender: "male", jp: "はい、よく スーパーで QR[きゅーあーる]決済[けっさい]を 使[つか]って 買[か]い 物[もの]します。", romaji: "Hai, yoku suupaa de QR kessai o tsukatte kaimono shimasu.", id: "Iya, sering belanja di supermarket pakai pembayaran QR.", audio: "はい、よくすーぱーできゅーあーるけっさいをつかってかいものします。" },
          { speaker: "まゆ", gender: "female", jp: "ポイントも 貯[た]まって お得[とく]ですよね！", romaji: "Pointo mo tamatte otoku desu yo ne!", id: "Poinnya juga terkumpul jadi hemat ya!", audio: "ぽいんともたまっておとくですよね！" }
        ]
      },
      {
        title: "部屋[へや]で のんびり — Tanya Jawab Libur",
        context: "Dua staf gudang saling bertanya kegiatan di hari libur kerja.",
        note: "Kata のんびりします artinya bersantai dengan tenang tanpa terburu-buru.",
        lines: [
          { speaker: "だいき", gender: "male", jp: "デウィさんは 休[やす]みの 日[ひ]、出[で]かけますか。", romaji: "Dewi-san wa yasumi no hi, dekakemasu ka.", id: "Dewi, kalau hari libur suka pergi keluar?", audio: "でうぃさんはやすみのひ、でかけますか。" },
          { speaker: "デウィ", gender: "female", jp: "いいえ、たいてい 家[いえ]で のんびりして います。", romaji: "Iie, taitei ie de nonbiri shite imasu.", id: "Tidak, biasanya bersantai di rumah saja.", audio: "いいえ、たいていいえでのんびりしています。" },
          { speaker: "だいき", gender: "male", jp: "家[いえ]では 何[なに]を して いますか。", romaji: "Ie de wa nani o shite imasu ka.", id: "Di rumah biasanya melakukan apa?", audio: "いえではなにをしていますか。" },
          { speaker: "デウィ", gender: "female", jp: "家族[かぞく]と ビデオ通話[つうわ]を したり、アニメを 見[み]たり します。", romaji: "Kazoku to bideo tsuuwa o shitari, anime o mitari shimasu.", id: "Video call dengan keluarga atau menonton anime.", audio: "かぞくとびでおつうわをしたり、あにめをみたりします。" },
          { speaker: "だいき", gender: "male", jp: "いい 休[やす]み方[かた]ですね。私[わたし]も 映画[えいが]を よく 見[み]ます。", romaji: "Ii yasumikata desu ne. Watashi mo eiga o yoku mimasu.", id: "Cara libur yang enak ya. Saya juga sering nonton film.", audio: "いいやすみかたですね。わたしもえいがをよくみます。" }
        ]
      },
      {
        title: "スタッフ 紹介[しょうかい]を 見[み]て — Membaca Profil Staf",
        context: "ファリズ dan なな membaca papan profil staf digital yang dipasang di dekat kasir kafe.",
        note: "Papan スタッフ 紹介[しょうかい] biasanya berisi nama panggilan, asal, hobi, keluarga atau hewan peliharaan, dan pesan singkat untuk pelanggan.",
        lines: [
          { speaker: "ファリズ", gender: "male", jp: "ななさん、この タブレットの スタッフ 紹介[しょうかい]、かわいいですね。", romaji: "Nana-san, kono taburetto no sutaffu shoukai, kawaii desu ne.", id: "Nana, profil staf di tablet ini lucu ya.", audio: "ななさん、このたぶれっとのすたっふしょうかい、かわいいですね。" },
          { speaker: "なな", gender: "female", jp: "ありがとう！店長[てんちょう]の 猫[ねこ]の 写真[しゃしん]も 載[の]って いるんですよ。", romaji: "Arigatou! Tenchou no neko no shashin mo notte iru n desu yo.", id: "Terima kasih! Foto kucing milik manajer juga dimuat lho.", audio: "ありがとう！てんちょうのねこのしゃしんものっているんですよ。" },
          { speaker: "ファリズ", gender: "male", jp: "あ、本当[ほんとう]だ。店長[てんちょう]は 趣味[しゅみ]が 写真[しゃしん]を 撮[と]ることなんですね。", romaji: "A, hontou da. Tenchou wa shumi ga shashin o toru koto nan desu ne.", id: "Oh benar. Hobi manajer memotret ya.", audio: "あ、ほんとうだ。てんちょうはしゅみがしゃしんをとることなんですね。" },
          { speaker: "なな", gender: "female", jp: "ええ、休[やす]みの 日[ひ]に 山[やま]へ 行[い]くのが 好[す]きらしいです。", romaji: "Ee, yasumi no hi ni yama e iku no ga suki rashii desu.", id: "Iya, katanya suka pergi ke gunung saat hari libur.", audio: "ええ、やすみのひにやまへいくのがすきらしいです。" },
          { speaker: "ファリズ", gender: "male", jp: "お客[きゃく]さんとの 話[はなし]の きっかけに なりますね。", romaji: "O-kyakusan to no hanashi no kikkake ni narimasu ne.", id: "Jadi bahan obrolan yang asyik dengan pelanggan ya.", audio: "おきゃくさんとのはなしのきっかけになりますね。" }
        ]
      },
      {
        title: "自己[じこ] 紹介[しょうかい]を 書[か]こう — Menulis Profil Staf Baru",
        context: "ティアラ meminta masukan kepada りょう saat menulis profil staf baru untuk ditempel di toko roti.",
        note: "Akhiran 〜よろしく お願[ねが]いします menutup kartu profil staf dengan ramah.",
        lines: [
          { speaker: "ティアラ", gender: "female", jp: "りょうさん、スタッフ 紹介[しょうかい]の カードを 書[か]きたいんですが。", romaji: "Ryou-san, sutaffu shoukai no kaado o kakitai n desu ga.", id: "Ryo, saya ingin menulis kartu profil staf nih.", audio: "りょうさん、すたっふしょうかいのかーどをかきたいんですが。" },
          { speaker: "りょう", gender: "male", jp: "いいですよ。まず 出身[しゅっしん]と 趣味[しゅみ]を 書[か]くと いいですよ。", romaji: "Ii desu yo. Mazu shusshin to shumi o kaku to ii desu yo.", id: "Boleh. Pertama, bagusnya tulis asal dan hobi.", audio: "いいですよ。まずしゅっしんとしゅみをかくといいですよ。" },
          { speaker: "ティアラ", gender: "female", jp: "「休[やす]みの 日[ひ]は パン屋[や]めぐりを したり、絵[え]を 描[か]いたり します」で いいですか。", romaji: "'Yasumi no hi wa pan-ya meguri o shitari, e o kaitari shimasu' de ii desu ka.", id: "Apakah boleh menulis 'Saat libur saya keliling toko roti dan menggambar'?", audio: "やすみのひはぱんやめぐりをしたり、えをかいたりします、でいいですか。" },
          { speaker: "りょう", gender: "male", jp: "とても いいですね！パン屋[や]の スタッフに ぴったりです。", romaji: "Totemo ii desu ne! Pan-ya no sutaffu ni pittari desu.", id: "Bagus sekali! Cocok banget untuk staf toko roti.", audio: "とてもいいですね！ぱんやのすたっふにぴったりです。" },
          { speaker: "ティアラ", gender: "female", jp: "最後[さいご]に 「よろしく お願[ねが]いします」と 書[か]きます。ありがとう ございました！", romaji: "Saigo ni 'Yoroshiku onegai shimasu' to kakimasu. Arigatou gozaimashita!", id: "Terakhir saya tulis 'Mohon kerja samanya'. Terima kasih!", audio: "さいごによろしくおねがいします、とかきます。ありがとうございました！" }
        ]
      }
    ],
    cards: [
      { title: "Menyatakan Hobi", jp: "趣味[しゅみ]は 料理[りょうり]を することです。", romaji: "Shumi wa ryouri o suru koto desu.", id: "Hobi saya adalah memasak.", audio: "しゅみはりょうりをすることです。" },
      { title: "Hal yang Disukai", jp: "ゲームを するのが 好[す]きです。", romaji: "Geemu o suru no ga suki desu.", id: "Saya suka bermain game.", audio: "げーむをするのがすきです。" },
      { title: "Aktivitas Hari Libur", jp: "休[やす]みの 日[ひ]は 散歩[さんぽ]したり、映画[えいが]を 見[み]たり します。", romaji: "Yasumi no hi wa sanpo shitari, eiga o mitari shimasu.", id: "Pada hari libur saya jalan-jalan atau menonton film.", audio: "やすみのひはさんぽしたり、えいがをみたりします。" },
      { title: "Info Keluarga/Hewan", jp: "家族[かぞく]は 4人[よにん]です。猫[ねこ]が 1匹[いっぴき] います。", romaji: "Kazoku wa yonin desu. Neko ga ippiki imasu.", id: "Keluarga saya empat orang. Ada satu ekor kucing.", audio: "かぞくはよにんです。ねこがいっぴきいます。" }
    ],
    grammar: [
      {
        title: "趣味[しゅみ]は V-る ことです",
        pattern: "趣味[しゅみ]は + V(kamus) ことです",
        explain: "Mengubah kata kerja menjadi frasa kata benda dengan menambahkan こと untuk menjelaskan hobi secara formal maupun sopan.",
        examples: [
          { jp: "趣味[しゅみ]は 写真[しゃしん]を 撮[と]ることです。", romaji: "Shumi wa shashin o toru koto desu.", id: "Hobi saya memotret." },
          { jp: "趣味[しゅみ]は 自転車[じてんしゃ]に 乗[の]ることです。", romaji: "Shumi wa jitensha ni noru koto desu.", id: "Hobi saya bersepeda." }
        ]
      },
      {
        title: "V-る のが 好[す]きです / 得意[とくい]です",
        pattern: "V(kamus) のが + 好[す]き / 得意[とくい] / 上手[じょうず]です",
        explain: "Digunakan saat menyatakan suka, mahir, atau kurang mahir melakukan sebuah tindakan.",
        examples: [
          { jp: "音楽[おんがく]を 聞[き]くのが 好[す]きです。", romaji: "Ongaku o kiku no ga suki desu.", id: "Saya suka mendengarkan musik." },
          { jp: "歌[うた]を 歌[うた]うのが 得意[とくい]です。", romaji: "Uta o utau no ga tokui desu.", id: "Saya jago bernyanyi." }
        ]
      },
      {
        title: "V-たり V-たり します",
        pattern: "V1(ta)-り、V2(ta)-り します",
        explain: "Menyebutkan beberapa contoh kegiatan yang biasa dilakukan pada hari libur atau waktu luang.",
        examples: [
          { jp: "日曜[にちよう]は 掃除[そうじ]したり、洗濯[せんたく]したり します。", romaji: "Nichiyou wa souji shitari, sentaku shitari shimasu.", id: "Hari Minggu saya bersih-bersih atau mencuci baju." },
          { jp: "休[やす]みの 日[ひ]は 動画[どうが]を 見[み]たり、本[ほん]を 読[よ]んだり します。", romaji: "Yasumi no hi wa douga o mitari, hon o yondari shimasu.", id: "Di hari libur saya menonton video atau membaca buku." }
        ]
      },
      {
        title: "よく / たいてい (Keterangan Frekuensi)",
        pattern: "よく + V / たいてい + V",
        explain: "よく artinya 'sering', sedangkan たいてい artinya 'biasanya'. Keduanya memperjelas kebiasaan di hari libur.",
        examples: [
          { jp: "週末[しゅうまつ]は よく カフェへ 行[い]きます。", romaji: "Shuumatsu wa yoku kafe e ikimasu.", id: "Akhir pekan saya sering pergi ke kafe." },
          { jp: "休[やす]みの 日[ひ]は たいてい 家[いえ]に います。", romaji: "Yasumi no hi wa taitei ie ni imasu.", id: "Saat libur saya biasanya di rumah." }
        ]
      }
    ],
    tips: [
      {
        title: "Papan スタッフ 紹介[しょうかい] di Jepang",
        body: "Di kafe, salon, toko roti, dan fasilitas olahraga, papan profil staf dipasang di dinding atau tablet kasir agar pelanggan merasa lebih akrab dan mudah memulai obrolan."
      },
      {
        title: "Hobi & Komunitas Lokal via Aplikasi",
        body: "Banyak warga di Jepang bergabung dengan klub lari, fotografi, atau memasak melalui aplikasi komunitas lokal untuk mendapat teman baru di luar tempat kerja."
      },
      {
        title: "Menjaga Privasi di Kartu Profil Staf",
        body: "Tulis informasi ramah seperti makanan favorit, hobi, atau hewan peliharaan. Hindari menuliskan alamat lengkap, nomor telepon, atau nama lengkap asli jika tidak diperlukan."
      }
    ],
    quiz: [
      {
        prompt: "Pilih kalimat yang benar untuk 'Hobi saya membaca buku'.",
        audio: "しゅみはほんをよむことです。",
        options: ["趣味[しゅみ]は 本[ほん]を 読[よ]む ことです。", "趣味[しゅみ]は 本[ほん]を 読[よ]んだ ことです。", "趣味[しゅみ]は 本[ほん]を 読[よ]みます。", "趣味[しゅみ]は 本[ほん]を 読[よ]んで ことです。"],
        optionRomajis: ["Shumi wa hon o yomu koto desu.", "Shumi wa hon o yonda koto desu.", "Shumi wa hon o yomimasu.", "Shumi wa hon o yonde koto desu."],
        answer: 0,
        explain: "Pola menyatakan hobi dengan kata kerja adalah bentuk kamus + ことです。"
      },
      {
        prompt: "Lengkapi: 映画[えいが]を 見[み]る（　）好[す]きです。",
        audio: "えいがをみるのがすきです。",
        options: ["ことが", "のを", "のが", "に"],
        optionRomajis: ["koto ga", "no o", "no ga", "ni"],
        answer: 2,
        explain: "Kata sifat 好[す]き selalu berpasangan dengan partikel が, sehingga menjadi のが 好[す]きです。"
      },
      {
        prompt: "Apa arti 休[やす]みの 日[ひ]は 散歩[さんぽ]したり、カフェに 行[い]ったり します？",
        audio: "やすみのひはさんぽしたり、かふぇにいったりします。",
        options: ["Saat libur saya selalu bekerja di kafe.", "Saat libur saya tidak boleh jalan-jalan.", "Saat libur saya melakukan hal seperti jalan-jalan dan pergi ke kafe.", "Besok saya akan jalan-jalan lalu ke kafe."],
        optionRomajis: ["Saat libur saya selalu bekerja di kafe.", "Saat libur saya tidak boleh jalan-jalan.", "Saat libur saya melakukan hal seperti jalan-jalan dan pergi ke kafe.", "Besok saya akan jalan-jalan lalu ke kafe."],
        answer: 2,
        explain: "〜たり 〜たり します dipakai untuk menyebutkan beberapa contoh aktivitas."
      },
      {
        prompt: "Arti ungkapan 家[いえ]で のんびりして います adalah?",
        audio: "いえでのんびりしています。",
        options: ["Sedang sibuk bersih-bersih rumah.", "Sedang bersantai di rumah.", "Sedang pindah rumah.", "Sedang mengundang teman ke rumah."],
        optionRomajis: ["Sedang sibuk bersih-bersih rumah.", "Sedang bersantai di rumah.", "Sedang pindah rumah.", "Sedang mengundang teman ke rumah."],
        answer: 1,
        explain: "のんびりします berarti bersantai dengan tenang tanpa tergesa-gesa."
      },
      {
        prompt: "Informasi yang paling cocok ditulis di スタッフ 紹介[しょうかい] toko adalah?",
        audio: "すたっふしょうかいにかくなよう",
        options: ["Nomor paspor dan alamat lengkap", "Hobi, asal kota, dan ucapan ramah", "Kata sandi Wi-Fi kantor", "Gaji bulanan dan jadwal cuti"],
        optionRomajis: ["Nomor paspor dan alamat lengkap", "Hobi, asal kota, dan ucapan ramah", "Kata sandi Wi-Fi kantor", "Gaji bulanan dan jadwal cuti"],
        answer: 1,
        explain: "Profil staf untuk pelanggan berisi info ringan dan ramah, bukan data pribadi sensitif."
      },
      {
        prompt: "Lengkapi: 週末[しゅうまつ]は 動画[どうが]を（　）、料理[りょうり]を 作[つく]ったり します。",
        audio: "しゅうまつはどうがをみたり、りょうりをつくったりします。",
        options: ["見[み]て", "見[み]ます", "見[み]たり", "見[み]る"],
        optionRomajis: ["mite", "mimasu", "mitari", "miru"],
        answer: 2,
        explain: "Kedua kata kerja dalam pola daftar contoh harus memakai akhiran 〜たり。"
      }
    ]
  };

  /* =========================================================================
   * BAB 3 — Empat Musim & Favorit (Can-do 08–10)
   * ========================================================================= */
  L[3] = {
    dialogs: [
      {
        title: "日本[にほん]の 四季[しき]の 動画[どうが] — Mengenal Empat Musim",
        context: "Tio dan ほのか menonton video singkat pengenalan empat musim di Jepang lewat ponsel.",
        note: "春[はる] (semi), 夏[なつ] (panas), 秋[あき] (gugur), dan 冬[ふゆ] (dingin) disebut 四季[しき] atau empat musim.",
        lines: [
          { speaker: "ティオ", gender: "male", jp: "ほのかさん、この 日本[にほん]の 四季[しき]の 動画[どうが]、きれいですね。", romaji: "Honoka-san, kono Nihon no shiki no douga, kirei desu ne.", id: "Honoka, video empat musim Jepang ini indah ya.", audio: "ほのかさん、このにほんのしきのどうが、きれいですね。" },
          { speaker: "ほのか", gender: "female", jp: "本当[ほんとう]ですね。春[はる]は 桜[さくら]の 花[はな]が 咲[さ]きます。", romaji: "Hontou desu ne. Haru wa sakura no hana ga sakimasu.", id: "Benar sekali. Saat musim semi bunga sakura mekar.", audio: "ほんとうですね。はるはさくらのはながさきます。" },
          { speaker: "ティオ", gender: "male", jp: "秋[あき]は 葉[は]が 赤[あか]く なりますね。すごく きれいです。", romaji: "Aki wa ha ga akaku narimasu ne. Sugoku kirei desu.", id: "Saat musim gugur daun berubah merah ya. Cantik banget.", audio: "あきははがあかくなりますね。すごくきれいです。" },
          { speaker: "ほのか", gender: "female", jp: "冬[ふゆ]は とても 寒[さむ]く なります。北[きた]の ほうは 雪[ゆき]が 多[おお]いですよ。", romaji: "Fuyu wa totemo samuku narimasu. Kita no hou wa yuki ga ooi desu yo.", id: "Musim dingin menjadi sangat dingin. Di bagian utara banyak salju.", audio: "ふゆはとてもさむくなります。きたのほうはゆきがおおいですよ。" },
          { speaker: "ティオ", gender: "male", jp: "4つ 全部[ぜんぶ] 体験[たいけん]して みたいです！", romaji: "Yottsu zenbu taiken shite mitai desu!", id: "Saya ingin mencoba merasakan keempatnya!", audio: "よっつぜんぶたいけんしてみたいです！" }
        ]
      },
      {
        title: "桜[さくら]マップの アプリ — Musim Semi & Bunga Sakura",
        context: "Dina memeriksa aplikasi pemantau mekarnya sakura bersama ゆうた.",
        note: "Untuk kata sifat -i, ubah 〜い menjadi 〜く なります (暖[あたた]かく なります). Kata sifat -na memakai 〜に なります。",
        lines: [
          { speaker: "ディナ", gender: "female", jp: "ゆうたさん、3月[さんがつ]に なると 暖[あたた]かく なりますか。", romaji: "Yuuta-san, sangatsu ni naru to atatakaku narimasu ka.", id: "Yuta, kalau masuk bulan Maret apakah mulai hangat?", audio: "ゆうたさん、さんがつになるとあたたかくなりますか。" },
          { speaker: "ゆうた", gender: "male", jp: "はい、昼[ひる]は 暖[あたた]かく なりますよ。アプリで 桜[さくら]の 状況[じょうきょう]が 見[み]られます。", romaji: "Hai, hiru wa atatakaku narimasu yo. Apuri de sakura no joukyou ga miraremasu.", id: "Iya, siangnya menjadi hangat. Lewat aplikasi bisa melihat status mekarnya sakura.", audio: "はい、ひるはあたたかくなりますよ。あぷりでさくらのじょうきょうがみられます。" },
          { speaker: "ディナ", gender: "female", jp: "わあ、満開[まんかい]の 公園[こうえん]が すぐ 分[わ]かるんですね。", romaji: "Waa, mankai no kouen ga sugu wakaru n desu ne.", id: "Wah, taman yang sedang mekar penuh langsung ketahuan ya.", audio: "わあ、まんかいのこうえんがすぐわかるんですね。" },
          { speaker: "ゆうた", gender: "male", jp: "ええ、今度[こんど] みんな で お 花見[はなみ]に 行[い]きましょう。", romaji: "Ee, kondo minna de o-hanami ni ikimashou.", id: "Iya, nanti kita pergi hanami bersama-sama ya.", audio: "ええ、こんどみんなでおはなみにいきましょう。" },
          { speaker: "ディナ", gender: "female", jp: "いいですね！写真[しゃしん]を たくさん 撮[と]りたいです。", romaji: "Ii desu ne! Shashin o takusan toritai desu.", id: "Asyik! Saya mau ambil banyak foto.", audio: "いいですね！しゃしんをたくさんとりたいです。" }
        ]
      },
      {
        title: "夏[なつ]の 暑[あつ]さ — Musim Panas & Peringatan Heatstroke",
        context: "スマホ menerima peringatan panas ekstrem (熱中症[ねっちゅうしょう]警戒[けいかい]) di pertengahan Agustus.",
        note: "Di Jepang modern, notifikasi ponsel tentang 熱中症[ねっちゅうしょう] (heatstroke) sangat penting selama bulan Juli–September.",
        lines: [
          { speaker: "けんた", gender: "male", jp: "サリさん、スマホに 熱中症[ねっちゅうしょう]の アラートが 来[き]ましたよ。", romaji: "Sari-san, sumaho ni necchuushou no araato ga kimashita yo.", id: "Sari, ada peringatan heatstroke masuk ke ponsel nih.", audio: "さりさん、すまほにねっちゅうしょうのあらーとがきましたよ。" },
          { speaker: "サリ", gender: "female", jp: "本当[ほんとう]だ。日本[にほん]の 夏[なつ]は むし暑[あつ]いですね。", romaji: "Hontou da. Nihon no natsu wa mushiatsui desu ne.", id: "Benar juga. Musim panas Jepang panas dan lembap ya.", audio: "ほんとうだ。にほんのなつはむしあついですね。" },
          { speaker: "けんた", gender: "male", jp: "そうですね。水[みず]を こまめに 飲[の]んで くださいね。", romaji: "Sou desu ne. Mizu o komame ni nonde kudasai ne.", id: "Iya. Tolong rajin-rajin minum air ya.", audio: "そうですね。みずをこまめにのんでくださいね。" },
          { speaker: "サリ", gender: "female", jp: "はい、でも 夏[なつ]は 花火[はなび]大会[たいかい]が あるから 楽[たの]しみです。", romaji: "Hai, demo natsu wa hanabi taikai ga aru kara tanoshimi desu.", id: "Iya, tapi karena ada festival kembang api saya tetap menantikannya.", audio: "はい、でもなつははなびたいかいがあるからたのしみです。" },
          { speaker: "けんた", gender: "male", jp: "夜[よる]の 花火[はなび]は 涼[すず]しくて いいですよね。", romaji: "Yoru no hanabi wa suzushikute ii desu yo ne.", id: "Kembang api malam hari sejuk dan menyenangkan ya.", audio: "よるのはなびはすずしくていいですよね。" }
        ]
      },
      {
        title: "私[わたし]の 国[くに]の 季節[きせつ] — Membandingkan Musim",
        context: "Budi menjelaskan dua musim di Indonesia kepada めぐみ.",
        note: "雨季[うき] berarti musim hujan, dan 乾季[かんき] berarti musim kemarau.",
        lines: [
          { speaker: "めぐみ", gender: "female", jp: "ブディさんの 国[くに]には どんな 季節[きせつ]が ありますか。", romaji: "Budi-san no kuni ni wa donna kisetsu ga arimasu ka.", id: "Di negaranya Budi ada musim apa saja?", audio: "ぶでぃさんのくににはどんなきせつがありますか。" },
          { speaker: "ブディ", gender: "male", jp: "インドネシアは 2つ です。雨季[うき]と 乾季[かんき]が あります。", romaji: "Indoneshia wa futatsu desu. Uki to kanki ga arimasu.", id: "Indonesia ada dua. Ada musim hujan dan musim kemarau.", audio: "いんどねしあはふたつです。うきとかんきがあります。" },
          { speaker: "めぐみ", gender: "female", jp: "一年中[いちねんじゅう] 暑[あつ]いですか。", romaji: "Ichinenjuu atsui desu ka.", id: "Apakah panas sepanjang tahun?", audio: "いちねんじゅうあついですか。" },
          { speaker: "ブディ", gender: "male", jp: "はい、いつも 30度[さんじゅうど]ぐらいです。雪[ゆき]は 降[ふ]りません。", romaji: "Hai, itsumo sanjuudo gurai desu. Yuki wa furimasen.", id: "Iya, selalu sekitar 30 derajat. Tidak turun salju.", audio: "はい、いつもさんじゅうどぐらいです。ゆきはふりません。" },
          { speaker: "めぐみ", gender: "female", jp: "そうですか。だから 日本[にほん]の 冬[ふゆ]は 最初[さいしょ] 驚[おどろ]いたでしょうね。", romaji: "Sou desu ka. Dakara Nihon no fuyu wa saisho odoroita deshou ne.", id: "Begitu ya. Makanya musim dingin Jepang awalnya pasti bikin kaget ya.", audio: "そうですか。だからにほんのふゆはさいしょおどろいたでしょうね。" }
        ]
      },
      {
        title: "もみじの 景色[けしき]が きれい — Musim Favorit (Musim Gugur)",
        context: "Nisa dan かずや berbagi alasan memilih musim favorit.",
        note: "Akhiran 〜から ditempatkan setelah alasan (contoh: もみじが きれいですから).",
        lines: [
          { speaker: "かずや", gender: "male", jp: "ニサさんは 日本[にほん]の 季節[きせつ]で どれが 一番[いちばん] 好[す]きですか。", romaji: "Nisa-san wa Nihon no kisetsu de dore ga ichiban suki desu ka.", id: "Nisa paling suka musim apa di Jepang?", audio: "にささんはにほんのきせつでどれがいちばんすきですか。" },
          { speaker: "ニサ", gender: "female", jp: "秋[あき]が 一番[いちばん] 好[す]きです。", romaji: "Aki ga ichiban suki desu.", id: "Saya paling suka musim gugur.", audio: "あきがいちばんすきです。" },
          { speaker: "かずや", gender: "male", jp: "どうしてですか。", romaji: "Doushite desu ka.", id: "Kenapa begitu?", audio: "どうしてですか。" },
          { speaker: "ニサ", gender: "female", jp: "もみじの 景色[けしき]が きれいですから。あと、涼[すず]しくて 過[す]ごしやすいです。", romaji: "Momiji no keshiki ga kirei desu kara. Ato, suzushikute sugoshiyasui desu.", id: "Karena pemandangan daun merahnya indah. Selain itu sejuk dan nyaman.", audio: "もみじのけしきがきれいですから。あと、すずしくてすごしやすいです。" },
          { speaker: "かずや", gender: "male", jp: "なるほど！食[た]べ 物[もの]も おいしい 季節[きせつ]ですよね。", romaji: "Naruhodo! Tabemono mo oishii kisetsu desu yo ne.", id: "Pantas saja! Musim ketika makanan juga lezat ya.", audio: "なるほど！たべものもおいしいきせつですよね。" }
        ]
      },
      {
        title: "冬[ふゆ]が 好[す]きな 理由[りゆう] — Musim Dingin & Makanan Hangat",
        context: "Reza menjelaskan mengapa ia menyukai musim dingin meski udara dingin.",
        note: "Perhatikan perubahan 温[あたた]かい untuk benda/makanan vs 暖[あたた]かい untuk cuaca/ruangan.",
        lines: [
          { speaker: "えり", gender: "female", jp: "レザさんは 寒[さむ]い 冬[ふゆ]は 大丈夫[だいじょうぶ]ですか。", romaji: "Reza-san wa samui fuyu wa daijoubu desu ka.", id: "Reza tidak masalah dengan musim dingin yang dingin?", audio: "れざさんはさむいふゆはだいじょうぶですか。" },
          { speaker: "レザ", gender: "male", jp: "はい、実[じつ]は 冬[ふゆ]が 好[す]きです。", romaji: "Hai, jitsu wa fuyu ga suki desu.", id: "Iya, sebenarnya saya suka musim dingin.", audio: "はい、じつはふゆがすきです。" },
          { speaker: "えり", gender: "female", jp: "えっ、意外[いがい]ですね。どうしてですか。", romaji: "E, igai desu ne. Doushite desu ka.", id: "Wah, tak disangka ya. Kenapa?", audio: "えっ、いがいですね。どうしてですか。" },
          { speaker: "レザ", gender: "male", jp: "雪[ゆき]が きれいだからです。それに、温[あたた]かい なべが おいしいです。", romaji: "Yuki ga kirei da kara desu. Sore ni, atatakai nabe ga oishii desu.", id: "Karena saljunya indah. Selain itu, masakan nabe hangatnya enak.", audio: "ゆきがきれいだからです。それに、あたたかいなべがおいしいです。" },
          { speaker: "えり", gender: "female", jp: "わかります！冬[ふゆ]は イルミネーションも きれいですね。", romaji: "Wakarimasu! Fuyu wa irumineeshon mo kirei desu ne.", id: "Saya paham! Saat musim dingin lampu hias juga cantik ya.", audio: "わかります！ふゆはいるみねーしょんもきれいですね。" }
        ]
      }
    ],
    cards: [
      { title: "Perubahan Musim", jp: "冬[ふゆ]は とても 寒[さむ]く なります。", romaji: "Fuyu wa totemo samuku narimasu.", id: "Saat musim dingin menjadi sangat dingin.", audio: "ふゆはとてもさむくなります。" },
      { title: "Ciri Musim Semi", jp: "春[はる]は 桜[さくら]の 花[はな]が 咲[さ]きます。", romaji: "Haru wa sakura no hana ga sakimasu.", id: "Pada musim semi bunga sakura bermekaran.", audio: "はるはさくらのはながさきます。" },
      { title: "Musim Negara Asal", jp: "私[わたし]の 国[くに]は 雨季[うき]と 乾季[かんき]が あります。", romaji: "Watashi no kuni wa uki to kanki ga arimasu.", id: "Di negara saya ada musim hujan dan musim kemarau.", audio: "わたしのくにはうきとかんきがあります。" },
      { title: "Alasan Favorit", jp: "秋[あき]が 好[す]きです。もみじが きれいですから。", romaji: "Aki ga suki desu. Momiji ga kirei desu kara.", id: "Saya suka musim gugur. Karena daun merahnya indah.", audio: "あきがすきです。もみじがきれいですから。" }
    ],
    grammar: [
      {
        title: "A-く / Na-に / N-に なります",
        pattern: "寒[さむ]い → 寒[さむ]く なります / きれい → きれいに なります",
        explain: "Menyatakan perubahan suhu, warna daun, atau musim.",
        examples: [
          { jp: "11月[じゅういちがつ]に なると 涼[すず]しく なります。", romaji: "Juuichigatsu ni naru to suzushiku narimasu.", id: "Begitu masuk November udara menjadi sejuk." },
          { jp: "葉[は]が 赤[あか]や 黄色[きいろ]に なります。", romaji: "Ha ga aka ya kiiro ni narimasu.", id: "Daun-daun berubah menjadi merah dan kuning." },
          { jp: "町[まち]が きれいに なりました。", romaji: "Machi ga kirei ni narimashita.", id: "Kota menjadi indah." }
        ]
      },
      {
        title: "〜が 〜です (Ciri Musim)",
        pattern: "季節[きせつ] は + N が + A / V",
        explain: "Menjelaskan ciri khas yang menonjol dari suatu musim seperti bunga, salju, atau buah.",
        examples: [
          { jp: "春[はる]は 桜[さくら]の 花[はな]が 咲[さ]きます。", romaji: "Haru wa sakura no hana ga sakimasu.", id: "Saat musim semi bunga sakura mekar." },
          { jp: "夏[なつ]は 昼[ひる]が 長[なが]いです。", romaji: "Natsu wa hiru ga nagai desu.", id: "Saat musim panas waktu siang terasa panjang." }
        ]
      },
      {
        title: "〜から / 〜からです (Alasan)",
        pattern: "理由[りゆう] + から(です)",
        explain: "Menyatakan alasan memilih musim favorit secara sopan.",
        examples: [
          { jp: "涼[すず]しいですから、秋[あき]が 好[す]きです。", romaji: "Suzushii desu kara, aki ga suki desu.", id: "Karena sejuk, saya suka musim gugur." },
          { jp: "どうしてですか。— 雪[ゆき]が きれいですから。", romaji: "Doushite desu ka. — Yuki ga kirei desu kara.", id: "Kenapa? — Karena saljunya indah." }
        ]
      },
      {
        title: "一番[いちばん] 〜 (Paling)",
        pattern: "季節[きせつ] で どれが 一番[いちばん] 好[す]きですか",
        explain: "Digunakan saat memilih satu musim favorit dari tiga atau empat pilihan.",
        examples: [
          { jp: "春[はる]が 一番[いちばん] 好[す]きです。", romaji: "Haru ga ichiban suki desu.", id: "Saya paling suka musim semi." },
          { jp: "8月[はちがつ]が 一番[いちばん] 暑[あつ]いです。", romaji: "Hachigatsu ga ichiban atsui desu.", id: "Bulan Agustus adalah yang paling panas." }
        ]
      }
    ],
    tips: [
      {
        title: "Pelacak Sakura & Momiji di Aplikasi",
        body: "Di Jepang 2025–2026, peta mekarnya 桜[さくら] dan perubahan 紅葉[こうよう] diperbarui setiap hari di aplikasi cuaca dan wisata sehingga mudah memilih waktu terbaik berkunjung."
      },
      {
        title: "Waspada 梅雨[つゆ] & 熱中症[ねっちゅうしょう]",
        body: "Bulan Juni–Juli biasanya musim hujan (梅雨[つゆ]), lalu diikuti panas lembap tinggi. Biasakan melihat notifikasi peringatan 熱中症[ねっちゅうしょう] di ponsel dan siapkan botol air minum."
      },
      {
        title: "Pakaian Berlapis di Musim Pancaroba",
        body: "Saat musim gugur dan semi, siang bisa terasa hangat tetapi pagi dan malam dingin. Jaket tipis yang mudah dilepas sangat membantu."
      }
    ],
    quiz: [
      {
        prompt: "Ubah 寒[さむ]い menjadi pola 'menjadi dingin'!",
        audio: "さむくなります。",
        options: ["寒[さむ]いに なります", "寒[さむ]く なります", "寒[さむ]い なります", "寒[さむ]くて なります"],
        optionRomajis: ["samui ni narimasu", "samuku narimasu", "samui narimasu", "samukute narimasu"],
        answer: 1,
        explain: "Kata sifat berakhiran -i berubah menjadi 〜く sebelum なります。"
      },
      {
        prompt: "Arti dari 雨季[うき]と 乾季[かんき] adalah?",
        audio: "うきとかんき",
        options: ["Musim semi dan musim gugur", "Musim panas dan musim dingin", "Musim hujan dan musim kemarau", "Musim salju dan musim bunga"],
        optionRomajis: ["Musim semi dan musim gugur", "Musim panas dan musim dingin", "Musim hujan dan musim kemarau", "Musim salju dan musim bunga"],
        answer: 2,
        explain: "雨季[うき] adalah musim hujan, sedangkan 乾季[かんき] adalah musim kemarau."
      },
      {
        prompt: "Lengkapi: 春[はる]は 桜[さくら]の 花[はな]が（　）。",
        audio: "はるはさくらのはながさきます。",
        options: ["降[ふ]ります", "咲[さ]きます", "寒[さむ]く なります", "消[き]えます"],
        optionRomajis: ["furimasu", "sakimasu", "samuku narimasu", "kiemasu"],
        answer: 1,
        explain: "咲[さ]きます artinya mekar, dipakai untuk bunga seperti sakura."
      },
      {
        prompt: "Pertanyaan untuk 'Paling suka musim yang mana di Jepang?' adalah?",
        audio: "どれがいちばんすきですか。",
        options: ["どれが 一番[いちばん] 好[す]きですか。", "どこが 一番[いちばん] 好[す]きですか。", "だれが 一番[いちばん] 好[す]きですか。", "いつが 一番[いちばん] 好[す]きですか。"],
        optionRomajis: ["Dore ga ichiban suki desu ka.", "Doko ga ichiban suki desu ka.", "Dare ga ichiban suki desu ka.", "Itsu ga ichiban suki desu ka."],
        answer: 0,
        explain: "どれ digunakan untuk memilih satu dari tiga pilihan atau lebih."
      },
      {
        prompt: "Apa arti 熱中症[ねっちゅうしょう]のアラート?",
        audio: "ねっちゅうしょうのあらーと",
        options: ["Peringatan hujan es", "Peringatan gempa bumi", "Peringatan heatstroke / sengatan panas", "Peringatan bunga sakura rontok"],
        optionRomajis: ["Peringatan hujan es", "Peringatan gempa bumi", "Peringatan heatstroke / sengatan panas", "Peringatan bunga sakura rontok"],
        answer: 2,
        explain: "熱中症[ねっちゅうしょう] berarti gangguan akibat suhu panas tinggi (heatstroke)."
      },
      {
        prompt: "Kalimat alasan yang paling tepat setelah ditanya どうして 秋[あき]が 好[す]きですか adalah?",
        audio: "もみじがきれいですから。",
        options: ["もみじが きれいですが。", "もみじが きれいですから。", "もみじが きれいでした。", "もみじが きれいでしょう。"],
        optionRomajis: ["Momiji ga kirei desu ga.", "Momiji ga kirei desu kara.", "Momiji ga kirei deshita.", "Momiji ga kirei deshou."],
        answer: 1,
        explain: "Akhiran から dipakai untuk menyatakan alasan."
      }
    ]
  };

  /* =========================================================================
   * BAB 4 — Basa-basi & Prakiraan Cuaca (Can-do 11–13)
   * ========================================================================= */
  L[4] = {
    dialogs: [
      {
        title: "朝[あさ]から 暑[あつ]いですね — Sapaan Cuaca Pagi",
        context: "Dua pegawai saling menyapa saat tiba di depan kantor pada pagi musim panas.",
        note: "Membuka obrolan dengan cuaca + ね adalah cara paling umum membangun keakraban di Jepang.",
        lines: [
          { speaker: "さとう", gender: "male", jp: "おはようございます。朝[あさ]から 暑[あつ]いですね。", romaji: "Ohayou gozaimasu. Asa kara atsui desu ne.", id: "Selamat pagi. Dari pagi sudah panas ya.", audio: "おはようございます。あさからあついですね。" },
          { speaker: "フィトリ", gender: "female", jp: "おはよう ございます。本当[ほんとう]に 暑[あつ]いですね。", romaji: "Ohayou gozaimasu. Hontou ni atsui desu ne.", id: "Selamat pagi. Benar-benar panas ya.", audio: "おはようございます。ほんとうにあついですね。" },
          { speaker: "さとう", gender: "male", jp: "今日[きょう]は 35度[さんじゅうごど]に なる そうですよ。", romaji: "Kyou wa sanjuugodo ni naru sou desu yo.", id: "Katanya hari ini bakal mencapai 35 derajat.", audio: "きょうはさんじゅうごどになるそうですよ。" },
          { speaker: "フィトリ", gender: "female", jp: "うわあ、日傘[ひがさ]を 持[も]って 来[き]て よかったです。", romaji: "Uwaa, higasa o motte kite yokatta desu.", id: "Wah, untung saya bawa payung anti panas.", audio: "うわあ、ひがさをもってきてよかったです。" },
          { speaker: "さとう", gender: "male", jp: "冷[つめ]たい お 茶[ちゃ]でも 飲[の]んで、今日[きょう]も がんばりましょう。", romaji: "Tsumetai o-cha demo nonde, kyou mo ganbarimashou.", id: "Ayo minum teh dingin lalu semangat hari ini ya.", audio: "つめたいおちゃでものんで、きょうもがんばりましょう。" }
        ]
      },
      {
        title: "きのうは すごい 雨[あめ]でしたね — Mengomentari Cuaca Kemarin",
        context: "Hendri dan あきこ mengobrol di halte bus sambil membicarakan hujan deras kemarin malam.",
        note: "Untuk cuaca masa lalu yang sama-sama dialami, gunakan bentuk lampau 〜でしたね。",
        lines: [
          { speaker: "あきこ", gender: "female", jp: "ヘンドリさん、おはようございます。きのうは すごい 雨[あめ]でしたね。", romaji: "Hendori-san, ohayou gozaimasu. Kinou wa sugoi ame deshita ne.", id: "Hendri, selamat pagi. Kemarin hujannya deras sekali ya.", audio: "へんどりさん、おはようございます。きのうはすごいあめでしたね。" },
          { speaker: "ヘンドリ", gender: "male", jp: "はい、雷[かみなり]も 鳴[な]って びっくりしました。", romaji: "Hai, kaminari mo natte bikkuri shimashita.", id: "Iya, petirnya juga menggelegar bikin kaget.", audio: "はい、かみなりもなってびっくりしました。" },
          { speaker: "あきこ", gender: "female", jp: "大丈夫[だいじょうぶ]でしたか。ぬれませんでしたか。", romaji: "Daijoubu deshita ka. Nuremasen deshita ka.", id: "Tidak apa-apa? Tidak kebasahan?", audio: "だいじょうぶでしたか。ぬれませんでしたか。" },
          { speaker: "ヘンドリ", gender: "male", jp: "コンビニで 傘[かさ]を 買[か]いましたから、大丈夫[だいじょうぶ]でした。", romaji: "Konbini de kasa o kaimashita kara, daijoubu deshita.", id: "Karena saya beli payung di konbini, jadi aman.", audio: "こんびにでかさをかいましたから、だいじょうぶでした。" },
          { speaker: "あきこ", gender: "female", jp: "それは よかったです。今日[きょう]は 晴[は]れて 気持[きも]ちいい ですね。", romaji: "Sore wa yokatta desu. Kyou wa harete kimochiii desu ne.", id: "Syukurlah. Hari ini cerah dan terasa nyaman ya.", audio: "それはよかったです。きょうははれてきもちいいですね。" }
        ]
      },
      {
        title: "明日[あした]は 晴[は]れるでしょう — Menyimak Prakiraan Cuaca",
        context: "Wulan dan じゅん melihat video prakiraan cuaca pagi sebelum berangkat kerja.",
        note: "〜でしょう dipakai pada prakiraan cuaca untuk menyampaikan prediksi dengan nada sopan.",
        lines: [
          { speaker: "じゅん", gender: "male", jp: "今日[きょう]の 天気[てんき]、どうですか。", romaji: "Kyou no tenki, dou desu ka.", id: "Cuaca hari ini bagaimana?", audio: "きょうのてんき、どうですか。" },
          { speaker: "ウラン", gender: "female", jp: "午前[ごぜん]は くもりですが、夕方[ゆうがた]から 雨[あめ]が 降[ふ]るでしょう。", romaji: "Gozen wa kumori desu ga, yuugata kara ame ga furu deshou.", id: "Pagi berawan, tetapi mulai sore kemungkinan turun hujan.", audio: "ごぜんはくもりですが、ゆうがたからあめがふるでしょう。" },
          { speaker: "じゅん", gender: "male", jp: "そうですか。明日[あした]の 天気[てんき]は？", romaji: "Sou desu ka. Ashita no tenki wa?", id: "Begitu ya. Kalau cuaca besok?", audio: "そうですか。あしたのてんきは？" },
          { speaker: "ウラン", gender: "female", jp: "明日[あした]は 晴[は]れるでしょう。風[かぜ]も 弱[よわ]く なります。", romaji: "Ashita wa hareru deshou. Kaze mo yowaku narimasu.", id: "Besok diperkirakan cerah. Anginnya juga melemah.", audio: "あしたははれるでしょう。かぜもよわくなります。" },
          { speaker: "じゅん", gender: "male", jp: "よかった！今日[きょう]は 折[お]りたたみ傘[がさ]を 入[い]れて 行[い]きます。", romaji: "Yokatta! Kyou wa oritatamigasa o irete ikimasu.", id: "Syukurlah! Hari ini saya bawa payung lipat saja.", audio: "よかった！きょうはおりたたみがさをいれていきます。" }
        ]
      },
      {
        title: "雨雲[あまぐも]レーダーの 確認[かくにん] — Radar Hujan di Ponsel",
        context: "Dua teman mengecek aplikasi radar awan hujan sebelum keluar makan siang.",
        note: "かも しれません menandakan kemungkinan yang lebih rendah atau belum pasti dibandingkan でしょう。",
        lines: [
          { speaker: "りな", gender: "female", jp: "外[そと]、少[すこ]し 暗[くら]く なりましたね。", romaji: "Soto, sukoshi kuraku narimashita ne.", id: "Di luar agak mulai gelap ya.", audio: "そと、すこしくらくなりましたね。" },
          { speaker: "ようすけ", gender: "male", jp: "雨雲[あまぐも]レーダーを 見[み]て みましょう。", romaji: "Amagumo reedaa o mite mimashou.", id: "Ayo kita cek radar awan hujan.", audio: "あまぐもれーだーをみてみましょう。" },
          { speaker: "りな", gender: "female", jp: "どうですか。", romaji: "Dou desu ka.", id: "Bagaimana hasilnya?", audio: "どうですか。" },
          { speaker: "ようすけ", gender: "male", jp: "あと 20分[にじゅっぷん]で 降[ふ]るかも しれません。", romaji: "Ato nijuppun de furu kamo shiremasen.", id: "Mungkin 20 menit lagi akan turun hujan.", audio: "あとにじゅっぷんでふるかもしれません。" },
          { speaker: "りな", gender: "female", jp: "じゃ、早[はや]めに 傘[かさ]を 持[も]って 昼[ひる]ごはんに 行[い]きましょう！", romaji: "Ja, hayame ni kasa o motte hirugohan ni ikimashou!", id: "Kalau begitu ayo cepat bawa payung lalu pergi makan siang!", audio: "じゃ、はやめにかさをもってひるごはんにいきましょう！" }
        ]
      },
      {
        title: "台風[たいふう]が 来[き]て ます — Membaca Postingan SNS",
        context: "Tania membaca unggahan pendek di media sosial tentang topan yang mendekat dan jadwal kereta.",
        note: "Di unggahan SNS, bentuk 来[き]て ます adalah bentuk santai dari 来[き]て います。",
        lines: [
          { speaker: "タニア", gender: "female", jp: "あ、SNS[えすえぬえす]に 「台風[たいふう]が 来[き]て ます」って 書[か]いて あります。", romaji: "A, SNS ni 'Taifuu ga kite masu' tte kaite arimasu.", id: "Eh, di SNS tertulis 'Topan sedang datang'.", audio: "あ、えすえぬえすにたいふうがきてます、ってかいてあります。" },
          { speaker: "なおき", gender: "male", jp: "電車[でんしゃ]の 情報[じょうほう]は 載[の]って いますか。", romaji: "Densha no jouhou wa notte imasu ka.", id: "Apakah info kereta juga tercantum?", audio: "でんしゃのじょうほうはのっていますか。" },
          { speaker: "タニア", gender: "female", jp: "ええ、午後[ごご]から 止[と]まるかも しれないって。", romaji: "Ee, gogo kara tomaru kamo shirenai tte.", id: "Iya, katanya mulai sore mungkin berhenti.", audio: "ええ、ごごからとまるかもしれないって。" },
          { speaker: "なおき", gender: "male", jp: "それは 大変[たいへん]だ。買[か]い 物[もの]は 今[いま]のうちに すませましょう。", romaji: "Sore wa taihen da. Kaimono wa ima no uchi ni sumasemashou.", id: "Wah repot ya. Ayo belanja mumpung sekarang.", audio: "それはたいへんだ。かいものはいまのうちにすませましょう。" },
          { speaker: "タニア", gender: "female", jp: "はい、公式[こうしき]アカウントの 続報[ぞくほう]も 見[み]て おきます。", romaji: "Hai, koushiki akaunto no zokuhou mo mite okimasu.", id: "Iya, saya pantau juga kabar lanjutan dari akun resminya.", audio: "はい、こうしきあかうんとのぞくほうもみておきます。" }
        ]
      },
      {
        title: "初雪[はつゆき]の 投稿[とうこう] — Unggahan Salju Pertama",
        context: "Bagus dan まい melihat foto salju pertama yang viral di lini masa media sosial.",
        note: "初雪[はつゆき] berarti salju pertama di musim dingin. Unggahan cuaca seperti ini sangat ramai di SNS Jepang.",
        lines: [
          { speaker: "バグス", gender: "male", jp: "まいさん、見[み]て ください！SNS[えすえぬえす]に 初雪[はつゆき]の 写真[しゃしん]が たくさん 出[で]て ます。", romaji: "Mai-san, mite kudasai! SNS ni hatsuyuki no shashin ga takusan dete masu.", id: "Mai, lihat deh! Di SNS banyak banget foto salju pertama bermunculan.", audio: "まいさん、みてください！えすえぬえすにはつゆきのしゃしんがたくさんでてます。" },
          { speaker: "まい", gender: "female", jp: "わあ、本当[ほんとう]ですね。北海道[ほっかいどう]の 投稿[とうこう]ですか。", romaji: "Waa, hontou desu ne. Hokkaidou no toukou desu ka.", id: "Wah benar sekali. Itu postingan dari Hokkaido?", audio: "わあ、ほんとうですね。ほっかいどうのとうこうですか。" },
          { speaker: "バグス", gender: "male", jp: "いいえ、長野[ながの]の 友達[ともだち]です。「今朝[けさ]は 氷点下[ひょうてんか]です」って 書[か]いて あります。", romaji: "Iie, Nagano no tomodachi desu. 'Kesa wa hyoutenka desu' tte kaite arimasu.", id: "Bukan, teman dari Nagano. Tertulis 'Pagi ini di bawah nol derajat'.", audio: "いいえ、ながののともだちです。けさはひょうてんかです、ってかいてあります。" },
          { speaker: "まい", gender: "female", jp: "うわあ、聞[き]くだけで 寒[さむ]く なりますね。", romaji: "Uwaa, kiku dake de samuku narimasu ne.", id: "Wah, dengar saja sudah terasa dingin ya.", audio: "うわあ、きくだけでさむくなりますね。" },
          { speaker: "バグス", gender: "male", jp: "明日[あした]は こちらでも コートが 必要[ひつよう]でしょうね。", romaji: "Ashita wa kochira de mo kooto ga hitsuyou deshou ne.", id: "Besok di sini juga pasti perlu mantel ya.", audio: "あしたはこちらでもこーとがひつようでしょうね。" }
        ]
      }
    ],
    cards: [
      { title: "Sapaan Cuaca", jp: "朝[あさ]から 暑[あつ]いですね。", romaji: "Asa kara atsui desu ne.", id: "Dari pagi sudah panas ya.", audio: "あさからあついですね。" },
      { title: "Komentar Cuaca Kemarin", jp: "きのうは すごい 雨[あめ]でしたね。", romaji: "Kinou wa sugoi ame deshita ne.", id: "Kemarin hujannya deras sekali ya.", audio: "きのうはすごいあめでしたね。" },
      { title: "Prakiraan Cuaca", jp: "明日[あした]は 晴[は]れるでしょう。", romaji: "Ashita wa hareru deshou.", id: "Besok diperkirakan akan cerah.", audio: "あしたははれるでしょう。" },
      { title: "Pesan Cuaca SNS", jp: "台風[たいふう]が 来[き]て います。気[き]を つけて ください。", romaji: "Taifuu ga kite imasu. Ki o tsukete kudasai.", id: "Topan sedang mendekat. Harap berhati-hati.", audio: "たいふうがきています。きをつけてください。" }
    ],
    grammar: [
      {
        title: "〜ですね / 〜でしたね",
        pattern: "A-い / N-です + ね (saat ini) · N-でした + ね (lampau)",
        explain: "Meminta persetujuan atau berbagi rasa atas cuaca yang sama-sama dirasakan saat ini maupun kemarin.",
        examples: [
          { jp: "今日[きょう]は いい 天気[てんき]ですね。", romaji: "Kyou wa ii tenki desu ne.", id: "Hari ini cuacanya bagus ya." },
          { jp: "きのうは 風[かぜ]が 強[つよ]かったですね。", romaji: "Kinou wa kaze ga tsuyokatta desu ne.", id: "Kemarin anginnya kencang ya." }
        ]
      },
      {
        title: "〜でしょう (Prakiraan)",
        pattern: "普通形[ふつうけい] + でしょう",
        explain: "Menyampaikan perkiraan cuaca atau situasi yang kemungkinan besar terjadi berdasarkan informasi berita/aplikasi.",
        examples: [
          { jp: "午後[ごご]は 雨[あめ]が 降[ふ]るでしょう。", romaji: "Gogo wa ame ga furu deshou.", id: "Siang sampai sore diperkirakan hujan." },
          { jp: "明日[あした]は 寒[さむ]いでしょう。", romaji: "Ashita wa samui deshou.", id: "Besok diperkirakan dingin." }
        ]
      },
      {
        title: "〜かも しれません",
        pattern: "普通形[ふつうけい] + かも しれません",
        explain: "Menyatakan kemungkinan yang belum pasti (sekitar setengah-setengah), seperti potensi hujan atau kereta terlambat.",
        examples: [
          { jp: "夕方[ゆうがた]、雪[ゆき]に なるかも しれません。", romaji: "Yuugata, yuki ni naru kamo shiremasen.", id: "Sore nanti mungkin berubah menjadi salju." },
          { jp: "電車[でんしゃ]が 遅[おく]れるかも しれません。", romaji: "Densha ga okureru kamo shiremasen.", id: "Kereta mungkin akan terlambat." }
        ]
      },
      {
        title: "〜って 書[か]いて あります",
        pattern: "「…」って 書[か]いて あります",
        explain: "Bentuk santai untuk mengutip isi tulisan singkat di media sosial atau papan pengumuman.",
        examples: [
          { jp: "SNS[えすえぬえす]に 「雨[あめ]が やみました」って 書[か]いて あります。", romaji: "SNS ni 'Ame ga yamimashita' tte kaite arimasu.", id: "Di SNS tertulis 'Hujannya sudah berhenti'." },
          { jp: "「傘[かさ]を 持[も]って 行[い]こう」って 書[か]いて あります。", romaji: "'Kasa o motte ikou' tte kaite arimasu.", id: "Tertulis 'Ayo bawa payung'." }
        ]
      }
    ],
    tips: [
      {
        title: "Notifikasi Radar Hujan & 緊急[きんきゅう]",
        body: "Aplikasi radar hujan memberi tahu kapan hujan mulai turun dalam hitungan menit, sangat membantu saat berjalan kaki dari stasiun ke rumah atau tempat kerja."
      },
      {
        title: "Cek Status Kereta Saat 台風[たいふう]",
        body: "Saat musim topan, selalu pantau aplikasi operator kereta atau akun resmi di SNS karena jadwal 運転[うんてん] 見合[みあ]わせ (penundaan sementara) diumumkan secara langsung."
      },
      {
        title: "Basa-basi Cuaca di Awal Hari",
        body: "Mengucapkan 暑[あつ]いですね atau 寒[さむ]く なりましたね setelah おはようございます adalah pembuka percakapan paling aman dan sopan dengan siapa pun."
      }
    ],
    quiz: [
      {
        prompt: "Kemarin turun hujan sangat deras. Basa-basi yang tepat saat bertemu rekan pagi ini adalah?",
        audio: "きのうはすごいあめでしたね。",
        options: ["きのうは すごい 雨[あめ]でしょう。", "きのうは すごい 雨[あめ]でしたね。", "明日[あした]は すごい 雨[あめ]でした。", "きのうは すごい 雨[あめ]ですか。"],
        optionRomajis: ["Kinou wa sugoi ame deshou.", "Kinou wa sugoi ame deshita ne.", "Ashita wa sugoi ame deshita.", "Kinou wa sugoi ame desu ka."],
        answer: 1,
        explain: "Gunakan bentuk lampau 〜でしたね untuk berbagi kesan cuaca kemarin."
      },
      {
        prompt: "Arti dari 午後[ごご]は 晴[は]れるでしょう adalah?",
        audio: "ごごははれるでしょう。",
        options: ["Siang hari pasti badai.", "Siang hari mungkin tidak cerah.", "Siang hari diperkirakan cerah.", "Kemarin siang sangat cerah."],
        optionRomajis: ["Siang hari pasti badai.", "Siang hari mungkin tidak cerah.", "Siang hari diperkirakan cerah.", "Kemarin siang sangat cerah."],
        answer: 2,
        explain: "晴[は]れる artinya cerah, dan でしょう menandakan prakiraan cuaca."
      },
      {
        prompt: "Kalimat yang artinya 'Kereta mungkin akan berhenti' adalah?",
        audio: "でんしゃがとまるかもしれません。",
        options: ["電車[でんしゃ]が 止[と]まります。", "電車[でんしゃ]が 止[と]まりません。", "電車[でんしゃ]が 止[と]まりました。", "電車[でんしゃ]が 止[と]まるかも しれません。"],
        optionRomajis: ["Densha ga tomarimasu.", "Densha ga tomarimasen.", "Densha ga tomarimashita.", "Densha ga tomaru kamo shiremasen."],
        answer: 3,
        explain: "〜かも しれません menyatakan kemungkinan yang belum pasti."
      },
      {
        prompt: "Kata 日本語[にほんご] untuk 'payung lipat' adalah?",
        audio: "おりたたみがさ",
        options: ["日傘[ひがさ]", "折[お]りたたみ傘[がさ]", "雨雲[あまぐも]", "初雪[はつゆき]"],
        optionRomajis: ["higasa", "oritatamigasa", "amagumo", "hatsuyuki"],
        answer: 1,
        explain: "折[お]りたたみ傘[がさ] adalah payung lipat yang praktis dibawa di tas."
      },
      {
        prompt: "Apa arti unggahan SNS: 台風[たいふう]が 来[き]て ます？",
        audio: "たいふうがきてます。",
        options: ["Topan sudah lama berlalu.", "Topan sedang mendekat/datang.", "Cuaca besok sangat cerah.", "Tidak akan ada angin kencang."],
        optionRomajis: ["Topan sudah lama berlalu.", "Topan sedang mendekat/datang.", "Cuaca besok sangat cerah.", "Tidak akan ada angin kencang."],
        answer: 1,
        explain: "来[き]て ます adalah bentuk lisan santai dari 来[き]て います。"
      },
      {
        prompt: "Apa arti 氷点下[ひょうてんか] dalam berita cuaca?",
        audio: "ひょうてんか",
        options: ["Suhu di atas 30 derajat", "Suhu di bawah 0 derajat", "Kelembapan sangat tinggi", "Cuaca berawan tebal"],
        optionRomajis: ["Suhu di atas 30 derajat", "Suhu di bawah 0 derajat", "Kelembapan sangat tinggi", "Cuaca berawan tebal"],
        answer: 1,
        explain: "氷点下[ひょうてんか] berarti suhu berada di bawah titik beku (di bawah 0°C)."
      }
    ]
  };

  /* =========================================================================
   * BAB 5 — Kesan Kota & Peta Wisata (Can-do 14–16)
   * ========================================================================= */
  L[5] = {
    dialogs: [
      {
        title: "とても にぎやかで 便利[べんり] — Kota Dekat Stasiun",
        context: "Yogi menceritakan kesan tinggal di kawasan barunya kepada ともこ.",
        note: "Saat menggabungkan dua kata sifat yang bernada sama, gunakan 〜で (kata sifat -na) atau 〜くて (kata sifat -i).",
        lines: [
          { speaker: "ともこ", gender: "female", jp: "ヨギさん、新[あたら]しい 町[まち]は どうですか。", romaji: "Yogi-san, atarashii machi wa dou desu ka.", id: "Yogi, kota tempat tinggal barunya bagaimana?", audio: "よぎさん、あたらしいまちはどうですか。" },
          { speaker: "ヨギ", gender: "male", jp: "とても にぎやかで 便利[べんり]です。", romaji: "Totemo nigiyaka de benri desu.", id: "Sangat ramai dan praktis.", audio: "とてもにぎやかでべんりです。" },
          { speaker: "ともこ", gender: "female", jp: "いい ところですね。どんな 店[みせ]が ありますか。", romaji: "Ii tokoro desu ne. Donna mise ga arimasu ka.", id: "Tempat yang bagus ya. Ada toko apa saja?", audio: "いいところですね。どんなみせがありますか。" },
          { speaker: "ヨギ", gender: "male", jp: "駅[えき]の 近[ちか]くに 24時間[にじゅうよじかん]の スーパーや クリニックが あります。", romaji: "Eki no chikaku ni nijuuyojikan no suupaa ya kurinikku ga arimasu.", id: "Di dekat stasiun ada supermarket 24 jam dan klinik.", audio: "えきのちかくににじゅうよじかんのすーぱーやくりにっくがあります。" },
          { speaker: "ともこ", gender: "female", jp: "それは 安心[あんしん]ですね！生活[せいかつ]しやすそうです。", romaji: "Sore wa anshin desu ne! Seikatsu shiyasusou desu.", id: "Menenangkan ya! Kelihatannya nyaman untuk ditinggali.", audio: "それはあんしんですね！せいかつしやすそうです。" }
        ]
      },
      {
        title: "静[しず]かだけど ちょっと 不便[ふべん] — Kota Kecil yang Nyaman",
        context: "Maya menceritakan kelebihan sekaligus kekurangan kotanya yang dikelilingi alam.",
        note: "Untuk menggabungkan sifat yang berlawanan (positif vs negatif), gunakan 〜けど atau 〜が。",
        lines: [
          { speaker: "はるき", gender: "male", jp: "マヤさんの 住[す]んで いる 町[まち]は どんな 町[まち]ですか。", romaji: "Maya-san no sunde iru machi wa donna machi desu ka.", id: "Kota tempat Maya tinggal itu kota yang seperti apa?", audio: "まやさんのすんでいるまちはどんなまちですか。" },
          { speaker: "マヤ", gender: "female", jp: "自然[しぜん]が 多[おお]くて 静[しず]かですよ。", romaji: "Shizen ga ookute shizuka desu yo.", id: "Alamnya banyak dan suasananya tenang.", audio: "しぜんがおおくてしずかですよ。" },
          { speaker: "はるき", gender: "male", jp: "買[か]い 物[もの]は 便利[べんり]ですか。", romaji: "Kaimono wa benri desu ka.", id: "Untuk belanja apakah praktis?", audio: "かいものはべんりですか。" },
          { speaker: "マヤ", gender: "female", jp: "うーん、場所[ばしょ]は 少[すこ]し 不便[ふべん]だけど、空気[くうき]が きれいです。", romaji: "Uun, basho wa sukoshi fuben da kedo, kuuki ga kirei desu.", id: "Hmm, lokasinya memang agak kurang praktis, tapi udaranya bersih.", audio: "うーん、ばしょはすこしふべんだけど、くうきがきれいです。" },
          { speaker: "はるき", gender: "male", jp: "自転車[じてんしゃ]が あれば、とても いい 町[まち]ですね。", romaji: "Jitensha ga areba, totemo ii machi desu ne.", id: "Kalau punya sepeda, pasti kota yang enak banget ya.", audio: "じてんしゃがあれば、とてもいいまちですね。" }
        ]
      },
      {
        title: "おすすめの カフェ — Bertanya Tempat Rekomendasi",
        context: "Rendra meminta rekomendasi tempat minum kopi di sekitar kota kepada れいこ.",
        note: "Frasa この 辺[へん]に おすすめの 〜は ありますか sangat berguna saat menjelajah kota baru.",
        lines: [
          { speaker: "レンドラ", gender: "male", jp: "れいこさん、この 辺[へん]に おすすめの カフェは ありますか。", romaji: "Reiko-san, kono hen ni osusume no kafe wa arimasu ka.", id: "Reiko, di sekitar sini ada rekomendasi kafe?", audio: "れいこさん、このへんにおすすめのかふぇはありますか。" },
          { speaker: "れいこ", gender: "female", jp: "川[かわ]の そばに 小[ちい]さい カフェが ありますよ。", romaji: "Kawa no soba ni chiisai kafe ga arimasu yo.", id: "Di pinggir sungai ada kafe kecil lho.", audio: "かわのそばにちいさいかふぇがありますよ。" },
          { speaker: "レンドラ", gender: "male", jp: "どんな お 店[みせ]ですか。", romaji: "Donna o-mise desu ka.", id: "Toko seperti apa?", audio: "どんなおみせですか。" },
          { speaker: "れいこ", gender: "female", jp: "静[しず]かで、パンケーキが おいしいです。Wi-Fi[わいふぁい]も あります。", romaji: "Shizuka de, pankeeki ga oishii desu. Wi-Fi mo arimasu.", id: "Tenang dan panekuknya enak. Ada Wi-Fi juga.", audio: "しずかで、ぱんけーきがおいしいです。わいふぁいもあります。" },
          { speaker: "レンドラ", gender: "male", jp: "最高[さいこう]ですね！週末[しゅうまつ]に 行[い]って みます。", romaji: "Saikou desu ne! Shuumatsu ni itte mimasu.", id: "Mantap sekali! Akhir pekan nanti saya coba ke sana.", audio: "さいこうですね！しゅうまつにいってみます。" }
        ]
      },
      {
        title: "夜景[やけい]が きれいな 場所[ばしょ] — Mencari Spot Jalan Santai",
        context: "Dua teman membahas tempat pemandangan malam yang bisa dijangkau dengan bus kota.",
        note: "Kata 遠[とお]い (jauh) berubah menjadi 遠[とお]く (keterangan) atau 遠[とお]いけど (kontras).",
        lines: [
          { speaker: "りん", gender: "female", jp: "今度[こんど]の 休[やす]みに 町[まち]の どこかへ 行[い]きたいんですが、おすすめは ありますか。", romaji: "Kondo no yasumi ni machi no dokoka e ikitai n desu ga, osusume wa arimasu ka.", id: "Liburan nanti saya mau jalan di kota, ada rekomendasi?", audio: "こんどのやすみにまちのどこかへいきたいんですが、おすすめはありますか。" },
          { speaker: "アグン", gender: "male", jp: "北[きた]の 展望台[てんぼうだい]は どうですか。", romaji: "Kita no tenboudai wa dou desu ka.", id: "Bagaimana kalau gardu pandang di utara?", audio: "きたのてんぼうだいはどうですか。" },
          { speaker: "りん", gender: "female", jp: "駅[えき]から 遠[とお]いですか。", romaji: "Eki kara tooi desu ka.", id: "Apakah jauh dari stasiun?", audio: "えきからとおいですか。" },
          { speaker: "アグン", gender: "male", jp: "少[すこ]し 遠[とお]いけど、バスが 15分[じゅうごふん]ごとに 出[で]て いますよ。", romaji: "Sukoshi tooi kedo, basu ga juugofungoto ni dete imasu yo.", id: "Agak jauh sih, tapi bus berangkat setiap 15 menit.", audio: "すこしとおいけど、ばすがじゅうごふんごとにでていますよ。" },
          { speaker: "りん", gender: "female", jp: "夕方[ゆうがた]から 行[い]ったら、夜景[やけい]が きれいそうですね！", romaji: "Yuugata kara ittara, yakei ga kirei sou desu ne!", id: "Kalau pergi mulai sore, pemandangan malamnya pasti indah ya!", audio: "ゆうがたからいったら、やけいがきれいそうですね！" }
        ]
      },
      {
        title: "QR[きゅーあーる]の タウンマップ — Membaca Peta Wisata Digital",
        context: "Siti memindai kode QR pada papan informasi stasiun untuk membuka peta kota interaktif.",
        note: "Banyak stasiun wisata di Jepang menyediakanタウンマップ digital multibahasa lewat kode QR.",
        lines: [
          { speaker: "シティ", gender: "female", jp: "あ、駅[えき]の 案内板[あんないばん]に タウンマップの QR[きゅーあーる]コードが あります。", romaji: "A, eki no annaiban ni taun mappu no QR koodo ga arimasu.", id: "Eh, di papan informasi stasiun ada kode QR peta kota.", audio: "あ、えきのあんないばんにたうんまっぷのきゅーあーるこーどがあります。" },
          { speaker: "けん", gender: "male", jp: "本当[ほんとう]だ。開[ひら]いて みましょう。", romaji: "Hontou da. Hiraite mimashou.", id: "Benar juga. Ayo kita buka.", audio: "ほんとうだ。ひらいてみましょう。" },
          { speaker: "シティ", gender: "female", jp: "北口[きたぐち]に 古[ふる]い お 寺[てら]と 公園[こうえん]が ありますね。", romaji: "Kitaguchi ni furui o-tera to kouen ga arimasu ne.", id: "Di pintu utara ada kuil tua dan taman ya.", audio: "きたぐちにふるいおてらとこうえんがありますね。" },
          { speaker: "けん", gender: "male", jp: "南口[みなみぐち]には 美術館[びじゅつかん]と お 菓子屋[かしや]さんがある みたいです。", romaji: "Minamiguchi ni wa bijutsukan to o-kashiyasan ga aru mitai desu.", id: "Di pintu selatan sepertinya ada museum seni dan toko kue.", audio: "みなみぐちにはびじゅつかんとおかしやさんがあるみたいです。" },
          { speaker: "シティ", gender: "female", jp: "まず 北口[きたぐち]で 写真[しゃしん]を 撮[と]ってから、南口[みなみぐち]に 行[い]きましょう。", romaji: "Mazu kitaguchi de shashin o totte kara, minamiguchi ni ikimashou.", id: "Pertama foto-foto di pintu utara, lalu kita ke pintu selatan.", audio: "まずきたぐちでしゃしんをとってから、みなみぐちにいきましょう。" }
        ]
      },
      {
        title: "定休日[ていきゅうび]を チェック — Memastikan Info di Peta",
        context: "Dua teman mengecek jam buka dan hari tutup rutin sebuah toko kue dari peta kota.",
        note: "定休日[ていきゅうび] berarti hari libur rutin toko, biasanya tertulis di peta wisata maupun aplikasi peta.",
        lines: [
          { speaker: "だいき", gender: "male", jp: "この パン屋[や]、マップで 星[ほし]が 4.6 で 人気[にんき]みたいですよ。", romaji: "Kono pan-ya, mappu de hoshi ga yontenroku de ninki mitai desu yo.", id: "Toko roti ini di peta bintangnya 4,6 sepertinya populer.", audio: "このぱんや、まっぷでほしがよんてんろくでにんきみたいですよ。" },
          { speaker: "エカ", gender: "female", jp: "今日[きょう]、開[あ]いて いますか。", romaji: "Kyou, aite imasu ka.", id: "Hari ini buka tidak ya?", audio: "きょう、あいていますか。" },
          { speaker: "だいき", gender: "male", jp: "ええと、定休日[ていきゅうび]は 月曜[げつよう]です。今日[きょう]は 水曜[すいよう]だから 大丈夫[だいじょうぶ]です。", romaji: "Eeto, teikyuubi wa getsuyou desu. Kyou wa suiyou dakara daijoubu desu.", id: "Hmm, libur rutinnya Senin. Hari ini Rabu jadi aman.", audio: "ええと、ていきゅうびはげつようです。きょうはすいようだからだいじょうぶです。" },
          { speaker: "エカ", gender: "female", jp: "何時[なんじ]まで 開[あ]いて いますか。", romaji: "Nanji made aite imasu ka.", id: "Buka sampai jam berapa?", audio: "なんじまであいていますか。" },
          { speaker: "だいき", gender: "male", jp: "夕方[ゆうがた]の 6時[ろくじ]まで です。歩[ある]いて 5分[ごふん]ぐらいですよ。", romaji: "Yuugata no rokuji made desu. Aruite gofun gurai desu yo.", id: "Sampai jam 6 sore. Jalan kaki sekitar 5 menit.", audio: "ゆうがたのろくじまでです。あるいてごふんぐらいですよ。" }
        ]
      }
    ],
    cards: [
      { title: "Kesan Positif", jp: "とても にぎやかで 便利[べんり]です。", romaji: "Totemo nigiyaka de benri desu.", id: "Sangat ramai dan praktis.", audio: "とてもにぎやかでべんりです。" },
      { title: "Kesan Kontras", jp: "場所[ばしょ]は 不便[ふべん]だけど、きれいですよ。", romaji: "Basho wa fuben da kedo, kirei desu yo.", id: "Lokasinya kurang praktis, tapi indah lho.", audio: "ばしょはふべんだけど、きれいですよ。" },
      { title: "Tanya Rekomendasi", jp: "この 辺[へん]に おすすめの 店[みせ]は ありますか。", romaji: "Kono hen ni osusume no mise wa arimasu ka.", id: "Di sekitar sini ada rekomendasi toko?", audio: "このへんにおすすめのみせはありますか。" },
      { title: "Info Peta Kota", jp: "駅[えき]の 北口[きたぐち]に 大[おお]きい 公園[こうえん]が あります。", romaji: "Eki no kitaguchi ni ookii kouen ga arimasu.", id: "Di pintu utara stasiun ada taman besar.", audio: "えきのきたぐちにおおきいこうえんがあります。" }
    ],
    grammar: [
      {
        title: "Na-で / A-くて (Menyambung Sifat Bernada Sama)",
        pattern: "にぎやかで 便利[べんり] / 広[ひろ]くて きれい",
        explain: "Menggabungkan dua kesan kota yang searah (sama-sama positif atau sama-sama negatif).",
        examples: [
          { jp: "この 町[まち]は 静[しず]かで 住[す]みやすいです。", romaji: "Kono machi wa shizuka de sumiyasui desu.", id: "Kota ini tenang dan nyaman ditinggali." },
          { jp: "部屋[へや]は 広[ひろ]くて 明[あか]るいです。", romaji: "Heya wa hirokute akarui desu.", id: "Kamarnya luas dan terang." },
          { jp: "道[みち]が 狭[せま]くて 暗[くら]いです。", romaji: "Michi ga semakute kurai desu.", id: "Jalannya sempit dan gelap." }
        ]
      },
      {
        title: "〜けど / 〜が (Menyambung Sifat Kontras)",
        pattern: "A-いけど / Na-だけど",
        explain: "Menggabungkan dua ciri kota yang saling bertolak belakang, misalnya ramai tetapi mahal, atau jauh tetapi tenang.",
        examples: [
          { jp: "便利[べんり]だけど、家賃[やちん]が 高[たか]いです。", romaji: "Benri da kedo, yachin ga takai desu.", id: "Praktis sih, tapi sewanya mahal." },
          { jp: "少[すこ]し 遠[とお]いですが、景色[けしき]が きれいです。", romaji: "Sukoshi tooi desu ga, keshiki ga kirei desu.", id: "Agak jauh, tetapi pemandangannya indah." }
        ]
      },
      {
        title: "おすすめの 〜",
        pattern: "場所[ばしょ] に おすすめの N は ありますか",
        explain: "Cara praktis meminta saran kafe, taman, atau tempat wisata kepada warga lokal.",
        examples: [
          { jp: "おすすめの ラーメン屋[や]は ありますか。", romaji: "Osusume no raamen-ya wa arimasu ka.", id: "Ada rekomendasi kedai ramen?" },
          { jp: "この 公園[こうえん]は 写真[しゃしん]に おすすめです。", romaji: "Kono kouen wa shashin ni osusume desu.", id: "Taman ini direkomendasikan untuk berfoto." }
        ]
      },
      {
        title: "〜に 〜が あります (Lokasi di Peta)",
        pattern: "出口[でぐち] / そば に 場所[ばしょ] が あります",
        explain: "Membaca atau menyebutkan letak fasilitas pada peta kota.",
        examples: [
          { jp: "南口[みなみぐち]に 美術館[びじゅつかん]が あります。", romaji: "Minamiguchi ni bijutsukan ga arimasu.", id: "Di pintu selatan ada museum seni." },
          { jp: "病院[びょういん]の 隣[となり]に 薬局[やっきょく]が あります。", romaji: "Byouin no tonari ni yakkyoku ga arimasu.", id: "Di sebelah rumah sakit ada apotek." }
        ]
      }
    ],
    tips: [
      {
        title: "Peta Kota QR di Papan Stasiun",
        body: "Di stasiun dan halte wisata Jepang 2025–2026, kode QR pada papan informasi membuka peta digital lengkap dengan rute jalan kaki dan informasi multibahasa."
      },
      {
        title: "Pintu Keluar Stasiun (北口[きたぐち]・南口[みなみぐち])",
        body: "Stasiun besar di Jepang memiliki pintu arah mata angin: 北口[きたぐち] (utara), 南口[みなみぐち] (selatan), 東口[ひがしぐち] (timur), 西口[にしぐち] (barat). Cek pintu keluar sebelum berjalan agar tidak memutar jauh."
      },
      {
        title: "Selalu Cek 定休日[ていきゅうび]",
        body: "Banyak toko kue lokal, kedai ramen, dan museum tutup di hari tertentu (sering Senin atau Selasa). Pastikan melihat tulisan 定休日[ていきゅうび] di peta atau aplikasi."
      }
    ],
    quiz: [
      {
        prompt: "Pilih sambungan yang tepat: この 町[まち]は にぎやか（　）便利[べんり]です。",
        audio: "このまちはにぎやかでべんりです。",
        options: ["くて", "で", "から", "けど"],
        optionRomajis: ["kute", "de", "kara", "kedo"],
        answer: 1,
        explain: "にぎやか adalah kata sifat -na, sehingga disambung dengan で untuk sifat bernada sama."
      },
      {
        prompt: "Kalimat yang benar untuk 'Agak tidak praktis, tapi tenang' adalah?",
        audio: "すこしふべんだけど、しずかです。",
        options: ["少[すこ]し 不便[ふべん]で、静[しず]かです。", "少[すこ]し 不便[ふべん]だけど、静[しず]かです。", "少[すこ]し 不便[ふべん]くて、静[しず]かです。", "少[すこ]し 不便[ふべん]だから、静[しず]かです。"],
        optionRomajis: ["Sukoshi fuben de, shizuka desu.", "Sukoshi fuben da kedo, shizuka desu.", "Sukoshi fubenkute, shizuka desu.", "Sukoshi fuben da kara, shizuka desu."],
        answer: 1,
        explain: "Sifat kontras negatif-positif dihubungkan dengan だけど atau ですが。"
      },
      {
        prompt: "Apa arti 定休日[ていきゅうび]は 月曜[げつよう]です？",
        audio: "ていきゅうびはげつようです。",
        options: ["Hari ini diskon besar.", "Hari libur rutinnya Senin.", "Buka khusus hari Senin.", "Tutup lebih awal setiap Jumat."],
        optionRomajis: ["Hari ini diskon besar.", "Hari libur rutinnya Senin.", "Buka khusus hari Senin.", "Tutup lebih awal setiap Jumat."],
        answer: 1,
        explain: "定休日[ていきゅうび] berarti hari tutup rutin setiap minggu."
      },
      {
        prompt: "Pertanyaan sopan untuk mencari rekomendasi kafe di sekitar sini adalah?",
        audio: "このへんにおすすめのかふぇはありますか。",
        options: ["この 辺[へん]に おすすめの カフェは ありますか。", "カフェは どう 行[い]きますか。", "ここは カフェですか。", "カフェが 好[す]きですか。"],
        optionRomajis: ["Kono hen ni osusume no kafe wa arimasu ka.", "Kafe wa dou ikimasu ka.", "Koko wa kafe desu ka.", "Kafe ga suki desu ka."],
        answer: 0,
        explain: "おすすめの 〜 berarti '~ yang direkomendasikan'."
      },
      {
        prompt: "Arti kata 南口[みなみぐち] pada peta stasiun adalah?",
        audio: "みなみぐち",
        options: ["Pintu Utara", "Pintu Timur", "Pintu Selatan", "Pintu Barat"],
        optionRomajis: ["Pintu Utara", "Pintu Timur", "Pintu Selatan", "Pintu Barat"],
        answer: 2,
        explain: "南[みなみ] artinya selatan, 口[ぐち] artinya pintu keluar/masuk."
      },
      {
        prompt: "Lengkapi: 駅[えき]から（　）5分[ごふん]ぐらいです。",
        audio: "えきからあるいてごふんぐらいです。",
        options: ["歩[ある]いて", "歩[ある]く", "歩[ある]きます", "歩[ある]いた"],
        optionRomajis: ["aruite", "aruku", "arukimasu", "aruita"],
        answer: 0,
        explain: "歩[ある]いて 5分[ごふん] berarti sekitar 5 menit berjalan kaki."
      }
    ]
  };

  /* =========================================================================
   * BAB 6 — Tanya & Beri Arah Jalan (Can-do 17–19)
   * ========================================================================= */
  L[6] = {
    dialogs: [
      {
        title: "バス 停[てい]は どこですか — Tanya Arah Langsung",
        context: "Ilham bertanya arah menuju halte bus kepada pejalan kaki di depan stasiun.",
        note: "Awali pertanyaan arah kepada orang asing dengan すみません、ちょっと いいですか atau すみません。",
        lines: [
          { speaker: "イルハム", gender: "male", jp: "すみません。バス 停[てい]は どこですか。", romaji: "Sumimasen. Basutei wa doko desu ka.", id: "Permisi. Halte busnya di mana ya?", audio: "すみません。ばすていはどこですか。" },
          { speaker: "たけし", gender: "male", jp: "バス 停[てい]ですね。この 道[みち]を まっすぐ 行[い]って ください。", romaji: "Basutei desu ne. Kono michi o massugu itte kudasai.", id: "Halte bus ya. Jalan lurus saja di jalan ini.", audio: "ばすていですね。このみちをまっすぐいってください。" },
          { speaker: "イルハム", gender: "male", jp: "はい、まっすぐ ですね。", romaji: "Hai, massugu desu ne.", id: "Baik, lurus saja ya.", audio: "はい、まっすぐですね。" },
          { speaker: "たけし", gender: "male", jp: "1つ目[め]の 信号[しんごう]を 右[みぎ]に 曲[ま]がると、左手[ひだりて]に あります。", romaji: "Hitotsume no shingou o migi ni magaru to, hidarite ni arimasu.", id: "Kalau belok kanan di lampu merah pertama, ada di sebelah kiri.", audio: "ひとつめのしんごうをみぎにまがると、ひだりてにあります。" },
          { speaker: "イルハム", gender: "male", jp: "ありがとう ございます！助[たす]かりました。", romaji: "Arigatou gozaimasu! Tasukarimashita.", id: "Terima kasih! Sangat terbantu.", audio: "ありがとうございます！たすかりました。" }
        ]
      },
      {
        title: "郵便局[ゆうびんきょく]は どう 行[い]ったら いい？ — Tanya Rute Lengkap",
        context: "Ayu menanyakan cara pergi ke kantor pos dari depan konbini.",
        note: "Pola 〜は どう 行[い]ったら いいですか meminta petunjuk rute secara jelas dan sopan.",
        lines: [
          { speaker: "アユ", gender: "female", jp: "すみません。郵便局[ゆうびんきょく]は どう 行[い]ったら いいですか。", romaji: "Sumimasen. Yuubinkyoku wa dou ittara ii desu ka.", id: "Permisi. Kalau ke kantor pos sebaiknya lewat mana ya?", audio: "すみません。ゆうびんきょくはどういったらいいですか。" },
          { speaker: "おばあさん", gender: "female", jp: "そこ の コンビニの 角[かど]を 左[ひだり]に 曲[ま]がって ください。", romaji: "Soko no konbini no kado o hidari ni magatte kudasai.", id: "Silakan belok kiri di sudut konbini situ.", audio: "そこのこんびにのかどをひだりにまがってください。" },
          { speaker: "アユ", gender: "female", jp: "はい。それから どのぐらいですか。", romaji: "Hai. Sorekara dono gurai desu ka.", id: "Baik. Setelah itu kira-kira berapa lama?", audio: "はい。それからどのぐらいですか。" },
          { speaker: "おばあさん", gender: "female", jp: "橋[はし]を 渡[わた]って すぐ です。歩[ある]いて 3分[さんぷん]ぐらいですよ。", romaji: "Hashi o watatte sugu desu. Aruite sanpun gurai desu yo.", id: "Langsung setelah menyeberangi jembatan. Jalan kaki sekitar 3 menit.", audio: "はしをわたってすぐです。あるいてさんぷんぐらいですよ。" },
          { speaker: "アユ", gender: "female", jp: "よく 分[わ]かりました。ありがとう ございます！", romaji: "Yoku wakarimashita. Arigatou gozaimasu!", id: "Sangat jelas. Terima kasih banyak!", audio: "よくわかりました。ありがとうございます！" }
        ]
      },
      {
        title: "そちらに 行[い]きたいんですが… — Tanya Arah via Telepon",
        context: "Fajar menelepon kantor balai warga saat tersesat di dekat pintu timur stasiun.",
        note: "Saat bertanya arah lewat telepon, sebutkan patokan di sekitarmu agar staf bisa memandu dari titik yang tepat.",
        lines: [
          { speaker: "ファジャル", gender: "male", jp: "すみません、ファジャルです。今[いま] そちらに 行[い]きたいんですが、道[みち]に 迷[まよ]いました。", romaji: "Sumimasen, Fajaru desu. Ima sochira ni ikitai n desu ga, michi ni mayoimashita.", id: "Permisi, saya Fajar. Saya mau ke tempat Anda tapi tersesat.", audio: "すみません、ふぁじゃるです。いまそちらにいきたいんですが、みちにまよいました。" },
          { speaker: "受付[うけつけ]", gender: "female", jp: "お 電話[でんわ] ありがとう ございます。今[いま] どちらに いらっしゃいますか。", romaji: "O-denwa arigatou gozaimasu. Ima dochira ni irasshaimasu ka.", id: "Terima kasih sudah menelepon. Sekarang berada di mana?", audio: "おでんわありがとうございます。いまどちらにいらっしゃいますか。" },
          { speaker: "ファジャル", gender: "male", jp: "駅[えき]の 東口[ひがしぐち]の 前[まえ]に います。", romaji: "Eki no higashiguchi no mae ni imasu.", id: "Saya berada di depan pintu timur stasiun.", audio: "えきのひがしぐちのまえにいます。" },
          { speaker: "受付[うけつけ]", gender: "female", jp: "わかりました。大通[おおどお]りを まっすぐ 2分[にふん]ほど 歩[ある]いて ください。右[みぎ]に 白[しろ]い ビルが 見[み]えます。", romaji: "Wakarimashita. Oodoori o massugu nifun hodo aruite kudasai. Migi ni shiroi biru ga miemasu.", id: "Baik. Jalan lurus di jalan besar sekitar 2 menit. Di kanan terlihat gedung putih.", audio: "わかりました。おおどおりをまっすぐにふんほどあるいてください。みぎにしろいびるがみえます。" },
          { speaker: "ファジャル", gender: "male", jp: "はい、白[しろ]い ビルですね。その 2階[にかい]ですね。すぐ 行[い]きます！", romaji: "Hai, shiroi biru desu ne. Sono nikai desu ne. Sugu ikimasu!", id: "Baik, gedung putih ya. Lantai 2-nya ya. Saya segera ke sana!", audio: "はい、しろいびるですね。そのにかいですね。すぐいきます！" }
        ]
      },
      {
        title: "マップの ピンが ずれて いる — Telepon ke Klinik",
        context: "Novi menelepon klinik gigi karena lokasi pin di aplikasi peta ponsel agak meleset ke gang belakang.",
        note: "Saat pin GPS kurang tepat, tanyakan nama bangunan besar di sebelah atau lantai gedungnya.",
        lines: [
          { speaker: "ノビ", gender: "female", jp: "すみません、3時[さんじ]に 予約[よやく]した ノビですが、場所[ばしょ]が 分[わ]かりません。", romaji: "Sumimasen, sanji ni yoyaku shita Nobi desu ga, basho ga wakarimasen.", id: "Permisi, saya Novi yang reservasi jam 3, tapi tidak tahu tempatnya.", audio: "すみません、さんじによやくしたのびですが、ばしょがわかりません。" },
          { speaker: "スタッフ", gender: "male", jp: "お 電話[でんわ] ありがとう ございます。今[いま]、ドラッグストアは 見[み]えますか。", romaji: "O-denwa arigatou gozaimasu. Ima, doraggusutoa wa miemasu ka.", id: "Terima kasih sudah menelepon. Sekarang apakah terlihat toko obat?", audio: "おでんわありがとうございます。いま、どらっぐすとあはみえますか。" },
          { speaker: "ノビ", gender: "female", jp: "はい、目[め]の 前[まえ]に あります。", romaji: "Hai, me no mae ni arimasu.", id: "Iya, ada tepat di depan mata.", audio: "はい、めのまえにあります。" },
          { speaker: "スタッフ", gender: "male", jp: "では、その 隣[となり]の エレベーターで 3階[さんがい]に 上[あ]がって ください。", romaji: "Dewa, sono tonari no erebeetaa de sangai ni agatte kudasai.", id: "Kalau begitu, naik ke lantai 3 lewat lift di sebelahnya ya.", audio: "では、そのとなりのえれべーたーでさんがいにあがってください。" },
          { speaker: "ノビ", gender: "female", jp: "わかりました！アプリより ずっと 分[わ]かりやすいです。ありがとう ございます。", romaji: "Wakarimashita! Apuri yori zutto wakariyasui desu. Arigatou gozaimasu.", id: "Mengerti! Jauh lebih jelas daripada aplikasi. Terima kasih.", audio: "わかりました！あぷりよりずっとわかりやすいです。ありがとうございます。" }
        ]
      },
      {
        title: "車[くるま]の 中[なか]で 案内[あんない] — Menuntun ke Restoran",
        context: "Tania menumpang mobil temannya dan memberikan arahan jalan menuju restoran.",
        note: "Saat memandu pengemudi, sebutkan belokan sebelum persimpangan tiba (次[つぎ]の 信号[しんごう]、右[みぎ]です)。",
        lines: [
          { speaker: "かずま", gender: "male", jp: "タニアさん、レストランは この 道[みち]で いいですか。", romaji: "Tania-san, resutoran wa kono michi de ii desu ka.", id: "Tania, ke restoran lewat jalan ini benar?", audio: "たにあさん、れすとらんはこのみちでいいですか。" },
          { speaker: "タニア", gender: "female", jp: "はい、このまま まっすぐ 行[い]って ください。", romaji: "Hai, kono mama massugu itte kudasai.", id: "Iya, lurus saja terus seperti ini.", audio: "はい、このまままっすぐいってください。" },
          { speaker: "かずま", gender: "male", jp: "次[つぎ]の 信号[しんごう]は どう しますか。", romaji: "Tsugi no shingou wa dou shimasu ka.", id: "Di lampu merah berikutnya bagaimana?", audio: "つぎのしんごうはどうしますか。" },
          { speaker: "タニア", gender: "female", jp: "次[つぎ]の 信号[しんごう]を 左[ひだり]に 曲[ま]がって ください。", romaji: "Tsugi no shingou o hidari ni magatte kudasai.", id: "Belok kiri di lampu merah berikutnya.", audio: "つぎのしんごうをひだりにまがってください。" },
          { speaker: "かずま", gender: "male", jp: "オッケー。曲[ま]がって すぐ ですか。", romaji: "Okkee. Magatte sugu desu ka.", id: "Oke. Langsung setelah belok?", audio: "おっけー。まがってすぐですか。" },
          { speaker: "タニア", gender: "female", jp: "この 先[さき]に 白[しろ]くて 大[おお]きな 家[いえ]が あります。その 隣[となり]で 止[と]めて ください。", romaji: "Kono saki ni shirokute ookina ie ga arimasu. Sono tonari de tomete kudasai.", id: "Di depan nanti ada rumah besar warna putih. Berhenti di sebelahnya ya.", audio: "このさきにしろくておおきないえがあります。そのとなりでとめてください。" }
        ]
      },
      {
        title: "アパートまで あと 少[すこ]し — Patokan Bangunan di Mobil",
        context: "Aris diantar pulang naik mobil oleh rekan kerja dan menunjuk tempat parkir di depan apartemen.",
        note: "Frasa そこ で 止[と]めて ください atau もう 少[すこ]し 先[さき]です sangat praktis saat menumpang mobil atau taksi.",
        lines: [
          { speaker: "アリス", gender: "male", jp: "えっと、2つ目[め]の 角[かど]を 右[みぎ]に 曲[ま]がって ください。", romaji: "Etto, futatsume no kado o migi ni magatte kudasai.", id: "Hmm, silakan belok kanan di tikungan kedua.", audio: "えっと、ふたつめのかどをみぎにまがってください。" },
          { speaker: "ゆい", gender: "female", jp: "はい、ガソリンスタンドの ところ ですね。", romaji: "Hai, gasorinsutando no tokoro desu ne.", id: "Baik, di dekat pom bensin itu ya.", audio: "はい、がそりんすたんどのところですね。" },
          { speaker: "アリス", gender: "male", jp: "そうです！その 先[さき]に 小[ちい]さい 公園[こうえん]が あります。", romaji: "Sou desu! Sono saki ni chiisai kouen ga arimasu.", id: "Betul! Di depannya nanti ada taman kecil.", audio: "そうです！そのさきにちいさいこうえんがあります。" },
          { speaker: "ゆい", gender: "female", jp: "見[み]えました！アパートは どの 建物[たてもの]ですか。", romaji: "Miemashita! Apaato wa dono tatemono desu ka.", id: "Sudah terlihat! Apartemennya bangunan yang mana?", audio: "みえました！あぱーとはどのたてものですか。" },
          { speaker: "アリス", gender: "male", jp: "公園[こうえん]の 前[まえ]の 青[あお]い アパートです。あ、そこで 止[と]めて ください。ありがとう！", romaji: "Kouen no mae no aoi apaato desu. A, soko de tomete kudasai. Arigatou!", id: "Apartemen biru di depan taman. Oh, berhenti di situ saja. Terima kasih!", audio: "こうえんのまえのあおいあぱーとです。あ、そこでとめてください。ありがとう！" }
        ]
      }
    ],
    cards: [
      { title: "Tanya Cara Pergi", jp: "郵便局[ゆうびんきょく]は どう 行[い]ったら いいですか。", romaji: "Yuubinkyoku wa dou ittara ii desu ka.", id: "Bagaimana cara pergi ke kantor pos?", audio: "ゆうびんきょくはどういったらいいですか。" },
      { title: "Tanya Arah Telepon", jp: "そちらに 行[い]きたいんですが、道[みち]を 教[おし]えて もらえませんか。", romaji: "Sochira ni ikitai n desu ga, michi o oshiete moraemasen ka.", id: "Saya ingin ke tempat Anda, boleh minta petunjuk arah?", audio: "そちらにいきたいんですが、みちをおしえてもらえませんか。" },
      { title: "Arahan Belok", jp: "2つ目[め]の 信号[しんごう]を 右[みぎ]に 曲[ま]がって ください。", romaji: "Futatsume no shingou o migi ni magatte kudasai.", id: "Silakan belok kanan di lampu merah kedua.", audio: "ふたつめのしんごうをみぎにまがってください。" },
      { title: "Patokan di Mobil", jp: "この 先[さき]に 白[しろ]くて 大[おお]きな 家[いえ]が あります。", romaji: "Kono saki ni shirokute ookina ie ga arimasu.", id: "Di depan sana ada rumah putih besar.", audio: "このさきにしろくておおきないえがあります。" }
    ],
    grammar: [
      {
        title: "〜は どう 行[い]ったら いいですか",
        pattern: "場所[ばしょ] は どう 行[い]ったら いいですか",
        explain: "Bentuk halus untuk menanyakan rute atau petunjuk arah menuju suatu tempat.",
        examples: [
          { jp: "駅[えき]は どう 行[い]ったら いいですか。", romaji: "Eki wa dou ittara ii desu ka.", id: "Bagaimana cara pergi ke stasiun?" },
          { jp: "美術館[びじゅつかん]は どう 行[い]ったら いいですか。", romaji: "Bijutsukan wa dou ittara ii desu ka.", id: "Kalau ke museum seni lewat mana ya?" }
        ]
      },
      {
        title: "〜を まっすぐ / 〜に 曲[ま]がって ください",
        pattern: "道[みち] を まっすぐ 行[い]く · 信号[しんごう] を 右[みぎ] に 曲[ま]がる",
        explain: "Partikel を dipakai bersama jalan, jembatan, atau lampu merah yang dilalui atau tempat berbelok.",
        examples: [
          { jp: "この 道[みち]を まっすぐ 行[い]って ください。", romaji: "Kono michi o massugu itte kudasai.", id: "Silakan jalan lurus di jalan ini." },
          { jp: "橋[はし]を 渡[わた]って、左[ひだり]に 曲[ま]がって ください。", romaji: "Hashi o watatte, hidari ni magatte kudasai.", id: "Seberangi jembatan lalu belok kiri." }
        ]
      },
      {
        title: "〜つ目[め]の 信号[しんごう] / 角[かど]",
        pattern: "1つ目[め] / 2つ目[め] / 3つ目[め] の + 信号[しんごう] / 角[かど]",
        explain: "Menghitung urutan persimpangan, tikungan, atau lampu merah dari posisi saat ini.",
        examples: [
          { jp: "1つ目[め]の 角[かど]を 左[ひだり]です。", romaji: "Hitotsume no kado o hidari desu.", id: "Belok kiri di sudut pertama." },
          { jp: "2つ目[め]の 信号[しんごう]の 右[みぎ]に あります。", romaji: "Futatsume no shingou no migi ni arimasu.", id: "Ada di sebelah kanan lampu merah kedua." }
        ]
      },
      {
        title: "この 先[さき]に / そこで 止[と]めて ください",
        pattern: "この 先[さき]に N が あります · そこで 止[と]めて ください",
        explain: "Sangat penting saat menumpang mobil teman atau taksi untuk menunjukkan patokan gedung dan tempat berhenti.",
        examples: [
          { jp: "この 先[さき]に 緑[みどり]の ビルが あります。", romaji: "Kono saki ni midori no biru ga arimasu.", id: "Di depan nanti ada gedung berwarna hijau." },
          { jp: "あ、コンビニの 前[まえ]で 止[と]めて ください。", romaji: "A, konbini no mae de tomete kudasai.", id: "Oh, tolong berhenti di depan konbini." }
        ]
      }
    ],
    tips: [
      {
        title: "Mengapa Kadang Pin GPS Kurang Tepat",
        body: "Di area padat seperti gedung bertingkat di Jepang, pintu masuk sering berada di sisi belakang atau lantai berbeda. Selalu pastikan patokan nama bangunan terdekat dan nomor lantai (例[れい]: 3階[さんがい])."
      },
      {
        title: "Membaca Alamat dengan Blok (丁目[ちょうめ])",
        body: "Alamat di Jepang ditulis dari besar ke kecil (kota → distrik → 丁目[ちょうめ] → blok → nomor bangunan), bukan berdasarkan nama jalan seperti di Indonesia."
      },
      {
        title: "Memberi Aba-aba Lebih Awal di Mobil",
        body: "Saat menjadi navigator, sampaikan belokan beberapa detik sebelum persimpangan agar pengemudi bisa pindah jalur dengan aman."
      }
    ],
    quiz: [
      {
        prompt: "Lengkapi arahan: 2つ目[め]の 信号[しんごう]（　）右[みぎ]に 曲[ま]がって ください。",
        audio: "ふたつめのしんごうをみぎにまがってください。",
        options: ["に", "で", "を", "へ"],
        optionRomajis: ["ni", "de", "o", "e"],
        answer: 2,
        explain: "Partikel を dipakai untuk menunjukkan titik/persimpangan tempat berbelok (曲[ま]がる)."
      },
      {
        prompt: "Kalimat paling sopan untuk bertanya arah ke kantor pos adalah?",
        audio: "ゆうびんきょくはどういったらいいですか。",
        options: ["郵便局[ゆうびんきょく]は どう 行[い]ったら いいですか。", "郵便局[ゆうびんきょく]は いつ 行[い]きますか。", "郵便局[ゆうびんきょく]は だれと 行[い]きますか。", "郵便局[ゆうびんきょく]は 何[なん]ですか。"],
        optionRomajis: ["Yuubinkyoku wa dou ittara ii desu ka.", "Yuubinkyoku wa itsu ikimasu ka.", "Yuubinkyoku wa dare to ikimasu ka.", "Yuubinkyoku wa nan desu ka."],
        answer: 0,
        explain: "どう 行[い]ったら いいですか adalah ungkapan baku untuk meminta petunjuk rute."
      },
      {
        prompt: "Arti dari 橋[はし]を 渡[わた]って すぐ です adalah?",
        audio: "はしをわたってすぐです。",
        options: ["Di bawah jembatan sebelah kanan.", "Jauh setelah jembatan.", "Langsung setelah menyeberangi jembatan.", "Sebelum sampai di jembatan."],
        optionRomajis: ["Di bawah jembatan sebelah kanan.", "Jauh setelah jembatan.", "Langsung setelah menyeberangi jembatan.", "Sebelum sampai di jembatan."],
        answer: 2,
        explain: "渡[わた]って berarti menyeberang, dan すぐ です artinya langsung berada di dekat situ."
      },
      {
        prompt: "Saat tersesat dan menelepon staf, apa arti 今[いま] どちらに いらっしゃいますか？",
        audio: "いまどちらにいらっしゃいますか。",
        options: ["Sekarang bersama siapa?", "Sekarang berada di mana?", "Sekarang jam berapa?", "Mau pesan apa?"],
        optionRomajis: ["Sekarang bersama siapa?", "Sekarang berada di mana?", "Sekarang jam berapa?", "Mau pesan apa?"],
        answer: 1,
        explain: "どちらに いらっしゃいますか adalah bentuk hormat untuk menanyakan lokasi Anda saat ini."
      },
      {
        prompt: "Kalimat yang digunakan saat ingin berhenti di depan konbini ketika naik mobil adalah?",
        audio: "こんびにのまえでとめてください。",
        options: ["コンビニの 前[まえ]で 止[と]めて ください。", "コンビニの 前[まえ]を 曲[ま]がって ください。", "コンビニの 前[まえ]を 渡[わた]って ください。", "コンビニの 前[まえ]に 戻[もど]って ください。"],
        optionRomajis: ["Konbini no mae de tomete kudasai.", "Konbini no mae o magatte kudasai.", "Konbini no mae o watatte kudasai.", "Konbini no mae ni modotte kudasai."],
        answer: 0,
        explain: "止[と]めて ください artinya tolong hentikan (mobil)."
      },
      {
        prompt: "Arti dari この 先[さき]に 白[しろ]くて 大[おお]きな 家[いえ]が あります adalah?",
        audio: "このさきにしろくておおきないえがあります。",
        options: ["Di belakang ada rumah kecil putih.", "Di depan nanti ada rumah besar berwarna putih.", "Di kanan ada gedung tinggi hitam.", "Di dekat sini tidak ada rumah besar."],
        optionRomajis: ["Di belakang ada rumah kecil putih.", "Di depan nanti ada rumah besar berwarna putih.", "Di kanan ada gedung tinggi hitam.", "Di dekat sini tidak ada rumah besar."],
        answer: 1,
        explain: "この 先[さき] berarti lebih maju sedikit ke depan dari posisi sekarang."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
