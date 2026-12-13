/* Latihan Menyimak (聴解) N4 — Minna no Nihongo II Edisi 2 Bab 31–35 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["31"] = {
    bab: 31,
    title: "聴解 Bab 31 — Niat (意向形・つもり), Jadwal (予定), & Belum (まだ～ていません)",
    grammarFocus: "意向形 (～よう) / ～ようと思っています / ～つもりです / ～予定です / まだ～ていません",
    questions: [
      {
        id: "ch31_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
        situation: "Seorang teman akrab mengajak makan ramen bersama setelah kelas selesai.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "授業[じゅぎょう]が 終[お]わったら、駅前[えきまえ]の ラーメン屋[や]へ 行[い]こうよ。",
            id: "Kalau kelas sudah selesai, ayo pergi ke kedai ramen depan stasiun yuk."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang sebaiknya dikatakan oleh perempuan itu?",
        options: [
          "ええ、もう 食[た]べましたよ。",
          "いいえ、行[い]った ことが あります。",
          "うん、いいね！ ぜひ 行[い]こう。",
          "すみません、まだ 始[はじ]まって いません。"
        ],
        optionsRomaji: [
          "Ee, mou tabemashitayo.",
          "Iie, itta kotoga arimasu.",
          "Un, iine! zehi ikou.",
          "Sumimasen, mada hajimatte imasen."
        ],
        optionsId: [
          "Ya, saya sudah makan kok.",
          "Tidak, saya pernah pergi ke sana.",
          "Iya, ide bagus! Ayo banget kita pergi.",
          "Maaf, belum dimulai."
        ],
        answer: 2,
        quickAnswer: "Jawaban C: Ajakan kasual bentuk volisional 「行こうよ」 ditanggapi alami dengan persetujuan 「うん、いいね！ ぜひ行こう。」",
        explain: "Pola Bentuk Volisional (意向形) 「行こうよ」 dipakai untuk mengajak teman akrab secara santai. Respons yang tepat untuk menerima ajakan adalah 「うん、いいね！ ぜひ行こう。」",
        optionExplains: [
          "A salah: Menyatakan sudah makan tidak cocok untuk ajakan yang direncanakan setelah kelas selesai nanti.",
          "B salah: 「行ったことがあります」 (pernah pergi) tidak menjawab ajakan makan bersama.",
          "C benar: Menyetujui ajakan bentuk volisional secara natural dengan gaya santai yang setara.",
          "D salah: 「まだ始まっていません」 (belum dimulai) tidak nyambung dengan ajakan pergi makan."
        ]
      },
      {
        id: "ch31_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Dua rekan kantor membicarakan persiapan perjalanan dinas untuk minggu depan.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "来週[らいしゅう]の 出張[しゅっちょう]の 準備[じゅんび]、もう 終[お]わりましたか。",
            id: "Persiapan perjalanan dinas minggu depan, apakah sudah selesai?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ホテルは 予約[よやく]しましたが、新幹線[しんかんせん]の 切符[きっぷ]は まだ 買[か]って いません。",
            id: "Hotelnya sudah saya pesan, tetapi tiket shinkansen belum saya beli."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。いつ 買[か]う 予定[よてい]ですか。",
            id: "Begitu ya. Dijadwalkan beli kapan?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "今日[きょう]の 午後[ごご]、駅[えき]へ 行[い]って 買[か]おうと 思[おも]っています。資料[しりょう]は 明日[あした] 印刷[いんさつ]する 予定[よてい]です。",
            id: "Siang ini saya berencana pergi ke stasiun untuk membelinya. Dokumennya dijadwalkan dicetak besok."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 今日[きょう]の 午後[ごご]、何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan laki-laki itu siang ini?",
        options: [
          "新幹線[しんかんせん]の 切符[きっぷ]を 買[か]います。",
          "ホテルを 予約[よやく]します。",
          "出張[しゅっちょう]の 資料[しりょう]を 印刷[いんさつ]します。",
          "来週[らいしゅう]の 予定[よてい]を 決[き]めます。"
        ],
        optionsRomaji: [
          "Shinkansen no kippu o kaimasu.",
          "Hoteru o yoyakushimasu.",
          "Shutchou no shiryou o insatsushimasu.",
          "Raishuu no yotei o kimemasu."
        ],
        optionsId: [
          "Membeli tiket shinkansen.",
          "Memesan hotel.",
          "Mencetak dokumen perjalanan dinas.",
          "Menentukan jadwal minggu depan."
        ],
        answer: 0,
        quickAnswer: "Jawaban A: Siang ini ia berencana ke stasiun membeli tiket shinkansen yang belum dibeli (まだ買っていません → 今日の午後…買おうと思っています).",
        explain: "Perhatikan urutan waktu dan tata bahasa Bab 31: hotel sudah dipesan, tiket belum dibeli (まだ買っていません) dan direncanakan dibeli siang ini (買おうと思っています), sedangkan mencetak dokumen dijadwalkan besok (明日印刷する予定です).",
        optionExplains: [
          "A benar: Di kalimat terakhir ia jelas mengatakan akan pergi ke stasiun siang ini untuk membeli tiket shinkansen.",
          "B salah: Hotel sudah dipesan sebelumnya (ホテルは予約しました).",
          "C salah: Mencetak dokumen dijadwalkan besok (明日印刷する予定です), bukan siang ini.",
          "D salah: Menentukan jadwal minggu depan tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch31_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解)",
        situation: "Dua mahasiswa bercakap-cakap tentang rencana saat liburan musim panas.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "夏休[なつやす]みに 国[くに]へ 帰[かえ]るんですか。",
            id: "Saat liburan musim panas nanti apakah kamu akan pulang ke negara asal?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "いいえ、今年[ことし]は 国[くに]へ 帰[かえ]らない つもりです。",
            id: "Tidak, tahun ini saya berniat tidak pulang ke negara asal."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "えっ、どうしてですか。アルバイトを するんですか。",
            id: "Eh, kenapa? Apakah mau kerja paruh waktu?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "いいえ、8月[はちがつ]に 友達[ともだち]と 北海道[ほっかいどう]へ 旅行[りょこう]に 行[い]く 予定[よてい]なんです。その あとは 試験[しけん]の 勉強[べんきょう]を する つもりです。",
            id: "Bukan, bulan Agustus saya dijadwalkan pergi berwisata ke Hokkaido bersama teman. Setelah itu saya berniat belajar untuk ujian."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 8月[はちがつ]に 何[なに]を する 予定[よてい]ですか。",
        promptId: "Apa yang dijadwalkan akan dilakukan perempuan itu pada bulan Agustus?",
        options: [
          "国[くに]へ 帰[かえ]ります。",
          "アルバイトを します。",
          "日本語[にほんご]の 試験[しけん]を 受[う]けます。",
          "友達[ともだち]と 北海道[ほっかいどう]へ 旅行[りょこう]に 行[い]きます。"
        ],
        optionsRomaji: [
          "Kuni e kaerimasu.",
          "Arubaito o shimasu.",
          "Nihongo no shiken o ukemasu.",
          "Tomodachi to hokkaidou e ryokou ni ikimasu."
        ],
        optionsId: [
          "Pulang ke negara asal.",
          "Kerja paruh waktu.",
          "Mengikuti ujian bahasa Jepang.",
          "Pergi berwisata ke Hokkaido bersama teman."
        ],
        answer: 3,
        quickAnswer: "Jawaban D: Pada bulan Agustus ia dijadwalkan pergi berwisata ke Hokkaido bersama teman (8月に友達と北海道へ旅行に行く予定です).",
        explain: "Pola 「V-ない + つもりです」 (帰らないつもりです) menyatakan tekad tidak pulang, lalu 「V-辞書形 + 予定です」 (行く予定です) menyebutkan jadwal resmi bulan Agustus yaitu wisata ke Hokkaido.",
        optionExplains: [
          "A salah: Ia menegaskan tidak berniat pulang ke negara asal tahun ini (帰らないつもりです).",
          "B salah: Ia menyangkal dugaan kerja paruh waktu dengan menjawab 「いいえ」.",
          "C salah: Ia berniat belajar untuk ujian setelah wisata, bukan mengikuti ujian di bulan Agustus.",
          "D benar: Disebutkan eksplisit pada 「8月に友達と北海道へ旅行に行く予定なんです」."
        ]
      },
      {
        id: "ch31_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
        situation: "Seorang rekan kerja menanyakan perkembangan rencana pindah apartemen kepada Tanaka.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "田中[たなか]さん、新[あたら]しい アパートは もう 決[き]まりましたか。",
            id: "Tanaka-san, apakah apartemen barunya sudah diputuskan?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "うーん、まだ 決[き]まって いません。駅[えき]の 近[ちか]くに 引[ひ]っ越[こ]そうと 思[おも]っていますが、家賃[やちん]が 高[たか]くて……。",
            id: "Hmm, belum diputuskan. Saya berencana pindah ke dekat stasiun sih, tapi sewanya mahal..."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。いい 部屋[へや]が 見[み]つかると いいですね。",
            id: "Begitu ya. Semoga segera menemukan kamar yang bagus ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 状況[じょうきょう]と して 正[ただ]しい ものは どれですか。",
        promptId: "Manakah pernyataan yang tepat mengenai situasi laki-laki tersebut?",
        options: [
          "もう 駅[えき]の 近[ちか]くへ 引[ひ]っ越[こ]しました。",
          "引[ひ]っ越[こ]そうと 思[おも]っていますが、部屋[へや]は まだ 決[き]まって いません。",
          "家賃[やちん]が 高[たか]いので、引[ひ]っ越[こ]さない つもりです。",
          "来週[らいしゅう]、新[あたら]しい アパートへ 引[ひ]っ越[こ]す 予定[よてい]です。"
        ],
        optionsRomaji: [
          "Mou eki no chikaku e hikkoshimashita.",
          "Hikkosouto omotteimasuga, heya wa mada kimatte imasen.",
          "Yachin ga takainode, hikkosanai tsumori desu.",
          "Raishuu, atarashii apaato e hikkosu yotei desu."
        ],
        optionsId: [
          "Sudah pindah ke dekat stasiun.",
          "Berencana pindah, tetapi kamarnya belum ditentukan.",
          "Karena sewa mahal, ia berniat tidak pindah.",
          "Minggu depan dijadwalkan pindah ke apartemen baru."
        ],
        answer: 1,
        quickAnswer: "Jawaban B: Tanaka masih punya niat pindah (引っ越そうと思っています), tetapi kamarnya belum ditentukan (まだ決まっていません).",
        explain: "Kombinasi 「まだ～ていません」 (belum terwujud sampai sekarang) dan 「V-意向形 + と思っています」 (masih mempertimbangkan/berencana) menunjukkan bahwa niat pindah tetap ada meski terkendala harga sewa.",
        optionExplains: [
          "A salah: Ia belum pindah karena apartemen barunya saja belum ditentukan.",
          "B benar: Merangkum tepat dua informasi inti: 「まだ決まっていません」 dan 「引っ越そうと思っています」.",
          "C salah: Ia tidak membatalkan rencana pindah; ia hanya mengeluhkan sewa di dekat stasiun yang mahal.",
          "D salah: Tidak ada jadwal pindah minggu depan karena kamarnya belum ditemukan."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["32"] = {
    bab: 32,
    title: "聴解 Bab 32 — Saran (～ほうがいいです) & Dugaan (～でしょう・～かもしれません)",
    grammarFocus: "V-た / V-ない + ほうがいいです / ～でしょう / ～かもしれません",
    questions: [
      {
        id: "ch32_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
        situation: "Seorang rekan kerja terlihat pucat dan mengeluh sakit kepala serta mungkin demam.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、ちょっと 頭[あたま]が 痛[いた]くて、熱[ねつ]も あるかもしれません。",
            id: "Maaf, kepala saya agak sakit dan mungkin juga ada demam."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang sebaiknya dikatakan perempuan itu?",
        options: [
          "それは よかったです。もっと 働[はたら]きましょう。",
          "大丈夫[だいじょうぶ]ですか。早[はや]く 帰[かえ]って 休[やす]んだ ほうが いいですよ。",
          "いいえ、熱[ねつ]は ありませんでしょう。",
          "薬[くすり]を 飲[の]まない ほうが いいと 思[おも]いますよ。"
        ],
        optionsRomaji: [
          "Sore wa yokatta desu. motto hatarakimashou.",
          "Daijoubu desu ka. hayaku kaette yasunda houga iidesuyo.",
          "Iie, netsu wa arimasendeshou.",
          "Kusuri o nomanai houga iito omoimasuyo."
        ],
        optionsId: [
          "Syukurlah. Mari bekerja lebih banyak lagi.",
          "Apakah kamu baik-baik saja? Sebaiknya cepat pulang dan beristirahat lho.",
          "Tidak, sepertinya tidak demam.",
          "Menurut saya sebaiknya jangan minum obat lho."
        ],
        answer: 1,
        quickAnswer: "Jawaban B: Saat rekan mengeluh mungkin demam (あるかもしれません), saran yang tepat dan alami adalah 「早く帰って休んだほうがいいですよ」.",
        explain: "Pola saran positif Bab 32 menggunakan 「V-た形 + ほうがいいです」 (休んだほうがいいですよ) untuk memberi anjuran terbaik bagi lawan bicara yang sedang kurang sehat.",
        optionExplains: [
          "A salah: Mengucapkan syukur dan mengajak bekerja lebih banyak sama sekali tidak pantas saat rekan sedang sakit.",
          "B benar: Menunjukkan kepedulian lalu memberi saran yang tepat memakai 「休んだほうがいいですよ」.",
          "C salah: Bentuk 「ありませんでしょう」 tidak alami/salah sambung, dan menyangkal keluhan orang lain tanpa alasan.",
          "D salah: Melarang minum obat tanpa dasar medis bukan saran yang wajar pada situasi ini."
        ]
      },
      {
        id: "ch32_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Seorang dokter memberi nasihat kepada pasien perempuan yang sedang flu berat.",
        audioLines: [
          {
            speaker: "医者[いしゃ]",
            gender: "male",
            slot: 0,
            jp: "ひどい 風邪[かぜ]ですね。今日[きょう]は お風呂[ふろ]に 入[はい]らない ほうが いいですよ。",
            id: "Flunya cukup parah ya. Hari ini sebaiknya jangan mandi berendam dulu ya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "わかりました。あのう、明日[あした] 会社[かいしゃ]へ 行[い]っても いいですか。",
            id: "Baik, mengerti. Anu, besok apakah boleh pergi ke kantor?"
          },
          {
            speaker: "医者[いしゃ]",
            gender: "male",
            slot: 0,
            jp: "まだ 熱[ねつ]が 下[さ]がらないかもしれませんから、明日[あした]は 会社[かいしゃ]を 休[やす]んだ ほうが いいです。それから、水[みず]を たくさん 飲[の]んで ください。",
            id: "Karena mungkin demamnya belum turun, besok sebaiknya libur tidak masuk kantor. Selain itu, minumlah air yang banyak."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "はい、わかりました。ありがとうございます。",
            id: "Baik, saya mengerti. Terima kasih banyak."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 今日[きょう]と 明日[あした]、どう しなければ なりませんか。",
        promptId: "Apa yang harus dilakukan perempuan itu hari ini dan besok?",
        options: [
          "今日[きょう] お風呂[ふろ]に 入[はい]って、明日[あした] 会社[かいしゃ]へ 行[い]きます。",
          "今日[きょう] 水[みず]を 飲[の]まないで、明日[あした] 病院[びょういん]へ 来[き]ます。",
          "今日[きょう] お風呂[ふろ]に 入[はい]らないで、明日[あした] 会社[かいしゃ]へ 行[い]きます。",
          "今日[きょう] お風呂[ふろ]に 入[はい]らないで、明日[あした] 会社[かいしゃ]を 休[やす]みます。"
        ],
        optionsRomaji: [
          "Kyou ofuro ni haitte, ashita kaisha e ikimasu.",
          "Kyou mizu o nomanaide, ashita byouin e kimasu.",
          "Kyou ofuro ni hairanaide, ashita kaisha e ikimasu.",
          "Kyou ofuro ni hairanaide, ashita kaisha o yasumimasu."
        ],
        optionsId: [
          "Hari ini mandi berendam, besok pergi ke kantor.",
          "Hari ini tidak minum air, besok datang ke rumah sakit.",
          "Hari ini tidak mandi berendam, besok pergi ke kantor.",
          "Hari ini tidak mandi berendam, besok libur dari kantor."
        ],
        answer: 3,
        quickAnswer: "Jawaban D: Dokter menyarankan hari ini jangan berendam (入らないほうがいい) dan besok libur kantor (会社を休んだほうがいい).",
        explain: "Tangkap dua jenis saran Bab 32 sekaligus: saran negatif 「V-ない + ほうがいい」 (お風呂に入らないほうがいい) untuk hari ini, dan saran positif 「V-た + ほうがいい」 (会社を休んだほうがいい) untuk besok dengan alasan 「熱が下がらないかもしれません」.",
        optionExplains: [
          "A salah: Keduanya berkebalikan dengan anjuran dokter.",
          "B salah: Dokter justru meminta minum air yang banyak, bukan tidak minum air.",
          "C salah: Bagian hari ini benar, tetapi besok dokter menyarankan libur kantor, bukan masuk kantor.",
          "D benar: Sesuai dengan kedua nasihat dokter untuk hari ini dan besok."
        ]
      },
      {
        id: "ch32_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解)",
        situation: "Sepasang suami istri membahas prakiraan cuaca sebelum pergi bertamasya besok.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ねえ、明日[あした]の 天気[てんき]は どう でしょう。",
            id: "Sayang, kira-kira cuaca besok bagaimana ya?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "さっきの ニュースでは、午前中[ごぜんちゅう]は 晴[は]れでしょうと 言[い]って いました。でも、夕方[ゆうがた]から 雨[あめ]が 降[ふ]るかもしれませんよ。",
            id: "Di berita barusan dikatakan pagi hari sepertinya cerah. Tapi, mulai sore mungkin saja turun hujan lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうなんですね。じゃあ、折[お]りたたみ傘[がさ]を 持[も]って 行[い]った ほうが いいですね。",
            id: "Begitu ya. Kalau begitu sebaiknya membawa payung lipat ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、そう しましょう。風[かぜ]も 冷[つめ]たいでしょうから、上着[うわぎ]も 持[も]って 行[い]きましょう。",
            id: "Ya, mari kita lakukan. Karena anginnya juga sepertinya dingin, mari bawa jaket juga."
          }
        ],
        prompt: "明日[あした]の 天気[てんき]に ついて 正[ただ]しい のは どれですか。",
        promptId: "Manakah pernyataan yang benar mengenai cuaca besok?",
        options: [
          "午前中[ごぜんちゅう]は 晴[は]れますが、夕方[ゆうがた]から 雨[あめ]に なるかもしれません。",
          "一日中[いちにちじゅう]、強[つよ]い 雨[あめ]が 降[ふ]るでしょう。",
          "朝[あさ]は 雨[あめ]ですが、夕方[ゆうがた]には 晴[は]れるでしょう。",
          "夕方[ゆうがた]まで とても 暖[あたた]かいでしょう。"
        ],
        optionsRomaji: [
          "Gozenchuu wa haremasuga, yuugata kara ame ni narukamoshiremasen.",
          "Ichinichijuu, tsuyoi ame ga furudeshou.",
          "Asa wa amedesuga, yuugata ni wa harerudeshou.",
          "Yuugata made totemo atatakaideshou."
        ],
        optionsId: [
          "Pagi hari cerah, tetapi mulai sore mungkin akan hujan.",
          "Sepanjang hari sepertinya akan turun hujan deras.",
          "Pagi hari hujan, tetapi sore hari sepertinya akan cerah.",
          "Sampai sore sepertinya sangat hangat."
        ],
        answer: 0,
        quickAnswer: "Jawaban A: Berita memperkirakan pagi cerah (午前中は晴れでしょう), tetapi sore mungkin hujan (夕方から雨が降るかもしれません).",
        explain: "Perhatikan perbedaan derajat keyakinan Bab 32: 「晴れでしょう」 (dugaan kuat berdasarkan berita prakiraan cuaca) untuk pagi, dan 「雨が降るかもしれません」 (kemungkinan) mulai sore.",
        optionExplains: [
          "A benar: Tepat sesuai ringkasan berita cuaca yang disampaikan suami.",
          "B salah: Bukan hujan deras sepanjang hari, karena pagi diperkirakan cerah.",
          "C salah: Urutan cuacanya terbalik (seharusnya pagi cerah, sore mungkin hujan).",
          "D salah: Justru disebutkan anginnya sepertinya dingin (風も冷たいでしょう) sehingga perlu membawa jaket."
        ]
      },
      {
        id: "ch32_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
        situation: "Dua teman sedang menunggu Sato di depan stasiun sebelum menonton film bersama.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "佐藤[さとう]さん、遅[おそ]いですね。もう 15分[じゅうごふん]も 過[す]ぎましたよ。",
            id: "Sato-san lama ya. Sudah lewat 15 menit lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "さっき 駅[えき]で 事故[じこ]が ありましたよ。電車[でんしゃ]が 遅[おく]れて いるかもしれませんね。",
            id: "Tadi ada kecelakaan di stasiun lho. Mungkin keretanya sedang terlambat ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。じゃあ、もう 少[すこ]し 待[ま]った ほうが いいですね。映画[えいが]の 時間[じかん]には まだ 間[ま]に 合[あ]うでしょう。",
            id: "Begitu ya. Kalau begitu sebaiknya tunggu sedikit lagi ya. Untuk jam filmnya sepertinya masih sempat."
          }
        ],
        prompt: "二人[ふたり]は これから どう しますか。",
        promptId: "Apa yang akan mereka berdua lakukan setelah ini?",
        options: [
          "映画[えいが]に 間[ま]に 合[あ]わないので、先[さき]に 行[い]きます。",
          "佐藤[さとう]さんに 電話[でんわ]して、今日[きょう]は やめます。",
          "駅[えき]の 前[まえ]で もう 少[すこ]し 佐藤[さとう]さんを 待[ま]ちます。",
          "電車[でんしゃ]が 止[と]まったので、タクシーで 帰[かえ]ります。"
        ],
        optionsRomaji: [
          "Eiga ni ma ni awanainode, saki ni ikimasu.",
          "Satou-sanni denwashite, kyou wa yamemasu.",
          "Eki no mae de mou sukoshi satou-san o machimasu.",
          "Densha ga tomattanode, takushii de kaerimasu."
        ],
        optionsId: [
          "Karena tidak sempat menonton film, mereka pergi duluan.",
          "Menelepon Sato dan membatalkan rencana hari ini.",
          "Menunggu Sato sedikit lebih lama di depan stasiun.",
          "Karena kereta berhenti, mereka pulang naik taksi."
        ],
        answer: 2,
        quickAnswer: "Jawaban C: Karena masih sempat untuk film (まだ間に合うでしょう), mereka memutuskan menunggu Sato sedikit lagi (もう少し待ったほうがいい).",
        explain: "Pola 「遅れているかもしれません」 memberi alasan kemungkinan keterlambatan, lalu 「待ったほうがいいです」 dan 「まだ間に合うでしょう」 (dugaan yakin masih sempat) menegaskan keputusan mereka untuk menunggu.",
        optionExplains: [
          "A salah: Laki-laki itu justru menduga filmnya masih sempat (まだ間に合うでしょう).",
          "B salah: Tidak ada rencana membatalkan pertemuan hari ini.",
          "C benar: Mereka sepakat menunggu sedikit lagi di tempat tunggu (もう少し待ったほうがいいですね).",
          "D salah: Tidak disebutkan naik taksi atau pulang ke rumah."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["33"] = {
    bab: 33,
    title: "聴解 Bab 33 — Perintah/Larangan (命令・禁止), Arti Rambu, & Titip Pesan",
    grammarFocus: "命令形 / 禁止形 / ～と書いてあります・読みます / ～という意味です / ～と言っていました / ～と伝えていただけませんか",
    questions: [
      {
        id: "ch33_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
        situation: "Seseorang menelepon kantor untuk menitipkan pesan kepada Pak Yamada yang sedang tidak di tempat.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "すみません、山田[やまだ]は 今[いま] 席[せき]を 外[はず]して おります。",
            id: "Maaf, Yamada saat ini sedang tidak ada di mejanya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "そうですか。では、「明日[あした]の 会議[かいぎ]は 2時[にじ]からに なった」と 伝[つた]えて いただけませんか。",
            id: "Begitu ya. Kalau begitu, bisakah tolong sampaikan bahwa 'rapat besok menjadi mulai jam 2'?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban yang tepat dari staf perempuan itu?",
        options: [
          "かしこまりました。戻[もど]りましたら、すぐ 伝[つた]えます。",
          "いいえ、会議[かいぎ]は もう 終[お]わりましたよ。",
          "はい、私[わたし]も 2時[にじ]に 読[よ]みます。",
          "すみません、山田[やまだ]と 書[か]いて あります。"
        ],
        optionsRomaji: [
          "Kashikomarimashita. modorimashitara, sugu tsutaemasu.",
          "Iie, kaigi wa mou owarimashitayo.",
          "Hai, watashi mo niji ni yomimasu.",
          "Sumimasen, yamada to kaite arimasu."
        ],
        optionsId: [
          "Baik, saya mengerti. Begitu beliau kembali, akan segera saya sampaikan.",
          "Tidak, rapatnya sudah selesai kok.",
          "Ya, saya juga akan membacanya pada jam 2.",
          "Maaf, tertulis Yamada."
        ],
        answer: 0,
        quickAnswer: "Jawaban A: Permintaan titip pesan 「～と伝えていただけませんか」 dijawab sopan dengan 「かしこまりました。戻りましたら、すぐ伝えます。」",
        explain: "Pola Bab 33 「[Bentuk Biasa] + と伝えていただけませんか」 dipakai untuk menitipkan pesan secara sopan kepada pihak ketiga. Jawaban bisnis yang tepat adalah menyanggupi untuk segera menyampaikannya.",
        optionExplains: [
          "A benar: Jawaban sopan dan tepat untuk menerima titipan pesan lewat telepon.",
          "B salah: Pesannya mengenai rapat besok, bukan rapat yang sudah selesai.",
          "C salah: 「読みます」 (membaca) tidak sesuai dengan konteks menitipkan pesan.",
          "D salah: 「書いてあります」 (tertulis) tidak menjawab permintaan penyampaian pesan."
        ]
      },
      {
        id: "ch33_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Seorang mahasiswa asing bertanya kepada temannya tentang arti papan peringatan di dekat area proyek.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、あそこの 看板[かんばん]に 何[なに]と 書[か]いて あるんですか。",
            id: "Permisi, di papan di sana itu tertulis apa ya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ああ、あれは 「立入禁止[たちいりきんし]」と 読[よ]みますよ。",
            id: "Oh, itu dibaca 'tachiiri kinshi' lho."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "「たちいりきんし」？ どういう 意味[いみ]ですか。",
            id: "'Tachiiri kinshi'? Apa artinya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "「ここに 入[はい]るな」と いう 意味[いみ]です。工事中[こうじちゅう]で 危[あぶ]ないですから、あっちの 道[みち]を 歩[ある]きましょう。",
            id: "Artinya 'jangan masuk ke sini'. Karena sedang ada pekerjaan konstruksi dan berbahaya, mari jalan lewat jalan sebelah sana."
          }
        ],
        prompt: "この 看板[かんばん]の 意味[いみ]は どれですか。",
        promptId: "Manakah arti dari papan peringatan tersebut?",
        options: [
          "ここで 写真[しゃしん]を 撮[と]るな。",
          "ここに 車[くるま]を 止[と]めるな。",
          "ここに 入[はい]るな。",
          "ここで 走[はし]るな。"
        ],
        optionsRomaji: [
          "Kokode shashin o toruna.",
          "Kokoni kuruma o tomeruna.",
          "Kokoni hairuna.",
          "Kokode hashiruna."
        ],
        optionsId: [
          "Jangan mengambil foto di sini.",
          "Jangan memarkir/menghentikan mobil di sini.",
          "Jangan masuk ke sini.",
          "Jangan berlari di sini."
        ],
        answer: 2,
        quickAnswer: "Jawaban C: Papan 「立入禁止」 dijelaskan berarti 「ここに入るな」 (dilarang masuk ke sini).",
        explain: "Bab 33 memadukan pola 「～と書いてあります」 (tertulis...), 「～と読みます」 (dibaca...), 「～という意味です」 (artinya...), serta Bentuk Larangan 「V-辞書形 + な」 (入るな = jangan masuk).",
        optionExplains: [
          "A salah: 「写真を撮るな」 adalah arti dari 撮影禁止 (dilarang memotret), bukan 立入禁止.",
          "B salah: 「車を止めるな」 adalah arti dari 駐車禁止 (dilarang parkir), bukan 立入禁止.",
          "C benar: Dijelaskan langsung oleh perempuan itu: 「『ここに入るな』という意味です」.",
          "D salah: Tidak ada larangan berlari dalam penjelasan papan tersebut."
        ]
      },
      {
        id: "ch33_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解)",
        situation: "Dua rekan kantor berbicara mengenai telepon yang baru masuk dari Kepala Bagian (Buchou).",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "木村[きむら]さん、さっき 部長[ぶちょう]から 電話[でんわ]が ありましたよ。",
            id: "Kimura-san, barusan ada telepon dari Kepala Bagian lho."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "えっ、部長[ぶちょう]が 何[なに]と 言[い]って いましたか。",
            id: "Eh, Kepala Bagian bilang apa?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "「道[みち]が 混[こ]んで いるから、30分[さんじゅっぷん]ぐらい 遅[おく]れる」と 言[い]って いました。それから、「先[さき]に 会議[かいぎ]を 始[はじ]めて いて ほしい」と 言[い]って いましたよ。",
            id: "Beliau bilang 'karena jalanan macet, akan terlambat sekitar 30 menit'. Selain itu, beliau bilang 'ingin kalian memulai rapat duluan'."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "わかりました。みんなに 伝[つた]えて おきます。",
            id: "Mengerti. Akan saya sampaikan terlebih dahulu kepada semuanya."
          }
        ],
        prompt: "部長[ぶちょう]は みんなに 何[なに]を してほしいと 言[い]って いましたか。",
        promptId: "Apa yang dikatakan Kepala Bagian ingin dilakukan oleh semua orang?",
        options: [
          "部長[ぶちょう]が 着[つ]くまで 30分[さんじゅっぷん] 待[ま]つ こと。",
          "部長[ぶちょう]を 待[ま]たないで、先[さき]に 会議[かいぎ]を 始[はじ]める こと。",
          "今日[きょう]の 会議[かいぎ]を 明日[あした]に 変更[へんこう]する こと。",
          "すぐ 部長[ぶちょう]に 電話[でんわ]を かける こと。"
        ],
        optionsRomaji: [
          "Buchou ga tsukumade sanjuppun matsu koto.",
          "Buchou o matanaide, saki ni kaigi o hajimeru koto.",
          "Kyou no kaigi o ashita ni henkousuru koto.",
          "Sugu buchou ni denwa o kakeru koto."
        ],
        optionsId: [
          "Menunggu 30 menit sampai Kepala Bagian tiba.",
          "Memulai rapat duluan tanpa menunggu Kepala Bagian.",
          "Mengubah rapat hari ini menjadi besok.",
          "Segera menelepon Kepala Bagian."
        ],
        answer: 1,
        quickAnswer: "Jawaban B: Kepala Bagian berpesan agar semua orang memulai rapat lebih dulu (先に会議を始めていてほしいと言っていました).",
        explain: "Pola 「[Bentuk Biasa] + と言っていました」 menyampaikan kutipan pesan dari pihak ketiga. Waspadai pengecoh angka '30 menit' yang hanya menjelaskan keterlambatan Kepala Bagian, bukan permintaan menunggu.",
        optionExplains: [
          "A salah: 30 menit adalah perkiraan keterlambatan beliau, bukan permintaan agar semua orang menunggu.",
          "B benar: Sesuai pesan kedua beliau: 「先に会議を始めていてほしいと言っていました」.",
          "C salah: Tidak ada instruksi memindahkan rapat ke besok.",
          "D salah: Kepala Bagian tidak meminta ditelepon balik."
        ]
      },
      {
        id: "ch33_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
        situation: "Instruktur memberi aba-aba tegas saat latihan evakuasi gempa bumi di sekolah.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "地震[じしん]だ！ 机[つくえ]の 下[した]に 隠[かく]れろ！ まだ 外[そと]へ 出[で]るな！",
            id: "Gempa! Berlindung di bawah meja! Jangan keluar dulu!"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "揺[ゆ]れが 収[おさ]まりました。今[いま]から 運動場[うんどうじょう]へ 避難[ひなん]します。押[お]すな！ 走[はし]るな！ 落[お]ち着[つ]いて 歩[ある]け！",
            id: "Guncangan sudah reda. Sekarang kita evakuasi ke lapangan olahraga. Jangan mendorong! Jangan berlari! Berjalanlah dengan tenang!"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "はい、頭[あたま]を 守[まも]りながら 移動[いどう]して ください。",
            id: "Baik, silakan berpindah sambil melindungi kepala."
          }
        ],
        prompt: "揺[ゆ]れが 収[おさ]まった あと、みんなは どう しなければ なりませんか。",
        promptId: "Setelah guncangan reda, apa yang harus dilakukan semua orang?",
        options: [
          "そのまま ずっと 机[つくえ]の 下[した]に 隠[かく]れます。",
          "できるだけ 速[はや]く 走[はし]って 外[そと]へ 出[で]ます。",
          "前[まえ]の 人[ひと]を 押[お]しながら 急[いそ]ぎます。",
          "押[お]したり 走[はし]ったり しないで、落[お]ち着[つ]いて 運動場[うんどうじょう]へ 歩[ある]きます。"
        ],
        optionsRomaji: [
          "Sonomama zutto tsukue no shita ni kakuremasu.",
          "Dekirudake hayaku hashitte soto e demasu.",
          "Mae no hito o oshinagara isogimasu.",
          "Oshitari hashittari shinaide, ochitsuite undoujou e arukimasu."
        ],
        optionsId: [
          "Tetap terus bersembunyi di bawah meja.",
          "Berlari secepat mungkin keluar ruangan.",
          "Bergegas sambil mendorong orang di depan.",
          "Tidak mendorong ataupun berlari, lalu berjalan dengan tenang ke lapangan olahraga."
        ],
        answer: 3,
        quickAnswer: "Jawaban D: Setelah guncangan reda, instruktur melarang mendorong/berlari (押すな・走るな) dan memerintahkan berjalan tenang (落ち着いて歩け) ke lapangan.",
        explain: "Dalam kondisi darurat dipakai Bentuk Perintah (命令形: 隠れろ・歩け) dan Bentuk Larangan (禁止形: 出るな・押すな・走るな). Perhatikan batas waktunya: berlindung di bawah meja dilakukan SAAT gempa, sedangkan setelah reda harus berjalan tenang ke lapangan.",
        optionExplains: [
          "A salah: Bersembunyi di bawah meja adalah perintah saat gempa masih mengguncang, bukan setelah reda.",
          "B salah: Instruktur tegas melarang berlari dengan 「走るな！」.",
          "C salah: Instruktur tegas melarang mendorong dengan 「押すな！」.",
          "D benar: Mencakup larangan mendorong/berlari dan perintah 「落ち着いて歩け！」 menuju 「運動場」."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["34"] = {
    bab: 34,
    title: "聴解 Bab 34 — Mengikuti Panduan (～とおりに), Setelah (～あとで), & Tanpa (～ないで)",
    grammarFocus: "V-た / N の + とおりに / V-た / N の + あとで / V-て / V-ないで",
    questions: [
      {
        id: "ch34_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
        situation: "Tuan rumah menawarkan gula dan susu untuk kopi yang akan diminum tamunya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "コーヒーに 砂糖[さとう]と ミルクを 入[い]れますか。",
            id: "Apakah mau memasukkan gula dan susu ke kopinya?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は ブラックコーヒーが 好[す]きです。何[なん]と 答[こた]えますか。",
        promptId: "Laki-laki itu menyukai kopi hitam. Apa yang ia jawab?",
        options: [
          "はい、両方[りょうほう]とも たくさん 入[い]れて ください。",
          "ええ、砂糖[さとう]を 入[い]れた あとで 飲[の]みます。",
          "すみません、説明書[せつめいしょ]の とおりに 作[つく]って ください。",
          "いいえ、何[なに]も 入[い]れないで 飲[の]みます。"
        ],
        optionsRomaji: [
          "Hai, ryouhoutomo taku-san irete kudasai.",
          "Ee, satou o ireta atode nomimasu.",
          "Sumimasen, setsumeisho no toorini tsukutte kudasai.",
          "Iie, nani mo irenaide nomimasu."
        ],
        optionsId: [
          "Ya, tolong masukkan keduanya yang banyak.",
          "Ya, saya minum setelah memasukkan gula.",
          "Maaf, tolong buat sesuai buku petunjuk.",
          "Tidak, saya minum tanpa memasukkan apa pun."
        ],
        answer: 3,
        quickAnswer: "Jawaban D: Untuk menyatakan cara minum kopi hitam tanpa campuran, gunakan pola Bab 34 「V-ないで」 → 「何も入れないで飲みます」.",
        explain: "Pola 「V1-ないで V2」 menyatakan melakukan V2 tanpa melakukan V1 sebagai keadaan yang menyertai (cara melakukan). 「何も入れないで飲みます」 berarti minum tanpa menambahkan apa pun.",
        optionExplains: [
          "A salah: Meminta banyak gula dan susu bertentangan dengan kesukaan kopi hitam.",
          "B salah: Memasukkan gula berarti bukan kopi hitam murni.",
          "C salah: Meminta membuat kopi sesuai buku petunjuk tidak alami dalam konteks penawaran gula dan susu.",
          "D benar: Tepat menyatakan cara minum kopi hitam memakai pola 「入れないで飲みます」."
        ]
      },
      {
        id: "ch34_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Seorang guru kelas origami menjelaskan urutan melipat kertas kepada seorang peserta.",
        audioLines: [
          {
            speaker: "先生[せんせい]",
            gender: "female",
            slot: 0,
            jp: "まず、この 紙[かみ]を 赤[あか]い 線[せん]の とおりに 半分[はんぶん]に 折[お]って ください。",
            id: "Pertama, tolong lipat kertas ini menjadi dua persis mengikuti garis merah."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "先生[せんせい]、折[お]りました。次[つぎ]は はさみで 切[き]りますか。",
            id: "Guru, sudah saya lipat. Berikutnya apakah dipotong dengan gunting?"
          },
          {
            speaker: "先生[せんせい]",
            gender: "female",
            slot: 0,
            jp: "いいえ、まだ 切[き]らないで ください。半分[はんぶん]に 折[お]った あとで、角[かど]を 真[ま]ん中[なか]に 向[む]かって 折[お]ります。その あとで、上[うえ]の 部分[ぶぶん]を 切[き]りますよ。",
            id: "Tidak, jangan dipotong dulu. Setelah melipat dua, lipat sudutnya ke arah tengah. Setelah itu, barulah memotong bagian atasnya ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "あっ、わかりました。やって みます。",
            id: "Oh, mengerti. Akan saya coba."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は これから すぐ 何[なに]を しなければ なりませんか。",
        promptId: "Apa yang harus segera dilakukan laki-laki itu setelah ini?",
        options: [
          "赤[あか]い 線[せん]の とおりに 半分[はんぶん]に 折[お]ります。",
          "紙[かみ]の 角[かど]を 真[ま]ん中[なか]に 向[む]かって 折[お]ります。",
          "はさみで 上[うえ]の 部分[ぶぶん]を 切[き]ります。",
          "紙[かみ]を 折[お]らないで、そのまま 切[き]ります。"
        ],
        optionsRomaji: [
          "Akai sen no toorini hanbun ni orimasu.",
          "Kami no kado o mannaka ni mukatte orimasu.",
          "Hasamide ue no bubun o kirimasu.",
          "Kami o oranaide, sonomama kirimasu."
        ],
        optionsId: [
          "Melipat dua persis mengikuti garis merah.",
          "Melipat sudut kertas ke arah tengah.",
          "Memotong bagian atas dengan gunting.",
          "Langsung memotong tanpa melipat kertas."
        ],
        answer: 1,
        quickAnswer: "Jawaban B: Karena ia sudah melipat dua (折りました), langkah tepat berikutnya adalah melipat sudut ke arah tengah (半分に折ったあとで、角を真ん中に向かって折ります).",
        explain: "Perhatikan urutan langkah dengan 「V-た形 + あとで」: (1) lipat dua sesuai garis merah (線のとおりに) — sudah selesai, (2) lipat sudut ke tengah — langkah SEKARANG, (3) potong bagian atas — setelah langkah kedua (そのあとで).",
        optionExplains: [
          "A salah: Melipat dua mengikuti garis merah sudah selesai dilakukan (先生、折りました).",
          "B benar: Merupakan langkah tepat setelah melipat dua sebelum menggunting.",
          "C salah: Memotong bagian atas baru dilakukan setelah melipat sudut (そのあとで).",
          "D salah: Guru jelas melarang memotong sebelum selesai melipat (まだ切らないでください)."
        ]
      },
      {
        id: "ch34_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解)",
        situation: "Dua rekan kantor saling menanyakan rencana untuk hari Minggu nanti.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "日曜日[にちようび]は どこかへ 出[で]かけますか。",
            id: "Hari Minggu apakah mau pergi keluar ke suatu tempat?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "いいえ、今週[こんしゅう]は とても 疲[つか]れたので、どこへも 行[い]かないで 家[いえ]で ゆっくり 休[やす]みます。",
            id: "Tidak, karena minggu ini sangat lelah, saya tidak pergi ke mana-mana dan bersantai istirahat di rumah."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。僕[ぼく]は 午前中[ごぜんちゅう]に 部屋[へや]を 掃除[そうじ]した あとで、映画[えいが]を 見[み]に 行[い]きますよ。",
            id: "Begitu ya. Kalau saya, setelah membersihkan kamar di pagi hari, saya akan pergi menonton film."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "いいですね。楽[たの]しんで 来[き]て ください。",
            id: "Bagus ya. Selamat bersenang-senang ya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 日曜日[にちようび]に 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan perempuan itu pada hari Minggu?",
        options: [
          "部屋[へや]を 掃除[そうじ]した あとで、映画[えいが]を 見[み]ます。",
          "友達[ともだち]と 買[か]い物[もの]に 出[で]かけます。",
          "どこへも 行[い]かないで、家[いえ]で 休[やす]みます。",
          "仕事[しごと]が 終[お]わった あとで、出[で]かけます。"
        ],
        optionsRomaji: [
          "Heya o soujishita atode, eiga o mimasu.",
          "Tomodachi to kaimono ni dekakemasu.",
          "Doko e mo ikanaide, ie de yasumimasu.",
          "Shigoto ga owatta atode, dekakemasu."
        ],
        optionsId: [
          "Menonton film setelah membersihkan kamar.",
          "Pergi berbelanja bersama teman.",
          "Tidak pergi ke mana-mana dan beristirahat di rumah.",
          "Pergi keluar setelah pekerjaan selesai."
        ],
        answer: 2,
        quickAnswer: "Jawaban C: Perempuan itu memilih beristirahat di rumah alih-alih pergi keluar (どこへも行かないで家でゆっくり休みます).",
        explain: "Pola Bab 34 「V1-ないで V2」 di sini bermakna memilih melakukan V2 alih-alih V1. Jangan tertukar pembicara: membersihkan kamar lalu menonton film (掃除したあとで) adalah rencana si laki-laki.",
        optionExplains: [
          "A salah: Membersihkan kamar lalu menonton film adalah rencana pembicara laki-laki, bukan perempuan.",
          "B salah: Berbelanja bersama teman tidak disebutkan di dalam dialog.",
          "C benar: Sesuai ucapan perempuan tersebut: 「どこへも行かないで家でゆっくり休みます」.",
          "D salah: Hari Minggu adalah hari libur; tidak disebutkan bekerja lalu pergi keluar."
        ]
      },
      {
        id: "ch34_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
        situation: "Seorang suami kebingungan saat merakit rak buku baru dan berbicara dengan istrinya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "おかしいなあ。説明書[せつめいしょ]を 見[み]ないで 組[く]み立[た]てたら、ねじが 三[みっ]つ 余[あま]って しまったよ。",
            id: "Aneh ya. Begitu kurakit tanpa melihat buku petunjuk, sekrupnya malah bersisa tiga."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ちょっと 見[み]せて。あら、板[いた]の 向[む]きが 逆[ぎゃく]じゃない！ ちゃんと 図[ず]の とおりに しないと 危[あぶ]ないわよ。",
            id: "Coba lihat sebentar. Lho, arah papannya terbalik kan! Kalau tidak benar-benar mengikuti diagram, berbahaya lho."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "ほんとだ……。面倒[めんどう]だけど、もう一度[いちど] 説明書[せつめいしょ]の とおりに やり直[なお]すよ。",
            id: "Benar juga... Repot sih, tapi akan kuulang lagi sesuai buku petunjuk."
          }
        ],
        prompt: "どうして ねじが 余[あま]って しまいましたか。",
        promptId: "Mengapa sekrupnya sampai bersisa?",
        options: [
          "男[おとこ]の 人[ひと]が 説明書[せつめいしょ]を 見[み]ないで 組[く]み立[た]てたからです。",
          "店[みせ]の 人[ひと]が ねじを 多[おお]く 入[い]れすぎたからです。",
          "説明書[せつめいしょ]の 図[ず]が 間違[まちが]って いたからです。",
          "女[おんな]の 人[ひと]が 板[いた]を 逆[ぎゃく]に 付[つ]けたからです。"
        ],
        optionsRomaji: [
          "Otoko no hito ga setsumeisho o minaide kumitatetakara desu.",
          "Mise no hito ga neji o ooku iresugitakara desu.",
          "Setsumeisho no zu ga machigatte itakara desu.",
          "Onna no hito ga ita o gyaku ni tsuketakara desu."
        ],
        optionsId: [
          "Karena laki-laki itu merakitnya tanpa melihat buku petunjuk.",
          "Karena pegawai toko memasukkan terlalu banyak sekrup.",
          "Karena diagram di buku petunjuk salah.",
          "Karena perempuan itu memasang papannya terbalik."
        ],
        answer: 0,
        quickAnswer: "Jawaban A: Sekrup bersisa karena suami merakit rak buku tanpa melihat buku petunjuk (説明書を見ないで組み立てたら) sehingga papannya terbalik.",
        explain: "Dialog ini mengontraskan dua pola Bab 34: melakukan sesuatu tanpa panduan (説明書を見ないで組み立てる) versus mengikuti panduan persis (図のとおりに / 説明書のとおりに).",
        optionExplains: [
          "A benar: Diungkapkan jelas pada kalimat pertama bahwa ia merakit tanpa melihat buku petunjuk.",
          "B salah: Bukan kelebihan dari toko; papannya terpasang terbalik sehingga sekrup tersisa.",
          "C salah: Diagram tidak salah; suaminya saja yang belum mengikutinya.",
          "D salah: Yang merakit dan salah pasang papan adalah suami, bukan istri."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["35"] = {
    bab: 35,
    title: "聴解 Bab 35 — Kondisi (～ば), Rekomendasi Topik (～なら), & Semakin (～ば～ほど)",
    grammarFocus: "V-ば / KS-いければ / N なら / ～ば～ほど / Kata Tanya + V-ばいいですか",
    questions: [
      {
        id: "ch35_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
        situation: "Seorang teman menanyakan rekomendasi toko untuk membeli kamera murah.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "安[やす]い カメラを 買[か]いたいんですが、いい 店[みせ]を 知[し]って いますか。",
            id: "Saya ingin membeli kamera murah, apakah kamu tahu toko yang bagus?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa jawaban yang tepat dari perempuan itu?",
        options: [
          "カメラを 買[か]えば、写真[しゃしん]が 撮[と]れませんよ。",
          "カメラなら、駅[えき]の 南口[みなみぐち]の 電気屋[でんきや]が 安[やす]いですよ。",
          "カメラは 高[たか]ければ 高[たか]いほど 安[やす]いですよ。",
          "いいえ、カメラの 説明書[せつめいしょ]の とおりに 買[か]いました。"
        ],
        optionsRomaji: [
          "Kamera o kaeba, shashin ga toremasen'yo.",
          "Kameranara, eki no minamiguchi no denkiya ga yasuidesuyo.",
          "Kamera wa takakereba takaihodo yasuidesuyo.",
          "Iie, kamera no setsumeisho no toorini kaimashita."
        ],
        optionsId: [
          "Kalau membeli kamera, tidak bisa memotret lho.",
          "Kalau soal kamera, toko elektronik di pintu selatan stasiun murah lho.",
          "Kamera semakin mahal semakin murah lho.",
          "Tidak, saya membeli sesuai buku petunjuk kamera."
        ],
        answer: 1,
        quickAnswer: "Jawaban B: Pola 「N なら」 (カメラなら) tepat dipakai untuk menyambut topik lawan bicara lalu memberikan rekomendasi toko.",
        explain: "Pada Bab 35, 「N なら、～」 digunakan untuk mengangkat kembali kata benda yang disebut lawan bicara (kamera) lalu menawarkan informasi atau saran yang relevan.",
        optionExplains: [
          "A salah: Secara logika bertentangan (membeli kamera malah tidak bisa memotret).",
          "B benar: Menggunakan 「カメラなら」 secara tepat untuk merekomendasikan toko elektronik yang murah.",
          "C salah: Kalimat 「高ければ高いほど安い」 (semakin mahal semakin murah) tidak masuk akal.",
          "D salah: Tidak menjawab pertanyaan rekomendasi toko sama sekali."
        ]
      },
      {
        id: "ch35_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Seorang pengunjung perpustakaan bertanya kepada petugas cara meminjam buku untuk pertama kalinya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、本[ほん]を 借[か]りたいんですが、どう すれば いいですか。",
            id: "Permisi, saya ingin meminjam buku, sebaiknya bagaimana ya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "初[はじ]めて ですか。それなら、まず この 用紙[ようし]に 名前[なまえ]と 住所[じゅうしょ]を 書[か]いて ください。",
            id: "Baru pertama kali ya? Kalau begitu, pertama tolong tulis nama dan alamat di formulir ini."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "はい、書[か]きました。これを どこへ 出[だ]せば いいですか。",
            id: "Baik, sudah saya tulis. Ini sebaiknya diserahkan ke mana ya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "2階[にかい]の 受付[うけつけ]へ 持[も]って 行[い]けば、すぐ カードを 作[つく]って もらえますよ。身分証明書[みぶんしょうめいしょ]も 忘[わす]れずに 見[み]せて くださいね。",
            id: "Kalau dibawa ke meja resepsionis lantai 2, kartunya bisa langsung dibuatkan lho. Jangan lupa tunjukkan kartu identitas juga ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は これから どこへ 行[い]って、何[なに]を 見[み]せますか。",
        promptId: "Setelah ini laki-laki itu harus pergi ke mana dan menunjukkan apa?",
        options: [
          "2階[にかい]の 受付[うけつけ]へ 行[い]って、用紙[ようし]と 身分証明書[みぶんしょうめいしょ]を 見[み]せます。",
          "1階[いっかい]の 入口[いりぐち]へ 行[い]って、借[か]りたい 本[ほん]を 見[み]せます。",
          "2階[にかい]の 受付[うけつけ]へ 行[い]って、図書館[としょかん]の カードを 返[かえ]します。",
          "家[いえ]へ 帰[かえ]って、名前[なまえ]と 住所[じゅうしょ]を 書[か]きます。"
        ],
        optionsRomaji: [
          "Nikai no uketsuke e itte, youshi to mibunshoumeisho o misemasu.",
          "1-ikkai no iriguchi e itte, karitai hon o misemasu.",
          "Nikai no uketsuke e itte, toshokan no kaado o kaeshimasu.",
          "Ie e kaette, namae to juusho o kakimasu."
        ],
        optionsId: [
          "Pergi ke resepsionis lantai 2 lalu menunjukkan formulir dan kartu identitas.",
          "Pergi ke pintu masuk lantai 1 lalu menunjukkan buku yang ingin dipinjam.",
          "Pergi ke resepsionis lantai 2 lalu mengembalikan kartu perpustakaan.",
          "Pulang ke rumah lalu menulis nama dan alamat."
        ],
        answer: 0,
        quickAnswer: "Jawaban A: Petugas mengarahkan agar ia membawa formulir ke resepsionis lantai 2 (2階の受付へ持って行けば) dan menunjukkan kartu identitas (身分証明書).",
        explain: "Pola Bab 35 「Kata Tanya + V-ばいいですか」 (どうすればいいですか / どこへ出せばいいですか) dipakai untuk meminta petunjuk praktis, lalu dijawab dengan kondisi kausal 「持って行けば…作ってもらえます」.",
        optionExplains: [
          "A benar: Menggabungkan lokasi 「2階の受付」 dan dua benda yang harus dibawa/ditunjukkan yaitu formulir dan kartu identitas.",
          "B salah: Bukan ke pintu masuk lantai 1, melainkan ke resepsionis lantai 2.",
          "C salah: Ia baru akan membuat kartu perpustakaan, bukan mengembalikannya.",
          "D salah: Formulir nama dan alamat sudah selesai ia tulis di tempat (はい、書きました)."
        ]
      },
      {
        id: "ch35_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解)",
        situation: "Dua rekan kantor membicarakan pencarian hotel untuk libur panjang akhir pekan.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "連休[れんきゅう]の ホテル、もう 探[さが]しましたか。",
            id: "Hotel untuk libur panjang, apakah sudah dicari?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "はい、今[いま] インターネットで 見[み]て います。駅[えき]から 近[ちか]ければ 近[ちか]いほど 便利[べんり]ですよね。",
            id: "Ya, sekarang sedang saya lihat di internet. Semakin dekat dari stasiun semakin praktis ya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですね。それに、人気[にんき]の ホテルは すぐ いっぱいに なりますから、予約[よやく]は 早[はや]ければ 早[はや]いほど いいですよ。",
            id: "Betul juga. Lagipula hotel populer cepat penuh, jadi pemesanannya semakin cepat semakin baik lho."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "わかりました。天気[てんき]が よければ 温泉[おんせん]にも 行[い]きたいので、今日中[きょうじゅう]に 予約[よやく]します。",
            id: "Mengerti. Kalau cuacanya bagus saya juga ingin pergi ke pemandian air panas, jadi akan saya pesan hari ini juga."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 予約[よやく]に ついて 何[なに]と 言[い]って いますか。",
        promptId: "Apa yang dikatakan perempuan itu mengenai pemesanan hotel?",
        options: [
          "天気[てんき]が わかってから 予約[よやく]した ほうが いい。",
          "駅[えき]から 遠[とお]い ホテルなら すぐ 予約[よやく]できる。",
          "値段[ねだん]は 高[たか]ければ 高[たか]いほど 部屋[へや]が 広[ひろ]い。",
          "人気[にんき]の ホテルは すぐ いっぱいに なるので、予約[よやく]は 早[はや]いほど いい。"
        ],
        optionsRomaji: [
          "Tenki ga wakattekara yoyakushita houga ii.",
          "Eki kara tooi hoterunara sugu yoyakudekiru.",
          "Nedan wa takakereba takaihodo heya ga hiroi.",
          "Ninki no hoteru wa sugu ippaini narunode, yoyaku wa hayaihodo ii."
        ],
        optionsId: [
          "Sebaiknya memesan setelah cuaca diketahui.",
          "Kalau hotel yang jauh dari stasiun bisa langsung dipesan.",
          "Semakin mahal harganya, kamarnya semakin luas.",
          "Karena hotel populer cepat penuh, pemesanan semakin cepat semakin baik."
        ],
        answer: 3,
        quickAnswer: "Jawaban D: Perempuan itu menyarankan pemesanan dilakukan secepat mungkin (予約は早ければ早いほどいい) karena hotel populer cepat penuh.",
        explain: "Pola Bab 35 「～ば～ほど」 (早ければ早いほどいい = semakin cepat semakin baik) menjadi poin utama nasihat perempuan tersebut. Perhatikan juga bentuk khusus 「いい → よければ」 di kalimat terakhir.",
        optionExplains: [
          "A salah: Ia tidak menyarankan menunggu prakiraan cuaca sebelum memesan.",
          "B salah: Hotel yang jauh dari stasiun tidak dibahas; justru laki-laki mencari yang dekat stasiun.",
          "C salah: Perbandingan harga dan luas kamar tidak disebutkan dalam percakapan.",
          "D benar: Merangkum langsung pernyataan 「人気のホテルはすぐいっぱいになりますから、予約は早ければ早いほどいいですよ」."
        ]
      },
      {
        id: "ch35_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
        situation: "Seorang siswa asing berkonsultasi dengan guru bahasa Jepang cara melatih kemampuan menyimak (Choukai).",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "先生[せんせい]、聴解[ちょうかい]が なかなか 上手[じょうず]に ならないんですが、毎日[まいにち] どのぐらい 勉強[べんきょう]すれば いいですか。",
            id: "Guru, kemampuan menyimak saya tidak kunjung mahir, setiap hari sebaiknya belajar berapa lama ya?"
          },
          {
            speaker: "先生[せんせい]",
            gender: "female",
            slot: 1,
            jp: "長[なが]い 時間[じかん] じゃなくて いいんですよ。1日[いちにち] 15分[じゅうごふん]でも、毎日[まいにち] 聞[き]けば 聞[き]くほど 耳[みみ]が 慣[な]れて 来[き]ます。",
            id: "Tidak perlu waktu yang lama kok. Walau 15 menit sehari, semakin sering didengar setiap hari, telinga akan semakin terbiasa."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。じゃあ、通勤[つうきん]の 電車[でんしゃ]の 中[なか]で 毎日[まいにち] 日本語[にほんご]の ニュースを 聞[き]こうと 思[おも]います。",
            id: "Begitu ya. Kalau begitu, saya berencana mendengarkan berita bahasa Jepang setiap hari di dalam kereta saat berangkat kerja."
          }
        ],
        prompt: "先生[せんせい]の アドバイスと して 正[ただ]しい のは どれですか。",
        promptId: "Manakah yang merupakan nasihat yang tepat dari guru tersebut?",
        options: [
          "週末[しゅうまつ]に まとめて 3時間[さんじかん]ぐらい 勉強[べんきょう]すれば いい。",
          "聴解[ちょうかい]より 文法[ぶんぽう]を 先[さき]に 覚[おぼ]えた ほうが いい。",
          "短[みじか]い 時間[じかん]でも、毎日[まいにち] 続[つづ]けて 聞[き]くほど 慣[な]れて 上手[じょうず]に なる。",
          "電車[でんしゃ]の 中[なか]では 聞[き]かないで、静[しず]かな 部屋[へや]で 聞[き]いた ほうが いい。"
        ],
        optionsRomaji: [
          "Shuumatsu ni matomete sanjikangurai benkyousureba ii.",
          "Choukai yori bunpou o saki ni oboeta houga ii.",
          "Mijikai jikan demo, mainichi tsuzukete kikuhodo narete jouzu ni naru.",
          "Densha no naka dewa kikanaide, shizukana heya de kiita houga ii."
        ],
        optionsId: [
          "Cukup belajar sekaligus sekitar 3 jam di akhir pekan.",
          "Sebaiknya menghafal tata bahasa lebih dulu daripada menyimak.",
          "Meski waktunya singkat, semakin rutin mendengar tiap hari akan semakin terbiasa dan mahir.",
          "Sebaiknya jangan mendengar di kereta, melainkan di kamar yang tenang."
        ],
        answer: 2,
        quickAnswer: "Jawaban C: Guru menekankan tidak perlu durasi panjang; meski 15 menit sehari, semakin rutin didengar setiap hari telinga makin terbiasa (毎日聞けば聞くほど耳が慣れて来ます).",
        explain: "Pola 「V-ば + V-辞書形 + ほど」 (聞けば聞くほど = semakin didengar, semakin...) menunjukkan efek berbanding lurus dari latihan rutin singkat setiap hari.",
        optionExplains: [
          "A salah: Guru menyarankan latihan harian meski singkat (15 menit), bukan menumpuk 3 jam di akhir pekan.",
          "B salah: Guru tidak menyuruh memprioritaskan tata bahasa terlebih dahulu.",
          "C benar: Tepat menangkap inti saran guru: 「長い時間じゃなくていい」「毎日聞けば聞くほど耳が慣れて来ます」.",
          "D salah: Guru tidak melarang mendengar di kereta; justru siswa itu sendiri yang berinisiatif mendengarkan berita di kereta."
        ]
      }
    ]
  };
})();
