/* Latihan Mendengarkan (聴解) JLPT N4 — Minna no Nihongo II Edisi 2 Bab 41–45 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["41"] = {
    bab: 41,
    title: "聴解[ちょうかい] Bab 41 — Pemberian & Penerimaan Sopan",
    grammarFocus: "いただきます / くださいます / やります / ～てくださいます / ～ていただきます / ～てくださいますか",
    questions: [
      {
        id: "ch41_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di kantor, seorang karyawan meminta bantuan rekan senior untuk mendengarkan latihan presentasinya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみませんが、発表[はっぴょう]の 発音[はつおん]を 聞[き]いて くださいませんか。",
            id: "Permisi, sudikah Anda mendengarkan pelafalan presentasi saya?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang sebaiknya dikatakan wanita itu?",
        options: [
          "ええ、いいですよ。今[いま]、聞[き]いて いただきました。",
          "ええ、ぜひ 聞[き]いて ください。",
          "ええ、いいですよ。どうぞ。",
          "いいえ、わたしに やりますよ。"
        ],
        optionsRomaji: [
          "Ee, iidesuyo. ima, kiite itadakimashita.",
          "Ee, zehi kiite kudasai.",
          "Ee, iidesuyo. douzo.",
          "Iie, watashini yarimasuyo."
        ],
        optionsId: [
          "Ya, boleh. Tadi saya sudah didengarkan.",
          "Ya, silakan dengarkan ya.",
          "Ya, boleh. Silakan.",
          "Tidak, berikan kepada saya saja."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C, karena「ええ、いいですよ。どうぞ。」adalah respons sopan dan alami untuk menyetujui permintaan「～てくださいませんか」.",
        explain: "Pola「V-て くださいませんか」merupakan permintaan tolong yang sangat sopan. Jawaban yang tepat saat bersedia membantu adalah menerima dengan ramah lalu mempersilakan (「ええ、いいですよ。どうぞ。」).",
        optionExplains: [
          "A (Salah):「聞[き]いて いただきました」berarti 'saya telah mendapat bantuan didengarkan', sehingga arah dan waktunya tidak cocok untuk menyetujui permintaan sekarang.",
          "B (Salah):「聞[き]いて ください」malah meminta balik agar si pria yang mendengarkan, bertolak belakang dengan permintaannya.",
          "C (Benar): Menyatakan kesediaan membantu (「ええ、いいですよ」) dan mempersilakan rekan memulai presentasinya (「どうぞ」).",
          "D (Salah):「やります」digunakan untuk memberi ke bawah/hewan/tanaman dan secara makna tidak nyambung dengan konteks."
        ]
      },
      {
        id: "ch41_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Sepasang suami istri sedang bersiap-siap sebelum pergi berkunjung ke rumah Tanaka-sensei.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "田中[たなか] 先生[せんせい]が 駅[えき]まで 車[くるま]で 迎[むか]えに 来[き]て くださる そうですよ。",
            id: "Katanya Tanaka-sensei berkenan menjemput kita ke stasiun dengan mobil lho."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ありがたいね。あ、先生[せんせい]の お 孫[まご]さんに 絵本[えほん]を 買[か]った けど、持[も]った？",
            id: "Baik sekali ya beliau. Oh iya, aku sudah beli buku bergambar untuk cucu Sensei, sudah dibawa?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "はい、かばんに 入[い]れました。出[で]かける 前[まえ]に、庭[にわ]の 花[はな]に 水[みず]を やって くれますか。",
            id: "Sudah, saya masukkan ke tas. Sebelum berangkat, maukah kamu menyiram bunga di halaman?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "わかった。すぐ やって くるよ。",
            id: "Oke, aku kerjakan sekarang juga."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は この あと すぐ 何[なに]を しますか。",
        promptId: "Apa yang akan segera dilakukan pria itu setelah ini?",
        options: [
          "庭[にわ]の 花[はな]に 水[みず]を やります。",
          "駅[えき]まで 車[くるま]で 先生[せんせい]を 迎[むか]えに 行[い]きます。",
          "お 孫[まご]さんの 絵本[えほん]を 買[か]いに 行[い]きます。",
          "かばんに 絵本[えほん]を 入[い]れます。"
        ],
        optionsRomaji: [
          "Niwa no hana ni mizu o yarimasu.",
          "Eki made kuruma de sensei o mukaeni ikimasu.",
          "O mago-sanno ehon o kaini ikimasu.",
          "Kabanni ehon o iremasu."
        ],
        optionsId: [
          "Menyiram bunga di halaman.",
          "Pergi menjemput guru ke stasiun dengan mobil.",
          "Pergi membeli buku bergambar untuk cucu guru.",
          "Memasukkan buku bergambar ke dalam tas."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A, karena si istri meminta tolong sebelum berangkat untuk menyiram bunga (「花[はな]に 水[みず]を やって くれますか」) dan si pria langsung menyanggupinya.",
        explain: "Perhatikan dua arah pemberian:「先生[せんせい]が 迎[むか]えに 来[き]て くださる」berarti guru yang menjemput mereka, sedangkan「花[はな]に 水[みず]を やります」memakai「やります」untuk tanaman. Tugas segera si pria adalah menyiram bunga.",
        optionExplains: [
          "A (Benar): Si istri meminta tolong menyiram bunga sebelum berangkat, dan si pria menjawab「すぐ やって くるよ」.",
          "B (Salah): Justru Tanaka-sensei yang akan menjemput mereka ke stasiun (「先生[せんせい]が 迎[むか]えに 来[き]て くださる」), bukan sebaliknya.",
          "C (Salah): Buku bergambar untuk cucu guru sudah dibeli sebelumnya (「買[か]った けど」).",
          "D (Salah): Si istri sudah memasukkan buku bergambar tersebut ke dalam tas (「かばんに 入[い]れました」)."
        ]
      },
      {
        id: "ch41_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua rekan kerja di kantor mengobrol tentang hadiah pernikahan yang diterima si wanita baru-baru ini.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "その ハンカチ、とても きれいですね。どなたに いただいたんですか。",
            id: "Saputangan itu cantik sekali ya. Anda menerimanya dari siapa?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "あ、これですか。この 間[あいだ]、結婚[けっこん]の お 祝[いわ]いに 社長[しゃちょう]の 奥[おく]さんが くださったんです。",
            id: "Oh, ini? Beberapa hari lalu istri Pak Direktur berkenan memberikannya sebagai hadiah pernikahan."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "へえ、素敵[すてき]ですね。部長[ぶちょう]からは 何[なに]を いただきましたか。",
            id: "Wah, indah sekali ya. Kalau dari Pak Kepala Bagian, Anda menerima apa?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "部長[ぶちょう]には 珍[めずら]しい お茶[ちゃ]を いただきました。",
            id: "Dari Pak Kepala Bagian saya menerima teh yang langka."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 社長[しゃちょう]の 奥[おく]さんから 何[なに]を もらいましたか。",
        promptId: "Apa yang diterima wanita itu dari istri Pak Direktur?",
        options: [
          "珍[めずら]しい お茶[ちゃ]",
          "きれいな 靴下[くつした]",
          "かわいい 手袋[てぶくろ]",
          "きれいな ハンカチ"
        ],
        optionsRomaji: [
          "Mezurashii ocha",
          "Kireina kutsushita",
          "Kawaii tebukuro",
          "Kireina hankachi"
        ],
        optionsId: [
          "Teh yang langka",
          "Kaus kaki yang cantik",
          "Sarung tangan yang lucu",
          "Saputangan yang cantik"
        ],
        answer: 3,
        quickAnswer: "Jawabannya D, karena si wanita menjelaskan bahwa saputangan cantik itu diberikan oleh istri Pak Direktur (「社長[しゃちょう]の 奥[おく]さんが くださったんです」).",
        explain: "Bedakan dua pemberi dalam dialog: istri Direktur (「社長[しゃちょう]の 奥[おく]さんが くださった」) memberi saputangan, sedangkan Kepala Bagian (「部長[ぶちょう]には ～ いただきました」) memberi teh langka.",
        optionExplains: [
          "A (Salah): Teh langka diterima dari Kepala Bagian (「部長[ぶちょう]には 珍[めずら]しい お茶[ちゃ]を いただきました」), bukan dari istri Direktur.",
          "B (Salah): Kaus kaki tidak disebutkan dalam percakapan.",
          "C (Salah): Sarung tangan tidak disebutkan dalam percakapan.",
          "D (Benar): Si pria memuji saputangan tersebut, lalu si wanita menjawab bahwa istri Direktur memberikannya sebagai hadiah pernikahan."
        ]
      },
      {
        id: "ch41_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
        situation: "Seorang mahasiswi bercerita kepada temannya mengenai pemanas ruangan di apartemennya yang sempat rusak.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "きのう 部屋[へや]の 暖房[だんぼう]が 動[うご]かなくなったって 言[い]ってた けど、もう 大丈夫[だいじょうぶ]？",
            id: "Kemarin kamu bilang pemanas ruangan di kamarmu mati, sekarang sudah beres?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "うん、今朝[けさ]、管理人[かんりにん]さんに 見[み]て いただいたの。すぐ 直[なお]して くださって、本当[ほんとう]に 助[たす]かったわ。",
            id: "Iya, tadi pagi aku dibantu dicek sama pengurus apartemen. Beliau langsung memperbaikinya, benar-benar sangat terbantu."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "それは よかったね。寒[さむ]かった でしょう。",
            id: "Syukurlah ya. Pasti kemarin dingin banget."
          }
        ],
        prompt: "暖房[だんぼう]を 直[なお]したのは だれですか。",
        promptId: "Siapa yang memperbaiki pemanas ruangan tersebut?",
        options: [
          "女[おんな]の 人[ひと]",
          "アパートの 管理人[かんりにん]さん",
          "男[おとこ]の 人[ひと]",
          "電気屋[でんきや]の 人[ひと]"
        ],
        optionsRomaji: [
          "Onna no hito",
          "Apaato no kanrinin-san",
          "Otoko no hito",
          "Denkiya no hito"
        ],
        optionsId: [
          "Wanita itu sendiri",
          "Pengurus apartemen",
          "Pria itu",
          "Teknisi toko elektronik"
        ],
        answer: 1,
        quickAnswer: "Jawabannya B, karena bentuk「管理人[かんりにん]さんに 見[み]て いただいた」dan「直[なお]して くださって」menunjukkan pengurus apartemenlah pelaku perbaikannya.",
        explain: "Pada pola「[Orang]に V-て いただきます」dan「[Orang]が V-て くださいます」, pelaku tindakan V adalah orang yang dihormati tersebut, bukan pembicara. Jadi pengurus apartemen (管理人[かんりにん]さん) yang memeriksa dan memperbaikinya.",
        optionExplains: [
          "A (Salah): Wanita itu adalah pihak penerima bantuan, bukan yang memperbaiki pemanas.",
          "B (Benar):「管理人[かんりにん]さんに 見[み]て いただいた」dan「すぐ 直[なお]して くださって」secara jelas menunjuk pengurus apartemen sebagai pelakunya.",
          "C (Salah): Pria itu hanya menanyakan keadaan pemanas ruangan setelah mendengar cerita kemarin.",
          "D (Salah): Tidak ada teknisi toko elektronik yang disebut dalam dialog."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 41 (Sesi 2): Bantuan di Kantor & Pemberian Sopan",
        grammarFocus: "いただきます / くださいます / やります / ～てくださいます / ～ていただきます / ～てくださいますか",
        questions: [
          {
            id: "ch41_s2_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di kantor, seorang karyawan baru berdiskusi dengan kepala seksi mengenai persiapan rapat sore nanti.",
            audioLines: [
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "鈴木[すずき]さん、きょうの 会議[かいぎ]の 資料[しりょう]は できましたか。",
                id: "Suzuki-san, apakah materi rapat hari ini sudah selesai?"
              },
              {
                speaker: "鈴木[すずき]",
                gender: "female",
                slot: 1,
                jp: "はい、今[いま] 終[お]わりました。すみませんが、課長[かちょう]、一度[いちど] 見[み]て くださいませんか。",
                id: "Ya, baru saja selesai. Maaf, Pak Kepala Seksi, sudikah Anda memeriksanya sekali?"
              },
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "ええ、いいですよ。わたしが 確認[かくにん]して いますから、先[さき]に 会議室[かいぎしつ]を 掃除[そうじ]して きて ください。",
                id: "Ya, boleh. Selagi saya memeriksanya, tolong bersihkan ruang rapat terlebih dahulu."
              },
              {
                speaker: "鈴木[すずき]",
                gender: "female",
                slot: 1,
                jp: "わかりました。すぐ 行[い]きます。",
                id: "Baik, saya mengerti. Saya segera ke sana."
              }
            ],
            prompt: "鈴木[すずき]さんは これから まず 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Suzuki terlebih dahulu setelah ini?",
            options: [
              "課長[かちょう]の 資料[しりょう]を 確認[かくにん]します。",
              "会議室[かいぎしつ]を 掃除[そうじ]します。",
              "新[あたら]しい 資料[しりょう]を コピーします。",
              "お客[きゃく]さんに メールを 送[おく]ります。"
            ],
            optionsRomaji: [
              "Kachou no shiryou o kakuninshimasu.",
              "Kaigishitsu o soujishimasu.",
              "Atarashii shiryou o kopiishimasu.",
              "Okyakusan ni meeru o okurimasu."
            ],
            optionsId: [
              "Memeriksa materi milik kepala seksi.",
              "Membersihkan ruang rapat.",
              "Memfotokopi materi baru.",
              "Mengirim email kepada tamu."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena kepala seksi berkata akan memeriksa materi sambil menyuruh Suzuki membersihkan ruang rapat terlebih dahulu (「先[さき]に 会議室[かいぎしつ]を 掃除[そうじ]して きて ください」).",
            explain: "Suzuki meminta kepala seksi memeriksa materinya (「見[み]て くださいませんか」). Kepala seksi menyanggupinya dan memberi tugas segera kepada Suzuki untuk membersihkan ruang rapat terlebih dahulu.",
            optionExplains: [
              "A (Salah): Kepala seksi yang memeriksa materi buatan Suzuki, bukan sebaliknya.",
              "B (Benar): Sesuai instruksi langsung「先[さき]に 会議室[かいぎしつ]を 掃除[そうじ]して きて ください」.",
              "C (Salah): Tidak ada instruksi memfotokopi materi dalam percakapan.",
              "D (Salah): Mengirim email kepada tamu tidak dibicarakan."
            ]
          },
          {
            id: "ch41_s2_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di ruang istirahat kantor, dua rekan kerja membicarakan kue oleh-oleh yang ada di atas meja.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "わあ、おいしそうな お菓子[かし]ですね。佐藤[さとう]さんが 買[か]って きたんですか。",
                id: "Wah, kue yang kelihatan enak ya. Apakah Sato-san yang membelinya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、きのう 部長[ぶちょう]に いただいたんです。北海道[ほっかいどう]の お土産[みやげ]だそうです。",
                id: "Bukan, kemarin saya menerimanya dari Pak Kepala Bagian. Katanya oleh-oleh dari Hokkaido."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうなんですか。わたしも 先月[せんげつ]、隣[となり]の 奥[おく]さんから りんごを いただきましたよ。",
                id: "Begitu ya. Bulan lalu saya juga diberi apel oleh ibu tetangga sebelah lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいですね。じゃあ、みんなに 分[わ]けて あげましょうか。",
                id: "Enak ya. Kalau begitu, ayo kita bagikan ke teman-teman semua."
              }
            ],
            prompt: "お菓子[かし]は だれが だれに あげましたか。",
            promptId: "Siapa yang memberikan kue tersebut kepada siapa?",
            options: [
              "佐藤[さとう]さんが 部長[ぶちょう]に あげました。",
              "隣[となり]の 奥[おく]さんが 佐藤[さとう]さんに くださいました。",
              "部長[ぶちょう]が 佐藤[さとう]さんに くださいました。",
              "男[おとこ]の 人[ひと]が 佐藤[さとう]さんに あげました。"
            ],
            optionsRomaji: [
              "Satou-san ga buchou ni agemashita.",
              "Tonari no okusan ga Satou-san ni kudasaimashita.",
              "Buchou ga Satou-san ni kudasaimashita.",
              "Otoko no hito ga Satou-san ni agemashita."
            ],
            optionsId: [
              "Sato-san memberikannya kepada kepala bagian.",
              "Ibu tetangga sebelah memberikannya kepada Sato-san.",
              "Kepala bagian memberikannya kepada Sato-san.",
              "Pria itu memberikannya kepada Sato-san."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena Sato berkata「部長[ぶちょう]に いただいたんです」(menerima dari kepala bagian), yang setara dengan kepala bagian memberikannya kepada Sato.",
            explain: "Pada pola「[Pemberi]に いただきます」, pemberinya adalah orang yang ditandai partikel「に」. Maka「部長[ぶちょう]に いただいた」berarti「部長[ぶちょう]が くださった」.",
            optionExplains: [
              "A (Salah): Arah pemberiannya terbalik; Sato adalah penerima, bukan pemberi.",
              "B (Salah): Ibu tetangga sebelah adalah orang yang memberi apel kepada si pria, bukan kue kepada Sato.",
              "C (Benar): Menyatakan ulang「部長[ぶちょう]に いただいた」dari sudut pandang pemberi dengan kata sopan「くださいました」.",
              "D (Salah): Pria itu baru melihat kuenya dan bukan pemberinya."
            ]
          },
          {
            id: "ch41_s2_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor, seorang rekan junior kesulitan mengoperasikan mesin fotokopi baru dan meminta bantuan seniornya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、この コピー機[き]の 使[つか]い方[かた]を 教[おし]えて くださいませんか。",
                id: "Permisi, sudikah Anda mengajari saya cara menggunakan mesin fotokopi ini?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan pria itu?",
            options: [
              "ええ、いいですよ。今[いま]、すぐ 参[まい]ります。",
              "ええ、わたしに 教[おし]えて いただきましょう。",
              "いいえ、あとで やって ください。",
              "すみません、もう 教[おし]えて くださいました。"
            ],
            optionsRomaji: [
              "Ee, iidesuyo. Ima, sugu mairimasu.",
              "Ee, watashini oshiete itadakimashou.",
              "Iie, atode yatte kudasai.",
              "Sumimasen, mou oshiete kudasaimashita."
            ],
            optionsId: [
              "Ya, boleh. Sekarang saya segera ke sana.",
              "Ya, mari minta Anda mengajari saya.",
              "Tidak, nanti saja kerjakan sendiri.",
              "Maaf, tadi Anda sudah mengajari saya."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena「ええ、いいですよ」menerima permintaan「～てくださいませんか」dengan ramah lalu menyatakan segera datang membantu.",
            explain: "Untuk menjawab permintaan sopan「V-て くださいませんか」, respons paling alami saat bersedia membantu adalah menerima (「ええ、いいですよ」) dan bertindak membantu.",
            optionExplains: [
              "A (Benar): Menerima permintaan dengan ramah dan langsung bersedia menghampiri untuk mengajari.",
              "B (Salah):「教[おし]えて いただきましょう」artinya justru si pria yang minta diajari.",
              "C (Salah): Menolak secara kasar dan menyuruh mengerjakan sendiri tidak wajar dalam konteks ini.",
              "D (Salah): Bentuk lampau「教[おし]えてくださいました」tidak cocok karena pengajaran belum terjadi."
            ]
          },
          {
            id: "ch41_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Dua teman mengobrol di kafe mengenai kebiasaan merawat hewan peliharaan dan adik kecil.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "山本[やまもと]さんは いつも 早起[はやお]きですね。",
                id: "Yamamoto-san selalu bangun pagi ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、毎朝[まいあさ] 犬[いぬ]に えさを やって、公園[こうえん]へ 散歩[さんぽ]に 連[つ]れて 行[い]って やるんです。",
                id: "Ya, setiap pagi saya memberi makan anjing dan membawanya jalan-jalan ke taman."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "やさしいですね。小学生[しょうがくせい]の 弟[おとうと]さんも いらっしゃいますよね。",
                id: "Baik sekali ya. Anda juga punya adik laki-laki yang masih SD kan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、きのう 宿題[しゅくだい]が わからないと 言[い]った ので、少[すこ]し 教[おし]えて やりました。",
                id: "Ya, kemarin dia bilang tidak paham PR-nya, jadi saya mengajari dia sedikit."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が 「やります」を 使[つか]った 理由[りゆう]は 何[なん]ですか。",
            promptId: "Mengapa pria itu menggunakan kata 「やります」 dalam ceritanya?",
            options: [
              "犬[いぬ]や 弟[おとうと]を 自分[じぶん]より 目上[めうえ]だと 思[おも]って いるから",
              "犬[いぬ]や 弟[おとうと]から いつも 助[たす]けを 受[う]けて いるから",
              "相手[あいて]の 女性[じょせい]に 対[たい]して とても 失礼[しつれい]な 態度[たいど]だから",
              "相手[あいて]が 動物[どうぶつ]と 年下[としした]の 家族[かぞく]で、親[した]しみや 気配[きくば]りを 表[あらわ]すから"
            ],
            optionsRomaji: [
              "Inu ya otouto o jibun yori meuedato omotte irukara",
              "Inu ya otouto kara itsumo tasuke o ukete irukara",
              "Aite no josei ni taishite totemo shitsureina taidodakara",
              "Aite ga doubutsu to toshishita no kazoku de, shitashimi ya kikubari o arawasukara"
            ],
            optionsId: [
              "Karena ia menganggap anjing dan adiknya lebih tinggi statusnya.",
              "Karena ia selalu menerima bantuan dari anjing dan adiknya.",
              "Karena ia bersikap sangat tidak sopan kepada wanita lawan bicaranya.",
              "Karena penerimanya adalah hewan dan keluarga yang lebih muda, sehingga menunjukkan keakraban/perhatian."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena「やります / V-てやります」dalam Bab 41 dipakai ketika memberi/melakukan sesuatu untuk hewan, tanaman, atau anggota keluarga yang lebih muda.",
            explain: "Dalam aturan pemberian Bab 41:「さしあげます」untuk orang yang lebih tinggi/dihormati,「あげます」untuk setara, dan「やります」khusus untuk bawahan/anak kecil/adik, hewan, serta tanaman.",
            optionExplains: [
              "A (Salah): Jika kepada pihak yang dihormati/lebih tua, kata yang dipakai adalah「さしあげます」, bukan「やります」.",
              "B (Salah):「やります」menunjukkan arah memberi dari pembicara ke objek, bukan menerima.",
              "C (Salah): Penggunaan「やります」kepada hewan dan adik sendiri adalah tata bahasa yang wajar dan bukan ketidaksopanan kepada lawan bicara.",
              "D (Benar): Tepat sesuai fungsi Bab 41 untuk hewan peliharaan (犬[いぬ]) dan adik kecil (弟[おとうと])."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 41 (Sesi 3): Arah Pemberian & Jebakan Pelaku",
        grammarFocus: "いただきます / くださいます / ～てくださいます / ～ていただきます / ～てやります",
        questions: [
          {
            id: "ch41_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di kampus, seorang mahasiswa bercerita kepada temannya tentang buku referensi untuk tugas akhir.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、その 経済[けいざい]の 本[ほん]、本屋[ほんや]で 売[う]り切[き]れだった でしょう。よく 買[か]えましたね。",
                id: "Eh, buku ekonomi itu kan habis terjual di toko buku. Hebat sekali kamu bisa mendapatkannya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いや、買[か]ったんじゃなくて、木村[きむら]先生[せんせい]が 貸[か]して くださったんです。",
                id: "Bukan beli, melainkan Profesor Kimura yang berkenan meminjamkannya kepada saya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "へえ、よかったですね。先[さき]に 田中[たなか]さんが 先生[せんせい]に お願[ねが]いしたんですか。",
                id: "Wah, syukurlah. Apakah Tanaka-san duluan yang memintakan ke dosen?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いえ、わたしが 直接[ちょくせつ] 研究室[けんきゅうしつ]へ 行[い]って、お借[か]りしました。田中[たなか]さんは 場所[ばしょ]を 教[おし]えて くれた だけです。",
                id: "Tidak, saya sendiri yang langsung pergi ke ruang dosen dan meminjamnya. Tanaka-san hanya memberi tahu lokasinya saja."
              }
            ],
            prompt: "この 本[ほん]について 正[ただ]しい ものは どれですか。",
            promptId: "Manakah pernyataan yang benar mengenai buku tersebut?",
            options: [
              "田中[たなか]さんが 男[おとこ]の 人[ひと]に 本[ほん]を 貸[か]して くれました。",
              "木村[きむら]先生[せんせい]が 男[おとこ]の 人[ひと]に 本[ほん]を 貸[か]して くださいました。",
              "男[おとこ]の 人[ひと]が 木村[きむら]先生[せんせい]に 本[ほん]を 貸[か]して あげました。",
              "男[おとこ]の 人[ひと]は 本屋[ほんや]で 新[あたら]しい 本[ほん]を 買[か]って きました。"
            ],
            optionsRomaji: [
              "Tanaka-san ga otoko no hito ni hon o kashite kuremashita.",
              "Kimura-sensei ga otoko no hito ni hon o kashite kudasaimashita.",
              "Otoko no hito ga Kimura-sensei ni hon o kashite agemashita.",
              "Otoko no hito wa hon'ya de atarashii hon o katte kimashita."
            ],
            optionsId: [
              "Tanaka-san meminjamkan buku kepada pria itu.",
              "Profesor Kimura berkenan meminjamkan buku kepada pria itu.",
              "Pria itu meminjamkan buku kepada Profesor Kimura.",
              "Pria itu pergi membeli buku baru di toko buku."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena pria itu mengatakan「木村[きむら]先生[せんせい]が 貸[か]して くださったんです」, sedangkan Tanaka hanya memberi tahu lokasi ruangannya.",
            explain: "Soal ini menguji pembedaan pelaku di antara tiga pihak: Profesor Kimura (pemilik yang meminjamkan dengan「貸[か]して くださった」), Tanaka (hanya memberitahu lokasi ruang), dan mahasiswa pria (peminjam).",
            optionExplains: [
              "A (Salah): Tanaka hanya memberi tahu lokasi ruangan dosen, bukan pemilik yang meminjamkan buku.",
              "B (Benar): Sesuai persis dengan kalimat「木村[きむら]先生[せんせい]が 貸[か]して くださったんです」.",
              "C (Salah): Arah meminjamkan terbalik; dosen yang meminjamkan kepada mahasiswa.",
              "D (Salah): Ia menyangkal membeli di toko buku (「買[か]ったんじゃなくて」)."
            ]
          },
          {
            id: "ch41_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di meja resepsionis perusahaan, seorang tamu datang untuk menyerahkan dokumen kepada Manajer Takahashi.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、高橋[たかはし]部長[ぶちょう]に この 書類[しょるい]を 渡[わた]したいんですが、いらっしゃいますか。",
                id: "Permisi, saya ingin menyerahkan dokumen ini kepada Kepala Bagian Takahashi, apakah beliau ada?"
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "申[もう]し訳[わけ] ありません。ただいま 会議中[かいぎちゅう]ですので、よろしければ こちらで お預[あず]かり しましょうか。",
                id: "Mohon maaf. Saat ini beliau sedang rapat, jadi kalau berkenan bolehkah saya titip di sini?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ええ、お願[ねが]いします。後[あと]で 部長[ぶちょう]に 渡[わた]して いただけますか。",
                id: "Ya, tolong ya. Bisakah Anda menyerahkannya kepada kepala bagian nanti?"
              },
              {
                speaker: "受付[うけつけ]",
                gender: "female",
                slot: 1,
                jp: "はい、承知[しょうち]いたしました。では、お帰[かえ]りの 前[まえ]に こちらの 紙[かみ]に お名前[なまえ]と 連絡先[れんらくさき]を 書[か]いて くださいませんか。",
                id: "Baik, saya mengerti. Kalau begitu, sebelum pulang sudikah Anda menuliskan nama dan kontak di kertas ini?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 帰[かえ]る 前[まえ]に 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu sebelum pulang?",
            options: [
              "会議室[かいぎしつ]へ 入[はい]って 部長[ぶちょう]を 待[ま]ちます。",
              "書類[しょるい]を 持[も]って 会社[かいしゃ]へ 帰[かえ]ります。",
              "紙[かみ]に 名前[なまえ]と 連絡先[れんらくさき]を 書[か]きます。",
              "部長[ぶちょう]に 電話[でんわ]を かけて 帰[かえ]ります。"
            ],
            optionsRomaji: [
              "Kaigishitsu e haitte buchou o machimasu.",
              "Shorui o motte kaisha e kaerimasu.",
              "Kami ni namae to renrakusaki o kakimasu.",
              "Buchou ni denwa o kakete kaerimasu."
            ],
            optionsId: [
              "Masuk ke ruang rapat dan menunggu kepala bagian.",
              "Pulang ke perusahaannya sambil membawa kembali dokumen.",
              "Menulis nama dan kontak di kertas.",
              "Menelepon kepala bagian lalu pulang."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena resepsionis meminta sebelum pulang agar pria itu menulis nama dan kontak di kertas (「紙[かみ]に お名前[なまえ]と 連絡先[れんらくさき]を 書[か]いて くださいませんか」).",
            explain: "Perhatikan bagian akhir dialog: dokumen dititipkan ke resepsionis (「お預[あず]かり しましょうか」), lalu tamu diminta menulis nama dan kontak di kertas sebelum pulang.",
            optionExplains: [
              "A (Salah): Kepala bagian sedang rapat dan tamu tidak diminta masuk ke ruang rapat.",
              "B (Salah): Dokumen dititipkan kepada resepsionis, tidak dibawa pulang.",
              "C (Benar): Mengikuti permintaan sopan resepsionis di akhir kalimat.",
              "D (Salah): Tidak ada permintaan untuk menelepon kepala bagian."
            ]
          },
          {
            id: "ch41_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang rekan junior bercerita dengan gembira bahwa desain barunya dipuji oleh direktur.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "きのう 社長[しゃちょう]が わたしの デザインを ほめて くださったんですよ。",
                id: "Kemarin Pak Direktur berkenan memuji desain saya lho."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan wanita itu?",
            options: [
              "それは 残念[ざんねん]でしたね。次[つぎ]も 気[き]を つけて。",
              "わたしも 社長[しゃちょう]を ほめて いただきました。",
              "社長[しゃちょう]に ほめて やった ほうが いいですよ。",
              "それは よかったですね。毎日[まいにち] がんばりましたからね。"
            ],
            optionsRomaji: [
              "Sore wa zannendeshitane. Tsugi mo ki o tsukete.",
              "Watashi mo shachou o homete itadakimashita.",
              "Shachou ni homete yatta hou ga iidesuyo.",
              "Sore wa yokattadesune. Mainichi ganbarimashitakarane."
            ],
            optionsId: [
              "Sayang sekali ya. Lain kali hati-hati juga ya.",
              "Saya juga telah mendapat pujian dari direktur.",
              "Sebaiknya Anda memuji balik direktur.",
              "Syukurlah ya. Soalnya Anda sudah berusaha keras setiap hari."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena ketika rekan senang dipuji atasan (「ほめて くださった」), respons yang tepat adalah ikut berbahagia dan mengapresiasi usahanya.",
            explain: "Ungkapan「社長[しゃちょう]が ほめて くださった」membawa kabar baik penuh rasa syukur. Jawaban yang paling wajar adalah「それは よかったですね」disertai apresiasi.",
            optionExplains: [
              "A (Salah):「残念[ざんねん]でしたね」(sayang sekali) adalah respons untuk kabar buruk, tidak cocok untuk pujian.",
              "B (Salah):「社長[しゃちょう]を ほめて いただきました」aneh secara tata bahasa karena partikel「を」menjadikan direktur objek yang dipuji.",
              "C (Salah):「やってやる」dipakai ke bawahan/hewan/tanaman, sangat tidak sopan jika ditujukan ke direktur.",
              "D (Benar): Merespons kabar baik dengan hangat dan wajar."
            ]
          },
          {
            id: "ch41_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Seorang karyawati asing bercerita kepada temannya tentang pengalamannya saat sakit demam minggu lalu.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "先週[せんしゅう]、ひどい 風邪[かぜ]を ひいた そうですね。大丈夫[だいじょうぶ]でしたか。",
                id: "Katanya minggu lalu Anda sakit flu berat ya. Apakah tidak apa-apa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、おかげさまで もう 元気[げんき]です。アパートの 大家[おおや]さんが おかゆを 作[つく]って くださったんです。",
                id: "Ya, berkat doa semua sudah sehat lagi. Ibu pemilik apartemen berkenan membuatkan bubur untuk saya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "まあ、それは 親切[しんせつ]な 方[かた]ですね。",
                id: "Wah, beliau orang yang ramah sekali ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい。それに 部長[ぶちょう]にも 車[くるま]で 病院[びょういん]へ 連[つ]れて 行[い]って いただいて、本当[ほんとう]に 助[たす]かりました。",
                id: "Iya. Selain itu saya juga diantar ke rumah sakit dengan mobil oleh kepala bagian, benar-benar sangat terbantu."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どんな 気持[きも]ちで 話[はな]して いますか。",
            promptId: "Dengan perasaan seperti apakah wanita itu bercerita?",
            options: [
              "大家[おおや]さんと 部長[ぶちょう]の 親切[しんせつ]に 心[こころ]から 感謝[かんしゃ]して いる。",
              "一人[ひとり]で 病院[びょういん]へ 行[い]けなかった ので 恥[は]ずかしく 思[おも]って いる。",
              "大家[おおや]さんの おかゆが あまり おいしくなかった ので 困[こま]って いる。",
              "部長[ぶちょう]に 車[くるま]を 買[か]って ほしかったと 思[おも]って いる。"
            ],
            optionsRomaji: [
              "Ooyasan to buchou no shinsetsu ni kokoro kara kanshashite iru.",
              "Hitori de byouin e ikenakatta node hazukashiku omotte iru.",
              "Ooyasan no okayu ga amari oishikunakatta node komatte iru.",
              "Buchou ni kuruma o katte hoshikattato omotte iru."
            ],
            optionsId: [
              "Berterima kasih dengan tulus atas kebaikan pemilik apartemen dan kepala bagian.",
              "Merasa malu karena tidak bisa pergi ke rumah sakit sendirian.",
              "Merasa repot karena bubur buatan pemilik apartemen kurang enak.",
              "Berharap dibelikan mobil oleh kepala bagian."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena kombinasi「作[つく]って くださった」「連[つ]れて 行[い]って いただいて」dan「本当[ほんとう]に 助[たす]かりました」menyampaikan rasa syukur dan terima kasih mendalam.",
            explain: "Penggunaan「V-て くださる」dan「V-て いただく」secara otomatis menyiratkan rasa hormat dan terima kasih penerima bantuan kepada pelakunya, diperkuat oleh「おかげさまで」dan「本当[ほんとう]に 助[たす]かりました」.",
            optionExplains: [
              "A (Benar): Menangkap nuansa penuh syukur atas pertolongan dua orang yang membantunya saat sakit.",
              "B (Salah): Tidak ada rasa malu dalam ceritanya, melainkan rasa terbantu.",
              "C (Salah): Ia sama sekali tidak mengeluhkan rasa bubur tersebut.",
              "D (Salah): Kepala bagian mengantarnya ke rumah sakit dengan mobil, bukan soal membeli mobil."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["42"] = {
    bab: 42,
    title: "聴解[ちょうかい] Bab 42 — Tujuan (～ために) & Kegunaan/Kebutuhan (～のに)",
    grammarFocus: "～ために (tujuan/kepentingan) / ～のに (kegunaan alat, penilaian, biaya & waktu)",
    questions: [
      {
        id: "ch42_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di toko suvenir Jepang, seorang pelajar asing menanyakan kegunaan kain furoshiki kepada temannya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "この きれいな 布[ぬの]は 何[なん]に 使[つか]うんですか。",
            id: "Kain yang cantik ini digunakan untuk apa?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang sebaiknya dikatakan wanita itu?",
        options: [
          "物[もの]を 包[つつ]む ために 買[か]った そうです。",
          "お 弁当[べんとう]や プレゼントを 包[つつ]む のに 使[つか]いますよ。",
          "包[つつ]む のに 三千円[さんぜんえん] かかりますよ。",
          "お 弁当[べんとう]を 包[つつ]んだ のに、使[つか]いませんでした。"
        ],
        optionsRomaji: [
          "Mono o tsutsumu tameni katta sou desu.",
          "O bentou ya purezento o tsutsumu noni tsukaimasuyo.",
          "Tsutsumu noni sanzen'en kakarimasuyo.",
          "O bentou o tsutsunda noni, tsukaimasen deshita."
        ],
        optionsId: [
          "Katanya dibeli demi membungkus barang.",
          "Dipakai untuk membungkus bekal atau hadiah lho.",
          "Untuk membungkus dibutuhkan biaya tiga ribu yen.",
          "Padahal sudah membungkus bekal, tetapi tidak dipakai."
        ],
        answer: 1,
        quickAnswer: "Jawabannya B, karena pola「V-辞書形[じしょけい] + のに 使[つか]います」digunakan khusus untuk menjelaskan kegunaan suatu benda atau alat.",
        explain: "Saat ditanya kegunaan benda (「何[なに]に 使[つか]うんですか」), bahasa Jepang menggunakan pola Bab 42「V-辞書形[じしょけい] + のに 使[つか]います」. Jangan tertukar dengan「ために」(tujuan kemauan) atau「のに」Bab 45 (padahal).",
        optionExplains: [
          "A (Salah): Memakai kabar berita「～そうです」dan tidak menjawab pertanyaan fungsi umum kain tersebut.",
          "B (Benar):「包[つつ]む のに 使[つか]います」secara tepat menjelaskan fungsi kain pembungkus (furoshiki).",
          "C (Salah): Pertanyaannya tentang kegunaan (何[なに]に 使[つか]う), bukan biaya yang diperlukan.",
          "D (Salah):「包[つつ]んだ のに」bermakna kontradiksi 'padahal', tidak sesuai dengan pertanyaan."
        ]
      },
      {
        id: "ch42_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua orang teman sedang menyusun jadwal sebelum berangkat menonton konser musik.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "コンサートは 六時[ろくじ]から ですね。会場[かいじょう]へ 行[い]く のに 電車[でんしゃ]で どのくらい かかりますか。",
            id: "Konsernya mulai jam enam ya. Untuk pergi ke tempat acara naik kereta, kira-kira butuh berapa lama?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ここから 四十分[よんじゅっぷん]は かかりますよ。いい 席[せき]を 取[と]る ために、五時[ごじ]半[はん]には 着[つ]きたいですね。",
            id: "Dari sini minimal butuh empat puluh menit lho. Demi mendapat tempat duduk yang bagus, kita ingin tiba pukul setengah enam ya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "じゃあ、四時[よじ]半[はん]に ここを 出[で]ましょう。その 前[まえ]に 軽[かる]く 何[なに]か 食[た]べますか。",
            id: "Kalau begitu, ayo berangkat dari sini jam setengah lima. Sebelum itu, mau makan sesuatu yang ringan dulu?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、そう しましょう。駅[えき]の パン屋[や]で 買[か]って 行[い]きましょう。",
            id: "Ya, ayo begitu saja. Mari beli di toko roti stasiun lalu berangkat."
          }
        ],
        prompt: "二人[ふたり]は まず 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan mereka berdua terlebih dahulu?",
        options: [
          "六時[ろくじ]に 会場[かいじょう]を 出[で]ます。",
          "五時[ごじ]半[はん]に 電車[でんしゃ]に 乗[の]ります。",
          "コンサートが 終[お]わってから パンを 買[か]います。",
          "駅[えき]の パン屋[や]で パンを 買[か]います。"
        ],
        optionsRomaji: [
          "Rokuji ni kaijou o demasu.",
          "Gojihan ni densha ni norimasu.",
          "Konsaato ga owattekara pan o kaimasu.",
          "Eki no pan'ya de pan o kaimasu."
        ],
        optionsId: [
          "Keluar dari tempat acara pada pukul enam.",
          "Naik kereta pada pukul setengah enam.",
          "Membeli roti setelah konser selesai.",
          "Membeli roti di toko roti stasiun."
        ],
        answer: 3,
        quickAnswer: "Jawabannya D, karena sebelum berangkat ke lokasi konser mereka sepakat membeli roti di toko roti stasiun (「駅[えき]の パン屋[や]で 買[か]って 行[い]きましょう」).",
        explain: "Tangkap urutan waktunya: konser mulai 6:00, target tiba 5:30 demi kursi bagus (「いい 席[せき]を 取[と]る ために」), berangkat 4:30, dan sebelum itu (「その 前[まえ]に」) membeli roti di toko roti stasiun.",
        optionExplains: [
          "A (Salah): Pukul enam adalah waktu mulainya konser, bukan waktu keluar dari tempat acara.",
          "B (Salah): Pukul setengah enam adalah target waktu tiba di lokasi konser, bukan waktu naik kereta.",
          "C (Salah): Mereka membeli roti sebelum berangkat, bukan setelah konser selesai.",
          "D (Benar): Di akhir dialog keduanya sepakat membeli roti di toko roti stasiun terlebih dahulu sebelum berangkat."
        ]
      },
      {
        id: "ch42_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua sahabat lama bertemu di kafe dan membicarakan kesibukan si pria akhir-akhir ini.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "佐藤[さとう]さん、最近[さいきん]、週末[しゅうまつ]も 図書館[としょかん]へ 行[い]って いるんですって？",
            id: "Sato-san, katanya akhir-akhir ini akhir pekan pun kamu pergi ke perpustakaan?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、法律[ほうりつ]の 勉強[べんきょう]を して いるんです。弁護士[べんごし]に なる ために、来年[らいねん]の 試験[しけん]を 受[う]ける つもりなんです。",
            id: "Ya, saya sedang belajar hukum. Demi menjadi pengacara, saya berencana mengikuti ujian tahun depan."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "すごいですね！仕事[しごと]を し ながら 大変[たいへん]でしょう。",
            id: "Hebat sekali ya! Pasti berat sambil bekerja."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、でも 夢[ゆめ]の ために がんばって います。",
            id: "Ya, tapi demi impian saya terus berusaha."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]の ために 図書館[としょかん]で 勉強[べんきょう]して いますか。",
        promptId: "Demi apa pria itu belajar di perpustakaan?",
        options: [
          "弁護士[べんごし]に なる ため",
          "外国[がいこく]へ 留学[りゅうがく]する ため",
          "音楽家[おんがくか]に なる ため",
          "新[あたら]しい 会社[かいしゃ]を 作[つく]る ため"
        ],
        optionsRomaji: [
          "Bengoshi ni naru tame",
          "Gaikoku e ryuugakusuru tame",
          "Ongakuka ni naru tame",
          "Atarashii kaisha o tsukuru tame"
        ],
        optionsId: [
          "Demi menjadi pengacara",
          "Demi belajar ke luar negeri",
          "Demi menjadi musisi",
          "Demi mendirikan perusahaan baru"
        ],
        answer: 0,
        quickAnswer: "Jawabannya A, karena si pria menyatakan secara langsung bahwa ia belajar hukum demi menjadi pengacara (「弁護士[べんごし]に なる ために」).",
        explain: "Kata kunci tujuan ada pada pola「V-辞書形[じしょけい] + ために」di baris kedua:「弁護士[べんごし]に なる ために、来年[らいねん]の 試験[しけん]を 受[う]ける」.",
        optionExplains: [
          "A (Benar): Si pria belajar hukum di perpustakaan demi mengikuti ujian dan menjadi pengacara (弁護士[べんごし]).",
          "B (Salah): Tidak ada pembahasan mengenai rencana studi ke luar negeri (留学[りゅうがく]).",
          "C (Salah): Bidang yang ia pelajari adalah hukum (法律[ほうりつ]), bukan musik.",
          "D (Salah): Ia tidak menyebut ingin mendirikan perusahaan baru."
        ]
      },
      {
        id: "ch42_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
        situation: "Sepasang suami istri sedang melihat-lihat teko listrik di toko elektronik.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "この 小[ちい]さい ポット、お湯[ゆ]を 沸[わ]かす のに とても 便利[べんり]だよ。カップラーメンを 作[つく]る のに ちょうど いいね。",
            id: "Teko kecil ini praktis sekali untuk merebus air lho. Pas banget untuk membuat mi instan cup."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "本当[ほんとう]ね。でも、これ、一万円[いちまんえん]も するわよ。ちょっと 高[たか]すぎない？",
            id: "Benar juga ya. Tapi ini harganya sampai sepuluh ribu yen lho. Bukannya agak terlalu mahal?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "うーん、安[やす]いのなら 三千円[さんぜんえん]くらい で 買[か]える けど、丈夫[じょうぶ]な のを 買[か]う のに 五千円[ごせんえん]は かかるよ。",
            id: "Hmm, kalau yang murah bisa dibeli sekitar tiga ribu yen, tapi untuk membeli yang awet minimal butuh lima ribu yen lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "じゃあ、五千円[ごせんえん]くらいの 丈夫[じょうぶ]な ポットを 探[さが]しましょう。",
            id: "Kalau begitu, ayo cari teko yang awet seharga sekitar lima ribu yen."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 最初[さいしょ]の ポットに ついて どう 思[おも]って いますか。",
        promptId: "Bagaimana pendapat wanita itu tentang teko yang pertama?",
        options: [
          "安[やす]くて とても 買[か]いやすいと 思[おも]って いる。",
          "お湯[ゆ]を 沸[わ]かす のに 不便[ふべん]だと 思[おも]って いる。",
          "便利[べんり]だが、値段[ねだん]が 高[たか]すぎると 思[おも]って いる。",
          "丈夫[じょうぶ]では ないから 買[か]いたくないと 思[おも]って いる。"
        ],
        optionsRomaji: [
          "Yasukute totemo kaiyasuito omotte iru.",
          "Oyu o wakasu noni fubendato omotte iru.",
          "Benridaga, nedan ga takasugiruto omotte iru.",
          "Joubu dewa naikara kaitakunaito omotte iru."
        ],
        optionsId: [
          "Mengira harganya murah dan sangat mudah dibeli.",
          "Menganggapnya tidak praktis untuk merebus air.",
          "Menganggapnya praktis, tetapi harganya terlalu mahal.",
          "Tidak mau membelinya karena tidak awet."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C, karena si wanita menyetujui kepraktisannya (「本当[ほんとう]ね」) namun menilai harga 10.000 yen terlalu mahal (「一万円[いちまんえん]も するわよ。ちょっと 高[たか]すぎない？」).",
        explain: "Perhatikan nuansa partikel jumlah「も」pada「一万円[いちまんえん]も する」(sampai sebanyak 10.000 yen — menekankan mahal) dibandingkan「は」pada「五千円[ごせんえん]は かかる」(minimal butuh 5.000 yen).",
        optionExplains: [
          "A (Salah): Sebaliknya, ia merasa harganya terlalu mahal.",
          "B (Salah): Ia menyetujui ucapan suaminya bahwa teko itu praktis untuk merebus air (「本当[ほんとう]ね」).",
          "C (Benar): Ia mengakui kepraktisannya, lalu keberatan dengan harga 10.000 yen dan memilih mencari yang sekitar 5.000 yen.",
          "D (Salah): Ia tidak menyatakan teko pertama tidak awet; keberatannya murni soal harga."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 42 (Sesi 2): Rencana Tabungan, Alat & Biaya",
        grammarFocus: "～ために (tujuan/kepentingan) / ～のに (kegunaan alat, penilaian, biaya & waktu)",
        questions: [
          {
            id: "ch42_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di dapur kantor, seorang rekan melihat alat pembuka kecil di atas meja dan menanyakan kegunaannya.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "これ、おもしろい 形[かたち]ですね。何[なに]に 使[つか]うんですか。",
                id: "Ini bentuknya unik ya. Dipakai untuk apa?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab pria itu?",
            options: [
              "きのう スーパーで 買[か]う ために 持[も]って 来[き]ました。",
              "固[かた]い びんの ふたを 開[あ]ける のに 使[つか]います。",
              "あした 料理[りょうり]を 作[つく]る のに 忘[わす]れて しまいました。",
              "台所[だいどころ]が きれい に なる ために 置[お]いて あります。"
            ],
            optionsRomaji: [
              "Kinou suupaa de kau tameni motte kimashita.",
              "Katai bin no futa o akeru noni tsukaimasu.",
              "Ashita ryouri o tsukuru noni wasurete shimaimashita.",
              "Daidokoro ga kireini naru tameni oite arimasu."
            ],
            optionsId: [
              "Kemarin saya bawa untuk dibeli di supermarket.",
              "Dipakai untuk membuka tutup botol yang keras.",
              "Padahal besok membuat masakan, saya lupa.",
              "Diletakkan agar dapurnya menjadi bersih."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena pertanyaan kegunaan benda「何[なに]に 使[つか]うんですか」dijawab dengan pola Bab 42「V-辞書形[じしょけい] + のに 使[つか]います」.",
            explain: "Untuk menjelaskan fungsi atau kegunaan alat, gunakan「V-辞書形[じしょけい] + のに 使[つか]います」, bukan「ために」.",
            optionExplains: [
              "A (Salah):「ために」dipakai untuk tujuan berkemauan, bukan fungsi alat, dan maknanya janggal.",
              "B (Benar): Tepat memakai「開[ひら]ける のに 使[つか]います」(dipakai untuk membuka tutup botol yang keras).",
              "C (Salah): Mencampur pola kontras「のに」Bab 45 yang tidak menjawab pertanyaan kegunaan.",
              "D (Salah):「きれいになるために」tidak menjelaskan fungsi sebuah alat pembuka."
            ]
          },
          {
            id: "ch42_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua teman sedang merencanakan perjalanan ke Kyoto untuk akhir pekan depan sambil mengecek biaya transportasi.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "来週[らいしゅう]の 京都[きょうと]旅行[りょこう]、新幹線[しんかんせん]と バスと どちらで 行[い]きましょうか。",
                id: "Perjalanan ke Kyoto minggu depan, sebaiknya pergi naik Shinkansen atau bus?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "新幹線[しんかんせん]で 行[い]く のに 一万四千円[いちまんよんせんえん]ぐらい かかりますよね。夜[よる]の バスなら 五千円[ごせんえん]ですみますよ。",
                id: "Untuk naik Shinkansen butuh sekitar empat belas ribu yen ya. Kalau bus malam cukup lima ribu yen."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "でも、バスは 町[まち]に 着[つ]く のに 八時間[はちじかん]も かかりますよ。体[からだ]が 疲[つか]れませんか。",
                id: "Tapi bus butuh sampai delapan jam untuk tiba di kota lho. Apa tidak capek badannya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "大丈夫[だいじょうぶ]です。新[あたら]しい カメラを 買[か]う ために お金[かね]を ためて いるんです。だから、今[いま]から インターネットで バスを 予約[よやく]しますね。",
                id: "Tidak apa-apa. Saya sedang menabung uang demi membeli kamera baru. Jadi, sekarang saya pesan bus lewat internet ya."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan wanita itu setelah ini?",
            options: [
              "新幹線[しんかんせん]の 切符[きっぷ]を 買[か]いに 行[い]きます。",
              "カメラ屋[や]で 新[あたら]しい カメラを 買[か]います。",
              "インターネットで バスを 予約[よやく]します。",
              "旅行[りょこう]を やめて 家[いえ]で 休[やす]みます。"
            ],
            optionsRomaji: [
              "Shinkansen no kippu o kaini ikimasu.",
              "Kameraya de atarashii kamera o kaimasu.",
              "Intaanetto de basu o yoyakushimasu.",
              "Ryokou o yamete ie de yasumimasu."
            ],
            optionsId: [
              "Pergi membeli tiket Shinkansen.",
              "Membeli kamera baru di toko kamera.",
              "Memesan bus melalui internet.",
              "Membatalkan perjalanan dan beristirahat di rumah."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena wanita memilih bus demi menghemat uang untuk membeli kamera dan berkata「今[いま]から インターネットで バスを 予約[よやく]しますね」.",
            explain: "Tangkap dua pola Bab 42:「行[い]く のに ～かかります」(biaya/waktu perjalanan) dan「カメラを 買[か]う ために」(tujuan menabung). Keputusan akhirnya adalah memesan bus secara online.",
            optionExplains: [
              "A (Salah): Shinkansen terlalu mahal (14.000 yen), sehingga tidak dipilih.",
              "B (Salah): Ia baru dalam tahap menabung untuk kamera, belum membelinya sekarang.",
              "C (Benar): Sesuai ucapan penutupnya「今[いま]から インターネットで バスを 予約[よやく]しますね」.",
              "D (Salah): Perjalanan ke Kyoto tetap berjalan dengan memilih bus malam."
            ]
          },
          {
            id: "ch42_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Saat istirahat makan siang, dua rekan kerja membicarakan kebiasaan lari pagi si pria.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "木村[きむら]さん、最近[さいきん] 毎朝[まいあさ] 走[はし]って いる そうですね。ダイエットの ためですか。",
                id: "Kimura-san, katanya akhir-akhir ini kamu berlari setiap pagi ya. Apakah demi diet?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、そうじゃ ないんです。来月[らいげつ] 富士山[ふじさん]に 登[のぼ]る ために、体力[たいりょく]を つけて いるんです。",
                id: "Bukan, bukan begitu. Demi mendaki Gunung Fuji bulan depan, saya sedang melatih stamina."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "へえ、富士山[ふじさん]ですか！山頂[さんちょう]まで 登[のぼ]る のに かなり 時間[じかん]が かかるでしょう。",
                id: "Wah, Gunung Fuji ya! Untuk mendaki sampai puncak pasti makan waktu cukup lama kan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ。だから、足[あし]を 強[つよ]く する ために がんばって います。",
                id: "Ya. Karena itu, saya berusaha keras demi menguatkan kaki."
              }
            ],
            prompt: "木村[きむら]さんは 何[なん]の ために 毎朝[まいあさ] 走[はし]って いますか。",
            promptId: "Untuk tujuan apa Kimura berlari setiap pagi?",
            options: [
              "富士山[ふじさん]に 登[のぼ]る ため",
              "ダイエットを する ため",
              "マラソン大会[たいかい]に 出[で]る ため",
              "会社[かいしゃ]に 遅刻[ちこく]しない ため"
            ],
            optionsRomaji: [
              "Fujisan ni noboru tame",
              "Daietto o suru tame",
              "Marason taikai ni deru tame",
              "Kaisha ni chikokushinai tame"
            ],
            optionsId: [
              "Demi mendaki Gunung Fuji",
              "Demi melakukan diet",
              "Demi mengikuti lomba maraton",
              "Agar tidak terlambat masuk kantor"
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena Kimura membantah tujuan diet dan menjelaskan「来月[らいげつ] 富士山[ふじさん]に 登[のぼ]る ために、体力[たいりょく]を つけて いるんです」.",
            explain: "Pertanyaan「何[なん]の ために」menanyakan tujuan langsung. Tebakan wanita soal diet disangkal dengan「そうじゃ ないんです」lalu diganti dengan tujuan sebenarnya.",
            optionExplains: [
              "A (Benar): Sesuai pernyataan langsung Kimura「富士山[ふじさん]に 登[のぼ]る ために」.",
              "B (Salah): Tebakan wanita soal diet sudah dibantah langsung.",
              "C (Salah): Lomba maraton tidak disebut dalam percakapan.",
              "D (Salah): Bukan untuk menghindari terlambat kerja."
            ]
          },
          {
            id: "ch42_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Pasangan suami istri sedang memilih tas belanja lipat di toko perlengkapan rumah.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この 軽[かる]い バッグ、いつも かばんに 入[い]れて おく のに 便利[べんり]だよ。",
                id: "Tas ringan ini praktis untuk selalu disimpan di dalam tas utama lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "そうね。でも、週末[しゅうまつ]に 家族[かぞく]の 食料品[しょくりょうひん]を 買[か]う のには ちょっと 小[ちい]さすぎない？",
                id: "Iya sih. Tapi untuk belanja bahan makanan keluarga di akhir pekan, bukankah agak terlalu kecil?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ああ、野菜[やさい]や 牛乳[ぎゅうにゅう]を たくさん 入[い]れる のには 小[ちい]さいね。じゃあ、もう 一[ひと]つ 大[おお]きい のを 見[み]て みよう。",
                id: "Oh, untuk menaruh banyak sayur dan susu memang kecil ya. Kalau begitu, ayo lihat satu ukuran yang lebih besar."
              }
            ],
            prompt: "二人[ふたり]は この 小[ちい]さい バッグに ついて どう 話[はな]して いますか。",
            promptId: "Bagaimana pendapat mereka berdua mengenai tas kecil tersebut?",
            options: [
              "週末[しゅうまつ]の 大量[たいりょう]の 買[か]い物[もの]に ちょうど いいと 思[おも]って いる。",
              "重[おも]すぎて かばんに 入[い]れる のに 不便[ふべん]だと 思[おも]って いる。",
              "デザインは 悪[わる]いが、丈夫[じょうぶ]で 安[やす]いと 思[おも]って いる。",
              "持[も]ち歩[ある]く のには 便利[べんり]だが、週末[しゅうまつ]の 買[か]い物[もの]には 小[ちい]さすぎると 思[おも]って いる。"
            ],
            optionsRomaji: [
              "Shuumatsu no tairyou no kaimono ni choudo iito omotte iru.",
              "Omosugite kaban ni ireru noni fubendato omotte iru.",
              "Dezain wa waruiga, joubude yasuito omotte iru.",
              "Mochiaruku noniwa benridaga, shuumatsu no kaimono niwa chiisasugiruto omotte iru."
            ],
            optionsId: [
              "Menganggapnya pas untuk belanja banyak di akhir pekan.",
              "Menganggapnya terlalu berat dan merepotkan untuk dimasukkan ke tas.",
              "Menganggap desainnya jelek, tetapi awet dan murah.",
              "Menganggapnya praktis untuk dibawa-bawa, tetapi terlalu kecil untuk belanja akhir pekan."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena suami memuji kepraktisannya untuk dibawa di tas (「入[い]れて おく のに 便利[べんり]」), namun istri menilai ukurannya terlalu kecil untuk belanja keluarga akhir pekan.",
            explain: "Pola「V-辞書形[じしょけい] / N + のに (は)」digunakan untuk menilai kecocokan suatu benda terhadap situasi pemakaian tertentu.",
            optionExplains: [
              "A (Salah): Justru keduanya sepakat ukurannya terlalu kecil untuk belanja banyak.",
              "B (Salah): Tas itu ringan (「軽[かる]い バッグ」), bukan terlalu berat.",
              "C (Salah): Harga dan desain tidak dibahas.",
              "D (Benar): Merangkum dua penilaian dalam dialog secara akurat."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 42 (Sesi 3): Jebakan Partikel は/も & Tujuan vs Kegunaan",
        grammarFocus: "～ために / ～のに / ～は かかります vs ～も かかります",
        questions: [
          {
            id: "ch42_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di sekolah bahasa Jepang, dua pelajar membicarakan aplikasi kamus kanji berbayar.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "きのう 新[あたら]しい 漢字[かんじ]の アプリを 入[い]れたんです。漢字[かんじ]を 覚[おぼ]える のに とても いいですよ。",
                id: "Kemarin saya menginstal aplikasi kanji baru. Bagus sekali untuk menghafal kanji lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいですね。いくら しましたか。わたしも ほしいんですが。",
                id: "Bagus ya. Harganya berapa? Saya juga ingin punya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "三千円[さんぜんえん]です。ダウンロードする のに 一時間[いちじかん]も かかりましたけど、便利[べんり]ですよ。",
                id: "Tiga ribu yen. Untuk mengunduhnya memang makan waktu sampai satu jam, tapi praktis kok."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "えっ、三千円[さんぜんえん]も するんですか。今月[こんげつ]は 部屋[へや]代[だい]を 払[はら]う ために お金[かね]を 残[のこ]さなければ ならない ので、また 今度[こんど]に します。",
                id: "Eh, harganya sampai tiga ribu yen? Bulan ini saya harus menyisakan uang untuk membayar sewa kamar, jadi lain kali saja deh."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どうして 今[いま] アプリを 買[か]いませんか。",
            promptId: "Mengapa wanita itu tidak membeli aplikasi sekarang?",
            options: [
              "ダウンロードに 一時間[いちじかん]も かかって 不便[ふべん]だから",
              "漢字[かんじ]を 覚[おぼ]える のに あまり 役[やく]に 立[た]たないから",
              "値段[ねだん]が 高[たか]くて、部屋[へや]代[だい]の ために お金[かね]が 要[い]るから",
              "もう 同[おな]じ アプリを 持[も]って いるから"
            ],
            optionsRomaji: [
              "Daunroodo ni ichijikan mo kakatte fubendakara",
              "Kanji o oboeru noni amari yaku ni tatanaikara",
              "Nedan ga takakute, heyadai no tameni okane ga irukara",
              "Mou onaji apuri o motte irukara"
            ],
            optionsId: [
              "Karena unduhnya makan waktu sampai satu jam sehingga merepotkan.",
              "Karena kurang berguna untuk menghafal kanji.",
              "Karena harganya mahal dan ia butuh uang untuk membayar sewa kamar.",
              "Karena ia sudah memiliki aplikasi yang sama."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena wanita kaget harganya sampai 3.000 yen (「三千円[さんぜんえん]も するんですか」) dan ia harus menyisakan uang untuk bayar sewa kamar (「部屋代[へやだい]を 払[はら]う ために」).",
            explain: "Perhatikan partikel「も」pada「三千円[さんぜんえん]も するんですか」yang menunjukkan perasaan bahwa harga tersebut mahal, ditambah alasan prioritas keuangan untuk sewa kamar.",
            optionExplains: [
              "A (Salah): Waktu unduh satu jam adalah keluhan pria, bukan alasan wanita batal membeli.",
              "B (Salah): Justru pria memuji aplikasi itu sangat bagus untuk belajar kanji.",
              "C (Benar): Menggabungkan reaksi harga mahal dan alasan「部屋代[へやだい]を 払[はら]う ために」.",
              "D (Salah): Wanita bilang「わたしも ほしいんですが」, artinya ia belum memilikinya."
            ]
          },
          {
            id: "ch42_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di kantor, manajer dan staf memilih ruangan sewa untuk seminar perusahaan bulan depan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "セミナーの 会場[かいじょう]を 探[さが]したんですが、Aビルと Bビルが あります。",
                id: "Saya sudah mencarikan tempat seminar, ada Gedung A dan Gedung B."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "駅[えき]から 近[ちか]い のは どちらですか。",
                id: "Yang dekat dari stasiun yang mana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "Aビルは 駅[えき]の 前[まえ]で 人[ひと]が 集[あつ]まる のに 便利[べんり]ですが、五万円[ごまんえん]は かかります。Bビルは 少[すこ]し 遠[とお]いですが、二万円[にまんえん]で 借[か]りられます。",
                id: "Gedung A di depan stasiun sehingga praktis untuk mengumpulkan peserta, tapi biayanya minimal lima puluh ribu yen. Gedung B agak jauh, tapi bisa disewa dengan dua puluh ribu yen."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "今回[こんかい]は 費用[ひよう]を 安[やす]く する ために、Bビルに しましょう。すぐ 電話[でんわ]で 予約[よやく]して ください。",
                id: "Kali ini demi menekan biaya agar murah, kita pilih Gedung B saja. Tolong segera pesan lewat telepon."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan wanita itu setelah ini?",
            options: [
              "Bビルに 電話[でんわ]して 会場[かいじょう]を 予約[よやく]します。",
              "Aビルに 電話[でんわ]して 五万円[ごまんえん] 払[はら]います。",
              "駅[えき]の 前[まえ]まで Bビルを 見[み]に 行[い]きます。",
              "他[ほか]の 新[あたら]しい ビルを もう 一度[いちど] 探[さが]します。"
            ],
            optionsRomaji: [
              "B-biru ni denwashite kaijou o yoyakushimasu.",
              "A-biru ni denwashite goman'en haraimasu.",
              "Eki no mae made B-biru o mini ikimasu.",
              "Hoka no atarashii biru o mou ichido sagashimasu."
            ],
            optionsId: [
              "Menelepon Gedung B untuk memesan tempat acara.",
              "Menelepon Gedung A dan membayar lima puluh ribu yen.",
              "Pergi melihat Gedung B ke depan stasiun.",
              "Mencari gedung lain yang baru sekali lagi."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena demi menghemat biaya (「費用[ひよう]を 安[やす]く する ために」) manajer memilih Gedung B dan menyuruh staf segera memesannya via telepon.",
            explain: "Perhatikan kontras「五万円[ごまんえん]は かかります」(minimal 50.000 yen — batas bawah dengan「は」) dan keputusan「費用[ひよう]を 安[やす]く する ために、Bビルに しましょう」.",
            optionExplains: [
              "A (Benar): Sesuai instruksi langsung manajer「Bビルに しましょう。すぐ 電話[でんわ]で 予約[よやく]して ください」.",
              "B (Salah): Gedung A ditolak karena biayanya minimal 50.000 yen.",
              "C (Salah): Gedung B letaknya agak jauh dari stasiun, bukan di depan stasiun, dan tidak ada perintah survei.",
              "D (Salah): Pilihan sudah ditetapkan ke Gedung B."
            ]
          },
          {
            id: "ch42_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang teman melihatmu belajar sampai malam di perpustakaan dan menanyakan tujuanmu.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "最近[さいきん]、毎日[まいにち] 夜[よる] 遅[おそ]くまで 勉強[べんきょう]して いますね。どうして そんなに がんばって いるんですか。",
                id: "Akhir-akhir ini setiap hari kamu belajar sampai larut malam ya. Kenapa berusaha sekeras itu?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan wanita itu?",
            options: [
              "勉強[べんきょう]する のに 静[しず]かすぎて 眠[ねむ]く なります。",
              "夜[よる] 遅[おそ]くまで 図書館[としょかん]に 残[のこ]る のに 二時間[にじかん] かかります。",
              "日本[にほん]語[ご]の 授業[じゅぎょう]が 難[むずか]しい ために 毎日[まいにち] 休[やす]んで います。",
              "日本[にほん]の 会社[かいしゃ]に 入[はい]る ために、今[いま] がんばって いるんです。"
            ],
            optionsRomaji: [
              "Benkyousuru noni shizukasugite nemuku narimasu.",
              "Yoru osokumade toshokan ni nokoru noni nijikan kakarimasu.",
              "Nihongo no jugyou ga muzukashii tameni mainichi yasunde imasu.",
              "Nihon no kaisha ni hairu tameni, ima ganbatte irundesu."
            ],
            optionsId: [
              "Untuk belajar suasananya terlalu sepi sehingga jadi mengantuk.",
              "Untuk tinggal sampai malam di perpustakaan butuh waktu dua jam.",
              "Karena kelas bahasa Jepang sulit, setiap hari saya absen.",
              "Demi masuk perusahaan Jepang, sekarang saya sedang berjuang keras."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena pertanyaan alasan usaha keras「どうして そんなに がんばって いるんですか」dijawab tepat dengan tujuan berkehendak「V-辞書形[じしょけい] + ために」.",
            explain: "Dalam Bab 42,「V-辞書形[じしょけい] + ために」menyatakan tujuan jelas dari tindakan berkesadaran seperti belajar atau bekerja keras.",
            optionExplains: [
              "A (Salah): Tidak menjawab pertanyaan tentang tujuan mengapa giat belajar.",
              "B (Salah): Pernyataan waktu「二時間[にじかん] かかります」tidak nyambung dengan alasan giat belajar.",
              "C (Salah):「ために」bercampur makna sebab/alasan di luar kehendak, dan maknanya malah absen tiap hari.",
              "D (Benar): Menyatakan tujuan masa depan yang jelas dengan pola「入[はい]る ために」."
            ]
          },
          {
            id: "ch42_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Dua rekan kerja mengobrol tentang kepindahan gedung kantor ke pinggiran kota.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "新[あたら]しい オフィスは どうですか。仕事[しごと]を する のに 広[ひろ]くて いいですね。",
                id: "Bagaimana kantor barunya? Luas dan bagus ya untuk bekerja."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、会議[かいぎ]を する のにも 便利[べんり]ですし、食堂[しょくどう]も きれいです。ただ、家[いえ]から 通[かよ]う のに 一時間半[いちじかんはん]も かかるように なったんですよ。",
                id: "Ya, praktis juga untuk rapat, dan kantinnya bersih. Cuma, untuk pulang-pergi dari rumah jadi makan waktu sampai satu setengah jam lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "それは 大変[たいへん]ですね。前[まえ]の オフィスは 二十分[にじゅっぷん]ぐらいでしたよね。",
                id: "Wah, berat juga ya. Kantor yang lama kan sekitar dua puluh menit ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 通勤[つうきん]時間[じかん]に ついて どう 感[かん]じて いますか。",
            promptId: "Bagaimana perasaan pria itu mengenai waktu perjalanan ke kantor?",
            options: [
              "短[みじか]くて とても 楽[らく]に なったと 感[かん]じて いる。",
              "長[なが]すぎて かなり 大変[たいへん]だと 感[かん]じて いる。",
              "会議[かいぎ]より 通勤[つうきん]の ほうが 好[す]きだと 感[かん]じて いる。",
              "食堂[しょくどう]が きれいだから 時間[じかん]は 全然[ぜんぜん] 気[き]にして いない。"
            ],
            optionsRomaji: [
              "Mijikakute totemo rakuni nattato kanjite iru.",
              "Nagasugite kanari taihendato kanjite iru.",
              "Kaigi yori tsuukin no hou ga sukidato kanjite iru.",
              "Shokudou ga kireidakara jikan wa zenzen kinishite inai."
            ],
            optionsId: [
              "Merasa waktunya jadi singkat dan sangat nyaman.",
              "Merasa waktunya terlalu lama dan cukup merepotkan.",
              "Merasa lebih suka perjalanan ke kantor daripada rapat.",
              "Sama sekali tidak memedulikan waktu karena kantinnya bersih."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena ia berkata「ただ、家[いえ]から 通[とお]う のに 一時間半[いちじかんはん]も かかるように なったんですよ」yang memakai「ただ」dan partikel「も」untuk menekankan durasi yang terasa lama.",
            explain: "Pemakaian「も」setelah jumlah waktu (「一時間半[いちじかんはん]も」) menegaskan bahwa pembicara merasakan durasi tersebut terlalu banyak atau membebani, terlebih sebelumnya hanya 20 menit.",
            optionExplains: [
              "A (Salah): Sebaliknya, waktu perjalanan bertambah dari 20 menit menjadi 1,5 jam.",
              "B (Benar): Tepat menangkap fungsi keluhan「ただ」dan partikel jumlah「も」.",
              "C (Salah): Ia tidak menyatakan menyukai perjalanan ke kantor.",
              "D (Salah): Kata sambung「ただ」(hanya saja) menunjukkan hal itu menjadi catatan keluhannya."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["43"] = {
    bab: 43,
    title: "聴解[ちょうかい] Bab 43 — Kesan Visual (～そうです) & Pergi Kembali (～てきます)",
    grammarFocus: "V-ます / KS + そうです (kelihatan / hampir terjadi) / V-て来[き]ます (pergi sebentar lalu kembali)",
    questions: [
      {
        id: "ch43_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Saat waktu istirahat singkat di kantor, seorang rekan kerja memberi tahu bahwa ia akan pergi membeli kopi sebentar.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ちょっと コーヒーを 買[か]って 来[き]ますね。",
            id: "Saya pergi membeli kopi sebentar ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang sebaiknya dikatakan pria itu?",
        options: [
          "お 疲[つか]れさまでした。また あした。",
          "いって きます。",
          "おかえりなさい。",
          "はい、いって らっしゃい。待[ま]って いますね。"
        ],
        optionsRomaji: [
          "O tsukaresama deshita. mata ashita.",
          "Itte kimasu.",
          "Okaerinasai.",
          "Hai, itte rasshai. matte imasune."
        ],
        optionsId: [
          "Terima kasih atas kerja kerasnya. Sampai besok.",
          "Saya berangkat ya.",
          "Selamat datang kembali.",
          "Baik, hati-hati ya. Saya tunggu di sini."
        ],
        answer: 3,
        quickAnswer: "Jawabannya D, karena「買[か]って 来[き]ます」berarti pergi sebentar lalu kembali, sehingga balasan yang tepat adalah「いって らっしゃい」.",
        explain: "Pola「V-て 来[き]ます」menunjukkan pembicara pergi melakukan V lalu kembali ke tempat semula. Lawan bicara yang tinggal di tempat merespons dengan「いって らっしゃい」(selamat jalan/hati-hati).",
        optionExplains: [
          "A (Salah):「また あした」dipakai saat pulang kerja, padahal si wanita hanya pergi membeli kopi lalu kembali.",
          "B (Salah):「いって きます」adalah ucapan orang yang akan pergi, bukan orang yang ditinggal.",
          "C (Salah):「おかえりなさい」diucapkan saat seseorang sudah pulang kembali, bukan saat baru hendak pergi.",
          "D (Benar): Ucapan yang tepat dan hangat untuk melepas orang yang pergi sebentar lalu akan kembali."
        ]
      },
      {
        id: "ch43_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua mahasiswa hendak keluar gedung kampus untuk makan siang, lalu mereka melihat langit mendung di luar.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "わあ、空[そら]が 暗[くら]くなって きたね。今[いま]にも 雨[あめ]が 降[ふ]りそうだよ。",
            id: "Wah, langitnya mulai gelap ya. Kelihatannya sebentar lagi hujan mau turun lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "本当[ほんとう]だ。傘[かさ]、持[も]って る？",
            id: "Benar juga. Kamu bawa payung?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "うん、かばんに 入[い]れて あるよ。鈴木[すずき]さんは？",
            id: "Iya, sudah kusimpan di dalam tas. Kalau Suzuki-san?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "教室[きょうしつ]に 忘[わす]れちゃった。ちょっと 取[と]って 来[き]るから、ここで 待[ま]って て。",
            id: "Ketinggalan di ruang kelas nih. Aku ambil sebentar lalu balik, tunggu di sini ya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan wanita itu mulai sekarang?",
        options: [
          "店[みせ]へ 傘[かさ]を 買[か]いに 行[い]きます。",
          "教室[きょうしつ]へ 傘[かさ]を 取[と]りに 行[い]きます。",
          "男[おとこ]の 人[ひと]の 傘[かさ]を 借[か]ります。",
          "教室[きょうしつ]で 男[おとこ]の 人[ひと]を 待[ま]ちます。"
        ],
        optionsRomaji: [
          "Mise e kasa o kaini ikimasu.",
          "Kyoushitsu e kasa o torini ikimasu.",
          "Otoko no hito no kasa o karimasu.",
          "Kyoushitsu de otoko no hito o machimasu."
        ],
        optionsId: [
          "Pergi ke toko untuk membeli payung.",
          "Pergi ke ruang kelas untuk mengambil payung.",
          "Meminjam payung milik pria itu.",
          "Menunggu pria itu di ruang kelas."
        ],
        answer: 1,
        quickAnswer: "Jawabannya B, karena payungnya tertinggal di ruang kelas dan ia berkata「ちょっと 取[と]って 来[く]る」(pergi mengambil sebentar lalu kembali).",
        explain: "Pola「今[いま]にも 雨[あめ]が 降[ふ]りそう」menunjukkan hujan hampir turun, sehingga si wanita sadar payungnya tertinggal di kelas dan pergi mengambilnya dengan pola「取[と]って 来[く]る」.",
        optionExplains: [
          "A (Salah): Ia tidak membeli payung baru, melainkan mengambil payungnya yang tertinggal.",
          "B (Benar):「教室[きょうしつ]に 忘[わす]れちゃった。ちょっと 取[と]って 来[く]る」jelas berarti pergi ke kelas mengambil payung.",
          "C (Salah): Si pria membawa payung untuk dirinya sendiri, bukan meminjamkannya kepada si wanita.",
          "D (Salah): Justru si pria yang diminta menunggu di tempat sekarang (「ここで 待[ま]って て」)."
        ]
      },
      {
        id: "ch43_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua orang teman sedang berkendara dengan mobil dalam perjalanan menuju pantai.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あ、メーターを 見[み]て！ガソリンが もう なくなりそうだよ。",
            id: "Eh, lihat meterannya! Bensinnya kelihatannya sudah hampir habis lho."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "本当[ほんとう]だ！さっきまで 気[き]が つかなかった。次[つぎ]の ガソリンスタンドで 入[い]れよう。",
            id: "Benar juga! Sampai barusan aku tidak sadar. Ayo isi di pom bensin berikutnya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ついでに わたしも お手洗[てあら]いに 行[い]って 来[き]たいな。",
            id: "Sekalian aku juga mau ke toilet sebentar ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "わかった。あと 五分[ごふん]くらい で 着[つ]きそうだよ。",
            id: "Oke. Kelihatannya sekitar lima menit lagi bakal sampai."
          }
        ],
        prompt: "車[くるま]は 今[いま]、どんな 状態[じょうたい]ですか。",
        promptId: "Bagaimana kondisi mobil saat ini?",
        options: [
          "エンジンから 変[へん]な 音[おと]が して いる。",
          "タイヤが もう パンクして しまった。",
          "ガソリンが もう すぐ なくなりそう。",
          "もう 海[うみ]に 着[つ]いて いる。"
        ],
        optionsRomaji: [
          "Enjin kara henna oto ga shite iru.",
          "Taiya ga mou pankushite shimatta.",
          "Gasorin ga mou sugu nakunarisou.",
          "Mou umi ni tsuite iru."
        ],
        optionsId: [
          "Ada suara aneh keluar dari mesin.",
          "Bannya sudah bocor.",
          "Bensinnya sebentar lagi hampir habis.",
          "Sudah tiba di pantai."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C, karena si wanita melihat meteran dan memperingatkan bahwa bensin hampir habis (「ガソリンが もう なくなりそう」).",
        explain: "Pola「V-ます stem + そうです」pada「なくなりそう」(dari なくなります) menyatakan peristiwa yang tampak akan segera terjadi berdasarkan pengamatan visual (melihat indikator meteran bensin).",
        optionExplains: [
          "A (Salah): Tidak ada penyebutan suara aneh dari mesin mobil.",
          "B (Salah): Tidak ada masalah ban bocor dalam percakapan.",
          "C (Benar): Kalimat pertama menyatakan secara langsung「ガソリンが もう なくなりそうだよ」.",
          "D (Salah): Yang akan tiba dalam lima menit adalah pom bensin berikutnya, bukan sudah sampai di pantai."
        ]
      },
      {
        id: "ch43_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
        situation: "Dua rekan kerja mengobrol tentang restoran baru yang belum lama buka di depan stasiun.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "駅[えき]の 前[まえ]に できた 新[あたら]しい レストラン、もう 行[い]った？",
            id: "Restoran baru yang buka di depan stasiun, sudah kamu datangi?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "まだなの。きのう 前[まえ]を 通[とお]った とき、店[みせ]の 雰囲気[ふんいき]も よさそうで、料理[りょうり]も すごく おいしそうだったよ。",
            id: "Belum sih. Kemarin waktu lewat di depannya, suasana tokonya kelihatan bagus, masakannya juga tampak enak banget lho."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "へえ、でも 値段[ねだん]が 高[たか]そうじゃない？",
            id: "Wah, tapi bukannya harganya kelihatan mahal?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "メニューを 見[み]たら、ランチは 千円[せんえん]だったよ。今度[こんど] 一緒[いっしょ]に 行[い]こうよ。",
            id: "Waktu kulihat menunya, makan siangnya seribu yen lho. Lain kali ayo pergi bareng."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 新[あたら]しい レストランを どう 思[おも]って いますか。",
        promptId: "Bagaimana penilaian wanita itu terhadap restoran baru tersebut?",
        options: [
          "まだ 入[はい]っていないが、雰囲気[ふんいき]が よさそうで 料理[りょうり]も おいしそうだ。",
          "きのう 食[た]べに 行[い]って、とても おいしかった。",
          "ランチの 値段[ねだん]が 高[たか]すぎて 行[い]きたくない。",
          "店[みせ]の 雰囲気[ふんいき]が あまり よさそうでは ない。"
        ],
        optionsRomaji: [
          "Mada haitteinaiga, fun'iki ga yosasoude ryouri mo oishisouda.",
          "Kinou tabeni itte, totemo oishikatta.",
          "Ranchi no nedan ga takasugite ikitakunai.",
          "Mise no fun'iki ga amari yosasoude wa nai."
        ],
        optionsId: [
          "Belum pernah masuk, tetapi suasananya tampak bagus dan masakannya tampak enak.",
          "Kemarin pergi makan ke sana dan rasanya sangat enak.",
          "Harga makan siangnya terlalu mahal sehingga tidak ingin pergi.",
          "Suasana tokonya tampak kurang bagus."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A, karena ia belum masuk (「まだなの」) dan hanya menilai dari luar dengan kesan visual「よさそう」dan「おいしそう」.",
        explain: "Pola「KS + そうです」(termasuk pengecualian「いい → よさそうです」) selalu berarti kesan visual sebelum mengalami langsung. Karena itu「おいしそうだった」berbeda dengan「おいしかった」(sudah makan).",
        optionExplains: [
          "A (Benar): Merangkum fakta bahwa ia belum masuk (「まだなの」) serta kesan visualnya「よさそうで」dan「おいしそうだった」.",
          "B (Salah): Jebakan umum JLPT! Ia baru lewat di depannya, belum makan di sana.",
          "C (Salah): Harga makan siangnya 1.000 yen (terjangkau), dan ia justru mengajak pergi bersama.",
          "D (Salah): Bertolak belakang dengan ucapannya「店[みせ]の 雰囲気[ふんいき]も よさそうで」."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 43 (Sesi 2): Kesan Visual & Pergi Sebentar",
        grammarFocus: "V-ます / KS + そうです (kelihatan / hampir terjadi) / V-て来[き]ます (pergi sebentar lalu kembali)",
        questions: [
          {
            id: "ch43_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di taman saat piknik akhir pekan, langit tiba-tiba mendung dan seorang teman memperingatkan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あっ、空[そら]が 暗[くら]く なりましたよ。すぐ 雨[あめ]が 降[ふ]りそうですね。",
                id: "Eh, langitnya jadi gelap lho. Kelihatannya sebentar lagi mau turun hujan ya."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan wanita itu?",
            options: [
              "ええ、きのうも 降[ふ]りそうでしたね。",
              "いいえ、もう 雨[あめ]が やんで きましたよ。",
              "本当[ほんとう]ですね。早[はや]く 荷物[にもつ]を 片[かた]づけましょう。",
              "雨[あめ]が 降[ふ]って きますから、ここで 寝[ね]ましょう。"
            ],
            optionsRomaji: [
              "Ee, kinoumo furisoudeshitane.",
              "Iie, mou ame ga yande kimashitayo.",
              "Hontoudesune. Hayaku nimotsu o katazukemashou.",
              "Ame ga futte kimasukara, kokode nemashou."
            ],
            optionsId: [
              "Ya, kemarin juga kelihatan hampir hujan ya.",
              "Tidak, hujannya sudah mulai reda kok.",
              "Benar juga ya. Ayo cepat bereskan barang-barang.",
              "Karena hujan akan datang, ayo tidur di sini."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena menanggapi dugaan visual akan hujan (「降[ふ]りそうですね」) dengan tindakan wajar membereskan barang.",
            explain: "Pola「V-ます + そうです」pada fenomena alam seperti「雨[あめ]が 降[ふ]りそうです」menyatakan sesuatu hampir terjadi berdasarkan tanda visual (langit gelap). Respons alami adalah bersiap berteduh.",
            optionExplains: [
              "A (Salah): Tidak relevan membahas kemarin saat hujan akan turun sekarang.",
              "B (Salah): Hujan bahkan belum turun, bukan sudah reda.",
              "C (Benar): Menyetujui pengamatan visual lalu mengajak membereskan barang sebelum kehujanan.",
              "D (Salah): Tidur di taman saat mau hujan tidak masuk akal."
            ]
          },
          {
            id: "ch43_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di gudang kantor, dua karyawan sedang merapikan tumpukan kardus pengiriman barang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、山田[やまだ]さん、上[うえ]の 箱[はこ]が 落[お]ちそうですよ。あぶない！",
                id: "Eh, Yamada-san, kardus yang di atas kelihatan mau jatuh lho. Bahaya!"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "うわっ、本当[ほんとう]だ。すぐ 下[お]ろさないと いけませんね。",
                id: "Wah, benar juga. Harus segera diturunkan ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "重[おも]そうですね。一人[ひとり]で 運[はこ]ぶ のは 無理[むり]ですよ。",
                id: "Kelihatannya berat ya. Tidak mungkin diangkut sendirian lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "じゃあ、わたしは 一階[いっかい]から 台車[だいしゃ]を 持[も]って 来[き]ます。その 間[あいだ]に 倉庫[そうこ]の 鍵[かぎ]を 開[あ]けて いて ください。",
                id: "Kalau begitu, saya pergi mengambil troli dari lantai satu. Sementara itu, tolong bukakan kunci gudangnya."
              }
            ],
            prompt: "山田[やまだ]さんは これから まず 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Yamada terlebih dahulu setelah ini?",
            options: [
              "一階[いっかい]から 台車[だいしゃ]を 持[も]って 来[き]ます。",
              "倉庫[そうこ]の 鍵[かぎ]を 開[あ]けます。",
              "一人[ひとり]で 重[おも]い 箱[はこ]を 全部[ぜんぶ] 運[はこ]びます。",
              "箱[はこ]の 中[なか]の 荷物[にもつ]を 出[だ]します。"
            ],
            optionsRomaji: [
              "Ikkai kara daisha o motte kimasu.",
              "Souko no kagi o akemasu.",
              "Hitori de omoi hako o zenbu hakobimasu.",
              "Hako no naka no nimotsu o dashimasu."
            ],
            optionsId: [
              "Pergi mengambil troli dari lantai satu lalu kembali.",
              "Membuka kunci gudang.",
              "Mengangkut semua kardus berat sendirian.",
              "Mengeluarkan barang di dalam kardus."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena Yamada berkata「一階[いっかい]から 台車[だいしゃ]を 持[も]って 来[き]ます」(pergi mengambil troli dari lantai satu dan kembali), sedangkan membuka kunci adalah tugas si wanita.",
            explain: "Perhatikan pola Bab 43「V-て 来[き]ます」pada「持[も]って 来[き]ます」(pergi mengambil lalu kembali ke tempat semula) dan pembagian tugas di akhir dialog.",
            optionExplains: [
              "A (Benar): Sesuai ucapan langsung Yamada di akhir percakapan.",
              "B (Salah): Membuka kunci gudang adalah tugas yang diminta untuk dilakukan wanita itu.",
              "C (Salah): Mereka sepakat terlalu berat jika diangkut sendirian.",
              "D (Salah): Tidak ada pembicaraan untuk membongkar isi kardus."
            ]
          },
          {
            id: "ch43_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di peron stasiun, seorang pria bertemu temannya yang sedang membawa koper besar.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "わあ、大[おお]きい スーツケースですね。とても 重[おも]そうですね。持[も]ちましょうか。",
                id: "Wah, kopernya besar ya. Kelihatannya berat sekali. Mau saya bantu bawakan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ありがとうございます。でも、中[なか]は セーターばかりだから、見[み]た目[め]より 軽[かる]いんですよ。",
                id: "Terima kasih. Tapi isinya cuma sweter saja, jadi lebih ringan daripada kelihatannya kok."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。あ、電車[でんしゃ]は もうすぐ 出[で]そうですね。",
                id: "Begitu ya. Oh, keretanya kelihatan hampir berangkat ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "本当[ほんとう]だ。じゃあ、あそこの 自動販売機[じどうはんばいき]で お茶[ちゃ]を 買[か]って 来[き]ます。荷[に]物[もつ]を お願[ねが]いします。",
                id: "Benar juga. Kalau begitu, saya pergi beli teh di mesin otomatis sana sebentar. Titip barangnya ya."
              }
            ],
            prompt: "女[おんな]の 人[ひと]の スーツケースに ついて 正[ただ]しい のは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang koper wanita itu?",
            options: [
              "本[ほん]が たくさん 入[はい]って いて 本当[ほんとう]に 重[おも]いです。",
              "小[ちい]さくて 軽[かる]そうに 見[み]えます。",
              "中身[なかみ]が 重[おも]いので 男[おとこ]の 人[ひと]が 持[も]って います。",
              "重[おも]そうに 見[み]えますが、実際[じっさい]は 軽[かる]いです。"
            ],
            optionsRomaji: [
              "Hon ga takusan haitte ite hontouni omoidesu.",
              "Chiisakute karusouni miemasu.",
              "Nakami ga omoinode otoko no hito ga motte imasu.",
              "Omosouni miemasuga, jissaiwa karuidesu."
            ],
            optionsId: [
              "Isinya banyak buku sehingga benar-benar berat.",
              "Berukuran kecil dan terlihat ringan.",
              "Karena isinya berat, pria itu yang membawakannya.",
              "Terlihat berat, tetapi sebenarnya ringan."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena pria mengira koper itu berat (「重[おも]そうですね」), tetapi wanita menjelaskan isinya hanya sweter sehingga sebenarnya ringan (「見[み]た目[め]より 軽[かる]いんですよ」).",
            explain: "Kesan visual「重[おも]そうです」tidak selalu sama dengan kenyataan. Dialog ini menguji apakah pendengar menangkap kontras antara kesan mata pria dan fakta dari pemilik koper.",
            optionExplains: [
              "A (Salah): Isinya sweter (セーター), bukan buku.",
              "B (Salah): Kopernya justru besar dan tampak berat (「大[おお]きい スーツケース」「重[おも]そう」).",
              "C (Salah): Wanita menolak tawaran bantuan karena kopernya ringan, lalu hanya menitipkannya sebentar saat beli teh.",
              "D (Benar): Tepat merangkum perbedaan kesan visual dan kenyataan."
            ]
          },
          {
            id: "ch43_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Di ruang kerja kantor, seorang karyawan membawa cangkir kopi panas penuh sambil berjalan terburu-buru.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、田中[たなか]さん、あぶない！コーヒーが こぼれそうですよ！",
                id: "Eh, Tanaka-san, awas! Kopinya hampir tumpah lho!"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "うわっ、すみません。走[はし]りながら 持[も]って きた ので、揺[ゆ]れて しまいました。",
                id: "Wah, maaf. Karena membawanya sambil lari, jadi bergoyang."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "熱[あつ]そうですから、ゆっくり 歩[ある]いて くださいね。",
                id: "Kelihatannya panas, jadi berjalanlah pelan-pelan ya."
              }
            ],
            prompt: "「こぼれそうです」は どういう 意味[いみ]で 使[つか]って いますか。",
            promptId: "Dalam makna apakah ungkapan 「こぼれそうです」 digunakan?",
            options: [
              "コーヒーが もう 床[ゆか]に 全部[ぜんぶ] 落[お]ちて しまった ことを 伝[つた]えて いる。",
              "今[いま]にも コーヒーが 落[お]ちそうな 危険[きけん]な 状態[じょうたい]を 警告[けいこく]して いる。",
              "だれかから コーヒーが 落[お]ちた という うわさを 聞[き]いた ことを 伝[つた]えて いる。",
              "コーヒーの 味[あじ]が あまり おいしく なさそうだと 評[ひょう]価[か]して いる。"
            ],
            optionsRomaji: [
              "Koohii ga mou yuka ni zenbu ochite shimatta koto o tsutaete iru.",
              "Imanimo koohii ga ochisouna kikenna joutai o keikokushite iru.",
              "Darekaka kara koohii ga ochita to iu uwasa o kiita koto o tsutaete iru.",
              "Koohii no aji ga amari oishiku nasasoudato hyoukashite iru."
            ],
            optionsId: [
              "Memberitahukan bahwa kopi sudah tumpah semua ke lantai.",
              "Memperingatkan keadaan berbahaya di mana kopi hampir tumpah detik ini juga.",
              "Menyampaikan kabar yang didengar dari orang lain bahwa kopi tumpah.",
              "Menilai bahwa rasa kopi kelihatan kurang enak."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena「V-ます + そうです」pada kata kerja perubahan mendadak (seperti こぼれます, 落[お]ちます) berarti 'hampir saja terjadi' berdasarkan pengamatan langsung.",
            explain: "Dalam Bab 43,「V-ます + そうです」ketika dipakai untuk peristiwa mendadak bermakna 'hampir terjadi sekarang juga', berbeda dengan kabar angin (Bab 47「V-普通形[ふつうけい] + そうです」).",
            optionExplains: [
              "A (Salah): Kopinya belum tumpah (masih hampir tumpah).",
              "B (Benar): Tepat menjelaskan fungsi peringatan atas kejadian yang hampir terjadi di depan mata.",
              "C (Salah): Rumor/kabar angin memakai bentuk biasa「こぼれたそうです」, bukan「こぼれそうです」.",
              "D (Salah): Sama sekali tidak membicarakan rasa kopi."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 43 (Sesi 3): Pengecualian よさそう・なさそう & Konteks V-てきます",
        grammarFocus: "よさそうです / なさそうです / V-ます + そうです / V-て来[き]ます",
        questions: [
          {
            id: "ch43_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di agen properti, dua mahasiswa melihat foto dua kamar apartemen yang akan dipilih.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "この 一階[いっかい]の 部屋[へや]、とても 広[ひろ]くて 日当[ひあ]たりも よさそうですね。",
                id: "Kamar lantai satu ini luas sekali dan pencahayaan mataharinya juga kelihatan bagus ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、写真[しゃしん]を 見[み]ると 静[しず]かそうですが、地図[ちず]を 見[み]ると 近[ちか]くに コンビニが なさそうですよ。",
                id: "Ya, kalau lihat foto kelihatan tenang, tapi kalau lihat peta di dekatnya sepertinya tidak ada minimarket lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、本当[ほんとう]ですね。こちらの 二階[にかい]の 部屋[へや]は 少[すこ]し 古[ふる]そうですが、駅[えき]が 近[ちか]くて 便利[べんり]そうですよ。",
                id: "Oh, benar juga ya. Kamar lantai dua yang ini kelihatan agak tua, tapi dekat stasiun sehingga tampak praktis."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "じゃあ、まず 便利[べんり]そうな 二階[にかい]の 部屋[へや]を 見[み]に 行[い]きましょうか。",
                id: "Kalau begitu, ayo pergi melihat kamar lantai dua yang tampak praktis dulu."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 一階[いっかい]の 部屋[へや]に ついて どう 思[おも]って いますか。",
            promptId: "Bagaimana pendapat pria itu tentang kamar lantai satu?",
            options: [
              "静[しず]かそうだが、近[ちか]くに コンビニが なさそうだと 思[おも]って いる。",
              "古[ふる]そうだが、駅[えき]から 近[ちか]くて とても 便利[べんり]だと 思[おも]って いる。",
              "日当[ひあ]たりが 悪[わる]くて、うるさそうだと 思[おも]って いる。",
              "近[ちか]くに コンビニが 多[おお]くて 住[す]みやすそうだと 思[おも]って いる。"
            ],
            optionsRomaji: [
              "Shizukasoudaga, chikaku ni konbini ga nasasoudato omotte iru.",
              "Furusoudaga, eki kara chikakute totemo benridato omotte iru.",
              "Hiatari ga warukute, urusasoudato omotte iru.",
              "Chikaku ni konbini ga ookute sumiyasuisoudato omotte iru."
            ],
            optionsId: [
              "Kelihatannya tenang, tetapi sepertinya tidak ada minimarket di dekatnya.",
              "Kelihatannya tua, tetapi dekat stasiun dan sangat praktis.",
              "Pencahayaannya buruk dan kelihatannya berisik.",
              "Di dekatnya banyak minimarket sehingga tampak nyaman ditinggali."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena pria menilai kamar lantai satu tampak tenang (「静[しず]かそうですが」), namun di peta sepertinya tidak ada minimarket (「コンビニが なさそうです」).",
            explain: "Poin utama Bab 43 adalah bentuk pengecualian:「いい → よさそうです」dan「ない → なさそうです」. Jangan tertukar dengan penilaian kamar lantai dua (「古[ふる]そうですが、便利[べんり]そう」).",
            optionExplains: [
              "A (Benar): Tepat merangkum dua kesan pria tentang kamar lantai satu.",
              "B (Salah):「古[ふる]そう・駅[えき]から近[ちか]い」adalah ciri kamar lantai dua, bukan lantai satu.",
              "C (Salah): Pencahayaan kamar lantai satu justru terlihat bagus (「日当[ひあ]たりも よさそう」) dan tenang.",
              "D (Salah): Sebaliknya, menurut peta minimarket justru tampak tidak ada (「なさそう」)."
            ]
          },
          {
            id: "ch43_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Saat istirahat makan siang di kantor, Tanaka hendak keluar sebentar dan berbicara dengan rekannya Sato.",
            audioLines: [
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、これから 郵便局[ゆうびんきょく]へ 荷物[にもつ]を 出[だ]して 来[き]ます。",
                id: "Sato-san, sekarang saya mau pergi mengirim paket ke kantor pos sebentar."
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "あ、すみませんが、切手[きって]を 五枚[ごまい] 買[か]って きて もらえませんか。",
                id: "Eh, maaf, bisakah sekalian belikan lima lembar prangko?"
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 0,
                jp: "ええ、いいですよ。あ、その 前[まえ]に 社長室[しゃちょうしつ]へ レポートを 届[とど]けて から 出[で]かけますね。",
                id: "Ya, boleh. Eh, sebelum itu saya antarkan laporan ke ruang direktur dulu baru berangkat ya."
              },
              {
                speaker: "佐藤[さとう]",
                gender: "female",
                slot: 1,
                jp: "わかりました。戻[もど]ったら 一緒[いっしょ]に 食堂[しょくどう]へ 行[い]きましょう。",
                id: "Baik. Kalau sudah kembali, ayo pergi ke kantin bersama."
              }
            ],
            prompt: "田中[たなか]さんは まず 最初[さいしょ]に 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Tanaka paling pertama?",
            options: [
              "郵便局[ゆうびんきょく]へ 行[い]って 荷物[にもつ]を 出[だ]します。",
              "佐藤[さとう]さんと 一緒[いっしょ]に 食堂[しょくどう]へ 行[い]きます。",
              "社長室[しゃちょうしつ]へ レポートを 届[とど]けます。",
              "郵便局[ゆうびんきょく]で 切手[きって]を 五枚[ごまい] 買[か]います。"
            ],
            optionsRomaji: [
              "Yuubinkyoku e itte nimotsu o dashimasu.",
              "Satou-san to isshoni shokudou e ikimasu.",
              "Shachoushitsu e repooto o todokemasu.",
              "Yuubinkyoku de kitte o gomai kaimasu."
            ],
            optionsId: [
              "Pergi ke kantor pos dan mengirim paket.",
              "Pergi ke kantin bersama Sato-san.",
              "Mengantarkan laporan ke ruang direktur.",
              "Membeli lima lembar prangko di kantor pos."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena Tanaka menambahkan「その 前[まえ]に 社長室[しゃちょうしつ]へ レポートを 届[とど]けて から 出[で]かけますね」sebelum ia pergi ke kantor pos.",
            explain: "Dalam soal JLPT, sering ada koreksi urutan dengan frasa「その 前[まえ]に」(sebelum itu). Jadi urutan Tanaka: ruang direktur → kantor pos (kirim paket & beli prangko) → kembali ke kantor → kantin.",
            optionExplains: [
              "A (Salah): Kantor pos dilakukan setelah mengantarkan laporan ke ruang direktur.",
              "B (Salah): Makan siang di kantin dilakukan paling akhir setelah kembali (「戻[もど]ったら」).",
              "C (Benar): Tepat menangkap koreksi urutan waktu「その 前[まえ]に 社長室[しゃちょうしつ]へ レポートを 届[とど]けて から」.",
              "D (Salah): Membeli prangko dilakukan saat di kantor pos nanti."
            ]
          },
          {
            id: "ch43_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di depan etalase toko kue, seorang teman melihat kue stroberi yang baru dipajang.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "わあ、この いちごの ケーキ、すごく おいしそうですね。",
                id: "Wah, kue stroberi ini kelihatan enak sekali ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan pria itu?",
            options: [
              "ええ、きのう 食[た]べたら とても 甘[あま]かったですよ。",
              "本当[ほんとう]ですね。一[ひと]つ 買[か]って みましょうか。",
              "いいえ、もう 全部[ぜんぶ] 食[た]べて きました。",
              "ええ、おいしく ありそうですよ。"
            ],
            optionsRomaji: [
              "Ee, kinou tabetara totemo amakattadesuyo.",
              "Hontoudesune. Hitotsu katte mimashouka.",
              "Iie, mou zenbu tabete kimashita.",
              "Ee, oishiku arisoudesuyo."
            ],
            optionsId: [
              "Ya, kemarin waktu saya makan manis sekali lho.",
              "Benar ya. Bagaimana kalau coba beli satu?",
              "Tidak, tadi saya sudah makan semuanya.",
              "Ya, kelihatannya ada enak lho."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena respons alami terhadap kesan visual「おいしそうですね」di toko kue adalah menyetujui dan mengajak membeli satu.",
            explain: "Perhatikan pula jebakan tata bahasa pada opsi D (「おいしく ありそう」adalah bentuk salah; seharusnya「おいしそう」atau negatifnya「おいしく なさそう」).",
            optionExplains: [
              "A (Salah): Tidak nyambung menjawab kesan visual seolah sudah memakan kue yang baru dipajang.",
              "B (Benar): Respons percakapan yang sangat alami dan tepat.",
              "C (Salah): Tidak masuk akal bila sudah dimakan semuanya di depan etalase.",
              "D (Salah): Kesalahan bentuk sambung kata sifat-i ke「そう」."
            ]
          },
          {
            id: "ch43_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Pada malam hari di rumah, seorang ayah melihat anaknya masih membuka buku pelajaran dengan wajah lelah.",
            audioLines: [
              {
                speaker: "父[ちち]",
                gender: "male",
                slot: 0,
                jp: "たかし、さっきから とても 眠[ねむ]そうに して いるよ。もう 十二時[じゅうにじ]だ。",
                id: "Takashi, dari tadi kamu tampak mengantuk sekali lho. Sudah jam dua belas."
              },
              {
                speaker: "たかし",
                gender: "male",
                slot: 1,
                jp: "うん、でも あした 小[ちい]さい テストが あるから、もう 少[すこ]し がんばるよ。",
                id: "Iya, tapi besok ada kuis kecil, jadi aku bertahan sebentar lagi."
              },
              {
                speaker: "父[ちち]",
                gender: "male",
                slot: 0,
                jp: "そんな 顔[かお]を して いたら、風邪[かぜ]を ひきそうだよ。体[からだ]が 悪[わる]く なったら テストも 受[う]けられないから、きょうは もう 寝[ね]なさい。",
                id: "Kalau wajahmu seperti itu, kelihatannya kamu hampir masuk angin lho. Kalau badanmu sakit, ujiannya pun tidak bisa ikut, jadi hari ini tidurlah sekarang."
              }
            ],
            prompt: "お父[とう]さんは どうして たかしさんに 寝[ね]るように 言[い]いましたか。",
            promptId: "Mengapa ayah menyuruh Takashi tidur?",
            options: [
              "あしたの テストは 難[むずか]しく なさそうだから",
              "たかしさんが もう 勉強[べんきょう]を 全部[ぜんぶ] 終[お]わったから",
              "たかしさんが とても 元気[げんき]そうに 見[み]えたから",
              "たかしさんが 疲[つか]れて 眠[ねむ]そうで、風邪[かぜ]を ひきそうに見[み]えたから"
            ],
            optionsRomaji: [
              "Ashita no tesuto wa muzukashiku nasasoudakara",
              "Takashi-san ga mou benkyou o zenbu owattakara",
              "Takashi-san ga totemo genkisouni mietakara",
              "Takashi-san ga tsukarete nemusoude, kaze o hikisouni mietakara"
            ],
            optionsId: [
              "Karena tes besok sepertinya tidak sulit.",
              "Karena Takashi sudah menyelesaikan semua belajarnya.",
              "Karena Takashi tampak sangat bersemangat.",
              "Karena Takashi tampak lelah mengantuk dan kelihatan hampir masuk angin."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena ayah melihat tanda visual「眠[ねむ]そうに して いる」dan khawatir anaknya「風邪[かぜ]を ひきそう」(hampir jatuh sakit).",
            explain: "Dua pola「そうです」muncul bersamaan:「眠[ねむ]そうに して いる」(tampak mengantuk dari ekspresi orang ketiga) dan「風邪[かぜ]を ひきそう」(khawatir hampir masuk angin).",
            optionExplains: [
              "A (Salah): Ayah tidak menilai tingkat kesulitan tes besok.",
              "B (Salah): Takashi sendiri masih ingin belajar sedikit lagi karena belum selesai.",
              "C (Salah): Sebaliknya, wajahnya tampak lelah dan mengantuk, bukan segar/bersemangat.",
              "D (Benar): Tepat merangkum alasan pengamatan sang ayah."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["44"] = {
    bab: 44,
    title: "聴解[ちょうかい] Bab 44 — Berlebihan (～すぎます), Mudah/Sulit & Mengubah Keadaan",
    grammarFocus: "～すぎます / ～やすい・～にくい / ～く・～にします / どちらにしますか",
    questions: [
      {
        id: "ch44_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di ruang makan hotel pada pagi hari, staf restoran menanyakan pilihan menu sarapan kepada tamu.",
        audioLines: [
          {
            speaker: "店[みせ]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "朝[あさ]ごはんは 和食[わしょく]と 洋食[ようしょく]と どちらに しますか。",
            id: "Untuk sarapan, Anda memilih masakan Jepang atau masakan Barat?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang sebaiknya dikatakan pria itu?",
        options: [
          "和食[わしょく]に します。",
          "和食[わしょく]が すぎます。",
          "和食[わしょく]に なりました。",
          "和食[わしょく]は 作[つく]りにくいです。"
        ],
        optionsRomaji: [
          "Washoku ni shimasu.",
          "Washoku ga sugimasu.",
          "Washoku ni narimashita.",
          "Washoku wa tsukurinikui desu."
        ],
        optionsId: [
          "Saya pilih masakan Jepang.",
          "Masakan Jepangnya terlalu.",
          "Sudah berubah menjadi masakan Jepang.",
          "Masakan Jepang sulit dibuat."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A, karena pertanyaan pilihan「どちらに しますか」dijawab secara langsung dengan pola keputusan「[Pilihan]に します」.",
        explain: "Pola Bab 44「Nに します」menyatakan keputusan/pilihan pribadi (memilih menu, kamar, barang), berbeda dengan「Nに なります」yang menyatakan perubahan alami.",
        optionExplains: [
          "A (Benar):「和食[わしょく]に します」adalah jawaban standar dan alami untuk memilih dari opsi yang ditawarkan.",
          "B (Salah):「すぎます」tidak bisa ditempelkan pada kata benda dengan partikel「が」.",
          "C (Salah):「なりました」menyatakan perubahan keadaan, bukan pilihan menu yang diinginkan tamu.",
          "D (Salah): Mengomentari kesulitan memasak tidak menjawab pertanyaan menu apa yang dipilih."
        ]
      },
      {
        id: "ch44_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Seorang pelanggan pria sedang menjelaskan gaya potongan rambut yang ia inginkan kepada penata rambut di salon.",
        audioLines: [
          {
            speaker: "美容師[びようし]",
            gender: "female",
            slot: 0,
            jp: "今日[きょう]は どのように しますか。",
            id: "Hari ini rambutnya mau dibentuk seperti apa?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "最近[さいきん] 暑[あつ]いので、前[まえ]より 短[みじか]く して ください。",
            id: "Karena akhir-akhir ini panas, tolong buat lebih pendek dari sebelumnya."
          },
          {
            speaker: "美容師[びようし]",
            gender: "female",
            slot: 0,
            jp: "わかりました。後[うし]ろの 髪[かみ]は どのくらい 切[き]りますか。",
            id: "Baik. Rambut bagian belakangnya dipotong kira-kira seberapa?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "3センチくらい 切[き]って、前[まえ]は すこし 軽[かる]く して ください。",
            id: "Potong sekitar 3 sentimeter, lalu bagian depannya tolong dibuat sedikit lebih ringan."
          }
        ],
        prompt: "美容師[びようし]は 男[おとこ]の 人[ひと]の 髪[かみ]を どう しますか。",
        promptId: "Bagaimana penata rambut akan menata rambut pria itu?",
        options: [
          "前[まえ]より 長[なが]く します。",
          "色[いろ]を 濃[こ]く します。",
          "後[うし]ろを 3センチくらい 切[き]って、全体[ぜんたい]を 短[みじか]く します。",
          "前[まえ]の 髪[かみ]だけ 切[き]って、後[うし]ろは 切[き]りません。"
        ],
        optionsRomaji: [
          "Mae yori nagaku shimasu.",
          "Iro o koku shimasu.",
          "Ushiro o 3senchikurai kitte, zentai o mijikaku shimasu.",
          "Mae no kamidake kitte, ushiro wa kirimasen."
        ],
        optionsId: [
          "Membuatnya lebih panjang dari sebelumnya.",
          "Membuat warnanya lebih pekat.",
          "Memotong bagian belakang sekitar 3 cm dan memendekkan keseluruhannya.",
          "Hanya memotong rambut depan dan tidak memotong bagian belakang."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C, karena pelanggan meminta rambut dibuat lebih pendek (「短[みじか]く して ください」) dengan bagian belakang dipotong sekitar 3 cm.",
        explain: "Pola Bab 44「KS-い(-い)く します」(「短[みじか]く します」「軽[かる]く します」) berarti sengaja mengubah keadaan suatu benda menjadi lebih ~. Dengarkan permintaan spesifik tiap bagian rambut.",
        optionExplains: [
          "A (Salah): Kebalikan dari permintaan pelanggan「前[まえ]より 短[みじか]く して ください」.",
          "B (Salah): Tidak ada permintaan mewarnai atau memekatkan warna rambut.",
          "C (Benar): Sesuai instruksi: dibuat lebih pendek dari sebelumnya, bagian belakang dipotong sekitar 3 cm, dan depan dibuat ringan.",
          "D (Salah): Bagian belakang justru diminta dipotong sekitar 3 cm."
        ]
      },
      {
        id: "ch44_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua rekan kerja sedang makan siang di kantin kantor, tetapi porsi makan si pria terlihat sangat sedikit.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あれ、今日[きょう]は あまり 食[た]べませんね。おなかの 調子[ちょうし]が 悪[わる]いんですか。",
            id: "Lho, hari ini makannya tidak banyak ya. Apakah kondisi perut Anda kurang baik?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ。きのうの 夜[よる]、友達[ともだち]と パーティーで お酒[さけ]を 飲[の]みすぎたんです。",
            id: "Ya. Tadi malam saya terlalu banyak minum sake di pesta bersama teman."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。それは 大変[たいへん]ですね。今日[きょう]は ごはんの 量[りょう]を 半分[はんぶん]に した ほうが いいですね。",
            id: "Begitu ya. Kasihan sekali. Hari ini sebaiknya porsi nasinya dijadikan setengah saja ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、そう しました。今夜[こんや]は 早[はや]く 寝[ね]ます。",
            id: "Iya, saya sudah begitu. Malam ini saya mau tidur cepat."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は どうして あまり 食[た]べませんか。",
        promptId: "Mengapa pria itu tidak makan banyak?",
        options: [
          "おかずの 味[あじ]が 濃[こ]すぎる から",
          "きのう お酒[さけ]を 飲[の]みすぎた から",
          "パーティーの 料理[りょうり]を 食[た]べすぎた から",
          "きのう 遅[おそ]くまで 働[はたら]きすぎた から"
        ],
        optionsRomaji: [
          "Okazuno aji ga kosugiru kara",
          "Kinou osake o nomisugita kara",
          "Paatii no ryouri o tabesugita kara",
          "Kinou osokumade hatarakisugita kara"
        ],
        optionsId: [
          "Karena rasa lauknya terlalu kuat/asin",
          "Karena kemarin terlalu banyak minum sake",
          "Karena terlalu banyak makan hidangan pesta",
          "Karena kemarin terlalu banyak bekerja sampai larut"
        ],
        answer: 1,
        quickAnswer: "Jawabannya B, karena si pria mengaku semalam terlalu banyak minum sake di pesta (「お酒[さけ]を 飲[の]みすぎたんです」).",
        explain: "Pola「V-ます stem + すぎます」menunjukkan tindakan berlebihan. Waspadai pengecoh dengan pola「～すぎた」yang mirip seperti「食[た]べすぎた」atau「働[はたら]きすぎた」; kata kerja asli dalam audio adalah「飲[の]みすぎた」.",
        optionExplains: [
          "A (Salah): Tidak ada keluhan mengenai rasa lauk yang terlalu pekat/asin.",
          "B (Benar): Alasan langsungnya adalah「きのうの 夜[よる]、お酒[さけ]を 飲[の]みすぎたんです」.",
          "C (Salah): Pengecoh—di pesta ia terlalu banyak minum sake, bukan makan terlalu banyak.",
          "D (Salah): Semalam ia menghadiri pesta bersama teman, bukan bekerja lembur."
        ]
      },
      {
        id: "ch44_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
        situation: "Seorang wanita sedang mencoba dua pasang sepatu di toko sepatu sambil meminta pendapat temannya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "その 黒[くろ]い 靴[くつ]、デザインは いいね。どう？",
            id: "Sepatu hitam itu desainnya bagus ya. Bagaimana rasanya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "うーん、かっこいい けど、ちょっと 重[おも]くて 歩[ある]きにくいわ。",
            id: "Hmm, keren sih, tapi agak berat dan susah dipakai berjalan."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "じゃあ、こっちの 白[しろ]い 靴[くつ]は？軽[かる]いし、雨[あめ]の 日[ひ]も 滑[すべ]りにくい みたいだよ。",
            id: "Kalau begitu, sepatu putih yang ini bagaimana? Ringan, dan kelihatannya tidak mudah licin di hari hujan lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "本当[ほんとう]ね！履[は]きやすいし、これに するわ。",
            id: "Benar juga! Nyaman/mudah dipakai juga, aku pilih yang ini saja."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は どうして 黒[くろ]い 靴[くつ]を やめましたか。",
        promptId: "Mengapa wanita itu batal memilih sepatu hitam?",
        options: [
          "デザインが あまり よくない から",
          "値段[ねだん]が 高[たか]すぎる から",
          "雨[あめ]の 日[ひ]に 乾[かわ]きにくい から",
          "重[おも]くて 歩[ある]きにくい から"
        ],
        optionsRomaji: [
          "Dezain ga amari yokunai kara",
          "Nedan ga takasugiru kara",
          "Ame no hi ni kawakinikui kara",
          "Omokute arukinikui kara"
        ],
        optionsId: [
          "Karena desainnya kurang bagus",
          "Karena harganya terlalu mahal",
          "Karena sulit kering di hari hujan",
          "Karena berat dan susah dipakai berjalan"
        ],
        answer: 3,
        quickAnswer: "Jawabannya D, karena si wanita mengatakan sepatu hitam itu agak berat dan susah dipakai jalan (「ちょっと 重[おも]くて 歩[ある]きにくいわ」).",
        explain: "Bandingkan pasangan「V-ます stem + にくい / やすい」: sepatu hitam「歩[ある]きにくい」(susah dipakai jalan), sedangkan sepatu putih「滑[すべ]りにくい」(tidak mudah terpeleset — positif!) dan「履[は]きやすい」(nyaman/mudah dipakai).",
        optionExplains: [
          "A (Salah): Keduanya justru memuji desain sepatu hitam itu keren (「デザインは いいね」「かっこいい」).",
          "B (Salah): Harga sepatu tidak dibahas dalam percakapan.",
          "C (Salah): Yang disebut tentang hari hujan adalah sepatu putih yang tidak mudah licin (「滑[すべ]りにくい」), bukan soal pengeringan.",
          "D (Benar): Ia membatalkan sepatu hitam persis karena berat dan susah dipakai berjalan (「重[おも]くて 歩[ある]きにくい」)."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 44 (Sesi 2): Keluhan, Kemudahan & Pilihan di Tempat Kerja",
        grammarFocus: "～すぎます / ～やすい・～にくい / ～く・～にします / どちらにしますか",
        questions: [
          {
            id: "ch44_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di restoran makan siang, seorang teman baru mencicipi sesendok sup pedas lalu tampak kepedasan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "うわっ、この スープ、からすぎますよ！",
                id: "Wah, sup ini kepedasan sekali lho!"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan wanita itu?",
            options: [
              "ええ、わたしは 甘[あま]すぎて ちょうど いいです。",
              "そうですね、もう 一杯[いっぱい] 飲[の]みにくいです。",
              "えっ、本当[ほんとう]ですか。早[はや]く お水[みず]を 飲[の]んで ください。",
              "じゃあ、もっと からく して もらいましょう。"
            ],
            optionsRomaji: [
              "Ee, watashi wa amasugite choudo iidesu.",
              "Soudesune, mou ippai nominikuidesu.",
              "E, hontoudesuka. Hayaku omizu o nonde kudasai.",
              "Jaa, motto karaku shite moraimashou."
            ],
            optionsId: [
              "Ya, menurut saya terlalu manis dan pas.",
              "Iya ya, susah diminum satu gelas lagi.",
              "Eh, benarkah? Cepat minum air ya.",
              "Kalau begitu, mari minta dibuat lebih pedas lagi."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena menanggapi keluhan「からすぎます」(terlalu pedas) dengan perhatian wajar menawarkan air minum.",
            explain: "Pola「KS-い + すぎます」(「からすぎます」= terlalu pedas) menyatakan kadar berlebih yang tidak nyaman. Respons alami adalah menenangkan atau menawarkan air.",
            optionExplains: [
              "A (Salah): Bertentangan antara pedas dan manis, serta「～すぎて ちょうどいい」tidak logis.",
              "B (Salah): Kata「飲[の]みにくい」kurang nyambung dengan konteks 'satu mangkuk lagi'.",
              "C (Benar): Respons empatik dan sangat wajar ketika teman kepedasan.",
              "D (Salah): Justru supnya sudah kepedasan, tidak masuk akal ditambah pedas."
            ]
          },
          {
            id: "ch44_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di toko elektronik, seorang pelanggan mencari ponsel yang mudah digunakan untuk ibunya.",
            audioLines: [
              {
                speaker: "店[みせ]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "お母[かあ]さま用[よう]でしたら、Aと Bが 人気[にんき]ですよ。",
                id: "Kalau untuk ibu Anda, model A dan B populer lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "どう ちがいますか。",
                id: "Apa bedanya?"
              },
              {
                speaker: "店[みせ]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "Bは 軽[かる]くて 持[も]ちやすいですが、ボタンが 小[ちい]さすぎて 押[お]しにくいんです。Aは 少[すこ]し 重[おも]いですが、画面[がめん]の 文字[もじ]が 大[おお]きくて 見[み]やすいですよ。",
                id: "B ringan dan mudah dibawa, tetapi tombolnya terlalu kecil sehingga sulit ditekan. A agak berat, tetapi huruf di layarnya besar dan mudah dibaca lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "そうですね。母[はは]は 目[め]が 悪[わる]いから、文字[もじ]が 見[み]やすい Aに します。プレゼント用[よう]に きれいに して ください。",
                id: "Benar juga. Ibu saya penglihatannya kurang baik, jadi saya pilih A yang hurufnya mudah dibaca. Tolong hias/kemas yang rapi untuk hadiah ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は どうして Aに しましたか。",
            promptId: "Mengapa pria itu memilih model A?",
            options: [
              "文字[もじ]が 大[おお]きくて 見[み]やすいから",
              "とても 軽[かる]くて 持[も]ちやすいから",
              "ボタンが 大[おお]きすぎて 押[お]しやすいから",
              "値段[ねだん]が 安[やす]すぎて 買[か]いやすいから"
            ],
            optionsRomaji: [
              "Moji ga ookikute miyasuikara",
              "Totemo karukute mochiyasuikara",
              "Botan ga ookisugite oshiyasuikara",
              "Nedan ga yasusugite kaiyasuikara"
            ],
            optionsId: [
              "Karena hurufnya besar dan mudah dilihat/dibaca.",
              "Karena sangat ringan dan mudah dibawa.",
              "Karena tombolnya terlalu besar dan mudah ditekan.",
              "Karena harganya terlalu murah dan mudah dibeli."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena ibunya punya penglihatan kurang baik sehingga ia memilih A yang layarnya besar dan hurufnya mudah dibaca (「文字[もじ]が 見[み]やすい Aに します」).",
            explain: "Dialog ini memadukan seluruh poin Bab 44:「持[も]ちやすい / 押[お]しにくい / 見[み]やすい」(mudah/sulit),「小[ちい]さすぎる」(terlalu kecil), dan keputusan「Aに します」.",
            optionExplains: [
              "A (Benar): Tepat sesuai alasan langsung pria「母[はは]は 目[め]が 悪[わる]いから、文字[もじ]が 見[み]やすい Aに します」.",
              "B (Salah): Ciri ringan dan mudah dibawa adalah keunggulan model B, bukan A.",
              "C (Salah): Tombol model B justru terlalu kecil dan sulit ditekan.",
              "D (Salah): Harga tidak dibahas dalam percakapan."
            ]
          },
          {
            id: "ch44_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di kantor, dua rekan kerja meninjau salinan slide presentasi sebelum rapat besar besok.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "この 発表[はっぴょう]の スライド、とても よく できて いますが、少[すこ]し 直[なお]しませんか。",
                id: "Slide presentasi ini sudah dibuat sangat bagus, tapi bagaimana kalau kita perbaiki sedikit?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、どこが 悪[わる]いですか。",
                id: "Ya, bagian mana yang kurang baik?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "部屋[へや]が 広[ひろ]いので、字[じ]が 小[ちい]さすぎて 後[うし]ろから 見[み]にくいと 思[おも]います。もう 少[すこ]し 字[じ]を 大[おお]きく しましょう。",
                id: "Karena ruangannya luas, hurufnya terlalu kecil sehingga menurut saya sulit dilihat dari belakang. Mari perbesar hurufnya sedikit lagi."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わかりました。あと、説明[せつめい]の 時間[じかん]も 長[なが]すぎますから、短[みじか]く しますね。",
                id: "Mengerti. Lalu, waktu penjelasannya juga terlalu panjang, jadi saya persingkat ya."
              }
            ],
            prompt: "二人[ふたり]は スライドと 説明[せつめい]を どう 変[か]えますか。",
            promptId: "Bagaimana mereka berdua mengubah slide dan penjelasannya?",
            options: [
              "字[じ]を 小[ちい]さく して、説明[せつめい]を 長[なが]く します。",
              "字[じ]を 大[おお]きく して、説明[せつめい]の 時間[じかん]を 短[みじか]く します。",
              "部屋[へや]を 狭[せま]く して、字[じ]を そのままに します。",
              "スライドの 枚数[まいすう]を 多[おお]く して、早[はや]く 話[はな]します。"
            ],
            optionsRomaji: [
              "Ji o chiisaku shite, setsumei o nagaku shimasu.",
              "Ji o ookiku shite, setsumei no jikan o mijikaku shimasu.",
              "Heya o semaku shite, ji o sonomamani shimasu.",
              "Suraido no maisuu o ooku shite, hayaku hanashimasu."
            ],
            optionsId: [
              "Memperkecil huruf dan memperpanjang penjelasan.",
              "Memperbesar huruf dan mempersingkat waktu penjelasan.",
              "Mempersempit ruangan dan membiarkan hurufnya tetap.",
              "Memperbanyak jumlah slide dan berbicara lebih cepat."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena wanita mengusulkan memperbesar huruf (「字[じ]を 大[おお]きく しましょう」) dan pria menyusul untuk mempersingkat waktu penjelasan (「時間[じかん]を 短[みじか]く します」).",
            explain: "Pola perubahan keadaan sengaja memakai「KS-い(く) + します」:「大[おお]きく します」(memperbesar) dan「短[みじか]く します」(mempersingkat).",
            optionExplains: [
              "A (Salah): Keduanya terbalik; huruf sudah terlalu kecil dan penjelasan sudah terlalu panjang.",
              "B (Benar): Merangkum persis kedua perubahan yang disepakati.",
              "C (Salah): Ruangan tidak diubah dan huruf jelas akan diperbesar.",
              "D (Salah): Jumlah slide maupun kecepatan bicara tidak disebut."
            ]
          },
          {
            id: "ch44_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Di salon rambut, penata rambut berkonsultasi dengan pelanggan mengenai seberapa pendek rambutnya akan dipotong.",
            audioLines: [
              {
                speaker: "美容師[びようし]",
                gender: "female",
                slot: 0,
                jp: "きょうは どの ぐらい 切[き]りますか。",
                id: "Hari ini mau dipotong seberapa banyak?"
              },
              {
                speaker: "客[きゃく]",
                gender: "male",
                slot: 1,
                jp: "うーん、あまり 短[みじか]く しないで ください。耳[みみ]が 隠[かく]れる ぐらいの 長[なが]さに して ください。",
                id: "Hmm, tolong jangan dibuat terlalu pendek ya. Tolong buat sepanjang kira-kira menutupi telinga."
              },
              {
                speaker: "美容師[びようし]",
                gender: "female",
                slot: 0,
                jp: "かしこまりました。前[まえ]の 髪[かみ]も 目[め]に かからない 程度[ていど]に 短[みじか]く しましょうか。",
                id: "Baik, mengerti. Apakah rambut depan juga dipendekkan secukupnya agar tidak mengenai mata?"
              },
              {
                speaker: "客[きゃく]",
                gender: "male",
                slot: 1,
                jp: "はい、そう して ください。よろしく お願[ねが]いします。",
                id: "Ya, tolong begitu saja. Mohon bantuannya."
              }
            ],
            prompt: "客[きゃく]の 希望[きぼう]と 合[あ]って いる のは どれですか。",
            promptId: "Manakah yang sesuai dengan keinginan pelanggan?",
            options: [
              "耳[みみ]が 全部[ぜんぶ] 見[み]える くらい とても 短[みじか]く してほしい。",
              "長[なが]さは 全然[ぜんぜん] 変[か]えないで ほしい。",
              "前[まえ]の 髪[かみ]を 目[め]が 隠[かく]れる くらい 長[なが]く してほしい。",
              "短[みじか]すぎない ように、耳[みみ]が 隠[かく]れる 長[なが]さに してほしい。"
            ],
            optionsRomaji: [
              "Mimi ga zenbu mieru kurai totemo mijikaku shite hoshii.",
              "Nagasa wa zenzen kaenaide hoshii.",
              "Mae no kami o me ga kakureru kurai nagaku shite hoshii.",
              "Mijikasuginai youni, mimi ga kakureru nagasa ni shite hoshii."
            ],
            optionsId: [
              "Ingin dipotong sangat pendek sampai telinganya terlihat semua.",
              "Ingin panjangnya sama sekali tidak diubah.",
              "Ingin rambut depannya dibuat panjang sampai menutupi mata.",
              "Ingin agar tidak terlalu pendek, dibuat sepanjang menutupi telinga."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena pelanggan meminta「あまり 短[みじか]く しないで ください。耳[みみ]が 隠[かく]れる ぐらいの 長[なが]さに して ください」.",
            explain: "Perhatikan dua bentuk Bab 44:「KS-く しないで ください」(tolong jangan dibuat...) dan「N + に して ください」(tolong buat menjadi...).",
            optionExplains: [
              "A (Salah): Justru pelanggan melarang memotong terlalu pendek dan minta telinganya masih tertutup.",
              "B (Salah): Ia tetap ingin dipotong, termasuk menyetujui perapian poni.",
              "C (Salah): Poni depan justru dipendekkan agar tidak mengenai mata.",
              "D (Benar): Tepat mencerminkan batas panjang yang diinginkan pelanggan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 44 (Sesi 3): Evaluasi Produk & Pilihan Kontras",
        grammarFocus: "～すぎます / ～やすい・～にくい / ～く・～にします / N にします",
        questions: [
          {
            id: "ch44_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di toko buku, dua mahasiswa membandingkan dua buku kamus kanji yang berbeda.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この 赤[あか]い 辞書[じしょ]、説明[せつめい]が わかりやすくて いいよ。軽[かる]くて 持[も]ちやすいし。",
                id: "Kamus merah ini penjelasannya mudah dipahami dan bagus lho. Ringan dan mudah dibawa pula."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ほんと？でも、字[じ]が 小[ちい]さすぎて 読[よ]みにくいわ。例文[れいぶん]も 少[すく]なすぎるし。",
                id: "Benarkah? Tapi hurufnya terlalu kecil sehingga sulit dibaca. Contoh kalimatnya juga terlalu sedikit."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "じゃあ、隣[となり]の 青[あお]い ほうは どう？これは 例文[れいぶん]が 多[おお]くて 覚[おぼ]えやすいけど、重[おも]すぎて 外[そと]へ 持[も]って 行[い]きにくいよ。",
                id: "Kalau begitu, bagaimana dengan yang biru di sebelahnya? Ini contoh kalimatnya banyak dan mudah diingat, tapi terlalu berat sehingga sulit dibawa keluar lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "わたしは 家[いえ]で 勉強[べんきょう]する から、重[おも]くても 大丈夫[だいじょうぶ]。青[あお]い 辞書[じしょ]に するわ。",
                id: "Saya belajarnya di rumah, jadi meskipun berat tidak masalah. Saya pilih kamus biru saja."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どうして 青[あお]い 辞書[じしょ]に しましたか。",
            promptId: "Mengapa wanita itu memilih kamus biru?",
            options: [
              "軽[かる]くて 外[そと]へ 持[も]ちやすいから",
              "赤[あか]い 辞書[じしょ]より 安[やす]すぎるから",
              "家[いえ]で 勉強[べんきょう]する のに 例文[れいぶん]が 多[おお]くて 覚[おぼ]えやすいから",
              "赤[あか]い 辞書[じしょ]の 字[じ]が 大[おお]きすぎて 読[よ]みにくいから"
            ],
            optionsRomaji: [
              "Karukute soto e mochiyasuikara",
              "Akai jisho yori yasusugirukara",
              "Ie de benkyousuru noni reibun ga ookute oboeyasuikara",
              "Akai jisho no ji ga ookisugite yominikuikara"
            ],
            optionsId: [
              "Karena ringan dan mudah dibawa keluar.",
              "Karena terlalu murah dibanding kamus merah.",
              "Karena untuk belajar di rumah, contoh kalimatnya banyak dan mudah diingat.",
              "Karena huruf kamus merah terlalu besar sehingga sulit dibaca."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena kamus biru memiliki banyak contoh dan mudah diingat (「覚[さ]えやすい」), dan kekurangan beratnya tidak masalah karena ia belajar di rumah.",
            explain: "Jebakan ujian sering menukar kekurangan/kelebihan dua produk: kamus merah (ringan, tapi huruf terlalu kecil & contoh terlalu sedikit), kamus biru (terlalu berat, tapi contoh banyak & mudah diingat).",
            optionExplains: [
              "A (Salah): Ringan dan mudah dibawa adalah ciri kamus merah, bukan kamus biru.",
              "B (Salah): Harga tidak dibandingkan sama sekali.",
              "C (Benar): Tepat merangkum keunggulan kamus biru dan alasan mengapa beratnya tidak menjadi masalah baginya.",
              "D (Salah): Huruf kamus merah terlalu kecil (「小[ちい]さすぎて」), bukan terlalu besar."
            ]
          },
          {
            id: "ch44_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di sebuah kafe, pelayan mencatat pesanan minuman dan camilan dari dua orang tamu.",
            audioLines: [
              {
                speaker: "店[みせ]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ご注文[ちゅうもん]は お決[き]まりですか。コーヒーは ホットと アイスと どちらに なさいますか。",
                id: "Apakah pesanannya sudah ditentukan? Untuk kopinya, Anda memilih panas atau dingin?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ぼくは ホットコーヒーに します。あと、ケーキも 一[ひと]つ お願[ねが]いします。",
                id: "Saya pilih kopi panas. Lalu, tolong kuenya satu juga."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "わたしは アイスコーヒー……あ、待[ま]って。きょうは 少[すこ]し 寒[さむ]いから、やっぱり 温[あたた]かい 紅茶[こうちゃ]に します。",
                id: "Saya es kopi…… eh, tunggu. Hari ini agak dingin, jadi saya ubah ke teh hitam hangat saja deh."
              },
              {
                speaker: "店[みせ]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "かしこまりました。紅茶[こうちゃ]ですね。すぐ お持[も]ち します。",
                id: "Baik, mengerti. Teh hitam hangat ya. Segera saya bawakan."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 結局[けっきょく] 何[なに]を 注文[ちゅうもん]しましたか。",
            promptId: "Pada akhirnya, apa yang dipesan oleh wanita itu?",
            options: [
              "アイスコーヒー",
              "温[あたた]かい 紅茶[こうちゃ]",
              "ホットコーヒーと ケーキ",
              "アイスティーと ケーキ"
            ],
            optionsRomaji: [
              "Aisu koohii",
              "Atatakai koucha",
              "Hotto koohii to keeki",
              "Aisu tii to keeki"
            ],
            optionsId: [
              "Es kopi",
              "Teh hitam hangat",
              "Kopi panas dan kue",
              "Es teh dan kue"
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena wanita sempat menyebut es kopi lalu meralat dengan「やっぱり 温[あたた]かい 紅茶[こうちゃ]に します」.",
            explain: "Dalam soal pemesanan makanan, waspadai kata「やっぱり」(setelah dipikir lagi / berubah pikiran) yang membatalkan pilihan awal (es kopi) dan mengunci pilihan akhir.",
            optionExplains: [
              "A (Salah): Es kopi adalah pilihan awal sebelum ia sadar cuaca agak dingin dan mengubah pesanannya.",
              "B (Benar): Pilihan akhir yang dikonfirmasi ulang oleh pelayan (「紅茶[こうちゃ]ですね」).",
              "C (Salah): Kopi panas dan kue adalah pesanan si pria.",
              "D (Salah): Ia memilih teh hangat, bukan es teh, dan tidak memesan kue."
            ]
          },
          {
            id: "ch44_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di ruang pemeriksaan klinik, dokter menasihati pasien yang sering begadang bekerja.",
            audioLines: [
              {
                speaker: "医者[いしゃ]",
                gender: "male",
                slot: 0,
                jp: "最近[さいきん] とても 疲[つか]れて いる ようですね。夜[よる] 遅[おそ]くまで 働[はたら]きすぎない ほうが いいですよ。",
                id: "Akhir-akhir ini Anda tampak sangat lelah ya. Sebaiknya jangan bekerja terlalu berlebihan sampai larut malam lho."
              }
            ],
            prompt: "患者[かんじゃ]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan pasien?",
            options: [
              "はい、気[き]を つけます。きょうから 早[はや]く 寝[ね]るように します。",
              "いいえ、もっと 働[はたら]きすぎた ほうが いいですか。",
              "はい、お薬[くすり]が 飲[の]みにくくて 困[こま]りました。",
              "すみません、もう 遅[おそ]く して しまいました。"
            ],
            optionsRomaji: [
              "Hai, ki o tsukemasu. Kyou kara hayaku neru youni shimasu.",
              "Iie, motto hatarakisugita hou ga iidesuka.",
              "Hai, okusuri ga nominikukute komarimashita.",
              "Sumimasen, mou osoku shite shimaimashita."
            ],
            optionsId: [
              "Baik, saya akan berhati-hati. Mulai hari ini saya usahakan tidur lebih cepat.",
              "Tidak, apakah sebaiknya lebih bekerja berlebihan lagi?",
              "Ya, obatnya sulit diminum jadi saya repot.",
              "Maaf, saya sudah membuatnya terlambat."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena menerima nasihat dokter (「働[はたら]きすぎない ほうが いいですよ」) dengan sopan dan berjanji menjaga kesehatan.",
            explain: "Bentuk negatif「V-ない + すぎない」(「働[はたら]きすぎない」) berarti tidak melakukan sesuatu secara berlebihan. Respons yang tepat adalah berterima kasih/berjanji memperbaiki pola istirahat.",
            optionExplains: [
              "A (Benar): Menerima nasihat dokter dengan penuh kesadaran.",
              "B (Salah): Tidak masuk akal menawar untuk lebih bekerja berlebihan.",
              "C (Salah): Belum membahas masalah obat yang sulit diminum.",
              "D (Salah): Tidak nyambung dengan nasihat jam kerja dan istirahat."
            ]
          },
          {
            id: "ch44_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Dua rekan kerja mengobrol tentang setelan jas baru yang baru saja diambil si pria dari penjahit.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "素敵[すてき]な スーツですね。よく 似合[にあ]って いますよ。",
                id: "Jas yang bagus ya. Sangat cocok dipakai oleh Anda lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ありがとうございます。実[じつ]は 最初[さいしょ] ズボンが 長[なが]すぎた ので、店[みせ]で ちょうど いい 長[なが]さに 短[みじか]く して もらったんです。",
                id: "Terima kasih. Sebenarnya awalnya celananya kepanjangan, jadi saya minta dipendekkan di toko agar panjangnya pas."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうなんですか。しわも 少[すく]なそうですね。",
                id: "Begitu ya. Sepertinya kerutannya juga sedikit ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、布[ぬの]が しっかりして いて、アイロンが かけやすい ので とても 気[き]に 入[い]って います。",
                id: "Ya, kainnya kokoh dan mudah disetrika, jadi saya sangat menyukainya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 新[あたら]しい スーツに ついて どう 思[おも]って いますか。",
            promptId: "Bagaimana pendapat pria itu tentang jas barunya?",
            options: [
              "まだ ズボンが 長[なが]すぎて 歩[ある]きにくいと 思[おも]って いる。",
              "アイロンが かけにくくて 困[こま]って いる。",
              "長[なが]さを 短[みじか]く しすぎて 失敗[しっぱい]したと 思[おも]って いる。",
              "長[なが]さも ちょうど よく なり、手入[てい]れも しやすくて 満足[まんぞく]して いる。"
            ],
            optionsRomaji: [
              "Mada zubon ga nagasugite arukinikuito omotte iru.",
              "Airon ga kakenikukute komatte iru.",
              "Nagasa o mijikaku shisugite shippaishitato omotte iru.",
              "Nagasa mo choudo yoku nari, teire mo shiyasukute manzokushite iru."
            ],
            optionsId: [
              "Merasa celananya masih kepanjangan sehingga susah dipakai berjalan.",
              "Merasa repot karena sulit disetrika.",
              "Merasa gagal karena memendekkannya terlalu pendek.",
              "Merasa puas karena panjangnya sudah pas dan perawatannya mudah."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena setelah dipendekkan menjadi ukuran pas (「ちょうど いい 長[なが]さに 短[みじか]く して もらった」) dan mudah disetrika (「アイロンが かけやすい」), ia sangat puas (「気[き]に入[はい]って います」).",
            explain: "Perhatikan perubahan masa lampau vs sekarang: awalnya「長[なが]すぎた」→ diperbaiki dengan「短[みじか]く して もらった」→ hasilnya memuaskan dan「かけやすい」.",
            optionExplains: [
              "A (Salah): Masalah kepanjangan sudah diselesaikan di toko.",
              "B (Salah): Justru ia memuji kainnya mudah disetrika (「かけやすい」), bukan sulit.",
              "C (Salah): Panjangnya menjadi pas (「ちょうど いい 長[なが]さに」), tidak kependekan.",
              "D (Benar): Merangkum seluruh fakta perbaikan ukuran dan kemudahan perawatan dengan akurat."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["45"] = {
    bab: 45,
    title: "聴解[ちょうかい] Bab 45 — Kondisi Kasus (～場合[ばあい]は) & Kontradiksi (～のに)",
    grammarFocus: "～場合[ばあい]は (apabila terjadi kasus) / ～のに (padahal, kecewa/tak terduga)",
    questions: [
      {
        id: "ch45_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di meja resepsionis hotel, seorang tamu menanyakan prosedur jika suatu saat harus membatalkan reservasi.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、予約[よやく]を キャンセルしたい 場合[ばあい]は、どう したら いいですか。",
            id: "Permisi, apabila ingin membatalkan reservasi, apa yang harus saya lakukan?"
          }
        ],
        prompt: "係[かかり]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa yang sebaiknya dikatakan petugas tersebut?",
        options: [
          "キャンセルした のに、来[き]ませんでした。",
          "はい、キャンセルは とても 簡単[かんたん]な 場合[ばあい]です。",
          "三日[みっか] 前[まえ]までに、電話[でんわ]で 連絡[れんらく]して ください。",
          "予約[よやく]を した 場合[ばあい]は、謝[あやま]って ください。"
        ],
        optionsRomaji: [
          "Kyanserushita noni, kimasen deshita.",
          "Hai, kyanseru wa totemo kantanna baai desu.",
          "Mikka maemadeni, denwa de renrakushite kudasai.",
          "Yoyaku o shita baai wa, ayamatte kudasai."
        ],
        optionsId: [
          "Padahal sudah dibatalkan, tetapi tidak datang.",
          "Ya, pembatalan adalah kasus yang sangat mudah.",
          "Silakan hubungi lewat telepon paling lambat tiga hari sebelumnya.",
          "Apabila membuat reservasi, silakan meminta maaf."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C, karena pertanyaan prosedur「～場合[ばあい]は、どう したら いいですか」dijawab dengan instruksi tindakan yang jelas.",
        explain: "Pola「～場合[ばあい]は、～」dipakai untuk menanyakan atau menjelaskan prosedur antisipasi kondisi khusus. Respons petugas harus memberikan langkah konkret yang harus dilakukan tamu.",
        optionExplains: [
          "A (Salah): Memakai「のに」(padahal) dengan makna yang janggal dan tidak menjawab pertanyaan prosedur.",
          "B (Salah): Penggunaan「簡単[かんたん]な 場合[ばあい]です」tidak wajar secara tata bahasa maupun isi jawaban.",
          "C (Benar): Memberikan prosedur pembatalan yang jelas dan sopan (hubungi lewat telepon maksimal 3 hari sebelumnya).",
          "D (Salah): Tidak masuk akal menyuruh tamu meminta maaf hanya karena membuat reservasi."
        ]
      },
      {
        id: "ch45_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Seorang wanita baru saja membeli kamera di toko elektronik dan mendengarkan penjelasan garansi dari petugas toko.",
        audioLines: [
          {
            speaker: "店[みせ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "ありがとう ございます。こちらが 保証書[ほしょうしょ]と 領収書[りょうしゅうしょ]です。",
            id: "Terima kasih banyak. Ini kartu garansi dan kuitansinya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "もし カメラが 壊[こわ]れた 場合[ばあい]は、どう すれば いいですか。",
            id: "Kalau seandainya kameranya rusak, apa yang harus saya lakukan?"
          },
          {
            speaker: "店[みせ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "一年[いちねん] 以内[いない]の 場合[ばあい]は、無料[むりょう]で 直[なお]せます。カメラと 保証書[ほしょうしょ]を 二階[にかい]の 係[かかり]へ 持[も]って 来[き]て ください。",
            id: "Apabila dalam kurun satu tahun, bisa diperbaiki gratis. Silakan bawa kamera dan kartu garansinya ke petugas di lantai dua."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "わかりました。保証書[ほしょうしょ]は 大切[たいせつ]に しまって おきます。",
            id: "Baik, saya mengerti. Kartu garansinya akan saya simpan baik-baik."
          }
        ],
        prompt: "半年[はんとし] 後[ご]に カメラが 壊[こわ]れた 場合[ばあい]、女[おんな]の 人[ひと]は どう しますか。",
        promptId: "Apabila kamera rusak setengah tahun kemudian, apa yang dilakukan wanita itu?",
        options: [
          "新[あたら]しい カメラを 買[か]わなければ なりません。",
          "修理[しゅうり]の お金[かね]を 払[はら]って 直[なお]します。",
          "領収書[りょうしゅうしょ]だけ 持[も]って 一階[いっかい]へ 行[い]きます。",
          "保証書[ほしょうしょ]を 持[も]って 二階[にかい]の 係[かかり]へ 行[い]きます。"
        ],
        optionsRomaji: [
          "Atarashii kamera o kawanakereba narimasen.",
          "Shuuri no okane o haratte naoshimasu.",
          "Ryoushuushodake motte ikkai e ikimasu.",
          "Hoshousho o motte nikai no kakari e ikimasu."
        ],
        optionsId: [
          "Harus membeli kamera baru.",
          "Membayar biaya perbaikan untuk memperbaikinya.",
          "Hanya membawa kuitansi lalu pergi ke lantai satu.",
          "Membawa kartu garansi lalu pergi ke petugas di lantai dua."
        ],
        answer: 3,
        quickAnswer: "Jawabannya D, karena setengah tahun masih dalam masa 1 tahun (「一年[いちねん] 以内[いない]の 場合[ばあい]は」), jadi ia cukup membawa kartu garansi ke petugas di lantai dua.",
        explain: "Perhatikan sambungan Kata Benda +「の 場合[ばあい]は」(「一年[いちねん] 以内[いない]の 場合[ばあい]は」) dan detail syaratnya: dokumen yang diminta adalah kartu garansi (保証書[ほしょうしょ]), bukan kuitansi (領収書[りょうしゅうしょ]), dan lokasinya lantai dua (二階[にかい]).",
        optionExplains: [
          "A (Salah): Kamera masih dalam masa garansi 1 tahun sehingga dapat diperbaiki, tidak perlu beli baru.",
          "B (Salah): Dalam 1 tahun perbaikan tidak dipungut biaya (「無料[むりょう]で 直[なお]せます」).",
          "C (Salah): Salah dokumen dan salah lantai—yang dibutuhkan adalah kartu garansi (保証書[ほしょうしょ]) ke lantai dua (二階[にかい]).",
          "D (Benar): Setengah tahun masih di bawah satu tahun, sehingga ia membawa kartu garansi ke petugas di lantai dua."
        ]
      },
      {
        id: "ch45_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua orang mahasiswa mengobrol pada Sabtu pagi mengenai rencana berkemah akhir pekan.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "おはよう。あれ、今日[きょう]は 山[やま]へ キャンプに 行[い]く 日[ひ]じゃ なかった？",
            id: "Selamat pagi. Lho, bukannya hari ini hari kamu pergi berkemah ke gunung?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "うん、ずっと 楽[たの]しみに して いた のに、台風[たいふう]が 来[き]たから 中止[ちゅうし]に なっちゃったの。",
            id: "Iya, padahal aku sudah menantikannya sejak lama, tapi karena topan datang jadi batal deh."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "えっ、せっかく 道具[どうぐ]も 全部[ぜんぶ] 用意[ようい]した のに、残念[ざんねん]だね。",
            id: "Wah, padahal sudah susah-susah menyiapkan semua peralatannya juga, sayang sekali ya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "本当[ほんとう]に。でも、天気[てんき]だから 仕方[しかた]が ないわ。",
            id: "Benar sekali. Tapi karena soal cuaca, apa boleh buat."
          }
        ],
        prompt: "キャンプは どうして 中止[ちゅうし]に なりましたか。",
        promptId: "Mengapa kegiatan berkemah itu dibatalkan?",
        options: [
          "キャンプの 道具[どうぐ]を 用意[ようい]できなかった から",
          "台風[たいふう]が 来[き]た から",
          "友達[ともだち]が 急[きゅう]に 病気[びょうき]に なった から",
          "女[おんな]の 人[ひと]が 寝坊[ねぼう]した から"
        ],
        optionsRomaji: [
          "Kyanpu no dougu o youidekinakatta kara",
          "Taifuu ga kita kara",
          "Tomodachi ga kyuu ni byouki ni natta kara",
          "Onna no hito ga neboushita kara"
        ],
        optionsId: [
          "Karena tidak bisa menyiapkan peralatan berkemah",
          "Karena angin topan datang",
          "Karena teman tiba-tiba jatuh sakit",
          "Karena wanita itu bangun kesiangan"
        ],
        answer: 1,
        quickAnswer: "Jawabannya B, karena si wanita menjelaskan acara berkemah dibatalkan akibat topan datang (「台風[たいふう]が 来[き]たから 中止[ちゅうし]に なっちゃったの」).",
        explain: "Pola「～のに」di sini menekankan rasa kecewa karena kenyataan bertolak belakang dengan persiapan dan penantian (「楽[たの]しみにしていたのに」「用意[ようい]したのに」), sedangkan alasan pembatalannya ditandai oleh「から」:「台風[たいふう]が 来[き]たから」.",
        optionExplains: [
          "A (Salah): Semua peralatan justru sudah disiapkan (「道具[どうぐ]も 全部[ぜんぶ] 用意[ようい]した のに」).",
          "B (Benar): Penyebab langsung pembatalan adalah datangnya topan (「台風[たいふう]が 来[き]たから」).",
          "C (Salah): Tidak ada penyebutan teman yang sakit.",
          "D (Salah): Si wanita tidak kesiangan; ia sendiri menegaskan bahwa ini karena cuaca (「天気[てんき]だから」)."
        ]
      },
      {
        id: "ch45_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
        situation: "Di ruang istirahat kantor, seorang karyawan pria tampak murung saat diajak bicara oleh rekannya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "山田[やまだ]さん、元気[げんき]が ないですね。どう したんですか。",
            id: "Yamada-san, Anda kelihatan tidak bersemangat ya. Ada apa?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "今度[こんど]の 日曜日[にちようび]、せっかく 休[やす]みな のに、急[きゅう]に 会社[かいしゃ]へ 来[こ]なければ ならなくなったんです。",
            id: "Hari Minggu nanti, padahal akhirnya libur, tapi tiba-tiba saya harus masuk ke kantor."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "えっ、そうなんですか。ご 家族[かぞく]と 出[で]かける 約束[やくそく]が あったんですか。",
            id: "Hah, benarkah? Apakah Anda punya janji pergi keluar bersama keluarga?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、子[こ]どもと 動物園[どうぶつえん]へ 行[い]く つもりだった のに……。今夜[こんや]、子[こ]どもに 謝[あやま]らないと。",
            id: "Iya, padahal berencana pergi ke kebun binatang bersama anak…. Malam ini saya harus minta maaf kepada anak saya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 今[いま]、どんな 気持[きも]ちですか。",
        promptId: "Bagaimana perasaan pria itu saat ini?",
        options: [
          "休[やす]みの 日[ひ]に 仕事[しごと]が 入[はい]って、残念[ざんねん]に 思[おも]って いる。",
          "日曜日[にちようび]に 仕事[しごと]が できて、うれしく 思[おも]って いる。",
          "動物園[どうぶつえん]へ 行[い]ける ので、楽[たの]しみに して いる。",
          "子[こ]どもが 約束[やくそく]を 忘[わす]れた ので、怒[おこ]って いる。"
        ],
        optionsRomaji: [
          "Yasumino hi ni shigoto ga haitte, zannen ni omotte iru.",
          "Nichiyoubi ni shigoto ga dekite, ureshiku omotte iru.",
          "Doubutsuen e ikeru node, tanoshimini shite iru.",
          "Kodomoga yakusoku o wasureta node, okotte iru."
        ],
        optionsId: [
          "Merasa kecewa/menyesal karena ada pekerjaan masuk di hari libur.",
          "Merasa senang karena bisa bekerja pada hari Minggu.",
          "Menantikan dengan gembira karena bisa pergi ke kebun binatang.",
          "Merasa marah karena anaknya melupakan janji."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A, karena ungkapan「せっかく 休[やす]みな のに」dan「行[い]く つもりだった のに……」menyampaikan rasa kecewa mendalam akibat kerja mendadak di hari libur.",
        explain: "Pola Bab 45「N + な のに」(「休[やす]みな のに」) dan「V-た のに」yang dibiarkan menggantung di akhir kalimat (「～のに……」) khas dipakai untuk mengekspresikan kekecewaan atau penyesalan.",
        optionExplains: [
          "A (Benar): Sesuai nuansa「元気[げんき]がない」,「休[やす]みなのに」, dan rencana kebun binatang yang batal sehingga ia harus minta maaf ke anaknya.",
          "B (Salah): Bertolak belakang 180 derajat dengan ekspresi murung dan keluhan「せっかく 休[やす]みなのに」.",
          "C (Salah): Ia justru tidak jadi pergi ke kebun binatang karena mendadak harus ke kantor.",
          "D (Salah): Bukan anaknya yang lupa janji, melainkan ia sendiri yang terpaksa membatalkan janji dan harus meminta maaf."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 45 (Sesi 2): Aturan Darurat Kerja & Ketidaksesuaian",
        grammarFocus: "～場合[ばあい]は (apabila terjadi kasus) / ～のに (padahal, kecewa/tak terduga)",
        questions: [
          {
            id: "ch45_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Dalam pelatihan karyawan baru, staf HRD menanyakan prosedur jika suatu pagi kereta terlambat sehingga karyawan akan terlambat masuk kerja.",
            audioLines: [
              {
                speaker: "先輩[せんぱい]",
                gender: "female",
                slot: 0,
                jp: "電車[でんしゃ]が 遅[おく]れて 会社[かいしゃ]に 遅刻[ちこく]しそうな 場合[ばあい]は、どう しますか。",
                id: "Apabila kereta terlambat sehingga sepertinya akan terlambat masuk perusahaan, apa yang Anda lakukan?"
              }
            ],
            prompt: "新入[しんにゅう]社員[しゃいん]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab karyawan baru itu?",
            options: [
              "会社[かいしゃ]に 着[つ]いて から、だれにも 言[い]わずに 席[せき]に 座[すわ]ります。",
              "すぐ 会社[かいしゃ]に 電話[でんわ]を かけて、遅[おく]れる ことを 連絡[れんらく]します。",
              "遅刻[ちこく]しそうな のに、家[いえ]で ゆっくり 朝[あさ]ごはんを 食[た]べます。",
              "電車[でんしゃ]を 降[お]りて、そのまま 家[いえ]へ 帰[かえ]ります。"
            ],
            optionsRomaji: [
              "Kaisha ni tsuite kara, darenimo iwazuni seki ni suwarimasu.",
              "Sugu kaisha ni denwa o kakete, okureru koto o renrakushimasu.",
              "Chikokushisouna noni, ie de yukkuri asagohan o tabemasu.",
              "Densha o orite, sonomama ie e kaerimasu."
            ],
            optionsId: [
              "Setelah tiba di kantor, duduk di kursi tanpa bilang kepada siapa pun.",
              "Segera menelepon perusahaan untuk mengabari bahwa saya akan terlambat.",
              "Padahal hampir terlambat, makan sarapan santai di rumah.",
              "Turun dari kereta lalu langsung pulang ke rumah."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena etika kerja di Jepang bila terjadi kondisi darurat keterlambatan (「遅刻[ちこく]しそうな 場合[ばあい]は」) adalah segera menelepon kantor untuk melapor.",
            explain: "Pola「～場合[ばあい]は」dipakai untuk skenario atau kondisi khusus yang mungkin terjadi beserta prosedur penanganannya.",
            optionExplains: [
              "A (Salah): Tidak melapor sama sekali melanggar aturan kerja.",
              "B (Benar): Prosedur resmi dan sopan ketika akan terlambat masuk kerja.",
              "C (Salah): Memakai「のに」yang tidak menjawab prosedur kerja dan bersikap santai saat terlambat tidak pantas.",
              "D (Salah): Pulang ke rumah tanpa izin jelas bukan jawaban yang benar."
            ]
          },
          {
            id: "ch45_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Petugas keamanan gedung menjelaskan prosedur evakuasi jika terjadi gempa bumi saat jam kerja.",
            audioLines: [
              {
                speaker: "係[かかり]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "みなさんに 地震[じしん]の 時[とき]の 避難[ひなん] 方法[ほうほう]を 説明[せつめい]します。",
                id: "Saya akan menjelaskan cara evakuasi saat terjadi gempa bumi kepada semuanya."
              },
              {
                speaker: "係[かかり]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "大[おお]きい 地震[じしん]が 来[き]た 場合[ばあい]は、まず 机[つくえ]の 下[した]に 入[はい]って 頭[あたま]を 守[まも]って ください。",
                id: "Apabila gempa besar datang, pertama-tama masuklah ke bawah meja dan lindungi kepala Anda."
              },
              {
                speaker: "係[かかり]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ゆれが 止[と]まったら、エレベーターは 使[つか]わないで ください。必[かなら]ず 非常[ひじょう]階段[かいだん]で 外[そと]へ 出[で]て、前[まえ]の 公園[こうえん]に 集[あつ]まって ください。",
                id: "Setelah guncangan berhenti, jangan menggunakan lift. Pastikan keluar melalui tangga darurat dan berkumpul di taman depan."
              }
            ],
            prompt: "地震[じしん]が 起[お]きた 場合[ばあい]、まず 最初[さいしょ]に 何[なに]を しなければ なりませんか。",
            promptId: "Apabila terjadi gempa bumi, apa yang harus dilakukan paling pertama?",
            options: [
              "エレベーターに 乗[の]って 一階[いっかい]へ 下[お]ります。",
              "すぐ 荷物[にもつ]を 持[も]って 公園[こうえん]へ 走[はし]ります。",
              "机[つくえ]の 下[した]に 入[はい]って 頭[あたま]を 守[まも]ります。",
              "窓[まど]を 全部[ぜんぶ] 開[あ]けて 階段[かいだん]を 降[お]ります。"
            ],
            optionsRomaji: [
              "Erebeetaa ni notte ikkai e orimasu.",
              "Sugu nimotsu o motte kouen e hashirimasu.",
              "Tsukue no shita ni haitte atama o mamorimasu.",
              "Mado o zenbu akete kaidan o orimasu."
            ],
            optionsId: [
              "Naik lift dan turun ke lantai satu.",
              "Segera membawa barang dan berlari ke taman.",
              "Masuk ke bawah meja dan melindungi kepala.",
              "Membuka semua jendela dan turun lewat tangga."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena instruksi pertama saat gempa datang adalah「まず 机[つくえ]の 下[した]に 入[はい]って 頭[あたま]を 守[まも]って ください」.",
            explain: "Tangkap urutan prosedur dengan kata penanda「まず」(pertama-tama) dan「止[と]まったら」(setelah berhenti). Menggunakan lift dilarang keras.",
            optionExplains: [
              "A (Salah): Penggunaan lift secara tegas dilarang (「エレベーターは 使[つか]わないで ください」).",
              "B (Salah): Berkumpul di taman dilakukan setelah guncangan berhenti dan turun lewat tangga darurat.",
              "C (Benar): Sesuai instruksi langkah pertama saat terjadi gempa besar.",
              "D (Salah): Membuka jendela tidak disebutkan dalam penjelasan ini."
            ]
          },
          {
            id: "ch45_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Pada siang hari musim panas di kantor, dua rekan kerja keheranan karena ruangan terasa panas.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "変[へん]ですね。さっき エアコンを つけた のに、部屋[へや]が ぜんぜん 涼[すず]しく なりませんね。",
                id: "Aneh ya. Padahal tadi sudah menyalakan AC, ruangannya sama sekali tidak jadi sejuk ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ほんとだ。故障[こしょう]かな。ちょっと リモコンを 見[み]て みましょう……あ、これ、温度[おんど]が 二十九度[にじゅうくど]に なって いますよ。",
                id: "Benar juga. Apa rusak ya? Coba lihat remotnya sebentar…… oh, ini suhunya disetel dua puluh sembilan derajat lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "えっ、そんなに 高[たか]かったんですか！それに、あそこの 窓[まど]も 少[すこ]し 開[あ]いて いますね。",
                id: "Eh, setinggi itu?! Selain itu, jendela di sana juga sedikit terbuka ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "本当[ほんとう]だ。じゃあ、窓[まど]を 閉[し]めて、温度[おんど]を 二十五度[にじゅうごど]に 下[さ]げましょう。",
                id: "Benar. Kalau begitu, mari tutup jendela dan turunkan suhunya ke dua puluh lima derajat."
              }
            ],
            prompt: "部屋[へや]が 涼[すず]しく ならなかった 理由[りゆう]は 何[なん]ですか。",
            promptId: "Apa alasan ruangan itu tidak kunjung menjadi sejuk?",
            options: [
              "エアコンの 温度[おんど]が 高[たか]くて、窓[まど]も 開[あ]いて いたから",
              "エアコンが 故障[こしょう]して いて、スイッチが 入[はい]らなかったから",
              "部屋[へや]に 人[ひと]が 多[おお]すぎて、リモコンが 壊[こわ]れて いたから",
              "だれも エアコンの スイッチを つけなかったから"
            ],
            optionsRomaji: [
              "Eakon no ondo ga takakute, mado mo aite itakara",
              "Eakon ga koshoushite ite, suitchi ga hairanakattakara",
              "Heya ni hito ga oosugite, rimokon ga kowarete itakara",
              "Daremo eakon no suitchi o tsukenakattakara"
            ],
            optionsId: [
              "Karena setelan suhu AC tinggi dan jendela juga terbuka.",
              "Karena AC rusak dan sakelarnya tidak mau menyala.",
              "Karena terlalu banyak orang di ruangan dan remotnya rusak.",
              "Karena tidak ada yang menyalakan sakelar AC."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena mereka menemukan suhu AC disetel 29 derajat dan jendela di sudut sedikit terbuka.",
            explain: "Pola「V-た + のに」(「つけた のに」= padahal sudah dinyalakan) menunjukkan hasil yang bertentangan dengan harapan, lalu keduanya menelusuri dua penyebab nyatanya.",
            optionExplains: [
              "A (Benar): Merangkum dua temuan nyata dalam dialog (29 derajat dan jendela terbuka).",
              "B (Salah): Dugaan rusak ternyata keliru karena AC menyala, hanya suhunya tinggi.",
              "C (Salah): Remot berfungsi normal untuk dicek dan diturunkan suhunya.",
              "D (Salah): Wanita itu sudah menyalakan AC sebelumnya (「つけた のに」)."
            ]
          },
          {
            id: "ch45_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Seorang mahasiswa berjalan lesu keluar dari ruang kelas sambil memegang kertas hasil ujian.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "どうしたんですか、元気[げんき]が ありませんね。きょうの テスト、悪[わる]かったんですか。",
                id: "Kenapa, tidak bersemangat sekali ya. Apakah tes hari ini buruk?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ……。きのう カフェにも 行[い]かないで、三時間[さんじかん]も 漢字[かんじ]を 勉強[べんきょう]した のに、テストで ほとんど 忘[わす]れて しまって……。",
                id: "Iya……. Padahal kemarin tidak pergi ke kafe dan belajar kanji sampai tiga jam, di tesnya malah hampir lupa semua……."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "わあ、それは 悔[くや]しいですね。",
                id: "Wah, itu pasti bikin kecewa/kesal sekali ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 気持[きも]ちと 合[あ]って いる のは どれですか。",
            promptId: "Manakah yang paling sesuai dengan perasaan pria itu?",
            options: [
              "三時間[さんじかん]も 勉強[べんきょう]した ので、テストが とても 楽[たの]しかった。",
              "あまり 勉強[べんきょう]しなかった から、点数[てんすう]が 悪[わる]くても 仕[し]方[かた]がないと 思[おも]って いる。",
              "カフェへ 行[い]けなかった ことだけを 怒[おこ]って いる。",
              "一生懸命[いっしょうけんめい] 勉強[べんきょう]した のに 思[おも]い出[だ]せず、とても がっかりして いる。"
            ],
            optionsRomaji: [
              "Sanjikan mo benkyoushita node, tesuto ga totemo tanoshikatta.",
              "Amari benkyoushinakatta kara, tensuu ga warukutemo shikataganaito omotte iru.",
              "Kafe e ikenakatta koto dake o okotte iru.",
              "Isshoukenmei benkyoushita noni omoidasezu, totemo gakkarishite iru."
            ],
            optionsId: [
              "Karena sudah belajar sampai tiga jam, tesnya terasa sangat menyenangkan.",
              "Karena tidak banyak belajar, merasa wajar jika nilainya buruk.",
              "Hanya marah karena tidak jadi pergi ke kafe.",
              "Merasa sangat kecewa karena padahal sudah belajar sungguh-sungguh, tetapi tidak bisa mengingatnya."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena partikel「のに」disertai akhir kalimat yang menggantung mengungkapkan rasa kecewa mendalam atas usaha 3 jam yang tidak membuahkan hasil.",
            explain: "Dalam Bab 45,「のに」sering memuat emosi kaget, kesal, atau kecewa saat kenyataan (lupa di tes) sangat bertolak belakang dengan usaha yang sudah dilakukan.",
            optionExplains: [
              "A (Salah): Ekspresi murung dan keluhannya bertolak belakang dengan perasaan senang.",
              "B (Salah): Justru ia sudah belajar serius selama 3 jam, bukan malas belajar.",
              "C (Salah): Kekecewaannya pada hasil tes yang lupa, bukan soal kafe.",
              "D (Benar): Tepat menangkap nuansa penyesalan dan kekecewaan pada kata「～のに……」."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 45 (Sesi 3): Syarat 場合[ばあい]は & Kontras のに",
        grammarFocus: "N の / V-普通形[ふつうけい] + 場合[ばあい]は / V・A・N な + のに",
        questions: [
          {
            id: "ch45_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di meja agen perjalanan, petugas menjelaskan aturan pembatalan paket wisata kepada pelanggan.",
            audioLines: [
              {
                speaker: "店[みせ]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "旅行[りょこう]を キャンセルする 場合[ばあい]の 決[き]まりを 説明[せつめい]しますね。",
                id: "Saya jelaskan aturan apabila Anda membatalkan perjalanan wisata ya."
              },
              {
                speaker: "店[みせ]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "出発[しゅっぱつ]の 一週間[いっしゅうかん]前[まえ]までなら お金[かね]は かかりません。前日[ぜんじつ]に キャンセルする 場合[ばあい]は、旅行[りょこう]代金[だいきん]の 三割[さんわり] いただきます。",
                id: "Sampai satu minggu sebelum keberangkatan tidak dikenakan biaya. Apabila membatalkan sehari sebelumnya, dikenakan tiga puluh persen dari biaya perjalanan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "もし 当日[とうじつ]、大雨[おおあめ]や 台風[たいふう]で バスが 出[で]ない 場合[ばあい]は どう なりますか。",
                id: "Kalau pada hari-H bus tidak berangkat karena hujan deras atau topan, bagaimana jadinya?"
              },
              {
                speaker: "店[みせ]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "天気[てんき]が 悪[わる]くて こちらから ツアーを 中止[ちゅうし]する 場合[ばあい]は、お金[かね]を 全部[ぜんぶ] お返[かえ]し しますよ。",
                id: "Apabila cuaca buruk sehingga pihak kami membatalkan tur, uang akan kami kembalikan seluruhnya."
              }
            ],
            prompt: "お金[かね]が 全部[ぜんぶ] 戻[もど]って 来[く]る のは どんな 場合[ばあい]ですか。",
            promptId: "Dalam kondisi apakah seluruh uang kembali penuh?",
            options: [
              "お客[きゃく]さんが 寝坊[ねぼう]して 当日[とうじつ] 来[こ]られなかった 場合[ばあい]",
              "お客[きゃく]さんが 前日[ぜんじつ]に 自分[じぶん]の 都合[つごう]で キャンセルした 場合[ばあい]",
              "大雨[おおあめ]などで 店[みせ]の ほうから ツアーを 中止[ちゅうし]した 場合[ばあい]",
              "出発[しゅっぱつ]の 一週間[いっしゅうかん]前[まえ]に 旅行[りょこう]を 申[もう]し込[こ]んだ 場合[ばあい]"
            ],
            optionsRomaji: [
              "Okyakusan ga neboushite toujitsu korarenakatta baai",
              "Okyakusan ga zenjitsu ni jibun no tsugou de kyanserushita baai",
              "Ooame nadode mise no hou kara tsuaa o chuushishita baai",
              "Shuppatsu no isshuukan mae ni ryokou o moushikonda baai"
            ],
            optionsId: [
              "Apabila pelanggan kesiangan dan tidak bisa datang pada hari-H.",
              "Apabila pelanggan membatalkan sehari sebelumnya karena urusan pribadi.",
              "Apabila pihak agen membatalkan tur karena hujan deras atau cuaca buruk.",
              "Apabila mendaftar perjalanan satu minggu sebelum keberangkatan."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C, karena petugas menyatakan jika tur dibatalkan oleh pihak agen akibat cuaca buruk (「こちらから ツアーを 中止[ちゅうし]する 場合[ばあい]は」), uang kembali penuh.",
            explain: "Perhatikan tiga skenario「場合[ばあい]は」dalam dialog: 1 minggu sebelumnya (gratis), 1 hari sebelumnya (kena 30%), dan pembatalan oleh pihak agen karena cuaca buruk (kembali 100%).",
            optionExplains: [
              "A (Salah): Kesiangan bukan pembatalan akibat cuaca dari pihak agen.",
              "B (Salah): Pembatalan satu hari sebelumnya tetap dipotong 30% (三割[さんわり]).",
              "C (Benar): Tepat sesuai syarat「天気[てんき]が 悪[わる]くて こちらから ツアーを 中止[ちゅうし]する 場合[ばあい]は」.",
              "D (Salah): Mendaftar 1 minggu sebelumnya bukan kondisi pembatalan pengembalian dana."
            ]
          },
          {
            id: "ch45_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di ruang tamu pada Minggu pagi, istri bingung melihat suaminya masih santai membaca koran sebelum pergi ke pesta pernikahan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ねえ、もう すぐ 十時[じゅうじ]なのに、まだ 準備[じゅんび]しないの？結婚式[けっこんしき]は 十一時[じゅういちじ]から でしょう。",
                id: "Hei, padahal sebentar lagi jam sepuluh, kamu masih belum bersiap-siap? Pesta pernikahannya mulai jam sebelas kan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "あ、言[い]い忘[わす]れた けど、さっき 田中[たなか]くんから メールが 来[き]て、十二時[じゅうにじ]からに 変[か]わったんだよ。",
                id: "Oh, aku lupa bilang, tadi ada email masuk dari Tanaka, waktunya berubah jadi mulai jam dua belas lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "なんだ、そうだったの！じゃあ、まだ 一時間[いちじかん] 余裕[よゆう]が あるわね。",
                id: "Oalah, begitu toh! Kalau begitu, masih ada waktu luang satu jam lagi ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "うん。もし また 連絡[れんらく]が 来[き]た 場合[ばあい]は すぐ 教[おし]える から、先[さき]に 十一時半[じゅういちじはん]の タクシーを 呼[よ]んで おいて くれる？",
                id: "Iya. Kalau ada kabar masuk lagi aku langsung beritahu, jadi tolong pesankan taksi untuk jam setengah dua belas dulu ya?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan wanita itu setelah ini?",
            options: [
              "田中[たなか]さんに 確認[かくにん]の メールを 送[おく]ります。",
              "十時[じゅうじ]の タクシーに 乗[の]って 一人[ひとり]で 先[さき]に 出[で]かけます。",
              "新聞[しんぶん]を 読[よ]みながら 十二時[じゅうにじ]まで 寝[ね]ます。",
              "十一時半[じゅういちじはん]の タクシーを 予約[よやく]します。"
            ],
            optionsRomaji: [
              "Tanaka-san ni kakunin no meeru o okurimasu.",
              "Juuji no takushii ni notte hitori de sakini dekakemasu.",
              "Shinbun o yominagara juuniji made nemasu.",
              "Juuichijihan no takushii o yoyakushimasu."
            ],
            optionsId: [
              "Mengirim email konfirmasi kepada Tanaka-san.",
              "Naik taksi jam sepuluh dan berangkat duluan sendirian.",
              "Tidur sampai jam dua belas sambil membaca koran.",
              "Memesan taksi untuk pukul setengah dua belas."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D, karena setelah waktu acara diundur ke jam 12, suami meminta istrinya memesan taksi untuk jam 11.30 (「十一時半[じゅういちじはん]の タクシーを 呼[よ]んで おいて くれる？」).",
            explain: "Dialog ini menggabungkan「十時[じゅうじ]なのに」(padahal jam 10 — nada heran),「変[か]わった」(perubahan jadwal), dan「連絡[れんらく]が 来[き]た 場合[ばあい]は」(kondisi antisipasi).",
            optionExplains: [
              "A (Salah): Email perubahan sudah diterima oleh sang suami, tidak perlu mengirim email lagi.",
              "B (Salah): Jam 10 tidak perlu terburu-buru berangkat karena acara diundur ke jam 12.",
              "C (Salah): Jika tidur sampai jam 12 mereka pasti terlambat ke pesta.",
              "D (Benar): Sesuai permintaan langsung di akhir percakapan."
            ]
          },
          {
            id: "ch45_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di depan mesin pencetak kantor, seorang rekan tampak bingung karena dokumen tidak kunjung tercetak.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あれ、紙[かみ]も インクも 入[はい]って いる のに、ぜんぜん 印刷[いんさつ]できませんね。",
                id: "Lho, padahal kertas maupun tintanya sudah terisi, sama sekali tidak bisa mencetak ya."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
            promptId: "Apa yang sebaiknya dikatakan wanita itu?",
            options: [
              "本当[ほんとう]ですね。コードが 外[はず]れて いませんか。ちょっと 見[み]て みましょう。",
              "紙[かみ]が 入[はい]って いない 場合[ばあい]は、すぐ 買[か]いに 行[い]きましょう。",
              "いいえ、もう 印刷[いんさつ]できた のに よかったですね。",
              "インクを 入[い]れなかった から、印刷[いんさつ]できて しまいますね。"
            ],
            optionsRomaji: [
              "Hontoudesune. Koodo ga hazurete imasenka. Chotto mite mimashou.",
              "Kami ga haitte inai baai wa, sugu kaini ikimashou.",
              "Iie, mou insatsudekita noni yokattadesune.",
              "Inku o irenakatta kara, insatsudekite shimaimasune."
            ],
            optionsId: [
              "Benar juga ya. Bukankah kabelnya terlepas? Mari kita coba periksa sebentar.",
              "Apabila kertas tidak terisi, ayo segera pergi membeli.",
              "Tidak, padahal sudah bisa mencetak syukurlah ya.",
              "Karena tidak memasukkan tinta, malah jadi tercetak ya."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A, karena merespons situasi tak terduga「～のに、できない」dengan ikut memeriksa kemungkinan penyebab seperti kabel lepas.",
            explain: "Ungkapan「V-ている のに」dipakai saat benda sudah disiapkan tetapi tidak berfungsi sebagaimana mestinya. Respons wajar adalah mengecek penyebab kerusakan.",
            optionExplains: [
              "A (Benar): Respons paling logis dan membantu untuk masalah printer di kantor.",
              "B (Salah): Pria itu sudah menyatakan kertasnya ada (「紙[かみ]も インクも 入[はい]っている」).",
              "C (Salah): Kalimatnya kontradiktif secara makna dan tata bahasa.",
              "D (Salah): Bertentangan dengan fakta tinta sudah terisi dan printer tidak bisa mencetak."
            ]
          },
          {
            id: "ch45_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん])",
            situation: "Dua sahabat mengobrol setelah keluar dari sebuah restoran terkenal yang ramai di pusat kota.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あのお店[みせ]、テレビで よく 紹介[しょうかい]されて いる ので 楽[たの]しみに して いた のに、ちょっと がっかりしましたね。",
                id: "Toko itu kan sering diperkenalkan di TV jadi saya menantikannya, tapi malah agak kecewa ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "本当[ほんとう]だね。一時間[いちじかん]も 並[なら]んで 入[はい]った のに、味[あじ]は まあまあ だったし、店員[てんいん]も あまり 親切[しんせつ]じゃ なかったね。",
                id: "Benar sekali ya. Padahal masuknya setelah mengantre sampai satu jam, rasanya biasa saja dan pelayannya juga kurang ramah ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ええ、値段[ねだん]も 高[たか]い のに 量[りょう]が 少[すく]なかったです。もう 二度[にど]と 行[い]かないと 思[おも]います。",
                id: "Iya, padahal harganya mahal tapi porsinya sedikit. Rasanya saya tidak akan pergi ke sana lagi."
              }
            ],
            prompt: "二人[ふたり]は この 店[みせ]に ついて どう 思[おも]って いますか。",
            promptId: "Bagaimana pendapat mereka berdua mengenai restoran tersebut?",
            options: [
              "一時間[いちじかん] 並[なら]んだ けれど、安[やす]くて とても おいしかったと 思[おも]って いる。",
              "長[なが]い 時間[じかん] 待[ま]った のに 味[あじ]や サービスが 期待[きたい]はずれで 残念[ざんねん]だったと 思[おも]って いる。",
              "店員[てんいん]が とても 親切[しんせつ]だった から、また 今度[こんど] 行[い]きたいと 思[おも]って いる。",
              "量[りょう]が 多[おお]すぎて 食[た]べきれなかった けれど、テレビどおり 素晴[すば]らしかったと 思[おも]って いる。"
            ],
            optionsRomaji: [
              "Ichijikan naranda keredo, yasukute totemo oishikattato omotte iru.",
              "Nagai jikan matta noni aji ya saabisu ga kitaihazurede zannendattato omotte iru.",
              "Ten'in ga totemo shinsetsudatta kara, mata kondo ikitaito omotte iru.",
              "Ryou ga oosugite tabekirenakatta keredo, terebi doori subarashikattato omotte iru."
            ],
            optionsId: [
              "Meskipun mengantre satu jam, merasa harganya murah dan sangat enak.",
              "Merasa kecewa karena rasa dan pelayanannya di luar ekspektasi padahal sudah menunggu lama.",
              "Ingin pergi lagi lain kali karena pelayannya sangat ramah.",
              "Meskipun porsinya terlalu banyak sampai tidak habis, merasa luar biasa seperti di TV."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B, karena keduanya berkali-kali memakai pola kontras「のに」(「楽[たの]しみにして いた のに」「一時間[いちじかん]も 並[なら]んだ のに」「高[たか]い のに」) untuk menyatakan kekecewaan.",
            explain: "Dalam percakapan evaluatif, pengulangan pola「のに」memperkuat kekecewaan atas kesenjangan besar antara ekspektasi/pengorbanan (antre lama, harga mahal) dan kualitas sebenarnya.",
            optionExplains: [
              "A (Salah): Harganya mahal (「高[たか]いのに」) dan rasanya biasa saja (「まあまあ」).",
              "B (Benar): Merangkum seluruh poin kekecewaan mereka dengan akurat.",
              "C (Salah): Pelayan tidak ramah (「親切[しんせつ]じゃ なかった」) dan wanita tidak mau datang lagi.",
              "D (Salah): Porsinya sedikit (「量[はか]が 少[すこ]なかった」) dan mereka kecewa, bukan puas."
            ]
          }
        ]
      }
    ]
  };
})();
