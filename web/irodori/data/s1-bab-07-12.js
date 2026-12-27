/* Irodori A2 Shokyuu 1 (初級 1) — Wave 2: Bab 7–12 (Can-do 20–42)
 * Konten orisinal berbahasa Indonesia dengan konteks Jepang modern 2025–2026.
 * Aturan ketat: 0 bare kanji (semua Kanji memakai 漢字[かな]), audio 100% Kana murni.
 */
(function (root) {
  "use strict";
  const L = ((root.MNN_IRODORI_A2_LESSONS = root.MNN_IRODORI_A2_LESSONS || { s1: {}, s2: {} }).s1 = root.MNN_IRODORI_A2_LESSONS.s1 || {});

  /* =========================================================================
   * BAB 7 — Janjian & Kabar Terlambat (Can-do 20–23)
   * ========================================================================= */
  L[7] = {
    dialogs: [
      {
        title: "何時[なんじ]に どこですか — Janjian Makan Malam",
        context: "Nadia dan けんじ memastikan waktu serta lokasi pertemuan di depan gerbang stasiun lewat telepon singkat.",
        note: "Saat mengonfirmasi janji temu, gabungkan 何時[なんじ]に (jam berapa) dan どこで (di mana). Akhiran 〜ね membantu memastikan kesepakatan bersama.",
        lines: [
          { speaker: "ナディア", gender: "female", jp: "けんじさん、明日[あした]の 晩[ばん]ごはん、何時[なんじ]に どこですか。", romaji: "Kenji-san, ashita no bangohan, nanji ni doko desu ka.", id: "Kenji, makan malam besok jam berapa dan di mana?", audio: "けんじさん、あしたのばんごはん、なんじにどこですか。" },
          { speaker: "けんじ", gender: "male", jp: "6時[ろくじ] 30分[さんじゅっぷん]に、新宿駅[しんじゅくえき]の 南口[みなみぐち]で いいですか。", romaji: "Rokuji sanjuppun ni, Shinjuku-eki no minamiguchi de ii desu ka.", id: "Bagaimana kalau jam 6.30 di Pintu Selatan Stasiun Shinjuku?", audio: "ろくじさんじゅっぷんに、しんじゅくえきのみなみぐちでいいですか。" },
          { speaker: "ナディア", gender: "female", jp: "はい、大丈夫[だいじょうぶ]です。改札[かいさつ]を 出[で]て すぐの ところですね。", romaji: "Hai, daijoubu desu. Kaisatsu o dete sugu no tokoro desu ne.", id: "Iya, bisa. Tempat yang tepat setelah keluar gerbang tiket, kan?", audio: "はい、だいじょうぶです。かいさつをでてすぐのところですね。" },
          { speaker: "けんじ", gender: "male", jp: "そうです。地図[ちず] アプリの ピンも 送[おく]って おきますね。", romaji: "Sou desu. Chizu apuri no pin mo okutte okimasu ne.", id: "Benar. Saya kirimkan juga pin lokasi di aplikasi peta ya.", audio: "そうです。ちずあぷりのぴんもおくっておきますね。" },
          { speaker: "ナディア", gender: "female", jp: "ありがとうございます。では、明日[あした] 6時[ろくじ] 30分[さんじゅっぷん]に 会[あ]いましょう。", romaji: "Arigatou gozaimasu. Dewa, ashita rokuji sanjuppun ni aimashou.", id: "Terima kasih. Kalau begitu, sampai jumpa besok jam 6.30.", audio: "ありがとうございます。では、あしたろくじさんじゅっぷんにあいましょう。" }
        ]
      },
      {
        title: "明日[あした]、何時[なんじ]に しますか — Atur Jadwal Nonton Film",
        context: "Bima dan あやか berdiskusi menentukan jam dan bioskop untuk menonton film akhir pekan.",
        note: "Pola 〜に しますか dipakai untuk mengusulkan pilihan waktu atau tempat, sementara 〜は どうですか membuka alternatif baru.",
        lines: [
          { speaker: "あやか", gender: "female", jp: "ビマさん、土曜日[どようび]の 映画[えいが]、何時[なんじ]の 回[かい]に しますか。", romaji: "Bima-san, doyoubi no eiga, nanji no kai ni shimasu ka.", id: "Bima, film hari Sabtu mau pilih jadwal jam berapa?", audio: "びまさん、どようびのえいが、なんじのかいにしますか。" },
          { speaker: "ビマ", gender: "male", jp: "そうですね。午後[ごご] 2時[にじ]のは どうですか。", romaji: "Sou desu ne. Gogo niji no wa dou desu ka.", id: "Hmm. Bagaimana kalau yang jam 2 siang?", audio: "そうですね。ごごにじのはどうですか。" },
          { speaker: "あやか", gender: "female", jp: "いいですね。じゃあ、1時[いちじ] 30分[さんじゅっぷん]に 映画館[えいがかん]の ロビーに しましょうか。", romaji: "Ii desu ne. Jaa, ichiji sanjuppun ni eigakan no robii ni shimashou ka.", id: "Bagus. Kalau begitu, ketemu jam 1.30 di lobi bioskop saja ya?", audio: "いいですね。じゃあ、いちじさんじゅっぷんにえいがかんのろびーにしましょうか。" },
          { speaker: "ビマ", gender: "male", jp: "はい！チケットは アプリで 予約[よやく]して、QR[きゅーあーる]で 入[はい]れますよね。", romaji: "Hai! Chiketto wa apuri de yoyaku shite, QR de hairemasu yo ne.", id: "Iya! Tiketnya bisa dipesan lewat aplikasi dan masuk pakai kode QR, kan?", audio: "はい！ちけっとはあぷりでよやくして、きゅーあーるではいれますよね。" },
          { speaker: "あやか", gender: "female", jp: "ええ、私[わたし]が 2枚[にまい] 買[か]って おきますね。あとで メッセージで 送[おく]ります。", romaji: "Ee, watashi ga nimai katte okimasu ne. Ato de messeeji de okurimasu.", id: "Iya, saya belikan dua tiket ya. Nanti saya kirim lewat pesan.", audio: "ええ、わたしがにまいかっておきますね。あとでめっせーじでおくります。" },
          { speaker: "ビマ", gender: "male", jp: "助[たす]かります！払[はら]い 方[かた]は 当日[とうじつ] 会[あ]った ときに 相談[そうだん]しましょう。", romaji: "Tasukarimasu! Haraikata wa toujitsu atta toki ni soudan shimashou.", id: "Terima kasih banyak! Cara bayarnya kita bahas saat bertemu nanti ya.", audio: "たすかります！はらいかたはとうじつあったときにそうだんしましょう。" }
        ]
      },
      {
        title: "改札[かいさつ]の 前[まえ]で 待[ま]ち合[あ]わせ — Tentukan Titik Temu",
        context: "Rani dan たくや bingung mencari titik temu di stasiun transfer yang sangat besar dan ramai.",
        note: "Untuk stasiun besar di Jepang, sebutkan nama jalur (線[せん]), sisi pintu (東口[ひがしぐち]), dan patokan jelas seperti 改札[かいさつ] atau 柱[はしら].",
        lines: [
          { speaker: "たくや", gender: "male", jp: "渋谷駅[しぶやえき]は 広[ひろ]いですね。どこで 待[ま]ち合[あ]わせますか。", romaji: "Shibuya-eki wa hiroi desu ne. Doko de machiawasemasu ka.", id: "Stasiun Shibuya luas ya. Kita janjian di mana?", audio: "しぶやえきはひろいですね。どこでまちあわせますか。" },
          { speaker: "ラニ", gender: "female", jp: "JR[じぇーあーる]の ハチ公[こう] 改札[かいさつ]の 前[まえ]は どうですか。", romaji: "JR no Hachikou kaisatsu no mae wa dou desu ka.", id: "Bagaimana kalau di depan gerbang tiket Hachiko jalur JR?", audio: "じぇーあーるのはちこうかいさつのまえはどうですか。" },
          { speaker: "たくや", gender: "male", jp: "そこ、週末[しゅうまつ]は 人[ひと]が すごく 多[おお]いんですよね。", romaji: "Soko, shuumatsu wa hito ga sugoku ooi n desu yo ne.", id: "Di sana pas akhir pekan orangnya ramai sekali ya.", audio: "そこ、しゅうまつはひとがすごくおおいんですよね。" },
          { speaker: "ラニ", gender: "female", jp: "たしかに。じゃあ、1階[いっかい]の 本屋[ほんや]の 横[よこ]の カフェに しませんか。", romaji: "Tashika ni. Jaa, ikkai no honya no yoko no kafe ni shimasen ka.", id: "Benar juga. Kalau begitu, bagaimana kalau di kafe samping toko buku lantai 1?", audio: "たしかに。じゃあ、いっかいのほんやのよこのかふぇにしませんか。" },
          { speaker: "たくや", gender: "male", jp: "いいですね！分[わ]かりやすいです。席[せき]が あったら 座[すわ]って 待[ま]ちましょう。", romaji: "Ii desu ne! Wakariyasui desu. Seki ga attara suwatte machimashou.", id: "Bagus! Mudah ditemukan. Kalau ada kursi kosong kita tunggu sambil duduk ya.", audio: "いいですね！わかりやすいです。せきがあったらすわってまちましょう。" }
        ]
      },
      {
        title: "電車[でんしゃ]が 止[と]まりました — Membaca Kabar Gangguan Kereta",
        context: "Dimas menerima pesan chat dari さくら yang terlambat karena ada pemeriksaan keselamatan di jalur kereta.",
        note: "Di Jepang, 運行[うんこう] 情報[じょうほう] (info operasional kereta) biasanya langsung muncul di aplikasi ponsel dan situs operator saat terjadi 遅延[ちえん] (keterlambatan).",
        lines: [
          { speaker: "さくら", gender: "female", jp: "ごめん！乗[の]って いる 電車[でんしゃ]が 信号[しんごう]の 確認[かくにん]で 止[と]まりました。", romaji: "Gomen! Notte iru densha ga shingou no kakunin de tomarimashita.", id: "Maaf! Kereta yang saya naiki berhenti karena pemeriksaan sinyal.", audio: "ごめん！のっているでんしゃがしんごうのかくにんでとまりました。" },
          { speaker: "ディマス", gender: "male", jp: "えっ、大変[たいへん]ですね。もう 動[うご]きそうですか。", romaji: "E, taihen desu ne. Mou ugokisou desu ka.", id: "Wah, repot juga ya. Kira-kira sudah mau jalan?", audio: "えっ、たいへんですね。もううごきそうですか。" },
          { speaker: "さくら", gender: "female", jp: "アプリを 見[み]たら、あと 15分[じゅうごふん]ぐらい かかるそうです。", romaji: "Apuri o mitara, ato juugofun gurai kakaru sou desu.", id: "Saya cek di aplikasi, katanya masih perlu sekitar 15 menit lagi.", audio: "あぷりをみたら、あとじゅうごふんぐらいかかるそうです。" },
          { speaker: "ディマス", gender: "male", jp: "分[わ]かりました。僕[ぼく]は 先[さき]に 店[みせ]に 入[はい]って 待[ま]って いますね。", romaji: "Wakarimashita. Boku wa saki ni mise ni haitte matte imasu ne.", id: "Mengerti. Saya masuk ke restorannya duluan dan menunggu ya.", audio: "わかりました。ぼくはさきにみせにはいってまっていますね。" },
          { speaker: "さくら", gender: "female", jp: "ありがとう！動[うご]き 出[だ]したら、また 連絡[れんらく]します。", romaji: "Arigatou! Ugokidashitara, mata renraku shimasu.", id: "Terima kasih! Begitu jalan lagi, saya hubungi lagi.", audio: "ありがとう！うごきだしたら、またれんらくします。" }
        ]
      },
      {
        title: "道[みち]に 迷[まよ]って ちょっと 遅[おく]れます — Pesan Nyasar Keluar Stasiun",
        context: "Arif mengirim pesan suara singkat kepada みほ karena salah keluar pintu stasiun sehingga agak terlambat.",
        note: "Saat terlambat, sampaikan 3 poin cepat: permintaan maaf, alasan (〜て), dan perkiraan tiba (あと 〜分[ぷん]ぐらいで 着[つ]きます).",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "すみません、出口[でぐち]を まちがえて 道[みち]に 迷[まよ]って しまいました。", romaji: "Sumimasen, deguchi o machigaete michi ni mayotte shimaimashita.", id: "Maaf, saya salah pintu keluar jadi tersesat.", audio: "すみません、でぐちをまちがえてみちにまよってしまいました。" },
          { speaker: "みほ", gender: "female", jp: "大丈夫[だいじょうぶ]ですよ！今[いま]、どこに いますか。", romaji: "Daijoubu desu yo! Ima, doko ni imasu ka.", id: "Tidak apa-apa! Sekarang sedang di mana?", audio: "だいじょうぶですよ！いま、どこにいますか。" },
          { speaker: "アリフ", gender: "male", jp: "大[おお]きい 薬局[やっきょく]の 前[まえ]に います。あと 10分[じゅっぷん]ぐらい 遅[おく]れます。", romaji: "Ookii yakkyoku no mae ni imasu. Ato juppun gurai okuremasu.", id: "Saya di depan apotek besar. Akan terlambat sekitar 10 menit lagi.", audio: "おおきいやっきょくのまえにいます。あとじゅっぷんぐらいおくれます。" },
          { speaker: "みほ", gender: "female", jp: "了解[りょうかい]です。その 薬局[やっきょく]の 角[かど]を 右[みぎ]に 曲[ま]がって、まっすぐ 来[き]て ください。", romaji: "Ryoukai desu. Sono yakkyoku no kado o migi ni magatte, massugu kite kudasai.", id: "Siap. Belok kanan di sudut apotek itu, lalu jalan lurus ya.", audio: "りょうかいです。そのやっきょくのかどをみぎにまがって、まっすぐきてください。" },
          { speaker: "アリフ", gender: "male", jp: "分[わ]かりました！今[いま] すぐ 向[む]かいます。お 待[ま]たせして すみません。", romaji: "Wakarimashita! Ima sugu mukaimasu. O-matase shite sumimasen.", id: "Mengerti! Saya langsung menuju ke sana sekarang. Maaf membuat menunggu.", audio: "わかりました！いますぐむかいます。おまたせしてすみません。" }
        ]
      },
      {
        title: "バスが 渋滞[じゅうたい]で 30分[さんじゅっぷん] 遅[おく]れます — Kirim Pesan Terlambat",
        context: "Tari mengirim pesan di grup chat teman-temannya karena bus yang ia naiki terjebak macet saat hujan deras.",
        note: "Dalam grup chat (グループチャット), tulis ringkas: alasan macet (渋滞[じゅうたい]), perkiraan menit keterlambatan, dan kalimat 先[さき]に 始[はじ]めて いて ください agar teman tidak perlu menunggu lapar.",
        lines: [
          { speaker: "タリ", gender: "female", jp: "みなさん、すみません。雨[あめ]で バスが 混[こ]んで いて、30分[さんじゅっぷん]ぐらい 遅[おく]れます。", romaji: "Mina-san, sumimasen. Ame de basu ga konde ite, sanjuppun gurai okuremasu.", id: "Semuanya, maaf. Karena hujan busnya padat, saya terlambat sekitar 30 menit.", audio: "みなさん、すみません。あめでばすがこんでいて、さんじゅっぷんぐらいおくれます。" },
          { speaker: "ゆうた", gender: "male", jp: "雨[あめ]、すごいですもんね。気[き]を つけて 来[き]て ください。", romaji: "Ame, sugoi desu mon ne. Ki o tsukete kite kudasai.", id: "Hujannya memang deras ya. Hati-hati di jalan.", audio: "あめ、すごいですもんね。きをつけてきてください。" },
          { speaker: "タリ", gender: "female", jp: "ありがとう。先[さき]に 注文[ちゅうもん]して 始[はじ]めて いて ください。", romaji: "Arigatou. Saki ni chuumon shite hajimete ite kudasai.", id: "Terima kasih. Silakan pesan dan mulai duluan saja ya.", audio: "ありがとう。さきにちゅうもんしてはじめていてください。" },
          { speaker: "ゆうた", gender: "male", jp: "じゃあ、飲[の]み物[もの]だけ 先[さき]に 頼[たの]んで おきますね。", romaji: "Jaa, nomimono dake saki ni tanonde okimasu ne.", id: "Kalau begitu, kita pesan minumannya dulu ya.", audio: "じゃあ、のみものだけさきにたのんでおきますね。" },
          { speaker: "タリ", gender: "female", jp: "助[たす]かります！今[いま]、駅[えき]の 近[ちか]くの カフェまで 急[いそ]ぎます。", romaji: "Tasukarimasu! Ima, eki no chikaku no kafe made isogimasu.", id: "Membantu sekali! Sekarang saya buru-buru ke kafe dekat stasiun.", audio: "たすかります！いま、えきのちかくのかふぇまでいそぎます。" },
          { speaker: "ゆうた", gender: "male", jp: "焦[あせ]らなくて いいですよ。着[つ]いたら また 送[おく]って ください。", romaji: "Aseranakute ii desu yo. Tsuitara mata okutte kudasai.", id: "Tidak usah terburu-buru. Kalau sudah sampai kabari lagi ya.", audio: "あせらなくていいですよ。ついたらまたおくってください。" }
        ]
      }
    ],
    cards: [
      { title: "Tanya Waktu & Tempat", jp: "明日[あした]、何時[なんじ]に どこで 会[あ]いますか。", romaji: "Ashita, nanji ni doko de aimasu ka.", id: "Besok kita bertemu jam berapa dan di mana?", audio: "あした、なんじにどこであいますか。" },
      { title: "Usul Waktu Pertemuan", jp: "6時[ろくじ]に 駅[えき]の 南口[みなみぐち]で どうですか。", romaji: "Rokuji ni eki no minamiguchi de dou desu ka.", id: "Bagaimana kalau jam 6 di pintu selatan stasiun?", audio: "ろくじにえきのみなみぐちでどうですか。" },
      { title: "Kabar Delay Kereta", jp: "電車[でんしゃ]が 止[と]まって、15分[じゅうごふん]ぐらい 遅[おく]れます。", romaji: "Densha ga tomatte, juugofun gurai okuremasu.", id: "Kereta berhenti, jadi saya terlambat sekitar 15 menit.", audio: "でんしゃがとまって、じゅうごふんぐらいおくれます。" },
      { title: "Kabar Tersesat", jp: "道[みち]に 迷[まよ]って しまいました。あと 10分[じゅっぷん]で 着[つ]きます。", romaji: "Michi ni mayotte shimaimashita. Ato juppun de tsukimasu.", id: "Saya tersesat di jalan. 10 menit lagi saya sampai.", audio: "みちにまよってしまいました。あとじゅっぷんでつきます。" }
    ],
    grammar: [
      {
        title: "〜に します / 〜に しませんか",
        pattern: "時間[じかん]・場所[ばしょ] + に します",
        explain: "Dipakai untuk memutuskan atau mengusulkan pilihan waktu dan tempat pertemuan secara alami.",
        examples: [
          { jp: "今日[きょう]は 7時[しちじ]に しましょう。", romaji: "Kyou wa shichiji ni shimashou.", id: "Hari ini kita putuskan jam 7 ya." },
          { jp: "待[ま]ち合[あ]わせは 東口[ひがしぐち]の カフェに しませんか。", romaji: "Machiawase wa higashiguchi no kafe ni shimasen ka.", id: "Bagaimana kalau titik temunya di kafe pintu timur?" }
        ]
      },
      {
        title: "V-て、遅[おく]れます (Alasan Terlambat)",
        pattern: "原因[げんいん] V-て、遅[おく]れます",
        explain: "Menghubungkan sebab keterlambatan (tersesat, kereta berhenti, macet) dengan informasi akan datang terlambat.",
        examples: [
          { jp: "道[みち]に 迷[まよ]って、ちょっと 遅[おく]れます。", romaji: "Michi ni mayotte, chotto okuremasu.", id: "Karena tersesat, saya sedikit terlambat." },
          { jp: "電車[でんしゃ]が 止[と]まって、20分[にじゅっぷん] 遅[おく]れます。", romaji: "Densha ga tomatte, nijuppun okuremasu.", id: "Karena kereta berhenti, saya terlambat 20 menit." }
        ]
      },
      {
        title: "あと 〜分[ぷん]ぐらいで 着[つ]きます",
        pattern: "あと + 時間[じかん] + ぐらいで 着[つ]きます",
        explain: "Digunakan untuk memberitahukan sisa waktu perkiraan sampai tiba di lokasi pertemuan.",
        examples: [
          { jp: "あと 10分[じゅっぷん]ぐらいで 着[つ]きます。", romaji: "Ato juppun gurai de tsukimasu.", id: "Sekitar 10 menit lagi saya sampai." },
          { jp: "もうすぐ 駅[えき]です。あと 5分[ごふん]で 着[つ]きます。", romaji: "Mousugu eki desu. Ato gofun de tsukimasu.", id: "Sebentar lagi sampai stasiun. 5 menit lagi tiba." }
        ]
      },
      {
        title: "〜て しまいました (Rasa Menyesal)",
        pattern: "V-て しまいました",
        explain: "Menekankan bahwa sesuatu terjadi di luar dugaan disertai rasa menyesal, sangat umum saat salah pintu atau salah naik kereta.",
        examples: [
          { jp: "反対[はんたい]の 電車[でんしゃ]に 乗[の]って しまいました。", romaji: "Hantai no densha ni notte shimaimashita.", id: "Saya malah naik kereta arah sebaliknya." },
          { jp: "出口[でぐち]を まちがえて しまいました。", romaji: "Deguchi o machigaete shimaimashita.", id: "Saya malah salah memilih pintu keluar." }
        ]
      }
    ],
    tips: [
      {
        title: "Aplikasi Info Kereta & Surat Delay Digital",
        body: "Di Jepang 2025–2026, cek 運行[うんこう] 情報[じょうほう] lewat aplikasi peta atau aplikasi operator kereta sangat penting. Bila terlambat kerja atau kelas, 遅延[ちえん] 証明書[しょうめいしょ] (surat bukti keterlambatan) bisa diunduh langsung secara digital dari situs resmi."
      },
      {
        title: "Etika Janjian di Stasiun Besar",
        body: "Jangan hanya menulis 'di Stasiun Shinjuku'. Selalu sebutkan jalur (JR[じぇーあーる] atau 地下鉄[ちかてつ]), sisi pintu (南口[みなみぐち]・東口[ひがしぐち]), serta kirim pin lokasi dari 地図[ちず] アプリ agar mudah saling menemukan."
      },
      {
        title: "Kirim Kabar Lebih Awal Saat Akan Telat",
        body: "Di Jepang, ketepatan waktu sangat dihargai. Bahkan jika hanya terlambat 5分[ふん], segera kirim pesan chat begitu tahu akan telat agar lawan bicara bisa menyesuaikan diri di kafe atau masuk lebih dulu."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari 6時[ろくじ] 30分[さんじゅっぷん]に 南口[みなみぐち]で いいですか adalah?",
        audio: "ろくじさんじゅっぷんにみなみぐちでいいですか。",
        options: ["Bisa ketemu jam 6.30 di Pintu Selatan?", "Pintu Selatan tutup jam 6.30?", "Kereta jam 6.30 berhenti di Pintu Selatan?", "Pintu Selatan lebih dekat dari Pintu Utara?"],
        optionRomajis: ["Bisa ketemu jam 6.30 di Pintu Selatan?", "Pintu Selatan tutup jam 6.30?", "Kereta jam 6.30 berhenti di Pintu Selatan?", "Pintu Selatan lebih dekat dari Pintu Utara?"],
        answer: 0,
        explain: "〜で いいですか dipakai untuk meminta persetujuan waktu dan lokasi janji temu."
      },
      {
        prompt: "Ungkapan yang tepat untuk mengusulkan 'Bagaimana kalau jam 2 siang?' adalah?",
        audio: "ごごにじのはどうですか。",
        options: ["午後[ごご] 2時[にじ]のは どうですか。", "午後[ごご] 2時[にじ]に 遅[おく]れました。", "午後[ごご] 2時[にじ]から 寝[ね]ます。", "午後[ごご] 2時[にじ]は 遠[とお]いです。"],
        optionRomajis: ["Gogo niji no wa dou desu ka.", "Gogo niji ni okuremashita.", "Gogo niji kara nemasu.", "Gogo niji wa tooi desu."],
        answer: 0,
        explain: "〜は どうですか dipakai saat mengajukan usulan jadwal atau pilihan lain."
      },
      {
        prompt: "Anda menerima pesan: 電車[でんしゃ]が 止[と]まって、15分[じゅうごふん] 遅[おく]れます。Apa artinya?",
        audio: "でんしゃがとまって、じゅうごふんおくれます。",
        options: ["Kereta berangkat 15 menit lebih cepat.", "Kereta berhenti, jadi terlambat 15 menit.", "Saya menunggu kereta selama 15 menit.", "Stasiun berjarak 15 menit jalan kaki."],
        optionRomajis: ["Kereta berangkat 15 menit lebih cepat.", "Kereta berhenti, jadi terlambat 15 menit.", "Saya menunggu kereta selama 15 menit.", "Stasiun berjarak 15 menit jalan kaki."],
        answer: 1,
        explain: "止[と]まって berarti berhenti (sebagai alasan), dan 遅[おく]れます berarti terlambat."
      },
      {
        prompt: "Lengkapi kalimat: 道[みち]（　）迷[まよ]って しまいました。",
        audio: "みちにまよってしまいました。",
        options: ["を", "で", "に", "が"],
        optionRomajis: ["o", "de", "ni", "ga"],
        answer: 2,
        explain: "Ungkapan baku untuk tersesat di jalan adalah 道[みち]に 迷[まよ]う dengan partikel に."
      },
      {
        prompt: "Jika ingin berkata '10 menit lagi saya sampai', kalimat yang benar adalah?",
        audio: "あとじゅっぷんぐらいでつきます。",
        options: ["あと 10分[じゅっぷん]ぐらいで 着[つ]きます。", "さっき 10分[じゅっぷん] 寝[ね]ました。", "毎日[まいにち] 10分[じゅっぷん] 歩[ある]きます。", "10分[じゅっぷん] 前[まえ]に 買[か]いました。"],
        optionRomajis: ["Ato juppun gurai de tsukimasu.", "Sakki juppun nemashita.", "Mainichi juppun arukimasu.", "Juppun mae ni kaimashita."],
        answer: 0,
        explain: "あと 〜分[ぷん]ぐらいで 着[つ]きます menunjukkan estimasi sisa waktu tiba."
      },
      {
        prompt: "Teman Anda mengirim pesan minta maaf akan telat 30 menit. Balasan sopan & santai yang cocok adalah?",
        audio: "だいじょうぶですよ。さきにみせにはいってまっていますね。",
        options: ["もう 帰[かえ]って ください。", "大丈夫[だいじょうぶ]ですよ。先[さき]に 店[みせ]に 入[はい]って 待[ま]って いますね。", "遅[おく]れる 意味[いみ]が 分[わ]かりません。", "明日[あした]は 月曜日[げつようび]です。"],
        optionRomajis: ["Mou kaette kudasai.", "Daijoubu desu yo. Saki ni mise ni haitte matte imasu ne.", "Okureru imi ga wakarimasen.", "Ashita wa getsuyoubi desu."],
        answer: 1,
        explain: "大丈夫[だいじょうぶ]ですよ + 先[さき]に 待[ま]って いますね menenangkan teman yang sedang panik di perjalanan."
      }
    ]
  };

  /* =========================================================================
   * BAB 8 — Pengalaman, Ajakan & Kesan (Can-do 24–26)
   * ========================================================================= */
  L[8] = {
    dialogs: [
      {
        title: "もう 行[い]きましたか — Ajak ke Kedai Ramen Baru",
        context: "はるか bertanya apakah Dimas sudah mencoba kedai ramen halal baru dekat stasiun, lalu mengajaknya pergi bersama.",
        note: "Sebelum mengajak makan atau ke suatu tempat, gunakan もう 行[い]きましたか untuk mengecek pengalaman lawan bicara agar ajakan terasa lebih santai.",
        lines: [
          { speaker: "はるか", gender: "female", jp: "ディマスさん、駅前[えきまえ]に できた 新[あたら]しい ラーメン屋[や]、もう 行[い]きましたか。", romaji: "Dimasu-san, ekimae ni dekita atarashii raamen-ya, mou ikimashita ka.", id: "Dimas, sudah pergi ke kedai ramen baru di depan stasiun?", audio: "でぃますさん、えきまえにできたあたらしいらーめんや、もういきましたか。" },
          { speaker: "ディマス", gender: "male", jp: "いいえ、まだです。すごく 人気[にんき]らしいですね。", romaji: "Iie, mada desu. Sugoku ninki rashii desu ne.", id: "Belum. Katanya populer sekali ya.", audio: "いいえ、まだです。すごくにんきらしいですね。" },
          { speaker: "はるか", gender: "female", jp: "SNS[えすえぬえす]で 話題[わだい]ですよ。豚肉[ぶたにく]を 使[つか]わ ない スープも あるそうです。", romaji: "SNS de wadai desu yo. Butaniku o tsukawanai suupu mo aru sou desu.", id: "Lagi ramai di medsos lho. Katanya ada kuah tanpa daging babi juga.", audio: "えすえぬえすでわだいですよ。ぶたにくをつかわないすーぷもあるそうです。" },
          { speaker: "ディマス", gender: "male", jp: "へえ、いいですね！ぜひ 行[い]って みたいです。", romaji: "Hee, ii desu ne! Zehi itte mitai desu.", id: "Wah, bagus sekali! Saya ingin sekali mencobanya.", audio: "へえ、いいですね！ぜひいってみたいです。" },
          { speaker: "はるか", gender: "female", jp: "じゃあ、今度[こんど]の 金曜日[きんようび]、いっしょに どうですか。", romaji: "Jaa, kondo no kinyoubi, issho ni dou desu ka.", id: "Kalau begitu, Jumat depan bagaimana kalau pergi bareng?", audio: "じゃあ、こんどのきんようび、いっしょにどうですか。" },
          { speaker: "ディマス", gender: "male", jp: "いいですね！行[い]きましょう。モバイル 注文[ちゅうもん]みたいですね。", romaji: "Ii desu ne! Ikimashou. Mobairu chuumon mitai desu ne.", id: "Setuju! Ayo pergi. Sepertinya pemesanannya lewat ponsel ya.", audio: "いいですね！いきましょう。もばいるちゅうもんみたいですね。" }
        ]
      },
      {
        title: "野球[やきゅう]、した こと ありますか — Tanya Pengalaman & Ajak Nonton",
        context: "そうた bertanya apakah Arif pernah bermain atau menonton baseball langsung di stadion Jepang.",
        note: "Gunakan V-た こと ありますか untuk menanyakan pengalaman seumur hidup. Jawabannya はい、あります atau いいえ、一度[いちど]も ありません。",
        lines: [
          { speaker: "そうた", gender: "male", jp: "アリフさん、野球[やきゅう]、した こと ありますか。", romaji: "Arifu-san, yakyuu, shita koto arimasu ka.", id: "Arif, apakah pernah bermain baseball?", audio: "ありふさん、やきゅう、したことありますか。" },
          { speaker: "アリフ", gender: "male", jp: "いいえ、した ことは ありません。ルールも 少[すこ]しだけ 知[し]って います。", romaji: "Iie, shita koto wa arimasen. Ruuru mo sukoshi dake shitte imasu.", id: "Belum pernah. Aturannya juga tahu sedikit saja.", audio: "いいえ、したことはありません。るーるもすこしだけしっています。" },
          { speaker: "そうた", gender: "male", jp: "じゃあ、スタジアムで 見[み]た ことは ありますか。", romaji: "Jaa, sutajiamu de mita koto wa arimasu ka.", id: "Kalau begitu, pernah menonton di stadion?", audio: "じゃあ、すたじあむでみたことはありますか。" },
          { speaker: "アリフ", gender: "male", jp: "ありません。動画[どうが]で 見[み]た ことは ありますが、生[なま]は まだです。", romaji: "Arimasen. Douga de mita koto wa arimasu ga, nama wa mada desu.", id: "Belum. Kalau di video pernah lihat, tapi langsung belum.", audio: "ありません。どうがでみたことはありますが、なまはまだです。" },
          { speaker: "そうた", gender: "male", jp: "来週[らいしゅう]、チケットが 2枚[にまい] あるんですが、いっしょに 行[い]きませんか。", romaji: "Raishuu, chiketto ga nimai aru n desu ga, issho ni ikimasen ka.", id: "Minggu depan saya punya dua tiket, mau pergi bareng?", audio: "らいしゅう、ちけっとがにまいあるんですが、いっしょにいきませんか。" },
          { speaker: "アリフ", gender: "male", jp: "わあ、うれしいです！ぜひ お願[ねが]いします。", romaji: "Waa, ureshii desu! Zehi onegai shimasu.", id: "Wah, senang sekali! Saya mau ikut.", audio: "わあ、うれしいです！ぜひおねがいします。" }
        ]
      },
      {
        title: "デジタル アート 展[てん]に 興味[きょうみ] ありますか — Tiket QR Pameran",
        context: "Rani mengajak まい ke pameran seni digital akhir pekan yang sedang ramai dibahas di kota.",
        note: "Untuk acara modern dengan kuota harian, tiket hampir selalu memakai 事前[じぜん] 予約[よやく] (reservasi awal) dan QR[きゅーあーる] コード.",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "まいさん、アート 展[てん]とか 好[す]きですか。", romaji: "Mai-san, aato-ten toka suki desu ka.", id: "Mai, apakah suka pameran seni dan semacamnya?", audio: "まいさん、あーとてんとかすきですか。" },
          { speaker: "まい", gender: "female", jp: "はい、すごく 好[す]きです！何[なに]か おすすめが ありますか。", romaji: "Hai, sugoku suki desu! Nani ka osusume ga arimasu ka.", id: "Iya, suka sekali! Ada rekomendasi?", audio: "はい、すごくすきです！なにかおすすめがありますか。" },
          { speaker: "ラニ", gender: "female", jp: "港[みなと]の 近[ちか]くで、デジタル アートの イベントを やって いるんです。", romaji: "Minato no chikaku de, dejitaru aato no ibento o yatte iru n desu.", id: "Di dekat pelabuhan sedang ada acara seni digital.", audio: "みなとのちかくで、でじたるあーとのいべんとをやっているんです。" },
          { speaker: "まい", gender: "female", jp: "写真[しゃしん]も 撮[と]れますか。行[い]って みたいです！", romaji: "Shashin mo toremasu ka. Itte mitai desu!", id: "Boleh foto-foto juga? Saya mau sekali pergi!", audio: "しゃしんもとれますか。いってみたいです！" },
          { speaker: "ラニ", gender: "female", jp: "ええ、QR[きゅーあーる] チケットが 必要[ひつよう]なので、今日[きょう]のうちに 予約[よやく]しましょうか。", romaji: "Ee, QR chiketto ga hitsuyou na node, kyou no uchi ni yoyaku shimashou ka.", id: "Iya, perlu tiket QR, jadi kita pesan hari ini saja ya?", audio: "ええ、きゅーあーるちけっとがひつようなので、きょうのうちによやくしましょうか。" }
        ]
      },
      {
        title: "この あと、どう しますか — Rencana Lanjutan Setelah Makan",
        context: "Setelah makan siang bersama di pusat perbelanjaan, Bima dan さくら berdiskusi akan pergi ke mana berikutnya.",
        note: "Pertanyaan この あと、どう しますか sangat fleksibel saat sedang jalan bareng tanpa rencana kaku.",
        lines: [
          { speaker: "さくら", gender: "female", jp: "おなか いっぱいですね。この あと、どう しますか。", romaji: "Onaka ippai desu ne. Kono ato, dou shimasu ka.", id: "Kenyang sekali ya. Setelah ini kita mau ke mana?", audio: "おなかいっぱいですね。このあと、どうしますか。" },
          { speaker: "ビマ", gender: "male", jp: "まだ 時間[じかん]が ありますね。コーヒーでも 飲[の]みませんか。", romaji: "Mada jikan ga arimasu ne. Koohii demo nomimasen ka.", id: "Masih ada waktu ya. Bagaimana kalau minum kopi?", audio: "まだじかんがありますね。こーひーでものみませんか。" },
          { speaker: "さくら", gender: "female", jp: "いいですね。それとも、公園[こうえん]で 少[すこ]し 散歩[さんぽ] しますか。", romaji: "Ii desu ne. Soretomo, kouen de sukoshi sanpo shimasu ka.", id: "Bagus. Atau mau jalan santai sebentar di taman?", audio: "いいですね。それとも、こうえんですこしさんぽしますか。" },
          { speaker: "ビマ", gender: "male", jp: "今日[きょう]は 晴[は]れて いるし、テイクアウトして 公園[こうえん]で 飲[の]みましょう。", romaji: "Kyou wa harete iru shi, teikuauto shite kouen de nomimashou.", id: "Hari ini cerah, kita bungkus kopinya lalu minum di taman saja.", audio: "きょうははれているし、ていくあうとしてこうえんでのみましょう。" },
          { speaker: "さくら", gender: "female", jp: "わあ、最高[さいこう]の アイデアですね！抹茶[まっちゃ] ラテの 店[みせ]に 行[い]きましょう。", romaji: "Waa, saikou no aidea desu ne! Matcha rate no mise ni ikimashou.", id: "Wah, ide yang keren sekali! Ayo ke kedai matcha latte.", audio: "わあ、さいこうのあいであですね！まっちゃらてのみせにいきましょう。" }
        ]
      },
      {
        title: "祭[まつ]りの あとで — Cari Tempat Istirahat Setelah Festival",
        context: "Nadia dan れん selesai menikmati bazar makanan musim panas dengan pembayaran cashless.",
        note: "Pola 〜しようか atau 〜ませんか dipakai santai antara teman saat memutuskan pulang atau mampir ke tempat lain.",
        lines: [
          { speaker: "れん", gender: "male", jp: "たくさん 歩[ある]きましたね。次[つぎ]、何[なに]か したい こと ありますか。", romaji: "Takusan arukimashita ne. Tsugi, nani ka shitai koto arimasu ka.", id: "Kita sudah banyak jalan ya. Berikutnya ada yang ingin dilakukan?", audio: "たくさんあるきましたね。つぎ、なにかしたいことありますか。" },
          { speaker: "ナディア", gender: "female", jp: "足[あし]が ちょっと 疲[つか]れました。涼[すず]しい ところで 休[やす]みたいです。", romaji: "Ashi ga chotto tsukaremashita. Suzushii tokoro de yasumitai desu.", id: "Kaki agak lelah. Saya ingin istirahat di tempat yang sejuk.", audio: "あしがちょっとつかれました。すずしいところでやすみたいです。" },
          { speaker: "れん", gender: "male", jp: "駅[えき] ビルの 3階[さんがい]に フリー スペースが ありますよ。", romaji: "Eki biru no sangai ni furii supeesu ga arimasu yo.", id: "Di lantai 3 gedung stasiun ada area duduk gratis lho.", audio: "えきびるのさんがいにふりーすぺーすがありますよ。" },
          { speaker: "ナディア", gender: "female", jp: "いいですね。じゃあ、そこで 15分[じゅうごふん]ぐらい 休[やす]んでから 帰[かえ]りましょう。", romaji: "Ii desu ne. Jaa, soko de juugofun gurai yasunde kara kaerimashou.", id: "Bagus. Kalau begitu istirahat sekitar 15 menit di sana lalu pulang ya.", audio: "いいですね。じゃあ、そこでじゅうごふんぐらいやすんでからかえりましょう。" },
          { speaker: "れん", gender: "male", jp: "そうしましょう。今日[きょう]の 屋台[やたい]、全部[ぜんぶ] 電子[でんし] マネーが 使[つか]えて 便利[べんり]でしたね。", romaji: "Sou shimashou. Kyou no yatai, zenbu denshi manee ga tsukaete benri deshita ne.", id: "Ayo. Kedai festival hari ini semuanya bisa pakai uang elektronik, praktis ya.", audio: "そうしましょう。きょうのやたい、ぜんぶでんしまねーがつかえてべんりでしたね。" }
        ]
      },
      {
        title: "パンダが かわいかったです — Berbagi Kesan Acara",
        context: "Setelah berkunjung ke kebun binatang dan kafe pop-up bersama, Tari dan けんじ bertukar kesan sebelum berpisah di stasiun.",
        note: "Untuk menyampaikan kesan setelah acara selesai, gunakan bentuk lampau: かわいかったです、すごかったです、楽[たの]しかったです。",
        lines: [
          { speaker: "けんじ", gender: "male", jp: "タリさん、今日[きょう]の 動物園[どうぶつえん]、どうでしたか。", romaji: "Tari-san, kyou no doubutsuen, dou deshita ka.", id: "Tari, kebun binatang hari ini bagaimana menurutmu?", audio: "たりさん、きょうのどうぶつえん、どうでしたか。" },
          { speaker: "タリ", gender: "female", jp: "すごく 楽[たの]しかったです！特[とく]に パンダが とても かわいかったです。", romaji: "Sugoku tanoshikatta desu! Toku ni panda ga totemo kawaikatta desu.", id: "Menyenangkan sekali! Terutama pandanya sangat lucu.", audio: "すごくたのしかったです！とくにぱんだがとてもかわいかったです。" },
          { speaker: "けんじ", gender: "male", jp: "寝[ね]て いる 姿[すがた]、癒[いや]されましたよね。写真[しゃしん]も たくさん 撮[と]れましたか。", romaji: "Nete iru sugata, iyasaremashita yo ne. Shashin mo takusan toremashita ka.", id: "Pose tidurnya menenangkan sekali ya. Dapat banyak foto juga?", audio: "ねているすがた、いやされましたよね。しゃしんもたくさんとれましたか。" },
          { speaker: "タリ", gender: "female", jp: "はい！あとで グループ チャットに 共有[きょうゆう]しますね。", romaji: "Hai! Ato de guruupu chatto ni kyouyuu shimasu ne.", id: "Iya! Nanti saya bagikan di grup chat ya.", audio: "はい！あとでぐるーぷちゃっとにきょうゆうしますね。" },
          { speaker: "けんじ", gender: "male", jp: "ありがとうございます。僕[ぼく]も 水族館[すいぞくかん]に また いっしょに 行[い]きたいです。", romaji: "Arigatou gozaimasu. Boku mo suizokukan ni mata issho ni ikitai desu.", id: "Terima kasih. Saya juga ingin kapan-kapan pergi ke akuarium bareng lagi.", audio: "ありがとうございます。ぼくもすいぞくかんにまたいっしょにいきたいです。" },
          { speaker: "タリ", gender: "female", jp: "いいですね！今日[きょう]は 本当[ほんとう]に ありがとう。また 来月[らいげつ]！", romaji: "Ii desu ne! Kyou wa hontou ni arigatou. Mata raigetsu!", id: "Boleh sekali! Terima kasih banyak untuk hari ini. Sampai bulan depan!", audio: "いいですね！きょうはほんとうにありがとう。またらいげつ！" }
        ]
      }
    ],
    cards: [
      { title: "Tanya Pengalaman", jp: "野球[やきゅう]、した こと ありますか。", romaji: "Yakyuu, shita koto arimasu ka.", id: "Apakah Anda pernah bermain baseball?", audio: "やきゅう、したことありますか。" },
      { title: "Ajak ke Tempat Baru", jp: "新[あたら]しい カフェ、いっしょに どうですか。", romaji: "Atarashii kafe, issho ni dou desu ka.", id: "Bagaimana kalau pergi bareng ke kafe baru?", audio: "あたらしいかふぇ、いっしょにどうですか。" },
      { title: "Diskusi Langkah Berikut", jp: "この あと、どう しますか。", romaji: "Kono ato, dou shimasu ka.", id: "Setelah ini, kita mau melakukan apa?", audio: "このあと、どうしますか。" },
      { title: "Ungkapkan Kesan", jp: "とても 楽[たの]しかったです。また 行[い]きたいです。", romaji: "Totemo tanoshikatta desu. Mata ikitai desu.", id: "Sangat menyenangkan. Saya ingin pergi lagi.", audio: "とてもたのしかったです。またいきたいです。" }
    ],
    grammar: [
      {
        title: "V-た こと があります (Pengalaman)",
        pattern: "V-た + こと が あります / ありません",
        explain: "Menyatakan apakah seseorang pernah mengalami suatu aktivitas di masa lalu tanpa menyebut kapan persisnya.",
        examples: [
          { jp: "富士山[ふじさん]を 見[み]た こと があります。", romaji: "Fujisan o mita koto ga arimasu.", id: "Saya pernah melihat Gunung Fuji." },
          { jp: "まだ スキーを した ことが ありません。", romaji: "Mada sukii o shita koto ga arimasen.", id: "Saya belum pernah bermain ski." }
        ]
      },
      {
        title: "もう V-ましたか / いいえ、まだです",
        pattern: "もう V-ましたか → はい、もう / いいえ、まだです",
        explain: "Dipakai untuk bertanya apakah seseorang sudah pernah mencoba tempat/acara terbaru sebelum mengajaknya.",
        examples: [
          { jp: "もう あの 展覧会[てんらんかい]に 行[い]きましたか。", romaji: "Mou ano tenrankai ni ikimashita ka.", id: "Sudah pergi ke pameran itu?" },
          { jp: "いいえ、まだです。今度[こんど] いっしょに 行[い]きませんか。", romaji: "Iie, mada desu. Kondo issho ni ikimasen ka.", id: "Belum. Kapan-kapan mau pergi bareng?" }
        ]
      },
      {
        title: "この あと、どう しますか / 〜ませんか",
        pattern: "この あと、どう しますか → V-ませんか",
        explain: "Ungkapan utama untuk mendiskusikan rencana selanjutnya saat sedang berada di luar bersama teman.",
        examples: [
          { jp: "この あと、どう しますか。お茶[ちゃ]でも 飲[の]みませんか。", romaji: "Kono ato, dou shimasu ka. O-cha demo nomimasen ka.", id: "Setelah ini bagaimana? Mau minum teh atau semacamnya?" },
          { jp: "少[すこ]し 休[やす]んでから、駅[えき]へ 戻[もど]りましょう。", romaji: "Sukoshi yasunde kara, eki e modorimashou.", id: "Istirahat sebentar lalu kita kembali ke stasiun ya." }
        ]
      },
      {
        title: "Kesan Lampau: 〜かったです / 〜でした",
        pattern: "い-Adj(→かったです) / な-Adj(→でした)",
        explain: "Untuk menilai acara atau tempat yang baru saja dikunjungi bersama, selalu gunakan bentuk lampau.",
        examples: [
          { jp: "今日[きょう]の コンサート、本当[ほんとう]に すごかったです。", romaji: "Kyou no konsaato, hontou ni sugokatta desu.", id: "Konser hari ini benar-benar luar biasa." },
          { jp: "館内[かんない]が 静[しず]かで きれいでした。", romaji: "Kannai ga shizuka de kirei deshita.", id: "Bagian dalam gedungnya tenang dan indah." }
        ]
      }
    ],
    tips: [
      {
        title: "Tiket Digital QR & Reservasi Slot Waktu",
        body: "Museum, pameran seni digital, dan akuarium populer di Jepang 2025–2026 sering memakai sistem slot jam masuk dengan QR[きゅーあーる] チケット. Memesan sehari sebelumnya menghindari kehabisan kuota di lokasi."
      },
      {
        title: "Ajakan yang Tidak Memaksa",
        body: "Di Jepang, menggunakan 〜しませんか atau いっしょに どうですか memberi ruang nyaman bagi lawan bicara. Jika sedang sibuk, respons lembut seperti 今回[こんかい]はちょっと… atau また今度[こんど]ぜひ sering dipakai."
      },
      {
        title: "Pembayaran Cashless di Bazar & Festival",
        body: "Meski sebagian gerai festival tradisional masih meminta koin, mayoritas event pop-up dan bazar kota besar kini menerima 電子[でんし] マネー dan kode QR sehingga transaksi jauh lebih cepat."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari スキー、した こと ありますか adalah?",
        audio: "すきー、したことありますか。",
        options: ["Mau main ski besok?", "Apakah pernah bermain ski?", "Di mana tempat beli ski?", "Suka menonton ski?"],
        optionRomajis: ["Mau main ski besok?", "Apakah pernah bermain ski?", "Di mana tempat beli ski?", "Suka menonton ski?"],
        answer: 1,
        explain: "V-た こと ありますか dipakai untuk menanyakan pengalaman masa lalu."
      },
      {
        prompt: "Saat ditanya もう 新[あたら]しい 映画[えいが]を 見[み]ましたか, jawaban negatif yang alami adalah?",
        audio: "いいえ、まだです。",
        options: ["いいえ、まだです。", "いいえ、すきです。", "はい、きのうです。", "いいえ、ちかいです。"],
        optionRomajis: ["Iie, mada desu.", "Iie, suki desu.", "Hai, kinou desu.", "Iie, chikai desu."],
        answer: 0,
        explain: "Pertanyaan もう V-ましたか dijawab いいえ、まだです jika belum melakukannya."
      },
      {
        prompt: "Lengkapi kalimat: この あと、カフェで コーヒー（　）飲[の]みませんか。",
        audio: "このあと、かふぇでこーひーでものみませんか。",
        options: ["が", "に", "でも", "から"],
        optionRomajis: ["ga", "ni", "demo", "kara"],
        answer: 2,
        explain: "Partikel でも (semacam/misalnya) membuat ajakan terdengar lebih santai dan ringan."
      },
      {
        prompt: "Kalimat yang benar untuk menyampaikan kesan 'Pertunjukannya sangat menyenangkan' setelah acara selesai adalah?",
        audio: "とてもたのしかったです。",
        options: ["とても 楽[たの]しいです。", "とても 楽[たの]しかったです。", "とても 楽[たの]しく ありません。", "とても 楽[たの]しそうです。"],
        optionRomajis: ["Totemo tanoshii desu.", "Totemo tanoshikatta desu.", "Totemo tanoshiku arimasen.", "Totemo tanoshisou desu."],
        answer: 1,
        explain: "Kesan atas acara yang sudah selesai wajib menggunakan bentuk lampau 〜かったです."
      },
      {
        prompt: "Teman mengajak jalan lagi setelah makan siang: この あと、どう しますか。Maksudnya adalah?",
        audio: "このあと、どうしますか。",
        options: ["Makanannya mau dibungkus?", "Setelah ini mau melakukan apa?", "Besok kerja jam berapa?", "Berapa total tagihannya?"],
        optionRomajis: ["Makanannya mau dibungkus?", "Setelah ini mau melakukan apa?", "Besok kerja jam berapa?", "Berapa total tagihannya?"],
        answer: 1,
        explain: "この あと berarti setelah ini, どう しますか berarti bagaimana/mau melakukan apa."
      },
      {
        prompt: "Apa arti QR[きゅーあーる] チケットは 事前[じぜん] 予約[よやく]が 必要[ひつよう]です？",
        audio: "きゅーあーるちけっとはじぜんよやくがひつようです。",
        options: ["Tiket QR hanya bisa dibeli tunai.", "Tiket QR perlu reservasi lebih awal.", "Tiket QR tidak bisa dipakai akhir pekan.", "Tiket QR harus dicetak di rumah."],
        optionRomajis: ["Tiket QR hanya bisa dibeli tunai.", "Tiket QR perlu reservasi lebih awal.", "Tiket QR tidak bisa dipakai akhir pekan.", "Tiket QR harus dicetak di rumah."],
        answer: 1,
        explain: "事前[じぜん] 予約[よやく] berarti reservasi terlebih dahulu, dan 必要[ひつよう] berarti diperlukan."
      }
    ]
  };

  /* =========================================================================
   * BAB 9 — Belajar Jepang & Minta Bantu (Can-do 27–30)
   * ========================================================================= */
  L[9] = {
    dialogs: [
      {
        title: "どこで 日本語[にほんご]を 勉強[べんきょう]しましたか — Cerita Pengalaman Belajar",
        context: "みほ mengobrol dengan Bima tentang di mana dan bagaimana ia belajar bahasa Jepang sebelum pindah.",
        note: "Untuk menceritakan pengalaman belajar, sebutkan tempat/metode dengan で dan durasi dengan 〜ぐらい (kurang lebih).",
        lines: [
          { speaker: "みほ", gender: "female", jp: "ビマさん、日本語[にほんご]が 上手[じょうず]ですね。どこで 勉強[べんきょう]しましたか。", romaji: "Bima-san, Nihongo ga jouzu desu ne. Doko de benkyou shimashita ka.", id: "Bima, bahasa Jepangnya bagus ya. Belajar di mana?", audio: "びまさん、にほんごがじょうずですね。どこでべんきょうしましたか。" },
          { speaker: "ビマ", gender: "male", jp: "いいえ、まだまだです。国[くに]の 学校[がっこう]で 1年[いちねん]ぐらい 勉強[べんきょう]しました。", romaji: "Iie, madamada desu. Kuni no gakkou de ichinen gurai benkyou shimashita.", id: "Belum kok, masih kurang. Saya belajar sekitar 1 tahun di sekolah di negara asal.", audio: "いいえ、まだまだです。くにのがっこうでいちねんぐらいべんきょうしました。" },
          { speaker: "みほ", gender: "female", jp: "1年[いちねん]だけで こんなに 話[はな]せるんですか。すごいですね！", romaji: "Ichinen dake de konna ni hanaseru n desu ka. Sugoi desu ne!", id: "Hanya 1 tahun sudah bisa bicara seperti ini? Hebat sekali!", audio: "いちねんだけでこんなにはなせるんですか。すごいですね！" },
          { speaker: "ビマ", gender: "male", jp: "毎日[まいにち]、スマホの 単語[たんご] アプリと 短[みじか]い 動画[どうが]でも 練習[れんしゅう]して いました。", romaji: "Mainichi, sumaho no tango apuri to mijikai douga demo renshuu shite imashita.", id: "Setiap hari saya juga berlatih dengan aplikasi kosakata di ponsel dan video pendek.", audio: "まいにち、すまほのたんごあぷりとみじかいどうがでもれんしゅうしていました。" },
          { speaker: "みほ", gender: "female", jp: "コツコツ 続[つづ]けるのが 一番[いちばん] 大切[たいせつ]ですよね。", romaji: "Kotsukotsu tsuzukeru no ga ichiban taisetsu desu yo ne.", id: "Konsisten sedikit demi sedikit memang paling penting ya.", audio: "こつこつつづけるのがいちばんたいせつですよね。" }
        ]
      },
      {
        title: "会話[かいわ]は 得意[とくい]ですが… — Komentar Sisi Kuat & Sulit",
        context: "Nadia berbagi kesan tentang bagian bahasa Jepang yang terasa mudah dan yang masih sulit baginya.",
        note: "Pasangan kata 得意[とくい] (mahir/kuat) dan 苦手[にがて] (kurang mahir/agak sulit) sangat alami saat menilai kemampuan diri sendiri.",
        lines: [
          { speaker: "たなか", gender: "female", jp: "ナディアさん、日本語[にほんご]の 勉強[べんきょう]は どうですか。", romaji: "Nadia-san, Nihongo no benkyou wa dou desu ka.", id: "Nadia, bagaimana belajar bahasa Jepangnya?", audio: "なでぃあさん、にほんごのべんきょうはどうですか。" },
          { speaker: "ナディア", gender: "female", jp: "会話[かいわ]は けっこう 得意[とくい]ですが、漢字[かんじ]を 書[か]くのが 苦手[にがて]です。", romaji: "Kaiwa wa kekkou tokui desu ga, kanji o kaku no ga nigate desu.", id: "Percakapan lumayan mahir, tapi menulis kanji saya kurang bisa.", audio: "かいわはけっこうとくいですが、かんじをかくのがにがてです。" },
          { speaker: "たなか", gender: "female", jp: "わかります。今[いま]は パソコンや スマホが あるから、読[よ]めれば 十分[じゅうぶん]ですよ。", romaji: "Wakarimasu. Ima wa pasokon ya sumaho ga aru kara, yomereba juubun desu yo.", id: "Saya mengerti. Sekarang ada PC dan ponsel, jadi asal bisa membaca saja sudah cukup kok.", audio: "わかります。いまはぱそこんやすまほがあるから、よめればじゅうぶんですよ。" },
          { speaker: "ナディア", gender: "female", jp: "ほんとうですか。聞[き]き取[と]りも 速[はや]い ニュースは まだ むずかしいです。", romaji: "Hontou desu ka. Kikitori mo hayai nyuusu wa mada muzukashii desu.", id: "Benarkah? Menyimak berita yang cepat juga masih sulit bagi saya.", audio: "ほんとうですか。ききとりもはやいにゅーすはまだむずかしいです。" },
          { speaker: "たなか", gender: "female", jp: "「やさしい 日本語[にほんご]」の ニュースから 聞[き]くと いいですよ。", romaji: "'Yasashii Nihongo' no nyuusu kara kiku to ii desu yo.", id: "Sebaiknya mulai mendengarkan dari berita 'Yasashii Nihongo' (bahasa Jepang mudah).", audio: "やさしいにほんごのにゅーすからきくといいですよ。" }
        ]
      },
      {
        title: "日本語[にほんご]を チェックして もらえませんか — Minta Cek Pesan Kerja",
        context: "Arif meminta tolong rekan kerjanya けんじ untuk memeriksa kalimat email bahasa Jepang sebelum dikirim.",
        note: "V-て もらえませんか adalah permintaan bantuan yang sopan dan sangat cocok digunakan kepada rekan kerja atau teman.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "けんじさん、今[いま] 少[すこ]し いいですか。", romaji: "Kenji-san, ima sukoshi ii desu ka.", id: "Kenji, apakah sekarang ada waktu sebentar?", audio: "けんじさん、いますこしいいですか。" },
          { speaker: "けんじ", gender: "male", jp: "はい、大丈夫[だいじょうぶ]ですよ。どう しましたか。", romaji: "Hai, daijoubu desu yo. Dou shimashita ka.", id: "Iya, bisa kok. Ada apa?", audio: "はい、だいじょうぶですよ。どうしましたか。" },
          { speaker: "アリフ", gender: "male", jp: "お客様[きゃくさま]への メールを 書[か]いたんですが、日本語[にほんご]を チェックして もらえませんか。", romaji: "O-kyakusama e no meeru o kaita n desu ga, Nihongo o chekku shite moraemasen ka.", id: "Saya sudah menulis email untuk pelanggan, bisakah tolong cek bahasa Jepangnya?", audio: "おきゃくさまへのめーるをかいたんですが、にほんごをちぇっくしてもらえませんか。" },
          { speaker: "けんじ", gender: "male", jp: "もちろんです。あ、すごく 丁寧[ていねい]で 分[わ]かりやすいですよ！", romaji: "Mochiron desu. A, sugoku teinei de wakariyasui desu yo!", id: "Tentu. Wah, sudah sangat sopan dan mudah dipahami lho!", audio: "もちろんです。あ、すごくていねいでわかりやすいですよ！" },
          { speaker: "アリフ", gender: "male", jp: "本当[ほんとう]ですか。安心[あんしん]しました。", romaji: "Hontou desu ka. Anshin shimashita.", id: "Benarkah? Lega rasanya.", audio: "ほんとうですか。あんしんしました。" },
          { speaker: "けんじ", gender: "male", jp: "ここだけ 「お願[ねが]い いたします」に すると、もっと 良[よ]く なりますよ。", romaji: "Koko dake 'onegai itashimasu' ni suru to, motto yoku narimasu yo.", id: "Hanya bagian ini kalau diubah jadi 'onegai itashimasu', jadi makin bagus.", audio: "ここだけおねがいいたしますにすると、もっとよくなりますよ。" }
        ]
      },
      {
        title: "読[よ]み 方[かた]を 教[おし]えて もらえませんか — Tanya Cara Baca Kanji",
        context: "Rani kesulitan membaca pengumuman apartemen yang tidak memiliki furigana, lalu bertanya kepada さくら.",
        note: "Gunakan pola kata kerja bentuk -masu (buang ます) + 方[かた] untuk arti 'cara melakukan': 読[よ]み 方[かた] (cara baca), 書[か]き 方[かた] (cara tulis).",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "さくらさん、すみません。この 漢字[かんじ]の 読[よ]み 方[かた]を 教[おし]えて もらえませんか。", romaji: "Sakura-san, sumimasen. Kono kanji no yomikata o oshiete moraemasen ka.", id: "Sakura, maaf. Bisakah beritahu saya cara baca kanji ini?", audio: "さくらさん、すみません。このかんじのよみかたをおしえてもらえませんか。" },
          { speaker: "さくら", gender: "female", jp: "どれですか。ああ、これは 「燃[も]えない ごみ」と 読[よ]みます。", romaji: "Dore desu ka. Aa, kore wa 'moenai gomi' to yomimasu.", id: "Yang mana? Oh, ini dibaca 'moenai gomi' (sampah tidak terbakar).", audio: "どれですか。ああ、これはもえないごみとよみます。" },
          { speaker: "ラニ", gender: "female", jp: "「もえない ごみ」ですか。ふりがなを 書[か]いて もらえませんか。", romaji: "'Moenai gomi' desu ka. Furigana o kaite moraemasen ka.", id: "'Moenai gomi' ya. Bisakah tolong tuliskan furigananya?", audio: "もえないごみですか。ふりがなをかいてもらえませんか。" },
          { speaker: "さくら", gender: "female", jp: "はい、いいですよ。カメラの 翻訳[ほんやく] アプリで 撮[と]ると 便利[べんり]ですよ。", romaji: "Hai, ii desu yo. Kamera no honyaku apuri de toru to benri desu yo.", id: "Iya, boleh. Kalau difoto pakai aplikasi terjemahan kamera juga praktis lho.", audio: "はい、いいですよ。かめらのほんやくあぷりでとるとべんりですよ。" },
          { speaker: "ラニ", gender: "female", jp: "ありがとうございます！今度[こんど] やって みます。", romaji: "Arigatou gozaimasu! Kondo yatte mimasu.", id: "Terima kasih! Lain kali saya coba.", audio: "ありがとうございます！こんどやってみます。" }
        ]
      },
      {
        title: "もう 少[すこ]し ゆっくり 言[い]って もらえませんか — Minta Ulang dengan Pelan",
        context: "Tari tidak menangkap penjelasan cepat dari senior di tempat kerja sehingga meminta diulang dengan sopan.",
        note: "Jangan takut meminta diulang! Frasa もう 少[すこ]し ゆっくり dan もう 一度[いちど] membantu mencegah salah paham di tempat kerja.",
        lines: [
          { speaker: "たくや", gender: "male", jp: "タリさん、この 書類[しょるい]を 3階[さんがい]の 事務室[じむしつ]まで 届[とど]けて、担当[たんとう]の 人[ひと]に 渡[わた]して おいて。", romaji: "Tari-san, kono shorui o sangai no jimushitsu made todokete, tantou no hito ni watashite oite.", id: "Tari, tolong antar dokumen ini ke ruang kantor lantai 3 lalu serahkan ke penanggung jawabnya ya.", audio: "たりさん、このしょるいをさんがいのじむしつまでとどけて、たんとうのひとにわたしておいて。" },
          { speaker: "タリ", gender: "female", jp: "すみません、もう 少[すこ]し ゆっくり 言[い]って もらえませんか。", romaji: "Sumimasen, mou sukoshi yukkuri itte moraemasen ka.", id: "Maaf, bisakah mengatakannya sedikit lebih pelan?", audio: "すみません、もうすこしゆっくりいってもらえませんか。" },
          { speaker: "たくや", gender: "male", jp: "あ、ごめんね。3階[さんがい]の 事務室[じむしつ]に、この 書類[しょるい]を 持[も]って 行[い]って ください。", romaji: "A, gomen ne. Sangai no jimushitsu ni, kono shorui o motte itte kudasai.", id: "Oh, maaf ya. Tolong bawa dokumen ini ke ruang kantor lantai 3.", audio: "あ、ごめんね。さんがいのじむしつに、このしょるいをもっていってください。" },
          { speaker: "タリ", gender: "female", jp: "はい、3階[さんがい]ですね。だれに 渡[わた]しますか。", romaji: "Hai, sangai desu ne. Dare ni watashimasu ka.", id: "Baik, lantai 3 ya. Diserahkan kepada siapa?", audio: "はい、さんがいですね。だれにわたしますか。" },
          { speaker: "たくや", gender: "male", jp: "鈴木[すずき]さんに 渡[わた]して ください。いなければ 机[つくえ]に 置[お]いて いいよ。", romaji: "Suzuki-san ni watashite kudasai. Inakereba tsukue ni oite ii yo.", id: "Serahkan ke Suzuki. Kalau tidak ada, letakkan saja di mejanya.", audio: "すずきさんにわたしてください。いなければつくえにおいていいよ。" }
        ]
      },
      {
        title: "ネット 掲示板[けいじばん]の 勉強法[べんきょうほう] — Diskusi Tips Belajar Online",
        context: "Dimas dan れん membaca forum belajar bahasa Jepang online dan membahas metode latihan yang paling efektif.",
        note: "Di forum online (ネット 掲示板[けいじばん] / SNS[えすえぬえす]), frasa 〜と いいですよ dan 〜が おすすめです banyak dipakai untuk berbagi tips.",
        lines: [
          { speaker: "ディマス", gender: "male", jp: "れんさん、ネットの 掲示板[けいじばん]で いい 練習[れんしゅう]の 仕[し]方[かた]を 見[み]つけました。", romaji: "Ren-san, netto no keijiban de ii renshuu no shikata o mitsukemashita.", id: "Ren, saya menemukan cara latihan yang bagus di forum online.", audio: "れんさん、ねっとのけいじばんでいいれんしゅうのしかたをみつけました。" },
          { speaker: "れん", gender: "male", jp: "へえ、どんな 方法[ほうほう]ですか。", romaji: "Hee, donna houhou desu ka.", id: "Wah, metode seperti apa?", audio: "へえ、どんなほうほうですか。" },
          { speaker: "ディマス", gender: "male", jp: "毎日[まいにち] 10分[じゅっぷん]、ポッドキャストを 聞[き]きながら 声[こえ]に 出[だ]して まね するんです。", romaji: "Mainichi juppun, poddokyasuto o kikinagara koe ni dashite mane suru n desu.", id: "Setiap hari 10 menit, meniru suara sambil mendengarkan podcast.", audio: "まいにちじゅっぷん、ぽっどきゃすとをききながらこえにだしてまねするんです。" },
          { speaker: "れん", gender: "male", jp: "シャドーイングですね！発音[はつおん]も リズムも 良[よ]く なると 思[おも]います。", romaji: "Shadooingu desu ne! Hatsuon mo rizumu mo yoku naru to omoimasu.", id: "Shadowing ya! Pelafalan dan ritmenya pasti akan membaik.", audio: "しゃどーいんぐですね！はつおんもりずむもよくなるとおもいます。" },
          { speaker: "ディマス", gender: "male", jp: "コメントに「通勤[つうきん] 時間[じかん]に やると 続[つづ]く」って 書[か]いて ありました。", romaji: "Komento ni 'tsuukin jikan ni yaru to tsuzuku' tte kaite arimashita.", id: "Di komentar tertulis 'kalau dilakukan saat perjalanan kerja bisa konsisten'.", audio: "こめんとにつうきんじかんにやるとつづくってかいてありました。" },
          { speaker: "れん", gender: "male", jp: "僕[ぼく]も 通勤[つうきん]の ときに 聴[き]いて みようかな。リンクを 教[おし]えて ください！", romaji: "Boku mo tsuukin no toki ni kiite miyou ka na. Rinku o oshiete kudasai!", id: "Saya juga mau coba dengarkan saat berangkat kerja ah. Tolong bagi tautannya!", audio: "ぼくもつうきんのときにきいてみようかな。りんくをおしえてください！" }
        ]
      }
    ],
    cards: [
      { title: "Tanya Tempat Belajar", jp: "どこで 日本語[にほんご]を 勉強[べんきょう]しましたか。", romaji: "Doko de Nihongo o benkyou shimashita ka.", id: "Di mana Anda belajar bahasa Jepang?", audio: "どこでにほんごをべんきょうしましたか。" },
      { title: "Kuat & Lemah", jp: "会話[かいわ]は 得意[とくい]ですが、漢字[かんじ]は 苦手[にがて]です。", romaji: "Kaiwa wa tokui desu ga, kanji wa nigate desu.", id: "Percakapan mahir, tetapi kanji kurang mahir.", audio: "かいわはとくいですが、かんじはにがてです。" },
      { title: "Minta Cek Tulisan", jp: "この 日本語[にほんご]、チェックして もらえませんか。", romaji: "Kono Nihongo, chekku shite moraemasen ka.", id: "Bisakah tolong cek bahasa Jepang ini?", audio: "このにほんご、ちぇっくしてもらえませんか。" },
      { title: "Tanya Cara Baca", jp: "この 漢字[かんじ]の 読[よ]み 方[かた]を 教[おし]えて もらえませんか。", romaji: "Kono kanji no yomikata o oshiete moraemasen ka.", id: "Bisakah beritahu cara baca kanji ini?", audio: "このかんじのよみかたをおしえてもらえませんか。" }
    ],
    grammar: [
      {
        title: "〜は 得意[とくい]です / 苦手[にがて]です",
        pattern: "N / V-るの は 得意[とくい]です・苦手[にがて]です",
        explain: "Digunakan untuk menyatakan keterampilan yang dikuasai (得意[とくい]) dan bagian yang masih terasa sulit (苦手[にがて]).",
        examples: [
          { jp: "聞[き]き取[と]りは 得意[とくい]です。", romaji: "Kikitori wa tokui desu.", id: "Saya mahir menyimak." },
          { jp: "漢字[かんじ]を 書[か]くのは まだ 苦手[にがて]です。", romaji: "Kanji o kaku no wa mada nigate desu.", id: "Menulis kanji saya masih kurang mahir." }
        ]
      },
      {
        title: "V-て もらえませんか (Minta Bantuan Sopan)",
        pattern: "V-て もらえませんか",
        explain: "Permintaan bantuan yang sopan dan sangat umum dalam percakapan kerja maupun dengan teman.",
        examples: [
          { jp: "もう 少[すこ]し ゆっくり 話[はな]して もらえませんか。", romaji: "Mou sukoshi yukkuri hanashite moraemasen ka.", id: "Bisakah berbicara sedikit lebih pelan?" },
          { jp: "メールの 日本語[にほんご]を チェックして もらえませんか。", romaji: "Meeru no Nihongo o chekku shite moraemasen ka.", id: "Bisakah mengecek bahasa Jepang di email saya?" }
        ]
      },
      {
        title: "V-方[かた] (Cara Melakukan)",
        pattern: "V-ます(buang ます) + 方[かた]",
        explain: "Membentuk kata benda berarti 'cara melakukan suatu tindakan', seperti 読[よ]み 方[かた] atau 練習[れんしゅう]の 仕[し]方[かた].",
        examples: [
          { jp: "この 漢字[かんじ]の 読[よ]み 方[かた]が 分[わ]かりません。", romaji: "Kono kanji no yomikata ga wakarimasen.", id: "Saya tidak tahu cara baca kanji ini." },
          { jp: "いい 勉強[べんきょう]の 仕[し]方[かた]を 教[おし]えて ください。", romaji: "Ii benkyou no shikata o oshiete kudasai.", id: "Tolong beritahu cara belajar yang bagus." }
        ]
      },
      {
        title: "V-ると いいですよ (Saran Ringkas)",
        pattern: "V-辞書形[じしょけい] + と いいですよ",
        explain: "Memberikan saran yang ramah dan praktis untuk menyelesaikan masalah belajar.",
        examples: [
          { jp: "毎日[まいにち] 声[こえ]に 出[だ]して 読[よ]むと いいですよ。", romaji: "Mainichi koe ni dashite yomu to ii desu yo.", id: "Sebaiknya dibaca bersuara setiap hari." },
          { jp: "辞書[じしょ] アプリで 調[しら]べると いいですよ。", romaji: "Jisho apuri de shiraberu to ii desu yo.", id: "Sebaiknya dicari pakai aplikasi kamus." }
        ]
      }
    ],
    tips: [
      {
        title: "Berita 'Yasashii Nihongo' & Podcast Pendek",
        body: "Untuk tingkat A2, mendengarkan berita 「やさしい 日本語[にほんご]」 atau podcast 5分[ごふん]–10分[じゅっぷん] setiap hari jauh lebih efektif daripada langsung memaksakan berita TV berkecepatan tinggi."
      },
      {
        title: "Jangan Ragu Meminta Bantuan dengan 〜て もらえませんか",
        body: "Di tempat kerja Jepang, memastikan ulang instruksi menggunakan もう 一度[いちど] 言[い]って もらえませんか dinilai lebih bertanggung jawab daripada menebak sendiri dan membuat kesalahan."
      },
      {
        title: "Forum Komunitas & Aplikasi Kamera Kanji",
        body: "Pelajar di Jepang 2025–2026 banyak memadukan grup ネット 掲示板[けいじばん] untuk tanya nuansa kalimat alami serta kamera ponsel untuk memindai papan 漢字[かんじ] tanpa furigana di apartemen atau kantor kota."
      }
    ],
    quiz: [
      {
        prompt: "Arti kalimat 会話[かいわ]は 得意[とくい]ですが、漢字[かんじ]は 苦手[にがて]です adalah?",
        audio: "かいわはとくいですが、かんじはにがてです。",
        options: ["Percakapan sulit, tapi kanji mudah.", "Percakapan mahir, tapi kanji kurang mahir.", "Saya tidak suka bicara maupun menulis kanji.", "Saya belajar kanji di kelas percakapan."],
        optionRomajis: ["Percakapan sulit, tapi kanji mudah.", "Percakapan mahir, tapi kanji kurang mahir.", "Saya tidak suka bicara maupun menulis kanji.", "Saya belajar kanji di kelas percakapan."],
        answer: 1,
        explain: "得意[とくい] berarti mahir/kuat, sedangkan 苦手[にがて] berarti kurang mahir/agak lemah."
      },
      {
        prompt: "Anda ingin meminta rekan kerja memeriksa email dengan sopan. Ungkapan paling tepat adalah?",
        audio: "にほんごをちぇっくしてもらえませんか。",
        options: ["日本語[にほんご]を チェックしなさい。", "日本語[にほんご]を チェックして もらえませんか。", "日本語[にほんご]を チェックしましたか。", "日本語[にほんご]を チェックしません。"],
        optionRomajis: ["Nihongo o chekku shinasai.", "Nihongo o chekku shite moraemasen ka.", "Nihongo o chekku shimashita ka.", "Nihongo o chekku shimasen."],
        answer: 1,
        explain: "V-て もらえませんか adalah pola sopan standar untuk meminta bantuan."
      },
      {
        prompt: "Arti dari 読[よ]み 方[かた] adalah?",
        audio: "よみかた。",
        options: ["Cara menulis", "Cara membaca", "Orang yang membaca", "Sudah membaca"],
        optionRomajis: ["Cara menulis", "Cara membaca", "Orang yang membaca", "Sudah membaca"],
        answer: 1,
        explain: "Bentuk -masu tanpa ます ditambah 方[かた] berarti cara melakukan tindakan tersebut."
      },
      {
        prompt: "Jika pembicaraan lawan bicara terlalu cepat, kalimat yang harus Anda ucapkan adalah?",
        audio: "もうすこしゆっくりいってもらえませんか。",
        options: ["もっと 速[はや]く 話[はな]して ください。", "もう 少[すこ]し ゆっくり 言[い]って もらえませんか。", "もう 帰[かえ]って もらえませんか。", "漢字[かんじ]を 書[か]きません。"],
        optionRomajis: ["Motto hayaku hanashite kudasai.", "Mou sukoshi yukkuri itte moraemasen ka.", "Mou kaette moraemasen ka.", "Kanji o kakimasen."],
        answer: 1,
        explain: "もう 少[すこ]し ゆっくり berarti sedikit lebih pelan."
      },
      {
        prompt: "Lengkapi saran belajar: 毎日[まいにち] 声[こえ]に 出[だ]して 読[よ]む（　）いいですよ。",
        audio: "まいにちこえにだしてよむといいですよ。",
        options: ["で", "と", "を", "に"],
        optionRomajis: ["de", "to", "o", "ni"],
        answer: 1,
        explain: "Pola V-る + と いいですよ digunakan untuk memberikan saran."
      },
      {
        prompt: "Dalam forum belajar online, シャドーイング (shadowing) dilakukan dengan cara?",
        audio: "おんせいをききながらこえにだしてまねする。",
        options: ["Menulis kanji 100 kali tanpa bersuara.", "Menghafal daftar kata tanpa mendengar audio.", "Meniru suara sambil mendengarkan audio/podcast.", "Menghapus semua aplikasi belajar di ponsel."],
        optionRomajis: ["Menulis kanji 100 kali tanpa bersuara.", "Menghafal daftar kata tanpa mendengar audio.", "Meniru suara sambil mendengarkan audio/podcast.", "Menghapus semua aplikasi belajar di ponsel."],
        answer: 2,
        explain: "Shadowing adalah metode 聞[き]きながら 声[こえ]に 出[だ]して まね する untuk melatih ritme dan pelafalan."
      }
    ]
  };

  /* =========================================================================
   * BAB 10 — Kelas Bahasa & Komunitas (Can-do 31–34)
   * ========================================================================= */
  L[10] = {
    dialogs: [
      {
        title: "公民館[こうみんかん]の 教室[きょうしつ] 案内[あんない] — Baca Info Kursus di Portal Kota",
        context: "Rani dan ビマ melihat informasi kelas bahasa Jepang dan budaya di situs portal kota dari ponsel.",
        note: "Informasi kursus komunitas biasanya memuat 場所[ばしょ] (tempat), 日時[にちじ] (tanggal & jam), 費用[ひよう] (biaya), dan 申[もう]し込[こ]み (pendaftaran).",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "ビマさん、市[し]の ポータル サイトに 日本語[にほんご] 教室[きょうしつ]の 案内[あんない]が ありますよ。", romaji: "Bima-san, shi no pootaru saito ni Nihongo kyoushitsu no annai ga arimasu yo.", id: "Bima, di situs portal kota ada info kelas bahasa Jepang lho.", audio: "びまさん、しのぽーたるさいとににほんごきょうしつのあんないがありますよ。" },
          { speaker: "ビマ", gender: "male", jp: "えっ、いつ やって いますか。場所[ばしょ]は どこですか。", romaji: "E, itsu yatte imasu ka. Basho wa doko desu ka.", id: "Wah, diadakan kapan? Tempatnya di mana?", audio: "えっ、いつやっていますか。ばしょはどこですか。" },
          { speaker: "ラニ", gender: "female", jp: "毎週[まいしゅう] 水曜日[すいようび]の 夜[よる] 7時[しちじ]から 9時[くじ]まで。中央[ちゅうおう] 公民館[こうみんかん]です。", romaji: "Maishuu suiyoubi no yoru shichiji kara kuji made. Chuuou kouminkan desu.", id: "Setiap Rabu malam jam 7 sampai jam 9. Di Balai Warga Pusat.", audio: "まいしゅうすいようびのよるしちじからくじまで。ちゅうおうこうみんかんです。" },
          { speaker: "ビマ", gender: "male", jp: "夜[よる]なら 仕事[しごと]の あとに 行[い]けますね。いくらですか。", romaji: "Yoru nara shigoto no ato ni ikemasu ne. Ikura desu ka.", id: "Kalau malam bisa pergi sepulang kerja ya. Berapa biayanya?", audio: "よるならしごとのあとにいけますね。いくらですか。" },
          { speaker: "ラニ", gender: "female", jp: "月[つき]に 500円[ごひゃくえん]で、オンライン 参加[さんか]も できるそうです。", romaji: "Tsuki ni gohyakuen de, onrain sanka mo dekiru sou desu.", id: "500 yen per bulan, katanya bisa ikut secara online juga.", audio: "つきにごひゃくえんで、おんらいんさんかもできるそうです。" },
          { speaker: "ビマ", gender: "male", jp: "安[やす]くて 便利[べんり]ですね！申[もう]し込[こ]んで みましょうか。", romaji: "Yasukute benri desu ne! Moushikonde mimashou ka.", id: "Murah dan praktis ya! Kita coba daftar yuk?", audio: "やすくてべんりですね！もうしこんでみましょうか。" }
        ]
      },
      {
        title: "合気道[あいきどう]を やって みたいんですが… — Bertanya di Loket Kantor Kota",
        context: "Arif datang ke loket informasi di balai kota untuk menanyakan kelas bela diri bagi pemula.",
        note: "Saat membuka pertanyaan kepada petugas loket, pola 〜を やって みたいんですが… terdengar lembut, jelas, dan sopan.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "すみません、こちらの 合気道[あいきどう] 教室[きょうしつ]を やって みたいんですが…", romaji: "Sumimasen, kochira no aikidou kyoushitsu o yatte mitai n desu ga...", id: "Permisi, saya ingin mencoba kelas Aikido ini...", audio: "すみません、こちらのあいきどうきょうしつをやってみたいんですが…" },
          { speaker: "職員[しょくいん]", gender: "female", jp: "はい、ありがとうございます。初心者[しょしんしゃ]の 方[かた]でも 大丈夫[だいじょうぶ]ですよ。", romaji: "Hai, arigatou gozaimasu. Shoshinsha no kata demo daijoubu desu yo.", id: "Baik, terima kasih. Untuk pemula pun tidak masalah kok.", audio: "はい、ありがとうございます。しょしんしゃのかたでもだいじょうぶですよ。" },
          { speaker: "アリフ", gender: "male", jp: "何[なに]か 持[も]って 行[い]く ものは ありますか。", romaji: "Nani ka motte iku mono wa arimasu ka.", id: "Apakah ada barang yang perlu dibawa?", audio: "なにかもっていくものはありますか。" },
          { speaker: "職員[しょくいん]", gender: "female", jp: "初[はじ]めは 動[うご]きやすい 服[ふく]と 飲[の]み物[もの]、タオルだけで いいです。", romaji: "Hajime wa ugokiyasui fuku to nomimono, taoru dake de ii desu.", id: "Awalnya cukup baju yang nyaman bergerak, minuman, dan handuk saja.", audio: "はじめはうごきやすいふくとのみもの、たおるだけでいいです。" },
          { speaker: "アリフ", gender: "male", jp: "分[わ]かりました。申[もう]し込[こ]みは ここで できますか。", romaji: "Wakarimashita. Moushikomi wa koko de dekimasu ka.", id: "Mengerti. Pendaftarannya bisa di sini?", audio: "わかりました。もうしこみはここでできますか。" },
          { speaker: "職員[しょくいん]", gender: "female", jp: "はい、こちらの 紙[かみ]に 書[か]くか、QR[きゅーあーる] コードから ウェブで お願[ねが]いします。", romaji: "Hai, kochira no kami ni kaku ka, QR koodo kara webu de onegai shimasu.", id: "Iya, bisa tulis di kertas ini atau lewat web dari kode QR.", audio: "はい、こちらのかみにかくか、きゅーあーるこーどからうぇぶでおねがいします。" }
        ]
      },
      {
        title: "書道[しょどう] クラスの 締[し]め切[き]り — Cek Kuota & Jadwal Daftar",
        context: "Tari bertanya kepada petugas loket tentang ketersediaan kelas kaligrafi Jepang (書道[しょどう]) akhir pekan.",
        note: "Kata penting saat mendaftar kursus: 締[し]め切[き]り (batas pendaftaran), 空[あ]き (kuota kosong), dan 参加費[さんかひ] (biaya ikut).",
        lines: [
          { speaker: "タリ", gender: "female", jp: "あのう、日曜日[にちようび]の 書道[しょどう] クラスは まだ 空[あ]いて いますか。", romaji: "Anou, nichiyoubi no shodou kurasu wa mada aite imasu ka.", id: "Permisi, apakah kelas kaligrafi hari Minggu masih ada kuota kosong?", audio: "あのう、にちようびのしょどうくらすはまだあいていますか。" },
          { speaker: "職員[しょくいん]", gender: "male", jp: "調[しら]べますね。ええ、あと 3名[さんめい] 空[あ]きが ありますよ。", romaji: "Shirabemasu ne. Ee, ato sanmei aki ga arimasu yo.", id: "Saya cek dulu ya. Iya, masih ada 3 kursi kosong.", audio: "しらべますね。ええ、あとさんめいあきがありますよ。" },
          { speaker: "タリ", gender: "female", jp: "よかったです！参加費[さんかひ]は 1回[いっかい] いくらですか。", romaji: "Yokatta desu! Sankahi wa ikkai ikura desu ka.", id: "Syukurlah! Biaya ikutnya berapa untuk 1 kali?", audio: "よかったです！さんかひはいっかいいくらですか。" },
          { speaker: "職員[しょくいん]", gender: "male", jp: "1回[いっかい] 1,000円[せんえん]です。道具[どうぐ]は 全部[ぜんぶ] 貸[か]します。", romaji: "Ikkai sen-en desu. Dougu wa zenbu kashimasu.", id: "1.000 yen per kali. Semua peralatannya dipinjamkan.", audio: "いっかいせんえんです。どうぐはぜんぶかします。" },
          { speaker: "タリ", gender: "female", jp: "じゃあ、ぜひ 参加[さんか]したいです！申[もう]し込[こ]み 締[し]め切[き]りは いつですか。", romaji: "Jaa, zehi sanka shitai desu! Moushikomi shimekiri wa itsu desu ka.", id: "Kalau begitu saya mau ikut! Kapan batas pendaftarannya?", audio: "じゃあ、ぜひさんかしたいです！もうしこみしめきりはいつですか。" },
          { speaker: "職員[しょくいん]", gender: "male", jp: "今週[こんしゅう]の 金曜日[きんようび]まで です。オンラインで すぐ 登録[とうろく] できますよ。", romaji: "Konshuu no kinyoubi made desu. Onrain de sugu touroku dekimasu yo.", id: "Sampai hari Jumat minggu ini. Bisa langsung daftar secara online.", audio: "こんしゅうのきんようびまでです。おんらいんですぐとうろくできますよ。" }
        ]
      },
      {
        title: "日本語[にほんご]の クラスは どうですか — Tanya Kesan ke Teman",
        context: "Dimas bertanya kepada Nadia yang sudah lebih dulu ikut kelas bahasa Jepang komunitas setempat.",
        note: "Untuk menanyakan suasana kelas kepada teman, gunakan どうですか, 先生[せんせい]は どんな 人[ひと]ですか, dan どんな ことを しますか.",
        lines: [
          { speaker: "ディマス", gender: "male", jp: "ナディアさん、地域[ちいき]の 日本語[にほんご] クラスは どうですか。", romaji: "Nadia-san, chiiki no Nihongo kurasu wa dou desu ka.", id: "Nadia, bagaimana kelas bahasa Jepang di daerah sini?", audio: "なでぃあさん、ちいきのにほんごくらすはどうですか。" },
          { speaker: "ナディア", gender: "female", jp: "とても 楽[たの]しいですよ！ボランティアの 先生[せんせい]も 優[やさ]しいです。", romaji: "Totemo tanoshii desu yo! Borantia no sensei mo yasashii desu.", id: "Menyenangkan sekali! Guru relawannya juga ramah.", audio: "とてもたのしいですよ！ぼらんてぃあのせんせいもやさしいです。" },
          { speaker: "ディマス", gender: "male", jp: "どんな ことを して いますか。", romaji: "Donna koto o shite imasu ka.", id: "Kegiatannya seperti apa?", audio: "どんなことをしていますか。" },
          { speaker: "ナディア", gender: "female", jp: "生活[せいかつ]の 会話[かいわ]を 練習[れんしゅう]したり、病院[びょういん]の 予約[よやく]を 習[なら]ったり します。", romaji: "Seikatsu no kaiwa o renshuu shitari, byouin no yoyaku o narattari shimasu.", id: "Berlatih percakapan sehari-hari dan belajar cara reservasi klinik.", audio: "せいかつのかいわをれんしゅうしたり、びょういんのよやくをならったりします。" },
          { speaker: "ディマス", gender: "male", jp: "実用[じつよう]的[てき]ですね！僕[ぼく]も 来月[らいげつ]から 入[はい]って みたいです。", romaji: "Jitsuyouteki desu ne! Boku mo raigetsu kara haitte mitai desu.", id: "Praktis sekali ya! Saya juga ingin coba masuk mulai bulan depan.", audio: "じつようてきですね！ぼくもらいげつからはいってみたいです。" }
        ]
      },
      {
        title: "高校[こうこう]の とき、少[すこ]し 勉強[べんきょう]しました — Wawancara Riwayat Belajar",
        context: "Sebelum masuk kelas, seorang koordinator melakukan wawancara singkat kepada Bima mengenai riwayat belajarnya.",
        note: "Pola 〜の とき menunjukkan periode waktu lampau (高校[こうこう]の とき = waktu SMA). Jawablah secara jujur agar mendapat kelas yang pas.",
        lines: [
          { speaker: "スタッフ", gender: "female", jp: "ビマさんは、前[まえ]に 日本語[にほんご]を 勉強[べんきょう]した ことが ありますか。", romaji: "Bima-san wa, mae ni Nihongo o benkyou shita koto ga arimasu ka.", id: "Bima, apakah sebelumnya pernah belajar bahasa Jepang?", audio: "びまさんは、まえににほんごをべんきょうしたことがありますか。" },
          { speaker: "ビマ", gender: "male", jp: "はい、高校[こうこう]の とき、少[すこ]し 勉強[べんきょう]しました。", romaji: "Hai, koukou no toki, sukoshi benkyou shimashita.", id: "Iya, waktu SMA saya pernah belajar sedikit.", audio: "はい、こうこうのとき、すこしべんきょうしました。" },
          { speaker: "スタッフ", gender: "female", jp: "そうですか。ひらがなと カタカナは 読[よ]めますか。", romaji: "Sou desu ka. Hiragana to katakana wa yomemasu ka.", id: "Begitu ya. Apakah bisa membaca hiragana dan katakana?", audio: "そうですか。ひらがなとかたかなはよめますか。" },
          { speaker: "ビマ", gender: "male", jp: "はい、読[よ]めます。簡単[かんたん]な 漢字[かんじ]も 少[すこ]し 分[わ]かります。", romaji: "Hai, yomemasu. Kantan na kanji mo sukoshi wakarimasu.", id: "Iya, bisa. Kanji sederhana juga tahu sedikit.", audio: "はい、よめます。かんたんなかんじもすこしわかります。" },
          { speaker: "スタッフ", gender: "female", jp: "じゃあ、初級[しょきゅう]の 会話[かいわ] グループが ぴったりだと 思[おも]います。", romaji: "Jaa, shokyuu no kaiwa guruupu ga pittari da to omoimasu.", id: "Kalau begitu, grup percakapan tingkat dasar sepertinya paling cocok.", audio: "じゃあ、しょきゅうのかいわぐるーぷがぴったりだとおもいます。" }
        ]
      },
      {
        title: "仕事[しごと]で もっと 話[はな]したいです — Wawancara Target Belajar",
        context: "Koordinator menanyakan tujuan belajar dan jadwal yang memungkinkan bagi Tari.",
        note: "Sampaikan target spesifik dengan sederhana: 〜が できるように なりたいです atau 〜で もっと 話[はな]したいです.",
        lines: [
          { speaker: "スタッフ", gender: "male", jp: "タリさんは、どんな ことを 勉強[べんきょう]したいですか。", romaji: "Tari-san wa, donna koto o benkyou shitai desu ka.", id: "Tari ingin belajar hal seperti apa?", audio: "たりさんは、どんなことをべんきょうしたいですか。" },
          { speaker: "タリ", gender: "female", jp: "仕事[しごと]で お客[きゃく]さんと もっと 丁寧[ていねい]に 話[はな]したいです。", romaji: "Shigoto de o-kyakusan to motto teinei ni hanashitai desu.", id: "Saya ingin bisa berbicara lebih sopan dengan pelanggan di tempat kerja.", audio: "しごとでおきゃくさんともっとていねいにはなしたいです。" },
          { speaker: "スタッフ", gender: "male", jp: "いい 目標[もくひょう]ですね。いつ 来[こ]られますか。", romaji: "Ii mokuhyou desu ne. Itsu koraremasu ka.", id: "Target yang bagus ya. Kapan bisa datang?", audio: "いいもくひょうですね。いつこられますか。" },
          { speaker: "タリ", gender: "female", jp: "木曜日[もくようび]の 夜[よる]か、土曜日[どようび]の 午前[ごぜん]なら 行[い]けます。残業[ざんぎょう]の 日[ひ]は ズームで 参加[さんか] しても いいですか。", romaji: "Mokuyoubi no yoru ka, doyoubi no gozen nara ikemasu. Zangyou no hi wa Zuumu de sanka shite mo ii desu ka.", id: "Kalau Kamis malam atau Sabtu pagi saya bisa. Kalau hari lembur boleh ikut lewat Zoom?", audio: "もくようびのよるか、どようびのごぜんならいけます。ざんぎょうのひはずーむでさんかしてもいいですか。" },
          { speaker: "スタッフ", gender: "male", jp: "はい、ハイブリッド 形式[けいしき]なので 大丈夫[だいじょうぶ]ですよ。", romaji: "Hai, haiburiddo keishiki na node daijoubu desu yo.", id: "Iya, karena formatnya hybrid jadi tidak masalah.", audio: "はい、はいぶりっどけいしきなのでだいじょうぶですよ。" }
        ]
      }
    ],
    cards: [
      { title: "Ingin Ikut Kelas", jp: "日本語[にほんご] 教室[きょうしつ]に 参加[さんか]したいんですが…", romaji: "Nihongo kyoushitsu ni sanka shitai n desu ga...", id: "Saya ingin ikut kelas bahasa Jepang...", audio: "にほんごきょうしつにさんかしたいんですが…" },
      { title: "Tanya Kuota", jp: "この 講座[こうざ]は まだ 空[あ]いて いますか。", romaji: "Kono kouza wa mada aite imasu ka.", id: "Apakah kursus ini masih ada kuota kosong?", audio: "このこうざはまだあいていますか。" },
      { title: "Cerita Riwayat", jp: "高校[こうこう]の とき、少[すこ]し 勉強[べんきょう]しました。", romaji: "Koukou no toki, sukoshi benkyou shimashita.", id: "Waktu SMA saya pernah belajar sedikit.", audio: "こうこうのとき、すこしべんきょうしました。" },
      { title: "Tanya Suasana Kelas", jp: "地域[ちいき]の 日本語[にほんご] クラスは どうですか。", romaji: "Chiiki no Nihongo kurasu wa dou desu ka.", id: "Bagaimana kelas bahasa Jepang di daerah sekitar?", audio: "ちいきのにほんごくらすはどうですか。" }
    ],
    grammar: [
      {
        title: "V-て みたいんですが… (Minat Secara Sopan)",
        pattern: "V-て + みたいんですが…",
        explain: "Dipakai saat menanyakan informasi kelas atau kursus di loket agar pembukaan terdengar sopan dan natural.",
        examples: [
          { jp: "茶道[さどう]を やって みたいんですが…", romaji: "Sadou o yatte mitai n desu ga...", id: "Saya ingin mencoba upacara minum teh..." },
          { jp: "体験[たいけん] クラスに 参加[さんか]して みたいんですが…", romaji: "Taiken kurasu ni sanka shite mitai n desu ga...", id: "Saya ingin mencoba ikut kelas percobaan..." }
        ]
      },
      {
        title: "〜に 参加[さんか]したいです",
        pattern: "イベント・教室[きょうしつ] + に 参加[さんか]したいです",
        explain: "Partikel に dipakai bersama 参加[さんか]する untuk menyatakan keikutsertaan dalam suatu kelas atau acara.",
        examples: [
          { jp: "オンライン 教室[きょうしつ]に 参加[さんか]したいです。", romaji: "Onrain kyoushitsu ni sanka shitai desu.", id: "Saya ingin ikut kelas online." },
          { jp: "地域[ちいき]の 交流会[こうりゅうかい]に 参加[さんか]しました。", romaji: "Chiiki no kouryuu-kai ni sanka shimashita.", id: "Saya ikut acara silaturahmi komunitas lokal." }
        ]
      },
      {
        title: "N + の とき (Periode Lampau)",
        pattern: "高校[こうこう]・大学[だいがく]・子[こ]ども + の とき",
        explain: "Menerangkan masa atau tahap kehidupan saat pernah belajar atau melakukan sesuatu.",
        examples: [
          { jp: "大学[だいがく]の とき、日本語[にほんご]を 勉強[べんきょう]しました。", romaji: "Daigaku no toki, Nihongo o benkyou shimashita.", id: "Waktu kuliah saya belajar bahasa Jepang." },
          { jp: "子[こ]どもの とき、アニメを よく 見[み]ました。", romaji: "Kodomo no toki, anime o yoku mimashita.", id: "Waktu kecil saya sering menonton anime." }
        ]
      },
      {
        title: "Frekuensi: 毎週[まいしゅう] / 月[つき]に 〜回[かい]",
        pattern: "期間[きかん] に 回数[かいすう] + V",
        explain: "Menjelaskan seberapa sering sebuah kursus diadakan atau berapa kali biaya dibayarkan.",
        examples: [
          { jp: "月[つき]に 4回[よんかい]、公民館[こうみんかん]で 勉強[べんきょう]します。", romaji: "Tsuki ni yonkai, kouminkan de benkyou shimasu.", id: "Sebulan 4 kali belajar di balai warga." },
          { jp: "参加費[さんかひ]は 1回[いっかい] 500円[ごひゃくえん]です。", romaji: "Sankahi wa ikkai gohyakuen desu.", id: "Biaya ikutnya 500 yen per pertemuan." }
        ]
      }
    ],
    tips: [
      {
        title: "Portal Multibahasa Kantor Kota 2025–2026",
        body: "Hampir seluruh 市[し]の ポータル サイト kini memiliki fitur multibahasa dan formulir pendaftaran QR[きゅーあーる] sehingga warga asing dapat mencari jadwal 公民館[こうみんかん] atau 図書館[としょかん] langsung dari ponsel."
      },
      {
        title: "Kelas Relawan Ramah Kantong & Hybrid",
        body: "地域[ちいき]の 日本語[にほんご] 教室[きょうしつ] yang dikelola relawan biasanya sangat murah (gratis hingga 500円[ごひゃくえん]/bulan). Banyak juga kelas yang kini menawarkan opsi hybrid melalui オンライン 会議[かいぎ]."
      },
      {
        title: "Wawancara Singkat Hanya untuk Penempatan Level",
        body: "Jangan gugup saat diminta wawancara sebelum masuk kelas. Tujuannya bukan ujian lulus/gagal, melainkan agar staf tahu riwayat belajar dan bisa memilihkan grup level yang paling nyaman."
      }
    ],
    quiz: [
      {
        prompt: "Dalam brosur kursus tertulis 毎週[まいしゅう] 水曜日[すいようび] 19:00〜21:00. Artinya adalah?",
        audio: "まいしゅうすいようびのしちじからくじまで。",
        options: ["Hanya Rabu pertama bulan ini.", "Setiap Rabu jam 19.00 sampai 21.00.", "Setiap Kamis pagi jam 7 sampai 9.", "Setiap hari kecuali Rabu."],
        optionRomajis: ["Hanya Rabu pertama bulan ini.", "Setiap Rabu jam 19.00 sampai 21.00.", "Setiap Kamis pagi jam 7 sampai 9.", "Setiap hari kecuali Rabu."],
        answer: 1,
        explain: "毎週[まいしゅう] berarti setiap minggu, dan 水曜日[すいようび] berarti hari Rabu."
      },
      {
        prompt: "Kalimat paling sopan untuk bertanya di loket saat tertarik ikut kelas Aikido adalah?",
        audio: "あいきどうをやってみたいんですが…",
        options: ["合気道[あいきどう]を 教[おし]えろ。", "合気道[あいきどう]を やって みたいんですが…", "合気道[あいきどう]は 何[なん]ですか。", "合気道[あいきどう]は いりません。"],
        optionRomajis: ["Aikidou o oshiero.", "Aikidou o yatte mitai n desu ga...", "Aikidou wa nan desu ka.", "Aikidou wa irimasen."],
        answer: 1,
        explain: "V-て みたいんですが… membuka pertanyaan tentang kelas secara sopan dan natural."
      },
      {
        prompt: "Arti kata 締[し]め切[き]り pada info pendaftaran kursus adalah?",
        audio: "もうしこみしめきり。",
        options: ["Biaya pendaftaran", "Batas akhir pendaftaran", "Lokasi kelas", "Nama instruktur"],
        optionRomajis: ["Biaya pendaftaran", "Batas akhir pendaftaran", "Lokasi kelas", "Nama instruktur"],
        answer: 1,
        explain: "締[し]め切[き]り berarti tenggat atau batas akhir pendaftaran."
      },
      {
        prompt: "Lengkapi kalimat: 日本語[にほんご] 教室[きょうしつ]（　）参加[さんか]したいです。",
        audio: "にほんごきょうしつにさんかしたいです。",
        options: ["を", "で", "に", "が"],
        optionRomajis: ["o", "de", "ni", "ga"],
        answer: 2,
        explain: "Kata kerja 参加[さんか]する selalu menggunakan partikel に untuk menandai acara/kelas yang diikuti."
      },
      {
        prompt: "Jika ditanya 初心者[しょしんしゃ]ですか, apa arti kata 初心者[しょしんしゃ]?",
        audio: "しょしんしゃ。",
        options: ["Guru ahli", "Pemula", "Pengurus gedung", "Pelajar senior"],
        optionRomajis: ["Guru ahli", "Pemula", "Pengurus gedung", "Pelajar senior"],
        answer: 1,
        explain: "初心者[しょしんしゃ] berarti pemula atau orang yang baru mulai belajar."
      },
      {
        prompt: "Kalimat yang benar untuk mengatakan 'Waktu SMA saya belajar sedikit' adalah?",
        audio: "こうこうのとき、すこしべんきょうしました。",
        options: ["高校[こうこう]の とき、少[すこ]し 勉強[べんきょう]しました。", "高校[こうこう]を とき、たくさん 買[か]いました。", "高校[こうこう]に とき、すぐ 寝[ね]ました。", "高校[こうこう]で とき、よく 歩[ある]きました。"],
        optionRomajis: ["Koukou no toki, sukoshi benkyou shimashita.", "Koukou o toki, takusan kaimashita.", "Koukou ni toki, sugu nemashita.", "Koukou de toki, yoku arukimashita."],
        answer: 0,
        explain: "Kata benda diikuti の とき menyatakan waktu atau periode tertentu di masa lalu."
      }
    ]
  };

  /* =========================================================================
   * BAB 11 — Patungan Bahan & Label Pangan (Can-do 35–38)
   * ========================================================================= */
  L[11] = {
    dialogs: [
      {
        title: "だれが 何[なに]を 持[も]って 行[い]きますか — Bagi Tugas Acara BBQ",
        context: "Bima, さくら, dan rekan kerja berdiskusi membagi tugas belanja untuk acara barbeku akhir pekan di tepi sungai.",
        note: "Gunakan V-て 行[い]きます untuk menyatakan membeli/menyiapkan lalu membawanya ke lokasi acara (買[か]って 行[い]きます = beli lalu bawa).",
        lines: [
          { speaker: "さくら", gender: "female", jp: "今度[こんど]の バーベキュー、だれが 何[なに]を 持[も]って 行[い]きますか。", romaji: "Kondo no baabekyuu, dare ga nani o motte ikimasu ka.", id: "Untuk barbeku nanti, siapa yang membawa apa?", audio: "こんどのばーべきゅー、だれがなにもっていきますか。" },
          { speaker: "ビマ", gender: "male", jp: "じゃあ、肉[にく]と 野菜[やさい]は 私[わたし]が 買[か]って 行[い]きます。", romaji: "Jaa, niku to yasai wa watashi ga katte ikimasu.", id: "Kalau begitu, daging dan sayuran saya yang beli dan bawa.", audio: "じゃあ、にくとやさいはわたしがかっていきます。" },
          { speaker: "さくら", gender: "female", jp: "ありがとう！じゃあ、私[わたし]は お茶[ちゃ]と ジュースを 準備[じゅんび]しますね。", romaji: "Arigatou! Jaa, watashi wa o-cha to juusu o junbi shimasu ne.", id: "Terima kasih! Kalau begitu, saya siapkan teh dan jus ya.", audio: "ありがとう！じゃあ、わたしはおちゃとじゅーすをじゅんびしますね。" },
          { speaker: "ビマ", gender: "male", jp: "紙皿[かみざら]や コップは どう しますか。", romaji: "Kamizara ya koppu wa dou shimasu ka.", id: "Bagaimana dengan piring kertas dan gelasnya?", audio: "かみざらやこっぷはどうしますか。" },
          { speaker: "さくら", gender: "female", jp: "それは けんじさんに お願[ねが]いしましょう。あとで チェック リストを チャットに 貼[は]ります。", romaji: "Sore wa Kenji-san ni onegai shimashou. Ato de chekku risuto o chatto ni harimasu.", id: "Itu kita minta tolong Kenji saja. Nanti saya tempel daftar ceknya di chat.", audio: "それはけんじさんにおねがいしましょう。あとでちぇっくりすとをちゃっとにはります。" }
        ]
      },
      {
        title: "どっちが いいですか — Pilih Camilan Home Party",
        context: "Rani dan たくや berbelanja di supermarket untuk acara makan bersama di rumah teman.",
        note: "Untuk membandingkan dua pilihan barang di toko, gunakan どっちが いいですか atau 〜の ほうが いいと 思[おも]います。",
        lines: [
          { speaker: "たくや", gender: "male", jp: "パーティーの お 菓子[かし]、どっちが いいですか。ポテトチップスと チョコレート。", romaji: "Paatii no o-kashi, docchi ga ii desu ka. Potetochippusu to chokoreeto.", id: "Camilan untuk pesta, mana yang lebih bagus? Keripik kentang atau cokelat?", audio: "ぱーてぃーのおかし、どっちがいいですか。ぽてとちっぷすとちょこれーと。" },
          { speaker: "ラニ", gender: "female", jp: "両方[りょうほう] 買[か]うのは どうですか。あまい ものと しょっぱい ものが あると いいですよ。", romaji: "Ryouhou kau no wa dou desu ka. Amai mono to shoppai mono ga aru to ii desu yo.", id: "Bagaimana kalau beli keduanya? Lebih enak ada yang manis dan yang asin.", audio: "りょうほうかうのはどうですか。あまいものとしょっぱいものがあるといいですよ。" },
          { speaker: "たくや", gender: "male", jp: "たしかに！じゃあ、この 大[おお]きい 袋[ふくろ]と 小[ちい]さい 袋[ふくろ]、どっちに しますか。", romaji: "Tashika ni! Jaa, kono ookii fukuro to chiisai fukuro, docchi ni shimasu ka.", id: "Benar juga! Kalau begitu, bungkus besar atau bungkus kecil, pilih yang mana?", audio: "たしかに！じゃあ、このおおきいふくろとちいさいふくろ、どっちにしますか。" },
          { speaker: "ラニ", gender: "female", jp: "小[ちい]さい 袋[ふくろ]が たくさん 入[はい]った ほうが 分[わ]けやすくて いいです。", romaji: "Chiisai fukuro ga takusan haitta hou ga wakeyasukute ii desu.", id: "Lebih bagus yang berisi banyak bungkus kecil supaya mudah dibagi.", audio: "ちいさいふくろがたくさんはいったほうがわけやすくていいです。" },
          { speaker: "たくや", gender: "male", jp: "なるほど！エコ バッグは 持[も]って 来[き]ましたか。", romaji: "Naruhodo! Eko baggu wa motte kimashita ka.", id: "Oh begitu! Apakah bawa tas belanja ramah lingkungan?", audio: "なるほど！えこばっぐはもってきましたか。" }
        ]
      },
      {
        title: "アプリで 割[わ]り勘[かん]しましょう — Patungan Digital di Kasir",
        context: "Setelah selesai membayar di mesin kasir mandiri (セルフレジ), Nadia dan ゆうた membagi biaya secara digital.",
        note: "Kata 割[わ]り勘[かん] (patungan/bagi rata) sangat umum di Jepang. Saat ini banyak anak muda langsung transfer bagian mereka lewat 電子[でんし] マネー.",
        lines: [
          { speaker: "ナディア", gender: "female", jp: "全部[ぜんぶ]で 4,800円[よんせんはっぴゃくえん]ですね。3人[さんにん]だから 1人[ひとり] 1,600円[せんろっぴゃくえん]です。", romaji: "Zenbu de yonsen happyakuen desu ne. Sannin dakara hitori sen roppyakuen desu.", id: "Semuanya 4.800 yen ya. Karena bertiga jadi 1.600 yen per orang.", audio: "ぜんぶでよんせんはっぴゃくえんですね。さんにんだからひとりせんろっぴゃくえんです。" },
          { speaker: "ゆうた", gender: "male", jp: "電子[でんし] マネーで 送[おく]って いいですか。今[いま] 現金[げんきん]が 少[すく]なくて…", romaji: "Denshi manee de okutte ii desu ka. Ima genkin ga sukunakute...", id: "Boleh saya kirim pakai uang elektronik? Uang tunai saya sedang sedikit...", audio: "でんしまねーでおくっていいですか。いまげんきんがすくなくて…" },
          { speaker: "ナディア", gender: "female", jp: "はい、もちろんです！QR[きゅーあーる] コードを 見[み]せますね。", romaji: "Hai, mochiron desu! QR koodo o misemasu ne.", id: "Iya, tentu saja! Saya tunjukkan kode QR-nya ya.", audio: "はい、もちろんです！きゅーあーるこーどをみせますね。" },
          { speaker: "ゆうた", gender: "male", jp: "今[いま] 送[おく]りました。確認[かくにん] して ください。", romaji: "Ima okurimashita. Kakunin shite kudasai.", id: "Sudah saya kirim sekarang. Tolong dicek ya.", audio: "いまおくりました。かくにんしてください。" },
          { speaker: "ナディア", gender: "female", jp: "届[とど]きました！スマートで 楽[らく]ですね。じゃあ、次[つぎ]は 飲[の]み物[もの]を 買[か]いましょう。", romaji: "Todokimashita! Sumaato de raku desu ne. Jaa, tsugi wa nomimono o kaimashou.", id: "Sudah masuk! Praktis dan mudah ya. Kalau begitu, berikutnya kita beli minuman.", audio: "とどきました！すまーとでらくですね。じゃあ、つぎはのみものをかいましょう。" }
        ]
      },
      {
        title: "この 料理[りょうり]、卵[たまご]を 使[つか]って ますか — Tanya Bahan ke Staf",
        context: "Arif bertanya kepada staf bagian makanan siap saji di supermarket untuk memastikan bahan yang tidak boleh dimakan.",
        note: "Saat memeriksa alergi atau pantangan makanan, tanyakan langsung 〜を 使[つか]って いますか atau 〜が 入[はい]って いますか.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "すみません、この サンドイッチ、卵[たまご]や 豚肉[ぶたにく]を 使[つか]って いますか。", romaji: "Sumimasen, kono sandoicchi, tamago ya butaniku o tsukatte imasu ka.", id: "Permisi, apakah roti lapis ini memakai telur atau daging babi?", audio: "すみません、このさんどいっち、たまごやぶたにくをつかっていますか。" },
          { speaker: "店員[てんいん]", gender: "female", jp: "少々[しょうしょう] お 待[ま]ち ください。裏[うら]の 表示[ひょうじ]を 確認[かくにん]しますね。", romaji: "Shoushou o-machi kudasai. Ura no hyouji o kakunin shimasu ne.", id: "Mohon tunggu sebentar. Saya cek label di bagian belakang ya.", audio: "しょうしょうおまちください。うらのひょうじをかくにんしますね。" },
          { speaker: "アリフ", gender: "male", jp: "はい、お願[ねが]いします。", romaji: "Hai, onegai shimasu.", id: "Baik, mohon bantuannya.", audio: "はい、おねがいします。" },
          { speaker: "店員[てんいん]", gender: "female", jp: "こちら、豚肉[ぶたにく]は 入[はい]って いませんが、マヨネーズに 卵[たまご]を 使[つか]って います。", romaji: "Kochira, butaniku wa haitte imasen ga, mayoneezu ni tamago o tsukatte imasu.", id: "Ini tidak mengandung daging babi, tapi mayonesnya memakai telur.", audio: "こちら、ぶたにくははいっていませんが、まよねーずにたまごをつかっています。" },
          { speaker: "アリフ", gender: "male", jp: "そうですか。教[おし]えて くれて ありがとうございます。", romaji: "Sou desu ka. Oshiete kurete arigatou gozaimasu.", id: "Begitu ya. Terima kasih sudah memberitahu.", audio: "そうですか。おしえてくれてありがとうございます。" },
          { speaker: "店員[てんいん]", gender: "female", jp: "横[よこ]の 野菜[やさい] ロールは 卵[たまご]ぬきですよ。よかったら どうぞ。", romaji: "Yoko no yasai rooru wa tamago-nuki desu yo. Yokattara douzo.", id: "Roti gulung sayur di sebelahnya tanpa telur lho. Silakan kalau mau.", audio: "よこのやさいろーるはたまごぬきですよ。よかったらどうぞ。" }
        ]
      },
      {
        title: "消費[しょうひ] 期限[きげん]は いつですか — Tanya Tanggal Kedaluwarsa",
        context: "Tari memeriksa tanggal layak makan untuk sushi dan salad yang akan dimakan keesokan harinya.",
        note: "Bedakan 消費[しょうひ] 期限[きげん] (batas aman makan untuk makanan cepat basi) dan 賞味[しょうみ] 期限[きげん] (batas terbaik rasa untuk makanan kemasan tahan lama).",
        lines: [
          { speaker: "タリ", gender: "female", jp: "すみません、この サラダの 消費[しょうひ] 期限[きげん]は いつまで ですか。", romaji: "Sumimasen, kono sarada no shouhi kigen wa itsu made desu ka.", id: "Permisi, batas aman makan salad ini sampai kapan?", audio: "すみません、このさらだのしょうひきげんはいつまでですか。" },
          { speaker: "店員[てんいん]", gender: "male", jp: "こちらは 明日[あした]の 午前[ごぜん] 10時[じゅうじ]まで です。", romaji: "Kochira wa ashita no gozen juuji made desu.", id: "Ini sampai besok jam 10 pagi.", audio: "こちらはあしたのごぜんじゅうじまでです。" },
          { speaker: "タリ", gender: "female", jp: "あ、今日[きょう] 買[か]って、明日[あした]の 夜[よる] 食[た]べたいんですが…", romaji: "A, kyou katte, ashita no yoru tabetai n desu ga...", id: "Oh, saya mau beli hari ini untuk dimakan besok malam...", audio: "あ、きょうかって、あしたのよるたべたいんですが…" },
          { speaker: "店員[てんいん]", gender: "male", jp: "でしたら、奥[おく]に あさってまでの ものが ありますよ。", romaji: "Deshitara, oku ni asatte made no mono ga arimasu yo.", id: "Kalau begitu, di bagian dalam ada yang sampai lusa.", audio: "でしたら、おくにあさってまでのものがありますよ。" },
          { speaker: "タリ", gender: "female", jp: "助[たす]かります！ありがとうございます。", romaji: "Tasukarimasu! Arigatou gozaimasu.", id: "Membantu sekali! Terima kasih.", audio: "たすかります！ありがとうございます。" }
        ]
      },
      {
        title: "食品[しょくひん] 表示[ひょうじ]を チェック — Cek Label Alergen Kemasan",
        context: "はるか dan Dimas membaca label bahan pada kotak kue oleh-oleh karena seorang teman memiliki alergi kacang kenari (くるみ).",
        note: "Perhatikan bagian 特定[とくてい] 原材料[げんざいりょう] (bahan pemicu alergi wajib). Sejak pembaruan regulasi Jepang terbaru, くるみ (kenari) termasuk 8 alergen wajib yang dicantumkan.",
        lines: [
          { speaker: "はるか", gender: "female", jp: "ディマスさん、この クッキー、けんじさんの ために 買[か]う 前[まえ]に 食品[しょくひん] 表示[ひょうじ]を 見[み]ましょう。", romaji: "Dimasu-san, kono kukkii, Kenji-san no tame ni kau mae ni shokuhin hyouji o mimashou.", id: "Dimas, sebelum beli kue kering ini untuk Kenji, kita cek label pangannya dulu yuk.", audio: "でぃますさん、このくっきー、けんじさんのためにかうまえにしょくひんひょうじをみましょう。" },
          { speaker: "ディマス", gender: "male", jp: "あっ、けんじさん、くるみの アレルギーが ありましたね！", romaji: "A, Kenji-san, kurumi no arerugii ga arimashita ne!", id: "Oh iya, Kenji punya alergi kacang kenari ya!", audio: "あっ、けんじさん、くるみのあれるぎーがありましたね！" },
          { speaker: "はるか", gender: "female", jp: "うーん、ここには 小麦[こむぎ]・卵[たまご]・乳[にゅう] 成分[せいぶん]・くるみって 書[か]いて あります。", romaji: "Uun, koko ni wa komugi, tamago, nyuuseibun, kurumi tte kaite arimasu.", id: "Hmm, di sini tertulis gandum, telur, komponen susu, dan kenari.", audio: "うーん、ここにはこむぎ、たまご、にゅうせいぶん、くるみってかいてあります。" },
          { speaker: "ディマス", gender: "male", jp: "危[あぶ]ないですね！くるみが 入[はい]って いない お 菓子[かし]を 探[さが]しましょう。", romaji: "Abunai desu ne! Kurumi ga haitte inai o-kashi o sagashimashou.", id: "Bahaya ya! Kita cari camilan yang tidak mengandung kenari.", audio: "あぶないですね！くるみがはいっていないおかしをさがしましょう。" },
          { speaker: "はるか", gender: "female", jp: "はい。この ゼリーなら QR[きゅーあーる] コードで 詳[くわ]しい 成分[せいぶん]も 見[み]られますよ。", romaji: "Hai. Kono zerii nara QR koodo de kuwashii seibun mo miraremasu yo.", id: "Iya. Kalau jeli ini, detail kandungannya juga bisa dicek lewat kode QR.", audio: "はい。このぜりーならきゅーあーるこーどでくわしいせいぶんもみられますよ。" },
          { speaker: "ディマス", gender: "male", jp: "ほんとだ！これなら みんな 安心[あんしん]して 食[た]べられますね。", romaji: "Honto da! Kore nara minna anshin shite taberaremasu ne.", id: "Benar! Kalau ini semua orang bisa makan dengan tenang.", audio: "ほんとだ！これならみんなあんしんしてたべられますね。" }
        ]
      }
    ],
    cards: [
      { title: "Bagi Tugas Belanja", jp: "肉[にく]と 野菜[やさい]は 私[わたし]が 買[か]って 行[い]きます。", romaji: "Niku to yasai wa watashi ga katte ikimasu.", id: "Daging dan sayuran saya yang beli lalu bawa.", audio: "にくとやさいはわたしがかっていきます。" },
      { title: "Bandingkan Dua Pilihan", jp: "この 2つ[ふたつ]、どっちが いいですか。", romaji: "Kono futatsu, docchi ga ii desu ka.", id: "Dari dua ini, mana yang lebih bagus?", audio: "このふたつ、どっちがいいですか。" },
      { title: "Tanya Bahan Alergen", jp: "これ、卵[たまご]を 使[つか]って いますか。", romaji: "Kore, tamago o tsukatte imasu ka.", id: "Apakah ini menggunakan telur?", audio: "これ、たまごをつかっていますか。" },
      { title: "Tanya Kedaluwarsa", jp: "消費[しょうひ] 期限[きげん]は いつまで ですか。", romaji: "Shouhi kigen wa itsu made desu ka.", id: "Batas aman makannya sampai kapan?", audio: "しょうひきげんはいつまでですか。" }
    ],
    grammar: [
      {
        title: "V-て 行[い]きます (Beli/Siapkan Lalu Bawa)",
        pattern: "N を 買[か]って・作[つく]って 行[い]きます",
        explain: "Menjelaskan tindakan menyiapkan atau membeli sesuatu terlebih dahulu sebelum membawanya ke lokasi pertemuan.",
        examples: [
          { jp: "飲[の]み物[もの]は 私[わたし]が 買[か]って 行[い]きます。", romaji: "Nomimono wa watashi ga katte ikimasu.", id: "Minuman akan saya beli lalu bawa." },
          { jp: "サラダを 家[いえ]で 作[つく]って 行[い]きます。", romaji: "Sarada o ie de tsukutte ikimasu.", id: "Saya akan membuat salad di rumah lalu membawanya." }
        ]
      },
      {
        title: "どっちが いいですか / 〜の ほうが いい",
        pattern: "A と B、どっちが いいですか → A の ほうが いい",
        explain: "Dipakai ketika memilih antara dua barang, rasa, atau ukuran saat berbelanja bersama.",
        examples: [
          { jp: "お 茶[ちゃ]と ジュース、どっちが いいですか。", romaji: "O-cha to juusu, docchi ga ii desu ka.", id: "Teh atau jus, mana yang lebih bagus?" },
          { jp: "甘[あま]く ない ほうが いいと 思[おも]います。", romaji: "Amakunai hou ga ii to omoimasu.", id: "Menurut saya yang tidak manis lebih bagus." }
        ]
      },
      {
        title: "〜を 使[つか]って いますか / 入[はい]って いますか",
        pattern: "材料[ざいりょう] + を 使[つか]って いますか / が 入[はい]って いますか",
        explain: "Frasa wajib saat menanyakan kandungan bahan makanan kepada staf toko atau restoran.",
        examples: [
          { jp: "この スープに 豚肉[ぶたにく]が 入[はい]って いますか。", romaji: "Kono suupu ni butaniku ga haitte imasu ka.", id: "Apakah sup ini mengandung daging babi?" },
          { jp: "ソースに ピーナッツを 使[つか]って いますか。", romaji: "Soosu ni piinattsu o tsukatte imasu ka.", id: "Apakah sausnya memakai kacang tanah?" }
        ]
      },
      {
        title: "〜て いません / 〜ぬき",
        pattern: "材料[ざいりょう] + ぬき / は 入[はい]って いません",
        explain: "Digunakan untuk menyatakan atau memesan makanan tanpa bahan tertentu (telur, alkohol, babi, dll.).",
        examples: [
          { jp: "これは アルコールが 入[はい]って いません。", romaji: "Kore wa arukooru ga haitte imasen.", id: "Ini tidak mengandung alkohol." },
          { jp: "卵[たまご]ぬきの パンは ありますか。", romaji: "Tamago-nuki no pan wa arimasu ka.", id: "Apakah ada roti tanpa telur?" }
        ]
      }
    ],
    tips: [
      {
        title: "Beda 消費[しょうひ] 期限[きげん] dan 賞味[しょうみ] 期限[きげん]",
        body: "消費[しょうひ] 期限[きげん] dipakai pada bento, sushi, dan sandwich (jangan dimakan setelah tanggal lewat). 賞味[しょうみ] 期限[きげん] dipakai pada mie instan, kue kering, dan minuman (batas cita rasa paling baik)."
      },
      {
        title: "8 Alergen Wajib pada Label Pangan Jepang",
        body: "Label 特定[とくてい] 原材料[げんざいりょう] wajib mencantumkan 8品目[はちひんもく]: 卵[たまご]、乳[にゅう]、小麦[こむぎ]、そば、落花生[らっかせい]、えび、かに、dan くるみ (wajib penuh sejak 2025). Beberapa toko juga menyediakan QR[きゅーあーる] untuk detail bahasa asing."
      },
      {
        title: "Patungan Digital & Tas Belanja Berbayar",
        body: "Di supermarket Jepang, kantong plastik berbayar sehingga banyak orang membawa エコ バッグ. Setelah berbelanja bersama, 割[わ]り勘[かん] umumnya dilakukan instan menggunakan 電子[でんし] マネー."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari 飲[の]み物[もの]は 私[わたし]が 買[か]って 行[い]きます adalah?",
        audio: "のみものはわたしがかっていきます。",
        options: ["Saya membeli minuman untuk pulang.", "Minumannya saya beli lalu bawa ke acara.", "Minuman di acara itu habis.", "Saya tidak perlu minum di acara."],
        optionRomajis: ["Saya membeli minuman untuk pulang.", "Minumannya saya beli lalu bawa ke acara.", "Minuman di acara itu habis.", "Saya tidak perlu minum di acara."],
        answer: 1,
        explain: "買[か]って 行[い]きます berarti membeli terlebih dahulu lalu membawanya ke lokasi tujuan."
      },
      {
        prompt: "Pertanyaan yang tepat saat memilih antara dua ukuran paket di supermarket adalah?",
        audio: "おおきいふくろとちいさいふくろ、どっちがいいですか。",
        options: ["大[おお]きい 袋[ふくろ]と 小[ちい]さい 袋[ふくろ]、どっちが いいですか。", "大[おお]きい 袋[ふくろ]は どこですか。", "袋[ふくろ]は いくつですか。", "昨日[きのう] 買[か]いましたか。"],
        optionRomajis: ["Ookii fukuro to chiisai fukuro, docchi ga ii desu ka.", "Ookii fukuro wa doko desu ka.", "Fukuro wa ikutsu desu ka.", "Kinou kaimashita ka."],
        answer: 0,
        explain: "どっちが いいですか digunakan saat membandingkan tepat dua pilihan."
      },
      {
        prompt: "Label makanan yang menunjukkan 'batas aman makan' untuk sushi dan bento adalah?",
        audio: "しょうひきげん。",
        options: ["賞味[しょうみ] 期限[きげん]", "消費[しょうひ] 期限[きげん]", "製造[せいぞう] 番号[ばんごう]", "食品[しょくひん] 案内[あんない]"],
        optionRomajis: ["Shoumi kigen", "Shouhi kigen", "Seizou bangou", "Shokuhin annai"],
        answer: 1,
        explain: "消費[しょうひ] 期限[きげん] adalah batas keamanan konsumsi untuk makanan mudah basi."
      },
      {
        prompt: "Anda ingin memastikan makanan tidak memakai daging babi. Pertanyaan yang benar adalah?",
        audio: "ぶたにくがはいっていますか。",
        options: ["豚肉[ぶたにく]を 切[き]りますか。", "豚肉[ぶたにく]が 入[はい]って いますか。", "豚肉[ぶたにく]は 辛[から]いですか。", "豚肉[ぶたにく]を 買[か]いましょうか。"],
        optionRomajis: ["Butaniku o kirimasu ka.", "Butaniku ga haitte imasu ka.", "Butaniku wa karai desu ka.", "Butaniku o kaimashou ka."],
        answer: 1,
        explain: "〜が 入[はい]って いますか menanyakan apakah suatu bahan terkandung di dalam makanan."
      },
      {
        prompt: "Pada label alergen wajib Jepang terbaru, arti kata くるみ adalah?",
        audio: "くるみ。",
        options: ["Udang", "Kacang kenari", "Telur", "Susu"],
        optionRomajis: ["Udang", "Kacang kenari", "Telur", "Susu"],
        answer: 1,
        explain: "くるみ adalah kacang kenari (walnut) yang masuk daftar 8 alergen wajib di Jepang."
      },
      {
        prompt: "Arti dari アプリで 割[わ]り勘[かん]しましょう adalah?",
        audio: "あぷりでわりかんしましょう。",
        options: ["Ayo simpan struk di aplikasi.", "Ayo patungan/bagi rata lewat aplikasi.", "Ayo pesan makanan lewat telepon.", "Ayo bawa tas belanja sendiri."],
        optionRomajis: ["Ayo simpan struk di aplikasi.", "Ayo patungan/bagi rata lewat aplikasi.", "Ayo pesan makanan lewat telepon.", "Ayo bawa tas belanja sendiri."],
        answer: 1,
        explain: "割[わ]り勘[かん] berarti membagi rata biaya bersama (patungan)."
      }
    ]
  };

  /* =========================================================================
   * BAB 12 — Komentar Rasa & Cara Masak (Can-do 39–42)
   * ========================================================================= */
  L[12] = {
    dialogs: [
      {
        title: "お 弁当[べんとう]、おいしそうですね — Komentar Tampilan Bekal",
        context: "Saat istirahat makan siang di kantor, さくら melihat kotak bekal warna-warni yang dibawa Nadia.",
        note: "Akhiran 〜そうです pada kata sifat (おいしそう、辛[から]そう) dipakai untuk menyampaikan kesan langsung dari penglihatan sebelum mencicipi.",
        lines: [
          { speaker: "さくら", gender: "female", jp: "わあ、ナディアさんの お 弁当[べんとう]、とても おいしそうですね！", romaji: "Waa, Nadia-san no o-bentou, totemo oishisou desu ne!", id: "Wah, bento buatan Nadia kelihatannya enak sekali!", audio: "わあ、なでぃあさんのおべんとう、とてもおいしそうですね！" },
          { speaker: "ナディア", gender: "female", jp: "ありがとうございます。朝[あさ]、急[いそ]いで 作[つく]りました。", romaji: "Arigatou gozaimasu. Asa, isoide tsukurimashita.", id: "Terima kasih. Tadi pagi saya buat dengan terburu-buru.", audio: "ありがとうございます。あさ、いそいでつくりました。" },
          { speaker: "さくら", gender: "female", jp: "この 赤[あか]い 料理[りょうり]、辛[から]そうですね。何[なん]ですか。", romaji: "Kono akai ryouri, karasou desu ne. Nan desu ka.", id: "Masakan merah ini kelihatannya pedas ya. Apa ini?", audio: "このあかいりょうり、からそうですね。なんですか。" },
          { speaker: "ナディア", gender: "female", jp: "サンバル ソースの 鶏肉[とりにく]です。少[すこ]し 辛[から]いですよ。一[ひと]つ どうぞ。", romaji: "Sanbaru soosu no toriniku desu. Sukoshi karai desu yo. Hitotsu douzo.", id: "Ini ayam saus sambal. Sedikit pedas lho. Silakan coba satu.", audio: "さんばるそーすのとりにくです。すこしからいですよ。ひとつどうぞ。" },
          { speaker: "さくら", gender: "female", jp: "わあ、うれしいです！いただきます。", romaji: "Waa, ureshii desu! Itadakimasu.", id: "Wah, senang sekali! Selamat makan.", audio: "わあ、うれしいです！いただきます。" }
        ]
      },
      {
        title: "甘[あま]くて おいしいですね — Kesan Setelah Mencicipi Kue",
        context: "けんじ menawarkan kue manis lokal kepada Bima di ruang istirahat, lalu menanyakan rasanya.",
        note: "Untuk menggabungkan dua kesan rasa/tekstur sekaligus, ubah い-adjective menjadi 〜くて (甘[あま]くて) dan な-adjective menjadi 〜で.",
        lines: [
          { speaker: "けんじ", gender: "male", jp: "ビマさん、これ、京都[きょうと]の お 土産[みやげ]の 抹茶[まっちゃ] ケーキです。どうぞ。", romaji: "Bima-san, kore, Kyouto no o-miyage no matcha keeki desu. Douzo.", id: "Bima, ini kue matcha oleh-oleh dari Kyoto. Silakan.", audio: "びまさん、これ、きょうとのおみやげのまっちゃけーきです。どうぞ。" },
          { speaker: "ビマ", gender: "male", jp: "いただきます！…わあ、甘[あま]くて ふわふわして おいしいですね。", romaji: "Itadakimasu! ...Waa, amakute fuwafuwa shite oishii desu ne.", id: "Selamat makan! ...Wah, manis, lembut, dan enak sekali ya.", audio: "いただきます！わあ、あまくてふわふわしておいしいですね。" },
          { speaker: "けんじ", gender: "male", jp: "本当[ほんとう]ですか。甘[あま]すぎ ませんか。", romaji: "Hontou desu ka. Amasugimasen ka.", id: "Benarkah? Tidak terlalu manis?", audio: "ほんとうですか。あますぎませんか。" },
          { speaker: "ビマ", gender: "male", jp: "いいえ、ちょうど いいです。ちょっと 苦[にが]い お 茶[ちゃ]の 味[あじ]も しますね。", romaji: "Iie, choudo ii desu. Chotto nigai o-cha no aji mo shimasu ne.", id: "Tidak, pas sekali. Terasa sedikit rasa teh pahitnya juga ya.", audio: "いいえ、ちょうどいいです。ちょっとにがいおちゃのあじもしますね。" },
          { speaker: "けんじ", gender: "male", jp: "よかった！ブラック コーヒーにも よく 合[あ]いますよ。", romaji: "Yokatta! Burakku koohii ni mo yoku aimasu yo.", id: "Syukurlah! Cocok juga lho dengan kopi hitam.", audio: "よかった！ぶらっくこーひーにもよくあいますよ。" }
        ]
      },
      {
        title: "ちょっと 酸[す]っぱくて 辛[から]い — Komentar Masakan di Restoran",
        context: "Tari dan まい makan siang di restoran Asia yang menampilkan tingkat kepedasan pakai ikon cabai di tablet.",
        note: "Kosakata rasa penting: 甘[あま]い (manis), 辛[から]い (pedas), しょっぱい (asin), 酸[す]っぱい (asam), 苦[にが]い (pahit).",
        lines: [
          { speaker: "まい", gender: "female", jp: "タリさんの スープ、どうですか。辛[から]い マークが 3つ[みっつ] ありましたよね。", romaji: "Tari-san no suupu, dou desu ka. Karai maaku ga mittsu arimashita yo ne.", id: "Supnya Tari bagaimana? Tadi ada 3 ikon cabai ya.", audio: "たりさんのすーぷ、どうですか。からいまーくがみっつありましたよね。" },
          { speaker: "タリ", gender: "female", jp: "はい、でも 辛[から]すぎ ませんよ。酸[す]っぱくて さっぱりして います。", romaji: "Hai, demo karasugimasen yo. Suppakute sappari shite imasu.", id: "Iya, tapi tidak terlalu pedas kok. Asam dan segar rasanya.", audio: "はい、でもからすぎませんよ。すっぱくてさっぱりしています。" },
          { speaker: "まい", gender: "female", jp: "おいしそう！私[わたし]の 麺[めん]は ちょっと しょっぱいかな。", romaji: "Oishisou! Watashi no men wa chotto shoppai ka na.", id: "Kelihatannya enak! Mie saya agak asin ya rasanya.", audio: "おいしそう！わたしのめんはちょっとしょっぱいかな。" },
          { speaker: "タリ", gender: "female", jp: "じゃあ、レモンを 絞[しぼ]ると おいしく なりますよ。", romaji: "Jaa, remon o shiboru to oishiku narimasu yo.", id: "Kalau begitu, coba peras jeruk lemon supaya makin enak.", audio: "じゃあ、れもんをしぼるとおいしくなりますよ。" },
          { speaker: "まい", gender: "female", jp: "あ、本当[ほんとう]だ！さっぱりして 食[た]べやすく なりました。", romaji: "A, hontou da! Sappari shite tabeyasuku narimashita.", id: "Oh, benar! Jadi segar dan lebih mudah dimakan.", audio: "あ、ほんとうだ！さっぱりしてたべやすくなりました。" }
        ]
      },
      {
        title: "卵[たまご]の 料理[りょうり]です — Tanya Bahan & Rasa",
        context: "Arif penasaran dengan lauk berbentuk gulungan kuning (卵焼[たまごや]き) di bazar kantor dan bertanya kepada ゆうこ.",
        note: "Untuk menjelaskan suatu hidangan secara singkat kepada orang asing, sebutkan bahan utama (〜の 料理[りょうり]です) dan rasanya.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "ゆうこさん、この 黄色[きいろ]い ものは 何[なん]ですか。", romaji: "Yuuko-san, kono kiiroi mono wa nan desu ka.", id: "Yuko, makanan berwarna kuning ini apa?", audio: "ゆうこさん、このきいろいものはなんですか。" },
          { speaker: "ゆうこ", gender: "female", jp: "ああ、これは 卵焼[たまごや]きです。卵[たまご]の 料理[りょうり]ですよ。", romaji: "Aa, kore wa tamagoyaki desu. Tamago no ryouri desu yo.", id: "Oh, ini tamagoyaki. Ini masakan telur lho.", audio: "ああ、これはたまごやきです。たまごのりょうりですよ。" },
          { speaker: "アリフ", gender: "male", jp: "どんな 味[あじ]ですか。", romaji: "Donna aji desu ka.", id: "Rasanya seperti apa?", audio: "どんなあじですか。" },
          { speaker: "ゆうこ", gender: "female", jp: "少[すこ]し 甘[あま]くて、だし の 味[あじ]が します。", romaji: "Sukoshi amakute, dashi no aji ga shimasu.", id: "Sedikit manis dan terasa kaldu dashinya.", audio: "すこしあまくて、だしのあじがします。" },
          { speaker: "アリフ", gender: "male", jp: "へえ！ほかには 何[なに]を 使[つか]って いますか。", romaji: "Hee! Hoka ni wa nani o tsukatte imasu ka.", id: "Oh begitu! Selain itu memakai apa saja?", audio: "へえ！ほかにはなにをつかっていますか。" },
          { speaker: "ゆうこ", gender: "female", jp: "砂糖[さとう]と しょうゆを 少[すこ]し 入[い]れます。ごはんに よく 合[あ]いますよ。", romaji: "Satou to shouyu o sukoshi iremasu. Gohan ni yoku aimasu yo.", id: "Ditambah sedikit gula dan kecap asin. Cocok sekali dimakan dengan nasi.", audio: "さとうとしょうゆをすこしいれます。ごはんによくあいますよ。" }
        ]
      },
      {
        title: "カップ 焼[や]きそばの 作[つく]り 方[かた] — Baca Langkah Makanan Instan",
        context: "Dimas membeli yakisoba cup untuk makan malam cepat dan membaca langkah-langkah di tutup kemasan bersama れん.",
        note: "Pola V1-てから、V2 menegaskan urutan langkah masak agar tidak terbalik (seperti membuang air panas SEBELUM menuang saus!).",
        lines: [
          { speaker: "ディマス", gender: "male", jp: "れんさん、この カップ 焼[や]きそば、どうやって 作[つく]りますか。", romaji: "Ren-san, kono kappu yakisoba, dou yatte tsukurimasu ka.", id: "Ren, bagaimana cara membuat yakisoba cup ini?", audio: "れんさん、このかっぷやきそば、どうやってつくりますか。" },
          { speaker: "れん", gender: "male", jp: "まず、ふたを 半分[はんぶん] まではがして、ソースの 袋[ふくろ]を 出[だ]します。", romaji: "Mazu, futa o hanbun made hagashite, soosu no fukuro o dashimasu.", id: "Pertama, buka tutupnya setengah lalu keluarkan bungkus sausnya.", audio: "まず、ふたをはんぶんまではがして、そーすのふくろをだします。" },
          { speaker: "ディマス", gender: "male", jp: "お 湯[ゆ]を 線[せん]まで 入[い]れて、3分[さんぷん] 待[ま]ちますね。", romaji: "O-yu o sen made irete, sanpun machimasu ne.", id: "Tuang air panas sampai garis batas, lalu tunggu 3 menit ya.", audio: "おゆをせんまでいれて、さんぷんまちますね。" },
          { speaker: "れん", gender: "male", jp: "そう！3分[さんぷん] たってから、ゆで 湯[ゆ]を 捨[す]てて ください。", romaji: "Sou! Sanpun tatte kara, yudeyu o sutete kudasai.", id: "Betul! Setelah 3 menit lewat, buang air panasnya ya.", audio: "そう！さんぷんたってから、ゆでゆをすててください。" },
          { speaker: "ディマス", gender: "male", jp: "お 湯[ゆ]を 捨[す]ててから、ソースを 入[い]れて よく 混[ま]ぜるんですね。", romaji: "O-yu o sutete kara, soosu o irete yoku mazeru n desu ne.", id: "Setelah air panasnya dibuang, masukkan saus lalu aduk rata ya.", audio: "おゆをすててから、そーすをいれてよくまぜるんですね。" },
          { speaker: "れん", gender: "male", jp: "大正解[だいせいかい]！やけどに 気[き]を つけて くださいね。", romaji: "Daiseikai! Yakedo ni ki o tsukete kudasai ne.", id: "Tepat sekali! Hati-hati jangan sampai terkena air panas ya.", audio: "だいせいかい！やけどにきをつけてくださいね。" }
        ]
      },
      {
        title: "電子[でんし] レンジと QR[きゅーあーる] レシピ — Hangatkan Bento Konbini",
        context: "Rani melihat waktu pemanasan microwave pada label bento konbini dan memindai kode QR resep tambahan.",
        note: "Di Jepang, petunjuk microwave mencantumkan 500W dan 600W. Pastikan tidak salah memilih watt agar bento tidak terlalu panas atau masih dingin.",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "コンビニの お 弁当[べんとう]、500ワットで 何分[なんぷん] 温[あたた]めますか。", romaji: "Konbini no o-bentou, gohyaku watto de nanpun atatamemasu ka.", id: "Bento konbini ini dihangatkan berapa menit di 500 watt?", audio: "こんびにのおべんとう、ごひゃくわっとでなんぷんあたためますか。" },
          { speaker: "はるか", gender: "female", jp: "ラベルに 500ワットなら 2分[にふん] 30秒[さんじゅうびょう]、600ワットなら 2分[にふん]って 書[か]いて あります。", romaji: "Raberu ni gohyaku watto nara nifun sanjuubyou, roppyaku watto nara nifun tte kaite arimasu.", id: "Di label tertulis 2 menit 30 detik kalau 500 watt, dan 2 menit kalau 600 watt.", audio: "らべるにごひゃくわっとならにふんさんじゅうびょう、ろっぴゃくわっとならにふんってかいてあります。" },
          { speaker: "ラニ", gender: "female", jp: "この レンジは 600ワットだから、2分[にふん]ですね。シールを はがしてから 温[あたた]めますか。", romaji: "Kono renji wa roppyaku watto dakara, nifun desu ne. Shiiru o hagashite kara atatamemasu ka.", id: "Microwave ini 600 watt, jadi 2 menit ya. Apa stikernya dilepas dulu sebelum dihangatkan?", audio: "このれんじはろっぴゃくわっとだから、にふんですね。しーるをはがしてからあたためますか。" },
          { speaker: "はるか", gender: "female", jp: "はい、そう してください。あ、パッケージの QR[きゅーあーる] コードで 1分[いっぷん] レシピ 動画[どうが]も 見[み]られますよ。", romaji: "Hai, sou shite kudasai. A, pakkeeji no QR koodo de ippun reshipi douga mo miraremasu yo.", id: "Iya, begitu. Oh, lewat kode QR di kemasan kita juga bisa nonton video resep 1 menit lho.", audio: "はい、そうしてください。あ、ぱっけーじのきゅーあーるこーどでいっぷんれしぴどうがもみられますよ。" },
          { speaker: "ラニ", gender: "female", jp: "今[いま]の コンビニ 食品[しょくひん]、本当[ほんとう]に 便利[べんり]ですね！", romaji: "Ima no konbini shokuhin, hontou ni benri desu ne!", id: "Makanan konbini zaman sekarang benar-benar praktis ya!", audio: "いまのこんびにしょくひん、ほんとうにべんりですね！" }
        ]
      }
    ],
    cards: [
      { title: "Kesan Tampilan", jp: "この お 弁当[べんとう]、とても おいしそうですね。", romaji: "Kono o-bentou, totemo oishisou desu ne.", id: "Bento ini kelihatannya enak sekali ya.", audio: "このおべんとう、とてもおいしそうですね。" },
      { title: "Komentar Rasa", jp: "甘[あま]くて やわらかくて おいしいです。", romaji: "Amakute yawarakakute oishii desu.", id: "Manis, lembut, dan enak.", audio: "あまくてやわらかくておいしいです。" },
      { title: "Tanya Bahan & Rasa", jp: "これは どんな 味[あじ]ですか。何[なに]の 料理[りょうり]ですか。", romaji: "Kore wa donna aji desu ka. Nani no ryouri desu ka.", id: "Ini rasanya seperti apa? Masakan apa?", audio: "これはどんなあじですか。なにのりょうりですか。" },
      { title: "Urutan Masak Instan", jp: "お 湯[ゆ]を 捨[す]ててから、ソースを 混[ま]ぜます。", romaji: "O-yu o sutete kara, soosu o mazemasu.", id: "Setelah membuang air panas, campurkan sausnya.", audio: "おゆをすててから、そーすをまぜます。" }
    ],
    grammar: [
      {
        title: "〜そうです (Kesan dari Tampilan)",
        pattern: "い-Adj(buang い) + そう / な-Adj + そう",
        explain: "Menyampaikan perkiraan rasa atau kualitas makanan hanya dari melihat tampilannya. Pengecualian penting: いい → よさそう.",
        examples: [
          { jp: "その カレー、辛[から]そうですね。", romaji: "Sono karee, karasou desu ne.", id: "Kari itu kelihatannya pedas ya." },
          { jp: "この ケーキは おいしそうです。", romaji: "Kono keeki wa oishisou desu.", id: "Kue ini kelihatannya lezat." }
        ]
      },
      {
        title: "Gabung Kata Sifat: 〜くて / 〜で",
        pattern: "い-Adj(→くて) + Adj / な-Adj(→で) + Adj",
        explain: "Menggabungkan dua kata sifat untuk menggambarkan rasa dan tekstur makanan dalam satu kalimat yang halus.",
        examples: [
          { jp: "甘[あま]くて おいしい デザートです。", romaji: "Amakute oishii dezaato desu.", id: "Ini hidangan penutup yang manis dan enak." },
          { jp: "辛[から]くて しょっぱくて、ごはんに 合[あ]います。", romaji: "Karakute shoppakute, gohan ni aimasu.", id: "Pedas dan asin, cocok dimakan dengan nasi." }
        ]
      },
      {
        title: "どんな 味[あじ]ですか / 〜の 味[あじ]が します",
        pattern: "材料[ざいりょう] + の 味[あじ]が します",
        explain: "Menjelaskan rasa utama atau aroma bahan yang paling terasa saat mencicipi makanan.",
        examples: [
          { jp: "だし の 味[あじ]が して おいしいです。", romaji: "Dashi no aji ga shite oishii desu.", id: "Terasa kaldu dashinya dan enak." },
          { jp: "少[すこ]し ココナッツの 味[あじ]が します。", romaji: "Sukoshi kokonattsu no aji ga shimasu.", id: "Terasa sedikit rasa kelapa." }
        ]
      },
      {
        title: "V1-てから、V2 (Urutan Langkah Masak)",
        pattern: "V1-てから、V2",
        explain: "Digunakan pada resep dan petunjuk makanan instan untuk menegaskan tindakan pertama wajib selesai sebelum langkah berikutnya.",
        examples: [
          { jp: "3分[さんぷん] たってから、お 湯[ゆ]を 捨[す]てます。", romaji: "Sanpun tatte kara, o-yu o sutemasu.", id: "Setelah 3 menit lewat, buang air panasnya." },
          { jp: "ソースを 入[い]れてから、よく 混[ま]ぜて ください。", romaji: "Soosu o irete kara, yoku mazete kudasai.", id: "Setelah memasukkan saus, aduk rata." }
        ]
      }
    ],
    tips: [
      {
        title: "Etika いただきます dan Pujian おいしそう",
        body: "Di ruang istirahat kantor atau saat diajak makan, mengatakan おいしそうですね sebelum makan dan いただきます saat mulai mencicipi membuat suasana terasa hangat dan akrab."
      },
      {
        title: "Perhatikan Watt Microwave Bento Konbini",
        body: "Label bento Jepang biasanya mencantumkan dua angka: 500W dan 600W (beberapa konbini memakai 1500W). Pastikan membaca 温[あたた]め 時間[じかん] sesuai mesin yang dipakai agar wadah tidak rusak."
      },
      {
        title: "QR Video Resep Singkat di Kemasan 2025–2026",
        body: "Banyak bumbu instan dan makanan cup modern di Jepang menyertakan QR[きゅーあーる] コード menuju video resep singkat 1分[いっぷん] lengkap dengan ilustrasi urutan masak."
      }
    ],
    quiz: [
      {
        prompt: "Melihat cabai merah di atas mie teman, kesan tampilan yang benar adalah?",
        audio: "からそうですね。",
        options: ["辛[から]そうです。", "辛[から]かったです。", "辛[から]く ありません。", "辛[から]い ときです。"],
        optionRomajis: ["Karasou desu.", "Karakatta desu.", "Karaku arimasen.", "Karai toki desu."],
        answer: 0,
        explain: "Untuk menebak rasa dari tampilan visual, buang huruf い lalu tambahkan そうです."
      },
      {
        prompt: "Kalimat yang benar untuk menggabungkan kata sifat 甘[あま]い dan おいしい adalah?",
        audio: "あまくておいしいです。",
        options: ["甘[あま]い おいしいです。", "甘[あま]くて おいしいです。", "甘[あま]で おいしいです。", "甘[あま]そ おいしいです。"],
        optionRomajis: ["Amai oishii desu.", "Amakute oishii desu.", "Ama de oishii desu.", "Amaso oishii desu."],
        answer: 1,
        explain: "Kata sifat berakhiran い diubah menjadi 〜くて untuk disambungkan dengan kata sifat lain."
      },
      {
        prompt: "Arti dari 酸[す]っぱくて さっぱりして います adalah?",
        audio: "すっぱくてさっぱりしています。",
        options: ["Manis dan lengket.", "Asam dan menyegarkan.", "Pahit dan keras.", "Asin dan berminyak."],
        optionRomajis: ["Manis dan lengket.", "Asam dan menyegarkan.", "Pahit dan keras.", "Asin dan berminyak."],
        answer: 1,
        explain: "酸[す]っぱい berarti asam, dan さっぱり berarti segar/tidak enek."
      },
      {
        prompt: "Pada petunjuk yakisoba cup: お 湯[ゆ]を 捨[す]ててから、ソースを 混[ま]ぜます。Artinya?",
        audio: "おゆをすててから、そーすをまぜます。",
        options: ["Buang sausnya sebelum air panas masuk.", "Setelah membuang air panas, campurkan sausnya.", "Campur air panas dan saus lalu minum.", "Masukkan air panas setelah saus dicampur."],
        optionRomajis: ["Buang sausnya sebelum air panas masuk.", "Setelah membuang air panas, campurkan sausnya.", "Campur air panas dan saus lalu minum.", "Masukkan air panas setelah saus dicampur."],
        answer: 1,
        explain: "V1-てから、V2 berarti melakukan V2 setelah V1 selesai dilakukan."
      },
      {
        prompt: "Ketika teman bertanya 卵焼[たまごや]きは 何[なに]の 料理[りょうり]ですか, jawaban yang tepat adalah?",
        audio: "たまごのりょうりです。",
        options: ["魚[さかな]の 料理[りょうり]です。", "卵[たまご]の 料理[りょうり]です。", "米[こめ]の 飲[の]み物[もの]です。", "野菜[やさい]の ジュースです。"],
        optionRomajis: ["Sakana no ryouri desu.", "Tamago no ryouri desu.", "Kome no nomimono desu.", "Yasai no juusu desu."],
        answer: 1,
        explain: "卵焼[たまごや]き adalah masakan berbahan dasar telur (卵[たまご])."
      },
      {
        prompt: "Pada label bento konbini tertulis 500W 2分[にふん] 30秒[さんじゅうびょう] / 600W 2分[にふん]。Jika microwave Anda 600W, berapa lama memanaskannya?",
        audio: "ろっぴゃくわっとならにふんです。",
        options: ["30秒[さんじゅうびょう]", "2分[にふん]", "2分[にふん] 30秒[さんじゅうびょう]", "5分[ごふん]"],
        optionRomajis: ["Sanjuubyou", "Nifun", "Nifun sanjuubyou", "Gofun"],
        answer: 1,
        explain: "Untuk daya 600W, petunjuknya adalah 2分[にふん] (2 menit)."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
