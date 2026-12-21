/* Latihan Menyimak (聴解) N4 — Minna no Nihongo II Edisi 2 Bab 31–35 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["31"] = {
    bab: 31,
    title: "聴解[ちょうかい] Bab 31 — Niat (意向形[いこうけい]・つもり), Jadwal (予定[よてい]), & Belum (まだ～ていません)",
    grammarFocus: "意向形[いこうけい] (～よう) / ～ようと思[おも]っています / ～つもりです / ～予定[よてい]です / まだ～ていません",
    questions: [
      {
        id: "ch31_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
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
        quickAnswer: "Jawaban C: Ajakan kasual bentuk volisional 「行[い]こうよ」 ditanggapi alami dengan persetujuan 「うん、いいね！ ぜひ行[い]こう。」",
        explain: "Pola Bentuk Volisional (意向形[いこうけい]) 「行[い]こうよ」 dipakai untuk mengajak teman akrab secara santai. Respons yang tepat untuk menerima ajakan adalah 「うん、いいね！ ぜひ行[い]こう。」",
        optionExplains: [
          "A salah: Menyatakan sudah makan tidak cocok untuk ajakan yang direncanakan setelah kelas selesai nanti.",
          "B salah: 「行[い]ったことがあります」 (pernah pergi) tidak menjawab ajakan makan bersama.",
          "C benar: Menyetujui ajakan bentuk volisional secara natural dengan gaya santai yang setara.",
          "D salah: 「まだ始[はじ]まっていません」 (belum dimulai) tidak nyambung dengan ajakan pergi makan."
        ]
      },
      {
        id: "ch31_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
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
        quickAnswer: "Jawaban A: Siang ini ia berencana ke stasiun membeli tiket shinkansen yang belum dibeli (まだ買[か]っていません → 今日[きょう]の午後[ごご]…買[か]おうと思[おも]っています).",
        explain: "Perhatikan urutan waktu dan tata bahasa Bab 31: hotel sudah dipesan, tiket belum dibeli (まだ買[か]っていません) dan direncanakan dibeli siang ini (買[か]おうと思[おも]っています), sedangkan mencetak dokumen dijadwalkan besok (明日[あした]印刷[いんさつ]する予定[よてい]です).",
        optionExplains: [
          "A benar: Di kalimat terakhir ia jelas mengatakan akan pergi ke stasiun siang ini untuk membeli tiket shinkansen.",
          "B salah: Hotel sudah dipesan sebelumnya (ホテルは予約[よやく]しました).",
          "C salah: Mencetak dokumen dijadwalkan besok (明日[あした]印刷[いんさつ]する予定[よてい]です), bukan siang ini.",
          "D salah: Menentukan jadwal minggu depan tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch31_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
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
        quickAnswer: "Jawaban D: Pada bulan Agustus ia dijadwalkan pergi berwisata ke Hokkaido bersama teman (8月[つき]に友達[ともだち]と北海道[ほっかいどう]へ旅行[りょこう]に行[い]く予定[よてい]です).",
        explain: "Pola 「V-ない + つもりです」 (帰[かえ]らないつもりです) menyatakan tekad tidak pulang, lalu 「V-辞書形[じしょけい] + 予定[よてい]です」 (行[い]く予定[よてい]です) menyebutkan jadwal resmi bulan Agustus yaitu wisata ke Hokkaido.",
        optionExplains: [
          "A salah: Ia menegaskan tidak berniat pulang ke negara asal tahun ini (帰[かえ]らないつもりです).",
          "B salah: Ia menyangkal dugaan kerja paruh waktu dengan menjawab 「いいえ」.",
          "C salah: Ia berniat belajar untuk ujian setelah wisata, bukan mengikuti ujian di bulan Agustus.",
          "D benar: Disebutkan eksplisit pada 「8月[つき]に友達[ともだち]と北海道[ほっかいどう]へ旅行[りょこう]に行[い]く予定[よてい]なんです」."
        ]
      },
      {
        id: "ch31_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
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
        quickAnswer: "Jawaban B: Tanaka masih punya niat pindah (引[ひ]っ越[こ]そうと思[おも]っています), tetapi kamarnya belum ditentukan (まだ決[き]まっていません).",
        explain: "Kombinasi 「まだ～ていません」 (belum terwujud sampai sekarang) dan 「V-意向形[いこうけい] + と思[おも]っています」 (masih mempertimbangkan/berencana) menunjukkan bahwa niat pindah tetap ada meski terkendala harga sewa.",
        optionExplains: [
          "A salah: Ia belum pindah karena apartemen barunya saja belum ditentukan.",
          "B benar: Merangkum tepat dua informasi inti: 「まだ決[き]まっていません」 dan 「引[ひ]っ越[こ]そうと思[おも]っています」.",
          "C salah: Ia tidak membatalkan rencana pindah; ia hanya mengeluhkan sewa di dekat stasiun yang mahal.",
          "D salah: Tidak ada jadwal pindah minggu depan karena kamarnya belum ditemukan."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 31 (Sesi 2): Rencana Liburan, Lembur & Pendaftaran Kursus",
        grammarFocus: "意向形[いこうけい] (～よう) / ～ようと思[おも]っています / ～つもりです / ～予定[よてい]です / まだ～ていません",
        questions: [
          {
            id: "ch31_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor saat menjelang istirahat siang, rekan kerja menanyakan rencana makan siang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "もう すぐ 昼休[ひるやす]みですね。今日[きょう]は どこで 食[た]べる つもりですか。",
                id: "Sebentar lagi istirahat siang ya. Hari ini kamu berencana makan di mana?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh laki-laki itu?",
            options: [
              "いいえ、まだ お弁当[べんとう]を 買[か]いませんでした。",
              "新[あたら]しい カレー屋[や]に 行[い]こうと 思[おも]って います。",
              "きのう 食堂[しょくどう]で うどんを 食[た]べました。",
              "はい、12時[じゅうにじ]から 会議[かいぎ]が 始[はじ]まります。"
            ],
            optionsRomaji: [
              "Iie, mada obentou o kaimasen deshita.",
              "Atarashii kareeya ni ikou to omotte imasu.",
              "Kinou shokudou de udon o tabemashita.",
              "Hai, juuniji kara kaigi ga hajimarimasu."
            ],
            optionsId: [
              "Tidak, saya belum membeli kotak bekal.",
              "Saya berencana pergi ke kedai kari yang baru.",
              "Kemarin saya makan udon di kantin.",
              "Ya, rapat dimulai pukul 12."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Pertanyaan niat makan siang (～つもりですか) dijawab tepat dengan niat bentuk volisional 「行[い]こうと思[おも]っています」.",
            explain: "Untuk menjawab pertanyaan rencana 「どこで食[た]べるつもりですか」, pola 「V-意向形[いこうけい] + と思[おも]っています」 (berencana pergi ke...) sangat alami dipakai.",
            optionExplains: [
              "A salah: Menjawab dengan 「いいえ」 dan bentuk lampau tidak sesuai untuk pertanyaan kata tanya 「どこで」.",
              "B benar: Menyatakan tujuan makan siang secara tepat dengan 「行[い]こうと思[おも]っています」.",
              "C salah: Membicarakan makanan kemarin, bukan rencana hari ini.",
              "D salah: Menjawab jadwal rapat alih-alih tempat makan siang."
            ]
          },
          {
            id: "ch31_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua rekan kantor membahas perkembangan persiapan pameran produk untuk bulan depan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "来月[らいげつ]の 展覧会[てんらんかい]の 準備[じゅんび]は どこまで 進[すす]みましたか。",
                id: "Persiapan pameran bulan depan sudah berjalan sampai mana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "パンフレットは もう 印刷[いんさつ]しましたが、商品[しょうひん]の リストは まだ 作[つく]って いません。",
                id: "Pamflet sudah saya cetak, tetapi daftar produknya belum saya buat."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。いつ 作[つく]る 予定[よてい]ですか。",
                id: "Begitu ya. Dijadwalkan buat kapan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "今日[きょう] 残業[ざんぎょう]して 作[つく]ろうと 思[おも]って います。明日[あした]の 朝[あさ]、本社[ほんしゃ]へ メールで 送[おく]る つもりです。",
                id: "Hari ini saya berencana lembur untuk membuatnya. Besok pagi saya berniat mengirimkannya lewat email ke kantor pusat."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 今日[きょう]、何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan perempuan itu hari ini?",
            options: [
              "パンフレットを 印刷[いんさつ]します。",
              "本社[ほんしゃ]へ メールを 送[おく]ります。",
              "展覧会[てんらんかい]の 会場[かいじょう]へ 行[い]きます。",
              "商品[しょうひん]の リストを 作[つく]ります。"
            ],
            optionsRomaji: [
              "Panfuretto o insatsushimasu.",
              "Honsha e meeru o okurimasu.",
              "Tenrankai no kaijou e ikimasu.",
              "Shouhin no risuto o tsukurimasu."
            ],
            optionsId: [
              "Mencetak pamflet.",
              "Mengirim email ke kantor pusat.",
              "Pergi ke tempat pameran.",
              "Membuat daftar produk."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Pamflet sudah selesai (もう印刷[いんさつ]しました), email dikirim besok pagi, sedangkan hari ini ia akan lembur membuat daftar produk (商品[しょうひん]のリストはまだ作[つく]っていません → 今日[きょう]残業[ざんぎょう]して作[つく]ろうと思[おも]っています).",
            explain: "Perhatikan pemisahan waktu: sudah (pamflet), hari ini (membuat daftar produk sambil lembur), dan besok pagi (mengirim email ke kantor pusat).",
            optionExplains: [
              "A salah: Pamflet sudah selesai dicetak sebelumnya.",
              "B salah: Mengirim email ke kantor pusat direncanakan untuk besok pagi.",
              "C salah: Tidak ada agenda pergi ke lokasi pameran hari ini.",
              "D benar: Daftar produk belum dibuat dan direncanakan selesai dibuat saat lembur hari ini."
            ]
          },
          {
            id: "ch31_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Seorang teman menanyakan rencana mahasiswa asing setelah lulus dari sekolah bahasa Jepang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "アリさんは 日本語学校[にほんごがっこう]を 卒業[そつぎょう]したら、すぐ 国[くに]へ 帰[かえ]る 予定[よてい]ですか。",
                id: "Ali, kalau sudah lulus dari sekolah bahasa Jepang, apakah kamu dijadwalkan langsung pulang ke negara asal?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、まだ 帰[かえ]らない つもりです。日本[にほん]の 大学院[だいがくいん]に 入[はい]ろうと 思[おも]って います。",
                id: "Tidak, saya berniat belum pulang dulu. Saya berencana masuk sekolah pascasarjana di Jepang."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すごいですね。もう 試験[しけん]は 受[う]けましたか。",
                id: "Hebat ya. Apakah sudah ikut ujiannya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、試験[しけん]は まだ 受[う]けて いません。来月[らいげつ] 申[もう]し込[こ]む 予定[よてい]です。",
                id: "Belum, ujiannya belum saya ikuti. Bulan depan dijadwalkan mendaftar."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 卒業[そつぎょう]した あと、どうする つもりですか。",
            promptId: "Setelah lulus, apa yang diniatkan oleh laki-laki itu?",
            options: [
              "日本[にほん]の 大学院[だいがくいん]に 入[はい]る つもりです。",
              "すぐ 国[くに]へ 帰[かえ]って 会社[かいしゃ]に 入[はい]ります。",
              "もう 一度[いちど] 日本語学校[にほんごがっこう]に 申[もう]し込[こ]みます。",
              "大学院[だいがくいん]の 試験[しけん]を 受[う]けない つもりです。"
            ],
            optionsRomaji: [
              "Nihon no daigakuin ni hairu tsumori desu.",
              "Sugu kuni e kaette kaisha ni hairimasu.",
              "Mou ichido nihongo gakkou ni moushikomimasu.",
              "Daigakuin no shiken o ukenai tsumori desu."
            ],
            optionsId: [
              "Berniat masuk sekolah pascasarjana di Jepang.",
              "Langsung pulang ke negara asal dan masuk perusahaan.",
              "Mendaftar lagi ke sekolah bahasa Jepang.",
              "Berniat tidak mengikuti ujian pascasarjana."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Ali membantah langsung pulang (まだ帰[かえ]らないつもりです) dan berencana melanjutkan ke pascasarjana di Jepang (日本[にほん]の大学院[だいがくいん]に入[はい]ろうと思[おも]っています).",
            explain: "Poin utama berada pada jawaban kedua: 「まだ帰[かえ]らないつもりです」 diikuti rencana lanjut studi 「日本[にほん]の大学院[だいがくいん]に入[はい]ろうと思[おも]っています」.",
            optionExplains: [
              "A benar: Sesuai dengan niat yang dinyatakan langsung oleh Ali.",
              "B salah: Ia justru berniat tidak langsung pulang ke negara asalnya.",
              "C salah: Ia akan mendaftar ujian pascasarjana bulan depan, bukan sekolah bahasa Jepang lagi.",
              "D salah: Ia belum mengikuti ujian, bukan berniat tidak mengikutinya."
            ]
          },
          {
            id: "ch31_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua karyawan mengobrol tentang rencana liburan panjang (連休[れんきゅう]) minggu depan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "来週[らいしゅう]の 連休[れんきゅう]は どこかへ 出[で]かけますか。",
                id: "Pada liburan panjang minggu depan apakah kamu pergi ke suatu tempat?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、家族[かぞく]と 温泉[おんせん]に 行[い]く 予定[よてい]だったんですが、仕事[しごと]が 忙[いそが]しく なって、まだ 休暇[きゅうか]を 取[と]って いないんです。行[い]けるか どうか わかりません。",
                id: "Ya, tadinya dijadwalkan pergi ke pemandian air panas bersama keluarga, tapi pekerjaan jadi sibuk sehingga saya belum mengambil cuti. Saya tidak tahu bisa pergi atau tidak."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 連休[れんきゅう]の 予定[よてい]は どうですか。",
            promptId: "Bagaimana kondisi rencana liburan panjang laki-laki itu?",
            options: [
              "もう 休暇[きゅうか]を 取[と]って、ホテルも 予約[よやく]しました。",
              "温泉[おんせん]に 行[い]くのを やめて、一人[ひとり]で 帰国[きこく]します。",
              "温泉[おんせん]に 行[い]く 予定[よてい]でしたが、仕事[しごと]で 行[い]けるか わかりません。",
              "家族[かぞく]が 忙[いそが]しいので、家[いえ]で 休[やす]む ことに しました。"
            ],
            optionsRomaji: [
              "Mou kyuuka o totte, hoteru mo yoyakushimashita.",
              "Onsen ni iku no o yamete, hitori de kikokushimasu.",
              "Onsen ni iku yotei deshita ga, shigoto de ikeru ka wakarimasen.",
              "Kazoku ga isogashii node, ie de yasumu koto ni shimashita."
            ],
            optionsId: [
              "Sudah mengambil cuti dan juga memesan hotel.",
              "Membatalkan pergi ke onsen lalu pulang ke negara asal sendirian.",
              "Semula dijadwalkan pergi ke onsen, tetapi karena pekerjaan belum tahu bisa pergi atau tidak.",
              "Karena keluarga sibuk, diputuskan beristirahat di rumah."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Bentuk lampau 「予定[よてい]だったんですが」 + 「まだ休暇[きゅうか]を取[と]っていない」 menunjukkan rencana onsen terancam batal karena kesibukan kerja.",
            explain: "Nuansa 「V辞書形[じしょけい] + 予定[よてい]だったんですが」 mengisyaratkan rencana awal kini tidak pasti terwujud akibat kendala baru (belum ambil cuti karena sibuk).",
            optionExplains: [
              "A salah: Ia jelas mengatakan belum mengambil cuti (まだ休暇[きゅうか]を取[と]っていません).",
              "B salah: Tidak ada pembicaraan soal pulang ke negara asal.",
              "C benar: Menangkap tepat kontras rencana awal 「行[い]く予定[よてい]だった」 dan ketidakpastian akibat pekerjaan.",
              "D salah: Yang sibuk adalah pekerjaannya sendiri, bukan keluarganya."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 31 (Sesi 3): Tantangan Niat vs Jadwal & Jebakan Waktu",
        grammarFocus: "意向形[いこうけい] / ～つもりです / ～予定[よてい]です / まだ～ていません",
        questions: [
          {
            id: "ch31_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Panitia pesta membicarakan apa yang sudah selesai dan kapan sisa tugas akan dikerjakan untuk pernikahan teman.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "木村[きむら]さんの 結婚式[けっこんしき]の 準備[じゅんび]、何[なに]が 終[お]わって いますか。",
                id: "Persiapan pernikahan Kimura, apa saja yang sudah selesai?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "お祝[いわ]いの プレゼントは もう 買[か]いました。でも、スピーチの 作文[さくぶん]は まだ 書[か]いて いません。",
                id: "Hadiah ucapan selamat sudah saya beli. Tapi, naskah pidatonya belum saya tulis."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃ、今日[きょう] 書[か]く 予定[よてい]ですか。",
                id: "Kalau begitu, apakah dijadwalkan menulis hari ini?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いえ、今晩[こんばん]は 兄[あに]と 食事[しょくじ]に 行[い]くので、明日[あした]の 朝[あさ] 早[はや]く 起[お]きて 書[か]こうと 思[おも]って います。",
                id: "Tidak, malam ini saya pergi makan dengan kakak laki-laki, jadi besok pagi saya berencana bangun pagi untuk menulisnya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 明日[あした]の 朝[あさ]、何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan laki-laki itu besok pagi?",
            options: [
              "結婚式[けっこんしき]の プレゼントを 買[か]います。",
              "兄[あに]と 食事[しょくじ]に 行[い]きます。",
              "スピーチの 作文[さくぶん]を 書[か]きます。",
              "木村[きむら]さんに 電話[でんわ]を かけます。"
            ],
            optionsRomaji: [
              "Kekkonshiki no purezento o kaimasu.",
              "Ani to shokuji ni ikimasu.",
              "Supiichi no sakubun o kakimasu.",
              "Kimura-san ni denwa o kakemasu."
            ],
            optionsId: [
              "Membeli hadiah pernikahan.",
              "Pergi makan bersama kakak laki-laki.",
              "Menulis naskah pidato.",
              "Menelepon Kimura."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Hadiah sudah dibeli, malam ini makan bersama kakak, sehingga besok pagi ia berencana menulis naskah pidato (明日[あした]の朝[あさ]…書[か]こうと思[おも]っています).",
            explain: "Soal gaya ujian menguji pengecoh waktu: masa lampau (買[か]いました), malam ini (食事[しょくじ]に行[い]く), dan target pertanyaan yaitu besok pagi (作文[さくぶん]を書[か]こうと思[おも]っています).",
            optionExplains: [
              "A salah: Hadiah pernikahan sudah dibeli sebelumnya.",
              "B salah: Makan dengan kakak adalah agenda malam ini (今晩[こんばん]), bukan besok pagi.",
              "C benar: Tepat menyatakan rencana besok pagi untuk menulis naskah pidato.",
              "D salah: Menelepon Kimura tidak disebut dalam dialog."
            ]
          },
          {
            id: "ch31_s3_2",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang teman melihat brosur kursus dan mengajak ikut mendaftar kelas tenis bulan depan secara santai.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "来月[らいげつ]から テニス教室[きょうしつ]に 申[もう]し込[こ]もうと 思[おも]って いるんだけど、一緒[いっしょ]に どう？",
                id: "Mulai bulan depan aku berencana mendaftar kelas tenis nih, gimana kalau bareng?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa respons yang paling tepat dari perempuan itu?",
            options: [
              "いいね！ わたしも ちょうど 運動[うんどう]を 始[はじ]めようと 思[おも]って いたんだ。",
              "うん、きのうの 試合[しあい]は とても 面白[おもしろ]かったね。",
              "ええ、もう 2年間[にねんかん] テニスを 習[なら]って いません。",
              "すみません、テニスコートは 駅[えき]の 反対側[はんたいがわ]です。"
            ],
            optionsRomaji: [
              "Ii ne! Watashi mo choudo undou o hajimeyou to omotte itanda.",
              "Un, kinou no shiai wa totemo omoshirokatta ne.",
              "Ee, mou ninenkan tenisu o naratte imasen.",
              "Sumimasen, tenisukooto wa eki no hantaigawa desu."
            ],
            optionsId: [
              "Ide bagus! Aku juga kebetulan berencana mau mulai berolahraga.",
              "Ya, pertandingan kemarin sangat seru ya.",
              "Ya, sudah 2 tahun saya tidak belajar tenis.",
              "Maaf, lapangan tenis ada di seberang stasiun."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Ajakan santai 「申[もう]し込[こ]もうと思[おも]っているんだけど、一緒[いっしょ]にどう？」 dijawab serasi dengan antusiasme dan niat serupa 「始[はじ]めようと思[おも]っていたんだ」.",
            explain: "Dalam bentuk kasual, ajakan 「～ようと思[おも]っているんだけど、一緒[いっしょ]にどう？」 menuntut jawaban persetujuan/penolakan rencana, bukan cerita masa lalu atau petunjuk arah.",
            optionExplains: [
              "A benar: Menyetujui ajakan sekaligus menjelaskan niat pribadi dengan 「始[はじ]めようと思[おも]っていた」.",
              "B salah: Membahas pertandingan kemarin, tidak menanggapi ajakan mendaftar kelas.",
              "C salah: Menyatakan lama tidak berlatih saja tidak menjawab ajakan 「一緒[いっしょ]にどう？」.",
              "D salah: Memberi tahu letak lapangan tenis tidak nyambung."
            ]
          },
          {
            id: "ch31_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Di kantor cabang, manajer dan staf membicarakan perubahan jadwal kedatangan presiden direktur dari kantor pusat.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "本社[ほんしゃ]の 社長[しゃちょう]は 何曜日[なんようび]に こちらへ 来[く]る 予定[よてい]ですか。",
                id: "Presiden direktur kantor pusat dijadwalkan datang ke sini hari apa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "水曜日[すいようび]の 午後[ごご] 来[く]る 予定[よてい]でしたが、さっき 連絡[れんらく]が あって、木曜日[もくようび]の 午前[ごぜん]に 変[か]わりました。",
                id: "Semula dijadwalkan datang Rabu sore, tetapi barusan ada kabar bahwa jadwalnya berubah menjadi Kamis pagi."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。では、会議室[かいぎしつ]の 予約[よやく]も 変[か]えなければ なりませんね。",
                id: "Begitu ya. Kalau begitu, reservasi ruang rapatnya juga harus diubah ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、まだ 変更[へんこう]して いませんから、これから すぐ 予約[よやく]し直[なお]す つもりです。",
                id: "Ya, karena belum saya ubah, mulai sekarang saya berniat langsung memesannya ulang."
              }
            ],
            prompt: "社長[しゃちょう]は いつ 来[き]ますか。そして、女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Kapan presiden direktur datang, dan apa yang akan dilakukan perempuan itu setelah ini?",
            options: [
              "水曜日[すいようび]の 午後[ごご]に 来[き]るので、資料[しりょう]を 印刷[いんさつ]します。",
              "木曜日[もくようび]の 午後[ごご]に 来[き]るので、本社[ほんしゃ]へ 連絡[れんらく]します。",
              "水曜日[すいようび]の 午前[ごぜん]に 来[き]るので、空港[くうこう]へ 迎[むか]えに 行[い]きます。",
              "木曜日[もくようび]の 午前[ごぜん]に 来[き]るので、会議室[かいぎしつ]を 予約[よやく]し直[なお]します。"
            ],
            optionsRomaji: [
              "Suiyoubi no gogo ni kuru node, shiryou o insatsushimasu.",
              "Mokuyoubi no gogo ni kuru node, honsha e renrakushimasu.",
              "Suiyoubi no gozen ni kuru node, kuukou e mukae ni ikimasu.",
              "Mokuyoubi no gozen ni kuru node, kaigishitsu o yoyakushinaoshimasu."
            ],
            optionsId: [
              "Datang Rabu sore, jadi mencetak dokumen.",
              "Datang Kamis sore, jadi menghubungi kantor pusat.",
              "Datang Rabu pagi, jadi menjemput ke bandara.",
              "Datang Kamis pagi, jadi memesan ulang ruang rapat."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Jadwal berubah dari Rabu sore ke Kamis pagi (木曜日[もくようび]の午前[ごぜん]), dan karena belum diubah, ia berniat memesan ulang ruang rapat (予約[よやく]し直[なお]すつもりです).",
            explain: "Soal ini menggabungkan koreksi jadwal (水曜[すいよう]午後[ごご] → 木曜[もくよう]午前[ごぜん]) dan aksi yang belum dilakukan (まだ変更[へんこう]していません → 予約[よやく]し直[なお]すつもりです).",
            optionExplains: [
              "A salah: Rabu sore adalah jadwal lama sebelum berubah, dan bukan mencetak dokumen.",
              "B salah: Waktunya Kamis pagi, bukan sore, dan tindakannya memesan ulang ruang rapat.",
              "C salah: Baik hari maupun aksinya tidak sesuai percakapan.",
              "D benar: Merangkum tepat jadwal baru (Kamis pagi) serta niat memesan ulang ruang rapat."
            ]
          },
          {
            id: "ch31_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua mahasiswa membahas rencana Mori berhenti kerja paruh waktu demi fokus pada skripsi.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "森[もり]さん、アルバイトを 辞[や]めるって 本当[ほんとう]ですか。",
                id: "Mori, benarkah kamu akan berhenti dari kerja paruh waktu?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、今月[こんげつ] いっぱいで 辞[や]める つもりです。来月[らいげつ]から 卒業論文[そつぎょうろんぶん]に 集中[しゅうちゅう]しようと 思[おも]って います。",
                id: "Ya, saya berniat berhenti akhir bulan ini. Mulai bulan depan saya berencana fokus pada skripsi."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "もう 店長[てんちょう]に 話[はな]しましたか。",
                id: "Apakah kamu sudah bicara dengan kepala toko?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いえ、まだ 話[はな]して いません。今日[きょう] 仕事[しごと]が 終[お]わった あと、相談[そうだん]する 予定[よてい]です。",
                id: "Belum, saya belum bicara. Hari ini setelah kerja selesai, saya dijadwalkan berkonsultasi dengannya."
              }
            ],
            prompt: "森[もり]さんに ついて 正[ただ]しいのは どれですか。",
            promptId: "Pernyataan manakah yang benar mengenai Mori?",
            options: [
              "もう 店長[てんちょう]に 辞[や]める ことを 伝[つた]えました。",
              "今月[こんげつ]で バイトを 辞[や]める つもりだが、店長[てんちょう]には まだ 話[はな]して いない。",
              "来月[らいげつ]も 卒業論文[そつぎょうろんぶん]を 書[か]きながら アルバイトを 続[つづ]けます。",
              "今日[きょう]から アルバイトを 休[やす]んで 論文[ろんぶん]を 書[か]く 予定[よてい]です。"
            ],
            optionsRomaji: [
              "Mou tenchou ni yameru koto o tsutaemashita.",
              "Kongetsu de baito o yameru tsumori da ga, tenchou ni wa mada hanashite inai.",
              "Raigetsu mo sotsugyou ronbun o kakinagara arubaito o tsuzukemasu.",
              "Kyou kara arubaito o yasunde ronbun o kaku yotei desu."
            ],
            optionsId: [
              "Sudah memberi tahu kepala toko tentang berhenti kerja.",
              "Berniat berhenti kerja paruh waktu bulan ini, tetapi belum bicara ke kepala toko.",
              "Bulan depan pun tetap melanjutkan kerja paruh waktu sambil menulis skripsi.",
              "Dijadwalkan libur kerja mulai hari ini untuk menulis skripsi."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Mori berniat berhenti akhir bulan ini (今月[こんげつ]いっぱいで辞[や]めるつもり) namun belum berbicara kepada kepala toko (まだ話[はな]していません).",
            explain: "Pertanyaan ini menguji ketepatan menangkap dua status berbeda: niat yang sudah mantap (辞[や]めるつもり) versus tindakan pelaporan yang belum dilakukan (まだ話[はな]していません).",
            optionExplains: [
              "A salah: Ia jelas menjawab 「まだ話[はな]していません」.",
              "B benar: Menggabungkan tepat niat berhenti bulan ini dan fakta belum melapor ke kepala toko.",
              "C salah: Bulan depan ia justru ingin fokus pada skripsi (集中[しゅうちゅう]しようと思[おも]っています).",
              "D salah: Hari ini ia masih bekerja karena akan berkonsultasi setelah pekerjaan selesai."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["32"] = {
    bab: 32,
    title: "聴解[ちょうかい] Bab 32 — Saran (～ほうがいいです) & Dugaan (～でしょう・～かもしれません)",
    grammarFocus: "V-た / V-ない + ほうがいいです / ～でしょう / ～かもしれません",
    questions: [
      {
        id: "ch32_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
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
        quickAnswer: "Jawaban B: Saat rekan mengeluh mungkin demam (あるかもしれません), saran yang tepat dan alami adalah 「早[はや]く帰[かえ]って休[やす]んだほうがいいですよ」.",
        explain: "Pola saran positif Bab 32 menggunakan 「V-た形[けい] + ほうがいいです」 (休[やす]んだほうがいいですよ) untuk memberi anjuran terbaik bagi lawan bicara yang sedang kurang sehat.",
        optionExplains: [
          "A salah: Mengucapkan syukur dan mengajak bekerja lebih banyak sama sekali tidak pantas saat rekan sedang sakit.",
          "B benar: Menunjukkan kepedulian lalu memberi saran yang tepat memakai 「休[やす]んだほうがいいですよ」.",
          "C salah: Bentuk 「ありませんでしょう」 tidak alami/salah sambung, dan menyangkal keluhan orang lain tanpa alasan.",
          "D salah: Melarang minum obat tanpa dasar medis bukan saran yang wajar pada situasi ini."
        ]
      },
      {
        id: "ch32_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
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
        quickAnswer: "Jawaban D: Dokter menyarankan hari ini jangan berendam (入[はい]らないほうがいい) dan besok libur kantor (会社[かいしゃ]を休[やす]んだほうがいい).",
        explain: "Tangkap dua jenis saran Bab 32 sekaligus: saran negatif 「V-ない + ほうがいい」 (お風呂[ふろ]に入[はい]らないほうがいい) untuk hari ini, dan saran positif 「V-た + ほうがいい」 (会社[かいしゃ]を休[やす]んだほうがいい) untuk besok dengan alasan 「熱[あつ]が下[さ]がらないかもしれません」.",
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
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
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
        quickAnswer: "Jawaban A: Berita memperkirakan pagi cerah (午前中[ごぜんちゅう]は晴[は]れでしょう), tetapi sore mungkin hujan (夕方[ゆうがた]から雨[あめ]が降[ふ]るかもしれません).",
        explain: "Perhatikan perbedaan derajat keyakinan Bab 32: 「晴[は]れでしょう」 (dugaan kuat berdasarkan berita prakiraan cuaca) untuk pagi, dan 「雨[あめ]が降[ふ]るかもしれません」 (kemungkinan) mulai sore.",
        optionExplains: [
          "A benar: Tepat sesuai ringkasan berita cuaca yang disampaikan suami.",
          "B salah: Bukan hujan deras sepanjang hari, karena pagi diperkirakan cerah.",
          "C salah: Urutan cuacanya terbalik (seharusnya pagi cerah, sore mungkin hujan).",
          "D salah: Justru disebutkan anginnya sepertinya dingin (風[かぜ]も冷[ひ]たいでしょう) sehingga perlu membawa jaket."
        ]
      },
      {
        id: "ch32_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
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
        quickAnswer: "Jawaban C: Karena masih sempat untuk film (まだ間[ま]に合[あ]うでしょう), mereka memutuskan menunggu Sato sedikit lagi (もう少[すこ]し待[ま]ったほうがいい).",
        explain: "Pola 「遅[おく]れているかもしれません」 memberi alasan kemungkinan keterlambatan, lalu 「待[ま]ったほうがいいです」 dan 「まだ間[ま]に合[あ]うでしょう」 (dugaan yakin masih sempat) menegaskan keputusan mereka untuk menunggu.",
        optionExplains: [
          "A salah: Laki-laki itu justru menduga filmnya masih sempat (まだ間[ま]に合[あ]うでしょう).",
          "B salah: Tidak ada rencana membatalkan pertemuan hari ini.",
          "C benar: Mereka sepakat menunggu sedikit lagi di tempat tunggu (もう少[すこ]し待[ま]ったほうがいいですね).",
          "D salah: Tidak disebutkan naik taksi atau pulang ke rumah."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 32 (Sesi 2): Saran Kesehatan, Cuaca & Persiapan Kerja",
        grammarFocus: "V-た / V-ない + ほうがいいです / ～でしょう / ～かもしれません",
        questions: [
          {
            id: "ch32_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang rekan kerja sering lembur hingga larut malam dan terlihat sangat mengantuk.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "最近[さいきん]、毎日[まいにち] 夜[よる] 遅[おそ]くまで 働[はたら]いて いて、とても 眠[ねむ]いんです。",
                id: "Akhir-akhir ini saya bekerja sampai larut malam setiap hari, jadi sangat mengantuk."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan oleh perempuan itu?",
            options: [
              "じゃあ、コーヒーを もっと 飲[の]まない ほうが いいですよ。",
              "もう すぐ 晴[は]れるでしょうから、散歩[さんぽ]しましょう。",
              "夜[よる] 遅[おそ]くまで ゲームを しても 大丈夫[だいじょうぶ]でしょう。",
              "あまり 無理[むり]を しない ほうが いいですよ。早[はや]く 帰[かえ]って 休[やす]んで ください。"
            ],
            optionsRomaji: [
              "Jaa, koohii o motto nomanai hou ga ii desu yo.",
              "Mou sugu hareru deshou kara, sanposhimashou.",
              "Yoru osoku made geemu o shitemo daijoubu deshou.",
              "Amari muri o shinai hou ga ii desu yo. Hayaku kaette yasunde kudasai."
            ],
            optionsId: [
              "Kalau begitu, sebaiknya jangan minum kopi lagi.",
              "Karena sebentar lagi akan cerah, ayo jalan-jalan.",
              "Meski main game sampai larut malam tidak apa-apa kan.",
              "Sebaiknya jangan terlalu memaksakan diri. Cepatlah pulang dan beristirahat."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Keluhan kelelahan dan kurang tidur ditanggapi dengan saran empatik 「あまり無理[むり]をしないほうがいいですよ」.",
            explain: "Pola 「V-ない + ほうがいいです」 dipakai untuk memberi saran agar tidak melakukan sesuatu yang membahayakan kesehatan, seperti 「無理[むり]をしないほうがいい」.",
            optionExplains: [
              "A salah: Saran berhenti minum kopi tidak menyelesaikan kelelahan kerja lembur.",
              "B salah: Berbicara soal cuaca cerah dan jalan-jalan tidak relevan dengan keluhan kurang tidur.",
              "C salah: Justru mendorong begadang lebih lama.",
              "D benar: Memberi saran logis dan peduli untuk tidak memaksakan diri serta cepat beristirahat."
            ]
          },
          {
            id: "ch32_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua rekan kerja memeriksa cuaca sebelum berangkat menemui klien di luar kantor.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "午後[ごご]から 会議[かいぎ]の ために 出[で]かけますが、外[そと]は 風[かぜ]が 強[つよ]いですね。",
                id: "Siang ini kita keluar untuk rapat, di luar anginnya kencang ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、天気予報[てんきよほう]に よると、夕方[ゆうがた]から 雨[あめ]が 降[ふ]るかもしれません。傘[かさ]を 持[も]って 行[い]った ほうが いいですよ。",
                id: "Ya, menurut prakiraan cuaca, mulai sore mungkin turun hujan. Sebaiknya kita bawa payung."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですね。それに、電車[でんしゃ]が 混[こ]むかもしれませんから、早[はや]めに 出[で]ましょうか。",
                id: "Betul juga. Selain itu, keretanya mungkin akan penuh, jadi bagaimana kalau berangkat lebih awal?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい、15分[じゅうごふん] 早[はや]く 会社[かいしゃ]を 出[で]た ほうが いいでしょう。",
                id: "Ya, sebaiknya kita keluar kantor 15 menit lebih awal."
              }
            ],
            prompt: "二人[ふたり]は これから どう しますか。",
            promptId: "Apa yang akan dilakukan mereka berdua setelah ini?",
            options: [
              "傘[かさ]を 持[も]って、早[はや]めに 会社[かいしゃ]を 出[で]ます。",
              "雨[あめ]が 止[や]むまで 会社[かいしゃ]で 待[ま]ちます。",
              "会議[かいぎ]を 休[やす]んで、オンラインで 話[はな]します。",
              "傘[かさ]を 買[か]わないで、タクシーで 駅[えき]へ 行[い]きます。"
            ],
            optionsRomaji: [
              "Kasa o motte, hayame ni kaisha o demasu.",
              "Ame ga yamu made kaisha de machimasu.",
              "Kaigi o yasunde, onrain de hanashimasu.",
              "Kasa o kawanaide, takushii de eki e ikimasu."
            ],
            optionsId: [
              "Membawa payung dan berangkat dari kantor lebih awal.",
              "Menunggu di kantor sampai hujan berhenti.",
              "Meliburkan rapat dan berbicara secara daring.",
              "Tidak membeli payung dan pergi ke stasiun naik taksi."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Mereka sepakat membawa payung karena mungkin hujan (雨[あめ]が降[ふ]るかもしれません) dan keluar kantor lebih awal karena kereta mungkin penuh (電車[でんしゃ]が混[ま]むかもしれません).",
            explain: "Dua kemungkinan 「～かもしれません」 menghasilkan dua tindakan pencegahan dengan 「～たほうがいい」: membawa payung dan berangkat 15 menit lebih cepat.",
            optionExplains: [
              "A benar: Menggabungkan kedua keputusan mereka dalam percakapan.",
              "B salah: Hujan bahkan belum turun; mereka tetap berangkat rapat.",
              "C salah: Tidak ada rencana membatalkan atau mengganti rapat menjadi daring.",
              "D salah: Mereka berencana naik kereta, bukan taksi."
            ]
          },
          {
            id: "ch32_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Di ruang kesehatan perusahaan, perawat menasihati karyawan yang baru sembuh dari influenza.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "熱[ねつ]は 下[さ]がりましたか。",
                id: "Apakah demamnya sudah turun?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい、でも まだ せきが 少[すこ]し 出[で]ます。明日[あした]、大切[たいせつ]な プレゼンが あるんですが…。",
                id: "Ya, tapi batuknya masih keluar sedikit. Besok ada presentasi penting sih..."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "インフルエンザだったんですから、今週[こんしゅう]は まだ 会社[かいしゃ]に 来[こ]ない ほうが いいですよ。他[ほか]の 人[ひと]に うつるかもしれません。",
                id: "Karena Anda terkena influenza, minggu ini sebaiknya jangan datang ke kantor dulu. Bisa jadi menular ke orang lain."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わかりました。上司[じょうし]に 電話[でんわ]して 相談[そうだん]します。",
                id: "Baik, saya akan menelepon atasan untuk berkonsultasi."
              }
            ],
            prompt: "看護師[かんごし]は どうして 会社[かいしゃ]に 来[こ]ない ほうが いいと 言[い]いましたか。",
            promptId: "Mengapa perawat mengatakan sebaiknya tidak datang ke kantor?",
            options: [
              "明日[あした]の プレゼンが 中止[ちゅうし]に なったから。",
              "薬[くすり]を 飲[の]むと とても 眠[ねむ]く なるから。",
              "他[ほか]の 人[ひと]に インフルエンザが うつる 可能性[かのうせい]が あるから。",
              "熱[ねつ]が まだ 39度[さんじゅうきゅうど]も あるから。"
            ],
            optionsRomaji: [
              "Ashita no purezen ga chuushi ni natta kara.",
              "Kusuri o nomu to totemo nemuku naru kara.",
              "Hoka no hito ni infuruenza ga utsuru kanousei ga aru kara.",
              "Netsu ga mada sanjuukyuudo mo aru kara."
            ],
            optionsId: [
              "Karena presentasi besok dibatalkan.",
              "Karena minum obat membuat sangat mengantuk.",
              "Karena ada kemungkinan influenza menular ke orang lain.",
              "Karena demamnya masih setinggi 39 derajat."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Perawat menyarankan tidak masuk kerja minggu ini karena mungkin menular ke orang lain (他[ほか]の人[ひと]にうつるかもしれません).",
            explain: "Alasan saran 「来[こ]ないほうがいいですよ」 langsung dijelaskan oleh kalimat berikutnya dengan pola dugaan 「うつるかもしれません」.",
            optionExplains: [
              "A salah: Presentasi tetap ada; belum dibatalkan.",
              "B salah: Efek mengantuk dari obat tidak dibahas.",
              "C benar: 「他[ほか]の人[ひと]にうつるかもしれません」 bermakna ada kemungkinan menular ke orang lain.",
              "D salah: Laki-laki itu sudah menjawab bahwa demamnya sudah turun."
            ]
          },
          {
            id: "ch32_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua teman memprediksi pertandingan sepak bola tim mereka melawan tim kuat besok.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "明日[あした]の サッカーの 試合[しあい]、ぼくたちの チームは 勝[か]てるでしょうか。",
                id: "Pertandingan sepak bola besok, kira-kira tim kita bisa menang tidak ya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "相手[あいて]の チームは 強[つよ]いから 難[むずか]しいかもしれません。でも、みんな 毎日[まいにち] 練習[れんしゅう]したから、いい 試合[しあい]に なるでしょう。",
                id: "Karena tim lawan kuat, mungkin sulit. Tapi semua orang berlatih setiap hari, jadi pasti akan menjadi pertandingan yang bagus."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 明日[あした]の 試合[しあい]に ついて どう 思[おも]って いますか。",
            promptId: "Bagaimana pendapat perempuan itu mengenai pertandingan besok?",
            options: [
              "相手[あいて]が 弱[よわ]いので、絶対[ぜったい]に 勝[か]てると 確信[かくしん]して いる。",
              "勝[か]つのは 簡単[かんたん]ではないかもしれないが、いい 試合[しあい]に なると 思[おも]って いる。",
              "練習[れんしゅう]が 足[た]りないので、試合[しあい]に 出[で]ない ほうが いいと 思[おも]って いる。",
              "明日[あした]は 大雨[おおあめ]なので、試合[しあい]が なくなるだろうと 思[おも]って いる。"
            ],
            optionsRomaji: [
              "Aite ga yowai node, zettai ni kateru to kakushinshite iru.",
              "Katsu no wa kantan dewa nai kamoshirenai ga, ii shiai ni naru to omotte iru.",
              "Renshuu ga tarinai node, shiai ni denai hou ga ii to omotte iru.",
              "Ashita wa ooame na node, shiai ga nakunaru darou to omotte iru."
            ],
            optionsId: [
              "Yakin pasti menang karena lawan lemah.",
              "Menang mungkin tidak mudah, tapi ia berpikir pertandingan akan berlangsung bagus.",
              "Berpikir sebaiknya tidak ikut bertanding karena kurang latihan.",
              "Mengira pertandingan batal karena besok hujan lebat."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Perempuan itu memakai 「難[むずか]しいかもしれません」 (mungkin sulit menang) dan 「いい試合[しあい]になるでしょう」 (pasti jadi pertandingan bagus).",
            explain: "Perhatikan perbedaan tingkat keyakinan: ketidakpastian hasil menang memakai 「かもしれません」, sementara keyakinan atas usaha latihan tim memakai 「でしょう」.",
            optionExplains: [
              "A salah: Ia justru menyebut tim lawan kuat (相手[あいて]のチームは強[つよ]い).",
              "B benar: Merangkum tepat dua nuansa 「かもしれません」 dan 「でしょう」.",
              "C salah: Tim justru sudah berlatih setiap hari.",
              "D salah: Cuaca tidak dibicarakan sama sekali."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 32 (Sesi 3): Tantangan Tingkat Keyakinan & Saran Kontekstual",
        grammarFocus: "～ほうがいいです / ～でしょう / ～かもしれません",
        questions: [
          {
            id: "ch32_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Penumpang bertanya kepada petugas stasiun mengenai keberangkatan kereta ekspres saat angin kencang.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、大阪[おおさか]行[ゆ]きの 特急[とっきゅう]は 定刻[ていこく]どおりに 出[で]ますか。",
                id: "Permisi, apakah kereta ekspres tujuan Osaka berangkat tepat waktu?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "今[いま] 南[みなみ]の 方[ほう]で 強[つよ]い 風[かぜ]が 吹[ふ]いて いますから、10分[じゅっぷん]ぐらい 遅[おく]れるかもしれません。",
                id: "Saat ini di arah selatan bertiup angin kencang, jadi mungkin terlambat sekitar 10 menit."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。そのあと 止[と]まる ことも ありますか。",
                id: "Begitu ya. Setelah itu apakah ada kemungkinan berhenti beroperasi?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "夕方[ゆうがた]には 風[かぜ]が 弱[よわ]く なるでしょうから、止[と]まる ことは ないと 思[おも]いますよ。ただ、駅[えき]の 中[なか]は 冷[ひ]えますから、上着[うわぎ]を 着[き]て 待[ま]った ほうが いいですよ。",
                id: "Karena menjelang sore anginnya akan melemah, saya rasa tidak sampai berhenti. Hanya saja, di dalam stasiun dingin, jadi sebaiknya menunggu sambil memakai jaket."
              }
            ],
            prompt: "駅員[えきいん]の 説明[せつめい]に 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan penjelasan petugas stasiun?",
            options: [
              "特急[とっきゅう]は 風[かぜ]のため 今日[きょう]は 全部[ぜんぶ] 止[と]まります。",
              "特急[とっきゅう]は 遅[おく]れないで、時間[じかん]どおりに 出発[しゅっぱつ]します。",
              "夕方[ゆうがた]から 風[かぜ]が もっと 強[つよ]く なるので、帰[かえ]らない ほうが いいです。",
              "少[すこ]し 遅[おく]れる 可能性[かのうせい]は あるが、止[と]まる ことは ないだろう。"
            ],
            optionsRomaji: [
              "Tokkyuu wa kaze no tame kyou wa zenbu tomarimasu.",
              "Tokkyuu wa okurenaide, jikandoori ni shuppatsushimasu.",
              "Yuugata kara kaze ga motto tsuyoku naru node, kaeranai hou ga ii desu.",
              "Sukoshi okureru kanousei wa aru ga, tomaru koto wa nai darou."
            ],
            optionsId: [
              "Kereta ekspres berhenti semua hari ini karena angin.",
              "Kereta ekspres tidak terlambat dan berangkat tepat waktu.",
              "Karena mulai sore angin makin kencang, sebaiknya tidak pulang.",
              "Ada kemungkinan terlambat sedikit, tetapi diperkirakan tidak akan berhenti."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Petugas memprediksi kemungkinan telat 10 menit (遅[おく]れるかもしれません) tetapi meyakini tidak akan berhenti karena angin mereda sore nanti (止[と]まることはないと思[おも]います).",
            explain: "Bandingkan dua prediksi petugas: keterlambatan ringan bersifat kemungkinan (～かもしれません), sedangkan berhentinya operasi kereta ditepis karena angin akan melemah (弱[よわ]くなるでしょう).",
            optionExplains: [
              "A salah: Petugas menyatakan kereta tidak sampai berhenti (止[と]まることはない).",
              "B salah: Ada kemungkinan telat sekitar 10 menit.",
              "C salah: Menjelang sore angin justru diperkirakan melemah (弱[よわ]くなるでしょう).",
              "D benar: Merangkum tepat dua poin dugaan petugas stasiun."
            ]
          },
          {
            id: "ch32_s3_2",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang pengendara mendengar bunyi aneh dari mesin mobilnya dan ragu apakah aman mengemudi.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "さっきから 車[くるま]の エンジンから おかしな 音[おと]が するんです。このまま 運転[うんてん]しても 大丈夫[だいじょうぶ]でしょうか。",
                id: "Dari tadi mesin mobil mengeluarkan suara aneh. Kalau tetap menyetir begini kira-kira aman tidak ya?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan laki-laki itu?",
            options: [
              "音[おと]が 静[しず]かですから、すぐ 帰[かえ]れるでしょう。",
              "車[くるま]を 買[か]わない ほうが いいと 思[おも]いますよ。",
              "危[あぶ]ないかもしれませんから、運転[うんてん]しない ほうが いいですよ。",
              "エンジンが 新[あたら]しいので、もっと 速[はや]く 走[はし]った ほうが いいです。"
            ],
            optionsRomaji: [
              "Oto ga shizuka desu kara, sugu kaereru deshou.",
              "Kuruma o kawanai hou ga ii to omoimasu yo.",
              "Abunai kamoshiremasen kara, unten shinai hou ga ii desu yo.",
              "Enjin ga atarashii node, motto hayaku hashitta hou ga ii desu."
            ],
            optionsId: [
              "Karena suaranya tenang, pasti bisa segera pulang.",
              "Saya rasa sebaiknya jangan membeli mobil.",
              "Karena mungkin berbahaya, sebaiknya jangan menyetir.",
              "Karena mesinnya baru, sebaiknya melaju lebih cepat."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Keluhan suara mesin aneh dijawab dengan peringatan kemungkinan bahaya 「危[あぶ]ないかもしれませんから」 dan saran 「運転[うんてん]しないほうがいいですよ」.",
            explain: "Menggabungkan alasan dugaan 「危[あぶ]ないかもしれません」 dan saran larangan halus 「運転[うんてん]しないほうがいいです」 sangat tepat untuk situasi keselamatan.",
            optionExplains: [
              "A salah: Bertentangan dengan keluhan suara mesin yang aneh (おかしな音[おと]).",
              "B salah: Masalahnya bukan membeli mobil, melainkan menyetir mobil yang bermasalah.",
              "C benar: Alasan dan saran keselamatan tepat sasaran.",
              "D salah: Memacu kendaraan saat mesin berbunyi aneh sangat tidak masuk akal."
            ]
          },
          {
            id: "ch32_s3_3",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua mahasiswa membahas strategi belajar malam ini menjelang ujian tiga hari lagi.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "試験[しけん]まで あと 3日[みっか]ですね。合格[ごうかく]できるでしょうか。",
                id: "Tinggal 3 hari lagi menuju ujian ya. Kira-kira bisa lulus tidak ya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "毎日[まいにち] コツコツ 勉強[べんきょう]して いたから、きっと 合格[ごうかく]できるでしょう。",
                id: "Karena kamu belajar sedikit demi sedikit setiap hari, pasti bisa lulus kok."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "でも、まだ 漢字[かんじ]が 少[すこ]し 心配[しんぱい]です。今夜[こんや]、徹夜[てつや]して 全部[ぜんぶ] 覚[おぼ]えた ほうが いいでしょうか。",
                id: "Tapi saya masih agak khawatir dengan Kanji. Malam ini, apakah sebaiknya begadang semalaman menghafal semuanya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いえ、徹夜[てつや]は しない ほうが いいですよ。眠[ねむ]くて 試験[しけん]の 日[ひ]に 失敗[しっぱい]するかもしれません。苦手[にがて]な 漢字[かんじ]だけ 復習[ふくしゅう]して、早[はや]く 寝[ね]ましょう。",
                id: "Tidak, sebaiknya jangan begadang. Nanti mengantuk dan bisa-bisa gagal di hari ujian. Ulangi saja Kanji yang sulit, lalu tidur cepat."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 今夜[こんや]、どう する ほうが いいですか。",
            promptId: "Apa yang sebaiknya dilakukan perempuan itu malam ini?",
            options: [
              "苦手[にがて]な 漢字[かんじ]だけ 復習[ふくしゅう]して、早[はや]く 寝[ね]ます。",
              "朝[あさ]まで 寝[ね]ないで、全部[ぜんぶ]の 漢字[かんじ]を 覚[おぼ]えます。",
              "何[なに]も 勉強[べんきょう]しないで、すぐ 寝[ね]ます。",
              "試験[しけん]を 受[う]けるのを あきらめます。"
            ],
            optionsRomaji: [
              "Nigatena kanji dake fukushuushite, hayaku nemasu.",
              "Asa made nenaide, zenbu no kanji o oboemasu.",
              "Nanimo benkyoushinaide, sugu nemasu.",
              "Shiken o ukeru no o akiramemasu."
            ],
            optionsId: [
              "Mengulang Kanji yang dirasa sulit saja lalu tidur cepat.",
              "Tidak tidur sampai pagi dan menghafal semua Kanji.",
              "Tidak belajar apa pun dan langsung tidur.",
              "Menyerah untuk mengikuti ujian."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Laki-laki itu melarang begadang karena bisa gagal akibat mengantuk, lalu menyarankan mengulang Kanji yang sulit saja dan cepat tidur.",
            explain: "Perhatikan perubahan arah saran: perempuan bertanya apakah harus begadang (徹夜[てつや]して覚[さ]えたほうがいいでしょうか), lalu ditolak tegas dengan 「徹夜[てつや]はしないほうがいいですよ」 dan diganti saran konkret.",
            optionExplains: [
              "A benar: Sesuai saran akhir 「苦手[にがて]な漢字[かんじ]だけ復習[ふくしゅう]して、早[はや]く寝[ね]ましょう」.",
              "B salah: Begadang (徹夜[てつや]) justru dilarang karena berisiko mengantuk saat ujian.",
              "C salah: Tetap disarankan mengulang Kanji yang lemah, bukan tidak belajar sama sekali.",
              "D salah: Laki-laki itu justru yakin temannya akan lulus (きっと合格[ごうかく]できるでしょう)."
            ]
          },
          {
            id: "ch32_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Seorang anak bertanya tentang cuaca dan suhu di gunung kepada ibunya sebelum berangkat.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "お母[かあ]さん、山[やま]の 上[うえ]は まだ 寒[さむ]いでしょうか。",
                id: "Ibu, di atas gunung kira-kira masih dingin tidak ya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "街[まち]は 暖[あたた]かいけれど、山[やま]の 上[うえ]は 夜[よる]になると かなり 冷[ひ]えるでしょう。風邪[かぜ]を ひくかもしれませんから、厚[あつ]い セーターも 持[も]って 行[い]った ほうが いいわよ。",
                id: "Di kota memang hangat, tapi di atas gunung kalau malam pasti cukup dingin. Karena mungkin bisa masuk angin, sebaiknya bawa sweter tebal juga ya."
              }
            ],
            prompt: "お母[かあ]さんが 言[い]いたい ことは 何[なに]ですか。",
            promptId: "Apa maksud yang ingin disampaikan ibu?",
            options: [
              "街[まち]も 山[やま]も 暖[あたた]かいから、薄[うす]い 服[ふく]で 十分[じゅうぶん]だ。",
              "山[やま]は 冷[ひ]える 可能性[かのうせい]が 高[たか]いので、暖[あたた]かい 服[ふく]を 準備[じゅんび]した ほうが いい。",
              "風邪[かぜ]を ひいて いるから、山[やま]へ 行[い]かない ほうが いい。",
              "夜[よる]は 山[やま]の 天気[てんき]が 晴[は]れるので 心配[しんぱい]いらない。"
            ],
            optionsRomaji: [
              "Machi mo yama mo atatakai kara, usui fuku de juubun da.",
              "Yama wa hieru kanousei ga takai node, atatakai fuku o junbishita hou ga ii.",
              "Kaze o hiite iru kara, yama e ikanai hou ga ii.",
              "Yoru wa yama no tenki ga hareru node shinpai iranai."
            ],
            optionsId: [
              "Karena kota dan gunung sama-sama hangat, pakaian tipis sudah cukup.",
              "Karena di gunung besar kemungkinan dingin, sebaiknya menyiapkan pakaian hangat.",
              "Karena sedang masuk angin, sebaiknya jangan pergi ke gunung.",
              "Karena malam hari cuaca di gunung cerah, tidak perlu khawatir."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Ibu mengontraskan kota yang hangat dengan gunung yang cukup dingin saat malam (かなり冷[ひ]えるでしょう), lalu menyarankan membawa sweter tebal.",
            explain: "Pernyataan 「冷[ひ]えるでしょう」 menandakan dugaan kuat, dan 「風邪[かぜ]をひくかもしれませんから、厚[あつ]いセーターも持[も]って行[い]ったほうがいい」 menegaskan perlunya persiapan pakaian hangat.",
            optionExplains: [
              "A salah: Hanya di kota yang hangat; di gunung saat malam akan dingin.",
              "B benar: Merangkum tepat dugaan suhu dingin di gunung dan saran membawa pakaian hangat.",
              "C salah: Ia belum masuk angin; ibu hanya memperingatkan kemungkinan masuk angin jika kedinginan.",
              "D salah: Tidak ada pembahasan soal langit cerah dan tidak perlu khawatir."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["33"] = {
    bab: 33,
    title: "聴解[ちょうかい] Bab 33 — Perintah/Larangan (命令[めいれい]・禁止[きんし]), Arti Rambu, & Titip Pesan",
    grammarFocus: "命令形[めいれいけい] / 禁止形[きんしけい] / ～と書[か]いてあります・読[よ]みます / ～という意味[いみ]です / ～と言[い]っていました / ～と伝[つた]えていただけませんか",
    questions: [
      {
        id: "ch33_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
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
        quickAnswer: "Jawaban A: Permintaan titip pesan 「～と伝[つた]えていただけませんか」 dijawab sopan dengan 「かしこまりました。戻[もど]りましたら、すぐ伝[つた]えます。」",
        explain: "Pola Bab 33 「[Bentuk Biasa] + と伝[つた]えていただけませんか」 dipakai untuk menitipkan pesan secara sopan kepada pihak ketiga. Jawaban bisnis yang tepat adalah menyanggupi untuk segera menyampaikannya.",
        optionExplains: [
          "A benar: Jawaban sopan dan tepat untuk menerima titipan pesan lewat telepon.",
          "B salah: Pesannya mengenai rapat besok, bukan rapat yang sudah selesai.",
          "C salah: 「読[よ]みます」 (membaca) tidak sesuai dengan konteks menitipkan pesan.",
          "D salah: 「書[か]いてあります」 (tertulis) tidak menjawab permintaan penyampaian pesan."
        ]
      },
      {
        id: "ch33_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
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
        quickAnswer: "Jawaban C: Papan 「立入禁止[たちいりきんし]」 dijelaskan berarti 「ここに入[はい]るな」 (dilarang masuk ke sini).",
        explain: "Bab 33 memadukan pola 「～と書[か]いてあります」 (tertulis...), 「～と読[よ]みます」 (dibaca...), 「～という意味[いみ]です」 (artinya...), serta Bentuk Larangan 「V-辞書形[じしょけい] + な」 (入[はい]るな = jangan masuk).",
        optionExplains: [
          "A salah: 「写真[しゃしん]を撮[と]るな」 adalah arti dari 撮影禁止[さつえいきんし] (dilarang memotret), bukan 立入禁止[たちいりきんし].",
          "B salah: 「車[くるま]を止[と]めるな」 adalah arti dari 駐車禁止[ちゅうしゃきんし] (dilarang parkir), bukan 立入禁止[たちいりきんし].",
          "C benar: Dijelaskan langsung oleh perempuan itu: 「『ここに入[はい]るな』という意味[いみ]です」.",
          "D salah: Tidak ada larangan berlari dalam penjelasan papan tersebut."
        ]
      },
      {
        id: "ch33_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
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
        quickAnswer: "Jawaban B: Kepala Bagian berpesan agar semua orang memulai rapat lebih dulu (先[さき]に会議[かいぎ]を始[はじ]めていてほしいと言[い]っていました).",
        explain: "Pola 「[Bentuk Biasa] + と言[い]っていました」 menyampaikan kutipan pesan dari pihak ketiga. Waspadai pengecoh angka '30 menit' yang hanya menjelaskan keterlambatan Kepala Bagian, bukan permintaan menunggu.",
        optionExplains: [
          "A salah: 30 menit adalah perkiraan keterlambatan beliau, bukan permintaan agar semua orang menunggu.",
          "B benar: Sesuai pesan kedua beliau: 「先[さき]に会議[かいぎ]を始[はじ]めていてほしいと言[い]っていました」.",
          "C salah: Tidak ada instruksi memindahkan rapat ke besok.",
          "D salah: Kepala Bagian tidak meminta ditelepon balik."
        ]
      },
      {
        id: "ch33_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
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
        quickAnswer: "Jawaban D: Setelah guncangan reda, instruktur melarang mendorong/berlari (押[お]すな・走[はし]るな) dan memerintahkan berjalan tenang (落[お]ち着[つ]いて歩[ある]け) ke lapangan.",
        explain: "Dalam kondisi darurat dipakai Bentuk Perintah (命令形[めいれいけい]: 隠[かく]れろ・歩[ある]け) dan Bentuk Larangan (禁止形[きんしけい]: 出[で]るな・押[お]すな・走[はし]るな). Perhatikan batas waktunya: berlindung di bawah meja dilakukan SAAT gempa, sedangkan setelah reda harus berjalan tenang ke lapangan.",
        optionExplains: [
          "A salah: Bersembunyi di bawah meja adalah perintah saat gempa masih mengguncang, bukan setelah reda.",
          "B salah: Instruktur tegas melarang berlari dengan 「走[はし]るな！」.",
          "C salah: Instruktur tegas melarang mendorong dengan 「押[お]すな！」.",
          "D benar: Mencakup larangan mendorong/berlari dan perintah 「落[お]ち着[つ]いて歩[ある]け！」 menuju 「運動場[うんどうじょう]」."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 33 (Sesi 2): Aturan Kantor, Rambu & Titip Pesan Telepon",
        grammarFocus: "命令形[めいれいけい] / 禁止形[きんしけい] / ～という意味[いみ]です / ～と言[い]っていました / ～と伝[つた]えていただけませんか",
        questions: [
          {
            id: "ch33_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Karyawan baru melihat papan tanda bertuliskan Kanji di pintu ruang server dan bertanya artinya kepada senior.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、あの ドアに 「立入禁止[たちいりきんし]」と 書[か]いて ありますが、どういう 意味[いみ]ですか。",
                id: "Permisi, di pintu itu tertulis 'Tachiiri Kinshi', apa artinya ya?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari perempuan itu?",
            options: [
              "「中[なか]に 入[はい]るな」と いう 意味[いみ]ですよ。",
              "「ここへ 車[くるま]を 止[と]めろ」と いう 意味[いみ]ですよ。",
              "「だれでも 無料[むりょう]で 入[はい]れる」と いう 意味[いみ]ですよ。",
              "「ドアを 開[あ]けて おけ」と いう 意味[いみ]ですよ。"
            ],
            optionsRomaji: [
              "'Naka ni hairuna' to iu imi desu yo.",
              "'Koko e kuruma o tomero' to iu imi desu yo.",
              "'Daredemo muryou de haireru' to iu imi desu yo.",
              "'Doa o akete oke' to iu imi desu yo."
            ],
            optionsId: [
              "Artinya 'Jangan masuk ke dalam'.",
              "Artinya 'Parkirkan mobil di sini'.",
              "Artinya 'Siapa pun boleh masuk gratis'.",
              "Artinya 'Biarkan pintu tetap terbuka'."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: 「立入禁止[たちいりきんし]」 berarti dilarang masuk, sehingga dijelaskan dengan bentuk larangan 「中[なか]に入[はい]るなという意味[いみ]ですよ」.",
            explain: "Dalam Bab 33, arti rambu atau papan peringatan sering dijelaskan menggunakan bentuk perintah (命令形[めいれいけい]) atau larangan (禁止形[きんしけい]: V-辞書形[じしょけい] + な) + 「という意味[いみ]です」.",
            optionExplains: [
              "A benar: Tepat menjelaskan makna 「立入禁止[たちいりきんし]」 (Dilarang Masuk).",
              "B salah: 「車[くるま]を止[と]めるな」 adalah larangan parkir, bukan 「立入禁止[たちいりきんし]」.",
              "C salah: Kebalikan dari arti sebenarnya; ini bukan area bebas masuk gratis.",
              "D salah: Tidak ada hubungannya dengan membiarkan pintu terbuka."
            ]
          },
          {
            id: "ch33_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang staf menerima telepon dari Pak Tanaka yang menitipkan pesan untuk Ibu Sato karena ia sedang rapat.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "はい、IMCでございます。",
                id: "Halo, dengan IMC di sini."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "田中[たなか]と 申[もう]しますが、佐藤[さとう]さんは いらっしゃいますか。",
                id: "Saya Tanaka, apakah Ibu Sato ada di tempat?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、佐藤[さとう]は 今[いま] 会議中[かいぎちゅう]です。",
                id: "Maaf, Sato saat ini sedang rapat."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "そうですか。では、「資料[しりょう]の 締[し]め切[き]りは 金曜日[きんようび]の 夕方[ゆうがた]5時[ごじ]に なった」と 伝[つた]えて いただけませんか。",
                id: "Begitu ya. Kalau begitu, bisakah tolong sampaikan bahwa batas waktu dokumen menjadi hari Jumat sore jam 5?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "かしこまりました。会議[かいぎ]が 終[お]わったら すぐ 伝[つた]えます。",
                id: "Baik, dimengerti. Setelah rapat selesai akan langsung saya sampaikan."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 会議[かいぎ]が 終[お]わった あと、佐藤[さとう]さんに 何[なに]と 伝[つた]えますか。",
            promptId: "Apa yang akan disampaikan perempuan itu kepada Sato setelah rapat selesai?",
            options: [
              "「金曜日[きんようび]の 5時[ごじ]に 田中[たなか]さんの 会社[かいしゃ]へ 行[い]け」と 伝[つた]えます。",
              "「田中[たなか]さんが 今日[きょう]の 会議[かいぎ]に 遅[おく]れる」と 伝[つた]えます。",
              "「資料[しりょう]の 締[し]め切[き]りが 金曜日[きんようび]の 夕方[ゆうがた]5時[ごじ]に なった」と 伝[つた]えます。",
              "「資料[しりょう]を もう 作[つく]らなくて いい」と 伝[つた]えます。"
            ],
            optionsRomaji: [
              "'Kinyoubi no goji ni Tanaka-san no kaisha e ike' to tsutaemasu.",
              "'Tanaka-san ga kyou no kaigi ni okureru' to tsutaemasu.",
              "'Shiryou no shimekiri ga kinyoubi no yuugata goji ni natta' to tsutaemasu.",
              "'Shiryou o mou tsukuranakute ii' to tsutaemasu."
            ],
            optionsId: [
              "Menyampaikan 'Pergilah ke perusahaan Tanaka jam 5 hari Jumat'.",
              "Menyampaikan 'Tanaka terlambat ke rapat hari ini'.",
              "Menyampaikan 'Batas waktu dokumen menjadi Jumat sore jam 5'.",
              "Menyampaikan 'Tidak usah membuat dokumen lagi'."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Pesan yang dititipkan oleh Pak Tanaka memakai 「～と伝[つた]えていただけませんか」 adalah tenggat dokumen menjadi Jumat pukul 5 sore.",
            explain: "Perhatikan isi kutipan langsung sebelum 「と伝[つた]えていただけませんか」: 「資料[しりょう]の締[し]め切[き]りは金曜日[きんようび]の夕方[ゆうがた]5時[じ]になった」.",
            optionExplains: [
              "A salah: Bukan perintah mendatangi kantor Tanaka.",
              "B salah: Yang sedang rapat adalah Sato, dan Tanaka tidak terlambat rapat.",
              "C benar: Mengutip persis isi pesan titipan Tanaka.",
              "D salah: Tenggatnya diubah menjadi Jumat jam 5, bukan dibatalkan."
            ]
          },
          {
            id: "ch33_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Pelatih lari memberikan instruksi tegas kepada para anggota tim sebelum latihan di hari yang panas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "いいか、今日[きょう]は とても 暑[あつ]い。無理[むり]をして 速[はや]く 走[はし]るな！ 自分[じぶん]の ペースを 守[まも]れ！ それから、30分[さんじゅっぷん]ごとに 必[かなら]ず 水[みず]を 飲[の]め！",
                id: "Dengar, hari ini sangat panas. Jangan memaksakan diri berlari cepat! Jaga ritmemu sendiri! Lalu, setiap 30 menit pastikan minum air!"
              }
            ],
            prompt: "コーチが 一番[いちばん] 注意[ちゅうい]して いる ことは 何[なに]ですか。",
            promptId: "Hal apakah yang paling diperingatkan oleh pelatih?",
            options: [
              "暑[あつ]くても 絶対[ぜったい]に 休[やす]まないで 速[はや]く 走[はし]ること。",
              "無理[むり]に 速[はや]く 走[はし]らず、自分[じぶん]の ペースを 守[まも]って 水[みず]を 飲[の]むこと。",
              "練習[れんしゅう]が 終[お]わるまで 水[みず]を 飲[の]まないこと。",
              "30分[さんじゅっぷん] 走[はし]ったら すぐ 家[いえ]へ 帰[かえ]ること。"
            ],
            optionsRomaji: [
              "Atsukutemo zettai ni yasumanaide hayaku hashiru koto.",
              "Muri ni hayaku hashirazu, jibun no peesu o mamotte mizu o nomu koto.",
              "Renshuu ga owaru made mizu o nomanai koto.",
              "Sanjuppun hashittara sugu ie e kaeru koto."
            ],
            optionsId: [
              "Tetap berlari cepat tanpa istirahat meski panas.",
              "Tidak memaksakan lari cepat, menjaga ritme sendiri, dan minum air.",
              "Tidak minum air sampai latihan berakhir.",
              "Langsung pulang ke rumah setelah berlari 30 menit."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Pelatih melarang lari cepat memaksa (走[はし]るな) dan memerintahkan menjaga ritme (守[まも]れ) serta minum air tiap 30 menit (飲[の]め).",
            explain: "Instruksi memakai bentuk larangan 「走[はし]るな」 dan bentuk perintah 「守[まも]れ」「飲[の]め」 agar atlet terhindar dari bahaya cuaca panas.",
            optionExplains: [
              "A salah: Pelatih tegas melarang lari cepat memaksakan diri.",
              "B benar: Merangkum tepat ketiga arahan pelatih.",
              "C salah: Sebaliknya, harus minum air setiap 30 menit.",
              "D salah: 30 menit adalah jeda waktu untuk minum air, bukan pulang."
            ]
          },
          {
            id: "ch33_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di kantor, seorang karyawan menyampaikan pesan dari Kepala Bagian Suzuki yang pesawatnya terlambat.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "鈴木[すずき]部長[ぶちょう]から 連絡[れんらく]が ありましたか。",
                id: "Apakah sudah ada kabar dari Kepala Bagian Suzuki?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、「飛行機[ひこうき]が 遅[おく]れて いるから、今日[きょう]の 打[う]ち合[あ]わせは 明日[あした]の 朝[あさ]に 変更[へんこう]して ほしい」と 言[い]って いましたよ。",
                id: "Ya, beliau bilang karena pesawatnya terlambat, beliau ingin pertemuan hari ini diubah ke besok pagi."
              }
            ],
            prompt: "鈴木[すずき]部長[ぶちょう]は 何[なに]を 伝[つた]えたがって いますか。",
            promptId: "Apa yang ingin disampaikan oleh Kepala Bagian Suzuki?",
            options: [
              "今日[きょう]の 打[う]ち合[あ]わせは 中止[ちゅうし]に して、来週[らいしゅう]に してほしい。",
              "自分[じぶん]が いない 間[あいだ]に 今日[きょう]の 打[う]ち合[あ]わせを 終[お]わらせて ほしい。",
              "空港[くうこう]まで 資料[しりょう]を 持[も]って 来[き]て ほしい。",
              "飛行機[ひこうき]の 遅[おく]れの ため、今日[きょう]の 打[う]ち合[あ]わせを 明日[あした]の 朝[あさ]に 変[か]えて ほしい。"
            ],
            optionsRomaji: [
              "Kyou no uchiawase wa chuushi ni shite, raishuu ni shite hoshii.",
              "Jibun ga inai aida ni kyou no uchiawase o owarasete hoshii.",
              "Kuukou made shiryou o motte kite hoshii.",
              "Hikouki no okure no tame, kyou no uchiawase o ashita no asa ni kaete hoshii."
            ],
            optionsId: [
              "Ingin pertemuan hari ini dibatalkan dan dipindah ke minggu depan.",
              "Ingin pertemuan hari ini diselesaikan selagi beliau tidak ada.",
              "Ingin dokumen dibawakan sampai ke bandara.",
              "Karena pesawat terlambat, ingin pertemuan hari ini diubah ke besok pagi."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Kutipan 「～と言[い]っていました」 menyampaikan alasan (pesawat terlambat) serta permintaan mengubah jadwal pertemuan ke besok pagi.",
            explain: "Pola 「[kalimat biasa] + と言[い]っていました」 melaporkan keinginan pihak ketiga secara akurat tanpa mengubah waktu tujuan (明日[あした]の朝[あさ]).",
            optionExplains: [
              "A salah: Jadwal dipindah ke besok pagi, bukan minggu depan.",
              "B salah: Pertemuan tidak dilaksanakan hari ini tanpanya.",
              "C salah: Tidak ada permintaan membawakan dokumen ke bandara.",
              "D benar: Menangkap tepat alasan dan waktu pengganti yang diminta Suzuki."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 33 (Sesi 3): Tantangan Kutipan Pesan, Perintah & Arti Tanda",
        grammarFocus: "命令形[めいれいけい] / 禁止形[きんしけい] / ～という意味[いみ]です / ～と言[い]っていました",
        questions: [
          {
            id: "ch33_s3_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang teman asing melihat papan di depan kedai ramen dan menanyakan artinya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あの 店[みせ]の 前[まえ]に 「本日休業[ほんじつきゅうぎょう]」と 書[か]いて ありますね。あれは どういう 意味[いみ]ですか。",
                id: "Di depan toko itu tertulis 'Honjitsu Kyuugyou' ya. Itu artinya apa?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari laki-laki itu?",
            options: [
              "「今日[きょう]は 全部[ぜんぶ] 半額[はんがく]だ」と いう 意味[いみ]ですよ。",
              "「今[いま] アルバイトを 探[さが]して いる」と いう 意味[いみ]ですよ。",
              "「今日[きょう]は 店[みせ]が 休[やす]みだ」と いう 意味[いみ]ですよ。",
              "「今[いま] 店[みせ]が 開[あ]いて いる」と いう 意味[いみ]ですよ。"
            ],
            optionsRomaji: [
              "'Kyou wa zenbu hangaku da' to iu imi desu yo.",
              "'Ima arubaito o sagashite iru' to iu imi desu yo.",
              "'Kyou wa mise ga yasumi da' to iu imi desu yo.",
              "'Ima mise ga aite iru' to iu imi desu yo."
            ],
            optionsId: [
              "Artinya 'Hari ini semuanya setengah harga'.",
              "Artinya 'Sekarang sedang mencari pekerja paruh waktu'.",
              "Artinya 'Hari ini tokonya tutup/libur'.",
              "Artinya 'Sekarang tokonya sedang buka'."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: 「本日休業[ほんじつきゅうぎょう]」 berarti hari ini libur/tutup, dijelaskan dengan 「今日[きょう]は店[みせ]が休[やす]みだという意味[いみ]ですよ」.",
            explain: "Istilah papan tanda toko Bab 33: 「本日休業[ほんじつきゅうぎょう]」 (libur hari ini) vs 「営業中[えいぎょうちゅう]」 (sedang buka) vs 「募集中[ぼしゅうちゅう]」 (sedang merekrut) vs 「割引[わりびき]」 (diskon).",
            optionExplains: [
              "A salah: Itu arti dari 「半額[はんがく]」 atau 「～割引[わりびき]」, bukan 「本日休業[ほんじつきゅうぎょう]」.",
              "B salah: Itu arti dari 「アルバイト募集中[ぼしゅうちゅう]」.",
              "C benar: Tepat menjelaskan kosakata tanda 「本日休業[ほんじつきゅうぎょう]」.",
              "D salah: Itu arti dari 「営業中[えいぎょうちゅう]」."
            ]
          },
          {
            id: "ch33_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Pengawas pabrik memberikan instruksi keselamatan kerja sebelum mesin dioperasikan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "いいか、今[いま]から 機械[きかい]を 動[うご]かすぞ。動[うご]いて いる 間[あいだ]は 絶対[ぜったい]に 手[て]を 入[い]れるな！ 危[あぶ]ない ことが あったら、すぐ あの 赤[あか]い ボタンを 押[お]せ！",
                id: "Perhatikan, mulai sekarang kita jalankan mesinnya. Selama bergerak, sekali-kali jangan masukkan tangan! Kalau ada bahaya, langsung tekan tombol merah itu!"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、わかりました。",
                id: "Baik, dimengerti."
              }
            ],
            prompt: "作業[さぎょう]する 人[ひと]は 危[あぶ]ない とき、どう しなければ なりませんか。",
            promptId: "Saat terjadi bahaya, apa yang harus dilakukan oleh pekerja?",
            options: [
              "機械[きかい]の 中[なか]に 手[て]を 入[い]れて 止[と]めます。",
              "すぐ 赤[あか]い ボタンを 押[お]します。",
              "何[なに]も 押[お]さないで、外[そと]へ 逃[に]げます。",
              "青[あお]い ボタンを 押[お]して 機械[きかい]を 速[はや]く 動[うご]かします。"
            ],
            optionsRomaji: [
              "Kikai no naka ni te o irete tomemasu.",
              "Sugu akai botan o oshimasu.",
              "Nanimo osanaide, soto e nigemasu.",
              "Aoi botan o oshite kikai o hayaku ugokashimasu."
            ],
            optionsId: [
              "Memasukkan tangan ke dalam mesin lalu menghentikannya.",
              "Segera menekan tombol merah.",
              "Kabur keluar tanpa menekan apa pun.",
              "Menekan tombol biru untuk mempercepat mesin."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Saat bahaya, instruktur memberi bentuk perintah 「すぐあの赤[あか]いボタンを押[お]せ！」 (segera tekan tombol merah itu).",
            explain: "Perhatikan perbedaan larangan 「手[て]を入[い]れるな」 (jangan masukkan tangan) dan perintah darurat 「赤[あか]いボタンを押[お]せ」 (tekan tombol merah).",
            optionExplains: [
              "A salah: Memasukkan tangan saat mesin bergerak justru dilarang keras (入[い]れるな).",
              "B benar: Sesuai persis dengan bentuk perintah 「押[お]せ！」.",
              "C salah: Tidak diperintahkan kabur tanpa menekan tombol darurat.",
              "D salah: Tombolnya berwarna merah, bukan biru."
            ]
          },
          {
            id: "ch33_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Dua mahasiswa mengecek aturan benda yang boleh dan dilarang dibawa saat ujian minggu depan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "リンさん、さっき 山田[やまだ]先生[せんせい]が 何[なに]か 言[い]って いましたか。",
                id: "Rin, barusan apakah Pak Guru Yamada mengatakan sesuatu?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい。「来週[らいしゅう]の テストでは 辞書[じしょ]を 使[つか]うな。ただ、ペンと 消[け]しゴムは 忘[わす]れるな」と 言[い]って いましたよ。",
                id: "Ya. Beliau berkata, 'Pada ujian minggu depan jangan gunakan kamus. Namun, jangan lupa pulpen dan penghapus'."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "えっ、電子辞書[でんしじしょ]も だめですか。",
                id: "Eh, kamus elektronik juga tidak boleh?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、「すべての 辞書[じしょ]は 使用禁止[しようきんし]だ」と 黒板[こくばん]に も 書[か]いて ありました。",
                id: "Ya, di papan tulis juga tertulis 'Semua kamus dilarang digunakan'."
              }
            ],
            prompt: "来週[らいしゅう]の テストで 使[つか]っても いい ものは どれですか。",
            promptId: "Benda manakah yang boleh digunakan saat ujian minggu depan?",
            options: [
              "紙[かみ]の 辞書[じしょ]と 電子辞書[でんしじしょ]",
              "電子辞書[でんしじしょ]と ペン",
              "教科書[きょうかしょ]と 消[け]しゴム",
              "ペンと 消[け]しゴム"
            ],
            optionsRomaji: [
              "Kami no jisho to denshi jisho",
              "Denshi jisho to pen",
              "Kyoukasho to keshigomu",
              "Pen to keshigomu"
            ],
            optionsId: [
              "Kamus kertas dan kamus elektronik",
              "Kamus elektronik dan pulpen",
              "Buku pelajaran dan penghapus",
              "Pulpen dan penghapus"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Semua jenis kamus dilarang (辞書[じしょ]を使[つか]うな / 使用禁止[しようきんし]), sedangkan pulpen dan penghapus tidak boleh dilupakan (忘[わす]れるな).",
            explain: "Perhatikan dua bentuk larangan 「～な」 yang maknanya berlawanan secara praktis: 「辞書[じしょ]を使[つか]うな」 (larangan memakai kamus) dan 「ペンと消[け]しゴムは忘[わす]れるな」 (perintah agar membawa pulpen dan penghapus).",
            optionExplains: [
              "A salah: Semua kamus dilarang keras (すべての辞書[じしょ]は使用禁止[しようきんし]だ).",
              "B salah: Kamus elektronik juga termasuk yang dilarang.",
              "C salah: Buku pelajaran tidak disebut diperbolehkan.",
              "D benar: Hanya pulpen dan penghapus yang diminta untuk dibawa dan digunakan."
            ]
          },
          {
            id: "ch33_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di kantor, seorang karyawan menyampaikan pesan telepon berantai mengenai perubahan ruang rapat.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "高橋[たかはし]さん、林[はやし]さんから さっき 電話[でんわ]が あって、「今日[きょう]の 会議[かいぎ]は 3階[さんがい]の 第[だい]二[に]会議室[かいぎしつ]に なったと みんなに 伝[つた]えて ほしい」と 言[い]って いました。",
                id: "Takahashi, barusan ada telepon dari Hayashi. Dia bilang ingin kamu menyampaikan kepada semua orang bahwa rapat hari ini pindah ke Ruang Rapat 2 di lantai 3."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わかりました。元[もと]の 4階[よんかい]の 部屋[へや]は 使[つか]えないんですね。すぐ チームに 連絡[れんらく]します。",
                id: "Dimengerti. Ruang lantai 4 yang semula tidak bisa dipakai ya. Saya langsung kabari tim."
              }
            ],
            prompt: "林[はやし]さんの メッセージの 内容[ないよう]は どれですか。",
            promptId: "Manakah isi pesan dari Hayashi?",
            options: [
              "今日[きょう]の 会議[かいぎ]の 場所[ばしょ]が 3階[さんがい]の 第[だい]二[に]会議室[かいぎしつ]に 変[か]わった ことを みんなに 伝[つた]えて ほしい。",
              "4階[よんかい]の 部屋[へや]で 会議[かいぎ]を 始[はじ]めるから、すぐ 集[あつ]まって ほしい。",
              "今日[きょう]の 会議[かいぎ]は 中止[ちゅうし]に なったので、3階[さんがい]へ 行[い]くな。",
              "高橋[たかはし]さんだけで 3階[さんがい]の 部屋[へや]を 掃除[そうじ]して ほしい。"
            ],
            optionsRomaji: [
              "Kyou no kaigi no basho ga sangai no daini kaigishitsu ni kawatta koto o minna ni tsutaete hoshii.",
              "Yonkai no heya de kaigi o hajimeru kara, sugu atsumatte hoshii.",
              "Kyou no kaigi wa chuushi ni natta node, sangai e ikuna.",
              "Takahashi-san dake de sangai no heya o soujishite hoshii."
            ],
            optionsId: [
              "Ingin agar perubahan tempat rapat hari ini ke Ruang Rapat 2 lantai 3 disampaikan kepada semua orang.",
              "Ingin semuanya segera berkumpul karena rapat dimulai di ruangan lantai 4.",
              "Karena rapat hari ini dibatalkan, jangan pergi ke lantai 3.",
              "Ingin Takahashi sendirian membersihkan ruangan di lantai 3."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Pesan Hayashi via kutipan 「～と言[い]っていました」 meminta agar perubahan lokasi ke Ruang Rapat 2 lantai 3 diinformasikan ke seluruh tim.",
            explain: "Dalam kutipan bertingkat (「～になったと伝[つた]えてほしい」と言[い]っていました), tangkap inti perubahan faktualnya (3階[かい]の第[だい]2会議室[かいぎしつ]になった) dan siapa sasarannya (みんな).",
            optionExplains: [
              "A benar: Mengutip persis isi permintaan pesan Hayashi.",
              "B salah: Lantai 4 adalah ruangan lama yang tidak digunakan.",
              "C salah: Rapat tidak dibatalkan, hanya pindah ruangan.",
              "D salah: Tidak ada perintah membersihkan ruangan."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["34"] = {
    bab: 34,
    title: "聴解[ちょうかい] Bab 34 — Mengikuti Panduan (～とおりに), Setelah (～あとで), & Tanpa (～ないで)",
    grammarFocus: "V-た / N の + とおりに / V-た / N の + あとで / V-て / V-ないで",
    questions: [
      {
        id: "ch34_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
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
        quickAnswer: "Jawaban D: Untuk menyatakan cara minum kopi hitam tanpa campuran, gunakan pola Bab 34 「V-ないで」 → 「何[なに]も入[い]れないで飲[の]みます」.",
        explain: "Pola 「V1-ないで V2」 menyatakan melakukan V2 tanpa melakukan V1 sebagai keadaan yang menyertai (cara melakukan). 「何[なに]も入[い]れないで飲[の]みます」 berarti minum tanpa menambahkan apa pun.",
        optionExplains: [
          "A salah: Meminta banyak gula dan susu bertentangan dengan kesukaan kopi hitam.",
          "B salah: Memasukkan gula berarti bukan kopi hitam murni.",
          "C salah: Meminta membuat kopi sesuai buku petunjuk tidak alami dalam konteks penawaran gula dan susu.",
          "D benar: Tepat menyatakan cara minum kopi hitam memakai pola 「入[い]れないで飲[の]みます」."
        ]
      },
      {
        id: "ch34_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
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
        quickAnswer: "Jawaban B: Karena ia sudah melipat dua (折[お]りました), langkah tepat berikutnya adalah melipat sudut ke arah tengah (半分[はんぶん]に折[お]ったあとで、角[かど]を真[ま]ん中[なか]に向[む]かって折[お]ります).",
        explain: "Perhatikan urutan langkah dengan 「V-た形[けい] + あとで」: (1) lipat dua sesuai garis merah (線[せん]のとおりに) — sudah selesai, (2) lipat sudut ke tengah — langkah SEKARANG, (3) potong bagian atas — setelah langkah kedua (そのあとで).",
        optionExplains: [
          "A salah: Melipat dua mengikuti garis merah sudah selesai dilakukan (先生[せんせい]、折[お]りました).",
          "B benar: Merupakan langkah tepat setelah melipat dua sebelum menggunting.",
          "C salah: Memotong bagian atas baru dilakukan setelah melipat sudut (そのあとで).",
          "D salah: Guru jelas melarang memotong sebelum selesai melipat (まだ切[き]らないでください)."
        ]
      },
      {
        id: "ch34_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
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
        quickAnswer: "Jawaban C: Perempuan itu memilih beristirahat di rumah alih-alih pergi keluar (どこへも行[い]かないで家[いえ]でゆっくり休[やす]みます).",
        explain: "Pola Bab 34 「V1-ないで V2」 di sini bermakna memilih melakukan V2 alih-alih V1. Jangan tertukar pembicara: membersihkan kamar lalu menonton film (掃除[そうじ]したあとで) adalah rencana si laki-laki.",
        optionExplains: [
          "A salah: Membersihkan kamar lalu menonton film adalah rencana pembicara laki-laki, bukan perempuan.",
          "B salah: Berbelanja bersama teman tidak disebutkan di dalam dialog.",
          "C benar: Sesuai ucapan perempuan tersebut: 「どこへも行[い]かないで家[いえ]でゆっくり休[やす]みます」.",
          "D salah: Hari Minggu adalah hari libur; tidak disebutkan bekerja lalu pergi keluar."
        ]
      },
      {
        id: "ch34_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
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
        quickAnswer: "Jawaban A: Sekrup bersisa karena suami merakit rak buku tanpa melihat buku petunjuk (説明書[せつめいしょ]を見[み]ないで組[く]み立[た]てたら) sehingga papannya terbalik.",
        explain: "Dialog ini mengontraskan dua pola Bab 34: melakukan sesuatu tanpa panduan (説明書[せつめいしょ]を見[み]ないで組[く]み立[た]てる) versus mengikuti panduan persis (図[ず]のとおりに / 説明書[せつめいしょ]のとおりに).",
        optionExplains: [
          "A benar: Diungkapkan jelas pada kalimat pertama bahwa ia merakit tanpa melihat buku petunjuk.",
          "B salah: Bukan kelebihan dari toko; papannya terpasang terbalik sehingga sekrup tersisa.",
          "C salah: Diagram tidak salah; suaminya saja yang belum mengikutinya.",
          "D salah: Yang merakit dan salah pasang papan adalah suami, bukan istri."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 34 (Sesi 2): Ikuti Panduan Masak, Rakit Alat & Urutan Kerja",
        grammarFocus: "V-た / N の + とおりに / V-た / N の + あとで / V-て / V-ないで",
        questions: [
          {
            id: "ch34_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di ruang fotokopi kantor, staf baru bertanya cara memasukkan kertas ke mesin fotokopi.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、コピー機[き]の 紙[かみ]の 入[い]れ方[かた]が わからないんですが…。",
                id: "Permisi, saya tidak tahu cara memasukkan kertas ke mesin fotokopi..."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan oleh perempuan itu?",
            options: [
              "紙[かみ]を 入[い]れないで、そのまま コピーして ください。",
              "機械[きかい]の 上[うえ]の 図[ず]の とおりに 入[い]れれば いいですよ。",
              "コピーした あとで、紙[かみ]を 買[か]いに 行[い]きましょう。",
              "昨日[きのう] わたしが 教[おし]えなかった とおりに やって ください。"
            ],
            optionsRomaji: [
              "Kami o irenaide, sonomama kopiishite kudasai.",
              "Kikai no ue no zu no toori ni irereba ii desu yo.",
              "Kopiishita ato de, kami o kai ni ikimashou.",
              "Kinou watashi ga oshienakatta toori ni yatte kudasai."
            ],
            optionsId: [
              "Jangan masukkan kertas, langsung fotokopi saja begitu.",
              "Masukkan saja persis seperti diagram yang ada di atas mesin.",
              "Setelah memfotokopi, ayo pergi membeli kertas.",
              "Lakukan sesuai yang kemarin tidak saya ajarkan."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Mengarahkan agar mengikuti diagram panduan dengan pola 「N の + とおりに」 (図[ず]のとおりに入[い]れればいいですよ).",
            explain: "Pola 「[Kata Benda] の + とおりに」 (sesuai/persis seperti...) sangat sering dipakai di tempat kerja untuk merujuk buku petunjuk atau diagram (説明書[せつめいしょ]のとおりに / 図[ず]のとおりに).",
            optionExplains: [
              "A salah: Mesin tidak bisa memfotokopi jika kertasnya tidak dimasukkan.",
              "B benar: Mengarahkan cara memasukkan kertas dengan merujuk diagram di mesin.",
              "C salah: Tidak menjawab pertanyaan cara memasukkan kertas.",
              "D salah: 「教[おし]えなかったとおりに」 secara logika dan tata bahasa janggal."
            ]
          },
          {
            id: "ch34_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Senior menjelaskan urutan tugas penutup hari kepada staf baru sebelum pulang kantor.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今日[きょう] 帰[かえ]る 前[まえ]に、この レポートを 部長[ぶちょう]に 出[だ]して ください。",
                id: "Hari ini sebelum pulang, tolong serahkan laporan ini kepada Kepala Bagian."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい。そのまま 出[だ]しても いいですか。",
                id: "Baik. Bolehkah langsung diserahkan begitu saja?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいえ、出[だ]す 前[まえ]に 漢字[かんじ]の 間違[まちが]いを 直[なお]して ください。そして、部長[ぶちょう]に 出[だ]した あとで、パソコンの 電源[でんげん]を 消[け]して 帰[かえ]って くださいね。",
                id: "Jangan, sebelum diserahkan tolong perbaiki kesalahan Kanjinya. Lalu, setelah menyerahkan ke Kepala Bagian, matikan daya komputer baru pulang ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わかりました。机[つくえ]の 鍵[かぎ]も 閉[し]めますか。",
                id: "Mengerti. Apakah laci meja juga dikunci?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ええ、パソコンを 消[け]してから 閉[し]めて ください。",
                id: "Ya, setelah mematikan komputer barulah kunci mejanya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は レポートを 出[だ]した あとで、まず 何[なに]を しますか。",
            promptId: "Setelah menyerahkan laporan, apa hal pertama yang dilakukan laki-laki itu?",
            options: [
              "レポートの 漢字[かんじ]の 間違[まちが]いを 直[なお]します。",
              "すぐ 机[つくえ]の 鍵[かぎ]を 閉[し]めて 家[いえ]へ 帰[かえ]ります。",
              "パソコンの 電源[でんげん]を 消[け]します。",
              "部長[ぶちょう]と 一緒[いっしょ]に レポートを 印刷[いんさつ]します。"
            ],
            optionsRomaji: [
              "Repooto no kanji no machigai o naoshimasu.",
              "Sugu tsukue no kagi o shimete ie e kaerimasu.",
              "Pasokon no dengen o keshimasu.",
              "Buchou to issho ni repooto o insatsushimasu."
            ],
            optionsId: [
              "Memperbaiki kesalahan Kanji di laporan.",
              "Langsung mengunci meja dan pulang ke rumah.",
              "Mematikan daya komputer.",
              "Mencetak laporan bersama Kepala Bagian."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Urutan lengkapnya: perbaiki Kanji → serahkan laporan → matikan komputer (出[だ]したあとで、パソコンの電源[でんげん]を消[け]して) → kunci meja → pulang.",
            explain: "Perhatikan penanda urutan 「～前[まえ]に」「～あとで」「～てから」. Titik tanya adalah tepat setelah menyerahkan laporan (出[だ]したあとで、まず), yaitu mematikan daya komputer.",
            optionExplains: [
              "A salah: Memperbaiki Kanji dilakukan SEBELUM laporan diserahkan.",
              "B salah: Mengunci meja dilakukan SETELAH mematikan komputer.",
              "C benar: Tepat sesuai instruksi 「部長[ぶちょう]に出[だ]したあとで、パソコンの電源[でんげん]を消[け]して」.",
              "D salah: Mencetak bersama Kepala Bagian tidak disebutkan."
            ]
          },
          {
            id: "ch34_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Seorang koki mengajari pegawai magang cara memasak oyakodon di dapur restoran.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "まず、玉[たま]ねぎを 切[き]って なべに 入[い]れます。水[みず]を 入[い]れないで、調味料[ちょうみりょう]と 鶏肉[とりにく]を 乗[の]せて ください。",
                id: "Pertama, potong bawang bombai dan masukkan ke panci. Tanpa memasukkan air, taruh bumbu dan daging ayam di atasnya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "それから 強火[つよび]に かけますか。",
                id: "Setelah itu ditaruh di atas api besar?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "いいえ、中火[ちゅうび]に かけて 5分[ごふん] 煮[に]ます。よく 煮[に]えた あとで、卵[たまご]を 2個[にこ] 入[い]れて くださいね。",
                id: "Jangan, taruh di api sedang lalu rebus 5 menit. Setelah matang rebusannya, masukkan 2 butir telur ya."
              }
            ],
            prompt: "この 料理[りょうり]の 正[ただ]しい 作[つく]り方[かた]は どれですか。",
            promptId: "Manakah cara memasak yang benar untuk hidangan ini?",
            options: [
              "水[みず]は 入[い]れずに 中火[ちゅうび]で 煮[に]た あとで、卵[たまご]を 入[い]れる。",
              "水[みず]を たっぷり 入[い]れて、強火[つよび]で 5分[ごふん] 煮[に]る。",
              "卵[たまご]を 先[さき]に 入[い]れてから、玉[たま]ねぎと 鶏肉[とりにく]を 切[き]る。",
              "調味料[ちょうみりょう]を 使[つか]わないで、玉[たま]ねぎだけ 煮[に]る。"
            ],
            optionsRomaji: [
              "Mizu wa irezu ni chuubi de nita ato de, tamago o ireru.",
              "Mizu o tappuri irete, tsuyobi de gofun niru.",
              "Tamago o saki ni irete kara, tamanegi to toriniku o kiru.",
              "Choumiryou o tsukawanaide, tamanegi dake niru."
            ],
            optionsId: [
              "Tanpa memasukkan air, rebus dengan api sedang lalu masukkan telur.",
              "Masukkan banyak air, lalu rebus 5 menit dengan api besar.",
              "Masukkan telur lebih dulu, baru potong bawang bombai dan ayam.",
              "Tanpa memakai bumbu, rebus bawang bombai saja."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Merangkum tepat instruksi koki: tanpa air (水[みず]を入[い]れないで), api sedang (中火[ちゅうび]), dan telur dimasukkan setelah matang (よく煮[に]えたあとで、卵[たまご]を2個[ごこ]).",
            explain: "Soal ini menguji pemahaman gabungan pola 「V-ないで」 (tanpa menambah air) dan 「V-た + あとで」 (setelah matang baru masukkan telur).",
            optionExplains: [
              "A benar: Semua detail (tanpa air, api sedang, urutan telur) sesuai instruksi koki.",
              "B salah: Koki melarang memasukkan air dan menolak api besar.",
              "C salah: Telur dimasukkan paling akhir setelah direbus 5 menit.",
              "D salah: Bumbu dan daging ayam wajib diletakkan di atas bawang."
            ]
          },
          {
            id: "ch34_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua teman membicarakan perubahan kebiasaan minum sebelum tidur agar bisa tidur nyenyak.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ゆうべは よく 寝[ね]られましたか。",
                id: "Tadi malam apakah kamu bisa tidur nyenyak?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ。いつもは 夜[よる] コーヒーを 飲[の]んで 寝[ね]るんですが、きのうは コーヒーを 飲[の]まないで、温[あたた]かい ミルクを 飲[の]んで 寝[ね]たんです。そしたら 朝[あさ]まで ぐっすり 眠[ねむ]れました。",
                id: "Ya. Biasanya malam hari saya minum kopi lalu tidur, tapi kemarin saya tidak minum kopi dan malah minum susu hangat sebelum tidur. Hasilnya bisa tidur pulas sampai pagi."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が ゆうべ よく 眠[ねむ]れた 理由[りゆう]は 何[なに]ですか。",
            promptId: "Apa alasan laki-laki itu bisa tidur nyenyak tadi malam?",
            options: [
              "夜[よる] 遅[おそ]くまで コーヒーを 飲[の]んだから。",
              "ミルクを 飲[の]まないで、すぐ 布団[ふとん]に 入[はい]ったから。",
              "コーヒーと ミルクを 両方[りょうほう] 飲[の]んだから。",
              "コーヒーを 飲[の]まずに、温[あたた]かい ミルクを 飲[の]んで 寝[ね]たから。"
            ],
            optionsRomaji: [
              "Yoru osoku made koohii o nonda kara.",
              "Miruku o nomanaide, sugu futon ni haitta kara.",
              "Koohii to miruku o ryouhou nonda kara.",
              "Koohii o nomazu ni, atatakai miruku o nonde neta kara."
            ],
            optionsId: [
              "Karena minum kopi sampai larut malam.",
              "Karena langsung masuk ke futon tanpa minum susu.",
              "Karena minum kopi dan susu sekaligus.",
              "Karena tidur setelah minum susu hangat tanpa minum kopi."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Ia mengganti kebiasaan kopi dengan susu hangat memakai kontras 「コーヒーを飲[の]まないで、温[あたた]かいミルクを飲[の]んで寝[ね]た」.",
            explain: "Perhatikan fungsi 「V1-ないで、V2」 (alih-alih V1, melakukan V2) yang mengontraskan kebiasaan lama dengan tindakan kemarin malam.",
            optionExplains: [
              "A salah: Kemarin malam ia justru tidak minum kopi.",
              "B salah: Ia minum susu hangat sebelum tidur.",
              "C salah: Ia hanya minum susu hangat, tidak minum kopi.",
              "D benar: Merangkum tepat pola 「飲[の]まないで」 (tanpa minum kopi) dan 「飲[の]んで寝[ね]た」 (minum susu lalu tidur)."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 34 (Sesi 3): Tantangan Urutan Langkah & Kondisi Tanpa Aksi",
        grammarFocus: "～とおりに / ～あとで / ～て / ～ないで",
        questions: [
          {
            id: "ch34_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Petugas loket menjelaskan prosedur pengisian formulir pendaftaran dan penempelan foto.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "まず、見本[みほん]の とおりに 黒[くろ]い ペンで 名前[なまえ]と 住所[じゅうしょ]を 書[か]いて ください。赤[あか]い ペンでは 書[か]かないで くださいね。",
                id: "Pertama, tulislah nama dan alamat dengan pulpen hitam persis seperti contoh. Jangan menulis dengan pulpen merah ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい。書[か]いた あとで、写真[しゃしん]を 貼[は]りますか。",
                id: "Baik. Setelah menulis, apakah saya menempelkan fotonya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいえ、写真[しゃしん]は 貼[は]らないで、そのまま 窓口[まどぐち]へ 持[も]って 来[き]て ください。こちらで 貼[は]ります。",
                id: "Tidak, jangan tempelkan fotonya, bawa langsung ke loket begitu saja. Kami yang akan menempelkannya di sini."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なに]を して、窓口[まどぐち]へ 持[も]って 行[い]きますか。",
            promptId: "Apa yang dilakukan laki-laki itu sebelum membawanya ke loket?",
            options: [
              "赤[あか]い ペンで 名前[なまえ]を 書[か]いて、写真[しゃしん]を 貼[は]ります。",
              "黒[くろ]い ペンで 名前[なまえ]を 書[か]いた あとで、自分[じぶん]で 写真[しゃしん]を 貼[は]ります。",
              "何[なに]も 書[か]かないで、見本[みほん]だけ 持[も]って 行[い]きます。",
              "黒[くろ]い ペンで 書[か]いて、写真[しゃしん]は 貼[は]らずに 持[も]って 行[い]きます。"
            ],
            optionsRomaji: [
              "Akai pen de namae o kaite, shashin o harimasu.",
              "Kuroi pen de namae o kaita ato de, jibun de shashin o harimasu.",
              "Nanimo kakanaide, mihon dake motte ikimasu.",
              "Kuroi pen de kaite, shashin wa harazu ni motte ikimasu."
            ],
            optionsId: [
              "Menulis nama dengan pulpen merah lalu menempelkan foto.",
              "Setelah menulis nama dengan pulpen hitam, menempelkan foto sendiri.",
              "Tidak menulis apa pun dan hanya membawa lembar contoh.",
              "Menulis dengan pulpen hitam, lalu membawanya tanpa menempelkan foto."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Ia harus menulis sesuai contoh dengan pulpen hitam (見本[みほん]のとおりに黒[くろ]いペンで書[か]いて), tetapi membawa tanpa menempel foto sendiri (貼[は]らないで).",
            explain: "Waspadai pengecoh pertanyaan kedua: meski laki-laki itu bertanya apakah foto ditempel setelah menulis, petugas menolak dan berkata 「貼[は]らないで、そのまま持[も]って来[き]てください」.",
            optionExplains: [
              "A salah: Pulpen merah dilarang dan foto tidak boleh ditempel sendiri.",
              "B salah: Petugas menegaskan pihak loket yang akan menempelkan foto.",
              "C salah: Nama dan alamat tetap wajib ditulis dengan pulpen hitam.",
              "D benar: Merangkum tepat aksi yang dilakukan (pulpen hitam) dan aksi yang dihindari (tanpa tempel foto)."
            ]
          },
          {
            id: "ch34_s3_2",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di restoran Jepang, seorang tamu bertanya apakah ikan bakar di depannya dimakan langsung atau diberi kecap asin.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この 焼[や]き魚[ざかな]、そのまま 食[た]べても いいですか。しょうゆを 付[つ]けますか。",
                id: "Ikan bakar ini boleh dimakan langsung begitu saja? Atau diberi kecap asin?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan oleh perempuan itu?",
            options: [
              "そのまま 食[た]べないで、少[すこ]し しょうゆを 付[つ]けて 食[た]べて ください。",
              "はい、わたしは しょうゆを 付[つ]けた あとで 買[か]いました。",
              "いいえ、魚[さかな]の とおりに 食[た]べて ください。",
              "ええ、箸[はし]を 使[つか]わないで 焼[や]いて ください。"
            ],
            optionsRomaji: [
              "Sonomama tabenaide, sukoshi shouyu o tsukete tabete kudasai.",
              "Hai, watashi wa shouyu o tsuketa ato de kaimashita.",
              "Iie, sakana no toori ni tabete kudasai.",
              "Ee, hashi o tsukawanaide yaite kudasai."
            ],
            optionsId: [
              "Jangan dimakan begitu saja, cocolkan sedikit kecap asin lalu makanlah.",
              "Ya, saya membelinya setelah memberi kecap asin.",
              "Tidak, makanlah sesuai ikan.",
              "Ya, pangganglah tanpa menggunakan sumpit."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Memakai pasangan kontras Bab 34 「そのまま食[た]べないで、少[すこ]ししょうゆを付[つ]けて食[た]べてください」.",
            explain: "Ketika menyarankan cara makan yang tepat menggantikan cara langsung, pola 「V1-ないで、V2-て ください」 sangat tepat dan natural.",
            optionExplains: [
              "A benar: Menjawab pertanyaan tentang kecap asin dengan jelas dan santun.",
              "B salah: Membicarakan membeli setelah memberi kecap tidak masuk akal.",
              "C salah: 「魚[さかな]のとおりに」 tidak bermakna logis.",
              "D salah: Ikan sudah dibakar dan tidak nyambung dengan pertanyaan."
            ]
          },
          {
            id: "ch34_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Guru kerajinan mengajari murid cara melipat kertas origami tanpa gunting.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "さっき わたしが 折[お]った とおりに、三角[さんかく]に 2回[にかい] 折[お]って ください。",
                id: "Persis seperti yang barusan saya lipat, lipatlah menjadi segitiga sebanyak 2 kali."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "先生[せんせい]、ここを 矢印[やじるし]の とおりに 切[き]りますか。",
                id: "Bu Guru, bagian ini dipotong mengikuti tanda panah?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいえ、はさみは 使[つか]わないで 折[お]って ください。線[せん]の とおりに 折[お]った あとで、角[かど]を 上[うえ]に 上[あ]げます。",
                id: "Jangan, lipatlah tanpa menggunakan gunting. Setelah melipat sesuai garisnya, angkat sudutnya ke atas."
              }
            ],
            prompt: "生徒[せいと]は 先生[せんせい]の 説明[せつめい]の とおりに どう しますか。",
            promptId: "Sesuai penjelasan guru, apa yang harus dilakukan murid?",
            options: [
              "矢印[やじるし]の とおりに はさみで 紙[かみ]を 切[き]ります。",
              "はさみを 使[つか]わないで 線[せん]の とおりに 折[お]った あとで、角[かど]を 上[あ]げます。",
              "四角[しかく]に 2回[にかい] 折[お]ってから、角[かど]を 下[さ]げます。",
              "角[かど]を 上[あ]げた あとで、三角[さんかく]に 折[お]ります。"
            ],
            optionsRomaji: [
              "Yajirushi no toori ni hasami de kami o kirimasu.",
              "Hasami o tsukawanaide sen no toori ni otta ato de, kado o agemasu.",
              "Shikaku ni nikai otte kara, kado o sagemasu.",
              "Kado o ageta ato de, sankaku ni orimasu."
            ],
            optionsId: [
              "Memotong kertas dengan gunting mengikuti tanda panah.",
              "Melipat sesuai garis tanpa menggunakan gunting, lalu mengangkat sudutnya.",
              "Melipat persegi 2 kali baru menurunkan sudutnya.",
              "Melipat menjadi segitiga setelah mengangkat sudutnya."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Guru melarang memakai gunting (はさみは使[つか]わないで), menyuruh melipat sesuai garis (線[せん]のとおりに折[お]ったあとで), lalu mengangkat sudutnya ke atas.",
            explain: "Ketiga struktur Bab 34 muncul berurutan: 「～ないで」 (tanpa gunting), 「～とおりに」 (sesuai garis), dan 「～あとで」 (lalu mengangkat sudut).",
            optionExplains: [
              "A salah: Guru melarang memotong dengan gunting.",
              "B benar: Merangkum tepat larangan gunting, lipatan sesuai garis, dan urutan mengangkat sudut.",
              "C salah: Bentuknya segitiga (三角[さんかく]) bukan persegi, dan sudutnya diangkat bukan diturunkan.",
              "D salah: Urutan terbalik; melipat segitiga dilakukan lebih awal."
            ]
          },
          {
            id: "ch34_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua rekan kerja mengobrol tentang mengapa pria itu kehujanan tadi pagi.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今朝[けさ]、駅[えき]まで 走[はし]ったのに 傘[かさ]を 忘[わす]れて 濡[ぬ]れて しまいました。",
                id: "Tadi pagi, padahal sudah lari ke stasiun tapi saya lupa bawa payung sehingga kehujanan."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "朝[あさ]、天気予報[てんきよほう]を 見[み]ないで 家[いえ]を 出[で]たんですか。",
                id: "Pagi tadi apakah kamu keluar rumah tanpa melihat prakiraan cuaca?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ええ、起[お]きた あとで すぐ 着替[きが]えて 飛[と]び出[だ]したんです。明日[あした]からは 出[で]かける 前[まえ]に 必[かなら]ず 予報[よほう]を 見[み]て、傘[かさ]を 持[も]って 出[で]ます。",
                id: "Ya, setelah bangun saya langsung ganti baju dan bergegas keluar. Mulai besok, sebelum pergi saya pasti lihat prakiraan cuaca dan keluar membawa payung."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が 濡[ぬ]れて しまった 一番[いちばん]の 原因[げんいん]は 何[なに]ですか。",
            promptId: "Apa penyebab utama laki-laki itu kehujanan?",
            options: [
              "傘[かさ]を 差[さ]して 駅[えき]まで 走[はし]ったから。",
              "天気予報[てんきよほう]を 見[み]た あとで、傘[かさ]を 置[お]いて 行[い]ったから。",
              "天気予報[てんきよほう]を 見[み]ないで 急[いそ]いで 家[いえ]を 出[で]たから。",
              "着替[きが]えないで 電車[でんしゃ]に 乗[の]ったから。"
            ],
            optionsRomaji: [
              "Kasa o sashite eki made hashitta kara.",
              "Tenki yohou o mita ato de, kasa o oite itta kara.",
              "Tenki yohou o minaide isoide ie o deta kara.",
              "Kigaenaide densha ni notta kara."
            ],
            optionsId: [
              "Karena berlari ke stasiun sambil membuka payung.",
              "Karena meninggalkan payung setelah melihat prakiraan cuaca.",
              "Karena buru-buru keluar rumah tanpa melihat prakiraan cuaca.",
              "Karena naik kereta tanpa berganti pakaian."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Pria itu mengakui keluar terburu-buru tanpa mengecek prakiraan cuaca (見[み]ないで家[いえ]を出[で]た) sehingga lupa membawa payung.",
            explain: "Dialog ini mengontraskan penyebab kegagalan pagi ini (見[み]ないで飛[と]び出[だ]した) dengan perbaikan kebiasaan mulai besok (見[み]て、傘[かさ]を持[も]って出[で]ます).",
            optionExplains: [
              "A salah: Ia lupa membawa payung, jadi tidak membuka payung.",
              "B salah: Ia sama sekali belum melihat prakiraan cuaca pagi tadi.",
              "C benar: Tepat menangkap sebab utama sesuai 「見[み]ないで…飛[と]び出[だ]した」.",
              "D salah: Ia sudah berganti pakaian setelah bangun (起[お]きたあとですぐ着替[きが]えて)."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["35"] = {
    bab: 35,
    title: "聴解[ちょうかい] Bab 35 — Kondisi (～ば), Rekomendasi Topik (～なら), & Semakin (～ば～ほど)",
    grammarFocus: "V-ば / KS-いければ / N なら / ～ば～ほど / Kata Tanya + V-ばいいですか",
    questions: [
      {
        id: "ch35_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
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
          "C salah: Kalimat 「高[たか]ければ高[たか]いほど安[やす]い」 (semakin mahal semakin murah) tidak masuk akal.",
          "D salah: Tidak menjawab pertanyaan rekomendasi toko sama sekali."
        ]
      },
      {
        id: "ch35_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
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
        quickAnswer: "Jawaban A: Petugas mengarahkan agar ia membawa formulir ke resepsionis lantai 2 (2階[かい]の受付[うけつけ]へ持[も]って行[い]けば) dan menunjukkan kartu identitas (身分証明書[みぶんしょうめいしょ]).",
        explain: "Pola Bab 35 「Kata Tanya + V-ばいいですか」 (どうすればいいですか / どこへ出[だ]せばいいですか) dipakai untuk meminta petunjuk praktis, lalu dijawab dengan kondisi kausal 「持[も]って行[い]けば…作[つく]ってもらえます」.",
        optionExplains: [
          "A benar: Menggabungkan lokasi 「2階[かい]の受付[うけつけ]」 dan dua benda yang harus dibawa/ditunjukkan yaitu formulir dan kartu identitas.",
          "B salah: Bukan ke pintu masuk lantai 1, melainkan ke resepsionis lantai 2.",
          "C salah: Ia baru akan membuat kartu perpustakaan, bukan mengembalikannya.",
          "D salah: Formulir nama dan alamat sudah selesai ia tulis di tempat (はい、書[か]きました)."
        ]
      },
      {
        id: "ch35_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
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
        quickAnswer: "Jawaban D: Perempuan itu menyarankan pemesanan dilakukan secepat mungkin (予約[よやく]は早[はや]ければ早[はや]いほどいい) karena hotel populer cepat penuh.",
        explain: "Pola Bab 35 「～ば～ほど」 (早[はや]ければ早[はや]いほどいい = semakin cepat semakin baik) menjadi poin utama nasihat perempuan tersebut. Perhatikan juga bentuk khusus 「いい → よければ」 di kalimat terakhir.",
        optionExplains: [
          "A salah: Ia tidak menyarankan menunggu prakiraan cuaca sebelum memesan.",
          "B salah: Hotel yang jauh dari stasiun tidak dibahas; justru laki-laki mencari yang dekat stasiun.",
          "C salah: Perbandingan harga dan luas kamar tidak disebutkan dalam percakapan.",
          "D benar: Merangkum langsung pernyataan 「人気[にんき]のホテルはすぐいっぱいになりますから、予約[よやく]は早[はや]ければ早[はや]いほどいいですよ」."
        ]
      },
      {
        id: "ch35_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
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
        quickAnswer: "Jawaban C: Guru menekankan tidak perlu durasi panjang; meski 15 menit sehari, semakin rutin didengar setiap hari telinga makin terbiasa (毎日[まいにち]聞[き]けば聞[き]くほど耳[みみ]が慣[な]れて来[き]ます).",
        explain: "Pola 「V-ば + V-辞書形[じしょけい] + ほど」 (聞[き]けば聞[き]くほど = semakin didengar, semakin...) menunjukkan efek berbanding lurus dari latihan rutin singkat setiap hari.",
        optionExplains: [
          "A salah: Guru menyarankan latihan harian meski singkat (15 menit), bukan menumpuk 3 jam di akhir pekan.",
          "B salah: Guru tidak menyuruh memprioritaskan tata bahasa terlebih dahulu.",
          "C benar: Tepat menangkap inti saran guru: 「長[なが]い時間[じかん]じゃなくていい」「毎日[まいにち]聞[き]けば聞[き]くほど耳[みみ]が慣[な]れて来[き]ます」.",
          "D salah: Guru tidak melarang mendengar di kereta; justru siswa itu sendiri yang berinisiatif mendengarkan berita di kereta."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 35 (Sesi 2): Syarat Layanan, Rekomendasi & Cara Pakai Alat",
        grammarFocus: "V-ば / KS-いければ / N なら / ～ば～ほど / Kata Tanya + V-ばいいですか",
        questions: [
          {
            id: "ch35_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang rekan kerja ingin mengirim paket ke luar negeri dan menanyakan prosedurnya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "海外[かいがい]へ 荷物[にもつ]を 送[おく]りたいんですが、どう すれば いいですか。",
                id: "Saya ingin mengirim barang ke luar negeri, bagaimana caranya ya?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa jawaban yang tepat dari laki-laki itu?",
            options: [
              "海外[かいがい]なら、先週[せんしゅう] 送[おく]りましたよ。",
              "荷物[にもつ]を 運[はこ]べば 運[はこ]ぶほど 高[たか]く なりません。",
              "郵便局[ゆうびんきょく]へ 持[も]って 行[い]って、特別[とくべつ]な 用紙[ようし]に 書[か]けば 送[おく]れますよ。",
              "いいえ、郵便局[ゆうびんきょく]が 閉[し]まらなければ いいですよ。"
            ],
            optionsRomaji: [
              "Kaigai nara, senshuu okurimashita yo.",
              "Nimotsu o hakobeba hakobu hodo takaku narimasen.",
              "Yuubinkyoku e motte itte, tokubetsuna youshi ni kakeba okuremasu yo.",
              "Iie, yuubinkyoku ga shimaranakereba ii desu yo."
            ],
            optionsId: [
              "Kalau ke luar negeri, minggu lalu saya sudah mengirim.",
              "Semakin banyak membawa barang semakin tidak mahal.",
              "Kalau dibawa ke kantor pos lalu ditulis di formulir khusus, bisa dikirim kok.",
              "Tidak, asal kantor posnya tidak tutup tidak apa-apa."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Pertanyaan prosedur 「どうすればいいですか」 dijawab tepat dengan syarat bentuk kondisional 「書[か]けば送[おく]れますよ」.",
            explain: "Pola 「[Kata Tanya] + V-ばいいですか」 selalu meminta petunjuk langkah/syarat, sehingga paling tepat dijawab dengan 「V-ば + hasil/kemampuan」.",
            optionExplains: [
              "A salah: Hanya menceritakan pengalaman pribadi minggu lalu, bukan cara mengirim.",
              "B salah: Pernyataan yang tidak logis dan tidak menjawab prosedur.",
              "C benar: Memberi langkah konkret memakai bentuk kondisional 「書[か]けば送[おく]れます」.",
              "D salah: Menjawab dengan 「いいえ」 tidak sesuai untuk pertanyaan 「どうすればいいですか」."
            ]
          },
          {
            id: "ch35_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Resepsionis gedung menjelaskan syarat dan langkah peminjaman ruang rapat di lantai atas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "屋上[おくじょう]の 会議室[かいぎしつ]を 使[つか]いたいんですが、何[なに]が 必要[ひつよう]ですか。",
                id: "Saya ingin memakai ruang rapat di atap gedung, apa saja yang diperlukan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "使[つか]う 1週間[いっしゅうかん] 前[まえ]までに、総務部[そうむぶ]の 許可[きょか]を もらわなければ なりません。",
                id: "Paling lambat 1 minggu sebelum dipakai, harus mendapat izin dari Bagian Umum."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "どう すれば 許可[きょか]が もらえますか。",
                id: "Bagaimana caranya agar bisa mendapat izin?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "社内[しゃない]サイトの 申請書[しんせいしょ]に 名前[なまえ]と 目的[もくてき]を 入力[にゅうりょく]して 送[おく]れば 大丈夫[だいじょうぶ]です。当日[とうじつ]の 鍵[かぎ]なら、朝[あさ] 受付[うけつけ]で 借[か]りられますよ。",
                id: "Cukup isi nama dan tujuan di formulir pengajuan situs internal lalu kirim, itu sudah cukup. Kalau kuncinya di hari H, bisa dipinjam di resepsionis pagi hari."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 許可[きょか]を もらうために、まず 何[なに]を すれば いいですか。",
            promptId: "Untuk mendapatkan izin, apa yang harus dilakukan laki-laki itu terlebih dahulu?",
            options: [
              "社内[しゃない]サイトの 申請書[しんせいしょ]に 入力[にゅうりょく]して 送[おく]ります。",
              "朝[あさ] 早[はや]く 受付[うけつけ]で 鍵[かぎ]を 借[か]ります。",
              "直接[ちょくせつ] 屋上[おくじょう]へ 行[い]って 会議室[かいぎしつ]を 開[あ]けます。",
              "1週間[いっしゅうかん] 後[ご]に 総務部[そうむぶ]へ 電話[でんわ]を かけます。"
            ],
            optionsRomaji: [
              "Shanai saito no shinseisho ni nyuuryokushite okurimasu.",
              "Asa hayaku uketsuke de kagi o karimasu.",
              "Chokusetsu okujou e itte kaigishitsu o akemasu.",
              "Isshuukan go ni soumubu e denwa o kakemasu."
            ],
            optionsId: [
              "Mengisi dan mengirim formulir pengajuan di situs internal perusahaan.",
              "Meminjam kunci di resepsionis pagi-pagi pada hari H.",
              "Langsung naik ke atap dan membuka ruang rapat.",
              "Menelepon Bagian Umum 1 minggu kemudian."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Untuk mendapat izin, syaratnya mengisi dan mengirim formulir di situs internal (入力[にゅうりょく]して送[おく]れば大丈夫[だいじょうぶ]です); kunci baru dipinjam di hari H.",
            explain: "Dialog ini membedakan syarat untuk izin (mengirim formulir online 1 minggu sebelumnya) dengan topik lanjutan memakai 「なら」 (当日[とうじつ]の鍵[かぎ]なら = kalau soal kunci di hari H).",
            optionExplains: [
              "A benar: Menjelaskan tepat syarat memperoleh izin dari Bagian Umum.",
              "B salah: Meminjam kunci dilakukan pada hari penggunaan (当日[とうじつ]), bukan untuk mengurus izin awal.",
              "C salah: Ruangan tidak bisa dibuka tanpa izin dan kunci dari resepsionis.",
              "D salah: Batas waktunya 1 minggu SEBELUM (前[まえ]までに), bukan 1 minggu sesudahnya lewat telepon."
            ]
          },
          {
            id: "ch35_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Dua teman membicarakan rekomendasi tujuan wisata mendaki santai untuk bulan depan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "来月[らいげつ]の ハイキング、どこへ 行[い]けば いいと 思[おも]いますか。",
                id: "Pendakian santai bulan depan, menurutmu sebaiknya pergi ke mana ya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "自然[しぜん]が 好[す]きなら、北[きた]の 村[むら]が おすすめですよ。10月[じゅうがつ]に 行[い]けば、山[やま]の 葉[は]の 色[いろ]が 赤[あか]く 変[かわ]わって とても きれいです。",
                id: "Kalau suka alam, desa di utara sangat direkomendasikan. Kalau pergi di bulan Oktober, warna daun di gunung berubah merah dan sangat indah."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "交通[こうつう]は 不便[ふべん]じゃ ありませんか。",
                id: "Transportasinya tidak merepotkan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "駅[えき]から バスに 乗[の]れば 30分[さんじゅっぷん]で 着[つ]きますし、朝[あさ] 早[はや]ければ バスも すいて いますよ。",
                id: "Kalau naik bus dari stasiun bisa sampai dalam 30 menit, dan kalau pagi-pagi busnya juga lengang kok."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が 北[きた]の 村[むら]を おすすめする 理由[りゆう]に 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan alasan laki-laki itu merekomendasikan desa di utara?",
            options: [
              "10月[じゅうがつ]に 行[い]けば、珍[めずら]しい 魚[さかな]が 食[た]べられるから。",
              "駅[えき]から 歩[ある]いて 30分[さんじゅっぷん]で 着[つ]くから。",
              "夕方[ゆうがた]の バスなら いつも すいて いるから。",
              "10月[じゅうがつ]なら 美[うつく]しい 紅葉[こうよう]が 見[み]られて、アクセスも 悪[わる]くないから。"
            ],
            optionsRomaji: [
              "Juugatsu ni ikeba, mezurashii sakana ga taberareru kara.",
              "Eki kara aruite sanjuppun de tsuku kara.",
              "Yuugata no basu nara itsumo suite iru kara.",
              "Juugatsu nara utsukushii kouyou ga mirarete, akusesu mo warukunai kara."
            ],
            optionsId: [
              "Karena kalau pergi bulan Oktober bisa makan ikan langka.",
              "Karena jalan kaki dari stasiun sampai dalam 30 menit.",
              "Karena kalau bus sore selalu lengang.",
              "Karena jika bulan Oktober dapat melihat pemandangan daun musim gugur yang indah dan aksesnya tidak buruk."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Ia merekomendasikan desa utara karena warna daun merah di bulan Oktober (10月[つき]に行[い]けば、葉[は]の色[いろ]が変[か]わってきれい) dan bus 30 menit yang lengang di pagi hari.",
            explain: "Perhatikan tiga penggunaan bentuk syarat: 「自然[しぜん]が好[す]きなら」 (topik), 「10月[つき]に行[い]けば」 (pemandangan), dan 「朝[あさ]早[はや]ければ」 (kondisi bus lengang).",
            optionExplains: [
              "A salah: Yang dibahas adalah keindahan daun gunung, bukan ikan langka.",
              "B salah: 30 menit ditempuh dengan naik bus, bukan berjalan kaki.",
              "C salah: Bus yang lengang adalah bus pagi (朝[あさ]早[はや]ければ), bukan sore.",
              "D benar: Merangkum tepat keindahan daun merah Oktober dan kemudahan akses bus."
            ]
          },
          {
            id: "ch35_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua rekan kantor membicarakan penggunaan perangkat lunak baru yang mulai dipakai di kantor.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "新[あたら]しい ソフトの 操作[そうさ] 方法[ほうほう]、難[むずか]しく ありませんか。",
                id: "Cara pengoperasian perangkat lunak baru ini, tidak sulit ya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "初[はじ]めは 困[こま]りましたが、毎日[まいにち] 使[つか]えば 使[つか]うほど 仕事[しごと]が 楽[らく]に なりますよ。わからない ところが あれば、いつでも 聞[き]いて くださいね。",
                id: "Awalnya saya kerepotan, tapi semakin sering dipakai setiap hari pekerjaan menjadi semakin mudah. Kalau ada bagian yang tidak dimengerti, silakan tanya kapan saja."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 新[あたら]しい ソフトに ついて どう 思[おも]って いますか。",
            promptId: "Bagaimana pendapat laki-laki itu mengenai perangkat lunak baru?",
            options: [
              "難[むずか]しすぎて、使[つか]えば 使[つか]うほど 困[こま]って しまう。",
              "使[つか]い続[つづ]ければ 慣[な]れて、仕事[しごと]が どんどん 楽[らく]に なる。",
              "初[はじ]めから 簡単[かんたん]だったので、誰[だれ]にも 聞[き]く 必要[ひつよう]が なかった。",
              "古[ふる]い ソフトの ほうが 設備[せつび]も よくて 楽[らく]だ。"
            ],
            optionsRomaji: [
              "Muzukashisugite, tsukaeba tsukau hodo komatte shimau.",
              "Tsukaitsuzukereba narete, shigoto ga dondon raku ni naru.",
              "Hajime kara kantan datta node, dare ni mo kiku hitsuyou ga nakatta.",
              "Furui sofuto no hou ga setsubi mo yokute raku da."
            ],
            optionsId: [
              "Terlalu sulit, semakin dipakai semakin merepotkan.",
              "Jika terus dipakai akan terbiasa dan pekerjaan makin mudah.",
              "Karena mudah sejak awal, tidak perlu bertanya kepada siapa pun.",
              "Perangkat lunak lama lebih bagus fasilitasnya dan lebih mudah."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Meski awalnya bingung (初[はじ]めは困[こま]りましたが), ia menegaskan semakin sering dipakai pekerjaan semakin ringan (使[つか]えば使[つか]うほど仕事[しごと]が楽[らく]になります).",
            explain: "Pola 「使[つか]えば使[つか]うほど楽[らく]になる」 menunjukkan hubungan positif berbanding lurus antara frekuensi pemakaian dan kemudahan kerja.",
            optionExplains: [
              "A salah: Bertolak belakang dengan makna 「仕事[しごと]が楽[らく]になります」.",
              "B benar: Menangkap tepat perubahan dari kesulitan awal menuju kemudahan melalui penggunaan rutin.",
              "C salah: Ia mengakui awalnya mengalami kesulitan (初[はじ]めは困[こま]りました).",
              "D salah: Perangkat lunak lama tidak dibahas dalam percakapan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 35 (Sesi 3): Tantangan Pengandaian, Topik なら & Perbandingan ば～ほど",
        grammarFocus: "V-ば / KS-いければ / N なら / ～ば～ほど",
        questions: [
          {
            id: "ch35_s3_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor, seorang karyawan silau terkena sinar matahari dan bertanya cara menutup tirai jendela.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "まぶしくて パソコンの 画面[がめん]が 見[み]えにくいんですが、カーテンを 閉[し]めても いいですか。",
                id: "Silau sehingga layar komputer susah dilihat, bolehkah saya menutup tirainya?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa respons yang paling tepat dari perempuan itu?",
            options: [
              "はい、窓[まど]を 開[あ]ければ もっと 暗[くら]く なりますよ。",
              "カーテンなら、洗濯[せんたく]すれば きれいになりますよ。",
              "いいえ、画面[がめん]が 大[おお]きければ 大[おお]きいほど 見[み]えにくいです。",
              "ええ、その 右[みぎ]の ひもを 引[ひ]けば 閉[し]まりますよ。"
            ],
            optionsRomaji: [
              "Hai, mado o akereba motto kuraku narimasu yo.",
              "Kaaten nara, sentakusureba kirei ni narimasu yo.",
              "Iie, gamen ga ookikereba ookii hodo mienikui desu.",
              "Ee, sono migi no himo o hikeba shimarimasu yo."
            ],
            optionsId: [
              "Ya, kalau jendela dibuka akan jadi lebih gelap.",
              "Kalau tirai, dicuci saja akan jadi bersih.",
              "Tidak, semakin besar layar semakin susah terlihat.",
              "Ya, kalau ditarik tali sebelah kanan itu akan menutup kok."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Menyetujui permintaan menutup tirai sekaligus memberi petunjuk cara pakainya dengan 「ひもを引[ひ]けば閉[と]まりますよ」.",
            explain: "Dalam percakapan praktis, izin menutup tirai diikuti penjelasan kondisi mekanis (jika tali kanan ditarik, tirai menutup) menggunakan bentuk ～ば.",
            optionExplains: [
              "A salah: Membuka jendela tidak membuat ruangan lebih gelap.",
              "B salah: Membahas mencuci tirai tidak nyambung dengan masalah silau.",
              "C salah: Bukan alasan penolakan yang logis untuk layar yang silau.",
              "D benar: Menjawab izin secara alami sambil menjelaskan cara menutup tirai."
            ]
          },
          {
            id: "ch35_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang pekerja kantoran bertanya kepada petugas agen perjalanan cara termurah membeli tiket bus malam.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "港[みなと]まで 夜行[やこう]バスで 行[い]きたいんですが、安[やす]く なる 方法[ほうほう]は ありますか。",
                id: "Saya ingin pergi ke pelabuhan naik bus malam, apakah ada cara agar lebih murah?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "学生[がくせい]なら 学生割引[がくせいわりびき]が 使[つか]えます。また、2週間[にしゅうかん] 前[まえ]までに 予約[よやく]すれば、さらに 20パーセント 安[やす]く なります。",
                id: "Kalau mahasiswa bisa memakai diskon pelajar. Selain itu, kalau memesan paling lambat 2 minggu sebelumnya, harganya lebih murah lagi 20 persen."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "社会人[しゃかいじん]でも、早[はや]く 予約[よやく]すれば 安[やす]く なりますか。",
                id: "Meski sudah bekerja, kalau memesan cepat apakah tetap jadi lebih murah?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい、2週間[にしゅうかん] 前[まえ]までの 予約[よやく]なら どなたでも 安[やす]く なります。インターネットで 申[もう]し込[こ]めば 手数料[てすうりょう]も かかりませんよ。",
                id: "Ya, kalau pemesanan paling lambat 2 minggu sebelumnya siapa pun mendapat potongan harga. Kalau mendaftar lewat internet, biaya administrasinya juga gratis."
              }
            ],
            prompt: "社会人[しゃかいじん]の 女[おんな]の 人[ひと]が 一番[いちばん] 安[やす]く チケットを 買[か]うには どう すれば いいですか。",
            promptId: "Agar pekerja kantoran perempuan itu bisa membeli tiket paling murah, apa yang harus dilakukannya?",
            options: [
              "学生証[がくせいしょう]を 見[み]せて 窓口[まどぐち]で 買[か]います。",
              "2週間[にしゅうかん] 前[まえ]までに インターネットで 予約[よやく]します。",
              "出発[しゅっぱつ]の 当日[とうじつ]に 港[みなと]の 受付[うけつけ]で 買[か]います。",
              "旅行社[りょこうしゃ]に 電話[でんわ]して 手数料[てすうりょう]を 払[はら]います。"
            ],
            optionsRomaji: [
              "Gakuseishou o misete madoguchi de kaimasu.",
              "Nishuukan mae made ni intaanetto de yoyakushimasu.",
              "Shuppatsu no toujitsu ni minato no uketsuke de kaimasu.",
              "Ryokousha ni denwashite tesuuryou o haraimasu."
            ],
            optionsId: [
              "Menunjukkan kartu pelajar dan membeli di loket.",
              "Memesan lewat internet paling lambat 2 minggu sebelumnya.",
              "Membeli di resepsionis pelabuhan pada hari keberangkatan.",
              "Menelepon agen perjalanan dan membayar biaya administrasi."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Karena ia sudah bekerja (社会人[しゃかいじん]), ia tidak mendapat diskon mahasiswa, jadi cara termurah adalah memesan 2 minggu sebelumnya (20% lebih murah) lewat internet (bebas biaya admin).",
            explain: "Soal gaya ujian ini menguji penggabungan syarat sesuai profil penanya: profil bukan pelajar menyingkirkan diskon pelajar, lalu menggabungkan syarat waktu (2週間前[しゅうかんまえ]までなら) dan kanal bebas biaya (インターネットで申[もう]し込[こ]めば).",
            optionExplains: [
              "A salah: Penanya adalah pekerja kantoran (社会人[しゃかいじん]), bukan mahasiswa.",
              "B benar: Menggabungkan kedua syarat diskon dan bebas biaya admin untuk umum.",
              "C salah: Membeli di hari H tidak memenuhi syarat pesan 2 minggu sebelumnya.",
              "D salah: Dengan mendaftar via internet ia justru terbebas dari biaya administrasi."
            ]
          },
          {
            id: "ch35_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Utama (ポイント理解[りかい])",
            situation: "Dua teman membandingkan kriteria sewa apartemen antara jarak ke stasiun, luas kamar, dan harga.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "駅[えき]に 近[ちか]い 部屋[へや]を 探[さが]して いますか。",
                id: "Apakah kamu sedang mencari kamar yang dekat dengan stasiun?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ。でも、駅[えき]に 近[ちか]ければ 近[ちか]いほど 家賃[やちん]が 高[たか]く なるし、広[ひろ]い 部屋[へや]なら なおさらです。",
                id: "Ya. Tapi, semakin dekat ke stasiun harga sewanya semakin mahal, apalagi kalau kamarnya luas."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "それなら、少[すこ]し 駅[えき]から 遠[とお]くても 自転車[じてんしゃ]で 10分[じゅっぷん]の 所[ところ]は どうですか。家賃[やちん]が 安[やす]ければ、広[ひろ]い 部屋[へや]に 住[す]めますよ。",
                id: "Kalau begitu, bagaimana dengan tempat yang agak jauh tapi 10 menit naik sepeda dari stasiun? Kalau sewanya murah, kamu bisa tinggal di kamar luas lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "そうですね。自転車[じてんしゃ]で 通[かよ]えるなら、その ほうが いいかもしれません。",
                id: "Betul juga. Kalau bisa pulang-pergi naik sepeda, mungkin itu lebih baik."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どんな 部屋[へや]を 選[えら]びそうですか。",
            promptId: "Kamar seperti apa yang kemungkinan besar akan dipilih perempuan itu?",
            options: [
              "駅[えき]から 自転車[じてんしゃ]で 10分[じゅっぷん]ぐらいで、家賃[やちん]が 安[やす]くて 広[ひろ]い 部屋[へや]。",
              "家賃[やちん]が どんなに 高[たか]くても、駅[えき]の すぐ 前[まえ]の 狭[せま]い 部屋[へや]。",
              "自転車[じてんしゃ]で 1時間[いちじかん] かかる 遠[とお]い 村[むら]の 部屋[へや]。",
              "広[ひろ]ければ 広[ひろ]いほど いいので、駅[えき]の 隣[となり]の 一番[いちばん] 高[たか]い 部屋[へや]。"
            ],
            optionsRomaji: [
              "Eki kara jitensha de juppun gurai de, yachin ga yasukute hiroi heya.",
              "Yachin ga donna ni takakutemo, eki no sugu mae no semai heya.",
              "Jitensha de ichijikan kakaru tooi mura no heya.",
              "Hirokereba hiroi hodo ii node, eki no tonari no ichiban takai heya."
            ],
            optionsId: [
              "Kamar yang luas dengan sewa murah sekitar 10 menit naik sepeda dari stasiun.",
              "Kamar sempit tepat di depan stasiun berapa pun mahalnya sewa.",
              "Kamar di desa jauh yang memakan waktu 1 jam naik sepeda.",
              "Kamar termahal di sebelah stasiun karena semakin luas semakin baik."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Perempuan itu tertarik pada usul kamar 10 menit naik sepeda dari stasiun yang lebih murah dan luas (自転車[じてんしゃ]で通[とお]えるなら、そのほうがいいかもしれません).",
            explain: "Perhatikan perubahan keputusan melalui pola 「それなら」 dan 「通[とお]えるなら」: karena dekat stasiun + luas terlalu mahal, pilihan paling realistis adalah jarak 10 menit sepeda.",
            optionExplains: [
              "A benar: Sesuai usulan yang disetujui perempuan tersebut di kalimat terakhir.",
              "B salah: Ia tidak mengabaikan harga sewa (家賃[やちん]が高[たか]くなるのが悩[なや]み).",
              "C salah: Jarak sepedanya 10 menit, bukan 1 jam.",
              "D salah: Kamar di sebelah stasiun yang luas dan termahal berada di luar anggarannya."
            ]
          },
          {
            id: "ch35_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Seorang guru menjelaskan cara memilih bahan bacaan bahasa Jepang yang efektif kepada siswanya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "先生[せんせい]、読解[どっかい]を 上手[じょうず]に するには、どんな 本[ほん]を 読[よ]めば いいですか。難[むずか]しい 新聞[しんぶん]を 読[よ]めば 読[よ]むほど いいでしょうか。",
                id: "Pak Guru, agar mahir membaca pemahaman, buku seperti apa yang sebaiknya dibaca? Apakah semakin sering membaca koran yang sulit semakin bagus?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いや、難[むずか]しすぎると 続[つづ]きませんよ。自分[じぶん]の レベルに 合[あ]って いて、興味[きょうみ]が ある 本[ほん]なら、楽[たの]しみながら 読[よ]めます。楽[たの]しくて ページが 進[すす]めば 進[すす]むほど、自然[しぜん]に 語彙[ごい]が 増[ふ]えて 来[き]ます。",
                id: "Tidak, kalau terlalu sulit tidak akan berlanjut. Kalau buku yang sesuai levelmu dan menarik minatmu, kamu bisa membacanya sambil menikmati. Semakin seru hingga halaman terus berlanjut, kosakata akan bertambah secara alami."
              }
            ],
            prompt: "先生[せんせい]の アドバイスに 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan nasihat guru?",
            options: [
              "レベルに 合[あ]わなくても、難[むずか]しい 新聞[しんぶん]ばかり 読[よ]めば いい。",
              "興味[きょうみ]が ない 本[ほん]でも、我慢[がまん]して 毎日[まいにち] 辞書[じしょ]で 調[しら]べれば いい。",
              "自分[じぶん]の レベルと 興味[きょうみ]に 合[あ]う 本[ほん]を 選[えら]んで、楽[たの]しく 読[よ]み進[すす]めれば いい。",
              "読解[どっかい]の 本[ほん]なら、一冊[いっさつ] 読[よ]めば もう 十分[じゅうぶん]だ。"
            ],
            optionsRomaji: [
              "Reberu ni awanakutemo, muzukashii shinbun bakari yomeba ii.",
              "Kyoumi ga nai hon demo, gamanshite mainichi jisho de shirabereba ii.",
              "Jibun no reberu to kyoumi ni au hon o erande, tanoshiku yomisusumereba ii.",
              "Dokkai no hon nara, issatsu yomeba mou juubun da."
            ],
            optionsId: [
              "Meski tidak sesuai level, cukup baca koran yang sulit saja.",
              "Meski bukunya tidak menarik, cukup bersabar mencari kamus setiap hari.",
              "Pilih buku yang sesuai level dan minat sendiri, lalu terus baca dengan senang hati.",
              "Kalau buku pemahaman bacaan, membaca satu jilid saja sudah cukup."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Guru menolak anggapan bahwa koran sulit makin baik, dan menekankan buku yang sesuai level serta minat (レベルに合[あ]っていて、興味[きょうみ]がある本[ほん]なら) agar terus maju.",
            explain: "Guru mengoreksi pola 「難[むずか]しすぎると続[つづ]かない」 dan menggantinya dengan prinsip 「進[すす]めば進[すす]むほど、自然[しぜん]に語彙[ごい]が増[ふ]えて来[く]る」 melalui bahan bacaan yang cocok.",
            optionExplains: [
              "A salah: Guru tegas menolak dengan 「いや、難[むずか]しすぎると続[つづ]きませんよ」.",
              "B salah: Guru menekankan buku yang diminati dan menyenangkan, bukan dipaksakan.",
              "C benar: Merangkum tepat seluruh syarat (level + minat) dan manfaat membaca berkelanjutan.",
              "D salah: Tidak ada pernyataan bahwa membaca satu buku saja sudah cukup."
            ]
          }
        ]
      }
    ]
  };
})();
