/* Irodori A2 Shokyuu 1 — Bank Uji Can-do Gelombang 2 (Bab 7–12 / Can-do 20–42: 23 Can-do × 5 = 115 soal)
 * Aturan ketat:
 * - Seluruh field tampilan (instruction, scenario, prompt, answer, options, explain): 0 bare kanji (漢字[かな]).
 * - Field accepted: hanya kana murni & kanji polos TANPA kurung siku [].
 * - Field audio: 100% kana murni (tanpa kanji, tanpa [], tanpa huruf Latin, tanpa angka).
 */
(function (root) {
  "use strict";

  const T = ((root.MNN_IRODORI_A2_CANDO_TESTS = root.MNN_IRODORI_A2_CANDO_TESTS || { s1: {}, s2: {} }).s1 =
    root.MNN_IRODORI_A2_CANDO_TESTS.s1 || {});

  /* =========================================================================
   * BAB 7 (Can-do 20–23): 道[みち]に 迷[まよ]って ちょっと 遅[おく]れます
   * ========================================================================= */
  T["20"] = {
    candoNo: "20",
    lesson: 7,
    items: [
      {
        id: "s1-c20-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan dalam bahasa Jepang untuk memastikan waktu dan tempat janjian.",
        scenario: "Kamu dan rekan kerjamu akan makan malam bersama besok, tetapi kamu lupa jam dan lokasinya.",
        prompt: "Tanyakan dengan sopan: 'Besok jam berapa dan di mana (janjiannya)?'",
        accepted: [
          "あした、なんじにどこですか",
          "明日、何時にどこですか",
          "あしたなんじにどこですか",
          "明日何時にどこですか"
        ],
        answer: "明日[あした]、何時[なんじ]に どこですか",
        answerRomaji: "Ashita, nanji ni doko desu ka",
        explain: "Pola 何時[なんじ]に どこですか digunakan secara ringkas dan sopan untuk menanyakan waktu serta tempat pertemuan sekaligus."
      },
      {
        id: "s1-c20-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan tempat janjian berikut, lalu pilih maksud yang tepat.",
        scenario: "Temanmu mengirim pesan suara tentang titik temu di stasiun.",
        prompt: "Di mana dan jam berapa kalian harus bertemu menurut audio?",
        audio: "ごじにえきのきたぐちのかいさつのまえであいましょう。",
        options: [
          "Jam 4 di pintu selatan depan minimarket.",
          "Jam 5 di depan gerbang tiket pintu utara stasiun.",
          "Jam 5 setengah di dalam kafe pintu timur.",
          "Jam 6 di depan toko buku lantai dua stasiun."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Audio menyebut ごじ (jam 5), えきのきたぐち (pintu utara stasiun), dan かいさつのまえ (di depan gerbang tiket)."
      },
      {
        id: "s1-c20-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan dalam bahasa Jepang untuk memastikan lokasi tepat titik temu.",
        scenario: "Temanmu hanya berkata bertemu di stasiun Shinjuku besok malam, padahal stasiun itu sangat besar.",
        prompt: "Tanyakan dengan sopan: 'Pintu keluar mana (kita bertemunya)?'",
        accepted: [
          "どのでぐちですか",
          "どの出口ですか",
          "でぐちはどこですか",
          "出口はどこですか"
        ],
        answer: "どの出口[でぐち]ですか",
        answerRomaji: "Dono deguchi desu ka",
        explain: "どの出口[でぐち]ですか dipakai saat memastikan pintu keluar mana di stasiun agar tidak saling mencari."
      },
      {
        id: "s1-c20-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan berikut, lalu pilih jawaban bahasa Jepang yang paling sesuai.",
        scenario: "Temanmu menanyakan lokasi pertemuan untuk akhir pekan.",
        prompt: "Pilih balasan yang tepat tentang tempat dan jam janjian.",
        audio: "どようびのまちあわせ、なんじにどこですか。",
        options: [
          "いいえ、いそがしくないですよ。",
          "でんしゃがとまってしまいました。",
          "きのうのよる、たべました。",
          "一時[いちじ]に 駅[えき]の 東口[ひがしぐち]の 前[まえ]で お願[ねが]いします。"
        ],
        optionRomajis: [
          "Iie, isogashikunai desu yo.",
          "Densha ga tomatte shimaimashita.",
          "Kinou no yoru, tabemashita.",
          "Ichiji ni eki no higashiguchi no mae de onegai shimasu."
        ],
        answer: 3,
        explain: "Audio menanyakan jam dan tempat janjian hari Sabtu (なんじに どこですか). Hanya opsi keempat yang menyebutkan waktu dan lokasi secara lengkap."
      },
      {
        id: "s1-c20-e",
        type: "audio-choice",
        instruction: "Dengarkan konfirmasi lokasi berikut, lalu pilih pernyataan yang benar.",
        scenario: "Kamu sedang memastikan ulang informasi titik temu dari rekan kerjamu.",
        prompt: "Apa detail yang disampaikan oleh pembicara?",
        audio: "しぶやえきのまえではなくて、としょかんのいりぐちでろくじはんですね。",
        options: [
          "Bertemu di pintu masuk perpustakaan pukul 18.30, bukan di depan stasiun Shibuya.",
          "Bertemu di depan stasiun Shibuya pukul 18.00 tepat.",
          "Bertemu di ruang baca lantai tiga perpustakaan pukul 19.30.",
          "Pertemuan dibatalkan karena perpustakaan tutup hari ini."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Pola 〜ではなくて (bukan ~) mengoreksi titik temu dari depan stasiun Shibuya menjadi pintu masuk perpustakaan pada jam setengah tujuh (ろくじはん)."
      }
    ]
  };

  T["21"] = {
    candoNo: "21",
    lesson: 7,
    items: [
      {
        id: "s1-c21-a",
        type: "type-answer",
        instruction: "Tulis kalimat ajakan dalam bahasa Jepang untuk mengusulkan waktu bertemu.",
        scenario: "Kamu ingin merundingkan jam pertemuan besok bersama teman sekelasmu.",
        prompt: "Tanyakan: 'Besok mau jam berapa?'",
        accepted: [
          "あした、なんじにしますか",
          "明日、何時にしますか",
          "あしたなんじにしますか",
          "明日何時にしますか"
        ],
        answer: "明日[あした]、何時[なんじ]に しますか",
        answerRomaji: "Ashita, nanji ni shimasu ka",
        explain: "Pola 〜にしますか digunakan saat berdiskusi untuk memutuskan waktu, tempat, atau pilihan bersama lawan bicara."
      },
      {
        id: "s1-c21-b",
        type: "audio-choice",
        instruction: "Dengarkan usulan temanmu berikut, lalu pilih respons bahasa Jepang yang menyetujui dengan sopan.",
        scenario: "Kamu dan temanmu sedang mengatur jam makan siang di akhir pekan.",
        prompt: "Pilih balasan yang tepat untuk menyetujui usulan waktu.",
        audio: "じゅうにじにえきのまえでどうですか。",
        options: [
          "すみません、しりません。",
          "いいえ、けっこうです。",
          "いいですね。そう しましょう。",
          "おつかれさまでした。"
        ],
        optionRomajis: [
          "Sumimasen, shirimasen.",
          "Iie, kekkou desu.",
          "Ii desu ne. Sou shimashou.",
          "O-tsukaresama deshita."
        ],
        answer: 2,
        explain: "いいですね。そう しましょう (Bagus juga. Ayo begitu) adalah respons alami untuk menyetujui usulan waktu dan tempat."
      },
      {
        id: "s1-c21-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk mengusulkan alternatif waktu karena sedikit berhalangan.",
        scenario: "Temanmu mengusulkan jam 6, tetapi pekerjaanmu baru selesai sekitar jam 6.30.",
        prompt: "Ucapkan dengan sopan: 'Kalau jam 7 bagaimana?'",
        accepted: [
          "しちじはどうですか",
          "7じはどうですか",
          "7時はどうですか",
          "七時はどうですか",
          "ななじはどうですか"
        ],
        answer: "7時[しちじ]は どうですか",
        answerRomaji: "Shichiji wa dou desu ka",
        explain: "Pola 〜はどうですか dipakai untuk mengajukan usulan lain saat bernegosiasi soal waktu atau tempat pertemuan."
      },
      {
        id: "s1-c21-d",
        type: "audio-choice",
        instruction: "Dengarkan percakapan negosiasi waktu berikut, lalu pilih keputusan akhirnya.",
        scenario: "Dua orang teman sedang menentukan waktu makan bersama melalui telepon.",
        prompt: "Kapan dan di mana akhirnya mereka sepakat bertemu?",
        audio: "ろくじはちょっとはやいですね。じゃあ、しちじにみせのまえはどうですか。わかりました。そうしましょう。",
        options: [
          "Jam 7 di depan toko.",
          "Jam 6 di depan toko.",
          "Jam 6 di dalam stasiun.",
          "Jam 7 di pintu selatan stasiun."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Jam 6 dianggap terlalu cepat (ちょっとはやいですね), sehingga mereka sepakat bertemu jam 7 di depan toko (しちじに みせのまえ)."
      },
      {
        id: "s1-c21-e",
        type: "audio-choice",
        instruction: "Dengarkan penolakan halus terhadap usulan tempat berikut, lalu pilih maksudnya.",
        scenario: "Temanmu menanggapi usulanmu untuk bertemu di depan kantor pos.",
        prompt: "Mengapa temanmu tidak memilih tempat yang diusulkan?",
        audio: "ゆうびんきょくのまえはあついですから、なかのカフェにしませんか。",
        options: [
          "Karena kantor pos sedang tutup hari Minggu.",
          "Karena dia tidak tahu jalan ke kantor pos.",
          "Karena biaya parkir di sana sangat mahal.",
          "Karena di depan kantor pos panas, jadi ia mengusulkan di dalam kafe."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "あついですから berarti 'karena panas'. Pola 〜にしませんか dipakai untuk mengajukan alternatif tempat yang lebih nyaman."
      }
    ]
  };

  T["22"] = {
    candoNo: "22",
    lesson: 7,
    items: [
      {
        id: "s1-c22-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang yang menjelaskan penyebab keterlambatan akibat kereta.",
        scenario: "Kamu membaca pesan temanmu yang mengabarkan bahwa keretanya berhenti karena gangguan.",
        prompt: "Tulis kalimat: 'Keretanya berhenti.' (bentuk sopan lampau)",
        accepted: [
          "でんしゃがとまりました",
          "電車が止まりました"
        ],
        answer: "電車[でんしゃ]が 止[と]まりました",
        answerRomaji: "Densha ga tomarimashita",
        explain: "電車[でんしゃ]が 止[と]まりました adalah ungkapan umum dalam pesan keterlambatan saat terjadi gangguan atau penundaan kereta."
      },
      {
        id: "s1-c22-b",
        type: "audio-choice",
        instruction: "Dengarkan pesan suara tentang keterlambatan berikut, lalu pilih alasan yang tepat.",
        scenario: "Temanmu mengirim pesan suara karena belum sampai di lokasi janjian.",
        prompt: "Mengapa temanmu terlambat datang?",
        audio: "すみません、みちにまよって、ちょっとおくれます。あとじゅっぷんでつきます。",
        options: [
          "Keretanya berhenti karena cuaca buruk.",
          "Dia tersesat di jalan dan akan sampai 10 menit lagi.",
          "Dia lupa membawa dompet sehingga harus pulang dulu.",
          "Bus yang dinaikinya terjebak macet sekitar 30 menit."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "みちにまよって berarti 'tersesat di jalan', dan あとじゅっぷんでつきます berarti 'akan sampai dalam 10 menit lagi'."
      },
      {
        id: "s1-c22-c",
        type: "type-answer",
        instruction: "Tulis ungkapan balasan yang menenangkan teman yang mengabarkan terlambat.",
        scenario: "Temanmu mengirim pesan: 'ごめん、バスが こんで いて、15分[ふん] 遅[おく]れます。' Kamu ingin menjawab bahwa tidak masalah.",
        prompt: "Tulis dengan sopan: 'Tidak apa-apa. Hati-hati (di jalan).'",
        accepted: [
          "だいじょうぶですよ。きをつけてきてください",
          "大丈夫ですよ。気をつけて来てください",
          "だいじょうぶです。きをつけてください",
          "大丈夫です。気をつけてください",
          "だいじょうぶですよきをつけてきてください",
          "大丈夫ですよ気をつけて来てください"
        ],
        answer: "大丈夫[だいじょうぶ]ですよ。気[き]をつけて 来[き]てください",
        answerRomaji: "Daijoubu desu yo. Ki o tsukete kite kudasai",
        explain: "大丈夫[だいじょうぶ]ですよ menenangkan lawan bicara, lalu 気[き]をつけて 来[き]てください mengingatkannya agar berhati-hati di jalan."
      },
      {
        id: "s1-c22-d",
        type: "audio-choice",
        instruction: "Dengarkan pesan keterlambatan berikut, lalu pilih informasi waktu yang benar.",
        scenario: "Rekan kerjamu mengirim kabar mendadak sebelum rapat makan malam.",
        prompt: "Kapan kira-kira dia akan tiba di tempat janjian?",
        audio: "ごめんなさい。しごとがおわらなくて、にじゅっぷんおくれます。ろくじにじゅっぷんにつきます。",
        options: [
          "Akan terlambat 10 menit dan tiba jam 18.10.",
          "Baru bisa berangkat dari kantor jam 18.20.",
          "Akan terlambat 20 menit dan tiba jam 18.20.",
          "Tidak bisa datang karena pekerjaan baru selesai jam 20.00."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "しごとがおわらなくて berarti 'karena pekerjaan belum selesai', にじゅっぷんおくれます terlambat 20 menit, dan ろくじにじゅっぷんにつきます tiba pukul 18.20."
      },
      {
        id: "s1-c22-e",
        type: "audio-choice",
        instruction: "Dengarkan pesan berikut, lalu pilih tindakan yang diminta pengirim pesan.",
        scenario: "Temanmu terjebak macet dalam perjalanan ke restoran.",
        prompt: "Apa yang diminta temanmu dalam audio tersebut?",
        audio: "じゅうたいでぜんぜんうごきません。さきにレストランにはいって、たべていてください。",
        options: [
          "Dia meminta kita masuk ke restoran dan makan duluan.",
          "Dia meminta kita membatalkan reservasi restoran.",
          "Dia meminta kita menunggu di luar stasiun sampai dia datang.",
          "Dia meminta kita memesankan taksi untuk menjemputnya."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "さきに〜ていてください berarti 'tolong lakukan ~ duluan'. Di sini dia meminta teman-temannya masuk dan makan lebih dulu karena macet (じゅうたい)."
      }
    ]
  };

  T["23"] = {
    candoNo: "23",
    lesson: 7,
    items: [
      {
        id: "s1-c23-a",
        type: "type-answer",
        instruction: "Tulis pesan singkat dalam bahasa Jepang bahwa kamu akan terlambat 30 menit.",
        scenario: "Bus yang kamu naiki datang terlambat sehingga kamu tidak bisa tepat waktu.",
        prompt: "Tulis: 'Saya terlambat 30 menit.' (dengan kata sopan おくれます)",
        accepted: [
          "30ぷんおくれます",
          "30分おくれます",
          "30分遅れます",
          "さんじゅっぷんおくれます",
          "さんじゅっぷん遅れます"
        ],
        answer: "30分[ぷん] おくれます",
        answerRomaji: "Sanjuuppun okuremasu",
        explain: "Sebutkan durasi keterlambatan langsung sebelum 遅[おく]れます. Perhatikan pelafalan 30分[ぷん] adalah さんじゅっぷん."
      },
      {
        id: "s1-c23-b",
        type: "audio-choice",
        instruction: "Dengarkan situasi berikut, lalu pilih pesan bahasa Jepang yang paling tepat untuk dikirim.",
        scenario: "Kamu terlambat bangun sehingga baru akan tiba 15 menit setelah jam janjian.",
        prompt: "Pilih pesan kabar terlambat yang paling sopan dan jelas.",
        audio: "ねぼうしてしまいました。ともだちにめっせーじをおくります。",
        options: [
          "すみません、きのう ねました。あした いきます。",
          "おはよう ございます。きょうは いい 天気[てんき]ですね。",
          "もう 駅[えき]に つきました。どこに いますか。",
          "ごめんなさい。ねぼうして 15分[ふん] 遅[おく]れます。"
        ],
        optionRomajis: [
          "Sumimasen, kinou nemashita. Ashita ikimasu.",
          "Ohayou gozaimasu. Kyou wa ii tenki desu ne.",
          "Mou eki ni tsukimashita. Doko ni imasu ka.",
          "Gomennasai. Nebou shite juugofun okuremasu."
        ],
        answer: 3,
        explain: "Pesan yang tepat harus meminta maaf, menyebut alasan singkat (ねぼうして), dan mencantumkan estimasi terlambat (15分[ふん] 遅[おく]れます)."
      },
      {
        id: "s1-c23-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk mengabarkan alasan terlambat karena salah naik kereta.",
        scenario: "Kamu buru-buru pindah jalur dan baru sadar kereta yang dinaiki menuju arah yang salah.",
        prompt: "Tulis dengan sopan: 'Saya salah naik kereta, jadi agak terlambat.'",
        accepted: [
          "でんしゃをまちがえて、ちょっとおくれます",
          "電車を間違えて、ちょっと遅れます",
          "でんしゃをまちがえてちょっとおくれます",
          "電車をまちがえて、ちょっとおくれます",
          "でんしゃをまちがえて、すこしおくれます",
          "電車を間違えて、少し遅れます"
        ],
        answer: "電車[でんしゃ]を 間違[まちが]えて、ちょっと 遅[おく]れます",
        answerRomaji: "Densha o machigaete, chotto okuremasu",
        explain: "Bentuk て (間違[まちが]えて) menghubungkan alasan langsung dengan akibatnya (ちょっと 遅[おく]れます)."
      },
      {
        id: "s1-c23-d",
        type: "audio-choice",
        instruction: "Dengarkan permintaan teman berikut, lalu pilih pesan singkat yang sesuai.",
        scenario: "Kamu sedang di jalan dan temanmu bertanya kamu sudah sampai mana.",
        prompt: "Pilih balasan yang tepat bahwa kamu akan tiba dalam 5 menit.",
        audio: "いまどこですか。",
        options: [
          "すみません、きのう 買[か]いました。",
          "もう すぐ つきます。あと 5分[ふん]くらいです。",
          "いいえ、バスは ありませんでした。",
          "ごちそうさまでした。おいしかったです。"
        ],
        optionRomajis: [
          "Sumimasen, kinou kaimashita.",
          "Mou sugu tsukimasu. Ato gofun kurai desu.",
          "Iie, basu wa arimasen deshita.",
          "Gochisousama deshita. Oishikatta desu."
        ],
        answer: 1,
        explain: "もう すぐ つきます berarti 'sebentar lagi sampai', dan あと 5分[ふん]くらいです berarti 'kira-kira 5 menit lagi'."
      },
      {
        id: "s1-c23-e",
        type: "audio-choice",
        instruction: "Dengarkan kalimat penutup pesan terlambat berikut, lalu pilih maksudnya.",
        scenario: "Kamu membaca akhir pesan temanmu yang mengabarkan akan tiba 20 menit lagi.",
        prompt: "Apa maksud ungkapan penutup dalam audio tersebut?",
        audio: "おまたせしてすみません。いま、えきをでました。",
        options: [
          "Dia akan langsung pulang karena kelelahan.",
          "Dia belum keluar dari rumah dan meminta menunggu satu jam.",
          "Dia meminta maaf karena membuat menunggu, dan baru saja keluar dari stasiun.",
          "Dia sudah berada di depan pintu masuk restoran sejak tadi."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "おまたせしてすみません adalah ungkapan sopan untuk meminta maaf karena membuat orang menunggu, diikuti kabar いま、えきをでました (baru keluar stasiun)."
      }
    ]
  };

  /* =========================================================================
   * BAB 8 (Can-do 24–26): 野球[やきゅう]、した こと ありますか
   * ========================================================================= */
  T["24"] = {
    candoNo: "24",
    lesson: 8,
    items: [
      {
        id: "s1-c24-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk menanyakan pengalaman sebelum mengajak teman.",
        scenario: "Kamu punya dua tiket menonton pertandingan bisbol akhir pekan ini.",
        prompt: "Tanyakan dengan sopan: 'Apakah kamu pernah menonton bisbol?'",
        accepted: [
          "やきゅうをみたことがありますか",
          "野球を見たことがありますか",
          "やきゅう、みたことがありますか",
          "野球、見たことがありますか",
          "やきゅうをみたことありますか",
          "野球を見たことありますか"
        ],
        answer: "野球[やきゅう]を 見[み]た ことが ありますか",
        answerRomaji: "Yakyuu o mita koto ga arimasu ka",
        explain: "Pola kata kerja bentuk た + ことが ありますか digunakan untuk menanyakan pengalaman lawan bicara sebelum mengajaknya."
      },
      {
        id: "s1-c24-b",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang pengalaman berikut, lalu pilih respons bahasa Jepang yang alami.",
        scenario: "Rekan kerjamu menanyakan apakah kamu sudah pernah mengunjungi kebun binatang di kota itu.",
        prompt: "Pilih balasan yang tepat jika kamu belum pernah pergi.",
        audio: "もう、どうぶつえんにいきましたか。",
        options: [
          "いいえ、まだです。行[い]って みたいです。",
          "はい、きのう 食[た]べました。",
          "いいえ、あまり 高[たか]くないです。",
          "はい、30分[ぷん] 遅[おく]れました。"
        ],
        optionRomajis: [
          "Iie, mada desu. Itte mitai desu.",
          "Hai, kinou tabemashita.",
          "Iie, amari takakunai desu.",
          "Hai, sanjuuppun okuremashita."
        ],
        answer: 0,
        explain: "いいえ、まだです berarti 'belum'. Menambahkan 行[い]って みたいです (saya ingin mencoba pergi) membuka jalan untuk diajak bersama."
      },
      {
        id: "s1-c24-c",
        type: "type-answer",
        instruction: "Tulis kalimat ajakan bahasa Jepang kepada teman untuk pergi makan bersama.",
        scenario: "Temanmu bilang belum pernah mencoba restoran ramen yang baru buka di dekat stasiun.",
        prompt: "Ajak dengan sopan: 'Mau pergi bersama tidak?'",
        accepted: [
          "いっしょにいきませんか",
          "一緒に行きませんか",
          "いっしょに、いきませんか",
          "一緒に、行きませんか"
        ],
        answer: "一緒[いっしょ]に 行[い]きませんか",
        answerRomaji: "Issho ni ikimasen ka",
        explain: "Pola 〜ませんか adalah cara sopan dan halus untuk mengajak seseorang melakukan sesuatu bersama."
      },
      {
        id: "s1-c24-d",
        type: "audio-choice",
        instruction: "Dengarkan percakapan ajakan berikut, lalu pilih jawaban yang benar.",
        scenario: "Seorang teman menanyakan minatmu soal film lalu mengajakmu.",
        prompt: "Apa yang sebenarnya ingin dilakukan pembicara?",
        audio: "えいが、すきですか。こんどのにちようび、あたらしいアニメのえいがをみにいきませんか。",
        options: [
          "Dia ingin meminjam DVD film animasi di rumahmu.",
          "Dia menanyakan apakah kamu sudah menonton film kemarin.",
          "Dia mengajak menonton pertandingan olahraga hari Sabtu.",
          "Dia menanyakan apakah kamu suka film, lalu mengajak menonton film animasi baru hari Minggu nanti."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "Audio dimulai dengan pertanyaan minat (えいが、すきですか) lalu mengajak menonton film anime baru hari Minggu (こんどのにちようび…みにいきませんか)."
      },
      {
        id: "s1-c24-e",
        type: "audio-choice",
        instruction: "Dengarkan balasan terhadap ajakan berikut, lalu pilih pernyataan yang benar.",
        scenario: "Kamu mengajak rekanmu pergi ke festival musim panas akhir pekan ini.",
        prompt: "Bagaimana tanggapan rekanmu terhadap ajakanmu?",
        audio: "わあ、おまつり、いったことがないので、ぜひいきたいです。",
        options: [
          "Dia menolak karena sudah pernah pergi berkali-kali.",
          "Dia sangat ingin ikut karena belum pernah pergi ke festival.",
          "Dia tidak suka suasana festival yang ramai.",
          "Dia akan ikut kalau acaranya dipindahkan ke minggu depan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "いったことがないので berarti 'karena belum pernah pergi', dan ぜひいきたいです menunjukkan antusiasme untuk ikut."
      }
    ]
  };

  T["25"] = {
    candoNo: "25",
    lesson: 8,
    items: [
      {
        id: "s1-c25-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk berdiskusi rencana kegiatan berikutnya saat jalan bersama.",
        scenario: "Kamu dan temanmu baru saja selesai makan siang di pusat perbelanjaan.",
        prompt: "Tanyakan dengan sopan: 'Setelah ini, mau bagaimana?'",
        accepted: [
          "このあと、どうしますか",
          "この後、どうしますか",
          "このあとどうしますか",
          "この後どうしますか"
        ],
        answer: "この 後[あと]、どう しますか",
        answerRomaji: "Kono ato, dou shimasu ka",
        explain: "この 後[あと]、どう しますか sangat umum dipakai saat sedang keluar bersama untuk menanyakan agenda berikutnya."
      },
      {
        id: "s1-c25-b",
        type: "audio-choice",
        instruction: "Dengarkan usulan saat jalan bersama berikut, lalu pilih maksud yang tepat.",
        scenario: "Temanmu mengusulkan sesuatu setelah kalian selesai berkeliling museum.",
        prompt: "Apa yang diusulkan oleh temanmu?",
        audio: "つかれたので、そこのカフェでおちゃをのみませんか。",
        options: [
          "Langsung pulang ke rumah karena sudah malam.",
          "Berbelanja suvenir di toko lantai bawah.",
          "Minum teh/ngopi di kafe sana karena sudah lelah.",
          "Makan malam di restoran kari dekat stasiun."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "つかれたので berarti 'karena capek', dan おちゃをのみませんか mengajak berhenti sejenak untuk minum teh atau kopi di kafe."
      },
      {
        id: "s1-c25-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk mengusulkan pergi ke toko kue setelah makan.",
        scenario: "Kamu ingin membeli oleh-oleh sebelum pulang bersama teman.",
        prompt: "Ucapkan dengan sopan: 'Tidak mampir/pergi ke toko kue dulu?' (gunakan ケーキ屋[や] dengan bentuk 〜ませんか)",
        accepted: [
          "ケーキやにいきませんか",
          "ケーキ屋に行きませんか",
          "ケーキやへいきませんか",
          "ケーキ屋へ行きませんか"
        ],
        answer: "ケーキ屋[や]に 行[い]きませんか",
        answerRomaji: "Keekiya ni ikimasen ka",
        explain: "Untuk mengusulkan tujuan berikutnya saat jalan bersama, cukup sebutkan tempat + に 行[い]きませんか."
      },
      {
        id: "s1-c25-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan teman berikut, lalu pilih jawaban bahasa Jepang yang paling alami.",
        scenario: "Kalian sedang berjalan di taman dan mulai agak mendung.",
        prompt: "Pilih saran lanjutan yang tepat.",
        audio: "つぎ、どこへいきたいですか。",
        options: [
          "あそこにある お土産[みやげ]屋[や]を 見[み]てみましょう。",
          "いいえ、まだ 食[た]べて いません。",
          "お久[ひさ]しぶりです。元気[げんき]ですか。",
          "すみません、電車[でんしゃ]が 止[と]まりました。"
        ],
        optionRomajis: [
          "Asoko ni aru o-miyageya o mite mimashou.",
          "Iie, mada tabete imasen.",
          "O-hisashiburi desu. Genki desu ka.",
          "Sumimasen, densha ga tomarimashita."
        ],
        answer: 0,
        explain: "Audio menanyakan ke mana ingin pergi selanjutnya (つぎ、どこへいきたいですか). Pola 〜てみましょう mengajak melihat-lihat toko oleh-oleh di sana."
      },
      {
        id: "s1-c25-e",
        type: "audio-choice",
        instruction: "Dengarkan diskusi rencana berikutnya, lalu pilih kesimpulan yang benar.",
        scenario: "Dua orang teman selesai menonton bioskop pada sore hari.",
        prompt: "Apa rencana yang akhirnya mereka pilih?",
        audio: "ほんやによってから、ごはんをたべにいきましょう。いいですね、そうしましょう。",
        options: [
          "Makan dulu baru pergi ke toko buku.",
          "Langsung makan lalu pulang tanpa mampir ke toko buku.",
          "Pergi ke toko buku lalu langsung pulang ke rumah.",
          "Mampir ke toko buku dulu, baru pergi makan bersama."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "Pola 〜てから menyatakan urutan kegiatan. ほんやによってから (setelah mampir ke toko buku), baru ごはんをたべにいきましょう (pergi makan)."
      }
    ]
  };

  T["26"] = {
    candoNo: "26",
    lesson: 8,
    items: [
      {
        id: "s1-c26-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan kesan tentang acara yang baru dihadiri.",
        scenario: "Kamu dan temanmu baru saja keluar dari kebun binatang setelah melihat panda.",
        prompt: "Ucapkan dengan sopan: 'Pandanya lucu sekali.' (lampau sopan, tanpa kata 'sekali')",
        accepted: [
          "パンダがかわいかったです",
          "ぱんだがかわいかったです"
        ],
        answer: "パンダが かわいかったです",
        answerRomaji: "Panda ga kawaikatta desu",
        explain: "Untuk menyampaikan kesan tentang acara yang sudah selesai, gunakan kata sifat bentuk lampau sopan: かわいい → かわいかったです."
      },
      {
        id: "s1-c26-b",
        type: "audio-choice",
        instruction: "Dengarkan kesan temanmu setelah menonton konser, lalu pilih maksud yang tepat.",
        scenario: "Kalian baru saja keluar dari gedung konser bersama.",
        prompt: "Apa kesan temanmu terhadap konser tersebut?",
        audio: "うたがほんとうによくて、たのしかったです。またいきたいですね。",
        options: [
          "Suaranya terlalu keras sehingga dia agak lelah.",
          "Lagunya sangat bagus dan menyenangkan, ingin pergi lagi.",
          "Konsernya membosankan karena terlalu lama.",
          "Tiketnya terlalu mahal meskipun tempatnya nyaman."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "うたがほんとうによくて (lagunya benar-benar bagus) dan たのしかったです (menyenangkan) adalah kesan positif, diikuti ajakan またいきたいですね."
      },
      {
        id: "s1-c26-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk mengatakan bahwa acara tadi sangat menyenangkan.",
        scenario: "Dalam perjalanan pulang dari festival musik, temanmu bertanya bagaimana kesanmu.",
        prompt: "Ucapkan dengan sopan: 'Sangat menyenangkan!' (gunakan とても + たのしかったです)",
        accepted: [
          "とてもたのしかったです",
          "とても楽しかったです",
          "すごくたのしかったです",
          "すごく楽しかったです"
        ],
        answer: "とても 楽[たの]しかったです",
        answerRomaji: "Totemo tanoshikatta desu",
        explain: "とても 楽[たの]しかったです adalah cara paling umum dan hangat untuk menyampaikan kesan positif setelah acara bersama."
      },
      {
        id: "s1-c26-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan teman berikut, lalu pilih balasan kesan bahasa Jepang yang alami.",
        scenario: "Temanmu menanyakan bagian mana yang paling kamu sukai dari pameran seni tadi.",
        prompt: "Pilih kalimat kesan yang paling tepat.",
        audio: "きょうのイベント、どうでしたか。",
        options: [
          "あした、なんじに しますか。",
          "はい、もう 予約[よやく]しました。",
          "人[ひと]が 多[おお]かったですが、すごく おもしろかったです。",
          "いいえ、まだ 行[い]った ことが ありません。"
        ],
        optionRomajis: [
          "Ashita, nanji ni shimasu ka.",
          "Hai, mou yoyaku shimashita.",
          "Hito ga ookatta desu ga, sugoku omoshirokatta desu.",
          "Iie, mada itta koto ga arimasen."
        ],
        answer: 2,
        explain: "Pola 〜ましたが、〜かったです (meski agak ..., tetapi ...) memberi kesan yang seimbang dan alami saat membicarakan acara yang baru selesai."
      },
      {
        id: "s1-c26-e",
        type: "audio-choice",
        instruction: "Dengarkan komentar temanmu tentang pertandingan olahraga berikut, lalu pilih maksudnya.",
        scenario: "Kalian berjalan pulang setelah menonton pertandingan sepak bola.",
        prompt: "Bagaimana pendapat temanmu tentang pertandingan itu?",
        audio: "ちょっとざんねんでしたが、さいごまですごかったですね。",
        options: [
          "Pertandingannya dibatalkan di tengah jalan karena hujan.",
          "Dia mengantuk sejak awal karena pertandingannya lambat.",
          "Dia tidak menonton sampai selesai karena harus pulang lebih awal.",
          "Agak disayangkan hasilnya, tetapi sampai akhir pertandingannya luar biasa."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ちょっとざんねんでしたが berarti 'agak disayangkan', sedangkan さいごまですごかったですね berarti 'luar biasa sampai akhir'."
      }
    ]
  };

  /* =========================================================================
   * BAB 9 (Can-do 27–30): 読[よ]み 方[かた]を 教[おし]えて もらえませんか
   * ========================================================================= */
  T["27"] = {
    candoNo: "27",
    lesson: 9,
    items: [
      {
        id: "s1-c27-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menceritakan tempat kamu belajar bahasa Jepang.",
        scenario: "Rekan kerjamu kagum karena kamu bisa bahasa Jepang dan bertanya di mana kamu belajar.",
        prompt: "Jawab dengan sopan: 'Saya belajar di sekolah di negara (saya).'",
        accepted: [
          "くにのがっこうでべんきょうしました",
          "国の学校で勉強しました",
          "くにのがっこうで勉強しました",
          "国のがっこうでべんきょうしました"
        ],
        answer: "国[くに]の 学校[がっこう]で 勉強[べんきょう]しました",
        answerRomaji: "Kuni no gakkou de benkyou shimashita",
        explain: "Gunakan partikel で untuk menyatakan tempat melakukan kegiatan belajar, dan bentuk lampau 勉強[べんきょう]しました untuk pengalaman belajar."
      },
      {
        id: "s1-c27-b",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang pengalaman belajar berikut, lalu pilih jawaban bahasa Jepang yang tepat.",
        scenario: "Seorang guru di pusat komunitas menanyakan lamanya kamu belajar bahasa Jepang.",
        prompt: "Pilih balasan yang sesuai dengan pertanyaan di audio.",
        audio: "どのくらいにほんごをべんきょうしましたか。",
        options: [
          "2年[ねん]くらい 勉強[べんきょう]しました。",
          "はい、駅[えき]の そばで 勉強[べんきょう]しました。",
          "いいえ、毎日[まいにち] じゃ ありません。",
          "これから ケーキを 買[か]いに 行[い]きます。"
        ],
        optionRomajis: [
          "Ninen kurai benkyou shimashita.",
          "Hai, eki no soba de benkyou shimashita.",
          "Iie, mainichi ja arimasen.",
          "Korekara keeki o kai ni ikimasu."
        ],
        answer: 0,
        explain: "どのくらい menanyakan durasi waktu belajar. Jawaban yang tepat adalah 2年[ねん]くらい 勉強[べんきょう]しました (sekitar 2 tahun)."
      },
      {
        id: "s1-c27-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan cara kamu belajar bahasa Jepang.",
        scenario: "Temanmu mengira kamu ikut kursus mahal, padahal kamu belajar secara mandiri di internet.",
        prompt: "Tulis dengan sopan: 'Saya belajar sendiri.' (gunakan ひとり / 独学[どくがく] dengan 勉強[べんきょう]しました)",
        accepted: [
          "ひとりでべんきょうしました",
          "一人で勉強しました",
          "じぶんでべんきょうしました",
          "自分で勉強しました",
          "どくがくでべんきょうしました",
          "独学で勉強しました"
        ],
        answer: "一人[ひとり]で 勉強[べんきょう]しました",
        answerRomaji: "Hitori de benkyou shimashita",
        explain: "一人[ひとり]で berarti 'sendirian'. Partikel で menandai cara atau metode saat melakukan sesuatu."
      },
      {
        id: "s1-c27-d",
        type: "audio-choice",
        instruction: "Dengarkan cerita singkat tentang pengalaman belajar berikut, lalu pilih pernyataan yang benar.",
        scenario: "Kamu sedang mendengarkan teman barumu bercerita saat istirahat.",
        prompt: "Bagaimana dia belajar bahasa Jepang sebelumnya?",
        audio: "だいがくでいちねんべんきょうしてから、にほんのアニメをみて、りすにんぐをれんしゅうしました。",
        options: [
          "Dia tidak pernah belajar di universitas, hanya menonton berita.",
          "Dia belajar setahun di universitas, lalu melatih mendengarkan lewat anime Jepang.",
          "Dia belajar di Jepang selama dua tahun bersama temannya.",
          "Dia melatih membaca kanji dengan menulis buku harian setiap pagi."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "だいがくでいちねんべんきょうしてから (setelah belajar setahun di universitas) diikuti にほんのアニメをみて、りすにんぐをれんしゅうしました."
      },
      {
        id: "s1-c27-e",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan cara belajar berikut, lalu pilih maksud yang tepat.",
        scenario: "Seorang senior di tempat kerja membagikan pengalaman belajarnya.",
        prompt: "Apa yang dia gunakan untuk belajar bahasa Jepang?",
        audio: "すまほのあぷりでまいにちじゅっぷんずつかんじをおぼえています。",
        options: [
          "Dia membaca koran cetak selama satu jam di malam hari.",
          "Dia mengikuti les privat setiap akhir pekan di balai kota.",
          "Dia menghafal kanji 10 menit setiap hari memakai aplikasi ponsel.",
          "Dia menonton film Jepang tanpa teks terjemahan setiap hari Minggu."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "すまほのあぷりで berarti 'dengan aplikasi ponsel', dan まいにちじゅっぷんずつ berarti '10 menit setiap hari'."
      }
    ]
  };

  T["28"] = {
    candoNo: "28",
    lesson: 9,
    items: [
      {
        id: "s1-c28-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk mengatakan kemampuan yang kamu kuasai dalam bahasa Jepang.",
        scenario: "Guru kelas bertanya bagian mana dari belajar bahasa Jepang yang menurutmu mudah.",
        prompt: "Tulis dengan sopan: 'Saya mahir/jago percakapan.' (gunakan 会話[かいわ] dan 得意[とくい]です)",
        accepted: [
          "かいわはとくいです",
          "会話は得意です",
          "かいわがとくいです",
          "会話が得意です"
        ],
        answer: "会話[かいわ]は 得意[とくい]です",
        answerRomaji: "Kaiwa wa tokui desu",
        explain: "得意[とくい]です dipakai untuk menyatakan bidang yang dikuasai dengan baik. Lawan katanya adalah 苦手[にがて]です (kurang mahir/lemah)."
      },
      {
        id: "s1-c28-b",
        type: "audio-choice",
        instruction: "Dengarkan komentar temanmu tentang belajar bahasa Jepang, lalu pilih maksudnya.",
        scenario: "Teman sekelasmu mengeluh sedikit setelah kuis kanji.",
        prompt: "Apa yang dirasakan temanmu tentang kanji?",
        audio: "にほんごのはつおんはかんたんですが、かんじをおぼえるのがとてもにがてです。",
        options: [
          "Dia kesulitan menghafal kanji dan tidak suka berbicara.",
          "Menurut dia pelafalan sulit, tetapi menulis kanji sangat mudah.",
          "Dia sudah hafal semua kanji dasar sejak tahun lalu.",
          "Menurut dia pelafalan mudah, tetapi dia kurang mahir menghafal kanji."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "はつおんはかんたんですが (pelafalan mudah, tetapi) diikuti かんじをおぼえるのがとてもにがてです (sangat lemah dalam menghafal kanji)."
      },
      {
        id: "s1-c28-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk mengungkapkan kesan bahwa kanji itu sulit.",
        scenario: "Kamu sedang berdiskusi santai dengan rekan kerja mengenai bahasa Jepang.",
        prompt: "Tulis dengan sopan: 'Kanji itu sulit.' (gunakan 漢字[かんじ] dan 難[むずか]しいです)",
        accepted: [
          "かんじはむずかしいです",
          "漢字は難しいです",
          "かんじがむずかしいです",
          "漢字が難しいです"
        ],
        answer: "漢字[かんじ]は 難[むずか]しいです",
        answerRomaji: "Kanji wa muzukashii desu",
        explain: "Partikel は menandai topik (漢字[かんじ]), diikuti kata sifat 難[むずか]しいです (sulit)."
      },
      {
        id: "s1-c28-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan berikut, lalu pilih respons bahasa Jepang yang sesuai.",
        scenario: "Seorang teman Jepang bertanya tentang bagian yang paling seru dari belajar bahasa Jepang.",
        prompt: "Pilih komentar yang paling tepat tentang belajar bahasa Jepang.",
        audio: "にほんごのべんきょう、どうですか。",
        options: [
          "けいごは 難[むずか]しいですが、おもしろいです。",
          "はい、駅[えき]の そばに 住[す]んでいます。",
          "いいえ、今[いま]は 食[た]べたくありません。",
          "明日[あした]、7時[しちじ]に 会[あ]いましょう。"
        ],
        optionRomajis: [
          "Keigo wa muzukashii desu ga, omoshiroi desu.",
          "Hai, eki no soba ni sunde imasu.",
          "Iie, ima wa tabetaku arimasen.",
          "Ashita, shichiji ni aimashou."
        ],
        answer: 0,
        explain: "Audio menanyakan kesan belajar bahasa Jepang (どうですか). けいごは 難[むずか]しいですが、おもしろいです menyampaikan kesan jujur yang seimbang."
      },
      {
        id: "s1-c28-e",
        type: "audio-choice",
        instruction: "Dengarkan ungkapan temanmu berikut, lalu pilih kesimpulan yang benar.",
        scenario: "Temanmu bercerita mengenai kemajuan belajar bahasanya selama enam bulan di Jepang.",
        prompt: "Bagian apa yang sudah membaik bagi pembicara?",
        audio: "さいしょはぜんぜんわかりませんでしたが、いまはすこしききとれるようになりました。",
        options: [
          "Sekarang dia sudah lancar membaca koran tanpa kamus.",
          "Awalnya tidak mengerti sama sekali, tetapi sekarang sudah mulai bisa menangkap ucapan.",
          "Dia merasa kemampuan mendengarkannya malah menurun akhir-akhir ini.",
          "Dia masih belum berani menyapa tetangganya dengan bahasa Jepang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "ききとれるようになりました berarti 'sudah menjadi bisa menangkap/mendengar ucapan' dengan lebih baik dibandingkan sebelumnya."
      }
    ]
  };

  T["29"] = {
    candoNo: "29",
    lesson: 9,
    items: [
      {
        id: "s1-c29-a",
        type: "type-answer",
        instruction: "Tulis permintaan tolong yang sopan dalam bahasa Jepang untuk menanyakan cara baca kanji.",
        scenario: "Ada tulisan kanji pada surat dari kantor kota yang tidak bisa kamu baca.",
        prompt: "Minta tolong dengan sopan: 'Bisakah mengajari saya cara bacanya?' (gunakan 教[おし]えて もらえませんか)",
        accepted: [
          "よみかたをおしえてもらえませんか",
          "読み方を教えてもらえませんか",
          "よみかたをおしえていただけませんか",
          "読み方を教えていただけませんか"
        ],
        answer: "読[よ]み 方[かた]を 教[おし]えて もらえませんか",
        answerRomaji: "Yomikata o oshiete moraemasen ka",
        explain: "Pola 〜て もらえませんか adalah cara sopan dan alami untuk meminta bantuan kepada rekan kerja, teman, atau kenalan."
      },
      {
        id: "s1-c29-b",
        type: "audio-choice",
        instruction: "Dengarkan permintaan bantuan berikut, lalu pilih respons bahasa Jepang yang ramah dan menyetujui.",
        scenario: "Temanmu meminta tolong memeriksa email bahasa Jepang yang baru ditulisnya.",
        prompt: "Pilih balasan yang tepat untuk bersedia membantu.",
        audio: "すみません、このめーるのにほんごをチェックしてもらえませんか。",
        options: [
          "いいえ、まだ 帰[かえ]りません。",
          "ごちそうさまでした。",
          "いいですよ。ちょっと 見[み]せて ください。",
          "はい、駅[えき]の 南口[みなみぐち]です。"
        ],
        optionRomajis: [
          "Iie, mada kaerimasen.",
          "Gochisousama deshita.",
          "Ii desu yo. Chotto misete kudasai.",
          "Hai, eki no minamiguchi desu."
        ],
        answer: 2,
        explain: "いいですよ。ちょっと 見[み]せて ください (Boleh. Coba perlihatkan sebentar) adalah jawaban alami saat bersedia mengecek tulisan."
      },
      {
        id: "s1-c29-c",
        type: "type-answer",
        instruction: "Tulis permintaan tolong dalam bahasa Jepang agar lawan bicara menulisnya.",
        scenario: "Rekanmu menyebutkan alamat toko dalam bahasa Jepang, tetapi kamu sulit mengingatnya.",
        prompt: "Minta tolong dengan sopan: 'Bisakah menuliskannya (di sini)?' (gunakan 書[か]いて もらえませんか)",
        accepted: [
          "かいてもらえませんか",
          "書いてもらえませんか",
          "ここにかいてもらえませんか",
          "ここに書いてもらえませんか"
        ],
        answer: "書[か]いて もらえませんか",
        answerRomaji: "Kaite moraemasen ka",
        explain: "Bentuk て (書[か]いて) + もらえませんか digunakan ketika meminta seseorang membantu menuliskan kata atau informasi yang kurang jelas."
      },
      {
        id: "s1-c29-d",
        type: "audio-choice",
        instruction: "Dengarkan permintaan bantuan saat kesulitan bahasa Jepang berikut, lalu pilih maksudnya.",
        scenario: "Seorang rekan asing berbicara kepada staf administrasi di kantor.",
        prompt: "Apa bantuan yang diminta dalam audio?",
        audio: "もういちどゆっくりはなしてもらえませんか。",
        options: [
          "Meminta staf mengirimkan formulir lewat email.",
          "Meminta staf menjelaskan dengan bahasa Inggris.",
          "Meminta staf menulis arti kata di buku catatan.",
          "Meminta staf mengulang ucapannya sekali lagi dengan lebih pelan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "もういちど (sekali lagi) dan ゆっくりはなして (berbicara dengan pelan) adalah ungkapan penting saat tidak menangkap ucapan lawan bicara."
      },
      {
        id: "s1-c29-e",
        type: "audio-choice",
        instruction: "Dengarkan permintaan berikut, lalu pilih barang atau tindakan yang dimaksud.",
        scenario: "Seorang teman sedang mengisi formulir lamaran kerja di meja.",
        prompt: "Apa yang sebenarnya dia butuhkan?",
        audio: "このしょるいのかきかたがわからないんですが、てつだってもらえませんか。",
        options: [
          "Bantuan untuk memahami cara mengisi dokumen tersebut.",
          "Pulpen baru karena tintanya habis.",
          "Fotokopi paspor dan kartu identitas.",
          "Prangko untuk mengirim amplop ke kantor pos."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "しょるいのかきかた berarti 'cara menulis/mengisi dokumen', dan てつだってもらえませんか berarti 'bisakah kamu membantu saya?'."
      }
    ]
  };

  T["30"] = {
    candoNo: "30",
    lesson: 9,
    items: [
      {
        id: "s1-c30-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk meminta saran cara latihan yang efektif.",
        scenario: "Kamu ingin bertanya di forum belajar online tentang cara berlatih percakapan bahasa Jepang.",
        prompt: "Tanyakan dengan sopan: 'Apakah ada cara latihan yang bagus?' (gunakan 練習[れんしゅう]の し方[かた])",
        accepted: [
          "いいれんしゅうのしかたがありますか",
          "いい練習のし方がありますか",
          "いいれんしゅうのしかた、ありますか",
          "いい練習のし方、ありますか"
        ],
        answer: "いい 練習[れんしゅう]の し方[かた]が ありますか",
        answerRomaji: "Ii renshuu no shikata ga arimasu ka",
        explain: "し方[かた] (cara melakukan) dapat digabung dengan kata benda verba seperti 練習[れんしゅう] (latihan) menjadi 練習[れんしゅう]の し方[かた]."
      },
      {
        id: "s1-c30-b",
        type: "audio-choice",
        instruction: "Dengarkan saran dari forum belajar berikut, lalu pilih rekomendasi yang tepat.",
        scenario: "Seorang anggota forum membalas pertanyaan tentang cara cepat terbiasa mendengar bahasa Jepang.",
        prompt: "Apa metode belajar yang disarankan?",
        audio: "まいにちみじかいにゅーすのらじおをきいて、あたらしいことばをメモするのがおすすめです。",
        options: [
          "Membeli buku tata bahasa yang tebal dan menghafal seluruh halaman.",
          "Mendengarkan radio berita singkat setiap hari lalu mencatat kosakata baru.",
          "Hanya berlatih menulis huruf katakana selama satu jam per hari.",
          "Menghindari mendengarkan berita karena bahasanya terlalu cepat."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Pola 〜のがおすすめです berarti 'disarankan untuk ~'. Sarannya adalah mendengarkan berita radio singkat (みじかいにゅーすのらじお) dan mencatat kosakata baru (メモする)."
      },
      {
        id: "s1-c30-c",
        type: "type-answer",
        instruction: "Tulis saran belajar singkat dalam bahasa Jepang dengan pola 〜のが おすすめです.",
        scenario: "Ada pembelajar pemula di forum yang bertanya cara melatih membaca kalimat pendek.",
        prompt: "Tulis dengan sopan: 'Disarankan untuk menulis buku harian.' (gunakan 日記[にっき]を 書[か]く)",
        accepted: [
          "にっきをかくのがおすすめです",
          "日記を書くのがおすすめです",
          "にっきをかくのが、おすすめです",
          "日記を書くのが、おすすめです"
        ],
        answer: "日記[にっき]を 書[か]くのが おすすめです",
        answerRomaji: "Nikki o kaku no ga osusume desu",
        explain: "Bentuk kamus kata kerja (書[か]く) diikuti のが おすすめです digunakan untuk merekomendasikan kebiasaan atau metode belajar."
      },
      {
        id: "s1-c30-d",
        type: "audio-choice",
        instruction: "Dengarkan postingan balasan di forum berikut, lalu pilih maksudnya.",
        scenario: "Seorang pengguna berpengalaman menyarankan cara melatih percakapan.",
        prompt: "Apa saran yang dia berikan?",
        audio: "まちがえてもだいじょうぶですから、みせのひとやスーパーのていいんとたくさんはなしてみてください。",
        options: [
          "Hafalkan dulu semua kamus sebelum mulai bicara dengan orang Jepang.",
          "Jangan pernah berbicara di supermarket agar tidak mengganggu.",
          "Jangan takut salah dan cobalah sering berbicara dengan staf toko atau minimarket.",
          "Sewa penerjemah setiap kali berbelanja di sekitar rumah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "まちがえてもだいじょうぶ berarti 'tidak masalah walau salah', dan 〜てみてください mengajak pembaca mencoba mempraktikkannya."
      },
      {
        id: "s1-c30-e",
        type: "audio-choice",
        instruction: "Dengarkan komentar forum berikut, lalu pilih pernyataan yang sesuai.",
        scenario: "Dua anggota forum berdiskusi tentang cara menghafal kanji.",
        prompt: "Mengapa pembicara menyukai metode tersebut?",
        audio: "ただよむだけより、ノートにさんかいずつかいたほうが、ずっとわすれにくいですよ。",
        options: [
          "Karena cukup membaca sekilas sudah langsung hafal selamanya.",
          "Karena tidak perlu membeli buku tulis sama sekali.",
          "Karena cara itu hanya membutuhkan waktu satu menit untuk seratus kanji.",
          "Karena menulis di buku tiga kali setiap kanji jauh lebih sulit terlupakan daripada sekadar membaca."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "Pola 〜より〜たほうが berarti 'lebih baik ~ daripada ~'. わすれにくい berarti 'tidak mudah lupa / lebih melekat'."
      }
    ]
  };

  /* =========================================================================
   * BAB 10 (Can-do 31–34): 日本語[にほんご] 教室[きょうしつ]に 参加[さんか]したいんですが…
   * ========================================================================= */
  T["31"] = {
    candoNo: "31",
    lesson: 10,
    items: [
      {
        id: "s1-c31-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk menanyakan hari dan jam suatu kelas di balai warga.",
        scenario: "Kamu melihat brosur kelas memasak tetapi tidak menemukan informasi jadwalnya.",
        prompt: "Tanyakan dengan sopan: 'Hari apa dan jam berapa (kelasnya)?'",
        accepted: [
          "なんようびのなんじですか",
          "何曜日の何時ですか",
          "いつですか",
          "なんようびとなんじですか",
          "何曜日と何時ですか"
        ],
        answer: "何曜日[なんようび]の 何時[なんじ]ですか",
        answerRomaji: "Nanyoubi no nanji desu ka",
        explain: "何曜日[なんようび] menanyakan hari dalam seminggu dan 何時[なんじ] menanyakan jam pelaksanaannya."
      },
      {
        id: "s1-c31-b",
        type: "audio-choice",
        instruction: "Dengarkan pengumuman kelas di balai warga berikut, lalu pilih informasi yang benar.",
        scenario: "Staf balai warga membacakan rincian kelas kaligrafi Jepang (書道[しょどう]).",
        prompt: "Kapan dan di mana kelas tersebut diadakan?",
        audio: "しょどうきょうしつはまいしゅうかようびのごぜんじゅうじから、こうみんかんのにかいのへやであります。",
        options: [
          "Setiap Selasa mulai jam 10 pagi di ruang lantai 2 balai warga.",
          "Setiap Kamis mulai jam 10 malam di ruang lantai 1 perpustakaan.",
          "Setiap Sabtu mulai jam 2 siang di balai kota.",
          "Setiap Senin mulai jam 9 pagi di taman kota."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "まいしゅうかようび (setiap Selasa), ごぜんじゅうじから (mulai pukul 10 pagi), dan こうみんかんのにかい (lantai 2 balai warga)."
      },
      {
        id: "s1-c31-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk memastikan biaya pendaftaran kelas.",
        scenario: "Kamu membaca poster kelas ikebana di papan pengumuman tetapi belum yakin soal biayanya.",
        prompt: "Tanyakan dengan sopan: 'Berapa biayanya?' (gunakan いくらですか)",
        accepted: [
          "いくらですか",
          "おかねはいくらですか",
          "お金はいくらですか",
          "ひようはいくらですか",
          "費用はいくらですか",
          "さんかひはいくらですか",
          "参加費はいくらですか"
        ],
        answer: "いくらですか",
        answerRomaji: "Ikura desu ka",
        explain: "Untuk menanyakan harga atau biaya kursus secara ringkas, cukup gunakan いくらですか atau 参加費[さんかひ]は いくらですか."
      },
      {
        id: "s1-c31-d",
        type: "audio-choice",
        instruction: "Dengarkan informasi biaya dan kuota kursus berikut, lalu pilih pernyataan yang sesuai.",
        scenario: "Kamu mendengarkan informasi di papan pengumuman audio pusat komunitas.",
        prompt: "Apa syarat penting dari kelas yoga tersebut?",
        audio: "さんかひはむりょうですが、もうしこみはすいようびまでです。",
        options: [
          "Biayanya 1.000 yen dan bisa langsung datang tanpa daftar.",
          "Biayanya gratis, tetapi pendaftaran ditutup paling lambat hari Rabu.",
          "Kelas hanya dibuka hari Rabu dan berbayar bulanan.",
          "Pendaftaran dilakukan hari Jumat pagi sebelum kelas mulai."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "むりょう berarti 'gratis', dan もうしこみはすいようびまでです berarti 'pendaftaran paling lambat sampai hari Rabu'."
      },
      {
        id: "s1-c31-e",
        type: "audio-choice",
        instruction: "Dengarkan pengumuman barang bawaan berikut, lalu pilih daftar yang benar.",
        scenario: "Peserta baru menerima arahan sebelum kelas memasak makanan Jepang.",
        prompt: "Apa yang harus dibawa oleh peserta?",
        audio: "もちものはエプロンとたおるです。ざいりょうはこちらでよういします。",
        options: [
          "Wajan dan pisau dapur sendiri dari rumah.",
          "Bahan masakan lengkap dan uang tunai tambahan.",
          "Celemek dan handuk kecil; bahan masakan disiapkan panitia.",
          "Tidak perlu membawa apa pun karena semuanya dipinjamkan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "もちもの berarti 'barang yang harus dibawa' (celemek dan handuk). ざいりょうはこちらでよういします berarti 'bahan disiapkan oleh pihak kami'."
      }
    ]
  };

  T["32"] = {
    candoNo: "32",
    lesson: 10,
    items: [
      {
        id: "s1-c32-a",
        type: "type-answer",
        instruction: "Tulis pembukaan pertanyaan sopan dalam bahasa Jepang saat ingin mencoba kelas di loket balai kota.",
        scenario: "Kamu mendatangi loket informasi karena tertarik ikut kelas aikido.",
        prompt: "Ucapkan dengan sopan: 'Saya ingin mencoba aikido...' (gunakan やって みたいんですが)",
        accepted: [
          "あいきどうをやってみたいんですが",
          "合気道をやってみたいんですが",
          "あいきどうをやってみたいんですが…",
          "合気道をやってみたいんですが…"
        ],
        answer: "合気道[あいきどう]を やって みたいんですが…",
        answerRomaji: "Aikidou o yatte mitai n desu ga...",
        explain: "Pola 〜て みたいんですが… digunakan sebagai pembuka yang halus saat ingin menanyakan informasi atau mendaftar kelas yang diminati."
      },
      {
        id: "s1-c32-b",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan di loket berikut, lalu pilih jawaban petugas yang tepat.",
        scenario: "Seorang pengunjung belum pernah belajar upacara minum teh dan ingin memastikan apakah boleh ikut.",
        prompt: "Pilih balasan petugas yang ramah dan akurat.",
        audio: "はじめてですが、さんかできますか。",
        options: [
          "いいえ、きのう おわりました。",
          "すみません、ここには ありません。",
          "はい、えきまで あるいて 5分[ふん]です。",
          "はい、だいじょうぶですよ。みなさん はじめてです。"
        ],
        optionRomajis: [
          "Iie, kinou owarimashita.",
          "Sumimasen, koko ni wa arimasen.",
          "Hai, eki made aruite gofun desu.",
          "Hai, daijoubu desu yo. Minasan hajimete desu."
        ],
        answer: 3,
        explain: "はじめてですが (ini pertama kalinya, apakah bisa ikut?) dijawab dengan meyakinkan: はい、だいじょうぶですよ。みなさん はじめてです。"
      },
      {
        id: "s1-c32-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menanyakan apakah bisa ikut melihat dulu (kelas percobaan/observasi).",
        scenario: "Sebelum mendaftar penuh kelas bahasa Jepang, kamu ingin melihat suasananya sekali saja.",
        prompt: "Tanyakan dengan sopan: 'Boleh saya ikut melihat (observasi) kelasnya?' (gunakan 見学[けんがく]できますか)",
        accepted: [
          "けんがくできますか",
          "見学できますか",
          "いちどけんがくできますか",
          "一度見学できますか"
        ],
        answer: "見学[けんがく] できますか",
        answerRomaji: "Kengaku dekimasu ka",
        explain: "見学[けんがく] berarti 'berkunjung untuk melihat/mengamati'. 見学[けんがく] できますか sangat berguna sebelum memutuskan mendaftar kelas."
      },
      {
        id: "s1-c32-d",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan petugas loket tentang cara mendaftar berikut, lalu pilih maksudnya.",
        scenario: "Kamu menanyakan bagaimana cara mendaftar kelas bulu tangkis.",
        prompt: "Apa yang perlu kamu lakukan untuk mendaftar?",
        audio: "このかみになまえとでんわばんごうをかいて、うけつけにだしてください。",
        options: [
          "Menulis nama dan nomor telepon pada formulir itu, lalu menyerahkannya ke resepsionis.",
          "Menelepon langsung ke nomor instruktur sebelum pukul lima sore.",
          "Mendaftarkan diri melalui situs web kota menggunakan kartu kredit.",
          "Datang kembali bulan depan saat pendaftaran gelombang baru dibuka."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "なまえとでんわばんごうをかいて (tulis nama dan nomor telepon) dan うけつけにだしてください (tolong serahkan ke loket resepsionis)."
      },
      {
        id: "s1-c32-e",
        type: "audio-choice",
        instruction: "Dengarkan informasi dari petugas berikut, lalu pilih pernyataan yang benar.",
        scenario: "Petugas memeriksa daftar peserta kelas melukis cat air.",
        prompt: "Apa status pendaftaran kelas melukis tersebut saat ini?",
        audio: "もうしわけありません。こんげつのクラスはいっぱいで、らいげつからさんかできます。",
        options: [
          "Kelas bulan ini masih banyak kursi kosong dan langsung mulai besok.",
          "Kelas bulan ini sudah penuh, jadi baru bisa bergabung mulai bulan depan.",
          "Kelas melukis tersebut ditutup permanen sejak bulan lalu.",
          "Pendaftaran bulan depan sudah penuh sehingga harus menunggu tahun depan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "いっぱい berarti 'penuh' (kuota habis). らいげつからさんかできます berarti 'bisa ikut mulai bulan depan'."
      }
    ]
  };

  T["33"] = {
    candoNo: "33",
    lesson: 10,
    items: [
      {
        id: "s1-c33-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang kepada teman untuk menanyakan pendapat tentang kelas bahasa Jepang.",
        scenario: "Teman serumahmu sudah sebulan mengikuti kelas bahasa Jepang di balai warga.",
        prompt: "Tanyakan dengan sopan: 'Bagaimana kelas bahasa Jepangnya?'",
        accepted: [
          "にほんごのクラスはどうですか",
          "日本語のクラスはどうですか",
          "にほんごのくらすはどうですか",
          "にほんごきょうしつはどうですか",
          "日本語教室はどうですか"
        ],
        answer: "日本語[にほんご]の クラスは どうですか",
        answerRomaji: "Nihongo no kurasu wa dou desu ka",
        explain: "〜は どうですか adalah cara sederhana dan sopan untuk menanyakan pendapat atau kesan teman tentang suatu kelas."
      },
      {
        id: "s1-c33-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan temanmu soal kelas bahasa Jepang daerahnya, lalu pilih maksudnya.",
        scenario: "Temanmu menceritakan suasana belajar di kelas bahasa Jepang hari Minggu.",
        prompt: "Seperti apa kelas yang diceritakan temanmu?",
        audio: "せんせいはとてもやさしくて、いろいろなくにのひととはなせるので、たのしいですよ。",
        options: [
          "Gurunya terlalu ketat dan tidak ada kesempatan berbicara.",
          "Pesertanya hanya berasal dari satu negara saja sehingga membosankan.",
          "Gurunya sangat baik dan menyenangkan karena bisa berbincang dengan orang dari berbagai negara.",
          "Kelasnya sering dibatalkan karena sedikit peserta yang hadir."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "せんせいはとてもやさしくて (gurunya sangat ramah/baik) dan いろいろなくにのひととはなせるので (karena bisa bicara dengan orang dari berbagai negara)."
      },
      {
        id: "s1-c33-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menanyakan jumlah peserta atau suasananya dengan kata どんな.",
        scenario: "Kamu penasaran dengan jenis kegiatan di kelas bahasa Jepang dekat rumah temanmu.",
        prompt: "Tanyakan dengan sopan: 'Kelas yang seperti apa itu?' (gunakan どんな クラスですか)",
        accepted: [
          "どんなクラスですか",
          "どんなくらすですか",
          "そこはどんなクラスですか"
        ],
        answer: "どんな クラスですか",
        answerRomaji: "Donna kurasu desu ka",
        explain: "どんな クラスですか dipakai saat ingin meminta gambaran lebih spesifik mengenai isi atau suasana kelas."
      },
      {
        id: "s1-c33-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan teman berikut, lalu pilih jawaban bahasa Jepang yang paling alami.",
        scenario: "Temanmu bertanya apakah ada biaya bulanan di kelas bahasa Jepang yang kamu ikuti.",
        prompt: "Pilih balasan yang tepat bahwa kelasnya sangat murah (100 yen per kali).",
        audio: "おかねは、かかりますか。",
        options: [
          "いいえ、駅[えき]の ちかくに あります。",
          "はい、毎週[まいしゅう] 木曜日[もくようび]の 夜[よる]です。",
          "ごめんなさい、昨日[きのう] 行[い]きませんでした。",
          "1回[かい] 100円[えん] だけです。とても 安[やす]いですよ。"
        ],
        optionRomajis: [
          "Iie, eki no chikaku ni arimasu.",
          "Hai, maishuu mokuyoubi no yoru desu.",
          "Gomennasai, kinou ikimasen deshita.",
          "Ikkai hyakuen dake desu. Totemo yasui desu yo."
        ],
        answer: 3,
        explain: "おかねは かかりますか menanyakan apakah berbayar. 1回[かい] 100円[えん] だけです berarti 'hanya 100 yen per pertemuan'."
      },
      {
        id: "s1-c33-e",
        type: "audio-choice",
        instruction: "Dengarkan komentar temanmu tentang jadwal dan materi kelas, lalu pilih pernyataan yang benar.",
        scenario: "Temanmu menasihati sebelum kamu mendaftar kelas bahasa Jepang malam hari.",
        prompt: "Apa hal penting yang perlu kamu ketahui menurut temanmu?",
        audio: "きょうかしょはつかわなくて、まいしゅうかようびにみんなでかいわのれんしゅうだけします。",
        options: [
          "Kelas tidak memakai buku teks, hanya berlatih percakapan bersama setiap Selasa.",
          "Peserta wajib membeli buku teks mahal dan mengerjakan ujian setiap Selasa.",
          "Kelas berfokus pada menulis huruf kanji selama tiga jam nonstop.",
          "Kelas dibuka setiap hari kerja kecuali hari Selasa."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "きょうかしょはつかわなくて (tidak memakai buku teks) dan かいわのれんしゅうだけします (hanya melakukan latihan percakapan)."
      }
    ]
  };

  T["34"] = {
    candoNo: "34",
    lesson: 10,
    items: [
      {
        id: "s1-c34-a",
        type: "type-answer",
        instruction: "Tulis jawaban wawancara singkat dalam bahasa Jepang tentang riwayat belajarmu dulu.",
        scenario: "Sebelum masuk kelas bahasa Jepang, relawan bertanya apakah kamu pernah belajar sebelumnya.",
        prompt: "Jawab dengan sopan: 'Saat SMA, saya belajar sedikit.' (gunakan 高校[こうこう]の とき)",
        accepted: [
          "こうこうのとき、すこしべんきょうしました",
          "高校のとき、少し勉強しました",
          "こうこうのときすこしべんきょうしました",
          "高校の時、少し勉強しました",
          "高校の時少し勉強しました"
        ],
        answer: "高校[こうこう]の とき、少[すこ]し 勉強[べんきょう]しました",
        answerRomaji: "Koukou no toki, sukoshi benkyou shimashita",
        explain: "Pola 〜の とき dipakai untuk menyebut masa di masa lalu, seperti 高校[こうこう]の とき (waktu SMA), guna menjelaskan riwayat belajar."
      },
      {
        id: "s1-c34-b",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan wawancara berikut, lalu pilih jawaban bahasa Jepang yang sesuai.",
        scenario: "Instruktur kelas menanyakan kemampuan membaca dan menulis huruf Jepangmu.",
        prompt: "Pilih jawaban yang paling tepat jika kamu bisa hiragana tetapi belum bisa kanji.",
        audio: "ひらがなやかたかなはよめますか。",
        options: [
          "はい、毎日[まいにち] バスで 来[き]ます。",
          "ひらがなは 読[よ]めますが、漢字[かんじ]は まだです。",
          "いいえ、ここは とても 静[しず]かです。",
          "あと 10分[ぷん]くらい かかります。"
        ],
        optionRomajis: [
          "Hai, mainichi basu de kimasu.",
          "Hiragana wa yomemasu ga, kanji wa mada desu.",
          "Iie, koko wa totemo shizuka desu.",
          "Ato juppun kurai kakarimasu."
        ],
        answer: 1,
        explain: "Pola 〜は 読[よ]めますが、〜は まだです dengan jelas menunjukkan batas kemampuan membaca saat wawancara penempatan kelas."
      },
      {
        id: "s1-c34-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan target belajarmu dalam wawancara kelas.",
        scenario: "Relawan bertanya apa yang ingin kamu kuasai setelah mengikuti kelas ini.",
        prompt: "Ucapkan dengan sopan: 'Saya ingin menjadi bisa membaca kanji.' (gunakan 読[よ]めるように なりたいです)",
        accepted: [
          "かんじがよめるようになりたいです",
          "漢字が読めるようになりたいです",
          "かんじをよめるようになりたいです",
          "漢字を読めるようになりたいです"
        ],
        answer: "漢字[かんじ]が 読[よ]めるように なりたいです",
        answerRomaji: "Kanji ga yomeru you ni naritai desu",
        explain: "Bentuk potensial (読[よ]める) + ように なりたいです dipakai untuk menyampaikan target atau kemampuan yang ingin dicapai."
      },
      {
        id: "s1-c34-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan wawancara berikut, lalu pilih maksud yang tepat.",
        scenario: "Guru mewawancarai calon peserta sebelum menentukan kelompok belajar.",
        prompt: "Apa yang sedang ditanyakan oleh guru?",
        audio: "にほんごがつかえるようになったら、どんなことをしたいですか。",
        options: [
          "Apakah kamu sudah pernah tinggal di Jepang sebelumnya.",
          "Berapa jam sehari kamu bisa mengerjakan pekerjaan rumah.",
          "Hal apa yang ingin kamu lakukan kalau sudah bisa memakai bahasa Jepang.",
          "Di mana kamu membeli buku catatan untuk kelas bahasa Jepang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "にほんごがつかえるようになったら berarti 'jika sudah bisa memakai bahasa Jepang', dan どんなことをしたいですか menanyakan tujuan/harapanmu."
      },
      {
        id: "s1-c34-e",
        type: "audio-choice",
        instruction: "Dengarkan jawaban wawancara peserta berikut, lalu pilih pernyataan yang benar.",
        scenario: "Kamu menyimak contoh jawaban calon peserta lain saat wawancara kelas.",
        prompt: "Apa target utama belajar bahasa Jepang bagi peserta tersebut?",
        audio: "しごとでつかうメールをじぶんでかけるようになりたいです。",
        options: [
          "Dia ingin menjadi guru bahasa Jepang di sekolah dasar.",
          "Dia ingin lulus ujian menulis novel sastra Jepang.",
          "Dia ingin menonton film Jepang di bioskop tanpa terjemahan.",
          "Dia ingin bisa menulis sendiri email yang dipakai untuk bekerja."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "しごとでつかうメール (email yang dipakai di tempat kerja) dan じぶんでかけるようになりたい (ingin bisa menulis sendiri)."
      }
    ]
  };

  /* =========================================================================
   * BAB 11 (Can-do 35–38): 肉[にく]と 野菜[やさい]は 私[わたし]が 買[か]って 行[い]きます
   * ========================================================================= */
  T["35"] = {
    candoNo: "35",
    lesson: 11,
    items: [
      {
        id: "s1-c35-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menawarkan diri membeli dan membawa bahan BBQ.",
        scenario: "Kamu dan rekan kerjamu sedang membagi tugas sebelum acara BBQ akhir pekan.",
        prompt: "Ucapkan dengan sopan: 'Daging dan sayurnya saya yang akan beli dan bawa.' (gunakan 買[か]って 行[い]きます)",
        accepted: [
          "にくとやさいはわたしがかっていきます",
          "肉と野菜は私が買って行きます",
          "にくとやさいは、わたしがかっていきます",
          "肉と野菜は、私が買って行きます",
          "肉と野菜は私が買っていきます"
        ],
        answer: "肉[にく]と 野菜[やさい]は 私[わたし]が 買[か]って 行[い]きます",
        answerRomaji: "Niku to yasai wa watashi ga katte ikimasu",
        explain: "Partikel が pada 私[わたし]が menekankan pelaku yang mengambil tanggung jawab, diikuti 買[か]って 行[い]きます (membeli lalu membawa pergi ke lokasi acara)."
      },
      {
        id: "s1-c35-b",
        type: "audio-choice",
        instruction: "Dengarkan pembagian tugas acara BBQ berikut, lalu pilih pernyataan yang benar.",
        scenario: "Panitia kecil mendiskusikan siapa yang menyiapkan perlengkapan.",
        prompt: "Apa yang akan dibawa oleh pembicara dalam audio?",
        audio: "わたしはのみものと、かみコップをかってもっていきますね。",
        options: [
          "Minuman dan gelas kertas.",
          "Daging sapi dan sayuran segar.",
          "Arang dan panggangan besi.",
          "Buah-buahan dan piring plastik."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "のみもの berarti 'minuman' dan かみコップ berarti 'gelas kertas'. Keduanya akan dibeli dan dibawa oleh pembicara."
      },
      {
        id: "s1-c35-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk menanyakan pembagian barang bawaan sebelum acara.",
        scenario: "Kamu sedang mengatur daftar belanja BBQ di grup obrolan bersama teman-teman.",
        prompt: "Tanyakan dengan sopan: 'Siapa yang akan membawa apa?' (gunakan 持[も]って 行[い]きますか)",
        accepted: [
          "だれがなにもっていきますか",
          "だれが何を持って行きますか",
          "だれがなにをもっていきますか",
          "誰が何を持って行きますか",
          "だれがなにをもっていくか",
          "誰が何を持っていきますか"
        ],
        answer: "だれが 何[なに]を 持[も]って 行[い]きますか",
        answerRomaji: "Dare ga nani o motte ikimasu ka",
        explain: "だれが 何[なに]を 持[も]って 行[い]きますか menanyakan siapa membawa barang apa sekaligus saat merencanakan persiapan acara."
      },
      {
        id: "s1-c35-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan teman berikut, lalu pilih balasan bahasa Jepang yang paling alami.",
        scenario: "Temanmu ingin memastikan siapa yang bertanggung jawab membawa nasi dan saus.",
        prompt: "Pilih respons yang menawarkan diri untuk membuat dan membawanya.",
        audio: "おにぎりは、だれがつくりますか。",
        options: [
          "すみません、昨日[きのう] 食[た]べました。",
          "じゃあ、私[わたし]が 作[つく]って 持[も]って 行[い]きます。",
          "いいえ、ここは ちょっと 遠[とお]いです。",
          "はい、30分[ぷん] 遅[おく]れます。"
        ],
        optionRomajis: [
          "Sumimasen, kinou tabemashita.",
          "Jaa, watashi ga tsukutte motte ikimasu.",
          "Iie, koko wa chotto tooi desu.",
          "Hai, sanjuuppun okuremasu."
        ],
        answer: 1,
        explain: "じゃあ、私[わたし]が 作[つく]って 持[も]って 行[い]きます berarti 'kalau begitu, saya yang akan membuat dan membawanya'."
      },
      {
        id: "s1-c35-e",
        type: "audio-choice",
        instruction: "Dengarkan percakapan persiapan piknik berikut, lalu pilih kesimpulan yang tepat.",
        scenario: "Dua rekan kerja memastikan agar tidak ada barang yang terbeli dua kali.",
        prompt: "Apa yang diminta pembicara agar tidak perlu dibawa?",
        audio: "さらとおはしはたくさんあるので、かってこなくてもいいですよ。",
        options: [
          "Minuman dingin dan es batu.",
          "Daging ayam dan bumbu bakar.",
          "Piring dan sumpit (karena sudah ada banyak).",
          "Tikar duduk dan kantong sampah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "さら (piring) dan おはし (sumpit) sudah ada banyak (たくさんあるので). Pola 〜なくてもいいですよ berarti 'tidak perlu ~'."
      }
    ]
  };

  T["36"] = {
    candoNo: "36",
    lesson: 11,
    items: [
      {
        id: "s1-c36-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk meminta pendapat memilih satu di antara dua makanan.",
        scenario: "Kamu sedang berbelanja kue untuk pesta di rumah bersama temanmu dan bingung memilih dua rasa.",
        prompt: "Tanyakan dengan sopan: 'Yang mana yang lebih bagus/enak?' (gunakan どっち)",
        accepted: [
          "どっちがいいですか",
          "どちらがいいですか"
        ],
        answer: "どっちが いいですか",
        answerRomaji: "Docchi ga ii desu ka",
        explain: "どっちが いいですか (bentuk sopan-ramah) atau どちらが いいですか dipakai saat memilih di antara dua opsi."
      },
      {
        id: "s1-c36-b",
        type: "audio-choice",
        instruction: "Dengarkan diskusi membeli minuman di supermarket berikut, lalu pilih pilihan yang disepakati.",
        scenario: "Kamu dan temanmu menyiapkan minuman untuk pesta ulang tahun di apartemen.",
        prompt: "Mengapa mereka memilih jus jeruk?",
        audio: "おちゃとオレンジジュース、どっちがいいですか。おちゃがのめないひともいるから、ジュースにしましょう。",
        options: [
          "Karena jus jeruk jauh lebih murah daripada teh.",
          "Karena di toko itu teh sedang habis terjual.",
          "Karena tidak ada yang suka minum teh di pesta.",
          "Karena ada peserta yang tidak bisa minum teh, jadi mereka memilih jus."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "おちゃがのめないひともいるから (karena ada juga yang tidak bisa minum teh) menjadi alasan memilih ジュースにしましょう (mari pilih jus)."
      },
      {
        id: "s1-c36-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menanyakan jumlah makanan yang perlu dibeli.",
        scenario: "Kamu sedang melihat kotak pizza beku di supermarket bersama teman untuk pesta berlima.",
        prompt: "Tanyakan dengan sopan: 'Kira-kira beli berapa buah?' (gunakan いくつ 買[か]いますか)",
        accepted: [
          "いくつくらいかいますか",
          "いくつくらい買いますか",
          "いくつかいますか",
          "いくつ買いますか"
        ],
        answer: "いくつ 買[か]いますか",
        answerRomaji: "Ikutsu kaimasu ka",
        explain: "いくつ menanyakan jumlah benda secara umum (buah/kotak/bungkus) saat berdiskusi belanja untuk acara bersama."
      },
      {
        id: "s1-c36-d",
        type: "audio-choice",
        instruction: "Dengarkan saran teman saat belanja camilan pesta berikut, lalu pilih maksudnya.",
        scenario: "Kalian berdiri di depan rak camilan manis di supermarket.",
        prompt: "Apa alasan temanmu memilih kemasan besar?",
        audio: "ちいさいふくろより、おおきいのをかおうよ。こっちのほうがやすいし、たりなくなるよ。",
        options: [
          "Kemasan besar lebih murah dan khawatir kemasan kecil tidak cukup.",
          "Kemasan kecil sudah kedaluwarsa sejak minggu lalu.",
          "Kemasan besar punya rasa pedas yang dia sukai.",
          "Dia ingin memakan sendiri sisanya setelah pesta selesai."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "こっちのほうがやすいし (yang ini lebih murah, lagi pula) dan たりなくなる (nanti kurang/habis) menjelaskan alasan memilih ukuran besar."
      },
      {
        id: "s1-c36-e",
        type: "audio-choice",
        instruction: "Dengarkan pertimbangan temanmu saat memilih makanan pesta berikut, lalu pilih pernyataan yang benar.",
        scenario: "Salah satu tamu yang diundang adalah vegetarian.",
        prompt: "Apa yang disarankan oleh pembicara?",
        audio: "にくがたべられないひともいるから、やさいのサラダもかっておきましょう。",
        options: [
          "Membatalkan acara makan karena ada tamu yang tidak makan daging.",
          "Ikut membeli salad sayur juga karena ada tamu yang tidak bisa makan daging.",
          "Hanya membeli daging sapi dan tidak membeli sayuran.",
          "Meminta tamu membawa makan siangnya sendiri dari rumah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "にくがたべられないひともいるから (karena ada juga yang tidak bisa makan daging) diikuti かっておきましょう (mari beli juga untuk persediaan)."
      }
    ]
  };

  T["37"] = {
    candoNo: "37",
    lesson: 11,
    items: [
      {
        id: "s1-c37-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang kepada staf toko mengenai bahan telur pada suatu masakan.",
        scenario: "Temanmu memiliki alergi telur sehingga kamu ingin memastikan keamanan lauk yang dijual di toko.",
        prompt: "Tanyakan dengan sopan: 'Masakan ini apakah memakai telur?' (gunakan 卵[たまご] dan 使[つか]って いますか)",
        accepted: [
          "このりょうり、たまごをつかっていますか",
          "この料理、卵を使っていますか",
          "このりょうりはたまごをつかっていますか",
          "この料理は卵を使っていますか",
          "このりょうり、たまごをつかってますか",
          "この料理、卵を使ってますか"
        ],
        answer: "この 料理[りょうり]、卵[たまご]を 使[つか]って いますか",
        answerRomaji: "Kono ryouri, tamago o tsukatte imasu ka",
        explain: "Pola 〜を 使[つか]って いますか dipakai untuk menanyakan apakah suatu bahan tertentu digunakan dalam makanan siap saji."
      },
      {
        id: "s1-c37-b",
        type: "audio-choice",
        instruction: "Dengarkan jawaban staf toko berikut, lalu pilih pernyataan yang benar.",
        scenario: "Kamu menanyakan apakah roti yang ingin dibeli mengandung susu.",
        prompt: "Apakah aman bagi teman yang alergi susu?",
        audio: "すみません、このパンにはぎゅうにゅうがはいっています。",
        options: [
          "Ya aman, karena roti itu hanya memakai air dan tepung.",
          "Tidak disebutkan karena staf belum memeriksa dapurnya.",
          "Tidak aman, karena roti itu mengandung susu sapi.",
          "Aman, karena susu hanya dipakai pada roti rasa cokelat saja."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "ぎゅうにゅうがはいっています berarti 'mengandung susu sapi'. Jadi roti ini tidak aman bagi yang menghindari susu."
      },
      {
        id: "s1-c37-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk menanyakan tanggal kedaluwarsa makanan kepada staf toko.",
        scenario: "Kamu ingin membeli bento tetapi tidak menemukan label tanggal batas konsumsinya.",
        prompt: "Tanyakan dengan sopan: 'Kapan batas konsumsinya (kedaluwarsanya)?' (gunakan 消費期限[しょうひきげん])",
        accepted: [
          "しょうひきげんはいつですか",
          "消費期限はいつですか",
          "しょうみきげんはいつですか",
          "賞味期限はいつですか"
        ],
        answer: "消費期限[しょうひきげん]は いつですか",
        answerRomaji: "Shouhi kigen wa itsu desu ka",
        explain: "消費期限[しょうひきげん] dipakai untuk makanan cepat basi (batas aman dikonsumsi), sedangkan 賞味期限[しょうみきげん] untuk makanan tahan lama (batas rasa terbaik)."
      },
      {
        id: "s1-c37-d",
        type: "audio-choice",
        instruction: "Dengarkan jawaban staf toko soal tanggal kedaluwarsa berikut, lalu pilih maksudnya.",
        scenario: "Kamu menanyakan batas konsumsi sekotak kue bolu yang baru diangkat dari rak.",
        prompt: "Sampai kapan kue itu aman dikonsumsi?",
        audio: "きょうのよるじゅうにじまでですから、はやめにたべてくださいね。",
        options: [
          "Masih tahan selama satu minggu di dalam kulkas.",
          "Harus dimakan paling lambat besok siang jam dua belas.",
          "Boleh disimpan hingga akhir bulan depan.",
          "Sampai malam ini pukul 12, jadi tolong segera dimakan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "きょうのよるじゅうにじまで (sampai malam ini jam 12) dan はやめにたべてください (tolong dimakan lebih awal/segera)."
      },
      {
        id: "s1-c37-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang daging berikut, lalu pilih balasan staf toko yang paling jelas.",
        scenario: "Kamu tidak bisa makan daging babi karena alasan agama.",
        prompt: "Pilih jawaban staf yang memastikan makanan tersebut bebas daging babi.",
        audio: "このカレーにぶたにくははいっていますか。",
        options: [
          "いいえ、とりにくと やさいだけです。",
          "はい、あしたの あさ 8時[はちじ]までです。",
          "すみません、300円[えん] になります。",
          "いいえ、レンジで あたためて ください。"
        ],
        optionRomajis: [
          "Iie, toriniku to yasai dake desu.",
          "Hai, ashita no asa hachiji made desu.",
          "Sumimasen, sanbyakuen ni narimasu.",
          "Iie, renji de atatamete kudasai."
        ],
        answer: 0,
        explain: "いいえ、とりにくと やさいだけです berarti 'Tidak, hanya ayam dan sayuran saja', menjawab langsung pertanyaan apakah ada daging babi."
      }
    ]
  };

  T["38"] = {
    candoNo: "38",
    lesson: 11,
    items: [
      {
        id: "s1-c38-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk mengatakan bahwa kamu alergi udang.",
        scenario: "Saat memeriksa label makanan kemasan bersama teman, kamu menjelaskan bahan yang tidak bisa kamu makan.",
        prompt: "Ucapkan dengan sopan: 'Saya tidak bisa makan udang.' (gunakan えび dan 食[た]べられません)",
        accepted: [
          "わたしはえびがたべられません",
          "私はえびが食べられません",
          "えびがたべられません",
          "えびが食べられません",
          "海老が食べられません",
          "わたしは海老が食べられません"
        ],
        answer: "えびが 食[た]べられません",
        answerRomaji: "Ebi ga taberaremasen",
        explain: "Untuk menyatakan bahan yang tidak bisa dimakan (alergi/pantangan), gunakan bentuk potensial negatif: [bahan] + が 食[た]べられません."
      },
      {
        id: "s1-c38-b",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan label bahan pangan berikut, lalu pilih pernyataan yang tepat.",
        scenario: "Temanmu membacakan daftar alergen yang tercetak kecil di belakang bungkus mi instan.",
        prompt: "Alergen apa saja yang terkandung di produk tersebut?",
        audio: "げんざいりょうに、こむぎと、たまごと、だいずがはいっています。",
        options: [
          "Hanya susu sapi dan udang.",
          "Gandum, telur, dan kedelai.",
          "Kacang tanah dan daging sapi.",
          "Daging babi, alkohol, dan ikan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Audio menyebut こむぎ (gandum), たまご (telur), dan だいず (kedelai). Tiga bahan ini sering muncul di label alergen pangan Jepang."
      },
      {
        id: "s1-c38-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menanyakan apakah suatu makanan mengandung alkohol.",
        scenario: "Kamu sedang mengecek label cokelat dan merasa ragu apakah ada kandungan alkohol di dalamnya.",
        prompt: "Tanyakan dengan sopan: 'Apakah mengandung alkohol?' (gunakan アルコール dan 入[はい]って いますか)",
        accepted: [
          "アルコールがはいっていますか",
          "アルコールが入っていますか",
          "あるこーるがはいっていますか",
          "アルコールがはいってますか",
          "アルコールが入ってますか"
        ],
        answer: "アルコールが 入[はい]って いますか",
        answerRomaji: "Arukooru ga haitte imasu ka",
        explain: "Pola 〜が 入[はい]って いますか sangat praktis saat memeriksa kandungan bahan terlarang pada makanan atau minuman."
      },
      {
        id: "s1-c38-d",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan peringatan pada kemasan kue berikut, lalu pilih maksudnya.",
        scenario: "Staf toko membantumu membaca tulisan kecil di bagian belakang kotak kue.",
        prompt: "Apa arti peringatan tersebut?",
        audio: "このしょうひんは、ピーナッツをつかっているこうじょうでつくられています。",
        options: [
          "Kue ini pasti memakai kacang tanah sebagai bahan utama.",
          "Kue ini dijamin 100% bebas dari segala jenis kacang.",
          "Produk ini dibuat di pabrik yang juga menggunakan kacang tanah.",
          "Kue ini sebaiknya disajikan bersama selai kacang tanah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "〜をつかっているこうじょうでつくられています adalah peringatan kontaminasi silang: dibuat di pabrik yang juga mengolah bahan tersebut (ピーナッツ)."
      },
      {
        id: "s1-c38-e",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan cara penyimpanan pada label berikut, lalu pilih instruksi yang tepat.",
        scenario: "Kamu memeriksa kotak susu kedelai setelah dibuka di kulkas.",
        prompt: "Bagaimana cara menyimpan produk menurut audio?",
        audio: "あけたあとは、かならずれいぞうこにいれて、さんかいないにのんでください。",
        options: [
          "Harus langsung dibuang jika tidak habis dalam satu jam.",
          "Simpan di tempat yang terkena sinar matahari agar awet.",
          "Bekukan di dalam freezer paling lama tiga minggu.",
          "Setelah dibuka, wajib dimasukkan ke kulkas dan diminum dalam waktu 3 hari."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "あけたあとは (setelah dibuka), かならずれいぞうこにいれて (wajib masukkan ke kulkas), dan さんかいないに (dalam waktu 3 hari)."
      }
    ]
  };

  /* =========================================================================
   * BAB 12 (Can-do 39–42): お 弁当[べんとう]、おいしそうですね
   * ========================================================================= */
  T["39"] = {
    candoNo: "39",
    lesson: 12,
    items: [
      {
        id: "s1-c39-a",
        type: "type-answer",
        instruction: "Tulis komentar bahasa Jepang berdasarkan tampilan kotak bekal temanmu yang tampak lezat.",
        scenario: "Saat jam makan siang, temanmu membuka kotak bekal buatan sendiri yang sangat rapi dan menggugah selera.",
        prompt: "Ucapkan dengan sopan: 'Bekalnya kelihatan enak ya!' (gunakan お弁当[べんとう] dan おいしそうですね)",
        accepted: [
          "おべんとう、おいしそうですね",
          "お弁当、おいしそうですね",
          "おべんとうおいしそうですね",
          "お弁当おいしそうですね",
          "おべんとう、美味しそうですね",
          "お弁当、美味しそうですね"
        ],
        answer: "お 弁当[べんとう]、おいしそうですね",
        answerRomaji: "O-bentou, oishisou desu ne",
        explain: "Bentuk 〜そう dipakai untuk menyatakan kesan visual. Khusus kata sifat おいしい, bentuknya menjadi おいしそう (kelihatan enak)."
      },
      {
        id: "s1-c39-b",
        type: "audio-choice",
        instruction: "Dengarkan komentar temanmu saat melihat foto masakan berikut, lalu pilih maksudnya.",
        scenario: "Temanmu melihat semangkuk kari merah pekat di daftar menu restoran.",
        prompt: "Apa kesan visual yang disampaikan temanmu?",
        audio: "わあ、まっかですね。すごくからそうなりょうりですね。",
        options: [
          "Warnanya merah sekali dan kelihatan sangat pedas.",
          "Porsinya terlalu sedikit dan kelihatan manis.",
          "Warnanya pucat dan kelihatan kurang asin.",
          "Aromanya sedap dan kelihatan sangat dingin."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "まっか berarti 'merah pekat'. Kata sifat 辛[から]い diubah menjadi からそう (kelihatan pedas) untuk menilai tampilan luar."
      },
      {
        id: "s1-c39-c",
        type: "type-answer",
        instruction: "Tulis komentar bahasa Jepang untuk makanan manis yang tampak sangat manis.",
        scenario: "Kamu melihat kue stroberi yang penuh dengan krim dan taburan gula halus.",
        prompt: "Ucapkan dengan sopan: 'Kelihatan manis ya.' (gunakan 甘[あま]そうです)",
        accepted: [
          "あまそうですね",
          "甘そうですね",
          "あまそうです",
          "甘そうです"
        ],
        answer: "甘[あま]そうですね",
        answerRomaji: "Amasou desu ne",
        explain: "Untuk kata sifat い (seperti 甘[あま]い), buang huruf い lalu tambahkan そう: 甘[あま]い → 甘[あま]そうです (kelihatan manis)."
      },
      {
        id: "s1-c39-d",
        type: "audio-choice",
        instruction: "Dengarkan komentar teman saat melihat makanan di etalase toko, lalu pilih respons bahasa Jepang yang alami.",
        scenario: "Rekanmu mengagumi kue cantik yang dipajang di jendela toko roti.",
        prompt: "Pilih balasan yang tepat untuk menyetujui kesan visualnya.",
        audio: "あのケーキ、とてもおいしそうですね。",
        options: [
          "はい、昨日[きのう] 電車[でんしゃ]が 止[と]まりました。",
          "ほんとうですね。買[か]って みませんか。",
          "いいえ、ここは 駅[えき]の 北口[きたぐち]です。",
          "すみません、卵[たまご]は 売[う]って いません。"
        ],
        optionRomajis: [
          "Hai, kinou densha ga tomarimashita.",
          "Hontou desu ne. Katte mimasen ka.",
          "Iie, koko wa eki no kitaguchi desu.",
          "Sumimasen, tamago wa utte imasen."
        ],
        answer: 1,
        explain: "ほんとうですね (benar juga ya) menyetujui komentar visualnya, dan 買[か]って みませんか mengajak mencoba membelinya."
      },
      {
        id: "s1-c39-e",
        type: "audio-choice",
        instruction: "Dengarkan kesan teman tentang makanan yang dilihatnya di meja, lalu pilih pernyataan yang sesuai.",
        scenario: "Temanmu menatap secangkir sup panas yang mengepulkan asap.",
        prompt: "Kesan apa yang muncul dari tampilan sup tersebut?",
        audio: "ゆげがでていて、とてもあたたかそうですね。それに、やさいたっぷりです。",
        options: [
          "Supnya tampak sudah dingin karena tidak ada uap.",
          "Supnya hanya berisi kaldu bening tanpa sayuran.",
          "Supnya tampak sangat hangat (karena beruap) dan penuh sayuran.",
          "Supnya terlihat terlalu asin dan berminyak."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "ゆげ (uap) membuat sup terlihat あたたかそう (tampak hangat), dan やさいたっぷり berarti 'penuh/banyak sayuran'."
      }
    ]
  };

  T["40"] = {
    candoNo: "40",
    lesson: 12,
    items: [
      {
        id: "s1-c40-a",
        type: "type-answer",
        instruction: "Tulis komentar rasa dalam bahasa Jepang setelah mencicipi kue yang ditawarkan rekanmu.",
        scenario: "Rekanmu membagikan kue oleh-oleh dari kampung halamannya dan bertanya bagaimana rasanya.",
        prompt: "Ucapkan dengan sopan: 'Manis dan enak ya!' (gunakan 甘[あま]くて おいしいですね)",
        accepted: [
          "あまくておいしいですね",
          "甘くておいしいですね",
          "あまくて、おいしいですね",
          "甘くて、おいしいですね",
          "甘くて美味しいですね"
        ],
        answer: "甘[あま]くて おいしいですね",
        answerRomaji: "Amakute oishii desu ne",
        explain: "Untuk menggabungkan dua kata sifat い (甘[あま]い + おいしい), ubah kata sifat pertama menjadi bentuk 〜くて."
      },
      {
        id: "s1-c40-b",
        type: "audio-choice",
        instruction: "Dengarkan komentar teman setelah mencicipi makanan ringan, lalu pilih maksud yang tepat.",
        scenario: "Kamu menawarkan keripik rasa pedas-manis dari negaramu.",
        prompt: "Bagaimana rasa keripik menurut temanmu?",
        audio: "あ、ちょっとからいですが、すごくおいしいです。もうひとつたべてもいいですか。",
        options: [
          "Terlalu pedas sehingga dia tidak mau makan lagi.",
          "Rasanya hambar dan agak lembek.",
          "Sangat manis seperti permen buah.",
          "Agak pedas tetapi sangat enak, sampai ingin makan satu lagi."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ちょっとからいですが (agak pedas, tetapi) diikuti すごくおいしいです (sangat enak) dan もうひとつたべてもいいですか (boleh makan satu lagi?)."
      },
      {
        id: "s1-c40-c",
        type: "type-answer",
        instruction: "Tulis komentar rasa dalam bahasa Jepang setelah mencicipi makanan yang ditawarkan.",
        scenario: "Tetanggamu membawakan puding buatan sendiri dan berkata 'どうぞ、食[た]べて ください。'",
        prompt: "Ucapkan dengan sopan setelah mencicipi: 'Sangat enak!' (gunakan とても おいしいです)",
        accepted: [
          "とてもおいしいです",
          "とても美味しいです",
          "すごくおいしいです",
          "すごく美味しいです"
        ],
        answer: "とても おいしいです",
        answerRomaji: "Totemo oishii desu",
        explain: "Setelah mencicipi makanan yang ditawarkan, とても おいしいです adalah komentar rasa positif yang langsung, jelas, dan sopan."
      },
      {
        id: "s1-c40-d",
        type: "audio-choice",
        instruction: "Dengarkan komentar tekstur dan rasa makanan berikut, lalu pilih maksud yang benar.",
        scenario: "Temanmu mencicipi kue kering panggang buatanmu.",
        prompt: "Bagaimana kesan temanmu setelah menggigit kue itu?",
        audio: "そとはぱりぱりしていて、なかはふわふわですね。",
        options: [
          "Bagian luarnya renyah/garing dan bagian dalamnya lembut/empuk.",
          "Seluruh bagian kuenya keras dan terlalu asin.",
          "Kuenya terlalu basah dan pahit di lidah.",
          "Bagian luarnya dingin dan bagian dalamnya masih beku."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "ぱりぱり menggambarkan tekstur renyah/garing di luar (そと), sedangkan ふわふわ menggambarkan tekstur lembut dan empuk di dalam (なか)."
      },
      {
        id: "s1-c40-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tuan rumah berikut, lalu pilih komentar rasa yang tepat dan sopan.",
        scenario: "Tuan rumah mengajakmu mencoba acar lobak buatannya.",
        prompt: "Pilih balasan yang tepat setelah kamu mencicipinya.",
        audio: "あじはどうですか。しょっぱくないですか。",
        options: [
          "はい、あしたの 朝[あさ] 買[か]いに 行[い]きます。",
          "いいえ、ちょうど いいです。とても おいしいですよ。",
          "すみません、ここからは 遠[とお]いです。",
          "いいえ、電車[でんしゃ]が 遅[おく]れました。"
        ],
        optionRomajis: [
          "Hai, ashita no asa kai ni ikimasu.",
          "Iie, choudo ii desu. Totemo oishii desu yo.",
          "Sumimasen, koko kara wa tooi desu.",
          "Iie, densha ga okuremashita."
        ],
        answer: 1,
        explain: "しょっぱくないですか (apa tidak terlalu asin?) dijawab dengan ramah: いいえ、ちょうど いいです (tidak, pas sekali rasanya)."
      }
    ]
  };

  T["41"] = {
    candoNo: "41",
    lesson: 12,
    items: [
      {
        id: "s1-c41-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan bahan utama suatu masakan.",
        scenario: "Rekan kerja Jepangmu menunjuk bekal nasi goreng telur buatanmu dan bertanya 'これは 何[なに]ですか。'",
        prompt: "Jawab dengan sopan: 'Ini masakan (dari) telur.' (gunakan 卵[たまご]の 料理[りょうり]です)",
        accepted: [
          "たまごのりょうりです",
          "卵の料理です",
          "これはたまごのりょうりです",
          "これは卵の料理です"
        ],
        answer: "卵[たまご]の 料理[りょうり]です",
        answerRomaji: "Tamago no ryouri desu",
        explain: "Pola [bahan] + の 料理[りょうり]です adalah cara singkat dan jelas untuk memperkenalkan masakan berdasarkan bahan utamanya."
      },
      {
        id: "s1-c41-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan rasa masakan berikut, lalu pilih maksud yang tepat.",
        scenario: "Seorang teman menjelaskan rasa masakan tradisional dari daerah asalnya.",
        prompt: "Seperti apa rasa masakan tersebut menurut audio?",
        audio: "すこしすっぱくて、しょうががきいています。",
        options: [
          "Sangat manis karena memakai banyak madu.",
          "Super pedas karena penuh cabai merah.",
          "Agak asam dan terasa aroma/rasa jahenya.",
          "Sangat asin karena memakai kecap berlebih."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "すっぱい berarti 'asam', dan しょうががきいています berarti 'rasa/aroma jahenya terasa kuat/pas'."
      },
      {
        id: "s1-c41-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk menanyakan rasa masakan yang belum pernah kamu makan.",
        scenario: "Di meja makan restoran, temanmu memesan hidangan daerah yang tampak asing bagimu.",
        prompt: "Tanyakan dengan sopan: 'Rasanya seperti apa?' (gunakan どんな 味[あじ]ですか)",
        accepted: [
          "どんなあじですか",
          "どんな味ですか",
          "あじはどうですか",
          "味はどうですか"
        ],
        answer: "どんな 味[あじ]ですか",
        answerRomaji: "Donna aji desu ka",
        explain: "どんな 味[あじ]ですか digunakan untuk menanyakan cita rasa (manis, pedas, asam, gurih, dsb.) suatu masakan."
      },
      {
        id: "s1-c41-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan teman berikut, lalu pilih penjelasan bahan yang tepat dalam bahasa Jepang.",
        scenario: "Temanmu penasaran dengan bahan yang digunakan pada sup di bekalmu.",
        prompt: "Pilih balasan yang menjelaskan bahan masakan dengan benar.",
        audio: "このスープ、なにがはいっていますか。",
        options: [
          "はい、あしたの ひるに 作[つく]ります。",
          "いいえ、ここは ちょっと 寒[さむ]いです。",
          "ごちそうさまでした。とても 楽[たの]しかったです。",
          "とりにくと、じゃがいもと、にんじんが 入[はい]って います。"
        ],
        optionRomajis: [
          "Hai, ashita no hiru ni tsukurimasu.",
          "Iie, koko wa chotto samui desu.",
          "Gochisousama deshita. Totemo tanoshikatta desu.",
          "Toriniku to, jagaimo to, ninjin ga haitte imasu."
        ],
        answer: 3,
        explain: "なにがはいっていますか menanyakan bahan yang ada di dalam sup. Jawaban yang tepat menyebut ayam, kentang, dan wortel dengan 〜が 入[はい]って います."
      },
      {
        id: "s1-c41-e",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan cara penyajian dan bahan berikut, lalu pilih pernyataan yang sesuai.",
        scenario: "Staf restoran menjelaskan menu spesial hari ini.",
        prompt: "Bahan utama dan bumbu apa yang dipakai?",
        audio: "ぶたにくとキャベツをみそでいためた、あまからいりょうりです。",
        options: [
          "Daging babi dan kubis yang ditumis dengan miso, rasanya manis-pedas.",
          "Ikan goreng yang disiram saus cuka dan bawang putih.",
          "Sup tahu bening yang direbus bersama garam dan lada.",
          "Mi dingin yang disajikan bersama es batu dan kecap asin."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "みそでいためた (ditumis dengan miso) dan あまからい (manis-pedas/gurih manis) menjelaskan cara masak dan rasanya sekaligus."
      }
    ]
  };

  T["42"] = {
    candoNo: "42",
    lesson: 12,
    items: [
      {
        id: "s1-c42-a",
        type: "type-answer",
        instruction: "Tulis instruksi langkah memasak mi instan dalam bahasa Jepang.",
        scenario: "Kamu menjelaskan langkah pertama membuat mi cup kepada teman yang baru pertama kali mencobanya.",
        prompt: "Tulis dengan sopan: 'Tolong tuangkan air panas.' (gunakan お湯[ゆ] dan 入[い]れて ください)",
        accepted: [
          "おゆをいれてください",
          "お湯を入れてください",
          "おゆをいれる",
          "お湯を入れる"
        ],
        answer: "お湯[ゆ]を 入[い]れて ください",
        answerRomaji: "O-yu o irete kudasai",
        explain: "Pada petunjuk makanan instan Jepang, お湯[ゆ]を 入[い]れる berarti 'menuangkan air panas' (sampai garis batas di dalam wadah)."
      },
      {
        id: "s1-c42-b",
        type: "audio-choice",
        instruction: "Dengarkan instruksi memasak yakisoba instan berikut, lalu pilih urutan yang benar.",
        scenario: "Kamu membaca lalu mendengarkan langkah pembuatan cup yakisoba.",
        prompt: "Apa yang harus dilakukan tepat setelah menunggu tiga menit?",
        audio: "おゆをいれて、さんぷんまってから、ゆぎりぐちからおゆをすてます。",
        options: [
          "Memasukkan saus cair lalu langsung menuangkan air panas lagi.",
          "Membuang air panas melalui lubang saringan pembuangan air.",
          "Memasukkan cup ke dalam microwave selama lima menit.",
          "Menutup kembali wadah dan membiarkannya dingin satu jam."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "さんぷんまってから (setelah menunggu 3 menit), diikuti ゆぎりぐちからおゆをすてます (buang air panas dari lubang saringan)."
      },
      {
        id: "s1-c42-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk langkah menunggu 3 menit dalam resep makanan instan.",
        scenario: "Kamu sedang membantu rekan kerjamu memahami petunjuk pada bungkus ramen cup.",
        prompt: "Tulis dengan sopan: 'Tolong tunggu 3 menit.' (gunakan 3分[ぷん] dan 待[ま]って ください)",
        accepted: [
          "3ぷんまってください",
          "3分待ってください",
          "さんぷんまってください",
          "さんぷん待ってください"
        ],
        answer: "3分[ぷん] 待[ま]って ください",
        answerRomaji: "Sanpun matte kudasai",
        explain: "Perhatikan pengucapan 3分[ぷん] adalah さんぷん. Pola 〜て ください dipakai untuk instruksi langkah yang sopan."
      },
      {
        id: "s1-c42-d",
        type: "audio-choice",
        instruction: "Dengarkan langkah terakhir membuat cup yakisoba berikut, lalu pilih maksudnya.",
        scenario: "Air panas sudah dibuang seluruhnya dari wadah mi.",
        prompt: "Apa langkah terakhir sebelum dimakan?",
        audio: "さいごに、ソースをかけて、よくまぜたらできあがりです。",
        options: [
          "Tambahkan garam lalu rebus kembali di atas kompor.",
          "Simpan di lemari es selama sepuluh menit sebelum dimakan.",
          "Tuangkan sausnya, aduk rata, lalu siap disantap.",
          "Potong mi menjadi kecil-kecil lalu campur dengan air dingin."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "ソースをかけて (tuangkan saus), よくまぜたら (setelah diaduk dengan baik), dan できあがりです berarti 'sudah siap/selesai!'."
      },
      {
        id: "s1-c42-e",
        type: "audio-choice",
        instruction: "Dengarkan peringatan penting pada tutup mi instan berikut, lalu pilih hal yang harus dihindari.",
        scenario: "Kamu memeriksa tulisan peringatan sebelum memanaskan makanan instan.",
        prompt: "Tindakan mana yang dilarang menurut audio?",
        audio: "ふたをぜんぶはがさないでください。また、やけどにきをつけてください。",
        options: [
          "Menuangkan air panas sampai garis dalam wadah.",
          "Menunggu tiga menit sebelum membuka tutupnya.",
          "Memakai sumpit saat mengaduk mi dan saus.",
          "Melepas seluruh tutupnya sekaligus (dan berhati-hatilah agar tidak terkena luka bakar)."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ふたをぜんぶはがさないでください berarti 'tolong jangan melepas seluruh tutupnya'. やけど berarti 'luka bakar/tersiram panas'."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
