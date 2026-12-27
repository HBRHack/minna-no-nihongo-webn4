/* Irodori A2 Shokyuu 1 — Bank Uji Can-do Gelombang 1 (Bab 1–6 / Can-do 01–19: 19 Can-do × 5 = 95 soal)
 * Aturan ketat:
 * - Seluruh field tampilan (instruction, scenario, prompt, answer, options, explain): 0 bare kanji (漢字[かな]).
 * - Field accepted: hanya kana murni & kanji polos TANPA kurung siku [].
 * - Field audio: 100% kana murni (tanpa kanji, tanpa []).
 */
(function (root) {
  "use strict";

  const T = ((root.MNN_IRODORI_A2_CANDO_TESTS = root.MNN_IRODORI_A2_CANDO_TESTS || { s1: {}, s2: {} }).s1 =
    root.MNN_IRODORI_A2_CANDO_TESTS.s1 || {});

  /* =========================================================================
   * BAB 1 (Can-do 01–03): レストランで 働[はたら]いて います
   * ========================================================================= */
  T["01"] = {
    candoNo: "01",
    lesson: 1,
    items: [
      {
        id: "s1-c01-a",
        type: "type-answer",
        instruction: "Tulis salam dalam bahasa Jepang untuk orang yang sudah lama tidak kamu temui.",
        scenario: "Kamu tidak sengaja bertemu mantan rekan kerja yang sudah setahun tidak berjumpa di depan stasiun.",
        prompt: "Ucapkan 'Sudah lama tidak bertemu!' dengan sopan.",
        accepted: [
          "おひさしぶりです",
          "お久しぶりです"
        ],
        answer: "お久[ひさ]しぶりです",
        answerRomaji: "O-hisashiburi desu",
        explain: "お久[ひさ]しぶりです dipakai saat kembali bertemu seseorang setelah cukup lama. Kepada teman dekat bisa disingkat menjadi 久[ひさ]しぶり."
      },
      {
        id: "s1-c01-b",
        type: "audio-choice",
        instruction: "Dengarkan sapaan berikut, lalu pilih respons bahasa Jepang yang paling alami.",
        scenario: "Seorang teman lama menyapamu dengan hangat saat bertemu di mal.",
        prompt: "Pilih balasan yang tepat setelah mendengarkan audio.",
        audio: "おひさしぶりです。おげんきですか。",
        options: [
          "おさきに 失礼[しつれい]します。",
          "はい、おかげさまで 元気[げんき]です。",
          "はじめまして。よろしく お願[ねが]いします。",
          "いいえ、どう いたしまして。"
        ],
        optionRomajis: [
          "O-saki ni shitsurei shimasu.",
          "Hai, okagesama de genki desu.",
          "Hajimemashite. Yoroshiku onegai shimasu.",
          "Iie, dou itashimashite."
        ],
        answer: 1,
        explain: "Audio menanyakan kabar (おげんきですか). Balasan yang alami adalah はい、おかげさまで 元気[げんき]です (Ya, berkat Anda saya sehat)."
      },
      {
        id: "s1-c01-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan kabar dengan sopan kepada kenalan yang sudah lama tidak bertemu.",
        scenario: "Setelah menyapa teman lama dengan お久[ひさ]しぶりです, kamu ingin menanyakan keadaannya selama ini.",
        prompt: "Tanyakan: 'Apakah selama ini kamu baik-baik saja?'",
        accepted: [
          "おげんきでしたか",
          "お元気でしたか",
          "げんきでしたか",
          "元気でしたか"
        ],
        answer: "お元気[げんき]でしたか",
        answerRomaji: "O-genki deshita ka",
        explain: "お元気[げんき]でしたか menggunakan bentuk lampau でしたか untuk menanyakan kabar selama kurun waktu tidak berjumpa."
      },
      {
        id: "s1-c01-d",
        type: "audio-choice",
        instruction: "Dengarkan sapaan santai dari teman dekat, lalu pilih balasan bahasa Jepang yang paling alami.",
        scenario: "Teman lamamu melambaikan tangan dengan akrab di kafe.",
        prompt: "Pilih balasan santai yang paling tepat.",
        audio: "やあ、ひさしぶり！",
        options: [
          "はじめまして。よろしく お願[ねが]いします。",
          "おつかれさまでした。おさきに 失礼[しつれい]します。",
          "すみません、これは いくらですか。",
          "元気[げんき]？久[ひさ]しぶりだね。"
        ],
        optionRomajis: [
          "Hajimemashite. Yoroshiku onegai shimasu.",
          "O-tsukaresama deshita. O-saki ni shitsurei shimasu.",
          "Sumimasen, kore wa ikura desu ka.",
          "Genki? Hisashiburi da ne."
        ],
        answer: 3,
        explain: "Audio memakai sapaan santai やあ、ひさしぶり！. Balasan akrab yang sesuai adalah 元気[げんき]？久[ひさ]しぶりだね。"
      },
      {
        id: "s1-c01-e",
        type: "audio-choice",
        instruction: "Dengarkan jawaban sapaan berikut, lalu pilih maksud yang tepat.",
        scenario: "Mantan rekan kerjamu membalas pertanyaan kabarmu di stasiun.",
        prompt: "Apa yang dikatakan pembicara menurut audio?",
        audio: "おかげさまで、げんきです。ことしはにほんにいます。",
        options: [
          "Berkat Anda saya sehat, dan tahun ini berada di Jepang.",
          "Sedang kurang sehat dan akan pulang besok.",
          "Sudah pindah ke luar negeri sejak dua tahun lalu.",
          "Baru pertama kali bertemu dan sedang mencari stasiun."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "おかげさまで、げんきです berarti 'berkat Anda saya sehat', dan ことしは にほんに います berarti 'tahun ini saya berada di Jepang'."
      }
    ]
  };

  T["02"] = {
    candoNo: "02",
    lesson: 1,
    items: [
      {
        id: "s1-c02-a",
        type: "type-answer",
        instruction: "Tulis jawaban singkat mengenai lama tinggal di Jepang.",
        scenario: "Teman lamamu bertanya: 日本[にほん]に 来[き]て どのぐらいですか。",
        prompt: "Jawab: 'Sudah sekitar satu tahun.'",
        accepted: [
          "いちねんぐらいです",
          "1ねんぐらいです",
          "一年ぐらいです",
          "1年ぐらいです",
          "いちねんくらいです",
          "1ねんくらいです",
          "一年くらいです",
          "1年くらいです"
        ],
        answer: "1年[いちねん]ぐらいです",
        answerRomaji: "Ichinen gurai desu",
        explain: "Pola jangka waktu + ぐらいです menyatakan perkiraan durasi. ぐらい dan くらい keduanya benar untuk jawaban perkiraan."
      },
      {
        id: "s1-c02-b",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan berikut, lalu pilih jawaban bahasa Jepang yang nyambung.",
        scenario: "Kenalan lama sedang menanyakan kabar terbarumu di Jepang.",
        prompt: "Pilih respons yang paling sesuai dengan pertanyaan di audio.",
        audio: "にほんにきて、もうなれましたか。",
        options: [
          "はい、もう すっかり 慣[な]れました。",
          "いいえ、まだ 来[き]て いません。",
          "駅[えき]の 近[ちか]くに 住[す]んで います。",
          "レストランで 働[はたら]いて います。"
        ],
        optionRomajis: [
          "Hai, mou sukkari naremashita.",
          "Iie, mada kite imasen.",
          "Eki no chikaku ni sunde imasu.",
          "Resutoran de hataraite imasu."
        ],
        answer: 0,
        explain: "Pertanyaan もうなれましたか berarti 'Apakah sudah terbiasa?'. Jawaban yang tepat adalah はい、もう すっかり 慣[な]れました (Ya, sudah benar-benar terbiasa)."
      },
      {
        id: "s1-c02-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang tempat tinggalmu saat ini.",
        scenario: "Teman terdekatmu bertanya kabar terbarumu: 今[いま]、どこに 住[す]んで いますか。",
        prompt: "Jawab: 'Sekarang saya tinggal di Osaka.'",
        accepted: [
          "いま、おおさかにすんでいます",
          "いまおおさかにすんでいます",
          "今、大阪に住んでいます",
          "今大阪に住んでいます",
          "今、おおさかにすんでいます",
          "おおさかにすんでいます",
          "大阪に住んでいます"
        ],
        answer: "今[いま]、大阪[おおさか]に住[す]んでいます",
        answerRomaji: "Ima, Oosaka ni sunde imasu",
        explain: "Pola nama kota + に住[す]んでいます dipakai untuk menyatakan tempat tinggal saat ini sebagai kabar terbaru."
      },
      {
        id: "s1-c02-d",
        type: "audio-choice",
        instruction: "Dengarkan kabar terbaru dari temanmu, lalu pilih ringkasan yang benar.",
        scenario: "Kamu menanyakan bagaimana kehidupan sehari-harinya di Jepang belakangan ini.",
        prompt: "Bagaimana kabar pembicara menurut audio?",
        audio: "まいにちいそがしいですが、たのしいです。",
        options: [
          "Setiap hari sangat senggang dan bosan.",
          "Sibuk sekali sehingga ingin segera pulang.",
          "Setiap hari sibuk, tetapi menyenangkan.",
          "Belum mulai bekerja dan masih berlibur."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "まいにち いそがしいですが berarti 'setiap hari sibuk, tetapi...', diikuti たのしいです (menyenangkan)."
      },
      {
        id: "s1-c02-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan berikut, lalu pilih jawaban bahasa Jepang yang paling nyambung.",
        scenario: "Kenalan lama ingin mengetahui tempat tinggalmu sekarang.",
        prompt: "Pilih balasan yang sesuai dengan pertanyaan di audio.",
        audio: "いま、どこにすんでいますか。",
        options: [
          "はい、もう 慣[な]れました。",
          "レストランで 働[はたら]いて います。",
          "2年[にねん]ぐらい 住[す]んで います。",
          "駅[えき]の 近[ちか]くの マンションに 住[す]んで います。"
        ],
        optionRomajis: [
          "Hai, mou naremashita.",
          "Resutoran de hataraite imasu.",
          "Ninen gurai sunde imasu.",
          "Eki no chikaku no manshon ni sunde imasu."
        ],
        answer: 3,
        explain: "Audio menanyakan どこに すんでいますか (Tinggal di mana?). Jawaban yang tepat menyebutkan lokasi tempat tinggal: 駅[えき]の 近[ちか]くの マンションに 住[す]んで います。"
      }
    ]
  };

  T["03"] = {
    candoNo: "03",
    lesson: 1,
    items: [
      {
        id: "s1-c03-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan tempat kerjamu.",
        scenario: "Kenalanmu bertanya: 日本[にほん]では 何[なに]を して いますか。",
        prompt: "Jawab: 'Saya bekerja di restoran.'",
        accepted: [
          "れすとらんではたらいています",
          "レストランではたらいています",
          "レストランで働いています",
          "れすとらんではたらいてます",
          "レストランではたらいてます",
          "レストランで働いてます"
        ],
        answer: "レストランで働[はたら]いています",
        answerRomaji: "Resutoran de hataraite imasu",
        explain: "Gunakan pola tempat + で + 働[はたら]いています untuk menyatakan pekerjaan atau aktivitas yang sedang dijalani secara rutin."
      },
      {
        id: "s1-c03-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan pekerjaan berikut, lalu pilih arti yang benar.",
        scenario: "Seorang peserta baru memperkenalkan pekerjaannya di Jepang.",
        prompt: "Apa pekerjaan pembicara menurut audio?",
        audio: "いま、ほてるでそうじのしごとをしています。",
        options: [
          "Memasak di restoran hotel.",
          "Mengantar barang ke hotel.",
          "Melakukan pekerjaan bersih-bersih di hotel.",
          "Menerima tamu di resepsionis hotel."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "そうじのしごと berarti pekerjaan bersih-bersih. Jadi ほてるで そうじの しごとを して います artinya bekerja bersih-bersih di hotel."
      },
      {
        id: "s1-c03-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menyebutkan tempat kerjamu yang lain.",
        scenario: "Dalam obrolan, teman menanyakan di mana kamu bekerja sekarang.",
        prompt: "Jawab: 'Saya bekerja di pabrik.'",
        accepted: [
          "こうじょうではたらいています",
          "工場ではたらいています",
          "工場で働いています",
          "こうじょうではたらいてます",
          "工場で働いてます"
        ],
        answer: "工場[こうじょう]で働[はたら]いています",
        answerRomaji: "Koujou de hataraite imasu",
        explain: "工場[こうじょう] berarti pabrik. Gunakan partikel で setelah tempat kerja sebelum 働[はたら]いています."
      },
      {
        id: "s1-c03-d",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan pekerjaan berikut, lalu pilih arti yang benar.",
        scenario: "Seorang teman Indonesia bercerita soal pekerjaannya di Jepang.",
        prompt: "Apa pekerjaan pembicara menurut audio?",
        audio: "びょういんでかいごのしごとをしています。",
        options: [
          "Menjadi kasir di supermarket.",
          "Melakukan pekerjaan perawatan lansia (kaigo) di rumah sakit.",
          "Membuat roti di dapur rumah sakit.",
          "Mengajar bahasa Inggris di sekolah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "びょういん = rumah sakit, かいごの しごと = pekerjaan perawatan/pengasuhan (介護[かいご])."
      },
      {
        id: "s1-c03-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang pekerjaan berikut, lalu pilih respons bahasa Jepang yang alami.",
        scenario: "Temanmu ingin tahu kesanmu terhadap pekerjaan barumu.",
        prompt: "Pilih balasan yang tepat setelah mendengarkan audio.",
        audio: "しごとは、たいへんですか。",
        options: [
          "いいえ、ここは 工場[こうじょう]です。",
          "はい、駅[えき]の 近[ちか]くです。",
          "少[すこ]し 大変[たいへん]ですが、おもしろいです。",
          "ごちそうさまでした。"
        ],
        optionRomajis: [
          "Iie, koko wa koujou desu.",
          "Hai, eki no chikaku desu.",
          "Sukoshi taihen desu ga, omoshiroi desu.",
          "Gochisousama deshita."
        ],
        answer: 2,
        explain: "Pertanyaan しごとは たいへんですか menanyakan apakah pekerjaan berat. Balasan alami: 少[すこ]し 大変[たいへん]ですが、おもしろいです。"
      }
    ]
  };

  /* =========================================================================
   * BAB 2 (Can-do 04–07): ゲームを するのが 好[す]きです
   * ========================================================================= */
  T["04"] = {
    candoNo: "04",
    lesson: 2,
    items: [
      {
        id: "s1-c04-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang hobimu.",
        scenario: "Dalam obrolan santai, rekan kerja menanyakan hobimu.",
        prompt: "Katakan: 'Hobi saya adalah memasak.'",
        accepted: [
          "しゅみはりょうりをすることです",
          "趣味はりょうりをすることです",
          "しゅみは料理をすることです",
          "趣味は料理をすることです",
          "趣味は料理することです",
          "しゅみはりょうりすることです"
        ],
        answer: "趣味[しゅみ]は料理[りょうり]をすることです",
        answerRomaji: "Shumi wa ryouri o suru koto desu",
        explain: "Untuk menjadikan kata kerja sebagai hobi, gunakan bentuk kamus + ことです. 料理[りょうり]をすることです berarti '(hobi saya) adalah memasak'."
      },
      {
        id: "s1-c04-b",
        type: "audio-choice",
        instruction: "Dengarkan pernyataan tentang hal yang disukai berikut.",
        scenario: "Teman sekelas sedang menceritakan aktivitas favoritnya.",
        prompt: "Apa yang disukai pembicara?",
        audio: "わたしはえいがをみるのがすきです。",
        options: [
          "Menonton film.",
          "Membaca buku di rumah.",
          "Bermain gim bersama teman.",
          "Mendengarkan musik klasik."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Pola V-kamus + のが好[す]きです berarti 'suka melakukan...'. えいがを みる berarti menonton film."
      },
      {
        id: "s1-c04-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang aktivitas yang kamu sukai.",
        scenario: "Rekan kerja bertanya tentang kesukaanmu di waktu luang.",
        prompt: "Katakan: 'Saya suka bermain gim.'",
        accepted: [
          "げーむをするのがすきです",
          "ゲームをするのがすきです",
          "ゲームをするのが好きです",
          "げーむをするのが好きです",
          "ゲームするのが好きです",
          "げーむするのがすきです"
        ],
        answer: "ゲームをするのが好[す]きです",
        answerRomaji: "Geemu o suru no ga suki desu",
        explain: "Bentuk kamus kata kerja + のが好[す]きです menyatakan aktivitas yang disukai."
      },
      {
        id: "s1-c04-d",
        type: "audio-choice",
        instruction: "Dengarkan pernyataan hobi berikut, lalu pilih arti yang benar.",
        scenario: "Seorang rekan kerja menyebutkan hobinya saat makan siang.",
        prompt: "Apa hobi pembicara menurut audio?",
        audio: "わたしのしゅみは、さんぽすることです。",
        options: [
          "Menggambar pemandangan.",
          "Menjahit pakaian.",
          "Berbelanja di mal.",
          "Berjalan-jalan santai."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "さんぽする (散歩[さんぽ]する) berarti berjalan-jalan santai di sekitar lingkungan atau taman."
      },
      {
        id: "s1-c04-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang olahraga favorit, lalu pilih respons bahasa Jepang yang tepat.",
        scenario: "Teman sekelas sedang menanyakan olahraga yang kamu sukai.",
        prompt: "Pilih jawaban bahasa Jepang yang paling alami.",
        audio: "どんなすぽーつがすきですか。",
        options: [
          "ラーメンを 作[つく]るのが 好[す]きです。",
          "サッカーを するのが 好[す]きです。",
          "映画[えいが]を 見[み]るのが 好[す]きです。",
          "はい、毎日[まいにち] 働[はたら]いて います。"
        ],
        optionRomajis: [
          "Raamen o tsukuru no ga suki desu.",
          "Sakkaa o suru no ga suki desu.",
          "Eiga o miru no ga suki desu.",
          "Hai, mainichi hataraite imasu."
        ],
        answer: 1,
        explain: "Audio menanyakan jenis olahraga favorit (どんな すぽーつが すきですか). Jawaban yang sesuai adalah サッカーを するのが 好[す]きです。"
      }
    ]
  };

  T["05"] = {
    candoNo: "05",
    lesson: 2,
    items: [
      {
        id: "s1-c05-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang mengenai kegiatan hari libur.",
        scenario: "Kamu ingin tahu cara rekan kerjamu menghabiskan waktu saat libur.",
        prompt: "Tanyakan: 'Apa yang kamu lakukan pada hari libur?'",
        accepted: [
          "やすみのひはなにをしますか",
          "休みの日は何をしますか",
          "休みの日はなにをしますか",
          "やすみの日はなにをしますか"
        ],
        answer: "休[やす]みの日[ひ]は何[なに]をしますか",
        answerRomaji: "Yasumi no hi wa nani o shimasu ka",
        explain: "休[やす]みの日[ひ] berarti hari libur. Tambahkan は 何[なに]を しますか untuk menanyakan kebiasaan pada hari libur."
      },
      {
        id: "s1-c05-b",
        type: "audio-choice",
        instruction: "Dengarkan jawaban teman mengenai hari liburnya.",
        scenario: "Kamu baru saja menanyakan kegiatan rekan kerja saat akhir pekan.",
        prompt: "Bagaimana cara dia menghabiskan hari liburnya?",
        audio: "やすみのひは、いえでゆっくりすごします。",
        options: [
          "Berbelanja seharian di pusat kota.",
          "Berolahraga di taman dekat rumah.",
          "Pergi jalan-jalan bersama keluarga.",
          "Bersantai dengan tenang di rumah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ゆっくり過[す]ごします berarti menghabiskan waktu dengan santai. いえで artinya di rumah."
      },
      {
        id: "s1-c05-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menjawab pertanyaan kegiatan hari libur.",
        scenario: "Rekan kerja bertanya: 休[やす]みの 日[ひ]は 何[なに]を しますか。",
        prompt: "Jawab: 'Saya pergi berbelanja bersama teman.'",
        accepted: [
          "ともだちとかいものにいきます",
          "友だちと買い物に行きます",
          "友達と買い物に行きます",
          "友だちとかいものにいきます",
          "友達とかいものにいきます",
          "ともだちと買い物に行きます"
        ],
        answer: "友[とも]だちと買[か]い物[もの]に行[い]きます",
        answerRomaji: "Tomodachi to kaimono ni ikimasu",
        explain: "Partikel と menandai teman bersama, dan tujuan aktivitas memakai に + 行[い]きます (買[か]い物[もの]に行[い]きます)."
      },
      {
        id: "s1-c05-d",
        type: "audio-choice",
        instruction: "Dengarkan jawaban teman tentang kegiatan hari Sabtu, lalu pilih ringkasan yang benar.",
        scenario: "Temanmu menceritakan rutinitas akhir pekannya.",
        prompt: "Apa yang dilakukan pembicara pada hari Sabtu?",
        audio: "どようびはせんたくをしたり、へやをそうじしたりします。",
        options: [
          "Mencuci pakaian dan membersihkan kamar.",
          "Memasak dan mengundang teman makan malam.",
          "Pergi ke bioskop dan makan di restoran.",
          "Beristirahat sepanjang hari di rumah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "せんたく = mencuci pakaian, へやを そうじする = membersihkan kamar. Pola ～たり～たりします dipakai untuk menyebutkan beberapa contoh kegiatan."
      },
      {
        id: "s1-c05-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan berikut, lalu pilih jawaban bahasa Jepang yang paling alami.",
        scenario: "Seorang rekan menanyakan kebiasaanmu setiap hari Minggu.",
        prompt: "Pilih balasan yang tepat setelah mendengarkan audio.",
        audio: "にちようびは、いつもなにをしていますか。",
        options: [
          "はい、日曜[にちよう]です。",
          "いいえ、雨[あめ]が 降[ふ]って います。",
          "公園[こうえん]で ジョギングを して います。",
          "今[いま]、午後[ごご] 3時[さんじ]です。"
        ],
        optionRomajis: [
          "Hai, nichiyou desu.",
          "Iie, ame ga futte imasu.",
          "Kouen de jogingu o shite imasu.",
          "Ima, gogo sanji desu."
        ],
        answer: 2,
        explain: "Audio menanyakan aktivitas yang biasa dilakukan hari Minggu. Balasan yang sesuai adalah 公園[こうえん]で ジョギングを して います。"
      }
    ]
  };

  T["06"] = {
    candoNo: "06",
    lesson: 2,
    items: [
      {
        id: "s1-c06-a",
        type: "type-answer",
        instruction: "Baca kutipan papan profil staf lalu salin frasa bahasa Jepang yang diminta.",
        scenario: "Di dinding toko tertera: 趣味[しゅみ]：アニメを見[み]ること／家族[かぞく]：妻[つま]と娘[むすめ]1人[ひとり]。",
        prompt: "Tulis dalam bahasa Jepang hobi staf tersebut ('menonton anime').",
        accepted: [
          "あにめをみること",
          "アニメをみること",
          "アニメを見ること",
          "あにめを見ること"
        ],
        answer: "アニメを見[み]ること",
        answerRomaji: "Anime o miru koto",
        explain: "Pada profil staf, bagian 趣味[しゅみ] mencantumkan アニメを見[み]ること (menonton anime), sedangkan 家族[かぞく] menjelaskan istri dan satu anak perempuan."
      },
      {
        id: "s1-c06-b",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan profil staf berikut, lalu pilih ringkasan yang benar.",
        scenario: "Seorang rekan memperkenalkan isi kartu profil staf barunya.",
        prompt: "Manakah informasi keluarga dan hobi yang sesuai audio?",
        audio: "かぞくは、ちちとははといもうとです。しゅみは、しゃしんをとることです。",
        options: [
          "Ayah, ibu, dan kakak laki-laki; hobi memasak.",
          "Ayah, ibu, dan adik perempuan; hobi mengambil foto.",
          "Suami dan dua anak; hobi membaca komik.",
          "Ibu dan adik laki-laki; hobi berenang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "ちち = ayah, はは = ibu, いもうと = adik perempuan, dan しゃしんを とること = memotret/mengambil foto."
      },
      {
        id: "s1-c06-c",
        type: "type-answer",
        instruction: "Baca kutipan papan profil staf lalu salin frasa bahasa Jepang yang diminta.",
        scenario: "Di papan profil staf tertulis: 家族[かぞく]：夫[おっと]と息子[むすこ]2人[ふたり]／趣味[しゅみ]：釣[つ]り。",
        prompt: "Tulis dalam bahasa Jepang hobi staf tersebut ('memancing').",
        accepted: [
          "つり",
          "釣り",
          "つりをすること",
          "釣りをすること"
        ],
        answer: "釣[つ]り",
        answerRomaji: "Tsuri",
        explain: "Pada kartu profil staf, bagian 趣味[しゅみ] menyebutkan 釣[つ]り (memancing), sedangkan 家族[かぞく] berarti suami dan dua anak laki-laki."
      },
      {
        id: "s1-c06-d",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan kartu profil staf berikut, lalu pilih ringkasan yang sesuai.",
        scenario: "Manajer toko membacakan isi profil salah satu staf baru.",
        prompt: "Manakah info keluarga dan hobi yang benar?",
        audio: "かぞくは、つまといぬがいっぴきいます。しゅみは、りょこうです。",
        options: [
          "Tinggal sendiri; hobi memasak kue.",
          "Ayah dan ibu; hobi bermain tenis.",
          "Istri dan seekor anjing; hobi bepergian.",
          "Istri dan dua anak; hobi memotret."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "つま = istri, いぬがいっぴき = seekor anjing, dan りょこう = bepergian/traveling."
      },
      {
        id: "s1-c06-e",
        type: "audio-choice",
        instruction: "Dengarkan lanjutan pembacaan profil staf berikut, lalu pilih arti yang tepat.",
        scenario: "Seorang rekan menjelaskan gaya hidup dan kegiatan libur di profil seorang staf.",
        prompt: "Informasi manakah yang sesuai dengan audio?",
        audio: "ひとりぐらしです。やすみのひは、よくからおけにいきます。",
        options: [
          "Tinggal sendiri dan sering pergi karaoke saat libur.",
          "Tinggal bersama keluarga dan suka mendaki gunung.",
          "Tinggal di asrama dan selalu tidur saat libur.",
          "Tinggal bersama saudara dan suka berenang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "ひとりぐらし (一人暮[ひとりぐ]らし) artinya tinggal sendiri, dan よく からおけに いきます artinya sering pergi karaoke."
      }
    ]
  };

  T["07"] = {
    candoNo: "07",
    lesson: 2,
    items: [
      {
        id: "s1-c07-a",
        type: "type-answer",
        instruction: "Tulis satu kalimat singkat untuk papan perkenalan staf di tempat kerja.",
        scenario: "Kamu diminta mengisi kolom kegiatan hari libur pada kartu 自己[じこ]紹介[しょうかい].",
        prompt: "Tulis: 'Pada hari libur saya mendengarkan musik.'",
        accepted: [
          "やすみのひはおんがくをききます",
          "休みの日は音楽を聞きます",
          "休みの日は音楽を聴きます",
          "休みの日はおんがくをききます",
          "やすみのひは音楽を聴きます"
        ],
        answer: "休[やす]みの日[ひ]は音楽[おんがく]を聴[き]きます",
        answerRomaji: "Yasumi no hi wa ongaku o kikimasu",
        explain: "音楽[おんがく]を聴[き]きます (atau 聞[き]きます) berarti mendengarkan musik. Kalimat ini ringkas dan jelas untuk papan profil staf."
      },
      {
        id: "s1-c07-b",
        type: "audio-choice",
        instruction: "Dengarkan draf perkenalan diri berikut, lalu pilih maksudnya.",
        scenario: "Kamu memeriksa contoh kalimat profil staf yang dibacakan mentor.",
        prompt: "Apa hobi yang disebutkan dalam audio?",
        audio: "しゅみはどくしょです。やすみのひにカフェでほんをよみます。",
        options: [
          "Menulis diari di perpustakaan saat malam.",
          "Bekerja paruh waktu di kafe setiap libur.",
          "Membaca buku (dokusho) di kafe pada hari libur.",
          "Membuat kopi sendiri di rumah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "読書[どくしょ] berarti membaca buku sebagai hobi. カフェで ほんを よみます artinya membaca buku di kafe."
      },
      {
        id: "s1-c07-c",
        type: "type-answer",
        instruction: "Tulis satu kalimat singkat untuk papan perkenalan staf di tempat kerja.",
        scenario: "Kamu ingin mencantumkan kesukaanmu di kartu profil staf kafe.",
        prompt: "Tulis: 'Saya suka minum kopi.'",
        accepted: [
          "こーひーをのむのがすきです",
          "コーヒーをのむのがすきです",
          "コーヒーを飲むのが好きです",
          "こーひーを飲むのが好きです",
          "コーヒーをのむのが好きです",
          "コーヒーを飲むのがすきです"
        ],
        answer: "コーヒーを飲[の]むのが好[す]きです",
        answerRomaji: "Koohii o nomu no ga suki desu",
        explain: "Kalimat コーヒーを飲[の]むのが好[す]きです ringkas dan ramah untuk menarik obrolan dengan pelanggan maupun rekan kerja."
      },
      {
        id: "s1-c07-d",
        type: "audio-choice",
        instruction: "Dengarkan draf kalimat perkenalan staf berikut, lalu pilih ringkasan yang benar.",
        scenario: "Kamu mengecek rekaman latihan perkenalan diri untuk staf baru.",
        prompt: "Apa hobi yang disebutkan pembicara?",
        audio: "しゅみは、ぱんをつくることです。よろしくおねがいします。",
        options: [
          "Menjual roti di toko.",
          "Menulis resep masakan.",
          "Menggambar ilustrasi makanan.",
          "Membuat roti."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ぱんを つくること berarti membuat roti, dan よろしく おねがいします dipakai sebagai penutup perkenalan."
      },
      {
        id: "s1-c07-e",
        type: "audio-choice",
        instruction: "Dengarkan permintaan rekan untuk papan profil staf, lalu pilih kalimat bahasa Jepang yang paling sesuai.",
        scenario: "Rekan senior memintamu mengisi kolom kegiatan hari libur.",
        prompt: "Kalimat manakah yang tepat untuk ditulis di kolom kegiatan hari libur?",
        audio: "すたっふしょうかいように、やすみのひのすごしかたをおしえてください。",
        options: [
          "はい、あした 9時[くじ]に 来[き]ます。",
          "友[とも]だちと ラーメンを 食[た]べに 行[い]きます。",
          "すみません、トイレは どこですか。",
          "いいえ、ここは 禁煙[きんえん]です。"
        ],
        optionRomajis: [
          "Hai, ashita kuji ni kimasu.",
          "Tomodachi to raamen o tabe ni ikimasu.",
          "Sumimasen, toire wa doko desu ka.",
          "Iie, koko wa kin'en desu."
        ],
        answer: 1,
        explain: "Permintaan menanyakan kegiatan hari libur (やすみの ひの すごしかた). Contoh kalimat yang sesuai adalah 友[とも]だちと ラーメンを 食[た]べに 行[い]きます。"
      }
    ]
  };

  /* =========================================================================
   * BAB 3 (Can-do 08–10): 冬[ふゆ]は とても 寒[さむ]く なります
   * ========================================================================= */
  T["08"] = {
    candoNo: "08",
    lesson: 3,
    items: [
      {
        id: "s1-c08-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang ciri musim semi di Jepang.",
        scenario: "Kamu baru menonton video singkat tentang empat musim di Jepang.",
        prompt: "Tulis: 'Pada musim semi, bunga sakura bermekaran.'",
        accepted: [
          "はるはさくらのはながさきます",
          "春は桜の花が咲きます",
          "春はさくらのはながさきます",
          "はるは桜の花が咲きます"
        ],
        answer: "春[はる]は桜[さくら]の花[はな]が咲[さ]きます",
        answerRomaji: "Haru wa sakura no hana ga sakimasu",
        explain: "花[はな]が咲[さ]きます berarti bunga mekar. Ungkapan ini adalah ciri khas musim semi (春[はる]) di Jepang."
      },
      {
        id: "s1-c08-b",
        type: "audio-choice",
        instruction: "Dengarkan ciri salah satu musim di Jepang berikut.",
        scenario: "Sebuah video edukasi menjelaskan suasana musim gugur.",
        prompt: "Apa ciri musim yang dijelaskan dalam audio?",
        audio: "あきはすずしくて、もみじがきれいです。",
        options: [
          "Sejuk dan daun musim gugur (momiji) terlihat indah.",
          "Sangat panas dan banyak kembang api.",
          "Turun salju lebat dan terasa dingin sekali.",
          "Hujan turun terus hampir setiap hari."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "あき = musim gugur, すずしい = sejuk, もみじ = daun merah musim gugur."
      },
      {
        id: "s1-c08-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang ciri musim dingin di Jepang.",
        scenario: "Kamu menjelaskan perubahan cuaca saat musim dingin di Jepang.",
        prompt: "Tulis: 'Pada musim dingin, menjadi sangat dingin.'",
        accepted: [
          "ふゆはとてもさむくなります",
          "冬はとても寒くなります",
          "冬はとてもさむくなります",
          "ふゆはとても寒くなります"
        ],
        answer: "冬[ふゆ]はとても寒[さむ]くなります",
        answerRomaji: "Fuyu wa totemo samuku narimasu",
        explain: "Kata sifat-i + くなります menyatakan perubahan kondisi. 寒[さむ]くなります berarti 'menjadi dingin'."
      },
      {
        id: "s1-c08-d",
        type: "audio-choice",
        instruction: "Dengarkan ciri musim panas di Jepang berikut, lalu pilih ringkasan yang benar.",
        scenario: "Sebuah video singkat menggambarkan suasana musim panas di Jepang.",
        prompt: "Apa ciri musim panas menurut audio?",
        audio: "なつはとてもあつくて、せみがたくさんないています。",
        options: [
          "Sangat dingin dan banyak turun salju.",
          "Sangat panas dan banyak suara tonggeret (semi).",
          "Sejuk dan daun pohon berubah warna merah.",
          "Angin kencang dan bunga sakura gugur."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "あつくて = panas dan, せみ = tonggeret (serangga khas musim panas di Jepang), ないています = sedang berbunyi."
      },
      {
        id: "s1-c08-e",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan tentang bulan Juni di Jepang berikut.",
        scenario: "Pemandu video membahas musim hujan di Jepang.",
        prompt: "Informasi manakah yang tepat sesuai audio?",
        audio: "ろくがつはつゆで、あめがおおいです。",
        options: [
          "Bulan Juni adalah puncak musim gugur yang kering.",
          "Bulan Juni selalu turun salju di seluruh kota.",
          "Bulan Juni adalah musim sakura bermekaran.",
          "Bulan Juni adalah musim hujan (tsuyu) sehingga banyak hujan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "つゆ (梅雨[つゆ]) adalah istilah untuk musim hujan di Jepang pada bulan Juni hingga awal Juli."
      }
    ]
  };

  T["09"] = {
    candoNo: "09",
    lesson: 3,
    items: [
      {
        id: "s1-c09-a",
        type: "type-answer",
        instruction: "Tulis kalimat singkat untuk menjelaskan musim di negara asalmu.",
        scenario: "Rekan Jepangmu bertanya: どんな季節[きせつ]がありますか。",
        prompt: "Jawab: 'Negara saya panas sepanjang tahun.'",
        accepted: [
          "わたしのくにはいちねんじゅうあついです",
          "私の国は一年中暑いです",
          "私の国は1年中暑いです",
          "わたしの国は一年中暑いです",
          "私のくにはいちねんじゅうあついです",
          "いちねんじゅうあついです",
          "一年中暑いです",
          "1年中暑いです"
        ],
        answer: "私[わたし]の国[くに]は1年[いちねん]中[じゅう]暑[あつ]いです",
        answerRomaji: "Watashi no kuni wa ichinenjuu atsui desu",
        explain: "1年[いちねん]中[じゅう] berarti sepanjang tahun, dan 暑[あつ]いです artinya panas."
      },
      {
        id: "s1-c09-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan tentang musim di negara asal pembicara.",
        scenario: "Temanmu menceritakan iklim negaranya di kelas.",
        prompt: "Musim apa yang dimiliki negara pembicara?",
        audio: "わたしのくには、うきとかんきがあります。",
        options: [
          "Empat musim: semi, panas, gugur, dan dingin.",
          "Hanya musim dingin sepanjang tahun.",
          "Musim hujan dan musim kemarau.",
          "Tidak pernah turun hujan sama sekali."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "雨季[うき] berarti musim hujan dan 乾季[かんき] berarti musim kemarau."
      },
      {
        id: "s1-c09-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang ada tidaknya salju di negara asalmu.",
        scenario: "Teman Jepangmu penasaran apakah di negaramu ada salju.",
        prompt: "Jawab: 'Tidak turun salju.'",
        accepted: [
          "ゆきはふりません",
          "雪は降りません",
          "ゆきがふりません",
          "雪が降りません",
          "雪はふりません",
          "雪がふりません"
        ],
        answer: "雪[ゆき]は降[ふ]りません",
        answerRomaji: "Yuki wa furimasen",
        explain: "降[ふ]りません adalah bentuk negatif dari 降[ふ]ります (turun hujan/salju)."
      },
      {
        id: "s1-c09-d",
        type: "audio-choice",
        instruction: "Dengarkan keterangan tentang musim hujan di negara pembicara.",
        scenario: "Rekanmu menceritakan curah hujan saat musim hujan di kampung halamannya.",
        prompt: "Bagaimana cuaca selama musim hujan menurut audio?",
        audio: "うきは、まいにちのようにあめがふります。",
        options: [
          "Hampir setiap hari turun hujan.",
          "Hujan hanya turun sebulan sekali.",
          "Udara menjadi dingin dan bersalju.",
          "Matahari bersinar terik sepanjang minggu."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "まいにちのように berarti 'seolah-olah setiap hari' atau 'hampir setiap hari'."
      },
      {
        id: "s1-c09-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang musim di negaramu, lalu pilih balasan bahasa Jepang yang paling alami.",
        scenario: "Rekan kerja bertanya tentang suhu musim dingin di negaramu.",
        prompt: "Pilih jawaban bahasa Jepang yang tepat.",
        audio: "あなたのくには、ふゆさむいですか。",
        options: [
          "はい、駅[えき]の 近[ちか]くです。",
          "私[わたし]は 音楽[おんがく]を 聴[き]きます。",
          "いいえ、あまり 寒[さむ]くありません。",
          "ありがとう ございます。"
        ],
        optionRomajis: [
          "Hai, eki no chikaku desu.",
          "Watashi wa ongaku o kikimasu.",
          "Iie, amari samuku arimasen.",
          "Arigatou gozaimasu."
        ],
        answer: 2,
        explain: "Pertanyaan menanyakan apakah musim dingin di negaramu dingin. Balasan yang sesuai: いいえ、あまり 寒[さむ]くありません (Tidak, tidak terlalu dingin)."
      }
    ]
  };

  T["10"] = {
    candoNo: "10",
    lesson: 3,
    items: [
      {
        id: "s1-c10-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang musim favoritmu.",
        scenario: "Teman bertanya musim apa yang paling kamu sukai di Jepang.",
        prompt: "Jawab: 'Saya paling suka musim gugur.'",
        accepted: [
          "わたしはあきがいちばんすきです",
          "私は秋が一番好きです",
          "私は秋がいちばん好きです",
          "あきがいちばんすきです",
          "秋が一番好きです",
          "秋がいちばん好きです"
        ],
        answer: "私[わたし]は秋[あき]がいちばん好[す]きです",
        answerRomaji: "Watashi wa aki ga ichiban suki desu",
        explain: "Gunakan pola N + がいちばん好[す]きです untuk menyebutkan pilihan favorit nomor satu."
      },
      {
        id: "s1-c10-b",
        type: "audio-choice",
        instruction: "Dengarkan alasan seseorang menyukai suatu musim.",
        scenario: "Rekan kerja menceritakan musim kesukaannya beserta alasannya.",
        prompt: "Mengapa pembicara menyukai musim dingin?",
        audio: "ふゆがいちばんすきです。ゆきがたくさんふりますから。",
        options: [
          "Karena udaranya hangat dan nyaman.",
          "Karena banyak turun salju.",
          "Karena pemandangan bunga sakura indah.",
          "Karena siang hari terasa sangat panjang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "ゆきがたくさんふりますから berarti 'karena turun banyak salju'. Partikel から di akhir menyatakan alasan."
      },
      {
        id: "s1-c10-c",
        type: "type-answer",
        instruction: "Tulis kalimat alasan menyukai suatu musim dalam bahasa Jepang.",
        scenario: "Setelah bilang suka musim semi, kamu ingin menjelaskan alasannya.",
        prompt: "Tulis: 'Karena bunga sakura indah.'",
        accepted: [
          "さくらがきれいですから",
          "桜がきれいですから",
          "さくらが綺麗ですから",
          "桜が綺麗ですから"
        ],
        answer: "桜[さくら]がきれいですから",
        answerRomaji: "Sakura ga kirei desu kara",
        explain: "Tambahkan から di akhir kalimat untuk menyampaikan alasan secara ringkas. 桜[さくら]がきれい berarti bunga sakura indah."
      },
      {
        id: "s1-c10-d",
        type: "audio-choice",
        instruction: "Dengarkan alasan seseorang menyukai musim panas.",
        scenario: "Temanmu menceritakan musim favoritnya saat istirahat siang.",
        prompt: "Mengapa pembicara menyukai musim panas?",
        audio: "なつがすきです。うみでおよぐことができますから。",
        options: [
          "Karena bisa membuat boneka salju.",
          "Karena harga buah lebih murah.",
          "Karena udaranya sejuk sepanjang hari.",
          "Karena bisa berenang di laut."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "うみで およぐことが できます berarti 'bisa berenang di laut'."
      },
      {
        id: "s1-c10-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang alasan menyukai musim semi, lalu pilih balasan bahasa Jepang yang tepat.",
        scenario: "Rekanmu menanyakan mengapa kamu memilih musim semi sebagai favorit.",
        prompt: "Pilih alasan yang paling masuk akal.",
        audio: "どうしてはるがすきなんですか。",
        options: [
          "暖[あたた]かくて、過[す]ごしやすいですから。",
          "雪[ゆき]が たくさん 降[ふ]りますから。",
          "とても 寒[さむ]いですから。",
          "レストランで 働[はたら]いて いますから。"
        ],
        optionRomajis: [
          "Atatakakute, sugoshiyasui desu kara.",
          "Yuki ga takusan furimasu kara.",
          "Totemo samui desu kara.",
          "Resutoran de hataraite imasu kara."
        ],
        answer: 0,
        explain: "Ciri khas musim semi yang menyenangkan adalah 暖[あたた]かくて、過[す]ごしやすい (hangat dan nyaman untuk dijalani)."
      }
    ]
  };

  /* =========================================================================
   * BAB 4 (Can-do 11–13): きのうは すごい 雨[あめ]でしたね
   * ========================================================================= */
  T["11"] = {
    candoNo: "11",
    lesson: 4,
    items: [
      {
        id: "s1-c11-a",
        type: "type-answer",
        instruction: "Tulis sapaan basa-basi cuaca kepada rekan kerja.",
        scenario: "Pagi hari baru tiba di kantor, udara sudah terasa sangat terik.",
        prompt: "Ucapkan: 'Panas sejak pagi, ya.'",
        accepted: [
          "あさからあついですね",
          "朝から暑いですね",
          "あさから暑いですね"
        ],
        answer: "朝[あさ]から暑[あつ]いですね",
        answerRomaji: "Asa kara atsui desu ne",
        explain: "Partikel ね di akhir kalimat mengajak lawan bicara sepakat soal cuaca, sangat lazim dipakai sebagai basa-basi sapaan di Jepang."
      },
      {
        id: "s1-c11-b",
        type: "audio-choice",
        instruction: "Dengarkan sapaan cuaca dari rekanmu, lalu pilih balasan bahasa Jepang yang tepat.",
        scenario: "Rekan kerja memulai obrolan pagi dengan menyinggung hujan deras kemarin.",
        prompt: "Pilih balasan yang paling alami.",
        audio: "きのうはすごいあめでしたね。",
        options: [
          "はい、また 明日[あした]。",
          "いいえ、ここは 駅[えき]です。",
          "どうも ありがとう ございます。",
          "ほんとうですね。大変[たいへん]でしたね。"
        ],
        optionRomajis: [
          "Hai, mata ashita.",
          "Iie, koko wa eki desu.",
          "Doumo arigatou gozaimasu.",
          "Hontou desu ne. Taihen deshita ne."
        ],
        answer: 3,
        explain: "Untuk menyetujui basa-basi cuaca lampau (すごい雨[あめ]でしたね), gunakan bentuk lampau juga seperti ほんとうですね。大変[たいへん]でしたね。"
      },
      {
        id: "s1-c11-c",
        type: "type-answer",
        instruction: "Tulis sapaan basa-basi cuaca dingin kepada rekan kerja.",
        scenario: "Kamu berpapasan dengan rekan kerja di pagi yang berangin dan dingin.",
        prompt: "Ucapkan: 'Hari ini dingin sekali, ya.'",
        accepted: [
          "きょうはさむいですね",
          "今日は寒いですね",
          "きょうは寒いですね",
          "今日はさむいですね"
        ],
        answer: "今日[きょう]は寒[さむ]いですね",
        answerRomaji: "Kyou wa samui desu ne",
        explain: "今日[きょう]は寒[さむ]いですね adalah sapaan cuaca yang hangat dan sangat umum di Jepang pada musim dingin."
      },
      {
        id: "s1-c11-d",
        type: "audio-choice",
        instruction: "Dengarkan sapaan cuaca cerah berikut, lalu pilih balasan bahasa Jepang yang alami.",
        scenario: "Tetangga menyapamu saat kalian keluar rumah di pagi yang cerah.",
        prompt: "Pilih balasan yang paling tepat.",
        audio: "いいおてんきですね。",
        options: [
          "ごめんなさい、遅[おく]れました。",
          "いいえ、ここは 銀行[ぎんこう]です。",
          "ええ、気持[きも]ちいいですね。",
          "おやすみなさい。"
        ],
        optionRomajis: [
          "Gomennasai, okuremashita.",
          "Iie, koko wa ginkou desu.",
          "Ee, kimochi ii desu ne.",
          "Oyasuminasai."
        ],
        answer: 2,
        explain: "Saat seseorang bilang いいおてんきですね (Cuacanya bagus, ya), balas dengan sepakat seperti ええ、気持[きも]ちいいですね (Ya, terasa nyaman sekali)."
      },
      {
        id: "s1-c11-e",
        type: "audio-choice",
        instruction: "Dengarkan komentar cuaca dari rekan kerja, lalu pilih respons bahasa Jepang yang paling alami.",
        scenario: "Saat hendak pulang kantor, gerimis mulai turun di luar.",
        prompt: "Pilih balasan yang nyambung dengan situasi di audio.",
        audio: "あめがふってきましたね。",
        options: [
          "はい、毎日[まいにち] 走[はし]ります。",
          "ほんとうですね。傘[かさ]、持[も]って いますか。",
          "お久[ひさ]しぶりです。元気[げんき]ですか。",
          "いいえ、1年[いちねん]ぐらいです。"
        ],
        optionRomajis: [
          "Hai, mainichi hashirimasu.",
          "Hontou desu ne. Kasa, motte imasu ka.",
          "O-hisashiburi desu. Genki desu ka.",
          "Iie, ichinen gurai desu."
        ],
        answer: 1,
        explain: "あめが ふってきましたね berarti 'hujan mulai turun, ya'. Menanyakan apakah bawa payung (傘[かさ]、持[も]っていますか) adalah respons yang sangat alami."
      }
    ]
  };

  T["12"] = {
    candoNo: "12",
    lesson: 4,
    items: [
      {
        id: "s1-c12-a",
        type: "type-answer",
        instruction: "Tulis kalimat prakiraan cuaca dalam bahasa Jepang.",
        scenario: "Kamu menyampaikan garis besar ramalan cuaca untuk besok.",
        prompt: "Tulis: 'Besok mungkin akan cerah.'",
        accepted: [
          "あしたははれるでしょう",
          "明日は晴れるでしょう",
          "明日ははれるでしょう",
          "あしたは晴れるでしょう"
        ],
        answer: "明日[あした]は晴[は]れるでしょう",
        answerRomaji: "Ashita wa hareru deshou",
        explain: "Bentuk でしょう sering dipakai dalam prakiraan cuaca untuk menyatakan dugaan atau prediksi ('kemungkinan akan...')."
      },
      {
        id: "s1-c12-b",
        type: "audio-choice",
        instruction: "Dengarkan penggalan prakiraan cuaca berikut.",
        scenario: "Radio memutar ramalan cuaca sebelum kamu berangkat kerja.",
        prompt: "Apa saran pembawa acara berdasarkan cuaca besok?",
        audio: "あしたはくもりのちあめでしょう。かさをもっていってください。",
        options: [
          "Pakailah kacamata hitam karena sangat terik.",
          "Tolong bawa payung karena berawan lalu hujan.",
          "Buka semua jendela agar udara masuk.",
          "Jangan keluar rumah karena badai salju."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "くもりのちあめ berarti berawan lalu berubah hujan. かさを もって いって ください artinya silakan bawa payung."
      },
      {
        id: "s1-c12-c",
        type: "type-answer",
        instruction: "Tulis kalimat prakiraan cuaca dalam bahasa Jepang.",
        scenario: "Kamu merangkum prakiraan cuaca untuk rekan kerjamu.",
        prompt: "Tulis: 'Siang/sore hari mungkin akan turun hujan.'",
        accepted: [
          "ごごはあめがふるでしょう",
          "午後は雨が降るでしょう",
          "午後はあめがふるでしょう",
          "ごごは雨が降るでしょう"
        ],
        answer: "午後[ごご]は雨[あめ]が降[ふ]るでしょう",
        answerRomaji: "Gogo wa ame ga furu deshou",
        explain: "Gunakan pola waktu + は + cuaca + でしょう untuk menyampaikan prediksi cuaca dengan sopan."
      },
      {
        id: "s1-c12-d",
        type: "audio-choice",
        instruction: "Dengarkan informasi suhu dan peringatan cuaca berikut.",
        scenario: "Televisi menyiarkan prakiraan cuaca untuk siang hari nanti.",
        prompt: "Berapa suhu tertinggi dan apa peringatannya?",
        audio: "さいこうきおんはさんじゅうごどになります。ねっちゅうしょうにきをつけてください。",
        options: [
          "Suhu tertinggi 35°C; hati-hati terkena sengatan panas.",
          "Suhu terendah 5°C; pakai jaket tebal.",
          "Suhu tertinggi 25°C; hujan turun di sore hari.",
          "Suhu normal 20°C; angin bertiup sejuk."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "さいこうきおん (最高[さいこう]気温[きおん]) = suhu tertinggi, さんじゅうごど = 35 derajat, ねっちゅうしょう (熱中症[ねっちゅうしょう]) = sengatan panas."
      },
      {
        id: "s1-c12-e",
        type: "audio-choice",
        instruction: "Dengarkan perubahan cuaca dari pagi hingga malam berikut.",
        scenario: "Aplikasi suara memutar ringkasan ramalan cuaca hari ini.",
        prompt: "Bagaimana cuaca pagi dan malam menurut audio?",
        audio: "ごぜんちゅうははれますが、よるはかぜがつよくなるでしょう。",
        options: [
          "Pagi badai salju, malam menjadi sangat panas.",
          "Pagi mendung tebal, malam turun hujan deras.",
          "Sepanjang hari cerah tanpa angin sama sekali.",
          "Pagi cerah, tetapi malam angin akan menjadi kencang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ごぜんちゅうは はれます berarti 'pagi hari cerah', sedangkan よるは かぜが つよくなるでしょう berarti 'malam hari angin kemungkinan akan mengencang'."
      }
    ]
  };

  T["13"] = {
    candoNo: "13",
    lesson: 4,
    items: [
      {
        id: "s1-c13-a",
        type: "type-answer",
        instruction: "Tulis unggahan singkat cuaca seperti di media sosial.",
        scenario: "Kamu ingin mengabari teman lewat SNS bahwa topan sedang mendekat.",
        prompt: "Tulis: 'Topan sedang datang.'",
        accepted: [
          "たいふうがきています",
          "台風が来ています",
          "たいふうがきてます",
          "台風が来てます"
        ],
        answer: "台風[たいふう]が来[き]ています",
        answerRomaji: "Taifuu ga kite imasu",
        explain: "Dalam SNS sering dipakai bentuk ringkas ～てます (台風[たいふう]が来[き]てます), sedangkan bentuk baku tulisannya adalah ～ています."
      },
      {
        id: "s1-c13-b",
        type: "audio-choice",
        instruction: "Dengarkan isi postingan SNS tentang cuaca berikut.",
        scenario: "Temanmu mengunggah situasi di luar stasiun saat cuaca buruk.",
        prompt: "Kondisi apa yang terjadi menurut audio?",
        audio: "そとはかぜがつよいです。でんしゃがとまっています。",
        options: [
          "Angin di luar kencang dan kereta sedang berhenti.",
          "Cuaca cerah dan kereta berjalan lancar.",
          "Hujan sudah reda dan bus ramai penumpang.",
          "Salju turun tipis dan toko sudah tutup."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "かぜがつよい artinya anginnya kencang, dan でんしゃがとまっています artinya kereta sedang berhenti beroperasi."
      },
      {
        id: "s1-c13-c",
        type: "type-answer",
        instruction: "Tulis unggahan singkat cuaca seperti di media sosial.",
        scenario: "Pagi ini kamu melihat salju turun di luar jendela dan ingin membagikannya di SNS.",
        prompt: "Tulis: 'Di luar sedang turun salju.'",
        accepted: [
          "そとはゆきがふっています",
          "外は雪が降っています",
          "そとはゆきがふってます",
          "外は雪が降ってます",
          "そとは雪が降っています"
        ],
        answer: "外[そと]は雪[ゆき]が降[ふ]っています",
        answerRomaji: "Soto wa yuki ga futte imasu",
        explain: "Pola 外[そと]は + cuaca + が降[ふ]っています menyatakan kondisi cuaca yang sedang berlangsung saat itu."
      },
      {
        id: "s1-c13-d",
        type: "audio-choice",
        instruction: "Dengarkan postingan SNS teman setelah hujan berikut.",
        scenario: "Temanmu membagikan foto langit melalui unggahan pendek.",
        prompt: "Apa yang dilihat temanmu menurut audio?",
        audio: "あめがあがって、そらににじがでてます。とてもきれい。",
        options: [
          "Hujan makin deras dan jalanan banjir.",
          "Kabut tebal menutupi gedung-gedung.",
          "Petir menyambar saat malam hari.",
          "Hujan sudah reda dan muncul pelangi di langit."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "あめが あがって = hujan sudah berhenti, にじ (虹[にじ]) = pelangi, でてます = bentuk ringkas dari でています."
      },
      {
        id: "s1-c13-e",
        type: "audio-choice",
        instruction: "Dengarkan unggahan singkat tentang cuaca hari ini berikut.",
        scenario: "Kenalanmu menulis keluhan cuaca di media sosial.",
        prompt: "Apa yang dilakukan penulis unggahan karena cuacanya?",
        audio: "きょうはむしあついですね。えあこんをつけました。",
        options: [
          "Membuka semua jendela karena udara sejuk.",
          "Memakai jas hujan sebelum keluar rumah.",
          "Menyalakan AC karena hari ini gerah dan panas.",
          "Mematikan lampu karena petir sedang menyambar."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "むしあつい (蒸[む]し暑[あつ]い) berarti gerah/lembap dan panas, lalu えあこんをつけました artinya menyalakan AC."
      }
    ]
  };

  /* =========================================================================
   * BAB 5 (Can-do 14–16): とても にぎやかで 便利[べんり]です
   * ========================================================================= */
  T["14"] = {
    candoNo: "14",
    lesson: 5,
    items: [
      {
        id: "s1-c14-a",
        type: "type-answer",
        instruction: "Tulis kesan singkat tentang kota tempat tinggalmu.",
        scenario: "Teman bertanya: この町[まち]はどうですか。",
        prompt: "Jawab: 'Sangat ramai dan praktis.'",
        accepted: [
          "とてもにぎやかでべんりです",
          "とてもにぎやかで便利です",
          "とても賑やかで便利です"
        ],
        answer: "とてもにぎやかで便利[べんり]です",
        answerRomaji: "Totemo nigiyaka de benri desu",
        explain: "Untuk menggabungkan dua kata sifat-na seperti にぎやか dan 便利[べんり], ubah yang pertama menjadi bentuk で (にぎやかで)."
      },
      {
        id: "s1-c14-b",
        type: "audio-choice",
        instruction: "Dengarkan kesan seseorang tentang kota tempat tinggalnya.",
        scenario: "Seorang rekan menjelaskan suasana lingkungan rumahnya.",
        prompt: "Bagaimana suasana kota menurut audio?",
        audio: "このまちはしずかで、みどりのおおいところです。",
        options: [
          "Bising dan sangat padat kendaraan.",
          "Mahal dan jauh dari fasilitas umum.",
          "Tenang dan memiliki banyak area hijau.",
          "Kecil dan belum ada supermarket."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "しずか artinya tenang, dan みどりのおおいところ artinya tempat yang banyak tanaman/pepohonan hijau."
      },
      {
        id: "s1-c14-c",
        type: "type-answer",
        instruction: "Tulis kesan campuran tentang kota tempat tinggalmu.",
        scenario: "Teman bertanya: 住[す]んで いる 町[まち]は どうですか。",
        prompt: "Jawab: 'Tenang, tetapi agak tidak praktis.'",
        accepted: [
          "しずかですが、すこしふべんです",
          "しずかですがすこしふべんです",
          "静かですが、少し不便です",
          "静かですが少し不便です",
          "静かですが、すこしふべんです",
          "しずかですが、少し不便です"
        ],
        answer: "静[しず]かですが、少[すこ]し不便[ふべん]です",
        answerRomaji: "Shizuka desu ga, sukoshi fuben desu",
        explain: "Gunakan が (tetapi) untuk menghubungkan kesan positif (静[しず]か) dan kekurangan (少[すこ]し不便[ふべん])."
      },
      {
        id: "s1-c14-d",
        type: "audio-choice",
        instruction: "Dengarkan kesan seseorang mengenai lingkungan tempat tinggalnya.",
        scenario: "Rekan kerja menceritakan alasan dia betah tinggal di kotanya.",
        prompt: "Apa kesan pembicara terhadap kotanya?",
        audio: "このまちは、おおきなすーぱーがたくさんあって、せいかつしやすいです。",
        options: [
          "Sepi dan sulit mencari bahan makanan.",
          "Banyak supermarket besar sehingga mudah dijalani kehidupannya.",
          "Biaya hidup mahal dan jalannya sempit.",
          "Dekat gunung tetapi udaranya panas."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "おおきな すーぱーが たくさんあって berarti 'ada banyak supermarket besar', dan せいかつしやすいです berarti 'mudah untuk hidup/tinggal'."
      },
      {
        id: "s1-c14-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan tentang kota tempat tinggalmu, lalu pilih balasan bahasa Jepang yang tepat.",
        scenario: "Kenalan barumu mengajak mengobrol soal lingkungan rumahmu.",
        prompt: "Pilih balasan bahasa Jepang yang paling alami.",
        audio: "すんでいるまちは、どうですか。",
        options: [
          "はい、1年[いちねん]ぐらい 住[す]んで います。",
          "あしたは 雨[あめ]が 降[ふ]るでしょう。",
          "レストランで 働[はたら]いて います。",
          "物価[ぶっか]が 安[やす]くて、住[す]みやすいです。"
        ],
        optionRomajis: [
          "Hai, ichinen gurai sunde imasu.",
          "Ashita wa ame ga furu deshou.",
          "Resutoran de hataraite imasu.",
          "Bukka ga yasukute, sumiyasui desu."
        ],
        answer: 3,
        explain: "Pertanyaan どうですか meminta kesan tentang kota. Jawaban yang tepat: 物価[ぶっか]が 安[やす]くて、住[す]みやすいです (harga kebutuhan murah dan nyaman ditinggali)."
      }
    ]
  };

  T["15"] = {
    candoNo: "15",
    lesson: 5,
    items: [
      {
        id: "s1-c15-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan untuk meminta rekomendasi tempat di kota.",
        scenario: "Kamu baru pindah dan ingin bertanya kepada tetangga soal tempat bagus.",
        prompt: "Tanyakan: 'Apakah ada tempat yang direkomendasikan?'",
        accepted: [
          "おすすめのばしょがありますか",
          "おすすめの場所がありますか",
          "お勧めの場所がありますか",
          "おすすめのばしょはありますか",
          "おすすめの場所はありますか"
        ],
        answer: "おすすめの場所[ばしょ]がありますか",
        answerRomaji: "Osusume no basho ga arimasu ka",
        explain: "おすすめ berarti rekomendasi. Gabungkan dengan の場所[ばしょ] untuk menanyakan tempat yang layak dikunjungi."
      },
      {
        id: "s1-c15-b",
        type: "audio-choice",
        instruction: "Dengarkan jawaban rekomendasi tempat berikut.",
        scenario: "Warga lokal menyarankan satu tempat wisata kepadamu.",
        prompt: "Apa kelebihan dan kekurangan tempat rekomendasi itu?",
        audio: "うみのちかくのこうえんがおすすめですよ。ちょっととおいけど、けしきがきれいです。",
        options: [
          "Dekat stasiun, tetapi makanannya mahal.",
          "Agak jauh, tetapi pemandangannya indah.",
          "Sangat ramai, tetapi buka sampai malam.",
          "Transportasinya mudah, tetapi tempatnya kecil."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "ちょっととおいけど berarti 'agak jauh, tetapi...', lalu diikuti kelebihannya yaitu けしきがきれいです (pemandangannya indah)."
      },
      {
        id: "s1-c15-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan untuk meminta rekomendasi tempat makan di kota.",
        scenario: "Kamu baru datang ke kota ini dan ingin bertanya soal tempat makan enak.",
        prompt: "Tanyakan: 'Apakah ada restoran yang enak?'",
        accepted: [
          "おいしいれすとらんがありますか",
          "おいしいレストランがありますか",
          "美味しいレストランがありますか",
          "おいしいレストランはありますか",
          "美味しいレストランはありますか"
        ],
        answer: "おいしいレストランがありますか",
        answerRomaji: "Oishii resutoran ga arimasu ka",
        explain: "Pola kata sifat + nama tempat + がありますか digunakan untuk menanyakan rekomendasi fasilitas atau tempat makan."
      },
      {
        id: "s1-c15-d",
        type: "audio-choice",
        instruction: "Dengarkan rekomendasi toko dari warga lokal berikut.",
        scenario: "Seorang rekan menyarankan toko roti favoritnya di sekitar stasiun.",
        prompt: "Informasi manakah yang sesuai dengan audio?",
        audio: "えきのひがしぐちにあるぱんやがおいしいですよ。いつもならんでいます。",
        options: [
          "Toko roti di pintu timur stasiun enak dan selalu antre.",
          "Restoran di pintu barat stasiun buka 24 jam.",
          "Kafe di dalam stasiun murah tetapi sepi pengunjung.",
          "Supermarket di dekat taman baru saja tutup."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "えきの ひがしぐち = pintu timur stasiun, ぱんや = toko roti, いつも ならんでいます = selalu ramai/mengantre."
      },
      {
        id: "s1-c15-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan rekomendasi kafe berikut, lalu pilih balasan bahasa Jepang yang tepat.",
        scenario: "Teman yang sedang berkunjung menanyakan kafe rekomendasi di dekat rumahmu.",
        prompt: "Pilih jawaban bahasa Jepang yang paling alami.",
        audio: "このあたりに、おすすめのカフェはありますか。",
        options: [
          "いいえ、ここは 郵便局[ゆうびんきょく]です。",
          "はい、毎日[まいにち] 掃除[そうじ]して います。",
          "あそこの 角[かど]に ある カフェが 静[しず]かで いいですよ。",
          "冬[ふゆ]は とても 寒[さむ]く なります。"
        ],
        optionRomajis: [
          "Iie, koko wa yuubinkyoku desu.",
          "Hai, mainichi souji shite imasu.",
          "Asoko no kado ni aru kafe ga shizuka de ii desu yo.",
          "Fuyu wa totemo samuku narimasu."
        ],
        answer: 2,
        explain: "Audio menanyakan rekomendasi kafe di sekitar sini. Jawaban yang sesuai menunjukkan lokasi dan alasannya: あそこの 角[かど]に ある カフェが 静[しず]かで いいですよ。"
      }
    ]
  };

  T["16"] = {
    candoNo: "16",
    lesson: 5,
    items: [
      {
        id: "s1-c16-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang sesuai keterangan peta kota.",
        scenario: "Di peta panduan kota (タウンマップ), ikon supermarket tepat berada di depan stasiun.",
        prompt: "Tulis: 'Di depan stasiun ada supermarket.'",
        accepted: [
          "えきのまえにすーぱーがあります",
          "えきのまえにスーパーがあります",
          "駅の前にスーパーがあります",
          "駅の前にすーぱーがあります"
        ],
        answer: "駅[えき]の前[まえ]にスーパーがあります",
        answerRomaji: "Eki no mae ni suupaa ga arimasu",
        explain: "Gunakan pola lokasi + に + benda/tempat + があります untuk menjelaskan letak fasilitas di peta kota."
      },
      {
        id: "s1-c16-b",
        type: "audio-choice",
        instruction: "Dengarkan informasi letak fasilitas berdasarkan peta kota.",
        scenario: "Petugas informasi membacakan lokasi gedung di peta.",
        prompt: "Di mana letak perpustakaan menurut audio?",
        audio: "としょかんはゆうびんきょくのとなりにあります。",
        options: [
          "Di belakang bank.",
          "Di dalam gedung stasiun.",
          "Di seberang rumah sakit.",
          "Di sebelah kantor pos."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "としょかん = perpustakaan, ゆうびんきょく = kantor pos, となり = di sebelah."
      },
      {
        id: "s1-c16-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang sesuai keterangan peta kota.",
        scenario: "Di peta kota, ikon taman berada tepat di belakang gedung bank.",
        prompt: "Tulis: 'Di belakang bank ada taman.'",
        accepted: [
          "ぎんこうのうしろにこうえんがあります",
          "銀行のうしろにこうえんがあります",
          "銀行の後ろに公園があります",
          "ぎんこうの後ろに公園があります",
          "銀行のうしろに公園があります"
        ],
        answer: "銀行[ぎんこう]の後[うし]ろに公園[こうえん]があります",
        answerRomaji: "Ginkou no ushiro ni kouen ga arimasu",
        explain: "後[うし]ろ berarti di belakang. Gunakan pola Aの後[うし]ろにBがあります untuk menjelaskan posisi dua tempat di peta."
      },
      {
        id: "s1-c16-d",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan posisi gedung pada peta kota berikut.",
        scenario: "Petugas informasi membacakan letak rumah sakit dari peta kota.",
        prompt: "Di mana letak rumah sakit menurut audio?",
        audio: "びょういんは、こうえんとがっこうのあいだにあります。",
        options: [
          "Di samping kantor pos.",
          "Di depan stasiun kereta.",
          "Di antara taman dan sekolah.",
          "Di dalam gedung balai kota."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "こうえんと がっこうの あいだ berarti 'di antara taman dan sekolah'."
      },
      {
        id: "s1-c16-e",
        type: "audio-choice",
        instruction: "Dengarkan informasi jam buka toko pada peta panduan wisata berikut.",
        scenario: "Kamu menyimak keterangan operasional sebuah toko di buku panduan kota.",
        prompt: "Kapan toko tersebut buka dan kapan tutup libur?",
        audio: "このおみせは、ごぜんじゅうじからごごはちじまであいています。げつようびはやすみです。",
        options: [
          "Buka pukul 08.00–22.00; libur hari Minggu.",
          "Buka pukul 10.00–20.00; libur hari Senin.",
          "Buka pukul 09.00–17.00; libur hari Selasa.",
          "Buka 24 jam setiap hari tanpa hari libur."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "ごぜんじゅうじ = 10.00 pagi, ごごはちじ = 20.00 malam, げつようびは やすみです = libur setiap hari Senin."
      }
    ]
  };

  /* =========================================================================
   * BAB 6 (Can-do 17–19): 郵便局[ゆうびんきょく]は どう 行[い]ったら いいですか
   * ========================================================================= */
  T["17"] = {
    candoNo: "17",
    lesson: 6,
    items: [
      {
        id: "s1-c17-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan arah jalan kepada pejalan kaki.",
        scenario: "Kamu sedang mencari halte bus di dekat persimpangan.",
        prompt: "Tanyakan: 'Permisi, halte bus ada di mana?'",
        accepted: [
          "すみません、ばすていはどこですか",
          "すみません、バスていはどこですか",
          "すみません、バス停はどこですか",
          "すみませんばすていはどこですか",
          "すみませんバス停はどこですか",
          "バス停はどこですか",
          "ばすていはどこですか"
        ],
        answer: "すみません、バス停[てい]はどこですか",
        answerRomaji: "Sumimasen, basutei wa doko desu ka",
        explain: "Awali dengan すみません untuk menyapa orang yang lewat dengan sopan, lalu sebutkan tujuan (バス停[てい]) + はどこですか。"
      },
      {
        id: "s1-c17-b",
        type: "audio-choice",
        instruction: "Dengarkan petunjuk arah jalan berikut, lalu pilih arti yang tepat.",
        scenario: "Seorang warga lokal menunjukkan jalan menuju minimarket.",
        prompt: "Petunjuk rute manakah yang benar?",
        audio: "このみちをまっすぐいって、ひとつめのかどをみぎにまがってください。",
        options: [
          "Belok kiri di lampu merah kedua.",
          "Jalan lurus, lalu belok kanan di tikungan pertama.",
          "Putar balik lalu naik tangga ke lantai dua.",
          "Seberangi jembatan di sebelah kanan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "まっすぐいって = jalan lurus, ひとつめのかど = tikungan pertama, みぎにまがる = belok kanan."
      },
      {
        id: "s1-c17-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan arah jalan kepada pejalan kaki.",
        scenario: "Kamu tersesat dan ingin bertanya letak stasiun kepada orang yang lewat.",
        prompt: "Tanyakan: 'Permisi, stasiun ada di mana?'",
        accepted: [
          "すみません、えきはどこですか",
          "すみません、駅はどこですか",
          "すみませんえきはどこですか",
          "すみません駅はどこですか",
          "駅はどこですか",
          "えきはどこですか"
        ],
        answer: "すみません、駅[えき]はどこですか",
        answerRomaji: "Sumimasen, eki wa doko desu ka",
        explain: "Pola すみません + tempat + はどこですか adalah cara paling sederhana dan sopan untuk menanyakan arah."
      },
      {
        id: "s1-c17-d",
        type: "audio-choice",
        instruction: "Dengarkan petunjuk arah jalan berikut, lalu pilih arti yang tepat.",
        scenario: "Warga sekitar menjelaskan rute menuju bank.",
        prompt: "Di mana letak bank menurut petunjuk audio?",
        audio: "しんごうをひだりにまがると、みぎがわにぎんこうがあります。",
        options: [
          "Lurus terus sampai ujung jalan di depan sekolah.",
          "Belok kanan di tikungan kedua lalu masuk gang.",
          "Seberangi rel kereta lalu lihat di sebelah kiri.",
          "Belok kiri di lampu lalu lintas, bank ada di sisi kanan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "しんごうを ひだりに まがると = jika belok kiri di lampu lalu lintas, みぎがわに = di sisi kanan."
      },
      {
        id: "s1-c17-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan arah dari orang yang lewat, lalu pilih balasan bahasa Jepang yang tepat.",
        scenario: "Seseorang menghampirimu untuk menanyakan letak minimarket terdekat.",
        prompt: "Pilih petunjuk arah bahasa Jepang yang paling sesuai.",
        audio: "すみません、ちかくにこんびにはありますか。",
        options: [
          "はい、あの 橋[はし]を 渡[わた]って すぐ 右[みぎ]に あります。",
          "いいえ、お 久[ひさ]しぶりです。",
          "趣味[しゅみ]は 料理[りょうり]を することです。",
          "昨日[きのう]は すごい 雨[あめ]でしたね。"
        ],
        optionRomajis: [
          "Hai, ano hashi o watatte sugu migi ni arimasu.",
          "Iie, o-hisashiburi desu.",
          "Shumi wa ryouri o suru koto desu.",
          "Kinou wa sugoi ame deshita ne."
        ],
        answer: 0,
        explain: "Audio menanyakan apakah ada minimarket di dekat sini. Balasan yang tepat memberi arah: はい、あの 橋[はし]を 渡[わた]って すぐ 右[みぎ]に あります。"
      }
    ]
  };

  T["18"] = {
    candoNo: "18",
    lesson: 6,
    items: [
      {
        id: "s1-c18-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan rute saat bertanya lewat telepon.",
        scenario: "Kamu menelepon untuk menanyakan cara menuju kantor pos.",
        prompt: "Tanyakan: 'Bagaimana cara saya pergi ke kantor pos?'",
        accepted: [
          "ゆうびんきょくはどういったらいいですか",
          "郵便局はどう行ったらいいですか",
          "郵便局はどういったらいいですか",
          "ゆうびんきょくはどう行ったらいいですか"
        ],
        answer: "郵便局[ゆうびんきょく]はどう行[い]ったらいいですか",
        answerRomaji: "Yuubinkyoku wa dou ittara ii desu ka",
        explain: "Pola tujuan + はどう行[い]ったらいいですか sangat umum dipakai saat meminta arahan jalan baik langsung maupun lewat telepon."
      },
      {
        id: "s1-c18-b",
        type: "audio-choice",
        instruction: "Dengarkan arahan arah jalan melalui telepon berikut.",
        scenario: "Staf toko memandu kamu lewat telepon dari pintu keluar stasiun.",
        prompt: "Apa yang harus kamu lakukan setelah keluar dari stasiun?",
        audio: "えきをでて、ひだりにいくとしんごうがあります。そこをわたってください。",
        options: [
          "Belok kiri sampai ada lampu lalu lintas, lalu menyeberang.",
          "Jalan ke kanan dan tunggu di halte bus.",
          "Tetap di dalam stasiun dan turun ke lantai bawah.",
          "Masuk ke gedung pertama di depan stasiun."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "えきをでて = keluar stasiun, ひだりにいくと = jika ke kiri, しんごう = lampu lalu lintas, わたってください = silakan menyeberang."
      },
      {
        id: "s1-c18-c",
        type: "type-answer",
        instruction: "Tulis kalimat pembuka saat menelepon untuk menanyakan arah jalan.",
        scenario: "Kamu sudah menelepon resepsionis kantor tujuanmu dan ingin meminta panduan rute.",
        prompt: "Katakan: 'Saya ingin pergi ke sana (tempat Anda), tetapi...'",
        accepted: [
          "そちらにいきたいんですが",
          "そちらに行きたいんですが",
          "そちらにいきたいのですが",
          "そちらに行きたいのですが"
        ],
        answer: "そちらに行[い]きたいんですが",
        answerRomaji: "Sochira ni ikitai n desu ga",
        explain: "そちら merujuk pada tempat lawan bicara di telepon. Akhiran ～んですが dipakai untuk membuka permintaan arahan dengan sopan."
      },
      {
        id: "s1-c18-d",
        type: "audio-choice",
        instruction: "Dengarkan panduan arah dari staf lewat telepon berikut.",
        scenario: "Staf klinik memandumu dari stasiun menuju lokasi klinik.",
        prompt: "Pintu keluar mana dan berapa lama jalan kaki?",
        audio: "えきのきたぐちをでて、あるいてごふんぐらいです。",
        options: [
          "Keluar pintu utara stasiun, jalan kaki sekitar 5 menit.",
          "Keluar pintu selatan stasiun, naik bus sekitar 15 menit.",
          "Keluar pintu timur stasiun, jalan kaki sekitar 10 menit.",
          "Keluar pintu barat stasiun, naik taksi sekitar 3 menit."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "きたぐち (北口[きたぐち]) = pintu utara, あるいて ごふんぐらい = sekitar 5 menit dengan berjalan kaki."
      },
      {
        id: "s1-c18-e",
        type: "audio-choice",
        instruction: "Dengarkan ucapan penelepon yang tersesat di depan stasiun, lalu pilih respons pemandu yang tepat.",
        scenario: "Temanmu menelepon karena bingung arah saat tiba di depan stasiun.",
        prompt: "Pilih kalimat bahasa Jepang paling sesuai untuk membantu lewat telepon.",
        audio: "もしもし、いまえきのまえにいますが、みちがわかりません。",
        options: [
          "あしたは 晴[は]れるでしょう。",
          "お 休[やす]みの 日[ひ]は 何[なに]を しますか。",
          "もう 帰[かえ]って 寝[ね]ました。",
          "駅[えき]の 西口[にしぐち]から 見[み]て、右[みぎ]に 赤[あか]い ビルが ありますか。"
        ],
        optionRomajis: [
          "Ashita wa hareru deshou.",
          "O-yasumi no hi wa nani o shimasu ka.",
          "Mou kaette nemashita.",
          "Eki no nishiguchi kara mite, migi ni akai biru ga arimasu ka."
        ],
        answer: 3,
        explain: "Saat memandu lewat telepon, langkah pertama yang efektif adalah memastikan patokan visual lawan bicara, misalnya 駅[えき]の 西口[にしぐち]から 見[み]て、右[みぎ]に 赤[あか]い ビルが ありますか。"
      }
    ]
  };

  T["19"] = {
    candoNo: "19",
    lesson: 6,
    items: [
      {
        id: "s1-c19-a",
        type: "type-answer",
        instruction: "Tulis kalimat petunjuk untuk pengemudi saat menumpang mobil.",
        scenario: "Kamu sudah hampir sampai di tujuan dan ingin meminta sopir berhenti.",
        prompt: "Katakan: 'Tolong berhenti di depan rumah besar itu.'",
        accepted: [
          "あのおおきないえのまえでとめてください",
          "あの大きな家の前で止めてください",
          "あの大きい家の前で止めてください",
          "あのおおきいいえのまえでとめてください",
          "あの大きな家のまえでとめてください"
        ],
        answer: "あの大[おお]きな家[いえ]の前[まえ]で止[と]めてください",
        answerRomaji: "Ano ookina ie no mae de tomete kudasai",
        explain: "Untuk meminta pengemudi menghentikan mobil, gunakan patokan lokasi + で止[と]めてください (tolong berhenti di...)."
      },
      {
        id: "s1-c19-b",
        type: "audio-choice",
        instruction: "Dengarkan petunjuk penumpang di dalam mobil berikut.",
        scenario: "Seorang teman sedang memandu arah menuju rumahnya.",
        prompt: "Di mana sopir harus berbelok kiri?",
        audio: "このさきにしろくておおきないえがあります。そのかどをひだりにまがってください。",
        options: [
          "Di depan stasiun kecil berwarna biru.",
          "Setelah melewati terowongan panjang.",
          "Di tikungan tempat adanya rumah putih yang besar.",
          "Di persimpangan lampu merah dekat sekolah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "しろくておおきないえ = rumah yang putih dan besar. そのかどをひだりにまがってください artinya silakan belok kiri di tikungan itu."
      },
      {
        id: "s1-c19-c",
        type: "type-answer",
        instruction: "Tulis kalimat arahan untuk pengemudi saat menumpang mobil.",
        scenario: "Kamu memandu teman yang menyetir mendekati lampu lalu lintas.",
        prompt: "Katakan: 'Tolong belok kanan di lampu lalu lintas berikutnya.'",
        accepted: [
          "つぎのしんごうをみぎにまがってください",
          "次の信号を右に曲がってください",
          "次のしんごうを右に曲がってください",
          "つぎの信号をみぎにまがってください"
        ],
        answer: "次[つぎ]の信号[しんごう]を右[みぎ]に曲[ま]がってください",
        answerRomaji: "Tsugi no shingou o migi ni magatte kudasai",
        explain: "Pola patokan + を右[みぎ]に曲[ま]がってください dipakai untuk meminta sopir berbelok kanan di titik tertentu."
      },
      {
        id: "s1-c19-d",
        type: "audio-choice",
        instruction: "Dengarkan arahan penumpang kepada pengemudi berikut.",
        scenario: "Rekanmu memberi tahu bahwa tujuan masih agak di depan.",
        prompt: "Apa yang diminta penumpang kepada pengemudi?",
        audio: "このみちをもうすこしまっすぐいってください。",
        options: [
          "Segera berhenti di pinggir jalan sebelah kiri.",
          "Tetap jalan lurus di jalan ini sedikit lagi.",
          "Putar balik di persimpangan berikutnya.",
          "Belok kanan melewati jembatan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "もうすこし = sedikit lagi, まっすぐ いってください = silakan jalan lurus."
      },
      {
        id: "s1-c19-e",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan pengemudi berikut, lalu pilih jawaban penumpang yang paling alami.",
        scenario: "Pengemudi memastikan apakah harus berbelok di tikungan depan.",
        prompt: "Pilih balasan bahasa Jepang yang sesuai untuk mengarahkan sopir.",
        audio: "すみません、つぎのかどをまがりますか。",
        options: [
          "はい、ありがとう ございます。",
          "私[わたし]の 国[くに]は 1年[いちねん]中[じゅう] 暑[あつ]いです。",
          "いいえ、ここは 銀行[ぎんこう]では ありません。",
          "いいえ、まっすぐ 行[い]って ください。"
        ],
        optionRomajis: [
          "Hai, arigatou gozaimasu.",
          "Watashi no kuni wa ichinenjuu atsui desu.",
          "Iie, koko wa ginkou de wa arimasen.",
          "Iie, massugu itte kudasai."
        ],
        answer: 3,
        explain: "Sopir bertanya apakah harus belok di tikungan berikutnya. Arahan yang jelas adalah いいえ、まっすぐ 行[い]って ください (Tidak, silakan jalan lurus)."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
