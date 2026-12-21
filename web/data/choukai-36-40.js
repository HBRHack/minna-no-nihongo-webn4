/* CHOUKAI (聴解) N4 — Minna no Nihongo II Edisi 2, Bab 36–40 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["36"] = {
    bab: 36,
    title: "聴解[ちょうかい] Bab 36 — Tujuan (～ように) & Kebiasaan (～ようにしています)",
    grammarFocus: "～ように (tujuan), ～ようになりました (perubahan kemampuan/kebiasaan), ～ようにしています (mengusahakan), ～ようにしてください",
    questions: [
      {
        id: "ch36_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di kantor, seorang rekan kerja perempuan memuji kemajuan rekan prianya dalam membaca kanji.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "最近[さいきん]、漢字[かんじ]が かなり 読[よ]めるように なりましたね。",
            id: "Akhir-akhir ini kamu sudah lumayan bisa membaca kanji, ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
        promptId: "Manakah balasan terbaik dari pria tersebut?",
        options: [
          "ええ、毎日[まいにち] 読[よ]まないように して います。",
          "ええ、毎日[まいにち] 少[すこ]しずつ 覚[おぼ]えるように して いますから。",
          "いいえ、すぐ 忘[わす]れるように して ください。",
          "ええ、まだ 読[よ]めないように なりました。"
        ],
        optionsRomaji: [
          "Ee, mainichi yomanaiyouni shite imasu.",
          "Ee, mainichi sukoshizutsu oboeruyouni shite imasukara.",
          "Iie, sugu wasureruyouni shite kudasai.",
          "Ee, mada yomenaiyouni narimashita."
        ],
        optionsId: [
          "Ya, setiap hari saya berusaha untuk tidak membaca.",
          "Ya, karena setiap hari saya berusaha menghafalnya sedikit demi sedikit.",
          "Tidak, tolong usahakan agar segera lupa.",
          "Ya, saya masih berubah menjadi tidak bisa membaca."
        ],
        answer: 1,
        quickAnswer: "Jawaban yang benar adalah B karena pujian atas perubahan kemampuan (読[よ]めるようになりました) paling wajar dijawab dengan usaha rutin yang dilakukan setiap hari (覚[さ]えるようにしています).",
        explain: "Pembicara memuji perubahan kemampuan dengan ～ようになりました ('sudah menjadi bisa'). Balasan paling alami adalah menjelaskan kebiasaan yang diusahakan secara rutin dengan ～ようにしています ('berusaha membiasakan diri ...') disertai から sebagai alasan.",
        optionExplains: [
          "A Salah: 読[よ]まないようにしています berarti berusaha tidak membaca setiap hari, bertentangan dengan pujian bahwa ia makin bisa membaca kanji.",
          "B Benar: 毎日[まいにち]少[すこ]しずつ覚[さ]えるようにしていますから secara alami menjelaskan usaha rutin di balik perubahan kemampuan membaca kanji.",
          "C Salah: 忘[わす]れるようにしてください ('tolong usahakan supaya lupa') tidak masuk akal dan tidak sopan sebagai tanggapan pujian.",
          "D Salah: まだ読[よ]めないようになりました secara tata bahasa dan makna janggal karena bertolak belakang dengan pujian dan kata まだ."
        ]
      },
      {
        id: "ch36_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Di kantor, atasan laki-laki memberi instruksi kepada staf perempuan sebelum mengirim paket ke pabrik.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "明日[あした]までに 工場[こうじょう]へ 荷物[にもつ]が 届[とど]くように、今日[きょう]の 午前中[ごぜんちゅう]に 出[だ]して ください。",
            id: "Supaya paketnya tiba di pabrik paling lambat besok, tolong kirim pagi ini ya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "わかりました。あのう、書類[しょるい]も 一緒[いっしょ]に 入[い]れますか。",
            id: "Baik, mengerti. Emm, apakah dokumennya juga dimasukkan bersama-sama?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "ええ。それから、間違[まちが]えないように、出[だ]す 前[まえ]に 住所[じゅうしょ]を 必[かなら]ず 確[たし]かめるように して ください。",
            id: "Ya. Selain itu, supaya tidak salah, sebelum mengirim tolong pastikan selalu memeriksa alamatnya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "はい、すぐ 確認[かくにん]してから 郵便局[ゆうびんきょく]へ 行[い]きます。",
            id: "Baik, saya akan segera memeriksanya dulu lalu pergi ke kantor pos."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は まず 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan wanita itu terlebih dahulu?",
        options: [
          "工場[こうじょう]へ 電話[でんわ]を かけます",
          "明日[あした] 郵便局[ゆうびんきょく]へ 行[い]きます",
          "書類[しょるい]を 別[べつ]の 箱[はこ]に 入[い]れます",
          "荷物[にもつ]を 出[だ]す 前[まえ]に 住所[じゅうしょ]を 確認[かくにん]します"
        ],
        optionsRomaji: [
          "Koujou e denwa o kakemasu",
          "Ashita yuubinkyoku e ikimasu",
          "Shorui o betsu no hako ni iremasu",
          "Nimotsu o dasu mae ni juusho o kakuninshimasu"
        ],
        optionsId: [
          "Menelepon ke pabrik",
          "Pergi ke kantor pos besok",
          "Memasukkan dokumen ke kotak terpisah",
          "Memeriksa alamat sebelum mengirim paket"
        ],
        answer: 3,
        quickAnswer: "Jawaban yang benar adalah D karena wanita itu berkata akan segera memeriksa alamat terlebih dahulu (すぐ確認[かくにん]してから) sebelum pergi ke kantor pos.",
        explain: "Perhatikan pola tujuan 届[とど]くように ('agar tiba') dan 間違[まちが]えないように ('agar tidak salah'), serta imbauan 確[たし]かめるようにしてください ('usahakan untuk memastikan'). Kunci urutan tugas (まず) ada pada kalimat terakhir: すぐ確認[かくにん]してから郵便局[ゆうびんきょく]へ行[い]きます.",
        optionExplains: [
          "A Salah: tidak ada instruksi untuk menelepon pabrik dalam percakapan.",
          "B Salah: paket harus dikirim pagi hari ini (今日[きょう]の午前中[ごぜんちゅう]) agar tiba paling lambat besok, bukan dikirim besok.",
          "C Salah: atasan menyetujui agar dokumen dimasukkan bersama paket (一緒[いっしょ]に入[い]れます), bukan dipisahkan.",
          "D Benar: atasan meminta memeriksa alamat sebelum mengirim (出[だ]す前[まえ]に住所[じゅうしょ]を必[かなら]ず確[たし]かめるようにしてください), dan wanita itu langsung mengonfirmasi akan mengeceknya dulu."
        ]
      },
      {
        id: "ch36_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
        situation: "Dua teman mengobrol di kafe mengenai olahraga dan pola makan akhir-akhir ini.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "山田[やまだ]さん、なんだか やせましたね。運動[うんどう]を 始[はじ]めたんですか。",
            id: "Pak Yamada, sepertinya kamu jadi lebih kurus ya. Apakah mulai berolahraga?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、健康[けんこう]の ために 毎週[まいしゅう] 水泳[すいえい]を して います。最初[さいしょ]は 少[すこ]ししか 泳[およ]げませんでしたが、やっと 1キロ 泳[およ]げるように なりました。",
            id: "Ya, demi kesehatan saya berenang setiap minggu. Awalnya hanya bisa berenang sedikit, tetapi akhirnya sudah bisa berenang 1 kilometer."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "すごいですね。食事[しょくじ]も 気[き]を つけて いますか。",
            id: "Hebat ya. Apakah kamu juga menjaga pola makan?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "はい。太[ふと]らないように、夜[よる] 8時[はちじ]を 過[す]ぎたら できるだけ 何[なに]も 食[た]べないように して います。",
            id: "Ya. Supaya tidak gemuk, kalau sudah lewat jam 8 malam saya berusaha sebisa mungkin tidak makan apa pun."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 夜[よる]、どんな ことに 気[き]を つけて いますか。",
        promptId: "Hal apa yang dijaga oleh pria itu pada malam hari?",
        options: [
          "8時[はちじ]の あとは なるべく 食[た]べないこと",
          "毎晩[まいばん] 1キロ 泳[およ]ぐこと",
          "夜[よる] 8時[はちじ]までに 寝[ね]ること",
          "甘[あま]い 物[もの]だけ 食[た]べること"
        ],
        optionsRomaji: [
          "Hachiji no ato wa narubeku tabenaikoto",
          "Maiban 1kiro oyogukoto",
          "Yoru hachijimadeni nerukoto",
          "Amai monodake taberukoto"
        ],
        optionsId: [
          "Sebisa mungkin tidak makan setelah jam 8",
          "Berenang 1 kilometer setiap malam",
          "Tidur sebelum jam 8 malam",
          "Hanya makan makanan manis"
        ],
        answer: 0,
        quickAnswer: "Jawaban yang benar adalah A karena pria itu berkata setelah lewat jam 8 malam ia berusaha sebisa mungkin tidak makan apa pun (8時[じ]を過[す]ぎたらできるだけ何[なに]も食[た]べないようにしています).",
        explain: "Kalimat kunci memakai pola tujuan negatif 太[ふと]らないように ('supaya tidak gemuk') diikuti kebiasaan yang diusahakan 食[た]べないようにしています ('berusaha tidak makan'). Kata できるだけ ('sebisa mungkin') diparafrasekan di pilihan A menjadi なるべく.",
        optionExplains: [
          "A Benar: 8時[じ]のあとはなるべく食[た]べないこと adalah parafrase tepat dari 夜[よる]8時[じ]を過[す]ぎたらできるだけ何[なに]も食[た]べないようにしています.",
          "B Salah: ia berenang setiap minggu (毎週[まいしゅう]), bukan setiap malam (毎晩[まいばん]).",
          "C Salah: jam 8 yang disebut adalah batas waktu makan, bukan waktu tidur.",
          "D Salah: ia justru tidak makan apa pun setelah jam 8 agar tidak gemuk, bukan makan makanan manis."
        ]
      },
      {
        id: "ch36_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
        situation: "Dua mahasiswa mengobrol di kantin kampus tentang kebiasaan setelah tinggal di Jepang.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "リーさんは もう 日本[にほん]の 生活[せいかつ]に 慣[な]れましたか。",
            id: "Lee, apakah kamu sudah terbiasa dengan kehidupan di Jepang?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ええ、やっと 慣[な]れました。前[まえ]は 納豆[なっとう]が 絶対[ぜったい]に 食[た]べられませんでしたが、このごろ 少[すこ]しずつ 食[た]べられるように なりました。",
            id: "Ya, akhirnya terbiasa. Dulu saya sama sekali tidak bisa makan natto, tetapi akhir-akhir ini sedikit demi sedikit sudah bisa memakannya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "へえ、よかったですね。今[いま]は 毎日[まいにち] 食[た]べて いるんですか。",
            id: "Wah, syukurlah ya. Apakah sekarang makan setiap hari?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "いいえ、毎日[まいにち]じゃ ないですけど、週[しゅう]に 一回[いっかい]ぐらいは 食[た]べるように して います。",
            id: "Tidak, bukan setiap hari, tapi saya membiasakan diri makan sekitar seminggu sekali."
          }
        ],
        prompt: "女[おんな]の 人[ひと]に ついて 正[ただ]しいのは どれですか。",
        promptId: "Pernyataan manakah yang benar tentang wanita itu?",
        options: [
          "前[まえ]から 納豆[なっとう]が 大好[だいす]きでした",
          "今[いま]も 納豆[なっとう]が 全然[ぜんぜん] 食[た]べられません",
          "前[まえ]は 食[た]べられなかったが、今[いま]は 少[すこ]し 食[た]べられるように 変[か]わった",
          "健康[けんこう]の ために 毎日[まいにち] 納豆[なっとう]を 食[た]べて います"
        ],
        optionsRomaji: [
          "Mae kara nattou ga daisuki deshita",
          "Ima mo nattou ga zenzen taberaremasen",
          "Mae wa taberarenakattaga, ima wa sukoshi taberareruyouni kawatta",
          "Kenkou no tameni mainichi nattou o tabete imasu"
        ],
        optionsId: [
          "Sejak dulu sangat suka natto",
          "Sekarang pun sama sekali tidak bisa makan natto",
          "Dulu tidak bisa makan, tetapi sekarang berubah menjadi bisa makan sedikit",
          "Demi kesehatan makan natto setiap hari"
        ],
        answer: 2,
        quickAnswer: "Jawaban yang benar adalah C karena pola 食[た]べられるようになりました menunjukkan perubahan dari dulunya tidak bisa menjadi sekarang sudah bisa makan sedikit demi sedikit.",
        explain: "Soal ini membedakan dua nuansa Bab 36: 食[た]べられるようになりました menyatakan perubahan kondisi/kemampuan dari sebelumnya (前[まえ]は絶対[ぜったい]に食[た]べられませんでした), sedangkan 週[しゅう]に一回[いっかい]ぐらいは食[た]べるようにしています menyatakan kebiasaan rutin yang diusahakan, bukan berarti makan setiap hari.",
        optionExplains: [
          "A Salah: dulu ia sama sekali tidak bisa makan natto (前[まえ]は絶対[ぜったい]に食[た]べられませんでした), bukan suka sejak awal.",
          "B Salah: kebalikannya, akhir-akhir ini ia sudah mulai bisa makan sedikit demi sedikit.",
          "C Benar: tepat menangkap makna perubahan kemampuan 食[た]べられるようになりました.",
          "D Salah: ia secara tegas menyangkal makan setiap hari (毎日[まいにち]じゃないです) dan hanya mengusahakan sekitar seminggu sekali."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 36 (Sesi 2): Pengaturan Kerja & Kebiasaan Harian",
        grammarFocus: "～ように (tujuan), ～ようにして います (kebiasaan rutin), ～ように なりました (perubahan), ～ように して ください",
        questions: [
          {
            id: "ch36_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor, seorang rekan kerja perempuan menanyakan alasan rekan prianya menulis jadwal di kalender meja dengan huruf besar.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "どうして カレンダーに 大[おお]きい 字[じ]で 書[か]くんですか。",
                id: "Mengapa kamu menulisnya di kalender dengan huruf besar?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari pria tersebut?",
            options: [
              "遠[とお]くからでも よく 見[み]えるように、大[おお]きく 書[か]いて います。",
              "すぐ 忘[わす]れるように、大[おお]きい 字[じ]で 書[か]きました。",
              "カレンダーが 読[よ]めるように なってから、書[か]きません。",
              "みんなに 見[み]られないように、机[つくえ]の 上[うえ]に 置[お]いて います。"
            ],
            optionsRomaji: [
              "Tooku karademo yoku mieru you ni, ookiku kaite imasu.",
              "Sugu wasureru you ni, ookii ji de kakimashita.",
              "Karendaa ga yomeru you ni natte kara, kakimasen.",
              "Minna ni mirarenai you ni, tsukue no ue ni oite imasu."
            ],
            optionsId: [
              "Supaya bisa terlihat jelas bahkan dari jauh, saya menulisnya dengan besar.",
              "Supaya cepat lupa, saya menulisnya dengan huruf besar.",
              "Setelah menjadi bisa membaca kalender, saya tidak menulisnya.",
              "Supaya tidak dilihat semua orang, saya menaruhnya di atas meja."
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena pola よく見[み]えるように menyatakan tujuan agar kalender mudah terbaca dari jauh.",
            explain: "Pertanyaan どうして～んですか meminta penjelasan tujuan. Kata kerja potensial 見[み]える ('dapat terlihat') dipasangkan dengan ～ように menjadi よく見[み]えるように ('supaya terlihat dengan jelas').",
            optionExplains: [
              "A Benar: menjelaskan alasan masuk akal memakai pola tujuan 見[み]えるように.",
              "B Salah: 忘[わす]れるように ('agar lupa') bertentangan dengan fungsi kalender.",
              "C Salah: tidak logis menyatakan berhenti menulis setelah bisa membaca kalender.",
              "D Salah: jika ditaruh di atas meja justru mudah terlihat orang lain, bertentangan dengan 見[み]られないように."
            ]
          },
          {
            id: "ch36_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di ruang rapat sebelum presentasi, ketua tim laki-laki memberi arahan kepada staf perempuan mengenai materi dan latihan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "来週[らいしゅう]の 発表[はっぴょう]では、後[うし]ろの 人[ひと]にも 聞[き]こえるように、ゆっくり はっきり 話[はな]して ください。",
                id: "Pada presentasi minggu depan, supaya terdengar juga oleh orang yang duduk di belakang, tolong bicara pelan dan jelas."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "わかりました。資料[しりょう]の 文字[もじ]も 小[ちい]さすぎませんか。",
                id: "Baik, mengerti. Apakah huruf di materinya juga tidak terlalu kecil?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですね。グラフが 見[み]やすいように、文字[もじ]を もう 少[すこ]し 大[おお]きく 直[なお]すように して ください。",
                id: "Benar juga ya. Supaya grafiknya mudah dilihat, tolong usahakan memperbaiki hurufnya menjadi sedikit lebih besar."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、今日中[きょうじゅう]に 文字[もじ]を 直[なお]して、明日[あした] 声[こえ]を 出[だ]して 練習[れんしゅう]します。",
                id: "Baik, hari ini juga saya akan memperbaiki hurufnya, lalu besok berlatih dengan bersuara."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 今日中[きょうじゅう]に 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan wanita itu hari ini juga?",
            options: [
              "発表[はっぴょう]の 部屋[へや]を 予約[よやく]します",
              "声[こえ]を 出[だ]して 発表[はっぴょう]の 練習[れんしゅう]を します",
              "資料[しりょう]の 文字[もじ]を 大[おお]きく 直[なお]します",
              "グラフを 全部[ぜんぶ] 新[あたら]しく 作[つく]り直[なお]します"
            ],
            optionsRomaji: [
              "Happyou no heya o yoyaku shimasu",
              "Koe o dashite happyou no renshuu o shimasu",
              "Shiryou no moji o ookiku naoshimasu",
              "Gurafu o zenbu atarashiku tsukurinaoshimasu"
            ],
            optionsId: [
              "Memesan ruang presentasi",
              "Berlatih presentasi dengan bersuara",
              "Memperbesar huruf pada materi presentasi",
              "Membuat ulang seluruh grafik dari awal"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena wanita itu menyatakan akan memperbaiki huruf pada materi hari ini juga (今日中[きょうじゅう]に文字[もじ]を直[なお]して), sedangkan latihan bersuara dilakukan besok.",
            explain: "Perhatikan penanda waktu 今日中[きょうじゅう]に ('sebelum hari ini berakhir') dan 明日[あした] ('besok'). Atasan meminta agar huruf diperbesar supaya grafik mudah dilihat (見[み]やすいように), dan wanita itu menjadwalkan perbaikan teks hari ini.",
            optionExplains: [
              "A Salah: pemesanan ruangan tidak dibicarakan dalam dialog.",
              "B Salah: latihan dengan bersuara dijadwalkan untuk besok (明日[あした]), bukan hari ini.",
              "C Benar: sesuai kalimat penutup 今日中[きょうじゅう]に文字[もじ]を直[なお]して.",
              "D Salah: hanya ukuran huruf yang diminta diperbesar sedikit, bukan membuat ulang semua grafik."
            ]
          },
          {
            id: "ch36_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Dua rekan kerja mengobrol di pantry kantor tentang kebiasaan pagi dan cara agar tidak terlambat.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "鈴木[すずき]さんは いつも 朝[あさ] 早[はや]く 会社[かいしゃ]に 来[き]ますね。",
                id: "Pak Suzuki selalu datang ke kantor pagi-pagi sekali, ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ。前[まえ]は 朝[あさ] なかなか 起[お]きられませんでしたが、夜[よる] 11時[じ]までに 寝[ね]るように してから、早[はや]く 起[お]きられるように なりました。",
                id: "Ya. Dulu saya susah bangun pagi, tetapi setelah membiasakan tidur paling lambat jam 11 malam, saya jadi bisa bangun pagi."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "いいですね。朝[あさ]ごはんも 食[た]べて いますか。",
                id: "Bagus sekali ya. Apakah kamu juga makan sarapan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい、遅刻[ちこく]しないように、朝[あさ]の 準備[じゅんび]は 夜[よる]のうちに すませて います。",
                id: "Ya, supaya tidak terlambat, persiapan pagi hari sudah saya selesaikan sejak malam sebelumnya."
              }
            ],
            prompt: "鈴木[すずき]さんに ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang Pak Suzuki?",
            options: [
              "朝[あさ] 遅刻[ちこく]しないように、朝[あさ]ごはんを 食[た]べません。",
              "前[まえ]から ずっと 朝[あさ] 早[はや]く 起[お]きるのが 得意[とくい]でした。",
              "夜[よる] 11時[じ]すぎまで 会社[かいしゃ]の 準備[じゅんび]を して います。",
              "早[はや]く 寝[ね]るように して、朝[あさ] 早[はや]く 起[お]きられるように なりました。"
            ],
            optionsRomaji: [
              "Asa chikoku shinai you ni, asagohan o tabemasen.",
              "Mae kara zutto asa hayaku okiru no ga tokui deshita.",
              "Yoru juuichiji sugi made kaisha no junbi o shite imasu.",
              "Hayaku neru you ni shite, asa hayaku okirareru you ni narimashita."
            ],
            optionsId: [
              "Agar tidak terlambat pagi hari, ia tidak makan sarapan.",
              "Sejak dulu ia selalu pandai bangun pagi.",
              "Ia menyiapkan keperluan kantor sampai lewat jam 11 malam.",
              "Ia membiasakan tidur lebih cepat sehingga menjadi bisa bangun pagi."
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena Suzuki mengubah kebiasaannya (11時[じ]までに寝[ね]るようにして) hingga akhirnya bisa bangun pagi (起[お]きられるようになりました).",
            explain: "Dialog ini memadukan ～ようにする (usaha/kebiasaan tidur sebelum jam 11) dengan ～ようになる (perubahan kemampuan bisa bangun pagi) serta ～ないように (agar tidak terlambat).",
            optionExplains: [
              "A Salah: ia menjawab はい ketika ditanya apakah sarapan; ia mencegah keterlambatan dengan menyiapkan barang sejak malam.",
              "B Salah: sebelumnya ia justru sulit bangun pagi (前[まえ]は朝[あさ]なかなか起[お]きられませんでした).",
              "C Salah: ia tidur paling lambat jam 11 malam (11時[じ]までに), bukan bekerja sampai lewat jam 11.",
              "D Benar: tepat merangkum hubungan usaha dan perubahan kondisi yang diceritakan Suzuki."
            ]
          },
          {
            id: "ch36_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di dapur asrama, dua mahasiswa mengobrol mengenai cara menjaga pola minum dan mengurangi gula.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "最近[さいきん]、自動販売機[じどうはんばいき]で 甘[あま]い ジュースを 買[か]わないように して いるんです。",
                id: "Akhir-akhir ini saya berusaha untuk tidak membeli jus manis di mesin penjual otomatis."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "へえ、どうしてですか。お 菓子[かし]も やめたんですか。",
                id: "Wah, kenapa? Apakah camilan juga sudah kamu hentikan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "お 菓子[かし]は まだ 少[すこ]し 食[た]べますが、せめて 飲[の]み物[もの]だけでも お 茶[ちゃ]か 水[みず]に しようと 思[おも]って。",
                id: "Camilan masih makan sedikit, tetapi saya pikir setidaknya untuk minuman saja diganti teh atau air putih."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は どんな ことに 気[き]を つけて いますか。",
            promptId: "Hal apakah yang sedang diperhatikan oleh pria tersebut?",
            options: [
              "お 菓子[かし]も ジュースも 絶対[ぜったい]に 口[くち]に しないこと",
              "甘[あま]い ジュースを 控[ひか]えて、お 茶[ちゃ]や 水[みず]を 飲[の]むこと",
              "毎日[まいにち] 自動販売機[じどうはんばいき]で ジュースを 買[か]うこと",
              "お 茶[ちゃ]と 水[みず]を 飲[の]まないように すること"
            ],
            optionsRomaji: [
              "Okashi mo juusu mo zettai ni kuchi ni shinai koto",
              "Amai juusu o hikaete, ocha ya mizu o nomu koto",
              "Mainichi jidouhanbaiki de juusu o kau koto",
              "Ocha to mizu o nomanai you ni suru koto"
            ],
            optionsId: [
              "Sama sekali tidak mengonsumsi camilan maupun jus",
              "Mengurangi jus manis lalu minum teh atau air putih",
              "Membeli jus di mesin penjual otomatis setiap hari",
              "Berusaha untuk tidak minum teh maupun air putih"
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena pria itu berusaha tidak membeli jus manis (買[か]わないようにしている) dan memilih teh atau air putih (お茶[ちゃ]か水[みず]にしよう).",
            explain: "Pola V-ないようにしている menyatakan usaha konsisten menghindari sesuatu. Kata せめて ('setidaknya') menegaskan bahwa ia belum berhenti makan camilan sepenuhnya, hanya berusaha mengontrol minuman.",
            optionExplains: [
              "A Salah: ia mengaku masih makan camilan sedikit (お菓子[かし]はまだ少[すこ]し食[た]べます).",
              "B Benar: sesuai usaha menghindari jus manis dan beralih ke teh atau air.",
              "C Salah: kebalikannya, ia berusaha tidak membeli jus manis di mesin otomatis.",
              "D Salah: yang dihindari adalah jus manis, bukan teh atau air putih."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 36 (Sesi 3): Simulasi Ujian — Perubahan & Usaha",
        grammarFocus: "～ように なりました vs ～ように して います, ～ように (tujuan kalimat potensial/negatif)",
        questions: [
          {
            id: "ch36_s3_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang instruktur bahasa Jepang menanggapi keluhan muridnya tentang kesulitan membaca koran Jepang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "日本[にほん]の 新聞[しんぶん]が まだ 難[むずか]しくて、なかなか 読[よ]めないんですが、どう したら いいでしょうか。",
                id: "Koran Jepang masih sulit sehingga saya belum bisa membacanya; sebaiknya bagaimana ya?"
              }
            ],
            prompt: "先生[せんせい]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari guru tersebut?",
            options: [
              "難[むずか]しい 記事[きじ]から 読[よ]めないように なりますよ。",
              "新聞[しんぶん]を 買[か]わないように して みて ください。",
              "まず 短[みじか]い ニュースから 毎日[まいにち] 読[よ]むように して ください。",
              "すぐ 全部[ぜんぶ] 読[よ]めるように なりましたか。"
            ],
            optionsRomaji: [
              "Muzukashii kiji kara yomenai you ni narimasu yo.",
              "Shinbun o kawanai you ni shite mite kudasai.",
              "Mazu mijikai nyuusu kara mainichi yomu you ni shite kudasai.",
              "Sugu zenbu yomeru you ni narimashita ka."
            ],
            optionsId: [
              "Dari artikel yang sulit Anda akan menjadi tidak bisa membaca.",
              "Cobalah berusaha untuk tidak membeli koran.",
              "Pertama, usahakanlah membaca setiap hari mulai dari berita pendek.",
              "Apakah Anda langsung menjadi bisa membaca semuanya?"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena saran paling wajar memakai ～ようにしてください ('usahakanlah untuk...') dimulai dari berita pendek setiap hari.",
            explain: "Ketika dimintai saran (どうしたらいいでしょうか), pola Bab 36 ～ようにしてください digunakan untuk menganjurkan kebiasaan belajar yang dapat dilakukan siswa secara bertahap.",
            optionExplains: [
              "A Salah: 読[よ]めないようになります ('menjadi tidak bisa membaca') bukan saran melainkan hal negatif.",
              "B Salah: menyuruh tidak membeli koran tidak membantu mengatasi masalah membaca koran.",
              "C Benar: saran praktis memakai ～ようにしてください agar membiasakan membaca berita pendek tiap hari.",
              "D Salah: siswa baru saja mengatakan belum bisa membaca (なかなか読[よ]めない), jadi pertanyaan ini tidak nyambung."
            ]
          },
          {
            id: "ch36_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Pengumuman di perpustakaan kota mengenai sistem baru pemesanan buku secara daring.",
            audioLines: [
              {
                speaker: "係[かかり]の 人[ひと]",
                gender: "neutral",
                slot: 0,
                jp: "図書館[としょかん]から お 知[し]らせです。来月[らいげつ]から、インターネットで 本[ほん]が 予約[よやく]できるように なります。利用[りよう]したい 方[かた]は、予約[よやく]が できるように、今月[こんげつ] 中[じゅう]に カウンターで メールアドレスを 登録[とうろく]して ください。なお、今日[きょう]は まもなく 閉館[へいかん]の 時間[じかん]ですので、借[か]りた 本[ほん]を 忘[わす]れないように お 気[き]を つけ ください。",
                id: "Pengumuman dari perpustakaan. Mulai bulan depan, buku dapat dipesan melalui internet. Bagi yang ingin menggunakan layanan ini, agar dapat melakukan pemesanan, silakan mendaftarkan alamat email di konter selama bulan ini. Selain itu, karena hari ini sebentar lagi waktu tutup, harap berhati-hati agar tidak melupakan buku yang dipinjam."
              }
            ],
            prompt: "来月[らいげつ]から インターネットで 本[ほん]を 予約[よやく]したい 人[ひと]は、まず 何[なに]を しなければ なりませんか。",
            promptId: "Apa yang harus dilakukan terlebih dahulu oleh orang yang ingin memesan buku via internet mulai bulan depan?",
            options: [
              "来月[らいげつ] カウンターで 本[ほん]を 返[かえ]します",
              "今月[こんげつ] 中[じゅう]に カウンターで メールアドレスを 登録[とうろく]します",
              "今日[きょう]のうちに 図書館[としょかん]の カードを 捨[す]てます",
              "インターネットで 閉館[へいかん] 時間[じかん]を 変更[へんこう]します"
            ],
            optionsRomaji: [
              "Raigetsu kauntaa de hon o kaeshimasu",
              "Kongetsujuu ni kauntaa de meeru adoresu o touroku shimasu",
              "Kyou no uchi ni toshokan no kaado o sutemasu",
              "Intaanetto de heikan jikan o henkou shimasu"
            ],
            optionsId: [
              "Mengembalikan buku di konter bulan depan",
              "Mendaftarkan alamat email di konter dalam bulan ini",
              "Membuang kartu perpustakaan hari ini",
              "Mengubah jam tutup perpustakaan melalui internet"
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena pengumuman meminta pengguna mendaftarkan alamat email di konter dalam bulan ini agar dapat memesan (予約[よやく]ができるように).",
            explain: "Perhatikan dua kemunculan pola Bab 36: 予約[よやく]できるようになります ('akan menjadi bisa dipesan' mulai bulan depan) dan syarat tujuannya 予約[よやく]ができるように、今月中[こんげつちゅう]にカウンターでメールアドレスを登録[とうろく]してください.",
            optionExplains: [
              "A Salah: pengumuman tidak membahas pengembalian buku bulan depan sebagai syarat pemesanan daring.",
              "B Benar: tepat sesuai instruksi syarat pendaftaran email di konter pada bulan ini.",
              "C Salah: membuang kartu perpustakaan tidak disebutkan sama sekali.",
              "D Salah: jam tutup perpustakaan tidak bisa diubah oleh pengunjung."
            ]
          },
          {
            id: "ch36_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Dua teman membicarakan perkembangan nenek Tanaka dalam menggunakan komputer untuk berkomunikasi dengan cucunya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さんの おばあさんは パソコンが 使[つか]えますか。",
                id: "Apakah nenek Pak Tanaka bisa menggunakan komputer?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "半年前[はんとしまえ]は 電源[でんげん]も 入[い]れられませんでしたが、孫[まご]と ビデオ通話[つうわ]が できるように、近所[きんじょ]の 教室[きょうしつ]に 通[かよ]い 始[はじ]めたんです。",
                id: "Setengah tahun lalu bahkan menyalakan dayanya pun belum bisa, tetapi supaya bisa melakukan panggilan video dengan cucu, beliau mulai pergi ke kursus di lingkungan sekitar."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すごいですね。それで、今[いま]は どうですか。",
                id: "Hebat ya. Lalu, sekarang bagaimana?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "やっと 自分[じぶん]で 写真[しゃしん]を 送[おく]ったり、通話[つうわ]したり できるように なりましたよ。でも、目[め]が 疲[つか]れないように、一時間[いちじかん] 以上[いじょう]は 見[み]ないように して いるそうです。",
                id: "Akhirnya beliau sudah bisa mengirim foto dan menelepon sendiri. Tapi, supaya matanya tidak lelah, katanya beliau berusaha tidak melihat layar lebih dari satu jam."
              }
            ],
            prompt: "田中[たなか]さんの おばあさんに ついて 合[あ]って いるのは どれですか。",
            promptId: "Pernyataan manakah yang sesuai mengenai nenek Pak Tanaka?",
            options: [
              "半年前[はんとしまえ]から ずっと パソコンで 写真[しゃしん]を 送[おく]れて いました",
              "孫[まご]に 教[おし]えて もらうために 毎日[まいにち] 電話[でんわ]して います",
              "目[め]が 悪[わる]く なったので、ビデオ通話[つうわ]は まだ できません",
              "教室[きょうしつ]に 通[かよ]って 通話[つうわ]が できるように なり、時間[じかん]に 気[き]を つけて 使[つか]って います"
            ],
            optionsRomaji: [
              "Hantoshimae kara zutto pasokon de shashin o okurete imashita",
              "Mago ni oshiete morau tame ni mainichi denwa shite imasu",
              "Me ga waruku natta node, bideo tsuuwa wa mada dekimasen",
              "Kyoushitsu ni kayotte tsuuwa ga dekiru you ni nari, jikan ni ki o tsukete tsukatte imasu"
            ],
            optionsId: [
              "Sejak setengah tahun lalu sudah selalu bisa mengirim foto lewat komputer",
              "Setiap hari menelepon cucunya untuk diajari",
              "Karena matanya memburuk, panggilan video masih belum bisa dilakukan",
              "Mengikuti kursus hingga bisa menelepon dan berhati-hati menjaga durasi pemakaian"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena sang nenek ikut kursus hingga bisa berkomunikasi sendiri (できるようになりました) dan membatasi pemakaian maksimal satu jam agar mata tidak lelah.",
            explain: "Kalimat terakhir memadukan tiga penggunaan Bab 36 dalam satu alur: できるように (tujuan kursus), できるようになりました (hasil kemampuan baru), serta 疲[つか]れないように dan 見[み]ないようにしている (pencegahan kelelahan mata).",
            optionExplains: [
              "A Salah: setengah tahun lalu beliau belum bisa menyalakan daya komputer sekalipun.",
              "B Salah: beliau belajar di kursus sekitar rumah (近所[きんじょ]の教室[きょうしつ]), bukan menelepon cucu tiap hari untuk belajar.",
              "C Salah: beliau sudah bisa melakukan panggilan video; pembatasan waktu adalah tindakan pencegahan agar mata tidak lelah.",
              "D Benar: merangkum secara tepat kemajuan kemampuan dan kebiasaan menjaga waktu pemakaian."
            ]
          },
          {
            id: "ch36_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di kantor, dua karyawan membahas perubahan aturan apel pagi bagi pekerja jarak jauh serta langkah antisipasi masing-masing.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今月[こんげつ]から 在宅[ざいたく]勤務[きんむ]の 日[ひ]も 朝礼[ちょうれい]に 参加[さんか]できるように なりましたね。",
                id: "Mulai bulan ini di hari kerja dari rumah pun kita sudah bisa ikut apel pagi ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、前[まえ]は 会社[かいしゃ]に 来[き]た 人[ひと]しか 話[はなし]が 聞[き]けませんでしたからね。ただ、家[いえ]から 参加[さんか]する 時[とき]は、遅[おく]れないように 5分前[ごふんまえ]には 画面[がめん]の 前[まえ]に 座[すわ]るように して います。",
                id: "Ya, soalnya dulu hanya orang yang datang ke kantor yang bisa mendengar pengumuman. Hanya saja, saat ikut dari rumah, agar tidak terlambat saya membiasakan duduk di depan layar 5 menit sebelumnya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "なるほど。私[わたし]も 音[おと]が 聞[き]こえないという トラブルが 起[お]きないように、前[まえ]の 日[ひ]に マイクを 確[たし]かめて おきます。",
                id: "Begitu ya. Saya juga agar tidak terjadi masalah suara tidak terdengar, akan mengecek mikrofon sehari sebelumnya."
              }
            ],
            prompt: "二人[ふたり]の 話[はなし]から わかる ことは 何[なに]ですか。",
            promptId: "Apa yang dapat dipahami dari percakapan kedua orang tersebut?",
            options: [
              "自宅[じたく]からでも 朝礼[ちょうれい]に 出[で]られるように なり、二人[ふたり]とも 失敗[しっぱい]しないよう 工夫[くふう]して いる",
              "在宅[ざいたく]勤務[きんむ]の 人[ひと]は 朝礼[ちょうれい]に 参加[さんか]しなくても いいことに なった",
              "女[おんな]の 人[ひと]は よく 朝礼[ちょうれい]に 遅[おく]れるので、前[まえ]の 日[ひ]に 会社[かいしゃ]へ 行[い]く",
              "男[おとこ]の 人[ひと]は マイクが 壊[こわ]れて いるので、会社[かいしゃ]でしか 参加[さんか]できない"
            ],
            optionsRomaji: [
              "Jitaku kara demo chourei ni derareru you ni nari, futari tomo shippai shinai you kufuu shite iru",
              "Zaitaku kinmu no hito wa chourei ni sanka shinakute mo ii koto ni natta",
              "Onna no hito wa yoku chourei ni okureru node, mae no hi ni kaisha e iku",
              "Otoko no hito wa maiku ga kowarete iru node, kaisha de shika sanka dekinai"
            ],
            optionsId: [
              "Kini apel pagi bisa diikuti dari rumah, dan keduanya menyiasati agar tidak terjadi kesalahan",
              "Pekerja jarak jauh diputuskan tidak perlu mengikuti apel pagi",
              "Wanita itu sering terlambat apel pagi sehingga datang ke kantor sehari sebelumnya",
              "Pria itu mikrofonnya rusak sehingga hanya bisa ikut dari kantor"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena apel pagi kini bisa diikuti secara daring (参加[さんか]できるようになりました) dan keduanya menyiapkan langkah pencegahan (遅[おく]れないように・トラブルが起[お]きないように).",
            explain: "Dialog ini menguji pemahaman gabungan perubahan sistem (～ようになりました) dan sikap antisipatif dua pembicara (5分前[ごふんまえ]には座[すわ]るようにしている dan 前[まえ]の日[ひ]にマイクを確[たし]かめておく).",
            optionExplains: [
              "A Benar: merangkum perubahan aturan dan kebiasaan pencegahan masing-masing pembicara.",
              "B Salah: justru sekarang mereka bisa (dan ikut) berpartisipasi saat kerja dari rumah.",
              "C Salah: wanita itu duduk 5 menit lebih awal di depan layar rumah agar tidak terlambat, bukan pergi ke kantor.",
              "D Salah: pria itu mengecek mikrofon sehari sebelumnya sebagai pencegahan, bukan karena mikrofonnya rusak."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["37"] = {
    bab: 37,
    title: "聴解[ちょうかい] Bab 37 — Kalimat Pasif (受身形[うけみけい]) & Pencipta (～によって)",
    grammarFocus: "Bentuk Pasif (受身形[うけみけい] / ～られる), pasif langsung, pasif kerugian (迷惑[めいわく]の受身[うけみ]), pencipta/penemu (～によって), bahan (～から/～で)",
    questions: [
      {
        id: "ch37_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di pagi hari di kantor, seorang rekan perempuan menyapa rekan prianya yang tampak lesu.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "どう したんですか。元気[げんき]が ないですね。",
            id: "Ada apa? Kamu kelihatan tidak bersemangat ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]として 一番[いちばん] 自然[しぜん]なのは どれですか。",
        promptId: "Manakah balasan paling alami dari pria tersebut?",
        options: [
          "ええ、課長[かちょう]に 褒[ほ]められて うれしいんです。",
          "友[とも]だちに パーティーに 招待[しょうたい]されました。",
          "今朝[けさ]、電車[でんしゃ]の 中[なか]で 足[あし]を 踏[ふ]まれたんです。",
          "この 絵[え]は 有名[ゆうめい]な 人[ひと]に よって かかれました。"
        ],
        optionsRomaji: [
          "Ee, kachou ni homerarete ureshiin desu.",
          "Tomodachini paatii ni shoutaisaremashita.",
          "Kesa, densha no naka de ashi o fumaretan desu.",
          "Kono e wa yuumeina hito ni yotte kakaremashita."
        ],
        optionsId: [
          "Ya, saya senang karena dipuji kepala seksi.",
          "Saya diundang ke pesta oleh teman.",
          "Tadi pagi kaki saya terinjak di dalam kereta.",
          "Lukisan ini dilukis oleh orang terkenal."
        ],
        answer: 2,
        quickAnswer: "Jawaban yang benar adalah C karena pertanyaan 'kelihatan tidak bersemangat' cocok dijawab dengan pengalaman tidak menyenangkan dalam bentuk pasif kerugian (足[た]を踏[ふ]まれたんです).",
        explain: "Isyarat dengar 元気[げんき]がないですね ('tidak bersemangat') menuntut alasan kejadian buruk. Pola 迷惑[めいわく]の受身[うけみ] (pasif kerugian) [bagian tubuh] を 踏[ふ]まれた ('kaki saya diinjak') mengekspresikan rasa kesal/dirugikan secara alami.",
        optionExplains: [
          "A Salah: dipuji atasan (褒[ほ]められてうれしい) adalah hal menyenangkan, tidak cocok dengan kondisi tidak bersemangat.",
          "B Salah: diundang ke pesta (招待[しょうたい]されました) juga kabar baik, bukan alasan tampak murung.",
          "C Benar: 今朝[けさ]、電車[でんしゃ]の中[なか]で足[た]を踏[ふ]まれたんです adalah bentuk pasif kerugian yang sangat alami untuk menjelaskan penyebab suasana hati buruk.",
          "D Salah: membahas pelukis sebuah lukisan (～によってかかれました) sama sekali tidak nyambung dengan pertanyaan kondisi diri."
        ]
      },
      {
        id: "ch37_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Di kantor, seorang staf pria melapor dengan panik kepada rekan perempuannya tentang kejadian di stasiun.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、ちょっと 困[こま]った ことが ありまして……。",
            id: "Permisi, ada sedikit masalah yang merepotkan..."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "どう したんですか。",
            id: "Ada apa?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "さっき、駅[えき]で 泥棒[どろぼう]に かばんを 盗[と]られたんです。中[なか]に 会社[かいしゃ]の 携帯[けいたい]が 入[はい]って いました。",
            id: "Tadi tas saya dicuri pencuri di stasiun. Di dalamnya ada ponsel perusahaan."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "大変[たいへん]ですね！ まず すぐ 警官[けいかん]に 話[はな]して、それから 部長[ぶちょう]にも 連絡[れんらく]した ほうが いいですよ。",
            id: "Gawat sekali! Sebaiknya pertama-tama segera melapor ke polisi, lalu setelah itu menghubungi kepala departemen juga."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は まず 何[なに]を した ほうが いいですか。",
        promptId: "Apa yang sebaiknya dilakukan pria itu terlebih dahulu?",
        options: [
          "警官[けいかん]に 話[はな]す",
          "部長[ぶちょう]に 連絡[れんらく]する",
          "新[あたら]しい かばんを 買[か]う",
          "駅[えき]で 泥棒[どろぼう]を 探[さが]す"
        ],
        optionsRomaji: [
          "Keikan ni hanasu",
          "Buchou ni renrakusuru",
          "Atarashii kaban o kau",
          "Eki de dorobou o sagasu"
        ],
        optionsId: [
          "Melapor kepada polisi",
          "Menghubungi kepala departemen",
          "Membeli tas baru",
          "Mencari pencuri di stasiun"
        ],
        answer: 0,
        quickAnswer: "Jawaban yang benar adalah A karena rekan wanitanya menyarankan agar pertama-tama segera melapor kepada polisi (まずすぐ警官[けいかん]に話[はな]して).",
        explain: "Pria tersebut menggunakan pasif kerugian 泥棒[どろぼう]にかばんを盗[ぬす]られた ('tas saya dicuri pencuri'). Untuk pertanyaan urutan tugas (まず), dengarkan penanda まず ('pertama-tama') → 警官[けいかん]に話[はな]して, baru diikuti それから ('lalu') → 部長[ぶちょう]にも連絡[れんらく]する.",
        optionExplains: [
          "A Benar: rekan kerja secara eksplisit menyebut まずすぐ警官[けいかん]に話[はな]して sebagai langkah pertama.",
          "B Salah: menghubungi kepala departemen (部長[ぶちょう]に連絡[れんらく]する) adalah langkah kedua setelah melapor ke polisi (それから).",
          "C Salah: membeli tas baru tidak dibicarakan dalam dialog.",
          "D Salah: tidak disarankan mencari pencuri sendiri di stasiun."
        ]
      },
      {
        id: "ch37_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
        situation: "Di sebuah museum seni, pemandu perempuan menjelaskan bangunan museum kepada pengunjung laki-laki.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "こちらの 美術館[びじゅつかん]は 1980 年[ねん]に 日本[にほん]の 有名[ゆうめい]な 建築家[けんちくか]に よって 設計[せっけい]されました。",
            id: "Museum seni ini dirancang pada tahun 1980 oleh seorang arsitek terkenal dari Jepang."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "とても きれいですね。全部[ぜんぶ] 石[いし]で 造[つく]られて いるんですか。",
            id: "Indah sekali ya. Apakah semuanya dibangun dari batu?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "いいえ、外[そと]は 石[いし]ですが、中[なか]の 壁[かべ]は この 町[まち]の 木[き]で 造[つく]られて います。",
            id: "Tidak, bagian luarnya memang batu, tetapi dinding bagian dalamnya dibuat dari kayu kota ini."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "へえ、それで 中[なか]に 入[はい]ると いい においが するんですね。",
            id: "Oh, pantas saja kalau masuk ke dalam tercium aroma yang harum ya."
          }
        ],
        prompt: "この 美術館[びじゅつかん]に ついて 正[ただ]しいのは どれですか。",
        promptId: "Pernyataan manakah yang benar tentang museum seni ini?",
        options: [
          "外国[がいこく]の 科学者[かがくしゃ]に よって 設計[せっけい]された",
          "外[そと]も 中[なか]も 全部[ぜんぶ] 石[いし]で 造[つく]られて いる",
          "外[そと]の 壁[かべ]は 木[き]で 造[つく]られて いる",
          "日本[にほん]の 建築家[けんちくか]が 設計[せっけい]し、中[なか]の 壁[かべ]は 木[き]で 造[つく]られて いる"
        ],
        optionsRomaji: [
          "Gaikoku no kagakusha ni yotte sekkeisareta",
          "Soto mo naka mo zenbu ishi de tsukurarete iru",
          "Soto no kabe wa ki de tsukurarete iru",
          "Nihon no kenchikuka ga sekkeishi, naka no kabe wa ki de tsukurarete iru"
        ],
        optionsId: [
          "Dirancang oleh ilmuwan asing",
          "Bagian luar maupun dalam seluruhnya dibangun dari batu",
          "Dinding bagian luar dibuat dari kayu",
          "Dirancang oleh arsitek Jepang, dan dinding bagian dalamnya dibuat dari kayu"
        ],
        answer: 3,
        quickAnswer: "Jawaban yang benar adalah D karena museum ini dirancang oleh arsitek terkenal Jepang (日本[にほん]の有名[ゆうめい]な建築家[けんちくか]によって設計[せっけい]されました) dan dinding dalamnya terbuat dari kayu (中[なか]の壁[かべ]はこの町[まち]の木[き]で造[つく]られています).",
        explain: "Pola pasif karya/bangunan memakai ～によって + V-受身[うけみ] (建築家[けんちくか]によって設計[せっけい]されました = 'dirancang oleh arsitek'). Bahan fisik yang masih terlihat bentuknya memakai ～で造[つく]られています (外[はず]は石[いし]、中[なか]の壁[かべ]は木[き]). Hati-hati terhadap jebakan kebalikan luar vs dalam.",
        optionExplains: [
          "A Salah: perancangnya adalah arsitek Jepang (日本[にほん]の有名[ゆうめい]な建築家[けんちくか]), bukan ilmuwan asing (外国[がいこく]の科学者[かがくしゃ]).",
          "B Salah: pemandu membantah 全部[ぜんぶ]石[いし] dengan いいえ; hanya bagian luar yang dari batu.",
          "C Salah: terbalik — bagian luar dari batu (外[はず]は石[いし]), sedangkan kayu dipakai untuk dinding dalam (中[なか]の壁[かべ]).",
          "D Benar: menggabungkan kedua informasi kunci secara akurat (arsitek Jepang + dinding dalam dari kayu)."
        ]
      },
      {
        id: "ch37_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
        situation: "Dua mahasiswa mengobrol di koridor kampus tentang kejadian semalam.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "昨日[きのう]の 夜[よる]、雨[あめ]に 降[ふ]られて 大変[たいへん]でしたよ。傘[かさ]を 持[も]って いなかったので。",
            id: "Tadi malam saya kehujanan dan repot sekali lho, soalnya tidak membawa payung."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "あら、濡[ぬ]れて しまいましたか。",
            id: "Wah, jadi basah kuyup ya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ええ。しかも、急[いそ]いで 帰[かえ]ったら、遅[おそ]いって 母[はは]に 叱[しか]られたんです。",
            id: "Ya. Apalagi, waktu buru-buru pulang, saya dimarahi ibu karena pulang terlambat."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "それは ついて いませんでしたね。風邪[かぜ]を ひかないように 気[き]を つけて ください。",
            id: "Wah, sial sekali ya. Hati-hati supaya tidak masuk angin ya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 昨日[きのう]の 夜[よる]、どんな 気持[きも]ちでしたか。",
        promptId: "Bagaimana perasaan wanita itu tadi malam?",
        options: [
          "母[はは]に 褒[ほ]められて とても うれしかった",
          "雨[あめ]に 濡[ぬ]れた うえに 母[はは]にも 叱[しか]られて、いやな 気持[きも]ちだった",
          "傘[かさ]を 貸[か]して もらって 安心[あんしん]した",
          "雨[あめ]が 降[ふ]って 涼[すず]しく なったので よかったと 思[おも]った"
        ],
        optionsRomaji: [
          "Haha ni homerarete totemo ureshikatta",
          "Ame ni nureta ueni hahanimo shikararete, iyana kimochidatta",
          "Kasa o kashite moratte anshinshita",
          "Ame ga futte suzushiku nattanode yokattato omotta"
        ],
        optionsId: [
          "Sangat senang karena dipuji ibu",
          "Merasa kesal/tidak enak karena selain kehujanan juga dimarahi ibu",
          "Merasa lega karena dipinjami payung",
          "Merasa senang karena hujan membuat udara jadi sejuk"
        ],
        answer: 1,
        quickAnswer: "Jawaban yang benar adalah B karena dua bentuk pasif kerugian (雨[あめ]に降[ふ]られて dan 母[はは]に叱[しか]られた) serta ungkapan 大変[たいへん]でした menunjukkan ia mengalami malam yang sial dan tidak menyenangkan.",
        explain: "Dalam bahasa Jepang, kata kerja intransitif seperti 降[ふ]ります yang diubah ke pasif (雨[あめ]に降[ふ]られました) membawa nuansa 迷惑[めいわく] (merasa dirugikan/kehujanan), berbeda dari sekadar 雨[あめ]が降[ふ]りました. Ditambah pasif langsung 母[はは]に叱[しか]られた ('dimarahi ibu') dan komentar ついていませんでしたね ('sial sekali'), nuansanya jelas negatif.",
        optionExplains: [
          "A Salah: ia dimarahi ibu (叱[しか]られた), bukan dipuji (褒[ほ]められた).",
          "B Benar: tepat menangkap nuansa pasif kerugian ganda (kehujanan + dimarahi ibu) yang membuatnya merasa tidak enak/sial.",
          "C Salah: ia tidak membawa payung dan basah kuyup; tidak ada yang meminjaminya payung.",
          "D Salah: 雨[あめ]に降[ふ]られて大変[たいへん]でした menandakan ia kerepotan oleh hujan, bukan senang karena sejuk."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 37 (Sesi 2): Kejadian Kantor & Perjalanan",
        grammarFocus: "受身形[うけみけい] (pasif langsung & pasif kerugian 迷惑[めいわく]の受身[うけみ]), ～によって (pelaku/pencipta), ～から/～で (bahan)",
        questions: [
          {
            id: "ch37_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di halte bus yang ramai, seorang rekan kerja perempuan bertanya kepada rekan prianya yang tampak kesakitan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "どう したんですか。さっきの バスで 何[なに]か あったんですか。",
                id: "Ada apa? Apakah terjadi sesuatu di bus tadi?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari pria tersebut?",
            options: [
              "ええ、友達[ともだち]に 席[せき]を ゆずりました。",
              "いいえ、バスに 乗[の]られて 楽[たの]しかったです。",
              "ええ、みんなに 荷物[にもつ]を 持[も]たせました。",
              "ええ、混[こ]んで いて、隣[となり]の 人[ひと]に 足[あし]を 踏[ふ]まれたんです。"
            ],
            optionsRomaji: [
              "Ee, tomodachi ni seki o yuzurimashita.",
              "Iie, basu ni norarete tanoshikatta desu.",
              "Ee, minna ni nimotsu o motasemashita.",
              "Ee, konde ite, tonari no hito ni ashi o fumareta ndesu."
            ],
            optionsId: [
              "Ya, saya memberikan kursi kepada teman.",
              "Tidak, saya dinaiki bus dan itu menyenangkan.",
              "Ya, saya menyuruh semua orang membawa barang.",
              "Ya, karena penuh sesak, kaki saya terinjak oleh orang di sebelah."
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena bentuk pasif 足[た]を踏[ふ]まれたんです menjelaskan kejadian tidak menyenangkan di bus penuh.",
            explain: "Pertanyaan どうしたんですか ('ada apa?') muncul saat melihat seseorang tampak bermasalah. Ungkapan pasif 隣[となり]の人[ひと]に足[た]を踏[ふ]まれた ('kaki saya diinjak orang sebelah') secara alami menjelaskan rasa sakit atau ketidaknyamanan yang dialami.",
            optionExplains: [
              "A Salah: memberikan kursi adalah tindakan baik dan bukan penyebab tampak kesakitan.",
              "B Salah: バスに乗[の]られて tidak wajar secara makna dan bertentangan dengan situasi tidak enak.",
              "C Salah: bentuk kausatif 持[も]たせました ('menyuruh membawa') tidak cocok menjawab pertanyaan kejadian yang menimpa dirinya.",
              "D Benar: kalimat pasif langsung dengan nuansa dirugikan yang sangat umum terjadi di transportasi penuh."
            ]
          },
          {
            id: "ch37_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di kantor, seorang staf perempuan melapor kepada kepala seksi bahwa catatan rapatnya tidak ditemukan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "課長[かちょう]、すみません。今朝[けさ] 作[つく]った 会議[かいぎ]の メモが 見[み]つからないんです。",
                id: "Pak Kepala Seksi, maaf. Catatan rapat yang saya buat pagi ini tidak ketemu."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ああ、さっき 田中[たなか]さんに 別[べつ]の ファイルと 一緒[いっしょ]に 片[かた]づけられた かもしれませんよ。",
                id: "Oh, mungkin tadi dibereskan oleh Pak Tanaka bersama berkas lain."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "本当[ほんとう]ですか。今[いま]すぐ 田中[たなか]さんに 聞[き]いて きます。",
                id: "Benarkah? Saya akan segera bertanya kepada Pak Tanaka."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いえ、田中[たなか]さんは 今[いま] 外出中[がいしゅつちゅう]です。パソコンに データが 残[のこ]って いるなら、もう一度[いちど] 印刷[いんさつ]して もらえますか。",
                id: "Jangan, Pak Tanaka sedang keluar kantor sekarang. Kalau datanya masih ada di komputer, bisakah kamu mencetaknya sekali lagi?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan wanita itu setelah ini?",
            options: [
              "パソコンから 会議[かいぎ]の メモを もう一度[いちど] 印刷[いんさつ]します",
              "外出中[がいしゅつちゅう]の 田中[たなか]さんに 電話[でんわ]を かけます",
              "課長[かちょう]に 叱[しか]られた 理由[りゆう]を 調[しら]べます",
              "田中[たなか]さんの 机[つくえ]の 中[なか]を 勝手[かって]に 探[さが]します"
            ],
            optionsRomaji: [
              "Pasokon kara kaigi no memo o mou ichido insatsu shimasu",
              "Gaishutsu chuu no Tanaka-san ni denwa o kakemasu",
              "Kachou ni shikarareta riyuu o shirabemasu",
              "Tanaka-san no tsukue no naka o katte ni sagashimasu"
            ],
            optionsId: [
              "Mencetak ulang catatan rapat dari komputer",
              "Menelepon Pak Tanaka yang sedang di luar",
              "Mencari tahu alasan dimarahi kepala seksi",
              "Mencari di dalam meja Pak Tanaka tanpa izin"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena Tanaka sedang keluar kantor sehingga kepala seksi meminta wanita itu mencetak ulang catatan rapat dari komputer.",
            explain: "Perhatikan kalimat pasif 田中[たなか]さんに片[かた]づけられた ('dibereskan oleh Tanaka'). Walau wanita itu sempat ingin menemui Tanaka, kepala seksi meralat dengan いえ dan memberi tugas baru: mencetak ulang data dari komputer.",
            optionExplains: [
              "A Benar: sesuai permintaan terakhir kepala seksi (もう一度[いちど]印刷[いんさつ]してもらえますか).",
              "B Salah: tidak ada arahan menelepon Tanaka yang sedang keluar.",
              "C Salah: wanita itu tidak dimarahi oleh kepala seksi.",
              "D Salah: mencari di meja orang lain tidak disarankan dalam dialog."
            ]
          },
          {
            id: "ch37_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Di toko kerajinan daerah, penjaga toko menjelaskan tentang cangkir kayu dan festival lokal kepada pelanggan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この きれいな コップは 何[なに]から 作[つく]られて いますか。",
                id: "Cangkir yang indah ini dibuat dari bahan apa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "これは 地元[じもと]の 特別[とくべつ]な 木[き]で 作[つく]られて います。軽[かる]くて 壊[こわ]れにくいんですよ。",
                id: "Ini dibuat dari kayu khusus daerah sini. Ringan dan tidak mudah pecah lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "へえ。昔[むかし]の 人[ひと]が 考[かんが]えた 技術[ぎじゅつ]ですか。",
                id: "Wah. Apakah itu teknik yang dipikirkan orang zaman dulu?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、百年[ひゃくねん]ほど 前[まえ]に 有名[ゆうめい]な 職人[しょくにん]に よって 考[かんが]えられました。毎年[まいとし] 秋[あき]に この 町[まち]で 工芸品[こうげいひん]の まつりも 開[ひら]かれて います。",
                id: "Ya, sekitar seratus tahun lalu tekniknya diciptakan oleh perajin terkenal. Setiap musim gugur di kota ini juga diadakan festival kerajinan."
              }
            ],
            prompt: "この コップに ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar mengenai cangkir ini?",
            options: [
              "外国[がいこく]から 輸入[ゆにゅう]された ガラスで 作[つく]られて います",
              "去年[きょねん] 若[わか]い 学生[がくせい]に よって デザインされました",
              "地元[じもと]の 木[き]を 材料[ざいりょう]にして、昔[むかし]の 職人[しょくにん]の 技術[ぎじゅつ]で 作[つく]られて います",
              "毎年[まいとし] 春[はる]の まつりだけで 売[う]られて います"
            ],
            optionsRomaji: [
              "Gaikoku kara yunyuu sareta garasu de tsukurarete imasu",
              "Kyonen wakai gakusei ni yotte dezain saremashita",
              "Jimoto no ki o zairyou ni shite, mukashi no shokunin no gijutsu de tsukurarete imasu",
              "Mainichi haru no matsuri dake de urarete imasu"
            ],
            optionsId: [
              "Dibuat dari kaca impor luar negeri",
              "Didesain oleh mahasiswa muda tahun lalu",
              "Berbahan kayu lokal dan dibuat dengan teknik perajin zaman dulu",
              "Hanya dijual pada festival musim semi setiap tahun"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena cangkir tersebut dibuat dari kayu khusus lokal (地元[じもと]の特別[とくべつ]な木[き]で作[つく]られています) dengan teknik perajin sekitar 100 tahun lalu.",
            explain: "Dialog ini memuat tiga pola inti Bab 37: bahan yang masih terlihat sifat aslinya menggunakan ～で作[つく]られています, pencipta/penemu menggunakan ～によって考[かんが]えられました, serta penyelenggaraan acara dengan ～が開[ひら]かれています.",
            optionExplains: [
              "A Salah: bahannya kayu lokal (地元[じもと]の特別[とくべつ]な木[き]), bukan kaca impor.",
              "B Salah: diciptakan oleh perajin terkenal sekitar 100 tahun lalu, bukan mahasiswa tahun lalu.",
              "C Benar: tepat mencocokkan bahan kayu lokal dan asal teknik pembuatannya.",
              "D Salah: festival diadakan di musim gugur (秋[あき]), dan toko ini tetap menjualnya sehari-hari."
            ]
          },
          {
            id: "ch37_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua teman mengobrol di kafe tentang kejadian tidak menyenangkan yang dialami si perempuan kemarin.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "きのう、せっかく 新[あたら]しい 白[しろ]い 靴[くつ]を はいて 出[で]かけたのに、道[みち]で 走[はし]って きた 犬[いぬ]に 飛[と]びつかれて しまったの。",
                id: "Kemarin, padahal aku sudah sengaja memakai sepatu putih baru untuk pergi keluar, eh malah dilompati anjing yang berlari di jalan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "うわあ、それで 靴[くつ]は 大丈夫[だいじょうぶ]だった？",
                id: "Wah, terus sepatunya tidak apa-apa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "泥[どろ]が ついて 真[ま]っ黒[くろ]に なったわ。帰[かえ]りに 電車[でんしゃ]の 中[なか]でも 隣[となり]の 人[ひと]に じろじろ 見[み]られるし、最悪[さいあく]だった。",
                id: "Kena lumpur sampai jadi hitam pekat. Waktu pulang di dalam kereta juga dilihatin terus oleh orang sebelah, benar-benar menyebalkan."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は きのう どんな 気持[きも]ちでしたか。",
            promptId: "Bagaimanakah perasaan wanita itu kemarin?",
            options: [
              "かわいい 犬[いぬ]に 会[あ]えて とても うれしかった",
              "靴[くつ]を 汚[よご]されたうえ 電車[でんしゃ]でも 見[み]られて、嫌[いや]な 気持[きも]ちだった",
              "新[あたら]しい 靴[くつ]を 電車[でんしゃ]の 人[ひと]に 褒[ほ]められて 誇[ほこ]らしかった",
              "犬[いぬ]の 飼[か]い主[ぬし]に 謝[あやま]られて、すぐ 気分[きぶん]が 直[なお]った"
            ],
            optionsRomaji: [
              "Kawaii inu ni aete totemo ureshikatta",
              "Kutsu o yogosareta ue densha de mo mirarete, iya na kimochi datta",
              "Atarashii kutsu o densha no hito ni homerarete hokorashikatta",
              "Inu no kainushi ni ayamararete, sugu kibun ga naotta"
            ],
            optionsId: [
              "Sangat senang karena bisa bertemu anjing lucu",
              "Merasa kesal karena sepatunya dikotori sekaligus dipandangi di kereta",
              "Merasa bangga karena sepatu barunya dipuji penumpang kereta",
              "Perasaannya langsung membaik setelah dimintai maaf pemilik anjing"
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena dua pasif kerugian (犬[いぬ]に飛[と]びつかれてしまった dan じろじろ見[み]られる) serta kata 最悪[さいあく]だった menunjukkan rasa kesal.",
            explain: "Dalam kalimat pasif 迷惑[めいわく]の受身[うけみ], subjek merasa dirugikan oleh tindakan pihak lain: 飛[と]びつかれてしまった ('telanjur dilompati') dan じろじろ見[み]られる ('dipandangi terus-menerus'), ditutup penegas 最悪[さいあく]だった ('payah/menyebalkan sekali').",
            optionExplains: [
              "A Salah: konteksnya せっかく～のに dan 最悪[さいあく]だった, sama sekali bukan perasaan senang.",
              "B Benar: merangkum dua kejadian merugikan dan emosi kesal pembicara.",
              "C Salah: ia dipandangi karena sepatunya kotor berlumpur, bukan dipuji.",
              "D Salah: pemilik anjing dan permintaan maaf tidak disebutkan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 37 (Sesi 3): Simulasi Ujian — Pasif Kerugian & Sejarah",
        grammarFocus: "迷惑[めいわく]の受身[うけみ] vs 通常[つうじょう]の受身[うけみ], ～によって (penemu/penulis/perancang), ～から (bahan berubah) vs ～で (bahan terlihat)",
        questions: [
          {
            id: "ch37_s3_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang tamu hotel melihat lukisan tua di lobi lalu bertanya kepada petugas resepsionis.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ロビーに 飾[かざ]って ある あの 大[おお]きい 絵[え]は、だれに よって 描[か]かれたんですか。",
                id: "Lukisan besar yang dipajang di lobi itu dilukis oleh siapa?"
              }
            ],
            prompt: "係[かかり]の 人[ひと]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari petugas tersebut?",
            options: [
              "いいえ、絵[え]に よって 飾[かざ]られました。",
              "百年前[ひゃくねんまえ]に この 町[まち]の 有名[ゆうめい]な 画家[がか]に よって 描[か]かれました。",
              "はい、わたしを 描[か]いて もらいました。",
              "木[き]から 作[つく]られて いますから、壊[こわ]れません。"
            ],
            optionsRomaji: [
              "Iie, e ni yotte kazararemashita.",
              "Hyakunen mae ni kono machi no yuumei na gaka ni yotte kakaremashita.",
              "Hai, watashi o kaite moraimashita.",
              "Ki kara tsukurarete imasu kara, kowaremasen."
            ],
            optionsId: [
              "Tidak, itu dipajang oleh lukisan.",
              "Dilukis oleh pelukis terkenal kota ini seratus tahun lalu.",
              "Ya, saya meminta dilukiskan diri saya.",
              "Karena dibuat dari kayu, jadi tidak rusak."
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena pertanyaan kata tanya だれによって ('oleh siapa') dijawab langsung dengan pelaku pencipta menggunakan ～によって描[か]かれました.",
            explain: "Pola pasif karya seni/penemuan memakai ～によって + kata kerja pasif (描[か]かれました). Pertanyaan kata tanya tidak boleh dijawab はい atau いいえ.",
            optionExplains: [
              "A Salah: tidak menjawab dengan いいえ, dan 絵[え]によって ('oleh lukisan') secara gramatikal keliru.",
              "B Benar: tepat menyebutkan pencipta karya dengan pola pasif ～によって描[か]かれました.",
              "C Salah: pertanyaan kata tanya tidak dijawab はい, dan maknanya tidak nyambung.",
              "D Salah: tidak menjawab siapa pelukisnya."
            ]
          },
          {
            id: "ch37_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di ruang kerja, dua rekan membahas komputer yang kabelnya tercabut dan panggilan rapat mendadak.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あれ、ぼくの パソコン、画面[がめん]が つきません。昨日[きのう]、だれかに コンセントを 抜[ぬ]かれたのかも。",
                id: "Lho, komputerku layarnya tidak mau menyala. Kemarin mungkin kabel colokannya dicabut seseorang."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "あっ、ごめんなさい！ さっき 掃除機[そうじき]を 使[つか]った 人[ひと]が 間違[まちが]えて 抜[ぬ]いたと 思[おも]います。データ、消[き]えましたか。",
                id: "Ah, maaf! Sepertinya orang yang tadi memakai penyedot debu tidak sengaja mencabutnya. Datanya hilang?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "自動[じどう]で 保存[ほぞん]されて いたので 助[たす]かりました。ただ、今[いま] すぐ 部長[ぶちょう]に 呼[よ]ばれて いて、会議室[かいぎしつ]へ 行[い]かなければ ならないんです。",
                id: "Untungnya tersimpan otomatis jadi tertolong. Hanya saja, sekarang saya sedang dipanggil Pak Kepala Departemen, jadi harus pergi ke ruang rapat."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "わかりました。コンセントは わたしが 差[さ]し直[なお]して おきますから、先[さき]に 会議室[かいぎしつ]へ どうぞ。",
                id: "Baik, mengerti. Colokannya biar saya pasang kembali, silakan ke ruang rapat duluan."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから まず 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu terlebih dahulu setelah ini?",
            options: [
              "掃除機[そうじき]を 使[つか]って 机[つくえ]の 周[まわ]りを 掃除[そうじ]します",
              "消[き]えた データを 一[いち]から 作[つく]り直[なお]します",
              "コンセントを 差[さ]し直[なお]してから 帰[かえ]ります",
              "部長[ぶちょう]に 呼[よ]ばれた 会議室[かいぎしつ]へ 向[む]かいます"
            ],
            optionsRomaji: [
              "Soujiki o tsukatte tsukue no mawari o souji shimasu",
              "Kieta deeta o ichi kara tsukurinaoshimasu",
              "Konsento o sashinaoshite kara kaerimasu",
              "Buchou ni yobareta kaigishitsu e mukaimasu"
            ],
            optionsId: [
              "Membersihkan sekitar meja dengan penyedot debu",
              "Membuat ulang data yang hilang dari awal",
              "Memasang kembali colokan lalu pulang",
              "Menuju ruang rapat karena dipanggil kepala departemen"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena rekan perempuannya akan memasang kembali colokan agar pria itu bisa langsung menuju ruang rapat memenuhi panggilan kepala departemen (部長[ぶちょう]に呼[よ]ばれていて).",
            explain: "Terdapat dua kalimat pasif: だれかにコンセントを抜[ぬ]かれた ('kabelnya dicabut seseorang') dan 部長[ぶちょう]に呼[よ]ばれている ('sedang dipanggil kepala departemen'). Karena data tersimpan otomatis dan colokan ditangani rekannya, tindakan pertamanya adalah menuju ruang rapat.",
            optionExplains: [
              "A Salah: penyedot debu dipakai sebelumnya oleh orang lain, bukan tugas pria tersebut.",
              "B Salah: datanya tersimpan otomatis sehingga tidak hilang.",
              "C Salah: rekan perempuannya yang akan memasang kembali colokan tersebut.",
              "D Benar: sesuai situasi 部長[ぶちょう]に呼[よ]ばれている dan ajakan 先[さき]に会議室[かいぎしつ]へどうぞ."
            ]
          },
          {
            id: "ch37_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Seorang pemandu wisata menjelaskan jembatan bersejarah dan minuman khas di kawasan wisata.",
            audioLines: [
              {
                speaker: "ガイド",
                gender: "female",
                slot: 0,
                jp: "皆様[みなさま]、右手[みぎて]に 見[み]える 石[いし]の 橋[はし]は、江戸時代[えどじだい]に 地元[じもと]の 大工[だいく]たちに よって 造[つく]られました。何度[なんど]も 大雨[おおあめ]に 降[ふ]られましたが、今[いま]も 丈夫[じょうぶ]に 残[のこ]って います。また、橋[はし]の 近[ちか]くの 店[みせ]では、米[こめ]から 作[つく]られる 甘[あま]い 飲[の]み物[もの]が 売[う]られて おり、世界中[せかいじゅう]から 来[き]た 観光客[かんこうきゃく]に 飲[の]まれて います。",
                id: "Bapak/Ibu sekalian, jembatan batu yang terlihat di sebelah kanan dibangun oleh para tukang bangunan setempat pada zaman Edo. Meski berkali-kali diguyur hujan lebat, hingga kini masih berdiri kokoh. Selain itu, di toko dekat jembatan dijual minuman manis yang dibuat dari beras dan diminum oleh wisatawan yang datang dari seluruh dunia."
              }
            ],
            prompt: "ガイドの 説明[せつめい]と 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan penjelasan pemandu wisata?",
            options: [
              "橋[はし]は 昔[むかし]の 大工[だいく]が 造[つく]り、近[ちか]くでは 米[こめ]を 原料[げんりょう]にした 飲[の]み物[もの]が 売[う]られて いる",
              "橋[はし]は 最近[さいきん] 木[き]で 造[つく]り直[なお]されたばかりである",
              "大雨[おおあめ]で 橋[はし]が 流[なが]されたため、今[いま]は 渡[わた]ることが できない",
              "近[ちか]くの 店[みせ]の 飲[の]み物[もの]は 地元[じもと]の 人[ひと]だけに 飲[の]まれて いる"
            ],
            optionsRomaji: [
              "Hashi wa mukashi no daiku ga tsukuri, chikaku de wa kome o genryou ni shita nomimono ga urarete iru",
              "Hashi wa saikin ki de tsukurinaosareta bakari de aru",
              "Ooame de hashi ga nagasareta tame, ima wa wataru koto ga dekinai",
              "Chikaku no mise no nomimono wa jimoto no hito dake ni nomarete iru"
            ],
            optionsId: [
              "Jembatan dibangun tukang zaman dulu, dan di dekatnya dijual minuman berbahan dasar beras",
              "Jembatan baru saja dibangun ulang dengan bahan kayu",
              "Karena hanyut oleh hujan lebat, jembatan kini tidak bisa diseberangi",
              "Minuman di toko terdekat hanya diminum oleh warga setempat"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena jembatan batu dibangun tukang zaman Edo (大工[だいく]たちによって造[つく]られました) dan minuman manis dibuat dari beras (米[こめ]から作[つく]られる).",
            explain: "Monolog ini menggabungkan pasif pencipta (大工[だいく]たちによって造[つく]られました), pasif kejadian alam (大雨[おおあめ]に降[ふ]られました), dan pasif bahan yang berubah wujud (米[こめ]から作[つく]られる — memakai から karena beras berubah bentuk menjadi minuman).",
            optionExplains: [
              "A Benar: seluruh detail sesuai informasi tentang jembatan batu zaman Edo dan minuman dari beras.",
              "B Salah: jembatan terbuat dari batu pada zaman Edo dan masih utuh, bukan baru dibangun kayu.",
              "C Salah: meskipun sering diguyur hujan lebat, jembatan tetap kokoh (今[いま]も丈夫[じょうぶ]に残[のこ]っています).",
              "D Salah: minuman tersebut diminum oleh wisatawan dari seluruh dunia (世界中[せかいじゅう]から来[き]た観光客[かんこうきゃく]に飲[の]まれています)."
            ]
          },
          {
            id: "ch37_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di ruang tamu rumah, seorang kakak laki-laki mengeluh kepada adiknya tentang kejadian pagi tadi.",
            audioLines: [
              {
                speaker: "兄[あに]",
                gender: "male",
                slot: 0,
                jp: "ちょっと 聞[き]いて よ。今朝[けさ]、大切[たいせつ]に して いた ケーキを 弟[おとうと]に 食[た]べられちゃったんだ。",
                id: "Dengar deh. Pagi ini kue yang kusimpan baik-baik malah dimakan habis oleh adik bungsu."
              },
              {
                speaker: "妹[いもうと]",
                gender: "female",
                slot: 1,
                jp: "えっ、冷蔵庫[れいぞうこ]に 名前[なまえ]を 書[か]いて 置[お]いたのに？",
                id: "Hah, padahal sudah kamu tulis namamu di kulkas?"
              },
              {
                speaker: "兄[あに]",
                gender: "male",
                slot: 0,
                jp: "そうなんだよ。しかも 母[はは]に 「自分[じぶん]で 食[た]べたんでしょ」と 疑[うたが]われるし、もう がっかりだよ。",
                id: "Iya nih. Mana Ibu malah mencurigaiku 'Kamu makan sendiri kan?', benar-benar bikin kecewa."
              }
            ],
            prompt: "兄[あに]は 何[なに]に 一番[いちばん] がっかりして いますか。",
            promptId: "Hal apakah yang paling membuat sang kakak kecewa?",
            options: [
              "ケーキを 冷蔵庫[れいぞうこ]に しまわなかったこと",
              "妹[いもうと]に 名前[なまえ]を 書[か]くように 言[い]われたこと",
              "弟[おとうと]に ケーキを 食[た]べられたうえ、母[はは]にも 疑[うたが]われたこと",
              "自分[じぶん]で ケーキを 買[か]いに 行[い]かなければ ならないこと"
            ],
            optionsRomaji: [
              "Keeki o reizouko ni shimawanakatta koto",
              "Imouto ni namae o kaku you ni iwareta koto",
              "Otouto ni keeki o taberareta ue, haha ni mo utagawareta koto",
              "Jibun de keeki o kai ni ikanakereba naranai koto"
            ],
            optionsId: [
              "Karena lupa menaruh kue di dalam kulkas",
              "Karena disuruh adik perempuan menulis nama",
              "Karena kuenya dimakan adik bungsu sekaligus dicurigai oleh ibu",
              "Karena harus pergi membeli kue sendiri"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena sang kakak mengalami dua hal pasif kerugian beruntun: kue dimakan adik (食[た]べられちゃった) dan dicurigai ibu (疑[うたが]われるし).",
            explain: "Bentuk kasual 食[た]べられちゃった adalah gabungan pasif 食[た]べられた + てしまった yang kuat mengekspresikan penyesalan/kejengkelan. Ditambah partikel しかも ('mana ditambah lagi...') dengan pasif 疑[うたが]われる, nuansa kekecewaannya ganda.",
            optionExplains: [
              "A Salah: ia sudah menaruh kue dengan menulis nama di kulkas.",
              "B Salah: adik perempuan hanya bertanya heran (名前[なまえ]を書[か]いておいたのに？), bukan menyuruh.",
              "C Benar: tepat menangkap dua penyebab kekecewaan dari dua kalimat pasif tersebut.",
              "D Salah: membeli kue baru tidak dibicarakan."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["38"] = {
    bab: 38,
    title: "聴解[ちょうかい] Bab 38 — Nominalisasi (～のは / ～のが / ～のを)",
    grammarFocus: "Nominalisasi V-辞書形[じしょけい] + のは [KS], ～のが 好[す]き/上手[じょうず], ～のを 忘[わす]れました/知[し]っています, penegas ～のは [N] です",
    questions: [
      {
        id: "ch38_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Menjelang jam pulang kantor, rekan kerja perempuan mengecek ruangan rapat kepada rekan prianya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "会議室[かいぎしつ]の パソコン、電源[でんげん]を 切[き]りましたか。",
            id: "Komputer di ruang rapat, apakah dayanya sudah dimatikan?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]として 一番[いちばん] 自然[しぜん]なのは どれですか。",
        promptId: "Manakah balasan paling alami dari pria tersebut?",
        options: [
          "あ、いけない！ 切[き]るのを 忘[わす]れました。今[いま] 消[け]して 来[き]ます。",
          "ええ、電源[でんげん]を 切[き]るのが 上手[じょうず]です。",
          "いいえ、電源[でんげん]を 切[き]ったのは 会議室[かいぎしつ]です。",
          "はい、電源[でんげん]が 入[はい]ったのを 知[し]りません。"
        ],
        optionsRomaji: [
          "A, ikenai! kiruno o wasuremashita. ima keshite kimasu.",
          "Ee, dengen o kirunoga jouzu desu.",
          "Iie, dengen o kittano wa kaigishitsu desu.",
          "Hai, dengen ga haittano o shirimasen."
        ],
        optionsId: [
          "Ah, gawat! Saya lupa mematikannya. Sekarang saya akan pergi mematikannya.",
          "Ya, saya pandai mematikan daya listrik.",
          "Tidak, yang mematikan daya adalah ruang rapat.",
          "Ya, saya tidak tahu bahwa dayanya menyala."
        ],
        answer: 0,
        quickAnswer: "Jawaban yang benar adalah A karena pola V-辞書形[じしょけい] + のを忘[わす]れました (切[き]るのを忘[わす]れました) adalah tanggapan alami ketika baru sadar lupa mematikan komputer.",
        explain: "Di depan 忘[わす]れました wajib menggunakan nominalisasi のを (bukan ことを). Pilihan A (あ、いけない！切[き]るのを忘[わす]れました) langsung menjawab pertanyaan konfirmasi apakah sudah mematikan daya komputer.",
        optionExplains: [
          "A Benar: 切[き]るのを忘[わす]れました ('lupa mematikan') diikuti tindakan segera 今[いま]消[け]して来[き]ます sangat tepat secara tata bahasa dan situasi.",
          "B Salah: 切[き]るのが上手[じょうず]です ('pandai mematikan daya') tidak sesuai konteks pertanyaan ya/tidak tentang sudah dimatikan atau belum.",
          "C Salah: pola penegas 切[き]ったのは会議室[かいぎしつ]です keliru makna karena ruang rapat tidak bisa mematikan daya, atau tidak menjawab pertanyaan.",
          "D Salah: menjawab はい lalu menyatakan 知[し]らない tidak nyambung dengan pertanyaan apakah ia sudah mematikannya."
        ]
      },
      {
        id: "ch38_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Di ruang kantor, staf senior perempuan mengingatkan staf baru laki-laki tentang surat edaran (回覧[かいらん]).",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "木村[きむら]さん、この 回覧[かいらん]を 読[よ]みましたか。",
            id: "Pak Kimura, apakah sudah membaca surat edaran ini?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "はい、さっき 読[よ]みました。次[つぎ]の 人[ひと]に 渡[わた]せば いいですか。",
            id: "Ya, tadi sudah saya baca. Apakah tinggal saya serahkan ke orang berikutnya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あ、ちょっと 待[ま]って。読[よ]んだら、ここへ はんこを 押[お]すのを 忘[わす]れないで ください。",
            id: "Ah, tunggu sebentar. Setelah membaca, jangan lupa mengecap stempel di sini ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "すみません、忘[わす]れて いました。すぐ 押[お]してから 佐藤[さとう]さんに 渡[わた]します。",
            id: "Maaf, saya kelupaan. Saya akan segera mengecapnya dulu lalu menyerahkannya ke Bu Sato."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は まず 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan pria itu terlebih dahulu?",
        options: [
          "回覧[かいらん]を もう一度[いちど] 読[よ]みます",
          "すぐ 佐藤[さとう]さんに 回覧[かいらん]を 渡[わた]します",
          "回覧[かいらん]に はんこを 押[お]します",
          "書類[しょるい]を 整理[せいり]します"
        ],
        optionsRomaji: [
          "Kairan o mouichido yomimasu",
          "Sugu satou-sanni kairan o watashimasu",
          "Kairan ni hanko o oshimasu",
          "Shorui o seirishimasu"
        ],
        optionsId: [
          "Membaca surat edaran sekali lagi",
          "Segera menyerahkan surat edaran kepada Bu Sato",
          "Mengecap stempel pada surat edaran",
          "Merapikan dokumen"
        ],
        answer: 2,
        quickAnswer: "Jawaban yang benar adalah C karena pria itu berkata akan segera mengecap stempel terlebih dahulu (すぐ押[お]してから) sebelum menyerahkannya kepada Bu Sato.",
        explain: "Peringatan はんこを押[お]すのを忘[わす]れないでください ('jangan lupa mengecap stempel') memakai pola V-辞書形[じしょけい] + のを忘[わす]れないでください. Urutan tindakannya jelas di kalimat terakhir: すぐ押[お]してから佐藤[さとう]さんに渡[わた]します.",
        optionExplains: [
          "A Salah: ia sudah membacanya tadi (さっき読[よ]みました) dan tidak diminta membaca ulang.",
          "B Salah: menyerahkan ke Bu Sato dilakukan setelah mengecap stempel (押[お]してから), bukan langsung sekarang.",
          "C Benar: ia lupa mengecap stempel dan memutuskan segera mengecapnya dulu sebelum mengoper surat edaran.",
          "D Salah: merapikan dokumen tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch38_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
        situation: "Dua rekan kerja berbincang di ruang istirahat mengenai kabar Pak Tanaka.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "田中[たなか]さんが 先週[せんしゅう] 退院[たいいん]したのを 知[し]って いますか。",
            id: "Apakah kamu tahu bahwa Pak Tanaka sudah keluar dari rumah sakit minggu lalu?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "えっ、本当[ほんとう]ですか。入院[にゅういん]して いたのは 知[し]って いましたが、もう 退院[たいいん]したんですね。",
            id: "Eh, benarkah? Saya memang tahu beliau sedang dirawat di rumah sakit, tapi ternyata sudah keluar ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "ええ、だいぶ 元気[げんき]に なった そうです。会社[かいしゃ]に 来[く]るのは 来週[らいしゅう]の 月曜日[げつようび]だそうですよ。",
            id: "Ya, katanya sudah jauh lebih sehat. Katanya beliau mulai masuk kantor hari Senin minggu depan."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "そうですか、安心[あんしん]しました。",
            id: "Begitu ya, saya jadi lega."
          }
        ],
        prompt: "女[おんな]の 人[ひと]が 知[し]らなかった ことは 何[なに]ですか。",
        promptId: "Hal apa yang belum diketahui oleh wanita tersebut?",
        options: [
          "田中[たなか]さんが 入院[にゅういん]して いたこと",
          "田中[たなか]さんが 先週[せんしゅう] 退院[たいいん]したこと",
          "田中[たなか]さんが 同[おな]じ 会社[かいしゃ]の 人[ひと]だということ",
          "田中[たなか]さんが 病院[びょういん]に 行[い]ったこと"
        ],
        optionsRomaji: [
          "Tanaka-sanga nyuuinshite itakoto",
          "Tanaka-sanga senshuu taiinshitakoto",
          "Tanaka-sanga onaji kaisha no hitodatoiukoto",
          "Tanaka-sanga byouin ni ittakoto"
        ],
        optionsId: [
          "Bahwa Pak Tanaka sedang dirawat di rumah sakit",
          "Bahwa Pak Tanaka sudah keluar dari rumah sakit minggu lalu",
          "Bahwa Pak Tanaka adalah orang dari perusahaan yang sama",
          "Bahwa Pak Tanaka pergi ke rumah sakit"
        ],
        answer: 1,
        quickAnswer: "Jawaban yang benar adalah B karena wanita itu sudah tahu Pak Tanaka dirawat (入院[にゅういん]していたのは知[し]っていましたが), tetapi baru kaget mendengar beliau sudah keluar minggu lalu (もう退院[たいいん]したんですね).",
        explain: "Pola V-た + のを知[し]っていますか menanyakan apakah lawan bicara mengetahui suatu peristiwa. Perhatikan kontras partikel が: 入院[にゅういん]していたのは知[し]っていましたが ('tahu bahwa dirawat, TETAPI...') diikuti reaksi terkejut えっ、本当[ほんとう]ですか…もう退院[たいいん]したんですね.",
        optionExplains: [
          "A Salah: ia menyatakan secara langsung sudah mengetahui kabar rawat inap tersebut (入院[にゅういん]していたのは知[し]っていました).",
          "B Benar: ia terkejut mendengar Pak Tanaka sudah keluar dari rumah sakit minggu lalu (先週[せんしゅう]退院[たいいん]したの).",
          "C Salah: keduanya berbicara sebagai rekan sekantor yang sudah mengenal Pak Tanaka.",
          "D Salah: ia sudah tahu Pak Tanaka dirawat di rumah sakit."
        ]
      },
      {
        id: "ch38_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
        situation: "Dua mahasiswa membicarakan sifat saudara kembar teman mereka, Yuka dan Mika.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ユカさんと ミカさんは 双子[ふたご]の 姉妹[しまい]ですが、性格[せいかく]は ずいぶん 違[ちが]いますね。",
            id: "Yuka dan Mika adalah saudara kembar perempuan, tetapi sifatnya sangat berbeda ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ。外[そと]で スポーツを するのが 好[す]きなのは ユカさんです。",
            id: "Ya. Yang suka berolahraga di luar ruangan adalah Yuka."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "じゃあ、部屋[へや]を きちんと 整理[せいり]したり、料理[りょうり]を 作[つく]ったり するのが 上手[じょうず]なのは ミカさんですか。",
            id: "Kalau begitu, yang pandai merapikan kamar dengan rapi dan memasak adalah Mika ya?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "そうです。ミカさんは おとなしくて、動物[どうぶつ]の 世話[せわ]を するのも 好[す]きなんです。",
            id: "Betul. Mika itu pendiam, dan dia juga suka merawat hewan."
          }
        ],
        prompt: "ミカさんに ついて 正[ただ]しいのは どれですか。",
        promptId: "Pernyataan manakah yang benar tentang Mika?",
        options: [
          "外[そと]で スポーツを するのが 大好[だいす]きだ",
          "部屋[へや]を 整理[せいり]するのが あまり 上手[じょうず]ではない",
          "ユカさんと 性格[せいかく]が よく 似[に]て いる",
          "料理[りょうり]や 整理[せいり]が 上手[じょうず]で、動物[どうぶつ]の 世話[せわ]も 好[す]きだ"
        ],
        optionsRomaji: [
          "Soto de supootsu o surunoga daisukida",
          "Heya o seirisurunoga amari jouzudehanai",
          "Yuka-santo seikaku ga yoku nite iru",
          "Ryouri ya seiri ga jouzu de, doubutsu no sewa mo sukida"
        ],
        optionsId: [
          "Sangat suka berolahraga di luar ruangan",
          "Tidak terlalu pandai merapikan kamar",
          "Sifatnya sangat mirip dengan Yuka",
          "Pandai memasak dan merapikan kamar, serta suka merawat hewan"
        ],
        answer: 3,
        quickAnswer: "Jawaban yang benar adalah D karena struktur penegas ～のはミカさんです mengonfirmasi bahwa Mika pandai merapikan kamar, memasak, dan suka merawat hewan.",
        explain: "Dialog ini menguji pola penegas ～のは [Nama] です bersama ～のが好[す]き/上手[じょうず]. Dengarkan baik-baik siapa yang dipasangkan dengan tiap aktivitas: olahraga di luar → ユカさん; merapikan kamar, memasak, dan merawat hewan (世話[せわ]をするのも好[す]き) → ミカさん.",
        optionExplains: [
          "A Salah: yang suka berolahraga di luar ruangan adalah Yuka (好[す]きなのはユカさんです), bukan Mika.",
          "B Salah: kebalikannya, Mika justru pandai merapikan kamar dengan rapi (きちんと整理[せいり]するのが上手[じょうず]).",
          "C Salah: sejak awal ditegaskan bahwa sifat mereka sangat berbeda (性格[せいかく]はずいぶん違[ちが]います).",
          "D Benar: sesuai konfirmasi そうです dari pria tersebut dan tambahan informasi tentang kesukaan merawat hewan."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 38 (Sesi 2): Hobi, Keterampilan & Lupa",
        grammarFocus: "V-辞書形[じしょけい] + のは [KS], V-辞書形[じしょけい] + のが 好[す]き/上手[じょうず]/下手[へた]/速[はや]い, V-辞書形[じしょけい] + のを 忘[わす]れました/知[し]っています",
        questions: [
          {
            id: "ch38_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di ruang istirahat kantor, seorang rekan perempuan menanyakan masakan yang paling mahir dibuat rekan prianya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "山下[やました]さんは 休日[きゅうじつ]に よく 料理[りょうり]を するそうですが、作[つく]るのが 一番[いちばん] 上手[じょうず]なのは 何[なん]ですか。",
                id: "Pak Yamashita katanya sering memasak di hari libur ya, masakan apa yang paling pandai Anda buat?"
              }
            ],
            prompt: "山下[やました]さんの 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari Pak Yamashita?",
            options: [
              "いいえ、レストランで 食[た]べるのを 忘[わす]れました。",
              "そうですね、魚[さかな]を 焼[や]くのが 一番[いちばん] 得意[とくい]です。",
              "はい、料理[りょうり]を するのが とても 大変[たいへん]です。",
              "休日[きゅうじつ]に 掃除[そうじ]を するのは 嫌[きら]いです。"
            ],
            optionsRomaji: [
              "Iie, resutoran de taberu no o wasuremashita.",
              "Sou desu ne, sakana o yaku no ga ichiban tokui desu.",
              "Hai, ryouri o suru no ga totemo taihen desu.",
              "Kyuujitsu ni souji o suru no wa kirai desu."
            ],
            optionsId: [
              "Tidak, saya lupa makan di restoran.",
              "Hmm, memanggang ikan adalah yang paling saya kuasai.",
              "Ya, memasak itu sangat merepotkan.",
              "Saya benci bersih-bersih di hari libur."
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena pertanyaan menanyakan hal yang paling dikuasai menggunakan nominalisasi ～のが一番[いちばん]上手[じょうず]なのは何[なん]ですか.",
            explain: "Pertanyaan mengandung kata tanya 何[なん]ですか sehingga tidak dijawab はい/いいえ. Balasan yang tepat memakai pola ～のが得意[とくい]です ('mahir/pandai melakukan ...') untuk menyebut kegiatan memasak spesifik.",
            optionExplains: [
              "A Salah: pertanyaan kata tanya 何[なに] tidak dijawab いいえ, dan maknanya tidak relevan.",
              "B Benar: langsung menyebut masakan/teknik yang paling dikuasai dengan pola ～のが得意[とくい]です.",
              "C Salah: tidak menjawab masakan apa yang paling pandai dibuat.",
              "D Salah: membicarakan bersih-bersih, di luar topik memasak."
            ]
          },
          {
            id: "ch38_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di pintu keluar kantor menjelang pulang, dua rekan kerja memeriksa kondisi ruang rapat.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、佐藤[さとう]さん、ちょっと 待[ま]って。会議室[かいぎしつ]の エアコンを 消[け]すのを 忘[わす]れませんでしたか。",
                id: "Eh, Pak Sato, tunggu sebentar. Apakah tidak lupa mematikan AC ruang rapat?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "エアコンは 消[け]しましたよ。でも、窓[まど]を 閉[し]めるのを 忘[わす]れたかもしれません。",
                id: "AC-nya sudah saya matikan kok. Tapi, mungkin saya lupa menutup jendelanya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃ、見[み]て 来[き]ましょうか。わたし、鍵[かぎ]を 持[も]って いますから。",
                id: "Kalau begitu, biar saya yang melihat ke sana ya? Saya membawa kuncinya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "すみません、お願[ねが]いします。わたしは 先[さき]に ゴミを 出[だ]して きますね。",
                id: "Maaf, tolong ya. Saya pergi membuang sampah duluan."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu setelah ini?",
            options: [
              "会議室[かいぎしつ]の エアコンを 消[け]しに 行[い]きます",
              "会議室[かいぎしつ]の 窓[まど]を 閉[し]めに 戻[もど]ります",
              "先[さき]に ゴミを 出[だ]しに 行[い]きます",
              "鍵[かぎ]を 探[さが]して 受付[うけつけ]に 渡[わた]します"
            ],
            optionsRomaji: [
              "Kaigishitsu no eakon o keshi ni ikimasu",
              "Kaigishitsu no mado o shime ni modorimasu",
              "Saki ni gomi o dashi ni ikimasu",
              "Kagi o sagashite uketsuke ni watashimasu"
            ],
            optionsId: [
              "Pergi mematikan AC ruang rapat",
              "Kembali menutup jendela ruang rapat",
              "Pergi membuang sampah terlebih dahulu",
              "Mencari kunci lalu menyerahkannya ke resepsionis"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena pengecekan jendela diambil alih rekannya yang membawa kunci, sementara pria itu pergi membuang sampah duluan (先[さき]にゴミを出[だ]してきますね).",
            explain: "Pola Bab 38 V-辞書形[じしょけい] + のを忘[わす]れる ('lupa melakukan...') dipakai dua kali untuk AC dan jendela. Kunci tugas ada di pembagian peran pada dua baris akhir: wanita mengecek ruang rapat, sedangkan pria membuang sampah.",
            optionExplains: [
              "A Salah: Sato memastikan bahwa AC sudah ia matikan (エアコンは消[け]しましたよ).",
              "B Salah: rekan perempuannya yang menawarkan diri mengecek ruang rapat karena ia memegang kunci.",
              "C Benar: sesuai kalimat penutup Sato (わたしは先[さき]にゴミを出[だ]してきますね).",
              "D Salah: kunci sudah ada di tangan rekan perempuannya."
            ]
          },
          {
            id: "ch38_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Dua teman mengobrol tentang kemampuan membaca dan menulis dalam bahasa Jepang.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "リンさんは 漢字[かんじ]を 書[か]くのが とても 速[はや]いですね。",
                id: "Lin cepat sekali menulis kanji ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "そうですか？ でも、新[あたら]しい 言葉[ことば]を 覚[おぼ]えるのは まだ 難[むずか]しいです。",
                id: "Benarkah? Tapi, menghafal kosakata baru masih sulit bagi saya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "リンさんは 小説[しょうせつ]を 読[よ]むのも 好[す]きですよね。",
                id: "Lin juga suka membaca novel, kan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい。長[なが]い 文章[ぶんしょう]を 読[よ]むのは 楽[たの]しいんですが、自分[じぶん]で 日記[にっき]を 書[か]くのは 苦手[にがて]なんです。",
                id: "Ya. Membaca kalimat panjang itu menyenangkan, tetapi menulis buku harian sendiri saya kurang mahir."
              }
            ],
            prompt: "リンさんが 苦手[にがて]だと 言[い]って いるのは 何[なに]ですか。",
            promptId: "Hal apakah yang menurut Lin kurang dikuasainya?",
            options: [
              "自分[じぶん]で 日記[にっき]を 書[か]くこと",
              "長[なが]い 小説[しょうせつ]を 読[よ]むこと",
              "漢字[かんじ]を 速[はや]く 書[か]くこと",
              "友達[ともだち]と 日本語[にほんご]で 話[はな]すこと"
            ],
            optionsRomaji: [
              "Jibun de nikki o kaku koto",
              "Nagai shousetsu o yomu koto",
              "Kanji o hayaku kaku koto",
              "Tomodachi to nihongo de hanasu koto"
            ],
            optionsId: [
              "Menulis buku harian sendiri",
              "Membaca novel yang panjang",
              "Menulis kanji dengan cepat",
              "Berbicara bahasa Jepang dengan teman"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena Lin secara langsung menyatakan 自分[じぶん]で日記[にっき]を書[か]くのは苦手[にがて]なんです ('kurang pandai menulis buku harian sendiri').",
            explain: "Dialog membedakan hal yang cepat (漢字[かんじ]を書[か]くのが速[はや]い), hal yang menyenangkan (長[なが]い文章[ぶんしょう]を読[よ]むのは楽[たの]しい), dan hal yang kurang dikuasai (自分[じぶん]で日記[にっき]を書[か]くのは苦手[にがて]).",
            optionExplains: [
              "A Benar: tepat sesuai pernyataan penutup Lin tentang menulis buku harian.",
              "B Salah: membaca novel/teks panjang justru disebut menyenangkan dan disukainya.",
              "C Salah: menulis kanji dengan cepat adalah kelebihannya yang dipuji temannya.",
              "D Salah: percakapan tidak membahas kemampuan berbicara dengan teman."
            ]
          },
          {
            id: "ch38_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di ruang tamu, seorang ibu dan anak perempuannya berbincang mengenai kebiasaan merawat bunga di balkon.",
            audioLines: [
              {
                speaker: "母[はは]",
                gender: "female",
                slot: 0,
                jp: "ベランダの 花[はな]に 毎日[まいにち] 水[みず]を やるのは 大変[たいへん]でしょう？ お母[かあ]さんが 手伝[てつだ]おうか。",
                id: "Menyiram bunga di balkon setiap hari pasti berat kan? Mau Ibu bantu?"
              },
              {
                speaker: "娘[むすめ]",
                gender: "female",
                slot: 1,
                jp: "ううん、大丈夫[だいじょうぶ]。朝[あさ] 起[お]きて 花[はな]を 世話[せわ]するのは 気持[きも]ちが いいから、好[す]きで やって いるの。それより、昨日[きのう] お父[とう]さんが 花[はな]の 名前[なまえ]を 覚[おぼ]えて くれたの、知[し]ってる？",
                id: "Nggak kok, tidak apa-apa. Bangun pagi lalu merawat bunga itu rasanya menyegarkan, jadi aku melakukannya karena suka. Lagipula, tahu nggak kemarin Ayah menghafal nama-nama bunganya?"
              },
              {
                speaker: "母[はは]",
                gender: "female",
                slot: 0,
                jp: "へえ、あの お父[とう]さんが ね！ 珍[めずら]しい ことも あるものね。",
                id: "Wah, Ayah yang biasanya begitu ya! Ada-ada saja hal yang langka begitu."
              }
            ],
            prompt: "娘[むすめ]は 花[はな]の 世話[せわ]に ついて どう 思[おも]って いますか。",
            promptId: "Bagaimanakah pendapat sang anak perempuan tentang merawat bunga?",
            options: [
              "朝[あさ] 早[はや]く 水[みず]を やるのが 面倒[めんどう]なので、母[はは]に 頼[たの]みたい",
              "父[ちち]に 水[みず]やりを 手伝[てつだ]って ほしいと 思[おも]って いる",
              "花[はな]の 名前[なまえ]を 覚[おぼ]えるのが 難[むずか]しくて 困[こま]って いる",
              "大変[たいへん]ではなく、気持[きも]ちが いいので 自分[じぶん]で 楽[たの]しんで やって いる"
            ],
            optionsRomaji: [
              "Asa hayaku mizu o yaru no ga mendou na node, haha ni tanomitai",
              "Chichi ni mizuyari o tetsudatte hoshii to omotte iru",
              "Hana no namae o oboeru no ga muzukashikute komatte iru",
              "Taihen de wa naku, kimochi ga ii node jibun de tanoshinde yatte iru"
            ],
            optionsId: [
              "Karena repot menyiram pagi-pagi, ia ingin meminta tolong ibu",
              "Ia berharap ayah mau membantu menyiram bunga",
              "Ia kesulitan menghafal nama-nama bunga",
              "Tidak merasa berat dan justru menikmatinya karena terasa menyegarkan"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena ia menolak tawaran bantuan ibunya (ううん、大丈夫[だいじょうぶ]) dan berkata merawat bunga itu menyegarkan serta dilakukan karena suka.",
            explain: "Ibu menduga menyiram bunga itu berat (やるのは大変[たいへん]でしょう), tetapi anak menampik dan menjelaskan sudut pandangnya dengan ～するのは気持[きも]ちがいいから、好[す]きでやっているの.",
            optionExplains: [
              "A Salah: ia menolak tawaran bantuan ibu karena tidak merasa itu merepotkan.",
              "B Salah: ia hanya bercerita gembira bahwa ayahnya menghafal nama bunga, bukan meminta bantuan menyiram.",
              "C Salah: tidak ada keluhan kesulitan menghafal nama bunga.",
              "D Benar: tepat mencerminkan sikap positif dan kesukaannya merawat bunga di pagi hari."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 38 (Sesi 3): Simulasi Ujian — Penegasan & Informasi",
        grammarFocus: "～のは [N] です (fokus penegas), ～のを 知[し]っていますか, ～のが 下手[へた]/遅[おそ]い, perbandingan nominalisasi",
        questions: [
          {
            id: "ch38_s3_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor, seorang manajer pria menanyakan kabar pernikahan rekan kerja kepada staf perempuan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "来月[らいげつ]、森[もり]さんが 結婚[けっこん]するのを 知[し]って いますか。",
                id: "Apakah kamu tahu kalau bulan depan Saudari Mori akan menikah?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari wanita tersebut?",
            options: [
              "はい、結婚[けっこん]するのが とても 遅[おそ]いです。",
              "いいえ、森[もり]さんを 知[し]るのを 忘[わす]れました。",
              "ええ、昨日[きのう] 本人[ほんにん]から 聞[き]いて びっくりしました。",
              "いいえ、来月[らいげつ] 会社[かいしゃ]を 休[やす]むのは 簡単[かんたん]です。"
            ],
            optionsRomaji: [
              "Hai, kekkon suru no ga totemo osoi desu.",
              "Iie, Mori-san o shiru no o wasuremashita.",
              "Ee, kinou honnin kara kiite bikkuri shimashita.",
              "Iie, raigetsu kaisha o yasumu no wa kantan desu."
            ],
            optionsId: [
              "Ya, menikahnya sangat lambat.",
              "Tidak, saya lupa mengenal Saudari Mori.",
              "Ya, kemarin saya mendengarnya langsung dari yang bersangkutan dan terkejut.",
              "Tidak, libur dari kantor bulan depan itu mudah."
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena pertanyaan ～のを知[し]っていますか ('apakah tahu bahwa...') wajar dijawab dengan mengonfirmasi kapan/dari siapa kabar itu didengar.",
            explain: "Pola V-普通形[ふつうけい] + のを知[し]っていますか menanyakan pengetahuan tentang suatu fakta/berita. Respons alami adalah ええ disertai keterangan singkat tentang sumber kabar tersebut.",
            optionExplains: [
              "A Salah: 結婚[けっこん]するのが遅[おそ]い tidak tepat secara konteks sebagai tanggapan kabar berita.",
              "B Salah: 知[し]るのを忘[わす]れました secara makna janggal.",
              "C Benar: menanggapi kabar pernikahan dengan alami dan sopan.",
              "D Salah: melenceng ke topik izin libur."
            ]
          },
          {
            id: "ch38_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua panitia festival sekolah membahas pembagian tugas dan langkah mendesak sebelum berbelanja.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "文化祭[ぶんかさい]の 準備[じゅんび]、だれが 何[なに]を 担当[たんとう]するか 決[き]まりましたか。",
                id: "Untuk persiapan festival budaya, apakah sudah diputuskan siapa bertugas apa?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい。ポスターを 描[か]くのは 木村[きむら]さんです。絵[え]を 描[か]くのが とても 上手[じょうず]ですから。",
                id: "Ya. Yang menggambar poster adalah Kimura. Soalnya dia sangat pandai menggambar."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "わかりました。買[か]い物[もの]リストを 作[つく]るのは 山田[やまだ]さんですね。",
                id: "Mengerti. Yang membuat daftar belanjaan adalah Yamada, ya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いえ、山田[やまだ]さんは 料理[りょうり]を 作[つく]るのを 担当[たんとう]します。買[か]い物[もの]リストを 作[つく]るのは わたしです。でも、その 前[まえ]に お 金[かね]を 集[あつ]めるのを 忘[わす]れないように しなければ なりません。",
                id: "Bukan, Yamada bertugas membuat masakannya. Yang membuat daftar belanja adalah saya. Tapi sebelum itu, saya harus ingat untuk mengumpulkan uang terlebih dahulu."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が まず しなければ ならない ことは 何[なに]ですか。",
            promptId: "Hal apakah yang harus dilakukan pria itu terlebih dahulu?",
            options: [
              "文化祭[ぶんかさい]の ポスターを 描[か]くこと",
              "当日[とうじつ]の 料理[りょうり]を 作[つく]ること",
              "すぐ スーパーへ 買[か]い物[もの]に 行[い]くこと",
              "リストを 作[つく]る 前[まえ]に お 金[かね]を 集[あつ]めること"
            ],
            optionsRomaji: [
              "Bunkasai no posutaa o kaku koto",
              "Toujitsu no ryouri o tsukuru koto",
              "Sugu suupaa e kaimono ni iku koto",
              "Risuto o tsukuru mae ni okane o atsumeru koto"
            ],
            optionsId: [
              "Menggambar poster festival budaya",
              "Membuat masakan pada hari pelaksanaan",
              "Langsung pergi berbelanja ke supermarket",
              "Mengumpulkan uang sebelum membuat daftar belanja"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena pria itu bertugas membuat daftar belanja, namun sebelumnya harus mengumpulkan uang terlebih dahulu (その前[まえ]にお金[かね]を集[あつ]めるのを忘[わす]れないように).",
            explain: "Dialog ini menggunakan pola penegas ～のは [Orang] です untuk memetakan tiga orang sekaligus (Kimura = poster, Yamada = memasak, pembicara pria = daftar belanja) ditambah syarat urutan waktu その前[まえ]に.",
            optionExplains: [
              "A Salah: menggambar poster adalah tugas Kimura.",
              "B Salah: memasak adalah tugas Yamada.",
              "C Salah: pergi berbelanja tidak disebut sebagai langkah pertama.",
              "D Benar: tepat sesuai penegasan tugas pertama pembicara sebelum menyusun daftar."
            ]
          },
          {
            id: "ch38_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Seorang wartawan mewawancarai seorang penulis buku terkenal tentang kebiasaan menulisnya.",
            audioLines: [
              {
                speaker: "記者[きしゃ]",
                gender: "female",
                slot: 0,
                jp: "先生[せんせい]が 一番[いちばん] 長[なが]い 小説[しょうせつ]を 書[か]かれたのは いつですか。",
                id: "Kapankah Bapak menulis novel Anda yang paling panjang?"
              },
              {
                speaker: "作家[さっか]",
                gender: "male",
                slot: 1,
                jp: "十年[じゅうねん]ほど 前[まえ]ですね。あの 頃[ころ]は 一日[いちにち] 十時間[じゅうじかん]ぐらい 机[つくえ]に 向[む]かって いました。",
                id: "Sekitar sepuluh tahun yang lalu ya. Masa itu saya duduk menghadapi meja sekitar sepuluh jam sehari."
              },
              {
                speaker: "記者[きしゃ]",
                gender: "female",
                slot: 0,
                jp: "今[いま]も 毎日[まいにち] 書[か]いて いらっしゃるんですか。",
                id: "Apakah sekarang pun masih menulis setiap hari?"
              },
              {
                speaker: "作家[さっか]",
                gender: "male",
                slot: 1,
                jp: "ええ、朝[あさ] 書[か]くのが 一番[いちばん] 集中[しゅうちゅう]できますね。ただ、パソコンで 文字[もじ]を 打[う]つのは あまり 速[はや]くないので、いつも ノートに ペンで 書[か]いて います。",
                id: "Ya, menulis di pagi hari adalah saat paling bisa berkonsentrasi. Hanya saja, mengetik huruf di komputer tidak terlalu cepat, jadi saya selalu menulis di buku catatan dengan pena."
              }
            ],
            prompt: "作家[さっか]の 話[はなし]と 合[あ]って いるのは どれですか。",
            promptId: "Manakah yang sesuai dengan cerita sang penulis?",
            options: [
              "一番[いちばん] 長[なが]い 小説[しょうせつ]を 書[か]いたのは 去年[きょねん]のことである",
              "朝[あさ] ノートに ペンで 書[か]くのが 自分[じぶん]に 合[あ]って いる",
              "パソコンで 文字[もじ]を 打[う]つのが とても 速[はや]い",
              "今[いま]も 毎日[まいにち] 夜遅[よるおそ]くまで 十時間[じゅうじかん] 書[か]いて いる"
            ],
            optionsRomaji: [
              "Ichiban nagai shousetsu o kaita no wa kyonen no koto de aru",
              "Asa nooto ni pen de kaku no ga jibun ni atte iru",
              "Pasokon de moji o utsu no ga totemo hayai",
              "Ima mo mainichi yoru osoku made juujikan kaite iru"
            ],
            optionsId: [
              "Novel terpanjangnya ditulis pada tahun lalu",
              "Menulis dengan pena di buku catatan pada pagi hari cocok untuk dirinya",
              "Sangat cepat mengetik huruf menggunakan komputer",
              "Sekarang pun masih menulis sepuluh jam setiap hari hingga larut malam"
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena sang penulis paling fokus menulis di pagi hari (朝[あさ]書[か]くのが一番[いちばん]集中[しゅうちゅう]できます) dan menulis memakai pena di buku catatan.",
            explain: "Perhatikan bentuk lampau dalam pola fokus: 書[か]かれたのはいつですか ('kapan ditulisnya') dijawab 十年前[じゅうねんまえ], dan kondisi saat ini memakai ～のが集中[しゅうちゅう]できます serta ～のは速[はや]くない.",
            optionExplains: [
              "A Salah: novel terpanjangnya ditulis sekitar sepuluh tahun lalu (十年前[じゅうねんまえ]), bukan tahun lalu.",
              "B Benar: tepat sesuai kebiasaan saat ini yaitu menulis di pagi hari dengan pena di buku catatan.",
              "C Salah: ia mengaku tidak terlalu cepat mengetik di komputer (あまり速[はや]くない).",
              "D Salah: kebiasaan sepuluh jam sehari terjadi sepuluh tahun lalu (あの頃[ころ]は), bukan sekarang hingga larut malam."
            ]
          },
          {
            id: "ch38_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua mahasiswa membahas kondisi apartemen baru teman mereka yang bernama Kenji.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "健二[けんじ]くんが 引[ひ]っ越[こ]したのは 駅[えき]の 近[ちか]くだったよね？ 便利[べんり]で いいなあ。",
                id: "Tempat pindahan Kenji itu dekat stasiun kan ya? Enak banget ya karena praktis."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "それがね、家賃[やちん]が 安[やす]いのは いいんだけど、電車[でんしゃ]の 音[おと]が うるさくて 寝[ね]るのが 大変[たいへん]らしいよ。",
                id: "Justru itu, sewa murah sih bagus, tapi katanya suara keretanya berisik sehingga susah tidur."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ああ、線路[せんろ]の そばなんだね。部屋[へや]を 選[えら]ぶのは 難[むずか]しいなあ。",
                id: "Oh, di samping rel kereta rupanya. Memilih kamar memang sulit ya."
              }
            ],
            prompt: "健二[けんじ]くんの 新[あたら]しい 部屋[へや]に ついて 正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar mengenai kamar baru Kenji?",
            options: [
              "駅[えき]に 近[ちか]くて 家賃[やちん]も 安[やす]いが、音[おと]が うるさくて 寝[ね]にくい",
              "静[しず]かで 寝[ね]やすいが、駅[えき]から 遠[とお]くて 不便[ふべん]だ",
              "家賃[やちん]が 高[たか]すぎるので、また すぐ 引[ひ]っ越[こ]す 予定[よてい]だ",
              "友[とも]だちを 呼[よ]ぶのが 難[むずか]しいほど 部屋[へや]が 狭[せま]い"
            ],
            optionsRomaji: [
              "Eki ni chikakute yachin mo yasui ga, oto ga urusakute nenikui",
              "Shizuka de neyasui ga, eki kara tookute fuben da",
              "Yachin ga takasugiru node, mata sugu hikkosu yotei da",
              "Tomodachi o yobu no ga muzukashii hodo heya ga semai"
            ],
            optionsId: [
              "Dekat stasiun dan sewanya murah, tetapi berisik sehingga sulit tidur",
              "Tenang dan nyaman untuk tidur, tetapi jauh dari stasiun sehingga tidak praktis",
              "Karena sewanya terlalu mahal, ia berencana segera pindah lagi",
              "Kamarnya terlalu sempit hingga sulit mengundang teman"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena kamar Kenji memang dekat stasiun dan sewanya murah (家賃[やちん]が安[やす]いのはいい), namun bising oleh suara kereta sehingga sulit tidur (寝[ね]るのが大変[たいへん]).",
            explain: "Ungkapan pembuka それがね menandai kontras dengan dugaan positif lawan bicara. Meski kelebihan sewa murah (安[やす]いのはいいんだけど) dan dekat stasiun benar, terdapat sisi negatif akibat suara kereta.",
            optionExplains: [
              "A Benar: merangkum kelebihan (dekat stasiun, sewa murah) dan kekurangan (berisik, sulit tidur).",
              "B Salah: kebalikannya, tempatnya dekat stasiun tetapi berisik.",
              "C Salah: sewanya justru murah, dan rencana pindah lagi tidak disebutkan.",
              "D Salah: luas sempitnya kamar tidak dibahas dalam dialog."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["39"] = {
    bab: 39,
    title: "聴解[ちょうかい] Bab 39 — Sebab-Akibat Emosi (～て/～で) & Alasan Sopan (～ので)",
    grammarFocus: "Sebab-akibat V-て / KS-くて / N で (emosi & akibat alami), alasan sopan ～ので, 途中[とちゅう]で",
    questions: [
      {
        id: "ch39_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Seorang karyawan pria datang terlambat ke ruang rapat lalu meminta maaf kepada kepala seksi.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、途中[とちゅう]で 事故[じこ]が あって 遅[おく]れて しまいました。",
            id: "Maaf, di tengah jalan ada kecelakaan sehingga saya jadi terlambat."
          }
        ],
        prompt: "課長[かちょう]の 返事[へんじ]として 一番[いちばん] 自然[しぜん]なのは どれですか。",
        promptId: "Manakah balasan paling alami dari kepala seksi?",
        options: [
          "そうですか。それは よかったですね。",
          "遅[おく]れて、おめでとう ございます。",
          "じゃあ、もう一度[いちど] 事故[じこ]を 見[み]て ください。",
          "そうですか。それは 大変[たいへん]でしたね。どうぞ 座[すわ]って ください。"
        ],
        optionsRomaji: [
          "Sou desu ka. sore wa yokattadesune.",
          "Okurete, omedetou gozaimasu.",
          "Jaa, mouichido jiko o mite kudasai.",
          "Sou desu ka. sore wa taihendeshitane. douzo suwatte kudasai."
        ],
        optionsId: [
          "Begitu ya. Wah, syukurlah kalau begitu.",
          "Selamat karena sudah terlambat.",
          "Kalau begitu, tolong lihat kecelakaannya sekali lagi.",
          "Begitu ya. Pasti merepotkan sekali ya. Silakan duduk."
        ],
        answer: 3,
        quickAnswer: "Jawaban yang benar adalah D karena permintaan maaf akibat kecelakaan di tengah jalan (途中[とちゅう]で事故[じこ]があって) paling wajar ditanggapi dengan empati (大変[たいへん]でしたね) lalu mempersilakan duduk.",
        explain: "Pola sebab-akibat 途中[とちゅう]で事故[じこ]があって遅[おく]れてしまいました menggunakan bentuk て untuk kejadian tak terduga di perjalanan. Respons atasan yang wajar di kantor adalah menunjukkan empati (それは大変[たいへん]でしたね) dan langsung mengajak melanjutkan rapat (どうぞ座[すわ]ってください).",
        optionExplains: [
          "A Salah: よかったですね dipakai untuk kabar baik, bukan saat bawahan mengalami hambatan kecelakaan.",
          "B Salah: おめでとうございます adalah ucapan selamat, sangat tidak pantas untuk keterlambatan.",
          "C Salah: menyuruh melihat kecelakaan sekali lagi tidak masuk akal.",
          "D Benar: それは大変[たいへん]でしたね menunjukkan simpati yang alami diikuti ajakan duduk di ruang rapat."
        ]
      },
      {
        id: "ch39_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Di kantor, seorang staf perempuan meminta izin pulang lebih awal kepada kepala departemennya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "部長[ぶちょう]、すみません。今朝[けさ]から 頭[あたま]が 痛[いた]くて 熱[ねつ]も あるので、今日[きょう]は 早退[そうたい]しても いいでしょうか。",
            id: "Pak Kepala Departemen, maaf. Karena sejak pagi kepala saya sakit dan juga demam, bolehkah hari ini saya pulang lebih awal?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "それは いけませんね。すぐ 帰[かえ]って 休[やす]んで ください。",
            id: "Wah, itu tidak boleh dibiarkan ya. Segera pulang dan istirahatlah."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ありがとうございます。あのう、今日[きょう]の 書類[しょるい]は どう しましょうか。",
            id: "Terima kasih banyak. Emm, bagaimana dengan dokumen hari ini?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "書類[しょるい]は 私[わたし]が やって おきますから、心配[しんぱい]しないで 病院[びょういん]へ 行[い]って ください。",
            id: "Dokumennya akan saya kerjakan, jadi jangan khawatir dan pergilah ke rumah sakit."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan wanita itu setelah ini?",
        options: [
          "今日[きょう]の 書類[しょるい]を 全部[ぜんぶ] 終[お]わらせる",
          "仕事[しごと]を 早退[そうたい]して 病院[びょういん]へ 行[い]く",
          "部長[ぶちょう]と 一緒[いっしょ]に 会議[かいぎ]に 出[で]る",
          "夕方[ゆうがた]まで 会社[かいしゃ]で 休[やす]む"
        ],
        optionsRomaji: [
          "Kyou no shorui o zenbu owaraseru",
          "Shigoto o soutaishite byouin e iku",
          "Buchou to issho ni kaigi ni deru",
          "Yuugata made kaisha de yasumu"
        ],
        optionsId: [
          "Menyelesaikan semua dokumen hari ini",
          "Pulang lebih awal dari kerja dan pergi ke rumah sakit",
          "Mengikuti rapat bersama kepala departemen",
          "Beristirahat di kantor sampai sore"
        ],
        answer: 1,
        quickAnswer: "Jawaban yang benar adalah B karena kepala departemen mengizinkannya pulang lebih awal, mengambil alih dokumennya, dan memintanya pergi ke rumah sakit.",
        explain: "Saat meminta izin secara sopan (早退[そうたい]してもいいでしょうか), pembicara wajib memakai ～ので (熱[あつ]もあるので), bukan ～て. Perhatikan pula siapa yang mengerjakan dokumen: 書類[しょるい]は私[わたし]がやっておきます ('saya [atasan] yang akan mengerjakannya'), sehingga wanita itu cukup pulang awal dan ke rumah sakit.",
        optionExplains: [
          "A Salah: dokumen hari ini diambil alih oleh kepala departemen (私[わたし]がやっておきます).",
          "B Benar: atasan mengizinkan pulang awal (すぐ帰[かえ]って) dan menyarankan langsung ke rumah sakit (病院[びょういん]へ行[い]ってください).",
          "C Salah: tidak ada pembicaraan tentang rapat bersama.",
          "D Salah: ia diminta segera pulang, bukan beristirahat di kantor sampai sore."
        ]
      },
      {
        id: "ch39_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
        situation: "Seorang tamu hotel pria menelepon meja resepsionis (フロント) dari kamarnya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "もしもし、フロントですか。503 号室[ごうしつ]の ミラーですが。",
            id: "Halo, apakah ini resepsionis? Saya Miller dari kamar 503."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "はい、フロントでございます。どう なさいましたか。",
            id: "Ya, resepsionis di sini. Ada yang bisa kami bantu?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "部屋[へや]に タオルが ないので、持[も]って 来[き]て いただけませんか。それから、エアコンの 使[つか]い方[かた]が 複雑[ふくざつ]で わからないんです。",
            id: "Karena di kamar tidak ada handuk, bisakah tolong dibawakan? Selain itu, cara pakai AC-nya rumit sehingga saya tidak mengerti."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "かしこまりました。すぐ タオルを お 持[も]ち して、エアコンも ご 説明[せつめい] いたします。",
            id: "Baik, dimengerti. Kami akan segera membawakan handuk dan menjelaskan cara pakai AC-nya juga."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]が フロントに 電話[でんわ]を かけた 理由[りゆう]は 何[なに]ですか。",
        promptId: "Apa alasan pria itu menelepon resepsionis?",
        options: [
          "部屋[へや]が 汚[きたな]くて 変[か]えて ほしいから",
          "電話代[でんわだい]が 高[たか]くて 質問[しつもん]したいから",
          "タオルが ないことと、エアコンの 使[つか]い方[かた]が わからないから",
          "せっけんが なくて、買[か]いに 行[い]きたいから"
        ],
        optionsRomaji: [
          "Heya ga kitanakute kaete hoshiikara",
          "Denwadai ga takakute shitsumonshitaikara",
          "Taoru ga naikototo, eakon no tsukaikata ga wakaranaikara",
          "Sekkenga nakute, kaini ikitaikara"
        ],
        optionsId: [
          "Karena kamarnya kotor dan ia ingin pindah kamar",
          "Karena biaya telepon mahal dan ia ingin bertanya",
          "Karena tidak ada handuk dan ia tidak tahu cara memakai AC",
          "Karena tidak ada sabun dan ia ingin pergi membelinya"
        ],
        answer: 2,
        quickAnswer: "Jawaban yang benar adalah C karena tamu itu menelepon untuk meminta handuk (タオルがないので) sekaligus menanyakan cara pakai AC yang rumit (複雑[ふくざつ]でわからない).",
        explain: "Dialog ini memadukan dua pola sebab-akibat Bab 39 secara berdampingan: permintaan sopan memakai ～ので (タオルがないので、持[も]って来[き]ていただけませんか), sedangkan ketidakmampuan/keadaan alami memakai KS-な + で (複雑[ふくざつ]でわからない).",
        optionExplains: [
          "A Salah: tamu tidak mengeluhkan kamar kotor ataupun meminta ganti kamar.",
          "B Salah: biaya telepon tidak pernah dibicarakan dalam percakapan.",
          "C Benar: merangkum kedua keperluan tamu secara lengkap (tidak ada handuk + tidak mengerti cara pakai AC).",
          "D Salah: yang tidak ada adalah handuk (タオル), bukan sabun (せっけん)."
        ]
      },
      {
        id: "ch39_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
        situation: "Dua sahabat berbincang setelah pengumuman hasil ujian masuk universitas.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ケンジさん、試験[しけん]の 結果[けっか]は どう でしたか。",
            id: "Kenji, bagaimana hasil ujianmu?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "昨日[きのう]まで すごく 心配[しんぱい]だったんですが、合格[ごうかく]の 通知[つうち]を 見[み]て、本当[ほんとう]に 安心[あんしん]しました。",
            id: "Sampai kemarin saya sangat khawatir, tetapi melihat surat pemberitahuan kelulusan, saya benar-benar lega."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "わあ、おめでとう ございます！ ご 両親[りょうしん]も 喜[よろこ]んだでしょう。",
            id: "Wah, selamat ya! Orang tuamu pasti juga senang sekali ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、母[はは]は ニュースを 聞[き]いて うれしくて 泣[な]いて いました。",
            id: "Ya, ibu saya sampai menangis saking senangnya mendengar kabar itu."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]と お母[かあ]さんの 気持[きも]ちに ついて 正[ただ]しいのは どれですか。",
        promptId: "Pernyataan manakah yang benar mengenai perasaan pria itu dan ibunya?",
        options: [
          "男[おとこ]の 人[ひと]は ほっとして、お母[かあ]さんは とても 喜[よろこ]んだ",
          "男[おとこ]の 人[ひと]は がっかりして、お母[かあ]さんは 悲[かな]しんだ",
          "二人[ふたり]とも 結果[けっか]を 見[み]て 恥[は]ずかしく なった",
          "お母[かあ]さんは 結果[けっか]を 聞[き]いて 怒[おこ]って しまった"
        ],
        optionsRomaji: [
          "Otoko no hito wa hottoshite, okaa-san wa totemo yorokonda",
          "Otoko no hito wa gakkarishite, okaa-san wa kanashinda",
          "Futaritomo kekka o mite hazukashiku natta",
          "Okaa-san wa kekka o kiite okotte shimatta"
        ],
        optionsId: [
          "Pria itu merasa lega, dan ibunya sangat gembira",
          "Pria itu kecewa, dan ibunya bersedih",
          "Keduanya merasa malu setelah melihat hasilnya",
          "Ibunya menjadi marah setelah mendengar hasilnya"
        ],
        answer: 0,
        quickAnswer: "Jawaban yang benar adalah A karena pria itu lega melihat pengumuman lulus (安心[あんしん]して = ほっとして) dan ibunya menangis bahagia karena sangat senang (うれしくて泣[な]いていました).",
        explain: "Pola Bab 39 V-て / KS-くて dipakai untuk penyebab reaksi emosi: 通知[つうち]を見[み]て安心[あんしん]しました ('lega setelah melihat pemberitahuan', sinonim ほっとした) dan ニュースを聞[き]いてうれしくて泣[な]いていました ('menangis karena senang mendengar kabar'). Jangan terkecoh oleh kata 泣[な]いていました — alasannya adalah うれしくて (senang), bukan sedih!",
        optionExplains: [
          "A Benar: ほっとした adalah padanan alami dari 安心[あんしん]した, dan うれしくて泣[な]いていた berarti sangat gembira (とても喜[よろこ]んだ).",
          "B Salah: mereka lulus ujian; bukan kecewa (がっかり) ataupun sedih (悲[かな]しんだ).",
          "C Salah: rasa malu (恥[は]ずかしい) tidak disebutkan sama sekali.",
          "D Salah: ibu menangis terharu bahagia, bukan marah (怒[おこ]ってしまった)."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 39 (Sesi 2): Alasan Sopan & Situasi Tak Terduga",
        grammarFocus: "V-て / V-なくて (sebab emosi & situasi), KS-くて / N で, alasan sopan ～ので",
        questions: [
          {
            id: "ch39_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor, seorang staf perempuan meminta maaf sambil melaporkan kendala mesin fotokopi kepada atasannya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、コピー機[き]の 調子[ちょうし]が 悪[わる]くて、資料[しりょう]が まだ できて いないんです。",
                id: "Maaf, mesin fotokopinya sedang bermasalah sehingga materinya masih belum selesai."
              }
            ],
            prompt: "上司[じょうし]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari atasan tersebut?",
            options: [
              "そうですか。じゃ、別[べつ]の 階[かい]の コピー機[き]を 使[つか]って ください。",
              "ええ、コピー機[き]が 良[よ]くて 安心[あんしん]しました。",
              "いいえ、資料[しりょう]が ないので コピーしませんでした。",
              "では、今[いま]すぐ 壊[こわ]して 帰[かえ]りましょう。"
            ],
            optionsRomaji: [
              "Sou desu ka. Ja, betsu no kai no kopiiki o tsukatte kudasai.",
              "Ee, kopiiki ga yokute anshin shimashita.",
              "Iie, shiryou ga nai node kopii shimasen deshita.",
              "Dewa, ima sugu kowashite kaerimashou."
            ],
            optionsId: [
              "Begitu ya. Kalau begitu, silakan gunakan mesin fotokopi di lantai lain.",
              "Ya, saya lega mesin fotokopinya bagus.",
              "Tidak, karena tidak ada materi jadi tidak difotokopi.",
              "Kalau begitu, mari segera kita rusak lalu pulang."
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena laporan kendala mesin (調子[ちょうし]が悪[わる]くて) paling wajar ditanggapi atasan dengan solusi alternatif memakai mesin di lantai lain.",
            explain: "Bentuk kata sifat-い ～くて (調子[ちょうし]が悪[わる]くて) menyatakan penyebab situasi di luar kendali. Atasan menanggapi secara profesional dengan memberikan solusi praktis.",
            optionExplains: [
              "A Benar: tanggapan solutif dan wajar atas laporan masalah mesin fotokopi.",
              "B Salah: bertentangan dengan fakta bahwa mesin sedang bermasalah (調子[ちょうし]が悪[わる]い).",
              "C Salah: masalahnya pada mesin fotokopi, bukan ketiadaan materi.",
              "D Salah: merusak mesin kantor tidak masuk akal."
            ]
          },
          {
            id: "ch39_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang pasien menelepon klinik gigi untuk menjadwalkan ulang pemeriksaannya karena kereta berhenti akibat topan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あのう、今日[きょう] 3時[じ]に 予約[よやく]して いた 鈴木[すずき]ですが、台風[たいふう]で 電車[でんしゃ]が 止[と]まって しまったので、時間[じかん]に 間[ま]に 合[あ]いそうに ありません。",
                id: "Permisi, saya Suzuki yang punya janji hari ini jam 3, karena kereta berhenti akibat topan, sepertinya saya tidak akan sempat tepat waktu."
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "お 電話[でんわ] ありがとう ございます。今日[きょう]は 5時[じ]ごろなら 空[あ]いて いますが、いかがですか。",
                id: "Terima kasih sudah menelepon. Hari ini sekitar jam 5 masih kosong, bagaimana menurut Anda?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、電車[でんしゃ]が いつ 動[うご]くか わからないので、来週[らいしゅう]の 火曜日[かようび]に 変更[へんこう]して もらえますか。",
                id: "Maaf, karena tidak tahu kapan keretanya berjalan lagi, bisakah diubah ke hari Selasa minggu depan?"
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "かしこまりました。では、来週[らいしゅう] 火曜日[かようび]の 午後[ごご] 3時[じ]で お 待[ま]ち して おります。",
                id: "Baik, dimengerti. Kalau begitu, kami tunggu pada hari Selasa minggu depan pukul 3 sore."
              }
            ],
            prompt: "鈴木[すずき]さんは いつ 病院[びょういん]へ 行[い]く ことに なりましたか。",
            promptId: "Kapankah Bapak Suzuki diputuskan pergi ke klinik?",
            options: [
              "今日[きょう]の 午後[ごご] 3時[じ]",
              "今日[きょう]の 午後[ごご] 5時[じ]",
              "明日[あした]の 午前[ごぜん] 3時[じ]",
              "来週[らいしゅう] 火曜日[かようび]の 午後[ごご] 3時[じ]"
            ],
            optionsRomaji: [
              "Kyou no gogo sanji",
              "Kyou no gogo goji",
              "Ashita no gozen sanji",
              "Raishuu kayoubi no gogo sanji"
            ],
            optionsId: [
              "Hari ini pukul 3 sore",
              "Hari ini pukul 5 sore",
              "Besok pukul 3 pagi",
              "Selasa minggu depan pukul 3 sore"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena jadwal hari ini jam 5 ditolak akibat kereta belum jelas kapan jalan, dan disepakati Selasa minggu depan jam 3 sore.",
            explain: "Dialog ini memakai dua bentuk sebab Bab 39: kata benda 台風[たいふう]で ('akibat topan') dan alasan sopan ～ので (止[と]まってしまったので dan わからないので) saat mengajukan perubahan jadwal ke resepsionis.",
            optionExplains: [
              "A Salah: jadwal awal hari ini pukul 3 sore dibatalkan karena kereta berhenti.",
              "B Salah: tawaran pukul 5 sore hari ini tidak diambil karena ketidakpastian kereta.",
              "C Salah: besok pukul 3 pagi tidak disebutkan dan tidak masuk akal untuk klinik.",
              "D Benar: sesuai konfirmasi penutup resepsionis (来週[らいしゅう]火曜日[かようび]の午後[ごご]3時[じ])."
            ]
          },
          {
            id: "ch39_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Dua mahasiswa mengobrol di perpustakaan tentang penyebab wajah temannya tampak sangat lelah.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "山本[やまもと]くん、顔色[かおいろ]が 悪[わる]いよ。どう したの？",
                id: "Yamamoto, wajahmu pucat lho. Ada apa?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "昨日[きのう]の 夜[よる]、パソコンが 古[ふる]くて 急[きゅう]に 動[うご]かなく なったんだ。途中[とちゅう]まで 書[か]いた レポートが 消[き]えて、本当[ほんとう]に 困[こま]ったよ。",
                id: "Semalam, karena komputerku sudah tua tiba-tiba tidak mau jalan. Laporan yang sudah kutulis sampai setengah jadi hilang, benar-benar repot deh."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ええっ、大変[たいへん]だったね。それで、徹夜[てつや]したの？",
                id: "Hah, berat banget ya. Terus, kamu begadang semalaman?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "うん、寝[ね]られなくて、朝[あさ] 5時[じ]まで かかって なんとか 書[か]き直[なお]したんだ。眠[ねむ]くて しかたないよ。",
                id: "Iya, tidak bisa tidur, sampai jam 5 pagi baru akhirnya selesai kutulis ulang. Ngantuk banget nih."
              }
            ],
            prompt: "山本[やまもと]くんが 眠[ねむ]い 理由[りゆう]は 何[なに]ですか。",
            promptId: "Apakah alasan Yamamoto mengantuk?",
            options: [
              "風邪[かぜ]で 熱[ねつ]が 高[たか]くて 病院[びょういん]に 行[い]ったから",
              "パソコンが 壊[こわ]れて レポートを 朝[あさ]まで 書[か]き直[なお]したから",
              "夜[よる]遅[おそ]くまで 友達[ともだち]と 映画[えいが]を 見[み]て いたから",
              "レポートが 書[か]けなくて、まだ 全然[ぜんぜん] 始[はじ]めて いないから"
            ],
            optionsRomaji: [
              "Kaze de netsu ga takakute byouin ni itta kara",
              "Pasokon ga kowarete repooto o asa made kakinaoshita kara",
              "Yoru osoku made tomodachi to eiga o mite ita kara",
              "Repooto ga kakenakute, mada zenzen hajimete inai kara"
            ],
            optionsId: [
              "Karena demam tinggi akibat masuk angin lalu pergi ke rumah sakit",
              "Karena komputernya rusak sehingga menulis ulang laporan sampai pagi",
              "Karena menonton film bersama teman hingga larut malam",
              "Karena tidak bisa menulis laporan dan sama sekali belum memulainya"
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena komputernya mendadak berhenti (動[うご]かなくなった), laporannya hilang, dan ia harus menulis ulang sampai pukul 5 pagi.",
            explain: "Perhatikan rangkaian sebab-akibat Bab 39: パソコンが古[ふる]くて ('karena tua'), 消[き]えて困[こま]った ('hilang sehingga repot'), dan 寝[ね]られなくて ('tidak bisa tidur lalu menulis ulang sampai pagi').",
            optionExplains: [
              "A Salah: ia tidak sedang sakit demam ataupun ke rumah sakit.",
              "B Benar: tepat merangkum penyebab begadangnya hingga pukul 5 pagi.",
              "C Salah: ia begadang menulis ulang laporan, bukan menonton film.",
              "D Salah: ia sudah berhasil menulis ulang laporannya sampai pukul 5 pagi (なんとか書[か]き直[なお]した)."
            ]
          },
          {
            id: "ch39_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di stasiun tujuan, dua sahabat baru saja tiba dan menghela napas lega.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "いやあ、新幹線[しんかんせん]に 乗[の]れなくて どうしようかと 思[おも]ったよ。",
                id: "Aduh, tadi sempat kepikiran gimana dong waktu nggak keburu naik Shinkansen."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "本当[ほんとう]ね。でも、次[つぎ]の 電車[でんしゃ]に 自由席[じゆうせき]が あって よかったわ。道[みち]が 混[こ]んで いた せいで 遅[おく]れた 時[とき]は、ひやひやしたけど。",
                id: "Betul banget. Tapi syukurlah di kereta berikutnya ada kursi bebas. Waktu terlambat gara-gara jalanan macet tadi sempat deg-degan sih."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "約束[やくそく]の 時間[じかん]にも 間[ま]に 合[あ]ったし、ほっとしたね。",
                id: "Waktu janjiannya juga masih keburu, lega banget ya."
              }
            ],
            prompt: "二人[ふたり]は 今[いま] どんな 気持[きも]ちですか。",
            promptId: "Bagaimanakah perasaan kedua orang itu sekarang?",
            options: [
              "席[せき]に 座[すわ]れなくて とても 怒[おこ]って いる",
              "約束[やくそく]に 遅[おく]れて 相手[あいて]に 謝[あやま]らなければ ならないと 焦[あせ]って いる",
              "途中[とちゅう]で 焦[あせ]ったが、無事[ぶじ]に 着[つ]いて 安心[あんしん]して いる",
              "新幹線[しんかんせん]の 切符[きっぷ]を なくして 困[こま]って いる"
            ],
            optionsRomaji: [
              "Seki ni suwarenakute totemo okotte iru",
              "Yakusoku ni okurete aite ni ayamaranakereba naranai to asette iru",
              "Tochuu de asetta ga, buji ni tsuite anshin shite iru",
              "Shinkansen no kippu o nakushite komatte iru"
            ],
            optionsId: [
              "Sangat marah karena tidak bisa duduk di kursi",
              "Panik karena terlambat dari janji dan harus meminta maaf",
              "Sempat cemas di perjalanan, tetapi lega karena tiba dengan selamat",
              "Bingung karena kehilangan tiket Shinkansen"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena di tengah jalan mereka sempat cemas (どうしようかと思[おも]った / ひやひやした), tetapi akhirnya tiba tepat waktu dan lega (ほっとしたね).",
            explain: "Soal ini membedakan emosi di masa lalu (乗[の]れなくてどうしようかと思[おも]った = panik saat tertinggal kereta pertama) dengan kondisi akhir sekarang (自由席[じゆうせき]があってよかった・間[ま]に合[あ]ったしほっとした = lega).",
            optionExplains: [
              "A Salah: mereka mendapat kursi bebas di kereta berikutnya (自由席[じゆうせき]があってよかった).",
              "B Salah: mereka berhasil tiba tepat waktu (約束[やくそく]の時間[じかん]にも間[ま]に合[あ]った).",
              "C Benar: tepat memisahkan kecemasan di perjalanan dan rasa lega setelah sampai.",
              "D Salah: mereka tidak kehilangan tiket; mereka terlambat akibat jalan macet."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 39 (Sesi 3): Simulasi Ujian — Penyebab & Konteks",
        grammarFocus: "～て/～なくて (penyebab tak terkendali, dilarang bentuk kemauan setelah て), ～ので (permintaan sopan), 途中[とちゅう]で",
        questions: [
          {
            id: "ch39_s3_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di toko buku, seorang pelanggan perempuan berbicara kepada petugas tentang majalah yang sedang dicarinya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、あのう、欲[ほ]しい 雑誌[ざっし]が 見[み]つからなくて 探[さが]して いるんですが。",
                id: "Permisi, anu, majalah yang saya inginkan tidak ketemu jadi saya sedang mencarinya."
              }
            ],
            prompt: "店員[てんいん]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari pegawai toko?",
            options: [
              "はい、雑誌[ざっし]を なくして 残念[ざんねん]でしたね。",
              "かしこまりました。お 調[しら]べ しますので、書名[しょめい]を 教[おし]えて いただけますか。",
              "いいえ、見[み]つからないので 買[か]わないで ください。",
              "雑誌[ざっし]が 安[やす]くて とても 売[う]れて います。"
            ],
            optionsRomaji: [
              "Hai, zasshi o nakushite zannen deshita ne.",
              "Kashikomarimashita. Oshirabe shimasu node, shomei o oshiete itadakemasu ka.",
              "Iie, mitsukaranai node kawanaide kudasai.",
              "Zasshi ga yasukute totemo urete imasu."
            ],
            optionsId: [
              "Ya, sayang sekali Anda menghilangkan majalahnya.",
              "Baik, akan saya periksakan; bolehkah saya tahu judul bukunya?",
              "Tidak, karena tidak ketemu tolong jangan dibeli.",
              "Majalahnya murah sehingga sangat laris."
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena petugas toko merespons keluhan pelanggan dengan sopan memakai ～しますので untuk menawarkan pengecekan judul.",
            explain: "Pelanggan menjelaskan alasannya dengan ～なくて (見[み]つからなくて). Pegawai toko merespons memakai pola sopan Bab 39 ～ので (お調[しら]べしますので) untuk meminta informasi lanjutan secara santun.",
            optionExplains: [
              "A Salah: pelanggan tidak kehilangan majalah miliknya, melainkan belum menemukannya di rak toko.",
              "B Benar: respons pelayanan yang tepat dan santun dengan ～ので.",
              "C Salah: menyuruh pelanggan tidak membeli buku adalah layanan yang keliru.",
              "D Salah: tidak membantu mencari majalah yang ditanyakan pelanggan."
            ]
          },
          {
            id: "ch39_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Pengumuman resmi di gedung perkantoran mengenai latihan pemadaman kebakaran sore ini.",
            audioLines: [
              {
                speaker: "館内[かんない] 放送[ほうそう]",
                gender: "neutral",
                slot: 0,
                jp: "お 知[し]らせ いたします。本日[ほんじつ] 午後[ごご] 2時[じ]から 消防[しょうぼう]訓練[くんれん]が あります。訓練[くんれん]の 間[あいだ]は 安全[あんぜん]の ため エレベーターが 止[と]まりますので、階[かい]を 移動[いどう]する 時[とき]は 階段[かいだん]を ご 利用[りよう] ください。また、1階[いっかい]の ロビーは 訓練[くんれん]で 混[こ]み合[あ]いますので、荷物[にもつ]を 運[はこ]ぶ 作業[さぎょう]は 午後[ごご] 3時[じ] 以後[いご]に して ください。",
                id: "Diumumkan kepada seluruh penghuni gedung. Hari ini mulai pukul 2 siang ada latihan pemadaman kebakaran. Selama latihan berlangsung, demi keamanan lift akan berhenti beroperasi, jadi saat berpindah lantai harap gunakan tangga. Selain itu, karena lobi lantai 1 akan padat oleh latihan, pekerjaan mengangkut barang harap dilakukan setelah pukul 3 sore."
              }
            ],
            prompt: "訓練[くんれん]の 時間[じかん]に 荷物[にもつ]を 運[はこ]びたい 人[ひと]は どう しなければ なりませんか。",
            promptId: "Apa yang harus dilakukan orang yang ingin mengangkut barang pada jam latihan?",
            options: [
              "ロビーが 混[こ]むので、午後[ごご] 3時[じ] 以後[いご]まで 待[ま]って 運[はこ]びます",
              "エレベーターで 1階[いっかい]まで 下[お]りて から 階段[かいだん]を 使[つか]います",
              "午後[ごご] 2時[じ]に 1階[いっかい]の ロビーへ 荷物[にもつ]を 集[あつ]めます",
              "訓練[くんれん]の 途中[とちゅう]で エレベーターの 電源[でんげん]を 入[い]れます"
            ],
            optionsRomaji: [
              "Robii ga komu node, gogo sanji igo made matte hakobimasu",
              "Erebeetaa de ikkai made orite kara kaidan o tsukaimasu",
              "Gogo niji ni ikkai no robii e nimotsu o atsumemasu",
              "Kunren no tochuu de erebeetaa no dengen o iremasu"
            ],
            optionsId: [
              "Karena lobi ramai, menunggu hingga pukul 3 sore atau setelahnya baru mengangkut barang",
              "Turun ke lantai 1 dengan lift lalu memakai tangga",
              "Mengumpulkan barang ke lobi lantai 1 pada pukul 2 siang",
              "Menyalakan daya lift di tengah-tengah latihan"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena pengumuman memberi alasan 混[ま]み合[あ]いますので dan meminta pekerjaan mengangkut barang dilakukan setelah pukul 3 sore (午後[ごご]3時以後[じいご]に).",
            explain: "Dalam pengumuman resmi, bentuk ～ので (エレベーターが止[と]まりますので・混[ま]み合[あ]いますので) digunakan untuk menyampaikan alasan di balik instruksi atau larangan dengan nada sopan dan objektif.",
            optionExplains: [
              "A Benar: sesuai kalimat penutup mengenai jadwal pengangkutan barang setelah pukul 3 sore.",
              "B Salah: selama latihan lift berhenti beroperasi (止[と]まります).",
              "C Salah: lobi lantai 1 justru padat pada jam 2 saat latihan berlangsung.",
              "D Salah: lift dimatikan demi keselamatan (安全[あんぜん]のため), dilarang dinyalakan."
            ]
          },
          {
            id: "ch39_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Dua rekan kantor mengobrol tentang pembatalan acara pendakian akhir pekan lalu.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "先週末[せんしゅうまつ]の ハイキング、天気[てんき]が 悪[わる]くて 中止[ちゅうし]に なりましたね。",
                id: "Acara hiking akhir pekan lalu dibatalkan karena cuacanya buruk ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、前日[ぜんじつ]まで 一生懸命[いっしょうけんめい] お 弁当[べんとう]の 準備[じゅんび]を して いたのに、当日[とうじつ]は 雨[あめ]と 風[かぜ]が 強[つよ]くて、本当[ほんとう]に がっかりしました。",
                id: "Ya, padahal sampai sehari sebelumnya sudah bersungguh-sungguh menyiapkan bekal, tapi di hari-H hujan dan anginnya kencang sehingga benar-benar kecewa."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですよね。でも、別[べつ]の 案内[あんない]を 見[み]ましたか。道[みち]が 滑[すべ]りやすく 危険[きけん]なので、来月[らいげつ]の 晴[は]れた 日[ひ]に 延期[えんき]されたそうですよ。",
                id: "Benar ya. Tapi, apakah Anda sudah melihat pengumuman lainnya? Karena jalannya licin dan berbahaya, katanya diundur ke hari cerah bulan depan lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "あ、来月[らいげつ] あるんですか！ それを 聞[き]いて 安心[あんしん]しました。",
                id: "Oh, bulan depan ada ya! Lega sekali mendengar hal itu."
              }
            ],
            prompt: "ハイキングに ついて 正[ただ]しいのは どれですか。",
            promptId: "Pernyataan manakah yang benar mengenai acara hiking?",
            options: [
              "雨[あめ]の 中[なか]、お 弁当[べんとう]を 持[も]って 途中[とちゅう]まで 登[のぼ]った",
              "女[おんな]の 人[ひと]が 体調[たいちょう]を 崩[くず]したので 中止[ちゅうし]に なった",
              "悪天候[あくてんこう]で 危険[きけん]なため 中止[ちゅうし]に なったが、来月[らいげつ]に 延期[えんき]された",
              "完全[かんぜん]に なくなり、今年[ことし]は もう 開[ひら]かれない"
            ],
            optionsRomaji: [
              "Ame no naka, obentou o motte tochuu made nobotta",
              "Onna no hito ga taichou o kuzushita node chuushi ni natta",
              "Akutenkou de kiken na tame chuushi ni natta ga, raigetsu ni enki sareta",
              "Kanzen ni nakunari, kotoshi wa mou hirakarenai"
            ],
            optionsId: [
              "Mendaki hingga setengah jalan di tengah hujan sambil membawa bekal",
              "Dibatalkan karena kondisi kesehatan wanita tersebut menurun",
              "Dibatalkan karena cuaca buruk dan berbahaya, tetapi diundur ke bulan depan",
              "Dihapus sepenuhnya dan tidak akan diadakan lagi tahun ini"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena acara dibatalkan akibat cuaca buruk dan jalan berbahaya (危険[きけん]なので), lalu diundur ke bulan depan (来月[らいげつ]の晴[は]れた日[ひ]に延期[えんき]された).",
            explain: "Dialog ini menampilkan variasi sebab-akibat Bab 39: 天気[てんき]が悪[わる]くて (keadaan alam), 強[つよ]くてがっかりしました (sebab emosi), 危険[きけん]なので (alasan objektif), dan 聞[き]いて安心[あんしん]しました (reaksi lega mendengar berita).",
            optionExplains: [
              "A Salah: acara dibatalkan (中止[ちゅうし]になりました), mereka tidak mendaki sampai setengah jalan.",
              "B Salah: pembatalan disebabkan cuaca buruk (天気[てんき]・雨[あめ]と風[かぜ]), bukan kondisi kesehatan.",
              "C Benar: tepat sesuai alasan pembatalan dan jadwal pengganti bulan depan.",
              "D Salah: acara tidak ditiadakan permanen melainkan dijadwalkan ulang bulan depan."
            ]
          },
          {
            id: "ch39_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Seorang pria menjelaskan kepada temannya alasan ia belum membeli kado ulang tahun untuk adiknya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "妹[いもうと]の 誕生日[たんじょうび]プレゼント、まだ 買[か]って いないの？",
                id: "Hadiah ulang tahun adik perempuanmu masih belum dibeli?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "うん。最近[さいきん] 仕事[しごと]が 忙[いそが]しくて デパートへ 行[い]く 時間[じかん]が ないし、妹[いもうと]が 何[なに]を 欲[ほ]しがって いるかも よく わからなくて。",
                id: "Iya. Akhir-akhir ini kerjaan sibuk jadi nggak ada waktu pergi ke toserba, terus nggak tahu juga adikku sebenarnya ingin apa."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "なるほど。それなら、好[す]きな ものを 選[えら]べるように 商品券[しょうひんけん]に したら どう？",
                id: "Begitu rupanya. Kalau begitu, gimana kalau beri voucher belanja saja supaya dia bisa memilih barang kesukaannya?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が プレゼントを 買[か]えて いない 理由[りゆう]は 何[なに]ですか。",
            promptId: "Apakah alasan pria tersebut belum sempat membeli hadiah?",
            options: [
              "お 金[かね]が 足[た]りなくて 高[たか]い ものが 買[か]えないから",
              "妹[いもうと]と けんかを して 話[はな]したくないから",
              "デパートが 改装中[かいそうちゅう]で 閉[し]まって いるから",
              "仕事[しごと]で 時間[じかん]が ないうえ、妹[いもうと]の 希望[きぼう]も わからないから"
            ],
            optionsRomaji: [
              "Okane ga tarinakute takai mono ga kaenai kara",
              "Imouto to kenka o shite hanashitakunai kara",
              "Depaato ga kaisouchuu de shimatte iru kara",
              "Shigoto de jikan ga nai ue, imouto no kibou mo wakaranai kara"
            ],
            optionsId: [
              "Karena kekurangan uang sehingga tidak bisa membeli barang mahal",
              "Karena bertengkar dengan adiknya dan tidak mau berbicara",
              "Karena toserba sedang tutup dalam masa renovasi",
              "Karena sibuk bekerja tanpa waktu sekaligus tidak tahu keinginan adiknya"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena pria itu menyebut dua alasan dengan pola ～て dan ～なくて: sibuk bekerja (仕事[しごと]が忙[いそが]しくて時間[じかん]がない) serta tidak tahu keinginan adiknya (よくわからなくて).",
            explain: "Dalam percakapan kasual, penutur sering menyambung beberapa alasan menggunakan bentuk ～て / ～なくて dan bahkan mengakhiri kalimat dengan ～わからなくて sebagai alasan tersirat mengapa ia belum bertindak.",
            optionExplains: [
              "A Salah: masalah kekurangan uang tidak pernah disinggung.",
              "B Salah: tidak disebutkan adanya pertengkaran dengan adik.",
              "C Salah: ia tidak pergi ke toserba karena tidak punya waktu, bukan karena toko tutup.",
              "D Benar: merangkum kedua alasan yang disampaikan pria tersebut secara akurat."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["40"] = {
    bab: 40,
    title: "聴解[ちょうかい] Bab 40 — Kalimat Tanya Sisipan (～か / ～かどうか) & ～てみます",
    grammarFocus: "Kalimat tanya sisipan [Kata Tanya] ～か & ～かどうか (ya/tidak), mencoba aksi ～てみます, ukuran ～さ",
    questions: [
      {
        id: "ch40_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di sebuah toko pakaian, seorang pelanggan pria berbicara kepada pramuniaga tentang celana panjang.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、この ズボン、サイズが 合[あ]うかどうか はいて みても いいですか。",
            id: "Permisi, bolehkah saya mencoba memakai celana ini untuk melihat apakah ukurannya pas atau tidak?"
          }
        ],
        prompt: "店員[てんいん]の 返事[へんじ]として 一番[いちばん] 自然[しぜん]なのは どれですか。",
        promptId: "Manakah balasan paling alami dari pramuniaga toko?",
        options: [
          "いいえ、はいて みました。",
          "はい、どうぞ。試着室[しちゃくしつ]は あちらでございます。",
          "さあ、ズボンが どこに あるか 知[し]りません。",
          "ええ、サイズを 数[かぞ]えて ください。"
        ],
        optionsRomaji: [
          "Iie, haite mimashita.",
          "Hai, douzo. shichakushitsu wa achiradegozaimasu.",
          "Saa, zubon ga dokoni aruka shirimasen.",
          "Ee, saizu o kazoete kudasai."
        ],
        optionsId: [
          "Tidak, saya sudah mencobanya.",
          "Ya, silakan. Ruang pasnya ada di sebelah sana.",
          "Entahlah, saya tidak tahu celananya ada di mana.",
          "Ya, tolong hitung ukurannya."
        ],
        answer: 1,
        quickAnswer: "Jawaban yang benar adalah B karena permintaan izin mencoba celana (はいてみてもいいですか) paling tepat dibalas dengan mempersilakan ke ruang pas (はい、どうぞ。試着室[しちゃくしつ]はあちらでございます).",
        explain: "Kalimat pelanggan menggabungkan pertanyaan sisipan ya/tidak サイズが合[あ]うかどうか ('apakah ukurannya pas atau tidak') dengan permohonan izin mencoba はいてみてもいいですか ('bolehkah mencoba memakainya'). Pramuniaga menjawab dengan mempersilakan dan mengarahkan ke ruang pas (試着室[しちゃくしつ]).",
        optionExplains: [
          "A Salah: menolak dengan alasan pramuniaga sudah memakainya sendiri tidak masuk akal.",
          "B Benar: はい、どうぞ mempersilakan pelanggan mencoba dan menunjukkan lokasi ruang pas secara sopan.",
          "C Salah: pelanggan sudah memegang/menunjuk celananya (このズボン), jadi menjawab tidak tahu letaknya tidak nyambung.",
          "D Salah: kata 数[かぞ]えます dipakai untuk menghitung jumlah benda, bukan memeriksa kecocokan ukuran pakaian."
        ]
      },
      {
        id: "ch40_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua rekan kantor sedang mengatur persiapan pesta tutup tahun (忘年会[ぼうねんかい]) perusahaan.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "来週[らいしゅう]の 忘年会[ぼうねんかい]、全部[ぜんぶ]で 何人[なんにん] 出席[しゅっせき]するか もう わかりましたか。",
            id: "Untuk pesta tutup tahun minggu depan, apakah sudah diketahui total berapa orang yang akan hadir?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、20人[にじゅうにん]です。ただ、鈴木[すずき]さんが 二次会[にじかい]にも 参加[さんか]するかどうか、まだ 返事[へんじ]が 来[き]て いないんです。",
            id: "Ya, 20 orang. Hanya saja, soal apakah Pak Suzuki ikut pesta ronde kedua juga atau tidak, balasannya belum masuk."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。じゃあ、レストランを 予約[よやく]する 前[まえ]に、鈴木[すずき]さんに メールで 確[たし]かめて みて ください。",
            id: "Begitu ya. Kalau begitu, sebelum memesan restoran, tolong coba pastikan ke Pak Suzuki lewat email."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "わかりました。すぐ 送[おく]って みます。",
            id: "Baik, saya akan segera coba mengirimkannya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は まず 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan pria itu terlebih dahulu?",
        options: [
          "すぐ レストランを 予約[よやく]する",
          "忘年会[ぼうねんかい]の 場所[ばしょ]を 変[か]える",
          "鈴木[すずき]さんに 二次会[にじかい]へ 行[い]くか メールで 確認[かくにん]する",
          "出席[しゅっせき]する 人数[にんずう]を もう一度[いちど] 数[かぞ]える"
        ],
        optionsRomaji: [
          "Sugu resutoran o yoyakusuru",
          "Bounenkai no basho o kaeru",
          "Suzuki-sanni nijikai e ikuka meeru de kakuninsuru",
          "Shussekisuru ninzuu o mouichido kazoeru"
        ],
        optionsId: [
          "Segera memesan restoran",
          "Mengubah lokasi pesta tutup tahun",
          "Memastikan lewat email kepada Pak Suzuki apakah ia ikut pesta ronde kedua",
          "Menghitung ulang jumlah orang yang hadir"
        ],
        answer: 2,
        quickAnswer: "Jawaban yang benar adalah C karena pria itu diminta memastikan kehadiran Pak Suzuki di pesta ronde kedua lewat email sebelum memesan restoran (予約[よやく]する前[まえ]に…メールで確[たし]かめてみてください).",
        explain: "Dialog ini menampilkan kedua pola pertanyaan sisipan Bab 40 sekaligus: kata tanya 何人[なんにん]出席[しゅっせき]するか ('berapa orang yang hadir') tanpa どうか, dan pertanyaan ya/tidak 二次会[にじかい]にも参加[さんか]するかどうか ('apakah ikut ronde kedua atau tidak'). Kunci urutan tugas ada di レストランを予約[よやく]する前[まえ]に…確[たし]かめてみてください.",
        optionExplains: [
          "A Salah: memesan restoran dilakukan setelah mengonfirmasi ke Pak Suzuki (予約[よやく]する前[まえ]に).",
          "B Salah: tidak ada pembicaraan mengenai mengganti lokasi pesta.",
          "C Benar: langkah pertama yang disepakati (すぐ送[おく]ってみます) adalah mengirim email konfirmasi kepada Pak Suzuki.",
          "D Salah: total peserta utama (20 orang) sudah diketahui dan tidak diminta dihitung ulang."
        ]
      },
      {
        id: "ch40_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
        situation: "Di konter check-in bandara, penumpang laki-laki bertanya kepada petugas perempuan sambil menimbang kopernya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、JL305 便[びん]は 何時[なんじ]に 出発[しゅっぱつ]するか 教[おし]えて いただけませんか。",
            id: "Permisi, bisakah tolong beri tahu jam berapa penerbangan JL305 berangkat?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "11時[じゅういちじ] 30分[さんじゅっぷん]です。お客様[きゃくさま]、その スーツケース、20キロ 以下[いか]かどうか 重[おも]さを 量[はか]って みますね。",
            id: "Jam 11.30. Bapak, mari saya coba timbang berat koper itu apakah 20 kilo ke bawah atau tidak ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "あ、どう でしょうか。少[すこ]し 重[おも]いかも しれません。",
            id: "Ah, bagaimana kira-kira? Mungkin agak berat."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "18キロですので、大丈夫[だいじょうぶ]ですよ。そのまま お 預[あず]かり できます。",
            id: "Karena 18 kilo, tidak masalah kok. Bisa langsung kami terima untuk bagasi."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の スーツケースに ついて 正[ただ]しいのは どれですか。",
        promptId: "Pernyataan manakah yang benar tentang koper milik pria tersebut?",
        options: [
          "20キロ 以下[いか]だったので、そのまま 預[あず]けられる",
          "20キロ 以上[いじょう]あったので、荷物[にもつ]を 出[だ]さなければ ならない",
          "重[おも]さを 量[はか]る 必要[ひつよう]が なかった",
          "サイズを 測[はか]って みたら、大[おお]きすぎた"
        ],
        optionsRomaji: [
          "20kiro ikadattanode, sonomama azukerareru",
          "20kiro ijouattanode, nimotsu o dasanakereba naranai",
          "Omosa o hakaru hitsuyou ga nakatta",
          "Saizu o hakatte mitara, ookisugita"
        ],
        optionsId: [
          "Karena 20 kilo ke bawah, bisa langsung dititipkan sebagai bagasi",
          "Karena 20 kilo ke atas, ia harus mengeluarkan sebagian barang",
          "Tidak perlu ditimbang beratnya",
          "Setelah diukur ukurannya, ternyata terlalu besar"
        ],
        answer: 0,
        quickAnswer: "Jawaban yang benar adalah A karena setelah ditimbang berat kopernya 18 kilo (di bawah batas 20 kilo) sehingga bisa langsung diterima petugas (そのままお預[あず]かりできます).",
        explain: "Perhatikan kosa kata dan tata bahasa Bab 40: 何時[なんじ]に出発[しゅっぱつ]するか (pertanyaan sisipan WH), 20キロ以下[いか]かどうか (pertanyaan sisipan ya/tidak tanpa だ sebelum かどうか), 重[おも]さ (nominalisasi sifat 重[おも]い→重[おも]さ), dan 量[はか]ってみます (mencoba menimbang). Hasil 18キロ masuk kategori 20キロ以下[いか].",
        optionExplains: [
          "A Benar: berat koper 18 kilo berarti 20キロ以下[いか], dan petugas menyatakan 大丈夫[だいじょうぶ]ですよ、そのままお預[あず]かりできます.",
          "B Salah: 18 kilo berada di bawah 20 kilo, bukan 20キロ以上[いじょう].",
          "C Salah: petugas justru menimbang kopernya untuk mengecek batas berat.",
          "D Salah: yang diuji adalah beratnya (重[おも]さ), bukan ukuran panjang/lebar yang kebesaran."
        ]
      },
      {
        id: "ch40_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
        situation: "Dua mahasiswa mengobrol di ruang kelas menjelang lomba pidato bahasa Jepang.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "今度[こんど]の スピーチコンテスト、申込書[もうしこみしょ]に 間違[まちが]いが ないかどうか 確[たし]かめましたか。",
            id: "Untuk kontes pidato mendatang, apakah kamu sudah memastikan ada kesalahan atau tidak di formulir pendaftarannya?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "はい、表[おもて]も 裏[うら]も よく チェックしました。でも、本番[ほんばん]で 上手[じょうず]に 話[はな]せるかどうか、とても 心配[しんぱい]なんです。",
            id: "Ya, sisi depan maupun belakang sudah saya cek dengan teliti. Tapi saya sangat khawatir apakah nanti di hari-H bisa berbicara dengan lancar atau tidak."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "大丈夫[だいじょうぶ]ですよ。私[わたし]の 前[まえ]で 一回[いっかい] 練習[れんしゅう]して みませんか。",
            id: "Tenang saja, pasti bisa kok. Maukah kamu coba berlatih sekali di depanku?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいんですか。ぜひ お 願[ねが]い します！",
            id: "Bolehkah? Tentu saja, mohon bantuannya!"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は どうして 練習[れんしゅう]しようと 言[い]いましたか。",
        promptId: "Mengapa wanita itu mengajak berlatih bersama?",
        options: [
          "申込書[もうしこみしょ]に 間違[まちが]いが あったから",
          "男[おとこ]の 人[ひと]が コンテストに 出[で]るかどうか 決[き]めて いないから",
          "女[おんな]の 人[ひと] 自分[じぶん]も コンテストに 出[で]るから",
          "男[おとこ]の 人[ひと]が 本番[ほんばん]で うまく 話[はな]せるか 心配[しんぱい]して いるから"
        ],
        optionsRomaji: [
          "Moushikomisho ni machigaiga attakara",
          "Otoko no hito ga kontesuto ni derukadouka kimete inaikara",
          "Onna no hito jibun mo kontesuto ni derukara",
          "Otoko no hito ga honban de umaku hanaseruka shinpaishite irukara"
        ],
        optionsId: [
          "Karena ada kesalahan di formulir pendaftaran",
          "Karena pria itu belum memutuskan apakah ikut kontes atau tidak",
          "Karena wanita itu sendiri juga ikut kontes",
          "Karena pria itu khawatir apakah bisa berbicara dengan baik saat tampil nanti"
        ],
        answer: 3,
        quickAnswer: "Jawaban yang benar adalah D karena wanita itu menawarkan latihan di depannya (練習[れんしゅう]してみませんか) untuk menenangkan pria yang khawatir apakah bisa berbicara lancar saat kontes nanti.",
        explain: "Pria tersebut mengungkapkan kecemasan memakai pola ～かどうか心配[しんぱい]です (本番[ほんばん]で上手[じょうず]に話[はな]せるかどうか、とても心配[しんぱい]なんです). Tanggapan wanita dengan 大丈夫[だいじょうぶ]ですよ dan ajakan halus 練習[れんしゅう]してみませんか ('bagaimana kalau mencoba berlatih?') dimaksudkan untuk membantu meredakan rasa cemas tersebut.",
        optionExplains: [
          "A Salah: formulir pendaftaran sudah dicek bagian depan dan belakang tanpa disebutkan ada kesalahan.",
          "B Salah: pria itu sudah mengisi formulir pendaftaran untuk tampil di kontes.",
          "C Salah: wanita itu hanya menawarkan menjadi pendengar latihan (私[わたし]の前[まえ]で), tidak menyebut dirinya ikut kontes.",
          "D Benar: tepat menangkap maksud empati wanita tersebut atas kekhawatiran pria itu (上手[じょうず]に話[はな]せるかどうか心配[しんぱい] → うまく話[はな]せるか心配[しんぱい]している)."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 40 (Sesi 2): Konfirmasi Rencana & Mencoba Hal Baru",
        grammarFocus: "～かどうか (apakah ya/tidak), [Kata Tanya] ～か (kalimat tanya sisipan), ～てみます (mencoba)",
        questions: [
          {
            id: "ch40_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor, seorang rekan kerja perempuan menanyakan kepastian hadir rekan lain di acara penyambutan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今週[こんしゅう] 金曜日[きんようび]の 歓迎会[かんげいかい]、佐藤[さとう]さんが 来[こ]られるかどうか 知[し]って いますか。",
                id: "Untuk pesta penyambutan hari Jumat minggu ini, apakah kamu tahu apakah Pak Sato bisa datang atau tidak?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari pria tersebut?",
            options: [
              "はい、歓迎会[かんげいかい]で 佐藤[さとう]さんに 会[あ]って みます。",
              "いいえ、金曜日[きんようび]か どうか 覚[おぼ]えて います。",
              "すみません、まだ 聞[き]いて いません。これから 確認[かくにん]して みます。",
              "ええ、だれが 佐藤[さとう]さんか わかりました。"
            ],
            optionsRomaji: [
              "Hai, kangeikai de Satou-san ni atte mimasu.",
              "Iie, kinyoubi ka dou ka oboete imasu.",
              "Sumimasen, mada kiite imasen. Korekara kakunin shite mimasu.",
              "Ee, dare ga Satou-san ka wakarimashita."
            ],
            optionsId: [
              "Ya, saya akan mencoba bertemu Pak Sato di pesta penyambutan.",
              "Tidak, saya ingat apakah itu hari Jumat atau bukan.",
              "Maaf, saya belum bertanya. Mulai sekarang akan saya coba pastikan.",
              "Ya, saya sudah mengerti siapa Pak Sato itu."
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena saat belum mengetahui kepastiannya (～かどうか知[し]っていますか), respons paling alami adalah meminta maaf dan mencoba mengonfirmasinya (確認[かくにん]してみます).",
            explain: "Pertanyaan memakai kalimat tanya sisipan ～かどうか ('apakah ... atau tidak'). Jika belum tahu, ungkapan すみません、まだ聞[き]いていません diikuti ajakan/niat mencoba 確認[かくにん]してみます sangat wajar dalam komunikasi kantor.",
            optionExplains: [
              "A Salah: tidak menjawab apakah Sato bisa datang atau tidak.",
              "B Salah: kalimat bertentangan antara いいえ dan 覚[さ]えています, serta salah topik.",
              "C Benar: sopan, jujur belum tahu, dan langsung berinisiatif mengecek dengan ～てみます.",
              "D Salah: pertanyaan bukan menanyakan identitas Sato melainkan kehadirannya."
            ]
          },
          {
            id: "ch40_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua mahasiswa merencanakan kunjungan ke museum sains dan mengecek syarat masuknya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "明日[あした] 行[い]く 科学館[かがくかん]、何時[なんじ]に 開[あ]くか 調[しら]べましたか。",
                id: "Museum sains yang akan kita kunjungi besok, apakah kamu sudah mengecek jam berapa bukanya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、9時半[くじはん]からだそうです。ただ、明日[あした] 予約[よやく]が 要[い]るかどうか ホームページに 書[か]いて ありませんでした。",
                id: "Ya, katanya buka dari jam 9.30. Hanya saja, apakah besok perlu reservasi atau tidak belum tertulis di situs webnya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。じゃ、行[い]ってから 入[い]れないと 困[こま]りますから、わたしから 電話[でんわ]して 聞[き]いて みますね。",
                id: "Begitu ya. Kalau begitu, nanti repot kalau sudah datang malah tidak bisa masuk, jadi biar saya coba telepon dan tanyakan ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ありがとう。じゃ、わたしは 電車[でんしゃ]の 時間[じかん]を 調[しら]べて おきます。",
                id: "Terima kasih. Kalau begitu, saya akan mengecek jadwal keretanya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は このあと 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu setelah ini?",
            options: [
              "科学館[かがくかん]が 何時[なんじ]に 開[あ]くか ホームページで 調[しら]べます",
              "予約[よやく]が 必要[ひつよう]かどうか 科学館[かがくかん]に 電話[でんわ]で 聞[き]きます",
              "明日[あした]の 電車[でんしゃ]の 時刻表[じこくひょう]を 調[しら]べます",
              "今日[きょう]のうちに 科学館[かがくかん]の 中[なか]へ 入[はい]って みます"
            ],
            optionsRomaji: [
              "Kagakukan ga nanji ni aku ka hoomupeji de shirabemasu",
              "Yoyaku ga hitsuyou ka dou ka kagakukan ni denwa de kikimasu",
              "Ashita no densha no jikokuhyou o shirabemasu",
              "Kyou no uchi ni kagakukan no naka e haitte mimasu"
            ],
            optionsId: [
              "Mengecek jam buka museum sains di situs web",
              "Menanyakan lewat telepon ke museum sains apakah perlu reservasi atau tidak",
              "Mengecek jadwal kereta untuk besok",
              "Mencoba masuk ke dalam museum sains hari ini juga"
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena jam buka sudah diketahui (9.30), sehingga pria itu akan menelepon museum untuk menanyakan apakah perlu reservasi (予約[よやく]が要[い]るかどうか電話[でんわ]して聞[き]いてみます).",
            explain: "Perhatikan pemakaian dua jenis kalimat tanya sisipan sekaligus: kata tanya + か (何時[なんじ]に開[ひら]くか) yang sudah dicek wanita itu, dan ～かどうか (予約[よやく]が要[い]るかどうか) yang akan ditanyakan pria tersebut lewat telepon.",
            optionExplains: [
              "A Salah: jam buka sudah dicek oleh teman perempuannya (9時半[くじはん]からだそうです).",
              "B Benar: tepat sesuai janji pria itu (わたしから電話[でんわ]して聞[き]いてみますね).",
              "C Salah: mengecek jadwal kereta adalah tugas teman perempuannya.",
              "D Salah: kunjungan dilakukan besok (明日[あした]), bukan hari ini."
            ]
          },
          {
            id: "ch40_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Di ruang kerja, dua rekan mengobrol tentang aplikasi penerjemah yang baru dicoba.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "その 翻訳[ほんやく]アプリ、使[つか]いやすいですか。",
                id: "Aplikasi penerjemah itu apakah mudah digunakan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、昨日[きのう] ダウンロードして 使[つか]って みたんですが、操作[そうさ]が とても 簡単[かんたん]ですよ。ただ、専門的[せんもんてき]な 言葉[ことば]が 正[ただ]しく 訳[やく]せるかどうかは、もう 少[すこ]し 試[ため]して みないと わかりません。",
                id: "Ya, kemarin saya mengunduh dan mencobanya, pengoperasiannya sangat mudah lho. Hanya saja, apakah istilah teknis bisa diterjemahkan dengan tepat atau tidak, belum ketahuan kalau belum dicoba sedikit lagi."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "無料[むりょう]で 使[つか]えるんですか。",
                id: "Apakah bisa dipakai secara gratis?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "はい、基本[きほん]の 機能[きのう]は 無料[むりょう]です。一度[いちど] 試[ため]して みたら どうですか。",
                id: "Ya, fitur dasarnya gratis. Bagaimana kalau kamu coba sekali?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が この アプリに ついて まだ わからないと 言[い]って いるのは 何[なに]ですか。",
            promptId: "Hal apakah mengenai aplikasi ini yang menurut pria tersebut masih belum diketahui?",
            options: [
              "専門的[せんもんてき]な 言葉[ことば]が 正[ただ]しく 訳[やく]せるかどうか",
              "アプリが 無料[むりょう]で 使[つか]えるかどうか",
              "操作[そうさ]の 方法[ほうほう]が 簡単[かんたん]かどうか",
              "どこから ダウンロードできるか"
            ],
            optionsRomaji: [
              "Senmonteki na kotoba ga tadashiku yakuseru ka dou ka",
              "Apuri ga muryou de tsukaeru ka dou ka",
              "Sousa no houhou ga kantan ka dou ka",
              "Doko kara daunroodo dekiru ka"
            ],
            optionsId: [
              "Apakah istilah teknis dapat diterjemahkan dengan tepat atau tidak",
              "Apakah aplikasi bisa digunakan gratis atau tidak",
              "Apakah cara pengoperasiannya mudah atau tidak",
              "Dari mana aplikasi dapat diunduh"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena pria itu secara eksplisit mengatakan bahwa ketepatan penerjemahan istilah teknis (専門的[せんもんてき]な言葉[ことば]が正[ただ]しく訳[わけ]せるかどうか) masih perlu diuji lebih lanjut.",
            explain: "Dalam kalimat ただ、～かどうかは、もう少[すこ]し試[ため]してみないとわかりません, pembicara membatasi ketidakpastian hanya pada penerjemahan istilah khusus setelah memuji kemudahan dan status gratisnya.",
            optionExplains: [
              "A Benar: tepat sesuai klausa 専門的[せんもんてき]な言葉[ことば]が正[ただ]しく訳[わけ]せるかどうかは〜わかりません.",
              "B Salah: ia memastikan fitur dasarnya gratis (基本[きほん]の機能[きのう]は無料[むりょう]です).",
              "C Salah: ia sudah tahu pengoperasiannya sangat mudah (操作[そうさ]がとても簡単[かんたん]).",
              "D Salah: ia sudah mengunduhnya kemarin tanpa mempermasalahkan sumber unduhan."
            ]
          },
          {
            id: "ch40_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Di dapur restoran, pemilik kedai dan stafnya mencicipi resep sup baru sebelum disajikan.",
            audioLines: [
              {
                speaker: "店長[てんちょう]",
                gender: "male",
                slot: 0,
                jp: "新[あたら]しい スープを 作[つく]って みたんだけど、味[あじ]が どう かな。ちょっと 飲[の]んで みて くれる？",
                id: "Saya coba membuat sup baru nih, rasanya gimana ya kira-kira. Mau coba mencicipinya sebentar?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "はい、いただきます。……うーん、香[かお]りは とても いいですが、塩[しお]の 量[りょう]が 足[た]りるかどうか、少[すこ]し 迷[まよ]いますね。もう ちょっと 入[い]れた ほうが お客[きゃく]さんに 喜[よろこ]ばれると 思[おも]います。",
                id: "Baik, saya cicipi. ...Hmm, aromanya sangat enak, tapi apakah takaran garamnya cukup atau tidak, saya agak ragu ya. Menurut saya kalau ditambah sedikit lagi akan lebih disukai pelanggan."
              },
              {
                speaker: "店長[てんちょう]",
                gender: "male",
                slot: 0,
                jp: "なるほど。じゃ、少[すこ]し 塩[しお]を 足[た]して もう 一度[いちど] 作[つく]って みるよ。",
                id: "Begitu ya. Kalau begitu, saya tambahkan sedikit garam lalu coba buat sekali lagi."
              }
            ],
            prompt: "店員[てんいん]の 意見[いけん]は どれですか。",
            promptId: "Manakah pendapat dari pegawai restoran tersebut?",
            options: [
              "香[かお]りが 強[つよ]すぎるので 減[へ]らした ほうが いい",
              "塩[しお]が 入[はい]りすぎて いて 辛[から]すぎる",
              "この ままでも 十分[じゅうぶん]なので 直[なお]す 必要[ひつよう]は ない",
              "香[かお]りは いいが、塩[しお]を もう 少[すこ]し 足[た]した ほうが いい"
            ],
            optionsRomaji: [
              "Kaori ga tsuyosugiru node herashita hou ga ii",
              "Shio ga hairisugite ite karasugiru",
              "Kono mama demo juubun na node naosu hitsuyou wa nai",
              "Kaori wa ii ga, shio o mou sukoshi tashita hou ga ii"
            ],
            optionsId: [
              "Aromanya terlalu kuat sehingga sebaiknya dikurangi",
              "Garamnya terlalu banyak sehingga keasinan",
              "Sudah cukup seperti ini jadi tidak perlu diperbaiki",
              "Aromanya enak, tetapi sebaiknya garamnya ditambah sedikit lagi"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena pegawai memuji aromanya lalu menyarankan tambahan sedikit garam (塩[しお]の量[はか]が足[た]りるかどうか迷[まよ]う・もうちょっと入[い]れたほうがいい).",
            explain: "Perhatikan nuansa umpan balik sopan: setelah menguji rasa dengan 飲[の]んでみて, pegawai menggunakan kalimat sisipan 塩[しお]の量[はか]が足[た]りるかどうか、少[すこ]し迷[まよ]います untuk mengkritik secara halus bahwa garamnya masih kurang.",
            optionExplains: [
              "A Salah: aromanya dipuji sangat baik (香[かお]りはとてもいい), bukan terlalu kuat.",
              "B Salah: garamnya justru terasa kurang, bukan kebanyakan.",
              "C Salah: pegawai menyarankan menambah sedikit garam.",
              "D Benar: merangkum pujian terhadap aroma dan saran menambah sedikit garam."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 40 (Sesi 3): Simulasi Ujian — Tanya Sisipan & Ukuran",
        grammarFocus: "疑問詞[ぎもんし] + か, ～かどうか, ～てみます, nominalisasi kata sifat ～さ (高[たか]さ/重[おも]さ/長[なが]さ)",
        questions: [
          {
            id: "ch40_s3_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di meja layanan pos, pelanggan pria bertanya mengenai biaya pengiriman paket ke Prancis.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この 箱[はこ]を フランスへ 送[おく]りたいんですが、いくらぐらい かかるか 計[はか]って いただけますか。",
                id: "Saya ingin mengirim kotak ini ke Prancis, bisakah Anda menimbang/mengukurnya untuk tahu kira-kira biayanya berapa?"
              }
            ],
            prompt: "係[かかり]の 人[ひと]の 返事[へんじ]として 一番[いちばん] いいのは どれですか。",
            promptId: "Manakah balasan terbaik dari petugas pos?",
            options: [
              "はい、重[おも]さと 大[おお]きさを 計[はか]って みますので、こちらへ どうぞ。",
              "いいえ、フランスへ 送[おく]れるかどうか わかりません。",
              "はい、いくら 高[たか]いか 忘[わす]れて しまいました。",
              "いいえ、箱[はこ]の 長[なが]さを 買[か]って みませんか。"
            ],
            optionsRomaji: [
              "Hai, omosa to ookisa o hakatte mimasu node, kochira e douzo.",
              "Iie, Furansu e okureru ka dou ka wakarimasen.",
              "Hai, ikura takai ka wasurete shimaimashita.",
              "Iie, hako no nagasa o katte mimasen ka."
            ],
            optionsId: [
              "Baik, akan saya coba ukur berat dan ukurannya, silakan ke sebelah sini.",
              "Tidak, saya tidak tahu apakah bisa dikirim ke Prancis atau tidak.",
              "Ya, saya lupa seberapa mahalnya.",
              "Tidak, maukah Anda mencoba membeli panjang kotak?"
            ],
            answer: 0,
            quickAnswer: "Jawaban yang benar adalah A karena petugas menyanggupi permintaan mengukur paket memakai kata benda ukuran 重[おも]さ ('berat') dan 大[おお]きさ ('besar/ukuran') serta pola ～てみます.",
            explain: "Bab 40 memperkenalkan pembentukan kata benda ukuran dari kata sifat-い dengan mengganti ～い menjadi ～さ (重[おも]い → 重[おも]さ, 大[おお]きい → 大[おお]きさ). Jawaban petugas menyatukan kosakata ukuran dengan ～てみます.",
            optionExplains: [
              "A Benar: tanggapan layanan pos yang tepat dan alami memakai pola Bab 40.",
              "B Salah: tidak masuk akal petugas pos menolak tanpa memeriksa terlebih dahulu.",
              "C Salah: ungkapan いくら高[たか]いか忘[わす]れてしまいました tidak pantas sebagai respons petugas.",
              "D Salah: 長[なが]さを買[か]う ('membeli panjang') tidak bermakna dan menyimpang dari permintaan."
            ]
          },
          {
            id: "ch40_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di kantor, dua rekan memeriksa kelengkapan persiapan untuk pameran minggu depan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "来週[らいしゅう]の 展示会[てんじかい]で 使[つか]う テーブル、会場[かいじょう]の 部屋[へや]に 入[はい]るかどうか 心配[しんぱい]ですね。",
                id: "Meja yang akan dipakai di pameran minggu depan, saya khawatir apakah muat masuk ke ruangan aula atau tidak."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "本当[ほんとう]ですね。長[なが]さと 高[たか]さが どのぐらいか、今[いま]から 測[はか]って みましょう。",
                id: "Betul ya. Panjang dan tingginya kira-kira seberapa, mari kita coba ukur mulai sekarang."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "お願[ねが]いします。あと、パンフレットが 何枚[なんまい] 残[のこ]って いるかも 教[おし]えて ください。",
                id: "Tolong ya. Selain itu, tolong beri tahu juga masih tersisa berapa lembar brosur."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わかりました。まず パンフレットの 数[かず]を 数[かぞ]えて から、すぐ テーブルの 大[おお]きさを 測[はか]りますね。",
                id: "Baik, mengerti. Pertama saya hitung jumlah brosurnya dulu, lalu segera mengukur ukuran mejanya ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 最初[さいしょ]に 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu pertama kali?",
            options: [
              "会場[かいじょう]の 担当者[たんとうしゃ]に 電話[でんわ]して 部屋[へや]の 広[ひろ]さを 聞[き]きます",
              "テーブルを 会場[かいじょう]へ 運[はこ]んで 入[はい]るかどうか 試[ため]します",
              "パンフレットが 何枚[なんまい] 残[のこ]って いるか 数[かぞ]えます",
              "テーブルの 長[なが]さと 高[たか]さを 先[さき]に 測[はか]ります"
            ],
            optionsRomaji: [
              "Kaijou no tantousha ni denwa shite heya no hirosa o kikimasu",
              "Teeburu o kaijou e hakonde hairu ka dou ka tameshimasu",
              "Panfuretto ga nanmai nokotte iru ka kazoemasu",
              "Teeburu no nagasa to takasa o saki ni hakarimasu"
            ],
            optionsId: [
              "Menelepon penanggung jawab lokasi untuk menanyakan luas ruangan",
              "Membawa meja ke lokasi untuk mencoba apakah muat",
              "Menghitung berapa lembar brosur yang tersisa",
              "Mengukur panjang dan tinggi meja terlebih dahulu"
            ],
            answer: 2,
            quickAnswer: "Jawaban yang benar adalah C karena di kalimat terakhir pria itu menegaskan urutan baru: menghitung jumlah brosur dulu (まずパンフレットの数[かぞ]を数[かぞ]えてから) baru mengukur meja.",
            explain: "Soal ujian sering membalik urutan tugas di kalimat terakhir! Meski di awal pria itu mengusulkan mengukur panjang dan tinggi meja (長[なが]さと高[たか]さ), setelah menerima permintaan tambahan ia memutuskan menghitung brosur terlebih dahulu.",
            optionExplains: [
              "A Salah: menelepon pihak gedung tidak disebut dalam percakapan.",
              "B Salah: mereka mengecek ukuran sebelum pameran minggu depan, bukan mengangkutnya sekarang.",
              "C Benar: tepat sesuai penanda urutan まず〜数[かぞ]えてから di kalimat terakhir.",
              "D Salah: mengukur meja dilakukan setelah selesai menghitung brosur."
            ]
          },
          {
            id: "ch40_s3_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin Penting (ポイント理解[りかい])",
            situation: "Seorang pemandu wisata memberi pengarahan sebelum rombongan naik kereta gantung menuju puncak gunung.",
            audioLines: [
              {
                speaker: "ガイド",
                gender: "male",
                slot: 0,
                jp: "これから 山[やま]の 上[うえ]へ 行[い]く ロープウェイに 乗[の]ります。山[やま]の 上[うえ]は とても 寒[さむ]いですから、上着[うわぎ]を 持[も]って 来[き]たかどうか もう 一度[いちど] 確[たし]かめて ください。もし 持[も]って いない 人[ひと]は、売店[ばいてん]で 貸[か]して もらえるかどうか 聞[き]いて みましょう。なお、頂上[ちょうじょう]の 気温[きおん]が 何度[なんど]かは 駅[えき]の 表示[ひょうじ]で 見[み]ることが できます。",
                id: "Sebentar lagi kita akan naik kereta gantung menuju puncak gunung. Karena di atas gunung sangat dingin, silakan periksa sekali lagi apakah Anda membawa jaket atau tidak. Jika ada yang tidak membawa, mari kita coba tanyakan ke kios apakah bisa dipinjami. Sebagai informasi, suhu di puncak berapa derajat dapat dilihat di papan informasi stasiun."
              }
            ],
            prompt: "ガイドの 説明[せつめい]で 正[ただ]しいのは どれですか。",
            promptId: "Manakah yang benar sesuai penjelasan pemandu wisata?",
            options: [
              "売店[ばいてん]で 必[かなら]ず 自分[じぶん]の 上着[うわぎ]を 買[か]わなければ ならない",
              "頂上[ちょうじょう]の 気温[きおん]が 何度[なんど]かは 登[のぼ]った あとでないと わからない",
              "山[やま]の 上[うえ]は 暖[あたた]かいので 上着[うわぎ]は 必要[ひつよう]ない",
              "上着[うわぎ]の 有無[うむ]を 確認[かくにん]し、なければ 売店[ばいてん]で 貸[か]せるか 聞[き]いて みるとよい"
            ],
            optionsRomaji: [
              "Baiten de kanarazu jibun no uwagi o kawanakereba naranai",
              "Choujou no kion ga nando ka wa nobotta ato de nai to wakaranai",
              "Yama no ue wa atatakai node uwagi wa hitsuyou nai",
              "Uwagi no umu o kakunin shi, nakereba baiten de kaseru ka kiite miru to yoi"
            ],
            optionsId: [
              "Harus membeli jaket sendiri di kios",
              "Suhu puncak berapa derajat baru bisa diketahui setelah naik",
              "Karena puncak gunung hangat, jaket tidak diperlukan",
              "Memastikan ada tidaknya jaket, dan jika tidak ada coba bertanya di kios apakah bisa meminjam"
            ],
            answer: 3,
            quickAnswer: "Jawaban yang benar adalah D karena pemandu meminta peserta mengecek apakah membawa jaket (持[も]って来[き]たかどうか確[たし]かめて) dan menyarankan bertanya di kios jika tidak membawa.",
            explain: "Monolog ini memadukan ketiga pola kunci Bab 40: 持[も]って来[き]たかどうか ('apakah membawa atau tidak'), 貸[か]してもらえるかどうか聞[き]いてみましょう ('coba tanyakan apakah bisa dipinjami'), serta 気温[きおん]が何度[なんど]かは ('berapa derajat suhunya').",
            optionExplains: [
              "A Salah: pemandu menyarankan mencoba menanyakan pinjaman (貸[か]してもらえるかどうか), bukan wajib membeli.",
              "B Salah: suhu di puncak sudah bisa dilihat langsung pada papan informasi di stasiun.",
              "C Salah: kondisi di atas gunung sangat dingin (とても寒[さむ]い), bukan hangat.",
              "D Benar: seluruh isi arahan pemandu mengenai jaket dan kios terangkum akurat."
            ]
          },
          {
            id: "ch40_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現[はつわひょうげん])",
            situation: "Dua teman membicarakan keraguan si pria untuk melamar pekerjaan di perusahaan luar negeri.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "海外[かいがい]の 会社[かいしゃ]に 応募[おうぼ]するかどうか、まだ 迷[まよ]って いるんですか。",
                id: "Apakah kamu masih ragu apakah akan melamar ke perusahaan luar negeri atau tidak?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ。自分[じぶん]に その 仕事[しごと]が 務[つと]まるか どうかも 不安[ふあん]だし、家族[かぞく]が 賛成[さんせい]して くれるかも わからないんです。でも、何[なに]も しないで 後悔[こうかい]するよりは、一度[いちど] 書類[しょるい]を 出[だ]して みようかなと 思[おも]い 始[はじ]めました。",
                id: "Ya. Apakah pekerjaan itu bisa kujalani dengan baik atau tidak juga bikin cemas, lalu apakah keluarga akan setuju juga belum tahu. Tapi, daripada menyesal tanpa berbuat apa-apa, saya mulai berpikir untuk mencoba mengirim berkas sekali saja."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですよ！ やって みなければ 結果[けっか]は わかりませんからね。",
                id: "Betul sekali! Soalnya kalau tidak dicoba, hasilnya tidak akan pernah ketahuan kan."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 今[いま]の 気持[きも]ちに 一番[いちばん] 近[ちか]いのは どれですか。",
            promptId: "Manakah yang paling mendekati perasaan pria tersebut saat ini?",
            options: [
              "家族[かぞく]に 反対[はんたい]されたので 応募[おうぼ]を あきらめた",
              "不安[ふあん]は あるが、後悔[こうかい]しないように 一度[いちど] 挑戦[ちょうせん]して みようと 思[おも]って いる",
              "仕事[しごと]の 内容[ないよう]を もう 知[し]って いるので 全然[ぜんぜん] 迷[まよ]って いない",
              "海外[かいがい]へ 行[い]くのが 嫌[いや]なので、別[べつ]の 会社[かいしゃ]に 決[き]めた"
            ],
            optionsRomaji: [
              "Kazoku ni hantai sareta node oubo o akirameta",
              "Fuan wa aru ga, koukai shinai you ni ichido chousen shite miyou to omotte iru",
              "Shigoto no naiyou o mou shitte iru node zenzen mayotte inai",
              "Kaigai e iku no ga iya na node, betsu no kaisha ni kimeta"
            ],
            optionsId: [
              "Menyerah untuk melamar karena ditentang keluarga",
              "Meski ada rasa cemas, ingin mencoba menantang diri sekali agar tidak menyesal",
              "Sama sekali tidak ragu karena sudah mengetahui isi pekerjaannya",
              "Memilih perusahaan lain karena tidak suka pergi ke luar negeri"
            ],
            answer: 1,
            quickAnswer: "Jawaban yang benar adalah B karena di balik kecemasannya (務[つと]まるかどうかも不安[ふあん]だし), ia mulai condong untuk mencoba mengirim lamaran sekali saja (出[だ]してみようかな) agar tidak menyesal.",
            explain: "Perhatikan pergeseran sikap melalui でも: klausa pertama memakai ～かどうか不安[ふあん] dan ～かどうかわからない (keraguan), lalu dibalik dengan keinginan mencoba ～てみようかなと思[おも]い始[はじ]めました.",
            optionExplains: [
              "A Salah: ia hanya belum tahu apakah keluarga setuju (賛成[さんせい]してくれるかもわからない), bukan sudah ditentang dan menyerah.",
              "B Benar: tepat mencerminkan campuran rasa cemas dan tekad awal untuk mencoba.",
              "C Salah: ia mengakui memang masih merasa cemas dan ragu.",
              "D Salah: ia tidak menyatakan benci ke luar negeri ataupun memilih perusahaan lain."
            ]
          }
        ]
      }
    ]
  };
})();
