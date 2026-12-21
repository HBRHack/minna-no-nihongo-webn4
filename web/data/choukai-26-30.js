/* Latihan Menyimak (聴解) N4 — Minna no Nihongo II Edisi 2, Bab 26–30 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["26"] = {
    bab: 26,
    title: "聴解[ちょうかい] Bab 26 — Penjelasan Situasi (～んです), Permintaan Halus & Saran",
    grammarFocus: "～んです / ～んですが、～ていただけませんか / ～たらいいですか",
    questions: [
      {
        id: "ch26_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Seorang pria baru pindah ke apartemen dan bertanya kepada tetangganya tentang tempat membuang sampah.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、ごみを 出[だ]したいんですが、どこに 出[だ]したら いいですか。",
            id: "Permisi, saya ingin membuang sampah, sebaiknya saya buang di mana ya?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban yang tepat dari wanita tersebut?",
        options: [
          "いいえ、まだ ごみは 出[だ]して いません。",
          "あの 建物[たてもの]の 横[よこ]に 出[だ]して ください。",
          "きのう 掃除[そうじ]したんです。",
          "ええ、いつでも 買[か]えますよ。"
        ],
        optionsRomaji: [
          "Iie, mada gomi wa dashite imasen.",
          "Ano tatemono no yoko ni dashite kudasai.",
          "Kinou soujishitan desu.",
          "Ee, itsudemo kaemasuyo."
        ],
        optionsId: [
          "Tidak, saya belum membuang sampahnya.",
          "Silakan buang di samping bangunan itu.",
          "Kemarin saya sudah bersih-bersih.",
          "Ya, kapan saja bisa dibeli kok."
        ],
        answer: 1,
        quickAnswer: "Jawabannya B karena lawan bicara meminta saran tempat membuang sampah dengan 「どこに 出[だ]したら いいですか」, sehingga jawaban yang tepat adalah petunjuk lokasi.",
        explain: "Pola 「～んですが、どこに V-たら いいですか」 dipakai untuk menjelaskan kebutuhan lalu meminta saran atau petunjuk tempat. Respon naturalnya adalah memberi instruksi lokasi yang jelas.",
        optionExplains: [
          "A (Salah): Menyatakan dirinya belum membuang sampah, bukan menjawab pertanyaan lokasi pembuangan.",
          "B (Benar): Memberikan petunjuk tempat secara jelas sesuai pertanyaan 「どこに 出[だ]したら いいですか」.",
          "C (Salah): Menjelaskan bahwa ia bersih-bersih kemarin, tidak menjawab pertanyaan tempat membuang sampah.",
          "D (Salah): Membicarakan membeli barang, tidak nyambung dengan konteks membuang sampah."
        ]
      },
      {
        id: "ch26_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Di kantor, seorang karyawan pria mengalami masalah dengan mesin fotokopi dan meminta bantuan rekan kerjanya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、コピー機[き]が 動[うご]かないんですが、ちょっと 見[み]て いただけませんか。",
            id: "Permisi, mesin fotokopinya tidak mau jalan, bisakah Anda tolong melihatnya sebentar?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "あ、紙[かみ]が なくなったんです。それで、止[と]まって いるんですよ。",
            id: "Oh, kertasnya habis. Karena itu mesinnya berhenti."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうなんですか。これから 資料[しりょう]を 30枚[さんじゅうまい] コピーしたいんですが、紙[かみ]は どこで もらったら いいですか。",
            id: "Begitu ya. Saya ingin memfotokopi materi 30 lembar, sebaiknya saya minta kertas di mana?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "3階[さんがい]の 事務室[じむしつ]に ありますよ。まず、そちらへ 取[と]りに 行[い]って ください。",
            id: "Ada di ruang tata usaha lantai 3. Pertama, silakan pergi mengambilnya ke sana."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は これから まず 何[なに]を しますか。",
        promptId: "Apa yang pertama-tama akan dilakukan pria itu sekarang?",
        options: [
          "コピー機[き]を 修理[しゅうり]します。",
          "資料[しりょう]を 30枚[さんじゅうまい] コピーします。",
          "3階[さんがい]の 事務室[じむしつ]へ 紙[かみ]を 取[と]りに 行[い]きます。",
          "店[みせ]へ 紙[かみ]を 買[か]いに 行[い]きます。"
        ],
        optionsRomaji: [
          "Kopiiki o shuurishimasu.",
          "Shiryou o sanjuumai kopiishimasu.",
          "Sangai no jimushitsu e kami o torini ikimasu.",
          "Mise e kami o kaini ikimasu."
        ],
        optionsId: [
          "Memperbaiki mesin fotokopi.",
          "Memfotokopi materi sebanyak 30 lembar.",
          "Pergi ke ruang tata usaha lantai 3 untuk mengambil kertas.",
          "Pergi ke toko untuk membeli kertas."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C karena sang wanita memberi arahan 「まず、そちらへ 取[と]りに 行[い]って ください」 merujuk ke ruang tata usaha lantai 3.",
        explain: "Pria itu memakai 「～んですが、見[み]て いただけませんか」 untuk meminta tolong dan 「どこで もらったら いいですか」 untuk meminta saran. Petunjuk kunci ada di kalimat terakhir dengan kata 「まず」 (pertama-tama).",
        optionExplains: [
          "A (Salah): Mesin tidak rusak, hanya kehabisan kertas (紙[かみ]が なくなったんです).",
          "B (Salah): Memfotokopi 30 lembar adalah tujuannya, tetapi baru bisa dilakukan setelah mengambil kertas.",
          "C (Benar): Wanita itu secara eksplisit mengarahkan untuk terlebih dahulu mengambil kertas di ruang tata usaha lantai 3.",
          "D (Salah): Kertas tersedia di ruang tata usaha lantai 3, tidak perlu membeli ke toko."
        ]
      },
      {
        id: "ch26_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua rekan kerja sedang mengobrol tentang rencana makan bersama besok malam.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あしたの 夜[よる]、みんなで 食事[しょくじ]に 行[い]くんですが、田中[たなか]さんも いっしょに どうですか。",
            id: "Besok malam kami semua mau pergi makan bersama, bagaimana kalau Pak Tanaka ikut juga?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "あ、すみません。あしたは ちょっと 行[い]けないんです。",
            id: "Oh, maaf. Besok saya agak tidak bisa pergi."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうですか。仕事[しごと]が 忙[いそが]しいんですか。",
            id: "Begitu ya. Apakah pekerjaannya sedang sibuk?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいえ、仕事[しごと]は 暇[ひま]なんですが、じつは 国[くに]から 両親[りょうしん]が 来[く]るんです。空港[くうこう]へ 迎[むか]えに 行[い]くんです。",
            id: "Tidak, pekerjaan sedang senggang, tetapi sebenarnya orang tua saya datang dari kampung halaman. Saya mau menjemput mereka ke bandara."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は どうして 食事[しょくじ]に 行[い]きませんか。",
        promptId: "Mengapa pria tersebut tidak ikut makan bersama?",
        options: [
          "空港[くうこう]へ 両親[りょうしん]を 迎[むか]えに 行[い]くから",
          "あしたは 仕事[しごと]が とても 忙[いそが]しいから",
          "体[からだ]の 調子[ちょうし]が 悪[わる]いから",
          "一人[ひとり]で ゆっくり 休[やす]みたいから"
        ],
        optionsRomaji: [
          "Kuukou e ryoushin o mukaeni ikukara",
          "Ashita wa shigoto ga totemo isogashiikara",
          "Karada no choushi ga waruikara",
          "Hitori de yukkuri yasumitaikara"
        ],
        optionsId: [
          "Karena ia pergi ke bandara menjemput orang tuanya",
          "Karena besok pekerjaannya sangat sibuk",
          "Karena kondisi tubuhnya sedang tidak enak badan",
          "Karena ingin beristirahat santai sendirian"
        ],
        answer: 0,
        quickAnswer: "Jawabannya A karena pria itu menjelaskan alasan sebenarnya dengan 「じつは 国[くに]から 両親[りょうしん]が 来[く]るんです。空港[くうこう]へ 迎[むか]えに 行[い]くんです」.",
        explain: "Waspadai jebakan 「仕事[しごと]が 忙[いそが]しいんですか」 yang langsung disangkal dengan 「いいえ、仕事[しごと]は 暇[ひま]なんですが」. Alasan inti selalu muncul setelah penanda 「じつは」 disertai pola penjelas 「～んです」.",
        optionExplains: [
          "A (Benar): Ia secara jelas menjelaskan alasan sebenarnya bahwa orang tuanya datang dan ia harus menjemput mereka di bandara.",
          "B (Salah): Ia justru menyangkal sibuk bekerja dengan mengatakan 「仕事[しごと]は 暇[ひま]なんですが」.",
          "C (Salah): Tidak ada informasi tentang sakit atau kondisi tubuh yang kurang baik.",
          "D (Salah): Ia tidak berencana istirahat di rumah, melainkan menjemput orang tua."
        ]
      },
      {
        id: "ch26_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
        situation: "Seorang mahasiswa baru di Jepang sedang berbicara dengan petugas asrama saat ia tampak bingung memegang brosur.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "どうしたんですか。何[なに]か 困[こま]って いるんですか。",
            id: "Ada apa? Apakah kamu sedang kesulitan dengan sesuatu?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "はい、まだ 電話[でんわ]が ないんですが、ガス会社[がいしゃ]に 連絡[れんらく]して いただけませんか。",
            id: "Iya, saya belum punya telepon, bisakah Anda tolong menghubungi perusahaan gas untuk saya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ええ、いいですよ。電話番号[でんわばんごう]は わかりますか。",
            id: "Ya, boleh saja. Apakah kamu tahu nomor teleponnya?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 話[はな]し方[かた]に ついて、正[ただ]しい ものは どれですか。",
        promptId: "Manakah pernyataan yang tepat mengenai cara berbicara pria tersebut?",
        options: [
          "自分[じぶん]で 電話[でんわ]を かけたいと 伝[つた]えて いる。",
          "ガス会社[がいしゃ]に 行[い]く 道[みち]を 聞[き]いて いる。",
          "相手[あいて]に 強[つよ]く 命令[めいれい]して いる。",
          "事情[じじょう]を 説明[せつめい]しながら、ていねいに お願[ねが]いして いる。"
        ],
        optionsRomaji: [
          "Jibun de denwa o kaketaito tsutaete iru.",
          "Gasugaisha ni iku michi o kiite iru.",
          "Aite ni tsuyoku meireishite iru.",
          "Jijou o setsumeishinagara, teineini onegaishite iru."
        ],
        optionsId: [
          "Ia menyampaikan bahwa ia ingin menelepon sendiri.",
          "Ia menanyakan jalan menuju perusahaan gas.",
          "Ia sedang memerintah lawan bicara dengan nada tegas.",
          "Ia meminta tolong dengan sopan sambil menjelaskan keadaannya."
        ],
        answer: 3,
        quickAnswer: "Jawabannya D karena pola 「～んですが、～て いただけませんか」 menggabungkan penjelasan latar belakang dengan permintaan yang sangat sopan.",
        explain: "Pola 「[alasan] んですが、～て いただけませんか」 berfungsi memperhalus permintaan kepada atasan, petugas, atau orang yang lebih tua. Mengawali kalimat dengan 「まだ 電話[でんわ]が ないんですが」 membantu lawan bicara memahami alasan permintaan.",
        optionExplains: [
          "A (Salah): Ia belum punya telepon, sehingga meminta bantuan orang lain untuk menghubungi perusahaan gas.",
          "B (Salah): Ia meminta tolong menghubungi lewat telepon, bukan menanyakan arah jalan.",
          "C (Salah): Bentuk 「～て いただけませんか」 adalah bentuk permintaan sopan, bukan perintah tegas.",
          "D (Benar): Gabungan 「～んですが」 (penjelasan situasi) dan 「～て いただけませんか」 (permintaan halus) menunjukkan sopan santun khas Bab 26."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 26 (Sesi 2): Urusan Kantor, Klinik & Kehidupan Harian",
        grammarFocus: "～んです / ～んですが、～ていただけませんか / ～たらいいですか",
        questions: [
          {
            id: "ch26_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang pasien datang ke meja resepsionis klinik karena sakit perut sejak pagi dan meminta petunjuk.",
            audioLines: [
              {
                speaker: "患者[かんじゃ]",
                gender: "male",
                slot: 0,
                jp: "すみません、朝[あさ]から おなかが 痛[いた]いんですが、どう したら いいですか。",
                id: "Permisi, sejak pagi perut saya sakit, sebaiknya saya bagaimana ya?"
              }
            ],
            prompt: "受付[うけつけ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari petugas resepsionis?",
            options: [
              "いいえ、おなかは 痛[いた]く ありません。",
              "こちらの 紙[かみ]に 名前[なまえ]を 書[か]いて、待[ま]って ください。",
              "きのう 病院[びょういん]へ 行[い]ったんです。",
              "ええ、薬[くすり]は とても おいしいですよ。"
            ],
            optionsRomaji: [
              "Iie, onaka wa itaku arimasen.",
              "Kochira no kami ni namae o kaite, matte kudasai.",
              "Kinou byouin e ittan desu.",
              "Ee, kusuri wa totemo oishii desu yo."
            ],
            optionsId: [
              "Tidak, perut saya tidak sakit.",
              "Silakan tulis nama di kertas ini lalu tunggu.",
              "Kemarin saya pergi ke rumah sakit.",
              "Ya, obatnya sangat enak kok."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena pasien bertanya 「どう したら いいですか」 untuk meminta arahan prosedur di klinik.",
            explain: "Pola 「～んですが、どう したら いいですか」 digunakan untuk menjelaskan kondisi terlebih dahulu lalu meminta saran atau instruksi langkah berikutnya.",
            optionExplains: [
              "A (Salah): Justru membicarakan kondisi perut dirinya sendiri, bukan menjawab pasien.",
              "B (Benar): Memberikan instruksi prosedur pendaftaran yang tepat sesuai pertanyaan 「どう したら いいですか」.",
              "C (Salah): Menceritakan pengalaman kemarin ke rumah sakit, tidak menjawab pertanyaan.",
              "D (Salah): Berkomentar tentang rasa obat, tidak nyambung dengan pertanyaan prosedur."
            ]
          },
          {
            id: "ch26_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di kantor, seorang karyawan baru ingin mengirim paket dokumen penting dan bertanya kepada seniornya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "先輩[せんぱい]、大阪[おおさか]の 会社[かいしゃ]へ 大切[たいせつ]な 書類[しょるい]を 送[おく]りたいんですが、どこから 送[おく]ったら いいですか。",
                id: "Senior, saya ingin mengirim dokumen penting ke perusahaan di Osaka, sebaiknya kirim dari mana ya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "郵便局[ゆうびんきょく]が 近[ちか]いですよ。でも、5時[ごじ]に 閉[し]まるんです。",
                id: "Kantor pos dekat kok. Tetapi tutup jam 5."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今[いま] 4時[よじ] 半[はん]ですね。急[いそ]いで 出[だ]した ほうが いいですね。",
                id: "Sekarang jam 4.30 ya. Sebaiknya saya cepat-cepat mengirimkannya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "そうですね。まず 封筒[ふうとう]に 住所[じゅうしょ]を 書[か]いて、それから 郵便局[ゆうびんきょく]へ 持[も]って 行[い]って ください。",
                id: "Benar. Pertama tulis alamat di amplop, setelah itu bawalah ke kantor pos."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから まず 何[なに]を しますか。",
            promptId: "Apa yang pertama-tama akan dilakukan pria itu sekarang?",
            options: [
              "すぐ 郵便局[ゆうびんきょく]へ 走[はし]ります。",
              "大阪[おおさか]の 会社[かいしゃ]へ 電話[でんわ]します。",
              "封筒[ふうとう]に 住所[じゅうしょ]を 書[か]きます。",
              "コンビニで 封筒[ふうとう]を 買[か]います。"
            ],
            optionsRomaji: [
              "Sugu yuubinkyoku e hashirimasu.",
              "Oosaka no kaisha e denwashimasu.",
              "Fuutou ni juusho o kakimasu.",
              "Konbini de fuutou o kaimasu."
            ],
            optionsId: [
              "Langsung berlari ke kantor pos.",
              "Menelepon perusahaan di Osaka.",
              "Menulis alamat pada amplop.",
              "Membeli amplop di minimarket."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena senior menginstruksikan 「まず 封筒[ふうとう]に 住所[じゅうしょ]を 書[か]いて」 sebelum pergi ke kantor pos.",
            explain: "Dalam soal tugas (課題理解[かだいりかい]), perhatikan kata penanda urutan 「まず」 (pertama-tama) dan 「それから」 (setelah itu). Pergi ke kantor pos adalah langkah kedua setelah menulis alamat.",
            optionExplains: [
              "A (Salah): Pergi ke kantor pos dilakukan setelah menulis alamat di amplop.",
              "B (Salah): Tidak ada arahan untuk menelepon perusahaan di Osaka.",
              "C (Benar): Sesuai instruksi eksplisit 「まず 封筒[ふうとう]に 住所[じゅうしょ]を 書[か]いて」.",
              "D (Salah): Tidak disebutkan perlu membeli amplop di minimarket."
            ]
          },
          {
            id: "ch26_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang rekan kerja bertanya kepada Ibu Sato mengapa ia pulang lebih awal hari ini.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう]さん、今日[きょう]は 早[はや]く 帰[かえ]るんですか。かぜを ひいたんですか。",
                id: "Bu Sato, hari ini pulang cepat ya? Apakah sedang masuk angin?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、体[からだ]は 元気[げんき]です。実[じつ]は、市役所[しやくしょ]へ 行[い]かなければ ならないんです。",
                id: "Tidak, badan saya sehat. Sebenarnya saya harus pergi ke kantor balai kota."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。何[なに]か 手続[てつづ]きが あるんですね。",
                id: "Begitu ya. Ada suatu pengurusan administrasi rupanya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、引[ひ]っ越[こ]しの 届[とど]けを 出[だ]すんです。5時[ごじ]までに 行[い]かないと 閉[し]まって しまいますから。",
                id: "Ya, saya mau menyerahkan pemberitahuan pindah rumah. Kalau tidak pergi sebelum jam 5 nanti keburu tutup."
              }
            ],
            prompt: "佐藤[さとう]さんは どうして 今日[きょう] 早[はや]く 帰[かえ]りますか。",
            promptId: "Mengapa Bu Sato pulang lebih awal hari ini?",
            options: [
              "市役所[しやくしょ]で 引[ひ]っ越[こ]しの 手続[てつづ]きを するからです。",
              "かぜを ひいて 熱[ねつ]が あるからです。",
              "今日[きょう] 友達[ともだち]と 引[ひ]っ越[こ]しの 手伝[てつだ]いを するからです。",
              "仕事[しごと]が もう 全部[ぜんぶ] 終[お]わったからです。"
            ],
            optionsRomaji: [
              "Shiyakusho de hikkoshi no tetsuzuki o suru kara desu.",
              "Kaze o hiite netsu ga aru kara desu.",
              "Kyou tomodachi to hikkoshi no tetsudai o suru kara desu.",
              "Shigoto ga mou zenbu owatta kara desu."
            ],
            optionsId: [
              "Karena akan mengurus administrasi pindah rumah di balai kota.",
              "Karena masuk angin dan demam.",
              "Karena hari ini membantu teman pindahan.",
              "Karena semua pekerjaannya sudah selesai."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena Bu Sato menjelaskan dengan 「～んです」 bahwa ia harus menyerahkan laporan pindah rumah di balai kota sebelum jam 5.",
            explain: "Dugaan pria (masuk angin) langsung dibantah dengan 「いいえ、体[からだ]は 元気[げんき]です」, lalu alasan sebenarnya dijelaskan menggunakan 「実[じつ]は、～んです」.",
            optionExplains: [
              "A (Benar): Mengurus pemberitahuan pindah rumah di balai kota sebelum tutup jam 5.",
              "B (Salah): Dugaan masuk angin dibantah sendiri oleh Bu Sato.",
              "C (Salah): Bukan membantu teman pindahan, melainkan mengurus berkas pindah rumahnya sendiri.",
              "D (Salah): Tidak disebutkan bahwa seluruh pekerjaannya sudah selesai."
            ]
          },
          {
            id: "ch26_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Seorang kepala bagian melihat bawahannya memegangi kepala di depan komputer dan menegurnya.",
            audioLines: [
              {
                speaker: "部長[ぶちょう]",
                gender: "male",
                slot: 0,
                jp: "田中[たなか]さん、どう したんですか。何[なに]か 困[こま]って いるんですか。",
                id: "Tanaka, ada apa? Apakah ada sesuatu yang membuatmu kesulitan?"
              },
              {
                speaker: "田中[たなか]",
                gender: "female",
                slot: 1,
                jp: "すみません。パソコンの 調子[ちょうし]が おかしいんです。部長[ぶちょう]、ちょっと 見[み]て いただけませんか。",
                id: "Maaf. Kondisi komputer saya aneh. Pak Kepala Bagian, bisakah Anda tolong melihatnya sebentar?"
              },
              {
                speaker: "部長[ぶちょう]",
                gender: "male",
                slot: 0,
                jp: "いいですよ。どれどれ、見[み]て みましょう。",
                id: "Boleh saja. Coba saya lihat."
              }
            ],
            prompt: "田中[たなか]さんの 「パソコンの 調子[ちょうし]が おかしいんです。見[み]て いただけませんか」は どんな 気持[きも]ちを表[あらわ]して いますか。",
            promptId: "Perasaan atau maksud apa yang disampaikan oleh ucapan Tanaka tersebut?",
            options: [
              "部長[ぶちょう]に パソコンを 買[か]って ほしいと 頼[たの]んで います。",
              "自分[じぶん]の 仕事[しごと]が もう 終[お]わったことを 自慢[じまん]して います。",
              "パソコンを 直[なお]すのが 面倒[めんどう]だから 帰[かえ]りたいと 言[い]って います。",
              "状況[じょうきょう]を 説明[せつめい]してから、丁寧[ていねい]に 助[たす]けを 求[もと]めて います。"
            ],
            optionsRomaji: [
              "Buchou ni pasokon o katte hoshii to tanonde imasu.",
              "Jibun no shigoto ga mou owatta koto o jimanshite imasu.",
              "Pasokon o naosu no ga mendou dakara kaeritai to itte imasu.",
              "Joukyou o setsumeishite kara, teinei ni tasuke o motomete imasu."
            ],
            optionsId: [
              "Meminta kepala bagian untuk membelikannya komputer baru.",
              "Menyombongkan bahwa pekerjaannya sudah selesai.",
              "Mengatakan ingin pulang karena malas memperbaiki komputer.",
              "Menjelaskan situasinya terlebih dahulu lalu meminta bantuan dengan sopan."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D karena pola 「～んです。～て いただけませんか」 menjelaskan masalah yang dialami sebelum mengajukan permintaan sangat sopan kepada atasan.",
            explain: "Saat meminta tolong kepada atasan seperti 部長[ぶちょう], menjelaskan latar belakang masalah dengan 「～んです」 lalu memohon dengan 「～て いただけませんか」 membuat permintaan terdengar wajar dan sangat sopan.",
            optionExplains: [
              "A (Salah): Ia hanya meminta tolong diperiksa sebentar (見[み]て いただけませんか), bukan dibelikan baru.",
              "B (Salah): Tidak ada nada membanggakan pekerjaan yang selesai.",
              "C (Salah): Tidak ada pernyataan ingin pulang atau malas.",
              "D (Benar): Menangkap fungsi utama Bab 26 yaitu menjelaskan situasi lalu meminta bantuan secara halus."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 26 (Sesi 3): Tantangan JLPT N4 — Inferensi & Saran",
        grammarFocus: "～んです / ～んですが、～ていただけませんか / ～たらいいですか",
        questions: [
          {
            id: "ch26_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang mahasiswa asing bertanya kepada temannya tentang tempat belajar bahasa Jepang tambahan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "もっと 日本語[にほんご]の 会話[かいわ]を 練習[れんしゅう]したいんですが、どこで 習[なら]ったら いいですか。",
                id: "Saya ingin lebih banyak berlatih percakapan bahasa Jepang, sebaiknya belajar di mana ya?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "駅[えき]の 前[まえ]の 学校[がっこう]は どうですか。先生[せんせい]が とても 上手[じょうず]ですよ。",
                id: "Bagaimana dengan sekolah di depan stasiun? Gurunya sangat pandai lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あそこは 授業料[じゅぎょうりょう]が ちょっと 高[たか]いんです。安[やす]い ところは ありませんか。",
                id: "Di sana biaya kursusnya agak mahal. Apakah tidak ada tempat yang murah?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "それなら、市[し]の 市民[しみん]センターが いいですよ。水曜日[すいようび]の 夜[よる]に ボランティアの 教室[きょうしつ]が あるんです。無料[むりょう]ですから、まず 見学[けんがく]に 行[い]って みたら どうですか。",
                id: "Kalau begitu, pusat warga kota bagus kok. Rabu malam ada kelas sukarelawan. Karena gratis, bagaimana kalau coba berkunjung untuk melihat dulu?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は どこへ 見学[けんがく]に 行[い]く ことになりそうですか。",
            promptId: "Ke mana kemungkinan besar wanita itu akan pergi melihat kelas?",
            options: [
              "駅[えき]の 前[まえ]の 学校[がっこう]",
              "市[し]の 市民[しみん]センター",
              "大学[だいがく]の 図書館[としょかん]",
              "先生[せんせい]の 家[いえ]"
            ],
            optionsRomaji: [
              "Eki no mae no gakkou",
              "Shi no shimin sentaa",
              "Daigaku no toshokan",
              "Sensei no ie"
            ],
            optionsId: [
              "Sekolah di depan stasiun",
              "Pusat warga kota",
              "Perpustakaan universitas",
              "Rumah guru"
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena sekolah depan stasiun mahal, sehingga pria menyarankan kelas gratis di pusat warga kota.",
            explain: "Perempuan menolak pilihan pertama dengan alasan 「授業料[じゅぎょうりょう]が ちょっと 高[たか]いんです」, lalu menerima alternatif gratis di 市民[しみん]センター yang memiliki kelas sukarelawan pada Rabu malam.",
            optionExplains: [
              "A (Salah): Ditolak karena biaya sekolahnya agak mahal (ちょっと 高[たか]いんです).",
              "B (Benar): Disarankan sebagai tempat belajar gratis yang sesuai dengan kebutuhannya.",
              "C (Salah): Tidak disebut dalam percakapan.",
              "D (Salah): Tidak disebut dalam percakapan."
            ]
          },
          {
            id: "ch26_s3_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua teman membicarakan kamera yang rencananya akan dibeli oleh sang pria kemarin.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あれ、きのう 新[あたら]しい カメラを 買[か]わなかったんですか。高[たか]かったんですか。",
                id: "Lho, kemarin tidak jadi beli kamera baru ya? Apakah mahal?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ううん、値段[ねだん]は 安[やす]かったんですが、持[も]って みたら すごく 重[おも]かったんです。",
                id: "Enggak, harganya sih murah, tetapi waktu dicoba pegang, ternyata sangat berat."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ああ、そうなんですか。旅行[りょこう]に 持[も]って 行[い]くなら、軽[かる]い ほうが いいですね。",
                id: "Oh, begitu ya. Kalau dibawa jalan-jalan, memang lebih baik yang ringan ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ。それで、来週[らいしゅう] ほかの 店[みせ]も 見[み]て みる つもりなんです。",
                id: "Ya. Karena itu, minggu depan saya berencana melihat toko yang lain juga."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は どうして その カメラを 買[か]いませんでしたか。",
            promptId: "Mengapa pria itu tidak membeli kamera tersebut?",
            options: [
              "値段[ねだん]が とても 高[たか]かったからです。",
              "カメラが とても 重[おも]かったからです。",
              "きのう 店[みせ]が 閉[し]まって いたからです。",
              "お金[かね]を 持[も]って 行[い]かなかったからです。"
            ],
            optionsRomaji: [
              "Nedan ga totemo takakatta kara desu.",
              "Kamera ga totemo omokatta kara desu.",
              "Kinou mise ga shimatte ita kara desu.",
              "Okane o motte ikanakatta kara desu."
            ],
            optionsId: [
              "Karena harganya sangat mahal.",
              "Karena kameranya sangat berat.",
              "Karena kemarin tokonya tutup.",
              "Karena tidak membawa uang."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena sang pria menyatakan dengan 「～んです」 bahwa harganya murah, tetapi kameranya sangat berat.",
            explain: "Dalam JLPT, jebakan sering muncul lewat tebakan lawan bicara («高[たか]かったんですか»). Sang pria membantah tebakan harga mahal dan menjelaskan alasan sebenarnya dengan 「すごく 重[おも]かったんです」.",
            optionExplains: [
              "A (Salah): Pria itu menegaskan harganya murah (値段[ねだん]は 安[やす]かったんですが).",
              "B (Benar): Alasan batal membeli adalah karena berat saat dicoba pegang.",
              "C (Salah): Ia masuk ke toko dan sempat memegang kameranya.",
              "D (Salah): Tidak ada keterangan ia lupa membawa uang."
            ]
          },
          {
            id: "ch26_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di perpustakaan, seorang pengunjung ingin meminjam buku tetapi lupa membawa kartu anggota.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、この 本[ほん]を 借[か]りたいんですが、カードを 忘[わす]れて しまったんです。",
                id: "Permisi, saya ingin meminjam buku ini, tapi saya lupa membawa kartu."
              }
            ],
            prompt: "図書館[としょかん]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari petugas perpustakaan?",
            options: [
              "いいえ、その 本[ほん]は 図書館[としょかん]に ありますよ。",
              "じゃ、この 用紙[ようし]に 名前[なまえ]と 電話番号[でんわばんごう]を 書[か]いたら いいですよ。",
              "ええ、カードは とても 便利[べんり]なんです。",
              "すみません、本[ほん]は 読[よ]まなくても いいです。"
            ],
            optionsRomaji: [
              "Iie, sono hon wa toshokan ni arimasu yo.",
              "Ja, kono youshi ni namae to denwabangou o kaitara ii desu yo.",
              "Ee, kaado wa totemo benri nan desu.",
              "Sumimasen, hon wa yomanakute mo ii desu."
            ],
            optionsId: [
              "Tidak, buku itu ada di perpustakaan kok.",
              "Kalau begitu, silakan tulis nama dan nomor telepon di formulir ini saja.",
              "Ya, kartunya memang sangat praktis.",
              "Maaf, bukunya tidak perlu dibaca juga tidak apa-apa."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena petugas memberikan solusi praktis 「～たら いいですよ」 bagi pengunjung yang lupa kartu.",
            explain: "Ketika seseorang menyampaikan kendala menggunakan 「～んですが、～んです」, respon yang tepat adalah menawarkan solusi atau saran dengan 「～たら いいですよ」.",
            optionExplains: [
              "A (Salah): Tidak menjawab masalah lupa membawa kartu untuk meminjam buku.",
              "B (Benar): Memberi solusi langsung agar tetap bisa meminjam buku.",
              "C (Salah): Sekadar memuji kartu, tidak membantu masalah.",
              "D (Salah): Tidak logis dalam situasi peminjaman buku di perpustakaan."
            ]
          },
          {
            id: "ch26_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Seorang teman melihat temannya terus membaca buku catatan di ruang istirahat.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "さっきから ずっと ノートを 見[み]て いますね。あした 試験[しけん]が あるんですか。",
                id: "Dari tadi terus melihat buku catatan ya. Apakah besok ada ujian?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、漢字[かんじ]の テストが あるんです。全部[ぜんぶ] 覚[おぼ]えないと いけないんです。",
                id: "Ya, ada tes Kanji. Saya harus menghafal semuanya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうなんですね。だから 昼[ひる]休[やす]みも 勉強[べんきょう]して いるんですね。",
                id: "Oh begitu ya. Pantas saja waktu istirahat siang pun belajar."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 「だから 昼[ひる]休[やす]みも 勉強[べんきょう]して いるんですね」には どんな ニュアンスが ありますか。",
            promptId: "Nuansa apa yang terkandung dalam ucapan 「だから 昼休[ひるやす]みも 勉強[べんきょう]して いるんですね」?",
            options: [
              "理由[りゆう]を 聞[き]いて 納得[なっとく]したという ニュアンス",
              "昼[ひる]休[やす]みに 勉強[べんきょう]するのを 禁止[きんし]する ニュアンス",
              "相手[あいて]に ノートを 借[か]りたいと 頼[たの]む ニュアンス",
              "試験[しけん]が 簡単[かんたん]だと 笑[わら]う ニュアンス"
            ],
            optionsRomaji: [
              "Riyuu o kiite nattokushita to iu nyuansu",
              "Hiruyasumi ni benkyousuru no o kinshisuru nyuansu",
              "Aite ni nooto o karitai to tanomu nyuansu",
              "Shiken ga kantan da to warau nyuansu"
            ],
            optionsId: [
              "Nuansa bahwa ia baru paham dan mengerti setelah mendengar alasannya",
              "Nuansa melarang belajar saat jam istirahat siang",
              "Nuansa meminta pinjam buku catatan kepada lawan bicara",
              "Nuansa menertawakan bahwa ujiannya mudah"
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena 「そうなんですね。だから ～んですね」 mengekspresikan rasa paham/mengerti setelah mendengar alasan dari lawan bicara.",
            explain: "Bentuk 「～んですね」 di akhir kalimat dipakai pembicara untuk menunjukkan bahwa ia baru saja memahami alasan atau situasi yang sebelumnya membuatnya penasaran.",
            optionExplains: [
              "A (Benar): 「そうなんですね」 dan 「だから ～んですね」 menunjukkan pemahaman baru setelah tahu ada tes Kanji.",
              "B (Salah): Tidak ada larangan belajar, justru rasa maklum.",
              "C (Salah): Ia tidak meminjam catatan.",
              "D (Salah): Tidak ada nada meremehkan ujian."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["27"] = {
    bab: 27,
    title: "聴解[ちょうかい] Bab 27 — Bentuk Potensial (可能形[かのうけい]), 見[み]えます/聞[き]こえます & しか～ない",
    grammarFocus: "可能形[かのうけい] / 見[み]えます・聞[き]こえます / できます / ～しか～ない / は (kontras)",
    questions: [
      {
        id: "ch27_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Seorang wanita menanyakan kemampuan menulis bahasa Jepang milik temannya yang berasal dari luar negeri.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ミラーさんは 漢字[かんじ]が どのぐらい 書[か]けますか。",
            id: "Pak Miller bisa menulis Kanji kira-kira seberapa banyak?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban yang tepat dari pria tersebut?",
        options: [
          "ひらがなしか 書[か]けませんが、漢字[かんじ]は 少[すこ]し 読[よ]めます。",
          "ええ、ここから きれいな 漢字[かんじ]が 見[み]えます。",
          "あした 図書館[としょかん]で 本[ほん]が 借[か]りられます。",
          "いいえ、新[あたら]しい ペンは まだ 買[か]って いません。"
        ],
        optionsRomaji: [
          "Hiraganashika kakemasenga, kanji wa sukoshi yomemasu.",
          "Ee, kokokara kireina kanji ga miemasu.",
          "Ashita toshokan de hon ga kariraremasu.",
          "Iie, atarashii pen wa mada katte imasen."
        ],
        optionsId: [
          "Saya hanya bisa menulis Hiragana, tetapi kalau Kanji bisa membaca sedikit.",
          "Ya, dari sini Kanji yang indah terlihat.",
          "Besok bisa meminjam buku di perpustakaan.",
          "Tidak, saya belum membeli pena baru."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A karena langsung menjawab kemampuan menulis dengan 「ひらがなしか 書[か]けません」 sekaligus mengontraskan kemampuan membaca Kanji memakai partikel 「は」.",
        explain: "Pertanyaan memakai bentuk potensial 「書[か]けますか」 (bisa menulis?). Jawaban A memadukan 「しか + negatif」 (hanya bisa Hiragana) dan partikel kontras 「は」 (membaca Kanji sedikit bisa).",
        optionExplains: [
          "A (Benar): Menjawab pertanyaan kemampuan menulis secara tepat dengan pola 「～しか 書[か]けません」 dan kontras 「漢字[かんじ]は 少[すこ]し 読[よ]めます」.",
          "B (Salah): 「見[み]えます」 berarti terlihat secara alami oleh mata, tidak nyambung dengan pertanyaan kemampuan menulis.",
          "C (Salah): Membicarakan meminjam buku di perpustakaan, di luar topik pertanyaan.",
          "D (Salah): Membicarakan membeli pena, bukan kemampuan menulis Kanji."
        ]
      },
      {
        id: "ch27_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua teman sedang membicarakan rencana berolahraga akhir pekan di pusat olahraga baru dekat stasiun.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "駅[えき]の 近[ちか]くに 新[あたら]しい スポーツセンターが できましたよ。今度[こんど]の 日曜日[にちようび]、行[い]きませんか。",
            id: "Di dekat stasiun baru saja selesai dibangun pusat olahraga baru lho. Minggu ini mau pergi ke sana?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいですね！ そこで 何[なに]が できますか。テニスは できますか。",
            id: "Bagus sekali! Di sana bisa melakukan apa saja? Apakah bisa main tenis?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "テニスは 平日[へいじつ]しか できないんです。でも、プールは 日曜日[にちようび]も 使[つか]えますよ。",
            id: "Tenis hanya bisa dilakukan pada hari kerja. Tapi kolam renangnya hari Minggu juga bisa dipakai kok."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "そうですか。じゃ、日曜日[にちようび]は プールで 泳[およ]ぎましょう。",
            id: "Begitu ya. Kalau begitu, hari Minggu kita berenang di kolam renang saja."
          }
        ],
        prompt: "二人[ふたり]は 今度[こんど]の 日曜日[にちようび]、何[なに]を しますか。",
        promptId: "Apa yang akan mereka berdua lakukan pada hari Minggu ini?",
        options: [
          "スポーツセンターで テニスを します。",
          "駅[えき]の 近[ちか]くで 買[か]い物[もの]を します。",
          "平日[へいじつ]まで 運動[うんどう]を やめます。",
          "新[あたら]しい スポーツセンターで 泳[およ]ぎます。"
        ],
        optionsRomaji: [
          "Supootsusentaa de tenisu o shimasu.",
          "Eki no chikakude kaimono o shimasu.",
          "Heijitsu made undou o yamemasu.",
          "Atarashii supootsusentaa de oyogimasu."
        ],
        optionsId: [
          "Bermain tenis di pusat olahraga.",
          "Berbelanja di dekat stasiun.",
          "Menunda olahraga sampai hari kerja.",
          "Berenang di pusat olahraga baru."
        ],
        answer: 3,
        quickAnswer: "Jawabannya D karena tenis hanya tersedia pada hari kerja (平日[へいじつ]しか できない), sehingga pada hari Minggu mereka sepakat berenang di kolam renang.",
        explain: "Perhatikan dua kata kunci Bab 27: 「できました」 (baru selesai dibangun) dan 「平日[へいじつ]しか できない」 (hanya bisa di hari kerja). Karena mereka pergi hari Minggu, pilihannya jatuh pada kolam renang (プールで 泳[およ]ぎましょう).",
        optionExplains: [
          "A (Salah): Tenis hanya bisa dimainkan pada hari kerja (平日[へいじつ]しか できない), bukan hari Minggu.",
          "B (Salah): Mereka tidak merencanakan kegiatan berbelanja.",
          "C (Salah): Mereka tetap jadi pergi pada hari Minggu, bukan menunda sampai hari kerja.",
          "D (Benar): Di kalimat terakhir pria itu sepakat 「日曜日[にちようび]は プールで 泳[およ]ぎましょう」."
        ]
      },
      {
        id: "ch27_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Seorang pria baru saja pindah apartemen dan menceritakannya kepada teman wanitanya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "新[あたら]しい アパートは どうですか。広[ひろ]いですか。",
            id: "Bagaimana apartemen barunya? Apakah luas?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "部屋[へや]は 少[すこ]し 狭[せま]いんですが、窓[まど]から 山[やま]が よく 見[み]えますよ。",
            id: "Kamarnya memang agak sempit, tapi dari jendela gunung terlihat jelas lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "わあ、いいですね。周[まわ]りは 静[しず]かですか。",
            id: "Wah, asyik ya. Apakah lingkungan sekitarnya tenang?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "昼[ひる]は 静[しず]かですが、夜[よる]は 電車[でんしゃ]の 音[おと]が 聞[き]こえます。",
            id: "Kalau siang tenang, tapi kalau malam suara kereta terdengar."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]の 新[あたら]しい アパートは どうですか。",
        promptId: "Bagaimana kondisi apartemen baru pria tersebut?",
        options: [
          "部屋[へや]が 広[ひろ]くて、窓[まど]から 海[うみ]が 見[み]えます。",
          "窓[まど]から 山[やま]が 見[み]えて、夜[よる]は 電車[でんしゃ]の 音[おと]が 聞[き]こえます。",
          "昼[ひる]も 夜[よる]も ずっと 静[しず]かです。",
          "窓[まど]から 山[やま]は 見[み]えませんが、とても 静[しず]かです。"
        ],
        optionsRomaji: [
          "Heya ga hirokute, mado kara umi ga miemasu.",
          "Mado kara yama ga miete, yoru wa densha no oto ga kikoemasu.",
          "Hiru mo yoru mo zutto shizuka desu.",
          "Mado kara yama wa miemasenga, totemo shizuka desu."
        ],
        optionsId: [
          "Kamarnya luas, dan dari jendela laut terlihat.",
          "Dari jendela gunung terlihat, dan pada malam hari suara kereta terdengar.",
          "Baik siang maupun malam selalu tenang.",
          "Dari jendela gunung tidak terlihat, tetapi sangat tenang."
        ],
        answer: 1,
        quickAnswer: "Jawabannya B karena apartemennya memiliki pemandangan gunung dari jendela (山[やま]が 見[み]えます) dan di malam hari terdengar suara kereta (夜[よる]は 電車[でんしゃ]の 音[おと]が 聞[き]こえます).",
        explain: "Dialog ini menguji 「見[み]えます / 聞[き]こえます」 (terlihat/terdengar secara alami) dan kontras 「昼[ひる]は 静[しず]かですが、夜[よる]は…」. Dengarkan pasangan kondisi siang vs malam secara teliti.",
        optionExplains: [
          "A (Salah): Kamarnya agak sempit (少[すこ]し 狭[せば]い), dan yang terlihat adalah gunung (山[やま]), bukan laut.",
          "B (Benar): Cocok persis dengan 「窓[まど]から 山[やま]が よく 見[み]えます」 dan 「夜[よる]は 電車[でんしゃ]の 音[おと]が 聞[き]こえます」.",
          "C (Salah): Hanya siang hari yang tenang; malam hari terdengar suara kereta.",
          "D (Salah): Berlawanan dengan isi dialog yang justru menyebut gunung terlihat jelas."
        ]
      },
      {
        id: "ch27_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
        situation: "Seorang wanita menanyakan kesan temannya setelah pergi ke konser musik kemarin malam.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "きのうの コンサート、どうでしたか。いい 席[せき]が 買[か]えましたか。",
            id: "Konser kemarin bagaimana? Apakah bisa membeli kursi yang bagus?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "うーん、一番[いちばん] 後[うし]ろの 席[せき]しか 買[か]えませんでした。音[おと]は よく 聞[き]こえましたが、歌手[かしゅ]の 顔[かお]は あまり 見[み]えませんでした。",
            id: "Hmm, saya cuma bisa membeli kursi paling belakang. Suaranya sih terdengar jelas, tapi wajah penyanyinya kurang terlihat."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうだったんですか。それは 少[すこ]し 残念[ざんねん]でしたね。",
            id: "Oh begitu ya. Agak disayangkan ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は コンサートに ついて どう 思[おも]って いますか。",
        promptId: "Bagaimana perasaan pria tersebut mengenai konsernya?",
        options: [
          "音[おと]も 聞[き]こえなくて、全然[ぜんぜん] 楽[たの]しくなかった。",
          "一番[いちばん] 後[うし]ろの 席[せき]が とても 気[き]に 入[い]った。",
          "音[おと]は よく 聞[き]こえたが、顔[かお]が よく 見[み]えず 少[すこ]し 残念[ざんねん]だった。",
          "チケットが 買[か]えなかったので、コンサートに 行[い]けなかった。"
        ],
        optionsRomaji: [
          "Oto mo kikoenakute, zenzen tanoshikunakatta.",
          "Ichiban ushirono seki ga totemo ki ni itta.",
          "Oto wa yoku kikoetaga, kao ga yoku miezu sukoshi zannendatta.",
          "Chiketto ga kaenakattanode, konsaato ni ikenakatta."
        ],
        optionsId: [
          "Suaranya pun tidak terdengar, jadi sama sekali tidak menyenangkan.",
          "Ia sangat menyukai kursi paling belakang itu.",
          "Suaranya terdengar jelas, tetapi agak disayangkan karena wajah penyanyi kurang terlihat.",
          "Ia tidak bisa pergi ke konser karena gagal membeli tiket."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C karena 「一番[いちばん] 後[うし]ろの 席[せき]しか 買[か]えませんでした」 bernuansa kurang puas, lalu dikontraskan bahwa suara terdengar jelas tetapi wajah penyanyi tidak jelas terlihat.",
        explain: "Pola 「～しか～ません」 selalu membawa nuansa 'hanya segitu / kurang memuaskan', diperkuat dengan kontras 「音[おと]は よく 聞[き]こえましたが、顔[かお]は あまり 見[み]えませんでした」.",
        optionExplains: [
          "A (Salah): Pria itu justru mengatakan suaranya terdengar dengan baik (音[おと]は よく 聞[き]こえました).",
          "B (Salah): Penggunaan 「しか 買[か]えませんでした」 menunjukkan keterbatasan dan rasa kecewa, bukan kepuasan.",
          "C (Benar): Menangkap nuansa 「しか～ませんでした」 dan kontras antara suara yang bagus serta pandangan yang kurang jelas.",
          "D (Salah): Ia tetap berhasil membeli tiket dan menonton konser, hanya saja kursinya paling belakang."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 27 (Sesi 2): Kemampuan, Fasilitas & Kondisi Ruang",
        grammarFocus: "可能形[かのうけい] / 見[み]えます・聞[き]こえます / できます / ～しか～ない / は (kontras)",
        questions: [
          {
            id: "ch27_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang karyawan bertanya kepada petugas kantor mengenai jadwal penggunaan ruang rapat hari ini.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、3階[さんがい]の 会議室[かいぎしつ]、今[いま] 使[つか]えますか。",
                id: "Permisi, ruang rapat lantai 3 apakah bisa dipakai sekarang?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari wanita tersebut?",
            options: [
              "いいえ、3時[さんじ]まで 会議[かいぎ]が あるので、3時[さんじ]からしか 使[つか]えません。",
              "はい、きのう 会議室[かいぎしつ]を 掃除[そうじ]しました。",
              "いいえ、3階[さんがい]は とても 広[ひろ]いですよ。",
              "はい、会議室[かいぎしつ]から 山[やま]が よく 聞[き]こえます。"
            ],
            optionsRomaji: [
              "Iie, sanji made kaigi ga aru node, sanji kara shika tsukaemasen.",
              "Hai, kinou kaigishitsu o soujishimashita.",
              "Iie, sangai wa totemo hiroi desu yo.",
              "Hai, kaigishitsu kara yama ga yoku kikoemasu."
            ],
            optionsId: [
              "Tidak, ada rapat sampai jam 3, jadi baru bisa dipakai mulai jam 3 saja.",
              "Ya, kemarin saya sudah membersihkan ruang rapat.",
              "Tidak, lantai 3 sangat luas kok.",
              "Ya, dari ruang rapat gunung terdengar jelas."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena langsung menjawab apakah ruangan bisa dipakai sekarang dengan bentuk potensial 「使[つか]えます / 使[つか]えません」 dan batasan waktu 「3時[じ]からしか」.",
            explain: "Pertanyaan menggunakan bentuk potensial 「使[つか]えますか」 dijawab dengan ketersediaan waktu pemakaian menggunakan 「3時[じ]からしか 使[つか]えません」 (hanya bisa dipakai mulai jam 3).",
            optionExplains: [
              "A (Benar): Menjawab jelas alasan belum bisa dipakai sekarang dan kapan mulai bisa dipakai.",
              "B (Salah): Membicarakan kegiatan bersih-bersih kemarin, tidak menjawab ketersediaan sekarang.",
              "C (Salah): Membicarakan luas ruangan, tidak menjawab pertanyaan 「使[つか]えますか」.",
              "D (Salah): Kalimat tidak logis karena gunung seharusnya 「見[み]えます」 (terlihat), bukan 「聞[き]こえます」."
            ]
          },
          {
            id: "ch27_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Sepasang suami istri sedang melihat brosur untuk memilih kamar apartemen yang akan disewa.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "2つ アパートが ありますよ。駅[えき]の 近[ちか]くの アパートは ペットが 飼[か]えますが、電車[でんしゃ]の 音[おと]が よく 聞[き]こえるそうです。",
                id: "Ada dua apartemen nih. Apartemen dekat stasiun boleh memelihara hewan peliharaan, tapi katanya suara kereta terdengar jelas."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "うーん、静[しず]かな 所[ところ]が いいですね。もう 一[ひと]つの 公園[こうえん]の 近[ちか]くの アパートは どうですか。",
                id: "Hmm, lebih baik tempat yang tenang ya. Bagaimana dengan apartemen satu lagi di dekat taman?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そこは とても 静[しず]かで、窓[まど]から 公園[こうえん]の 木[き]が 見[み]えますよ。でも、1階[いっかい]しか 空[あ]いて いません。",
                id: "Di sana sangat tenang, dan dari jendela terlihat pepohonan taman. Tapi hanya lantai 1 yang kosong."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "1階[いっかい]でも いいですよ。荷物[にもつ]を 運[はこ]ぶのが 楽[らく]ですから。そこに しましょう。",
                id: "Lantai 1 juga tidak apa-apa kok. Soalnya membawa barang lebih mudah. Kita pilih yang itu saja."
              }
            ],
            prompt: "2人[ふたり]は どの 部屋[へや]を 選[えら]びましたか。",
            promptId: "Kamar mana yang dipilih oleh mereka berdua?",
            options: [
              "駅[えき]の 近[ちか]くで ペットが 飼[か]える 部屋[へや]",
              "公園[こうえん]の 近[ちか]くの 2階[にかい]の 部屋[へや]",
              "公園[こうえん]の 近[ちか]くの 1階[いっかい]の 部屋[へや]",
              "電車[でんしゃ]が よく 見[み]える 静[しず]かな 部屋[へや]"
            ],
            optionsRomaji: [
              "Eki no chikaku de petto ga kaeru heya",
              "Kouen no chikaku no nikai no heya",
              "Kouen no chikaku no ikkai no heya",
              "Densha ga yoku mieru shizuka na heya"
            ],
            optionsId: [
              "Kamar dekat stasiun yang boleh memelihara hewan",
              "Kamar lantai 2 dekat taman",
              "Kamar lantai 1 dekat taman",
              "Kamar tenang yang keretanya terlihat jelas"
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena mereka memilih apartemen dekat taman yang tenang meskipun hanya lantai 1 yang kosong.",
            explain: "Perempuan mengutamakan ketenangan (静[しず]かな 所[ところ]が いい), lalu menyetujui kondisi 「1階[かい]しか 空[す]いて いません」 dengan 「そこに しましょう」.",
            optionExplains: [
              "A (Salah): Ditolak karena berisik oleh suara kereta (電車[でんしゃ]の 音[おと]が よく 聞[き]こえる).",
              "B (Salah): Di apartemen dekat taman hanya lantai 1 yang tersedia (1階[かい]しか 空[す]いて いません).",
              "C (Benar): Sesuai kesepakatan akhir pada apartemen tenang dekat taman di lantai 1.",
              "D (Salah): Tidak disebutkan kamar tenang yang melihat kereta."
            ]
          },
          {
            id: "ch27_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang pewawancara menanyakan kemampuan bahasa asing kepada pelamar bernama Suzuki.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "鈴木[すずき]さんは 英語[えいご]が 話[はな]せますか。",
                id: "Apakah Saudara Suzuki bisa berbicara bahasa Inggris?"
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 1,
                jp: "メールや 新聞[しんぶん]を 読[よ]む ことは できますが、話[はな]す ことは あまり できません。",
                id: "Kalau membaca email atau koran saya bisa, tapi kalau berbicara saya kurang bisa."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "そうですか。ほかの 外国語[がいこくご]は どうですか。",
                id: "Begitu ya. Bagaimana dengan bahasa asing lainnya?"
              },
              {
                speaker: "鈴木[すずき]",
                gender: "male",
                slot: 1,
                jp: "中国語[ちゅうごくご]は 少[すこ]し 話[はな]せます。書[か]くのは まだ 難[むずか]しいですが。",
                id: "Bahasa Mandarin saya bisa berbicara sedikit. Meskipun menulisnya masih sulit."
              }
            ],
            prompt: "鈴木[すずき]さんに ついて、正[ただ]しいのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang Saudara Suzuki?",
            options: [
              "英語[えいご]は 読[よ]めませんが、上手[じょうず]に 話[はな]せます。",
              "英語[えいご]は 読[よ]めますが、あまり 話[はな]せません。",
              "中国語[ちゅうごくご]が とても よく 書[か]けます。",
              "外国語[がいこくご]は 一[ひと]つも できません。"
            ],
            optionsRomaji: [
              "Eigo wa yomemasen ga, jouzu ni hanasemasu.",
              "Eigo wa yomemasu ga, amari hanasemasen.",
              "Chuugokugo ga totemo yoku kakemasu.",
              "Gaikokugo wa hitotsu mo dekimasen."
            ],
            optionsId: [
              "Tidak bisa membaca bahasa Inggris, tetapi pandai berbicara.",
              "Bisa membaca bahasa Inggris, tetapi kurang bisa berbicara.",
              "Sangat pandai menulis bahasa Mandarin.",
              "Tidak bisa satu pun bahasa asing."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena Suzuki mengontraskan dengan partikel 「は」 bahwa ia bisa membaca bahasa Inggris tetapi kurang bisa berbicara.",
            explain: "Perhatikan partikel kontras 「は」: 「読[よ]む ことは できますが、話[はな]す ことは あまり できません」 dan untuk Mandarin 「少[すこ]し 話[はな]せます。書[か]くのは まだ 難[むずか]しい」.",
            optionExplains: [
              "A (Salah): Terbalik; ia justru bisa membaca tetapi kurang bisa berbicara.",
              "B (Benar): Sesuai persis dengan keterangan kemampuannya dalam bahasa Inggris.",
              "C (Salah): Menulis bahasa Mandarin masih sulit baginya (書[か]くのは まだ 難[むずか]しい).",
              "D (Salah): Ia bisa membaca bahasa Inggris dan berbicara sedikit bahasa Mandarin."
            ]
          },
          {
            id: "ch27_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Dua teman duduk di kafe pinggir taman yang memiliki jendela besar.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "わあ、この 席[せき]から きれい な 桜[さくら]が よく 見[み]えますね。",
                id: "Wah, dari kursi ini bunga sakura yang indah terlihat jelas ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ほんとうですね。それに、外[そと]から 鳥[とり]の 声[こえ]も 聞[き]こえますよ。",
                id: "Benar sekali. Selain itu, dari luar suara burung juga terdengar lho."
              }
            ],
            prompt: "2人[ふたり]が 使[つか]った 「見[み]えます」と 「聞[き]こえます」は どんな 意味[いみ]ですか。",
            promptId: "Apa makna dari 「見[み]えます」 dan 「聞[き]こえます」 yang digunakan mereka berdua?",
            options: [
              "お金[かね]を 払[はら]って チケットを 買[か]ったという 意味[いみ]",
              "これから 2人[ふたり]で 桜[さくら]を 見[み]に 行[い]くという 予定[よてい]",
              "見[み]ようと 努力[どりょく]しなくても 自然[しぜん]に 目[め]や 耳[みみ]に 入[はい]るという 意味[いみ]",
              "テレビや ラジオの 番組[ばんぐみ]を 楽[たの]しんで いるという 意味[いみ]"
            ],
            optionsRomaji: [
              "Okane o haratte chiketto o katta to iu imi",
              "Korekara futari de sakura o mi ni iku to iu yotei",
              "Miyou to doryoku shinakute mo shizen ni me ya mimi ni hairu to iu imi",
              "Terebi ya rajio no bangumi o tanoshinde iru to iu imi"
            ],
            optionsId: [
              "Makna bahwa mereka membayar uang dan membeli tiket",
              "Rencana mereka berdua untuk pergi melihat sakura nanti",
              "Makna bahwa objek masuk ke mata atau telinga secara alami tanpa berusaha menonton/mendengarkan",
              "Makna bahwa mereka sedang menikmati acara TV dan radio"
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena 「見[み]えます」 dan 「聞[き]こえます」 menyatakan persepsi alami tanpa usaha atau niat sengaja (berbeda dengan 「見[み]られます / 聞[き]けます」).",
            explain: "Dalam Bab 27, 「見[み]えます・聞[き]こえます」 berarti sesuatu tertangkap oleh mata/telinga secara spontan karena kondisi tempat, sedangkan 「見[み]られます・聞[き]けます」 dipakai saat ada kesempatan atau niat menonton/mendengarkan (misalnya film atau musik).",
            optionExplains: [
              "A (Salah): Tidak ada konteks membeli tiket.",
              "B (Salah): Mereka sudah melihat sakura dari kursi kafe saat ini, bukan rencana pergi nanti.",
              "C (Benar): Menjelaskan perbedaan inti 「見[み]えます・聞[き]こえます」 sebagai persepsi visual/auditori alami.",
              "D (Salah): Bukan siaran TV/radio, melainkan sakura dan suara burung asli dari luar."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 27 (Sesi 3): Tantangan JLPT N4 — Potensial & Batasan しか",
        grammarFocus: "可能形[かのうけい] / 見[み]えます・聞[き]こえます / できます / ～しか～ない / は (kontras)",
        questions: [
          {
            id: "ch27_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang pengunjung menelepon museum seni untuk menanyakan jam masuk hari ini (Jumat).",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、今日[きょう] 何時[なんじ]まで 美術館[びじゅつかん]に 入[はい]れますか。",
                id: "Permisi, hari ini sampai jam berapa bisa masuk ke museum seni?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いつもは 平日[へいじつ]なら 5時[ごじ]まで 入[はい]れますが、今日[きょう]は 特別[とくべつ]な 準備[じゅんび]が あるので、4時[よじ]までしか 入[はい]れません。",
                id: "Biasanya kalau hari kerja bisa masuk sampai jam 5, tetapi hari ini ada persiapan khusus sehingga hanya bisa masuk sampai jam 4."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。あした 土曜日[どようび]は 何時[なんじ]までですか。",
                id: "Begitu ya. Kalau besok hari Sabtu sampai jam berapa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "土曜日[どようび]は 夕方[ゆうがた]の 6時[ろくじ]まで 開[あ]いて いますよ。",
                id: "Hari Sabtu buka sampai jam 6 sore kok."
              }
            ],
            prompt: "今日[きょう]、美術館[びじゅつかん]には 何時[なんじ]まで 入[はい]れますか。",
            promptId: "Hari ini bisa masuk ke museum seni sampai jam berapa?",
            options: [
              "3時[さんじ]まで",
              "4時[よじ]まで",
              "5時[ごじ]まで",
              "6時[ろくじ]まで"
            ],
            optionsRomaji: [
              "Sanji made",
              "Yoji made",
              "Goji made",
              "Rokuji made"
            ],
            optionsId: [
              "Sampai jam 3",
              "Sampai jam 4",
              "Sampai jam 5",
              "Sampai jam 6"
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena untuk hari ini terdapat pengecualian persiapan khusus sehingga 「4時[じ]までしか 入[い]れません」.",
            explain: "Soal tipe ujian sering menguji beberapa angka waktu sekaligus: jam 5 (hari kerja biasa), jam 4 (pengecualian hari ini), dan jam 6 (besok Sabtu). Perhatikan 「今日[きょう]は～4時[じ]までしか 入[い]れません」.",
            optionExplains: [
              "A (Salah): Jam 3 tidak disebutkan dalam percakapan.",
              "B (Benar): Jam batas masuk khusus untuk hari ini.",
              "C (Salah): Jam 5 adalah jam masuk hari kerja biasa, tidak berlaku hari ini.",
              "D (Salah): Jam 6 adalah jam buka untuk hari Sabtu besok."
            ]
          },
          {
            id: "ch27_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua teman sedang merencanakan perjalanan liburan singkat akhir minggu ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今度[こんど]の 休[やす]みは 2日[ふつか]しか ありませんね。北海道[ほっかいどう]へ 行[い]けますか。",
                id: "Libur kali ini cuma ada 2 hari ya. Bisakah kita pergi ke Hokkaido?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "さっき 調[しら]べたんですが、飛行機[ひこうき]の 切符[きっぷ]は もう 買[か]えませんでした。全部[ぜんぶ] 売[う]り切[き]れです。",
                id: "Tadi saya cek, tiket pesawat sudah tidak bisa dibeli. Semuanya habis terjual."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "じゃ、近[ちか]い 箱根[はこね]に しましょう。バスでも 電車[でんしゃ]でも 行[い]けますよ。",
                id: "Kalau begitu, kita pilih Hakone yang dekat saja. Bisa pergi naik bus maupun kereta kok."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "日曜日[にちようび]は 道[みち]が 混[こ]みますから、時間[じかん]が 正確[せいかく]な 電車[でんしゃ]で 行[い]きましょう。",
                id: "Hari Minggu jalanan macet, jadi ayo pergi naik kereta yang waktunya tepat."
              }
            ],
            prompt: "2人[ふたり]は 何[なに]で どこへ 行[い]きますか。",
            promptId: "Mereka berdua akan pergi ke mana dan naik apa?",
            options: [
              "飛行機[ひこうき]で 北海道[ほっかいどう]へ 行[い]きます。",
              "バスで 箱根[はこね]へ 行[い]きます。",
              "電車[でんしゃ]で 箱根[はこね]へ 行[い]きます。",
              "車[くるま]で 北海道[ほっかいどう]へ 行[い]きます。"
            ],
            optionsRomaji: [
              "Hikouki de Hokkaidou e ikimasu.",
              "Basu de Hakone e ikimasu.",
              "Densha de Hakone e ikimasu.",
              "Kuruma de Hokkaidou e ikimasu."
            ],
            optionsId: [
              "Pergi ke Hokkaido naik pesawat.",
              "Pergi ke Hakone naik bus.",
              "Pergi ke Hakone naik kereta.",
              "Pergi ke Hokkaido naik mobil."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena tiket pesawat ke Hokkaido tidak bisa dibeli, dan untuk ke Hakone mereka memilih kereta agar terhindar dari macet.",
            explain: "Tujuan Hokkaido gugur karena 「切符[きっぷ]は もう 買[か]えませんでした」, lalu opsi bus ke Hakone gugur karena macet di hari Minggu, sehingga diputuskan naik kereta ke Hakone.",
            optionExplains: [
              "A (Salah): Tiket pesawat habis terjual (もう 買[か]えませんでした).",
              "B (Salah): Bus dihindari karena hari Minggu jalanan macet.",
              "C (Benar): Tujuan dan transportasi akhir yang disepakati berdua.",
              "D (Salah): Tidak ada pembahasan naik mobil ke Hokkaido."
            ]
          },
          {
            id: "ch27_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang mahasiswa bertanya kepada petugas perpustakaan tentang aturan meminjam kamus.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、この 辞書[じしょ]は 家[いえ]へ 持[も]って 帰[かえ]れますか。",
                id: "Permisi, apakah kamus ini bisa dibawa pulang ke rumah?"
              }
            ],
            prompt: "図書館[としょかん]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari petugas perpustakaan?",
            options: [
              "いいえ、辞書[じしょ]は 図書館[としょかん]の 中[なか]でしか 使[つか]えません。",
              "はい、辞書[じしょ]は とても 重[おも]いです。",
              "いいえ、家[いえ]で 辞書[じしょ]を 買[か]いました。",
              "はい、あした 図書館[としょかん]へ 来[こ]られません。"
            ],
            optionsRomaji: [
              "Iie, jisho wa toshokan no naka de shika tsukaemasen.",
              "Hai, jisho wa totemo omoi desu.",
              "Iie, ie de jisho o kaimashita.",
              "Hai, ashita toshokan e kiraremasen."
            ],
            optionsId: [
              "Tidak, kamus hanya bisa dipakai di dalam perpustakaan saja.",
              "Ya, kamusnya sangat berat.",
              "Tidak, saya sudah membeli kamus di rumah.",
              "Ya, besok saya tidak bisa datang ke perpustakaan."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena merespons pertanyaan izin/kemungkinan membawa pulang kamus dengan batasan 「図書館[としょかん]の 中[なか]でしか 使[つか]えません」.",
            explain: "Gabungan partikel tempat 「で」 + 「しか」 + bentuk negatif potensial 「使[つか]えません」 menyatakan pembatasan aturan: hanya boleh digunakan di dalam perpustakaan.",
            optionExplains: [
              "A (Benar): Jawaban aturan yang tepat menggunakan pola 「～でしか ～ません」.",
              "B (Salah): Mengomentari berat kamus tidak menjawab boleh tidaknya dibawa pulang.",
              "C (Salah): Tidak nyambung dengan pertanyaan mahasiswa.",
              "D (Salah): Mengatakan tidak bisa datang besok, tidak relevan."
            ]
          },
          {
            id: "ch27_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Seorang teman mengajak makan siang di restoran mahal, tetapi temannya menolak secara halus.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "駅[えき]の 前[まえ]に 新[あたら]しい イタリア料理[りょうり]の 店[みせ]が できたんですよ。いっしょに 昼[ひる]ごはんを 食[た]べませんか。",
                id: "Di depan stasiun ada restoran Italia baru lho. Mau makan siang bersama?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "すみません、今日[きょう]は 財布[さいふ]の 中[なか]に 500円[ごひゃくえん]しか 入[はい]って いないんです。",
                id: "Maaf, hari ini di dalam dompet saya cuma ada 500 yen."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、そうなんですか。じゃ、また 今度[こんど]に しましょう。",
                id: "Oh, begitu ya. Kalau begitu lain kali saja."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 「500円[ごひゃくえん]しか 入[はい]って いないんです」には どんな ニュアンスが ありますか。",
            promptId: "Nuansa apa yang terkandung dalam ucapan 「500円[えん]しか 入[はい]って いないんです」?",
            options: [
              "500円[ごひゃくえん]も あれば 十分[じゅうぶん] 食[た]べられると 喜[よろこ]んで いる。",
              "お金[かね]が 少[すく]なすぎて、レストランに 行[い]けないと 伝[つた]えて いる。",
              "イタリア料理[りょうり]が 嫌[きら]いだから 断[ことわ]って いる。",
              "500円[ごひゃくえん]で 料理[りょうり]を 作[つく]って ほしいと 頼[たの]んで いる。"
            ],
            optionsRomaji: [
              "Gohyakuen mo areba juubun taberareru to yorokonde iru.",
              "Okane ga sukunasugite, resutoran ni ikenai to tsutaete iru.",
              "Itaria ryouri ga kirai dakara kotowatte iru.",
              "Gohyakuen de ryouri o tsukutte hoshii to tanonde iru."
            ],
            optionsId: [
              "Merasa senang karena 500 yen sudah cukup untuk makan.",
              "Menyampaikan bahwa uangnya terlalu sedikit sehingga tidak bisa ikut ke restoran.",
              "Menolak karena tidak suka masakan Italia.",
              "Meminta dibuatkan masakan seharga 500 yen."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena pola 「500円[えん]しか ～ない」 menegaskan jumlah yang terasa sangat kurang untuk makan di restoran, sekaligus menjadi alasan halus menolak ajakan.",
            explain: "Berbeda dengan 「500円[えん] あります」 yang netral atau 「500円[えん]も あります」 (merasa banyak), 「500円[えん]しか ありません / 入[はい]って いません」 selalu membawa nuansa kurang/tidak cukup.",
            optionExplains: [
              "A (Salah): 「しか～ない」 bernuansa kurang, bukan cukup/senang.",
              "B (Benar): Menggambarkan kekurangan uang secara halus untuk menolak ajakan makan di restoran.",
              "C (Salah): Tidak disebutkan ia tidak menyukai masakan Italia.",
              "D (Salah): Tidak masuk akal."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["28"] = {
    bab: 28,
    title: "聴解[ちょうかい] Bab 28 — Aksi Bersamaan (～ながら), Kebiasaan & Deret Alasan (～し)",
    grammarFocus: "～ながら / ～ています (kebiasaan) / ～し～し / それで",
    questions: [
      {
        id: "ch28_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Seorang wanita mengagumi kebiasaan berolahraga temannya setiap pagi.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "毎朝[まいあさ] 公園[こうえん]を 走[はし]って いるんですか。すごいですね。",
            id: "Kamu setiap pagi lari di taman ya? Hebat sekali."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban yang paling alami dari pria tersebut?",
        options: [
          "いいえ、公園[こうえん]は まだ 閉[し]まって います。",
          "きのう 駅[えき]で 友[とも]だちに 会[あ]いました。",
          "ええ、音楽[おんがく]を 聞[き]きながら 30分[さんじゅっぷん]ぐらい 走[はし]って います。",
          "あしたは 雨[あめ]が 降[ふ]るでしょう。"
        ],
        optionsRomaji: [
          "Iie, kouen wa mada shimatte imasu.",
          "Kinou eki de tomodachini aimashita.",
          "Ee, ongaku o kikinagara sanjuppungurai hashitte imasu.",
          "Ashita wa ame ga furudeshou."
        ],
        optionsId: [
          "Tidak, tamannya masih tutup.",
          "Kemarin saya bertemu teman di stasiun.",
          "Ya, saya berlari sekitar 30 menit sambil mendengarkan musik.",
          "Besok sepertinya akan turun hujan."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C karena menanggapi pertanyaan kebiasaan 「毎朝[まいあさ] 走[はし]って いるんですか」 sekaligus menjelaskan cara melakukannya dengan 「音楽[おんがく]を 聞[き]きながら」.",
        explain: "Bentuk 「～ています」 yang didampingi kata waktu berulang seperti 「毎朝[まいあさ]」 menyatakan kebiasaan rutin. Di dalam V1-ながら V2, aksi utama berada di belakang (走[はし]っています = berlari) sambil melakukan V1 (音楽[おんがく]を 聞[き]きながら).",
        optionExplains: [
          "A (Salah): Tidak menjawab pertanyaan tentang kebiasaan lari setiap pagi.",
          "B (Salah): Menceritakan kejadian kemarin di stasiun, di luar konteks percakapan.",
          "C (Benar): Mengonfirmasi kebiasaan rutinnya sekaligus memberi detail tambahan dengan pola 「～ながら ～ています」.",
          "D (Salah): Hanya menebak cuaca besok tanpa menanggapi komentar lawan bicara."
        ]
      },
      {
        id: "ch28_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua rekan kerja sedang memilih tempat makan siang di sekitar kantor.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "お昼[ひる]、駅[えき]の 前[まえ]の レストランに 行[い]きませんか。料理[りょうり]も おいしいし、値段[ねだん]も 安[やす]いし。",
            id: "Makan siang nanti mau pergi ke restoran depan stasiun? Masakannya enak, harganya juga murah."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "あそこは いつも 込[こ]んで いますよ。今日[きょう]は 午後[ごご] 1時[いちじ]から 会議[かいぎ]が あるんです。それで、時間[じかん]が あまり ないんですよ。",
            id: "Tempat itu selalu ramai lho. Hari ini saya ada rapat mulai jam 1 siang. Karena itu, waktunya tidak banyak."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "じゃあ、銀行[ぎんこう]の 隣[となり]の 喫茶店[きっさてん]は どうですか。静[しず]かだし、サンドイッチも すぐ 出[で]ますよ。",
            id: "Kalau begitu, bagaimana dengan kedai kopi di sebelah bank? Tempatnya tenang, dan roti lapisnya juga cepat keluar."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいですね。コーヒーを 飲[の]みながら 会議[かいぎ]の 話[はなし]も できますね。そこに しましょう。",
            id: "Bagus sekali. Kita juga bisa membicarakan rapat sambil minum kopi. Ayo ke sana saja."
          }
        ],
        prompt: "二人[ふたり]は どこで 昼[ひる]ごはんを 食[た]べますか。",
        promptId: "Di mana mereka berdua akan makan siang?",
        options: [
          "駅[えき]の 前[まえ]の レストラン",
          "銀行[ぎんこう]の 隣[となり]の 喫茶店[きっさてん]",
          "会社[かいしゃ]の 会議室[かいぎしつ]",
          "駅[えき]の 中[なか]の パン屋[や]"
        ],
        optionsRomaji: [
          "Eki no mae no resutoran",
          "Ginkou no tonari no kissaten",
          "Kaisha no kaigishitsu",
          "Eki no naka no pan'ya"
        ],
        optionsId: [
          "Restoran di depan stasiun",
          "Kedai kopi di sebelah bank",
          "Ruang rapat kantor",
          "Toko roti di dalam stasiun"
        ],
        answer: 1,
        quickAnswer: "Jawabannya B karena restoran depan stasiun terlalu ramai padahal mereka tidak punya banyak waktu, sehingga keduanya sepakat memilih kedai kopi di sebelah bank.",
        explain: "Perhatikan alasan bertingkat dengan 「～し、～し」 dan penghubung sebab-akibat 「それで」 (karena ada rapat jam 1, jadi waktunya sempit). Keputusan akhir ditandai oleh 「そこに しましょう」.",
        optionExplains: [
          "A (Salah): Restoran depan stasiun memang enak dan murah, tetapi ditolak karena selalu ramai.",
          "B (Benar): Keduanya sepakat memilih kedai kopi sebelah bank karena tenang, cepat, dan bisa berbincang sambil minum kopi.",
          "C (Salah): Ruang rapat hanya disebut sebagai jadwal kerja jam 1 siang, bukan tempat makan.",
          "D (Salah): Toko roti di dalam stasiun tidak pernah disebut dalam percakapan."
        ]
      },
      {
        id: "ch28_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Seorang wanita menanyakan kebiasaan belajar bahasa Jepang milik rekan kerjanya di rumah.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "山田[やまだ]さんは 毎晩[まいばん]、家[いえ]で 何[なに]を して いますか。",
            id: "Pak Yamada setiap malam melakukan apa di rumah?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "テレビを 見[み]ながら、晩[ばん]ごはんを 食[た]べて います。その あと、いつも 漢字[かんじ]を 練習[れんしゅう]して います。",
            id: "Saya makan malam sambil menonton TV. Setelah itu, saya selalu berlatih Kanji."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "えっ、毎日[まいにち] 勉強[べんきょう]して いるんですか。熱心[ねっしん]ですね。",
            id: "Wah, belajar setiap hari ya? Rajin sekali."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、来月[らいげつ] 試験[しけん]が あるんです。それで、毎晩[まいばん] 1時間[いちじかん] 勉強[べんきょう]して います。",
            id: "Ya, bulan depan ada ujian. Oleh karena itu, setiap malam saya belajar selama 1 jam."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は どうして 毎晩[まいばん] 漢字[かんじ]を 練習[れんしゅう]して いますか。",
        promptId: "Mengapa pria tersebut berlatih Kanji setiap malam?",
        options: [
          "テレビの 番組[ばんぐみ]が おもしろいから",
          "会社[かいしゃ]で 先生[せんせい]に 教[おし]えて もらうから",
          "晩[ばん]ごはんを 作[つく]る 時間[じかん]が ないから",
          "来月[らいげつ] 試験[しけん]が あるから"
        ],
        optionsRomaji: [
          "Terebi no bangumi ga omoshiroikara",
          "Kaisha de sensei ni oshiete moraukara",
          "Bangohan o tsukuru jikan ga naikara",
          "Raigetsu shiken ga arukara"
        ],
        optionsId: [
          "Karena acara TV-nya menarik",
          "Karena akan diajari guru di kantor",
          "Karena tidak ada waktu untuk memasak makan malam",
          "Karena bulan depan ada ujian"
        ],
        answer: 3,
        quickAnswer: "Jawabannya D karena pria itu menjelaskan penyebabnya tepat sebelum penghubung 「それで」: 「来月[らいげつ] 試験[しけん]が あるんです」.",
        explain: "Dalam Bab 28, 「それで」 menghubungkan sebab di kalimat pertama dengan akibat/tindakan di kalimat kedua. Begitu mendengar 「それで」, perhatikan kalimat tepat sebelumnya untuk menemukan alasan utamanya.",
        optionExplains: [
          "A (Salah): Menonton TV hanyalah kegiatan penyerta saat makan malam (テレビを 見[み]ながら), bukan alasan belajar Kanji.",
          "B (Salah): Ia berlatih sendiri di rumah, tidak menyebut diajari guru di kantor.",
          "C (Salah): Tidak ada pembahasan soal tidak sempat memasak makan malam.",
          "D (Benar): Kalimat 「来月[らいげつ] 試験[しけん]が あるんです。それで、毎晩[まいばん] 1時間[じかん] 勉強[べんきょう]して います」 secara langsung menyatakan alasannya."
        ]
      },
      {
        id: "ch28_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
        situation: "Seorang mahasiswa pria menanyakan kabar kerja paruh waktu teman kuliahnya di restoran.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "林[はやし]さん、アルバイトを しながら 大学[だいがく]に 通[かよ]って いるんですね。大変[たいへん]じゃないですか。",
            id: "Hayashi, kamu kuliah sambil kerja paruh waktu ya. Bukankah itu berat?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ううん、レストランの 仕事[しごと]は 楽[たの]しいですよ。店長[てんちょう]も 親切[しんせつ]だし、おいしい 料理[りょうり]も 食[た]べられるし。",
            id: "Nggak kok, kerja di restoran itu menyenangkan lho. Manajernya ramah, dan bisa makan masakan enak juga."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "へえ、いいですね。それで、ずっと 続[つづ]けて いるんですね。",
            id: "Wah, enak sekali ya. Pantas saja kamu terus melanjutkannya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は アルバイトに ついて どう 思[おも]って いますか。",
        promptId: "Bagaimana pendapat wanita tersebut tentang kerja paruh waktunya?",
        options: [
          "いい 点[てん]が いろいろ あって、楽[たの]しいと 思[おも]って いる。",
          "仕事[しごと]が とても 大変[たいへん]なので、すぐ やめたいと 思[おも]って いる。",
          "店長[てんちょう]が 厳[きび]しいので、困[こま]って いる。",
          "大学[だいがく]の 勉強[べんきょう]より アルバイトの ほうが 大事[だいじ]だと 思[おも]って いる。"
        ],
        optionsRomaji: [
          "Ii ten ga iroiro atte, tanoshiito omotte iru.",
          "Shigoto ga totemo taihennanode, sugu yametaito omotte iru.",
          "Tenchou ga kibishiinode, komatte iru.",
          "Daigaku no benkyou yori arubaito no houga daijidato omotte iru."
        ],
        optionsId: [
          "Ia merasa pekerjaannya menyenangkan karena memiliki berbagai hal baik.",
          "Ia ingin segera berhenti karena pekerjaannya sangat berat.",
          "Ia kesulitan karena manajer tokonya galak.",
          "Ia merasa kerja paruh waktu lebih penting daripada kuliah."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A karena deretan 「店長[てんちょう]も 親切[しんせつ]だし、おいしい 料理[りょうり]も 食[た]べられるし」 bernuansa memuji banyak sisi positif yang membuatnya betah.",
        explain: "Pola 「～し、～し」 dengan partikel 「も」 menyiratkan bahwa ada beberapa alasan bagus sekaligus (bahkan masih ada kelebihan lain yang tidak disebutkan). Selain itu, 「アルバイトを しながら 大学[だいがく]に 通[とお]って いる」 menegaskan bahwa kuliah (V2) adalah aktivitas utamanya.",
        optionExplains: [
          "A (Benar): Menangkap dengan tepat nuansa positif dari deretan alasan 「～し、～し」 yang membuat ia menikmati kerjanya.",
          "B (Salah): Ia justru menyangkal bahwa pekerjaannya berat dengan 「ううん、楽[たの]しいですよ」.",
          "C (Salah): Manajernya justru ramah (親切[しんせつ]だし), bukan galak.",
          "D (Salah): Dalam 「アルバイトを しながら 大学[だいがく]に 通[とお]って いる」, aksi utamanya adalah kuliah (V2), bukan kerja paruh waktu."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 28 (Sesi 2): Kebiasaan Harian & Alasan Memilih",
        grammarFocus: "～ながら / ～ています (kebiasaan) / ～し～し / それで",
        questions: [
          {
            id: "ch28_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di ruang istirahat kantor, seorang rekan bertanya tentang kebiasaan mengisi hari libur.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ミラーさんは 休[やす]みの 日[ひ]に いつも 何[なに]を して いますか。",
                id: "Pak Miller pada hari libur biasanya melakukan apa?"
              }
            ],
            prompt: "ミラーさんは 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari Pak Miller?",
            options: [
              "はい、きのう 休[やす]みました。",
              "音楽[おんがく]を 聞[き]きながら 部屋[へや]を 掃除[そうじ]したり、本[ほん]を 読[よ]んだり して います。",
              "いいえ、仕事[しごと]は まだ 終[お]わって いません。",
              "あした 9時[くじ]から 会議[かいぎ]が あります。"
            ],
            optionsRomaji: [
              "Hai, kinou yasumimashita.",
              "Ongaku o kikinagara heya o soujishitari, hon o yondari shite imasu.",
              "Iie, shigoto wa mada owatte imasen.",
              "Ashita kuji kara kaigi ga arimasu."
            ],
            optionsId: [
              "Ya, kemarin saya libur.",
              "Saya biasa bersih-bersih kamar sambil mendengarkan musik, atau membaca buku.",
              "Tidak, pekerjaan saya belum selesai.",
              "Besok ada rapat mulai jam 9."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena menjawab pertanyaan kebiasaan 「いつも 何[なに]を して いますか」 dengan bentuk kebiasaan 「～て います」 dan aksi bersamaan 「～ながら」.",
            explain: "Pertanyaan tentang rutinitas/kebiasaan selalu dijawab dengan bentuk 「V-て います」. Di sini dipadukan dengan 「音楽[おんがく]を 聞[き]きながら」 (sambil mendengarkan musik).",
            optionExplains: [
              "A (Salah): Hanya membicarakan hari libur kemarin, bukan kebiasaan rutin.",
              "B (Benar): Menggambarkan rutinitas hari libur dengan 「～ながら」 dan 「～て います」 secara natural.",
              "C (Salah): Tidak menjawab pertanyaan tentang kebiasaan hari libur.",
              "D (Salah): Membicarakan jadwal rapat besok, tidak nyambung."
            ]
          },
          {
            id: "ch28_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang pria sedang berdiskusi dengan temannya untuk memilih kelas bahasa Jepang yang akan diikuti.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "日本語[にほんご]教室[きょうしつ]に 入[はい]りたいんですが、どの クラスが いいと 思[おも]いますか。",
                id: "Saya ingin masuk kelas bahasa Jepang, menurutmu kelas mana yang bagus?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "朝[あさ]の クラスは 人数[にんずう]が 少[すく]ないですよ。昼[ひる]の クラスは 会話[かいわ]の 練習[れんしゅう]が 多[おお]いです。",
                id: "Kelas pagi jumlah pesertanya sedikit lho. Kelas siang banyak latihan percakapan."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "でも、私[わたし]は 昼間[ひるま] 会社[かいしゃ]で 働[はたら]いて いるんです。夜[よる]の クラスは ありませんか。",
                id: "Tapi siang hari saya bekerja di perusahaan. Apakah tidak ada kelas malam?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ありますよ。駅[えき]から 近[ちか]いし、授業料[じゅぎょうりょう]も 安[やす]いし、会社員[かいしゃいん]に 人気[にんき]が ありますよ。",
                id: "Ada kok. Dekat dari stasiun, biaya kursusnya juga murah, dan populer di kalangan pekerja kantoran."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "それは いいですね。それで、夜[よる]の クラスに 申[もう]し込[こ]みます。",
                id: "Bagus sekali ya. Kalau begitu, saya mendaftar ke kelas malam."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は どの クラスに 申[もう]し込[こ]みますか。",
            promptId: "Kelas manakah yang akan didaftarkan oleh pria tersebut?",
            options: [
              "朝[あさ]の クラス",
              "昼[ひる]の クラス",
              "夜[よる]の クラス",
              "日曜日[にちようび]の クラス"
            ],
            optionsRomaji: [
              "Asa no kurasu",
              "Hiru no kurasu",
              "Yoru no kurasu",
              "Nichiyoubi no kurasu"
            ],
            optionsId: [
              "Kelas pagi",
              "Kelas siang",
              "Kelas malam",
              "Kelas hari Minggu"
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena pria itu bekerja di siang hari dan menyukai kelas malam yang dekat stasiun serta murah (「それで、夜[よる]の クラスに 申[もう]し込[こ]みます」).",
            explain: "Setelah kelas pagi dan siang tidak cocok dengan jam kerjanya, sang wanita menyebutkan dua kelebihan kelas malam dengan 「～し、～し」 lalu pria menyimpulkan keputusannya dengan 「それで」.",
            optionExplains: [
              "A (Salah): Kelas pagi tidak dipilih karena ia bekerja di kantor.",
              "B (Salah): Kelas siang bertabrakan dengan jam kerjanya.",
              "C (Benar): Dipilih karena sesuai jam kerja, dekat stasiun, dan biayanya murah.",
              "D (Salah): Kelas hari Minggu tidak disebutkan dalam dialog."
            ]
          },
          {
            id: "ch28_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang rekan kerja mengagumi kebugaran Pak Santos akhir-akhir ini.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "サントスさん、最近[さいきん] とても 元気[げんき]ですね。何[なに]か 運動[うんどう]して いるんですか。",
                id: "Pak Santos, akhir-akhir ini terlihat sangat bugar ya. Apakah Anda berolahraga sesuatu?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "ええ、毎朝[まいあさ] ラジオを 聞[き]きながら 公園[こうえん]を 走[はし]って いるんです。",
                id: "Ya, setiap pagi saya berlari di taman sambil mendengarkan radio."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すごいですね。毎朝[まいあさ] 続[つづ]けて いるんですか。",
                id: "Hebat ya. Dilakukan terus setiap pagi?"
              },
              {
                speaker: "サントス",
                gender: "male",
                slot: 1,
                jp: "はい。夜[よる]も 11時[じゅういちじ]には 寝[ね]て いますし、朝[あさ]ごはんも しっかり 食[た]べて います。それで、体[からだ]の 調子[ちょうし]が いいんです。",
                id: "Ya. Malamnya juga saya tidur pukul 11, dan sarapan dengan baik. Karena itu kondisi tubuh saya bagus."
              }
            ],
            prompt: "サントスさんは 毎朝[まいあさ] 何[なに]を して いますか。",
            promptId: "Apa yang dilakukan Pak Santos setiap pagi?",
            options: [
              "ラジオを 聞[き]きながら 公園[こうえん]を 走[はし]って います。",
              "テレビを 見[み]ながら 朝[あさ]ごはんを 作[つく]って います。",
              "音楽[おんがく]を 聞[き]きながら 会社[かいしゃ]へ 歩[ある]いて います。",
              "新聞[しんぶん]を 読[よ]みながら コーヒーを 飲[の]んで います。"
            ],
            optionsRomaji: [
              "Rajio o kikinagara kouen o hashitte imasu.",
              "Terebi o minagara asagohan o tsukutte imasu.",
              "Ongaku o kikinagara kaisha e aruite imasu.",
              "Shinbun o yominagara koohii o nonde imasu."
            ],
            optionsId: [
              "Berlari di taman sambil mendengarkan radio.",
              "Membuat sarapan sambil menonton TV.",
              "Berjalan kaki ke kantor sambil mendengarkan musik.",
              "Minum kopi sambil membaca koran."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena Pak Santos mengatakan 「毎朝[まいあさ] ラジオを 聞[き]きながら 公園[こうえん]を 走[はし]って いるんです」.",
            explain: "Dalam struktur 「A しながら B」, kegiatan A (mendengarkan radio) dilakukan bersamaan dengan kegiatan utama B (berlari di taman), dan bentuk 「～て います」 menandakan kebiasaan rutin.",
            optionExplains: [
              "A (Benar): Sesuai persis dengan kebiasaan pagi Pak Santos.",
              "B (Salah): Ia memang sarapan dengan baik, tapi tidak disebut menonton TV sambil memasak.",
              "C (Salah): Tidak disebutkan berjalan ke kantor sambil mendengar musik.",
              "D (Salah): Tidak disebutkan membaca koran sambil minum kopi."
            ]
          },
          {
            id: "ch28_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Seorang teman menegur temannya yang berjalan kaki sambil menatap layar ponsel.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、山本[やまもと]さん！スマホを 見[み]ながら 歩[ある]いて いますね。危[あぶ]ないですよ。",
                id: "Eh, Yamamoto! Kamu berjalan sambil melihat ponsel ya. Berbahaya lho."
              },
              {
                speaker: "山本[やまもと]",
                gender: "male",
                slot: 1,
                jp: "すみません。道[みち]が 分[わ]からなくて、地図[ちず]を 調[しら]べながら 歩[ある]いて いました。",
                id: "Maaf. Saya tidak tahu jalannya, jadi saya berjalan sambil mengecek peta."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "立[た]ち止[ど]まって 見[み]た ほうが いいですよ。",
                id: "Lebih baik berhenti dulu baru dilihat ya."
              }
            ],
            prompt: "「地図[ちず]を 調[しら]べながら 歩[ある]いて いました」について、正[ただ]しいのは どれですか。",
            promptId: "Manakah penjelasan yang tepat mengenai kalimat 「地図[ちず]を 調[しら]べながら 歩[ある]いて いました」?",
            options: [
              "歩[ある]き終[お]わってから 地図[ちず]を 調[しら]べたという 意味[いみ]です。",
              "地図[ちず]を 調[しら]べることと 歩[ある]くことを 同[おな]じ 時[とき]に して いて、主[おも]な 動作[どうさ]は 「歩[ある]く」です。",
              "地図[ちず]を 調[しら]べるのが 主[おも]な 動作[どうさ]で、少[すこ]しだけ 歩[ある]いたという 意味[いみ]です。",
              "これから 地図[ちず]を 買[か]いに 歩[ある]くという 予定[よてい]です。"
            ],
            optionsRomaji: [
              "Arukiowatte kara chizu o shirabeta to iu imi desu.",
              "Chizu o shiraberu koto to aruku koto o onaji toki ni shite ite, omo na dousa wa 'aruku' desu.",
              "Chizu o shiraberu no ga omo na dousa de, sukoshi dake aruita to iu imi desu.",
              "Korekara chizu o kai ni aruku to iu yotei desu."
            ],
            optionsId: [
              "Artinya mengecek peta setelah selesai berjalan kaki.",
              "Melakukan pengecekan peta dan berjalan pada waktu bersamaan, dengan aksi utamanya adalah berjalan.",
              "Aksi utamanya adalah mengecek peta dan hanya berjalan sedikit.",
              "Rencana akan berjalan kaki untuk membeli peta."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena dalam pola 「V1-ながら V2」, V1 dan V2 dilakukan bersamaan oleh subjek yang sama, dan V2 (歩[ある]く) adalah aksi utamanya.",
            explain: "Aturan penting Bab 28 untuk 「V1-ます + ながら + V2」: kedua aksi dilakukan serentak oleh pelaku yang sama, dengan V2 di akhir kalimat sebagai tindakan pokoknya.",
            optionExplains: [
              "A (Salah): Itu urutan waktu 「V-てから」, bukan aksi bersamaan 「～ながら」.",
              "B (Benar): Menjelaskan dengan tepat struktur aksi bersamaan dan mana aksi utamanya.",
              "C (Salah): Terbalik; dalam 「V1-ながら V2」, aksi utama selalu V2.",
              "D (Salah): Bukan rencana masa depan dan bukan membeli peta."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 28 (Sesi 3): Tantangan JLPT N4 — Aksi Bersamaan & Deret Alasan",
        grammarFocus: "～ながら / ～ています (kebiasaan) / ～し～し / それで",
        questions: [
          {
            id: "ch28_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang mahasiswi bercerita kepada kenalannya mengenai pekerjaan paruh waktunya di minimarket.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "大学[だいがく]へ 通[かよ]いながら コンビニで 働[はたら]いて いるんですか。大変[たいへん]じゃ ありませんか。",
                id: "Kamu kuliah sambil bekerja di minimarket ya. Bukankah berat?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、とても 助[たす]かって いますよ。家[いえ]から 近[ちか]いし、店長[てんちょう]も やさしいし、シフトも 自由[じゆう]に 選[えら]べるんです。",
                id: "Tidak, justru sangat terbantu lho. Dekat dari rumah, manajernya ramah, dan jadwal shift-nya juga bisa dipilih bebas."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "それは いいですね。お給料[きゅうりょう]も いいんですか。",
                id: "Bagus sekali ya. Gajinya juga bagus?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "普通[ふつう]ですが、試験[しけん]の 前[まえ]に 休[やす]めるのが 一番[いちばん] うれしいですね。",
                id: "Biasa saja sih, tapi yang paling membuat senang adalah bisa libur sebelum ujian."
              }
            ],
            prompt: "女[おんな]の 人[ひと]が この コンビニで 働[はたら]いて いて 一番[いちばん] うれしい ことは 何[なん]ですか。",
            promptId: "Apa hal yang paling membuat wanita itu senang bekerja di minimarket ini?",
            options: [
              "お給料[きゅうりょう]が ほかの 店[みせ]より ずっと 高[たか]い こと",
              "おいしい お弁当[べんとう]が 毎日[まいにち] もらえる こと",
              "家[いえ]の すぐ 前[まえ]に ある こと",
              "試験[しけん]の 前[まえ]に 休[やす]みが 取[と]れる こと"
            ],
            optionsRomaji: [
              "Okyuuryou ga hoka no mise yori zutto takai koto",
              "Oishii obentou ga mainichi moraeru koto",
              "Ie no sugu mae ni aru koto",
              "Shiken no mae ni yasumi ga toreru koto"
            ],
            optionsId: [
              "Gajinya jauh lebih tinggi daripada toko lain",
              "Bisa mendapat kotak makan siang enak setiap hari",
              "Lokasinya tepat di depan rumah",
              "Bisa mengambil libur sebelum ujian"
            ],
            answer: 3,
            quickAnswer: "Jawabannya D karena meski ia menyebut beberapa kelebihan dengan 「～し、～し」, di akhir ia menegaskan 「試験[しけん]の 前[まえ]に 休[やす]めるのが 一番[いちばん] うれしい」.",
            explain: "Dalam soal poin JLPT, hati-hati membedakan deretan alasan 「～し、～し」 dengan poin puncak yang ditandai kata 「一番[いちばん]」 (paling).",
            optionExplains: [
              "A (Salah): Ia menyebut gajinya biasa saja (普通[ふつう]です).",
              "B (Salah): Tidak disebutkan mendapat kotak makan gratis.",
              "C (Salah): Disebut dekat dari rumah (家[いえ]から 近[ちか]いし), tetapi bukan yang paling disyukuri.",
              "D (Benar): Dinyatakan eksplisit dengan 「一番[いちばん] うれしいですね」."
            ]
          },
          {
            id: "ch28_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang pria sedang memilih tas kerja baru di toko bersama rekan kerjanya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この 白[しろ]い かばん、デザインも いいし、軽[かる]いし、値段[ねだん]も 安[やす]いですね。",
                id: "Tas putih ini desainnya bagus, ringan, dan harganya juga murah ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ほんとうですね。でも、ちょっと 小[ちい]さく ありませんか。会社[かいしゃ]の パソコンが 入[はい]りますか。",
                id: "Benar juga. Tapi bukankah agak kecil? Apakah laptop kantor muat?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あ、入[はい]りませんね。じゃ、あちらの 黒[くろ]い かばんは どうですか。",
                id: "Oh, tidak muat ya. Kalau begitu, bagaimana dengan tas hitam yang di sana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "黒[くろ]いのは パソコンも 入[はい]るし、丈夫[じょうぶ]だし、雨[あめ]にも 強[つよ]いですよ。仕事[しごと]に ぴったりですね。",
                id: "Yang hitam muat laptop, kuat/tahan lama, dan tahan hujan lho. Cocok sekali untuk kerja."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですね。それで、黒[くろ]い ほうを 買[か]います。",
                id: "Benar juga. Karena itu, saya beli yang hitam."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は どうして 黒[くろ]い かばんを 買[か]う ことに しましたか。",
            promptId: "Mengapa pria itu memutuskan untuk membeli tas hitam?",
            options: [
              "一番[いちばん] 軽[かる]くて 安[やす]かったからです。",
              "パソコンが 入[はい]るし、丈夫[じょうぶ]だし、雨[あめ]にも 強[つよ]いからです。",
              "白[しろ]い かばんが もう 売[う]り切[き]れて いたからです。",
              "デザインが一番[いちばん] おしゃれだったからです。"
            ],
            optionsRomaji: [
              "Ichiban karukute yasukatta kara desu.",
              "Pasokon ga hairu shi, joubu da shi, ame ni mo tsuyoi kara desu.",
              "Shiroi kaban ga mou urikirete ita kara desu.",
              "Dezain ga ichiban oshare datta kara desu."
            ],
            optionsId: [
              "Karena paling ringan dan murah.",
              "Karena muat laptop, kuat, dan tahan hujan juga.",
              "Karena tas putihnya sudah habis terjual.",
              "Karena desainnya paling modis."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena tas putih tidak muat laptop, sedangkan tas hitam memenuhi tiga syarat kerja yang dirangkai dengan 「～し、～し」.",
            explain: "Perhatikan bagaimana daftar kelebihan dengan 「～し」 (muat laptop, kuat, tahan hujan) diikuti oleh kata hubung akibat 「それで」 untuk mengambil keputusan.",
            optionExplains: [
              "A (Salah): Ringan dan murah adalah ciri tas putih, bukan tas hitam.",
              "B (Benar): Merangkum tiga alasan yang disebutkan untuk memilih tas hitam.",
              "C (Salah): Tas putih masih ada, hanya ukurannya kekecilan.",
              "D (Salah): Desain bagus disebut pada tas putih."
            ]
          },
          {
            id: "ch28_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di depan restoran yang antreannya panjang, seorang teman bertanya penyebabnya.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "この レストランは どうして いつも 人[ひと]が 多[おお]いんですか。",
                id: "Restoran ini mengapa selalu ramai orang ya?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari wanita tersebut?",
            options: [
              "料理[りょうり]も おいしいし、値段[ねだん]も 安[やす]いし、店員[てんいん]も 親切[しんせつ]だからですよ。",
              "はい、あした レストランを 予約[よやく]しながら 食[た]べます。",
              "いいえ、きのうは あまり お客[きゃく]さんが 来[き]ませんでした。",
              "ええ、駅[えき]から 歩[ある]きながら 来[き]たからです。"
            ],
            optionsRomaji: [
              "Ryouri mo oishii shi, nedan mo yasui shi, ten'in mo shinsetsu dakara desu yo.",
              "Hai, ashita resutoran o yoyakushinagara tabemasu.",
              "Iie, kinou wa amari okyakusan ga kimasen deshita.",
              "Ee, eki kara arukinagara kita kara desu."
            ],
            optionsId: [
              "Karena masakannya enak, harganya murah, dan pelayannya juga ramah lho.",
              "Ya, besok saya makan sambil memesan restoran.",
              "Tidak, kemarin tidak terlalu banyak tamu yang datang.",
              "Ya, karena datang sambil berjalan kaki dari stasiun."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena pertanyaan 「どうして～」 dijawab secara natural dengan deretan alasan 「～も～し、～も～し、～だからですよ」.",
            explain: "Menggunakan partikel 「も」 dalam deretan 「～し、～し」 sangat lazim untuk menjelaskan beberapa alasan positif sekaligus.",
            optionExplains: [
              "A (Benar): Menjawab alasan keramaian restoran dengan tiga alasan positif yang wajar.",
              "B (Salah): Tidak menjawab pertanyaan 「どうして」 dan kalimatnya janggal.",
              "C (Salah): Bukan pertanyaan ya/tidak.",
              "D (Salah): Tidak menjelaskan alasan ramainya restoran."
            ]
          },
          {
            id: "ch28_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Seorang atasan bertanya kepada bawahannya mengapa ia memilih hotel tersebut untuk perjalanan dinas.",
            audioLines: [
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "今度[こんど]の 出張[しゅっちょう]、どうして この ホテルに 決[き]めたんですか。",
                id: "Untuk perjalanan dinas kali ini, kenapa memutuskan memilih hotel ini?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "駅[えき]にも 近[ちか]いし、朝[あさ]ごはんも 無料[むりょう]だし、部屋[へや]も きれいなんです。それで、ここに しました。",
                id: "Dekat dengan stasiun, sarapannya gratis, dan kamarnya juga bersih. Karena itu saya pilih di sini."
              }
            ],
            prompt: "女[おんな]の 人[ひと]の 話[はな]し方[かた]（「～し、～し、～んです。それで～」）には どんな ニュアンスが ありますか。",
            promptId: "Nuansa apa yang terkandung dalam cara bicara wanita tersebut?",
            options: [
              "ホテルに 不満[ふまん]が あるので 変[か]えたいという ニュアンス",
              "いくつか いい 理由[りゆう]を 並[なら]べて、納得[なっとく]できる 結論[けつろん]を 伝[つた]える ニュアンス",
              "理由[りゆう]が 一[ひと]つしか 思[おも]い出[だ]せないという ニュアンス",
              "出張[しゅっちょう]に 行[い]きたくないと 断[ことわ]る ニュアンス"
            ],
            optionsRomaji: [
              "Hoteru ni fuman ga aru node kaetai to iu nyuansu",
              "Ikutsuka ii riyuu o narabete, nattokudekiru ketsuron o tsutaeru nyuansu",
              "Riyuu ga hitotsu shika omoidasenai to iu nyuansu",
              "Shucchou ni ikitakunai to kotowaru nyuansu"
            ],
            optionsId: [
              "Nuansa ingin mengganti hotel karena tidak puas",
              "Nuansa memaparkan beberapa alasan bagus lalu menyampaikan kesimpulan yang logis",
              "Nuansa hanya bisa mengingat satu alasan saja",
              "Nuansa menolak tidak mau pergi perjalanan dinas"
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena kombinasi 「～し、～し」 (menyebutkan berbagai alasan pendukung) dan 「それで」 (menarik keputusan akhir) membuat penjelasan terdengar meyakinkan.",
            explain: "Struktur Bab 28 「[Alasan 1]し、[Alasan 2]し、[Alasan 3]んです。それで、[Keputusan]」 adalah pola persuasi/penjelasan keputusan yang sangat efektif dalam situasi kerja.",
            optionExplains: [
              "A (Salah): Semua poin yang disebutkan bersifat positif, bukan keluhan.",
              "B (Benar): Menjelaskan fungsi komunikatif gabungan 「～し」 dan 「それで」 secara tepat.",
              "C (Salah): Ia justru menyebutkan tiga alasan sekaligus.",
              "D (Salah): Tidak ada penolakan terhadap perjalanan dinas."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["29"] = {
    bab: 29,
    title: "聴解[ちょうかい] Bab 29 — Keadaan Hasil (自動詞[じどうし]+ています) & ～てしまいます",
    grammarFocus: "自動詞[じどうし] + ～ています / ～てしまいました (selesai tuntas vs penyesalan)",
    questions: [
      {
        id: "ch29_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di dapur restoran, seorang pria tidak sengaja menjatuhkan dan memecahkan piring.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "あっ、すみません！ お皿[さら]を 割[わ]って しまいました。",
            id: "Aduh, maaf! Saya tidak sengaja memecahkan piring."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 言[い]いますか。",
        promptId: "Apa respons yang paling wajar dari wanita tersebut?",
        options: [
          "すごいですね、もう 全部[ぜんぶ] 終[お]わりましたか。",
          "はい、電気[でんき]が ついて いますよ。",
          "あした 買[か]い物[もの]に 行[い]きましょう。",
          "大丈夫[だいじょうぶ]ですか。けがは ありませんか。"
        ],
        optionsRomaji: [
          "Sugoidesune, mou zenbu owarimashita ka.",
          "Hai, denki ga tsuite imasuyo.",
          "Ashita kaimono ni ikimashou.",
          "Daijoubu desu ka. kega wa arimasen ka."
        ],
        optionsId: [
          "Hebat ya, sudah selesai semuanya?",
          "Ya, lampunya sedang menyala kok.",
          "Besok ayo kita pergi berbelanja.",
          "Apakah kamu baik-baik saja? Tidak terluka kan?"
        ],
        answer: 3,
        quickAnswer: "Jawabannya D karena 「割[わ]って しまいました」 menyatakan kecelakaan yang disesalkan, sehingga respons alami pertama adalah menanyakan keselamatan lawan bicara.",
        explain: "Pola 「V-て しまいました」 bersama seruan 「あっ、すみません」 menandakan peristiwa tidak sengaja atau penyesalan (memecahkan piring), bukan penyelesaian tugas. Respon empatik yang tepat adalah mengecek apakah ia terluka.",
        optionExplains: [
          "A (Salah): Keliru mengartikan 「～て しまいました」 sebagai 'selesai tuntas' padahal konteksnya kecelakaan.",
          "B (Salah): Membicarakan lampu menyala, tidak relevan dengan piring pecah.",
          "C (Salah): Mengajak belanja besok tidak menanggapi situasi darurat piring pecah.",
          "D (Benar): Respons alami dan peduli terhadap seseorang yang baru saja memecahkan piring."
        ]
      },
      {
        id: "ch29_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua karyawan sedang mengecek kondisi ruang rapat sebelum pulang kantor.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "鈴木[すずき]さん、もう 帰[かえ]りますね。会議室[かいぎしつ]の 電気[でんき]は 消[き]えて いますか。",
            id: "Pak Suzuki, kita sudah mau pulang ya. Apakah lampu ruang rapat sudah padam?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "はい、電気[でんき]は 消[き]えて います。でも、窓[まど]が 一[ひと]つ 開[あ]いて いますよ。",
            id: "Ya, lampunya sudah padam. Tetapi, ada satu jendela yang masih terbuka lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あっ、本当[ほんとう]ですね。じゃあ、わたしは 窓[まど]を 閉[し]めます。鈴木[すずき]さんは 入口[いりぐち]の ドアに かぎを かけて ください。",
            id: "Oh, benar juga. Kalau begitu, saya yang menutup jendelanya. Pak Suzuki tolong kunci pintu masuk ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "わかりました。",
            id: "Baik, saya mengerti."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan wanita tersebut sekarang?",
        options: [
          "会議室[かいぎしつ]の 窓[まど]を 閉[し]めます。",
          "会議室[かいぎしつ]の 電気[でんき]を 消[け]します。",
          "入口[いりぐち]の ドアに かぎを かけます。",
          "何[なに]も しないで、すぐ 帰[かえ]ります。"
        ],
        optionsRomaji: [
          "Kaigishitsu no mado o shimemasu.",
          "Kaigishitsu no denki o keshimasu.",
          "Iriguchi no doa ni kagi o kakemasu.",
          "Nani mo shinaide, sugu kaerimasu."
        ],
        optionsId: [
          "Menutup jendela ruang rapat.",
          "Mematikan lampu ruang rapat.",
          "Mengunci pintu masuk.",
          "Langsung pulang tanpa melakukan apa-apa."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A karena lampu sudah padam (消[き]えています), jendela masih terbuka (開[ひら]いています), dan sang wanita mengambil tugas menutup jendela.",
        explain: "Dengarkan bentuk kata kerja intransitif + 「ています」 untuk mengecek kondisi benda: 「電気[でんき]が 消[き]えて います」 (lampu sudah mati) dan 「窓[まど]が 開[ひら]いて います」 (jendela terbuka). Pembagian tugasnya: wanita menutup jendela, pria mengunci pintu.",
        optionExplains: [
          "A (Benar): Sang wanita berkata 「じゃあ、わたしは 窓[まど]を 閉[と]めます」 karena satu jendela masih terbuka.",
          "B (Salah): Lampu ruang rapat sudah dalam keadaan padam (電気[でんき]は 消[き]えて います).",
          "C (Salah): Mengunci pintu masuk adalah tugas Pak Suzuki (男[おとこ]の人[ひと]), bukan wanita itu.",
          "D (Salah): Ia tidak langsung pulang karena harus menutup jendela terlebih dahulu."
        ]
      },
      {
        id: "ch29_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Seorang pria tiba terlambat di kafe tempat ia berjanji bertemu dengan temannya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あ、中村[なかむら]さん、遅[おそ]かったですね。どうしたんですか。",
            id: "Oh, Pak Nakamura, terlambat ya. Ada apa?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "すみません。電車[でんしゃ]が 事故[じこ]で 止[と]まって しまったんです。それで、駅[えき]から 歩[ある]いて 来[き]ました。",
            id: "Maaf. Keretanya berhenti karena kecelakaan. Jadi saya berjalan kaki dari stasiun."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "大変[たいへん]でしたね。あれ、傘[かさ]は どうしたんですか。雨[あめ]が 降[ふ]って いるのに。",
            id: "Repot sekali ya. Lho, payungnya mana? Padahal sedang hujan."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "それが…… 電車[でんしゃ]の 中[なか]に 忘[わす]れて しまったんです。",
            id: "Itu dia... saya tidak sengaja meninggalkannya di dalam kereta."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は どうして 遅[おく]れましたか。",
        promptId: "Mengapa pria tersebut datang terlambat?",
        options: [
          "電車[でんしゃ]に 傘[かさ]を 忘[わす]れて、取[と]りに 戻[もど]ったから",
          "雨[あめ]が 強[つよ]くて、家[いえ]を 出[で]られなかったから",
          "事故[じこ]で 電車[でんしゃ]が 止[と]まって しまったから",
          "道[みち]を まちがえて しまったから"
        ],
        optionsRomaji: [
          "Densha ni kasa o wasurete, torini modottakara",
          "Ame ga tsuyokute, ie o derarenakattakara",
          "Jiko de densha ga tomatte shimattakara",
          "Michi o machigaete shimattakara"
        ],
        optionsId: [
          "Karena lupa payung di kereta lalu kembali mengambilnya",
          "Karena hujannya deras sehingga tidak bisa keluar rumah",
          "Karena keretanya berhenti akibat kecelakaan",
          "Karena ia salah mengambil jalan"
        ],
        answer: 2,
        quickAnswer: "Jawabannya C karena penyebab keterlambatannya adalah 「電車[でんしゃ]が 事故[じこ]で 止[と]まって しまったんです」 sehingga ia harus berjalan kaki.",
        explain: "Ada dua peristiwa 「～て しまいました」 dalam dialog: kereta berhenti karena kecelakaan (penyebab telat) dan lupa payung di kereta (kejadian tambahan yang disesalkan). Jangan tertukar antara penyebab telat dan kejadian lupa payung.",
        optionExplains: [
          "A (Salah): Ia memang lupa payung di kereta, tetapi tidak kembali mengambilnya—ia langsung datang tanpa payung.",
          "B (Salah): Hujan tidak menjadi penyebab ia gagal keluar rumah.",
          "C (Benar): Di baris kedua ia langsung menjelaskan alasan telatnya: 「電車[でんしゃ]が 事故[じこ]で 止[と]まって しまったんです」.",
          "D (Salah): Ia tidak tersesat atau salah jalan."
        ]
      },
      {
        id: "ch29_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
        situation: "Dua rekan kerja di kantor sedang membicarakan laporan yang harus dikumpulkan hari ini.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "木村[きむら]さん、今日[きょう]の レポート、まだ 終[お]わりませんか。",
            id: "Bu Kimura, laporan hari ini belum selesai?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "あ、さっき 全部[ぜんぶ] 書[か]いて しまいましたよ。もう 部長[ぶちょう]に 出[だ]しました。",
            id: "Oh, barusan sudah selesai saya tulis semuanya lho. Sudah saya serahkan ke kepala bagian juga."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "えっ、もうですか。早[はや]いですね！ わたしも 昼[ひる]までに やって しまいます。",
            id: "Wah, sudah?! Cepat sekali ya! Saya juga akan menyelesaikannya sebelum makan siang."
          }
        ],
        prompt: "女[おんな]の 人[ひと]の 「書[か]いて しまいました」は どんな 意味[いみ]ですか。",
        promptId: "Apa makna ungkapan 「書[か]いて しまいました」 yang diucapkan wanita tersebut?",
        options: [
          "まちがえて 書[か]いて、後悔[こうかい]して いるという 意味[いみ]",
          "レポートを 全部[ぜんぶ] 書[か]き終[お]わったという 完了[かんりょう]の 意味[いみ]",
          "レポートを どこかに 忘[わす]れて 困[こま]って いるという 意味[いみ]",
          "まだ 途中[とちゅう]までしか 書[か]いて いないという 意味[いみ]"
        ],
        optionsRomaji: [
          "Machigaete kaite, koukaishite irutoiu imi",
          "Repooto o zenbu kakiowattatoiu kanryou no imi",
          "Repooto o dokokani wasurete komatte irutoiu imi",
          "Mada tochuumadeshika kaite inaitoiu imi"
        ],
        optionsId: [
          "Makna penyesalan karena salah menulis",
          "Makna tuntas bahwa laporan sudah selesai ditulis seluruhnya",
          "Makna kebingungan karena melupakan laporan di suatu tempat",
          "Makna bahwa penulisan masih setengah jalan"
        ],
        answer: 1,
        quickAnswer: "Jawabannya B karena 「全部[ぜんぶ] 書[か]いて しまいました」 diikuti 「もう 部長[ぶちょう]に 出[だ]しました」 menunjukkan makna penyelesaian tuntas, bukan penyesalan.",
        explain: "「V-て しまいます」 memiliki dua makna berbeda: (1) selesai 100% / tuntas (sering bersama 「全部[ぜんぶ]」「もう」) dan (2) penyesalan/tak sengaja. Petunjuk 「全部[ぜんぶ]」 dan 「もう 部長[ぶちょう]に 出[だ]しました」 memastikan maknanya adalah selesai tuntas.",
        optionExplains: [
          "A (Salah): Tidak ada kesalahan penulisan ataupun nada menyesal dalam dialog.",
          "B (Benar): Kata kunci 「全部[ぜんぶ]」 dan reaksi kagum 「早[はや]いですね！」 menegaskan makna selesai sepenuhnya.",
          "C (Salah): Laporan sudah diserahkan kepada kepala bagian, bukan hilang atau terlupa.",
          "D (Salah): Ia sudah menyelesaikan semuanya, bukan masih setengah jalan."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 29 (Sesi 2): Kondisi Benda & Kejadian Tak Terduga",
        grammarFocus: "自動詞[じどうし] + ～ています / ～てしまいました (selesai tuntas vs penyesalan)",
        questions: [
          {
            id: "ch29_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor, seorang rekan menunjuk jendela yang masih terbuka padahal di luar mulai hujan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あれ、あそこの 窓[まど]が 開[あ]いて いますよ。外[そと]は 雨[あめ]が 降[ふ]って いますね。",
                id: "Lho, jendela di sana terbuka lho. Di luar sedang turun hujan ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari pria tersebut?",
            options: [
              "あ、ほんとうですね。すぐ 閉[し]めます。",
              "いいえ、きのう 窓[まど]を 開[あ]けて おきました。",
              "ええ、時計[とけい]が 止[と]まって いますよ。",
              "すみません、もう 全部[ぜんぶ] 読[よ]んで しまいました。"
            ],
            optionsRomaji: [
              "A, hontou desu ne. Sugu shimemasu.",
              "Iie, kinou mado o akete okimashita.",
              "Ee, tokei ga tomatte imasu yo.",
              "Sumimasen, mou zenbu yonde shimaimashita."
            ],
            optionsId: [
              "Oh, benar ya. Akan segera saya tutup.",
              "Tidak, kemarin memang sengaja saya buka.",
              "Ya, jamnya berhenti lho.",
              "Maaf, saya sudah selesai membaca semuanya."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena ketika melihat kondisi 「窓[まど]が 開[ひら]いて います」 saat hujan turun, respon alami adalah menyadari dan segera menutupnya.",
            explain: "「窓[まど]が 開[ひら]いて います」 memakai kata kerja intransitif 「開[ひら]く」 + 「ています」 untuk melaporkan keadaan yang terlihat saat ini. Karena sedang hujan, tindakan paling tepat adalah segera menutupnya (他動詞[たどうし]: 閉[と]めます).",
            optionExplains: [
              "A (Benar): Merespons pengamatan jendela terbuka saat hujan dengan tepat.",
              "B (Salah): Tidak masuk akal membiarkan jendela terbuka saat hujan.",
              "C (Salah): Membicarakan jam yang berhenti, tidak relevan dengan jendela.",
              "D (Salah): Membicarakan membaca buku/dokumen, tidak nyambung."
            ]
          },
          {
            id: "ch29_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua karyawan memeriksa kondisi ruang rapat sebelum pulang kantor.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "田中[たなか]さん、会議室[かいぎしつ]を 片付[かたづ]けましょう。あ、まだ エアコンが ついて いますよ。",
                id: "Tanaka, ayo bereskan ruang rapat. Oh, AC-nya masih menyala lho."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "ほんとうですね。あ、テーブルの 上[うえ]で コップが 一[ひと]つ 割[わ]れて いますよ。",
                id: "Benar ya. Eh, di atas meja ada satu gelas yang pecah lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "大変[たいへん]ですね。危[あぶ]ないですから、田中[たなか]さんは 割[わ]れた コップを 片付[かたづ]けて ください。私[わたし]は エアコンを 消[け]して、窓[まど]を 閉[し]めますね。",
                id: "Gawat ya. Karena berbahaya, Tanaka tolong bereskan gelas yang pecah ya. Saya akan mematikan AC dan menutup jendela."
              },
              {
                speaker: "田中[たなか]",
                gender: "male",
                slot: 1,
                jp: "はい、分[わ]かりました。",
                id: "Baik, saya mengerti."
              }
            ],
            prompt: "田中[たなか]さんは これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Tanaka sekarang?",
            options: [
              "エアコンを 消[け]します。",
              "会議室[かいぎしつ]の 窓[まど]を 閉[し]めます。",
              "割[わ]れた コップを 片付[かたづ]けます。",
              "新[あたら]しい コップを 買[か]いに 行[い]きます。"
            ],
            optionsRomaji: [
              "Eakon o keshimasu.",
              "Kaigishitsu no mado o shimemasu.",
              "Wareta koppu o katazukemasu.",
              "Atarashii koppu o kai ni ikimasu."
            ],
            optionsId: [
              "Mematikan AC.",
              "Menutup jendela ruang rapat.",
              "Membereskan gelas yang pecah.",
              "Pergi membeli gelas baru."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena pembagian tugasnya jelas: wanita mematikan AC dan menutup jendela, sedangkan Tanaka diminta 「割[わ]れた コップを 片付[かたづ]けて ください」.",
            explain: "Perhatikan pembagian peran antara dua pembicara (田中[たなか]さんは ～。私[わたし]は ～) serta kata sifat hasil 「割[わ]れた コップ」 (gelas yang pecah).",
            optionExplains: [
              "A (Salah): Mematikan AC dilakukan oleh pembicara wanita.",
              "B (Salah): Menutup jendela juga dilakukan oleh pembicara wanita.",
              "C (Benar): Sesuai tugas yang diminta langsung kepada Tanaka.",
              "D (Salah): Tidak ada arahan untuk membeli gelas baru."
            ]
          },
          {
            id: "ch29_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang teman melihat temannya berdiri di depan pintu apartemen sambil terlihat murung.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あれ、佐藤[さとう]さん、どう したんですか。部屋[へや]に 入[はい]らないんですか。",
                id: "Lho, Sato, ada apa? Kok tidak masuk ke kamar?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "male",
                slot: 1,
                jp: "それが、朝[あさ] 急[いそ]いで 出[で]たので、部屋[へや]の 中[なか]に 鍵[かぎ]を 忘[わす]れて しまったんです。",
                id: "Itu dia, pagi tadi saya keluar terburu-buru, jadi kunci tertinggal di dalam kamar."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "えっ、ドアに 鍵[かぎ]が かかって しまって いるんですか。",
                id: "Hah, pintunya sudah terkunci rapat ya?"
              },
              {
                speaker: "佐藤[さとう]",
                gender: "male",
                slot: 1,
                jp: "ええ、それで、今[いま] 管理人[かんりにん]さんを 待[ま]って いるんです。",
                id: "Ya, karena itu sekarang saya sedang menunggu pengelola apartemen."
              }
            ],
            prompt: "佐藤[さとう]さんは どうして 部屋[へや]に 入[はい]れませんか。",
            promptId: "Mengapa Sato tidak bisa masuk ke kamarnya?",
            options: [
              "ドアが 壊[こわ]れて 開[あ]かないからです。",
              "鍵[かぎ]を 電車[でんしゃ]の 中[なか]に 落[お]として しまったからです。",
              "部屋[へや]の 中[なか]に 鍵[かぎ]を 忘[わす]れて しまったからです。",
              "管理人[かんりにん]さんが 部屋[へや]を 掃除[そうじ]して いるからです。"
            ],
            optionsRomaji: [
              "Doa ga kowarete akanai kara desu.",
              "Kagi o densha no naka ni otoshite shimatta kara desu.",
              "Heya no naka ni kagi o wasurete shimatta kara desu.",
              "Kanrinin-san ga heya o soujishite iru kara desu."
            ],
            optionsId: [
              "Karena pintunya rusak dan tidak mau terbuka.",
              "Karena menjatuhkan kuncinya di dalam kereta.",
              "Karena tidak sengaja meninggalkan kuncinya di dalam kamar.",
              "Karena pengelola apartemen sedang membersihkan kamar."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena Sato menjelaskan 「部屋[へや]の 中[なか]に 鍵[かぎ]を 忘[わす]れて しまったんです」 (kuncinya terlupa di dalam kamar).",
            explain: "Kalimat 「忘[わす]れて しまったんです」 mengekspresikan kesalahan tak disengaja yang menimbulkan akibat merepotkan (「ドアに 鍵[かぎ]が かかって しまって いる」).",
            optionExplains: [
              "A (Salah): Pintu tidak rusak, hanya terkunci dari luar sementara kuncinya tertinggal di dalam.",
              "B (Salah): Kunci bukan jatuh di kereta, melainkan tertinggal di dalam kamar.",
              "C (Benar): Sesuai persis dengan penjelasan Sato.",
              "D (Salah): Pengelola sedang ditunggu untuk membukakan pintu, bukan sedang bersih-bersih."
            ]
          },
          {
            id: "ch29_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Seorang teman membuka kulkas di asrama dan mencari kue miliknya, lalu teman sekamarnya meminta maaf.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あれ、冷蔵庫[れいぞうこ]に 入[い]れて おいた ケーキが ありませんね。",
                id: "Lho, kue yang tadi saya simpan di kulkas tidak ada ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "あ、ごめんなさい！おなかが すいて いたので、全部[ぜんぶ] 食[た]べて しまいました。",
                id: "Oh, maaf! Karena lapar, saya terlanjur makan semuanya sampai habis."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]の 「全部[ぜんぶ] 食[た]べて しまいました」には どんな ニュアンスが ありますか。",
            promptId: "Nuansa apa yang terkandung dalam ucapan 「全部[ぜんぶ] 食[た]べて しまいました」?",
            options: [
              "ケーキを 残[のこ]さず 食[た]べ終[お]えて しまい、悪[わる]かったと 思[おも]う ニュアンス",
              "これから ケーキを 全部[ぜんぶ] 食[た]べる つもりだという ニュアンス",
              "ケーキが まずかったので 捨[す]てたという ニュアンス",
              "おなかが いっぱいで 食[た]べられなかったという ニュアンス"
            ],
            optionsRomaji: [
              "Keeki o nokosazu tabeoete shimai, warukatta to omou nyuansu",
              "Korekara keeki o zenbu taberu tsumori da to iu nyuansu",
              "Keeki ga mazukatta node suteta to iu nyuansu",
              "Onaka ga ippai de taberarenakatta to iu nyuansu"
            ],
            optionsId: [
              "Nuansa merasa bersalah karena sudah memakan habis kue tanpa sisa",
              "Nuansa berniat akan memakan seluruh kue nanti",
              "Nuansa membuang kue karena rasanya tidak enak",
              "Nuansa tidak bisa makan karena kenyang"
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena diawali 「ごめんなさい！」, sehingga 「全部[ぜんぶ] 食[た]べて しまいました」 membawa nuansa habis tuntas sekaligus rasa bersalah/menyesal.",
            explain: "Dalam Bab 29, 「～て しまいました」 dapat memadukan dua nuansa sekaligus: tindakan tuntas sampai habis (全部[ぜんぶ]) dan rasa menyesal/tak seharusnya dilakukan (ごめんなさい).",
            optionExplains: [
              "A (Benar): Menangkap kedua sisi makna 「食[た]べて しまいました」 dalam konteks permintaan maaf.",
              "B (Salah): Bentuk 「～て しまいました」 menyatakan peristiwa yang sudah terjadi, bukan rencana masa depan.",
              "C (Salah): Ia memakannya karena lapar, bukan membuangnya.",
              "D (Salah): Justru karena lapar ia menghabiskannya."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 29 (Sesi 3): Tantangan JLPT N4 — Keadaan Hasil & Penyesalan",
        grammarFocus: "自動詞[じどうし] + ～ています / ～てしまいました (selesai tuntas vs penyesalan)",
        questions: [
          {
            id: "ch29_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang mahasiswa membawa sepedanya ke bengkel sepeda untuk diperiksa.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、自転車[じてんしゃ]の ライトが つかないんです。電池[でんち]が 切[き]れて いるんでしょうか。",
                id: "Permisi, lampu sepeda saya tidak mau menyala. Apakah baterainya habis?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "ちょっと 見[み]て みますね。うーん、電池[でんち]は 大丈夫[だいじょうぶ]ですが、中[なか]の 線[せん]が 切[き]れて いますよ。",
                id: "Coba saya lihat ya. Hmm, baterainya aman, tapi kabel di dalamnya putus lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "えっ、そうなんですか。ほかに 悪[わる]い 所[ところ]は ありませんか。",
                id: "Wah, begitu ya. Apakah ada bagian lain yang rusak?"
              },
              {
                speaker: "店員[てんいん]",
                gender: "female",
                slot: 1,
                jp: "そうですね。かごは 曲[ま]がって いませんが、後[うし]ろの タイヤの 空気[くうき]が 抜[ぬ]けて いますね。いっしょに 直[なお]しましょう。",
                id: "Iya nih. Keranjangnya sih tidak bengkok, tapi angin ban belakangnya kempes/keluar. Ayo sekalian kita perbaiki."
              }
            ],
            prompt: "この 自転車[じてんしゃ]で 悪[わる]い 所[ところ]は どこですか。",
            promptId: "Bagian manakah yang bermasalah pada sepeda ini?",
            options: [
              "電池[でんち]が 切[き]れて いて、かごが 曲[ま]がって います。",
              "ライトの 線[せん]が 切[き]れて いて、後[うし]ろの タイヤの 空気[くうき]が 抜[ぬ]けて います。",
              "前[まえ]の タイヤが 割[わ]れて いて、ライトが 外[はず]れて います。",
              "かごが 壊[こわ]れて いて、電池[でんち]が 落[お]ちて います。"
            ],
            optionsRomaji: [
              "Denchi ga kirete ite, kago ga magatte imasu.",
              "Raito no sen ga kirete ite, ushiro no taiya no kuuki ga nukete imasu.",
              "Mae no taiya ga warete ite, raito ga hazurete imasu.",
              "Kago ga kowarete ite, denchi ga ochite imasu."
            ],
            optionsId: [
              "Baterainya habis dan keranjangnya bengkok.",
              "Kabel lampunya putus dan angin ban belakangnya keluar/kempes.",
              "Ban depannya pecah dan lampunya copot.",
              "Keranjangnya rusak dan baterainya jatuh."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena montir menyatakan baterai dan keranjang aman, sedangkan yang bermasalah adalah kabel lampu putus (線[せん]が 切[き]れて います) dan ban belakang kempes (空気[くうき]が 抜[ぬ]けて います).",
            explain: "Dalam soal pemeriksaan benda, perhatikan penyangkalan 「電池[でんち]は 大丈夫[だいじょうぶ]ですが」「かごは 曲[ま]がって いませんが」 agar tidak terjebak pengecoh.",
            optionExplains: [
              "A (Salah): Keduanya dinyatakan baik-baik saja oleh petugas.",
              "B (Benar): Merangkum dua kondisi bermasalah dengan pola 「自動詞[じどうし] + ています」.",
              "C (Salah): Tidak disebut ban depan pecah atau lampu copot.",
              "D (Salah): Keranjang tidak rusak dan baterai tidak jatuh."
            ]
          },
          {
            id: "ch29_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang mahasiswa menghubungi dosennya setelah sadar melakukan kesalahan saat mengumpulkan laporan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "先生[せんせい]、すみません。さっき レポートを 出[だ]したんですが、名前[なまえ]を 書[か]くのを 忘[わす]れて 出[だ]して しまいました。",
                id: "Pak Guru, maaf. Tadi saya mengumpulkan laporan, tapi saya lupa menulis nama lalu terlanjur mengumpulkannya."
              },
              {
                speaker: "先生[せんせい]",
                gender: "female",
                slot: 1,
                jp: "そうですか。今[いま] 事務室[じむしつ]は もう 閉[し]まって しまって いるんですよ。鍵[かぎ]が かかって います。",
                id: "Begitu ya. Sekarang ruang tata usaha sudah terlanjur tutup. Pintunya sudah terkunci."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あ、そうなんですか。では、どう したら いいですか。",
                id: "Oh, begitu ya. Kalau begitu sebaiknya saya bagaimana?"
              },
              {
                speaker: "先生[せんせい]",
                gender: "female",
                slot: 1,
                jp: "あしたの 朝[あさ] 9時[くじ]までに 事務室[じむしつ]へ 来[き]て、レポートに 名前[なまえ]を 書[か]いて ください。",
                id: "Besok pagi sebelum jam 9 silakan datang ke ruang tata usaha dan tulis nama di laporanmu."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから いつ 何[なに]を しますか。",
            promptId: "Kapan dan apa yang akan dilakukan mahasiswa itu?",
            options: [
              "今[いま] すぐ 事務室[じむしつ]へ 行[い]って、名前[なまえ]を 書[か]きます。",
              "今日[きょう]の 夜[よる]、レポートを もう 一度[いちど] 書[か]きます。",
              "あしたの 朝[あさ] 9時[くじ]までに 事務室[じむしつ]へ 行[い]って、名前[なまえ]を 書[か]きます。",
              "来週[らいしゅう] 先生[せんせい]の 部屋[へや]へ レポートを 持[も]って 行[い]きます。"
            ],
            optionsRomaji: [
              "Ima sugu jimushitsu e itte, namae o kakimasu.",
              "Kyou no yoru, repooto o mou ichido kakimasu.",
              "Ashita no asa kuji made ni jimushitsu e itte, namae o kakimasu.",
              "Raishuu sensei no heya e repooto o motte ikimasu."
            ],
            optionsId: [
              "Sekarang langsung pergi ke ruang tata usaha dan menulis nama.",
              "Malam ini menulis laporan sekali lagi.",
              "Besok pagi sebelum jam 9 pergi ke ruang tata usaha dan menulis nama.",
              "Minggu depan membawa laporan ke ruangan guru."
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena ruang tata usaha sudah tutup/terkunci sekarang, sehingga guru menyuruh datang besok pagi sebelum jam 9 untuk menulis nama.",
            explain: "Keadaan saat ini dijelaskan dengan 「閉[と]まって しまって いる」「鍵[かぎ]が かかって います」, sehingga tindakan perbaikan tidak bisa dilakukan sekarang melainkan besok pagi sebelum jam 9.",
            optionExplains: [
              "A (Salah): Saat ini ruang tata usaha sudah tutup dan terkunci.",
              "B (Salah): Laporan tidak perlu ditulis ulang, hanya perlu menulis nama.",
              "C (Benar): Sesuai instruksi guru 「あしたの 朝[あさ] 9時[じ]までに 事務室[じむしつ]へ 来[き]て、レポートに 名前[なまえ]を 書[か]いて ください」.",
              "D (Salah): Bukan minggu depan dan bukan ke ruang guru."
            ]
          },
          {
            id: "ch29_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Saat hendak pulang malam hari, seorang karyawan melihat komputer rekannya masih menyala.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あれ、鈴木[すずき]さんの パソコン、まだ ついて いますよ。",
                id: "Lho, komputer Pak Suzuki masih menyala lho."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari wanita tersebut?",
            options: [
              "ほんとうですね。もう 帰[かえ]って しまったと 思[おも]ったんですが、まだ 会社[かいしゃ]に いるのかな。",
              "いいえ、きのう 新[あたら]しい パソコンを 買[か]って しまいました。",
              "ええ、電車[でんしゃ]が 止[と]まって いますから、パソコンが 壊[こわ]れました。",
              "はい、鈴木[すずき]さんは 朝[あさ]ごはんを もう 食[た]べました。"
            ],
            optionsRomaji: [
              "Hontou desu ne. Mou kaette shimatta to omottan desu ga, mada kaisha ni iru no kana.",
              "Iie, kinou atarashii pasokon o katte shimaimashita.",
              "Ee, densha ga tomatte imasu kara, pasokon ga kowaremashita.",
              "Hai, Suzuki-san wa asagohan o mou tabemashita."
            ],
            optionsId: [
              "Benar ya. Padahal saya kira sudah pulang, apa masih ada di kantor ya?",
              "Tidak, kemarin saya terlanjur membeli komputer baru.",
              "Ya, karena kereta berhenti, komputernya rusak.",
              "Ya, Pak Suzuki sudah sarapan."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena merespons temuan 「パソコンが まだ ついて います」 dengan dugaan apakah Suzuki belum pulang (「もう 帰[かえ]って しまったと 思[おも]ったんですが」).",
            explain: "Kombinasi 「まだ ついて います」 (masih menyala) dan 「もう 帰[かえ]って しまった」 (sudah terlanjur pulang) adalah kontras yang sangat natural di lingkungan kerja.",
            optionExplains: [
              "A (Benar): Tanggapan logis atas komputer rekan yang masih menyala.",
              "B (Salah): Tidak nyambung dengan kondisi komputer Suzuki.",
              "C (Salah): Hubungan sebab-akibat antara kereta berhenti dan komputer rusak tidak masuk akal.",
              "D (Salah): Tidak relevan sama sekali."
            ]
          },
          {
            id: "ch29_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Di sebuah toko kue, pelanggan melihat jam dinding berhenti lalu staf toko terkejut.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、壁[かべ]の 時計[とけい]が 止[と]まって いますよ。",
                id: "Permisi, jam dindingnya berhenti lho."
              },
              {
                speaker: "店員[てんいん]",
                gender: "male",
                slot: 1,
                jp: "えっ、ほんとうですか。きのう 電池[でんち]を 替[か]えたのに、また 止[と]まって しまいましたか。",
                id: "Hah, benarkah? Padahal kemarin sudah ganti baterai, kok berhenti lagi ya."
              }
            ],
            prompt: "「止[と]まって います」と 「止[と]まって しまいました」の 違[ちが]いは 何[なん]ですか。",
            promptId: "Apa perbedaan antara 「止[と]まって います」 dan 「止[と]まって しまいました」 dalam dialog tersebut?",
            options: [
              "「止[と]まって います」は 今[いま]の 状態[じょうたい]を そのまま 伝[つた]え、「止[と]まって しまいました」は 残念[ざんねん]・困[こま]ったという 気持[きも]ちを 表[あらわ]す。",
              "「止[と]まって います」は 過去[かこ]の ことで、「止[と]まって しまいました」は 未来[みらい]の 予定[よてい]です。",
              "「止[と]まって います」は 自分[じぶん]で 時計[とけい]を 止[と]めた 意味[いみ]で、「止[と]まって しまいました」は 修理[しゅうり]した 意味[いみ]です。",
              "どちらも 全[まった]く 同[おな]じ ニュアンスで、違[ちが]いは ありません。"
            ],
            optionsRomaji: [
              "'Tomatte imasu' wa ima no joutai o sonomama tsutae, 'tomatte shimaimashita' wa zannen, komatta to iu kimochi o arawasu.",
              "'Tomatte imasu' wa kako no koto de, 'tomatte shimaimashita' wa mirai no yotei desu.",
              "'Tomatte imasu' wa jibun de tokei o tometa imi de, 'tomatte shimaimashita' wa shuurishita imi desu.",
              "Dochira mo mattaku onaji nyuansu de, chigai wa arimasen."
            ],
            optionsId: [
              "「止[と]まって います」 melaporkan keadaan saat ini apa adanya, sedangkan 「止[と]まって しまいました」 mengungkapkan perasaan kecewa/repot karena tidak diharapkan.",
              "「止[と]まって います」 adalah hal masa lalu, sedangkan 「止[と]まって しまいました」 adalah rencana masa depan.",
              "「止[と]まって います」 berarti menghentikan jam sendiri, sedangkan 「止[と]まって しまいました」 berarti memperbaikinya.",
              "Keduanya bernuansa sama persis tanpa ada perbedaan."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena pelanggan melaporkan keadaan objektif (止[と]まって います), sedangkan pegawai toko mengekspresikan rasa kaget dan kecewa setelah baru mengganti baterai (止[と]まって しまいました).",
            explain: "Perbedaan kunci Bab 29: 「自動詞[じどうし] + ています」 bersikap netral mendeskripsikan kondisi yang tampak, sedangkan 「～て しまいました」 menambahkan emosi penyesalan/ketidakpuasan pembicara atas kejadian yang tidak diinginkan.",
            optionExplains: [
              "A (Benar): Membedakan fungsi deskripsi objektif vs ekspresi emosi penyesalan.",
              "B (Salah): Keduanya tidak merujuk pada rencana masa depan.",
              "C (Salah): 「止[と]まる」 adalah kata kerja intransitif (berhenti sendiri), bukan menghentikan sendiri (止[と]める).",
              "D (Salah): Terdapat perbedaan nuansa emosional yang jelas."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["30"] = {
    bab: 30,
    title: "聴解[ちょうかい] Bab 30 — Keadaan Disengaja (他動詞[たどうし]+てあります) & Persiapan (～ておきます)",
    grammarFocus: "他動詞[たどうし] + ～てあります / ～ておきます / まだ～ています",
    questions: [
      {
        id: "ch30_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Rapat pagi di kantor baru saja selesai, dan seorang pria menawarkan diri untuk membereskan kursi-kursi.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "会議[かいぎ]が 終[お]わりましたね。この いす、片付[かたづ]けましょうか。",
            id: "Rapatnya sudah selesai ya. Kursi-kursi ini mau saya bereskan?"
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa jawaban yang paling tepat dari wanita tersebut?",
        options: [
          "ええ、会議[かいぎ]は まだ 始[はじ]まって いませんよ。",
          "いいえ、いすは まだ 買[か]って ありません。",
          "あ、午後[ごご]も 使[つか]いますから、そのままに して おいて ください。",
          "すみません、いすが 壊[こわ]れて しまいました。"
        ],
        optionsRomaji: [
          "Ee, kaigi wa mada hajimatte imasen'yo.",
          "Iie, isu wa mada katte arimasen.",
          "A, gogo mo tsukaimasukara, sonomamani shite oite kudasai.",
          "Sumimasen, isuga kowarete shimaimashita."
        ],
        optionsId: [
          "Ya, rapatnya belum dimulai kok.",
          "Tidak, kursinya belum dibeli.",
          "Oh, karena siang nanti masih dipakai juga, tolong biarkan saja seperti itu.",
          "Maaf, kursinya tidak sengaja rusak."
        ],
        answer: 2,
        quickAnswer: "Jawabannya C karena 「そのままに して おいて ください」 memakai fungsi ketiga 「～ておきます」 yaitu membiarkan keadaan tetap seperti semula demi pemakaian berikutnya.",
        explain: "Pola 「V-て おきます」 selain berarti persiapan sebelum acara dan membereskan setelah selesai, juga dipakai untuk meminta 'biarkan tetap begitu dulu' (そのままに して おいて ください) karena akan dipakai lagi nanti.",
        optionExplains: [
          "A (Salah): Bertentangan dengan ucapan pria bahwa rapat sudah selesai (会議[かいぎ]が 終[お]わりましたね).",
          "B (Salah): Kursinya sudah ada di ruangan dan baru selesai dipakai rapat.",
          "C (Benar): Memberikan alasan logis (siang dipakai lagi) diikuti ungkapan khas Bab 30 「そのままに して おいて ください」.",
          "D (Salah): Membicarakan kursi rusak tidak menjawab tawaran membereskan ruangan."
        ]
      },
      {
        id: "ch30_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Sepasang teman sedang membagi tugas persiapan untuk pesta ulang tahun besok di rumah.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あしたの パーティーの 準備[じゅんび]、どこまで できましたか。",
            id: "Persiapan pesta besok sudah sampai mana?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "飲[の]み物[もの]は もう 冷蔵庫[れいぞうこ]に 入[い]れて あります。お皿[さら]も テーブルの 上[うえ]に 並[なら]べて ありますよ。",
            id: "Minuman sudah saya masukkan ke kulkas. Piring-piring juga sudah ditata di atas meja lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "ありがとうございます。じゃあ、わたしは これから 駅[えき]の 店[みせ]で ケーキを 買[か]って おきますね。",
            id: "Terima kasih. Kalau begitu, saya sekarang pergi membeli kue dulu di toko stasiun ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "お願[ねが]いします。その 間[あいだ]に、わたしは 部屋[へや]の 掃除[そうじ]を して おきます。",
            id: "Mohon bantuannya. Sementara itu, saya akan membersihkan ruangan terlebih dahulu."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は これから 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan pria tersebut selanjutnya?",
        options: [
          "飲[の]み物[もの]を 冷蔵庫[れいぞうこ]に 入[い]れます。",
          "テーブルの 上[うえ]に お皿[さら]を 並[なら]べます。",
          "駅[えき]の 店[みせ]で ケーキを 買[か]います。",
          "部屋[へや]の 掃除[そうじ]を します。"
        ],
        optionsRomaji: [
          "Nomimono o reizouko ni iremasu.",
          "Teeburu no ue ni osara o narabemasu.",
          "Eki no mise de keeki o kaimasu.",
          "Heya no souji o shimasu."
        ],
        optionsId: [
          "Memasukkan minuman ke dalam kulkas.",
          "Menata piring-piring di atas meja.",
          "Membeli kue di toko stasiun.",
          "Membersihkan ruangan."
        ],
        answer: 3,
        quickAnswer: "Jawabannya D karena minuman dan piring sudah selesai disiapkan (～てあります), kue dibeli oleh wanita, dan pria akan membersihkan ruangan (掃除[そうじ]を して おきます).",
        explain: "Bedakan dengan teliti antara 「～て あります」 (keadaan yang SUDAH selesai disiapkan sebelumnya: minuman & piring) dan 「～て おきます」 (tindakan persiapan yang AKAN dilakukan sekarang: wanita beli kue, pria bersih-bersih).",
        optionExplains: [
          "A (Salah): Sudah dilakukan sebelumnya, ditandai dengan 「冷蔵庫[れいぞうこ]に 入[い]れて あります」.",
          "B (Salah): Sudah selesai ditata sebelumnya, ditandai dengan 「並[なら]べて あります」.",
          "C (Salah): Membeli kue adalah tugas sang wanita (わたしは ケーキを 買[か]って おきます).",
          "D (Benar): Di kalimat terakhir pria itu menyatakan 「わたしは 部屋[へや]の 掃除[そうじ]を して おきます」."
        ]
      },
      {
        id: "ch30_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Di rumah, seorang pria bersiap keluar dan bertanya tentang cuaca serta letak payungnya kepada istrinya.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "あれ、雨[あめ]、まだ 降[ふ]って いますか。",
            id: "Lho, hujannya masih turun ya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ええ、まだ 降[ふ]って いますよ。でも、夕方[ゆうがた]には やむそうです。",
            id: "Iya, masih turun kok. Tapi katanya sore nanti akan reda."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "そうですか。わたしの 傘[かさ]、どこに ありますか。",
            id: "Begitu ya. Payung saya ada di mana?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "玄関[げんかん]に 置[お]いて ありますよ。壁[かべ]の メモに 今夜[こんや]の 予定[よてい]も 書[か]いて ありますから、見[み]て くださいね。",
            id: "Sudah ditaruh di pintu masuk kok. Di catatan dinding juga sudah ditulis jadwal malam ini, tolong dilihat ya."
          }
        ],
        prompt: "今[いま]の 状況[じょうきょう]に ついて、正[ただ]しい ものは どれですか。",
        promptId: "Manakah pernyataan yang benar mengenai situasi saat ini?",
        options: [
          "雨[あめ]は まだ 降[ふ]って いて、傘[かさ]は 玄関[げんかん]に 置[お]いて ある。",
          "雨[あめ]は もう やんで いて、傘[かさ]は いらない。",
          "傘[かさ]は 部屋[へや]の 中[なか]に 置[お]いて ある。",
          "今夜[こんや]の 予定[よてい]は まだ メモに 書[か]いて いない。"
        ],
        optionsRomaji: [
          "Ame wa mada futte ite, kasa wa genkan ni oite aru.",
          "Ame wa mou yande ite, kasa wa iranai.",
          "Kasa wa heya no naka ni oite aru.",
          "Kon'ya no yotei wa mada memo ni kaite inai."
        ],
        optionsId: [
          "Hujan masih turun, dan payung sudah ditaruh di pintu masuk.",
          "Hujan sudah reda, sehingga payung tidak diperlukan.",
          "Payung ditaruh di dalam kamar.",
          "Jadwal malam ini belum ditulis di catatan."
        ],
        answer: 0,
        quickAnswer: "Jawabannya A karena hujan masih berlangsung (まだ 降[ふ]っています) dan payung sudah disiapkan di pintu masuk (玄関[げんかん]に 置[お]いて あります).",
        explain: "Dialog ini memadukan 「まだ～ています」 (keadaan yang masih berlanjut hingga sekarang) dengan dua contoh 「[Tempat] に 他動詞[たどうし]-て あります」 (payung ditaruh di pintu masuk, jadwal ditulis di catatan dinding).",
        optionExplains: [
          "A (Benar): Sesuai persis dengan 「まだ 降[ふ]って います」 dan 「玄関[げんかん]に 置[お]いて あります」.",
          "B (Salah): Hujan baru diperkirakan reda sore nanti; saat ini masih turun.",
          "C (Salah): Payung berada di pintu masuk (玄関[げんかん]), bukan di dalam kamar.",
          "D (Salah): Jadwal malam ini sudah ditulis di catatan dinding (壁[かべ]の メモに 書[か]いて あります)."
        ]
      },
      {
        id: "ch30_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
        situation: "Seorang wanita berkunjung ke rumah temannya dan memperhatikan bunga yang indah di pintu masuk.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "わあ、玄関[げんかん]に きれいな 花[はな]が 飾[かざ]って ありますね。",
            id: "Wah, di pintu masuk sudah dipajang bunga yang indah ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "ええ、今日[きょう] お客[きゃく]さんが 来[く]るんです。それで、母[はは]が 朝[あさ] 飾[かざ]って おいたんです。",
            id: "Ya, hari ini ada tamu yang datang. Jadi ibu saya sudah memajangnya sejak pagi."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "そうなんですね。部屋[へや]も きれいだし、準備[じゅんび]が すばらしいですね。",
            id: "Oh begitu ya. Ruangannya juga bersih, persiapannya luar biasa ya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]の 「花[はな]が 飾[かざ]って ありますね」には どんな ニュアンスが ありますか。",
        promptId: "Nuansa apa yang terkandung dalam ucapan 「花[はな]が 飾[かざ]って ありますね」?",
        options: [
          "花[はな]が 庭[にわ]で 自然[しぜん]に 咲[さ]いて いるという ニュアンス",
          "だれかが 目的[もくてき]を 持[も]って 花[はな]を 飾[かざ]った 状態[じょうたい]だという ニュアンス",
          "これから 男[おとこ]の 人[ひと]に 花[はな]を 飾[かざ]って ほしいという ニュアンス",
          "花[はな]が もう 枯[か]れて しまったという ニュアンス"
        ],
        optionsRomaji: [
          "Hana ga niwa de shizen ni saite irutoiu nyuansu",
          "Darekaga mokuteki o motte hana o kazatta joutaidatoiu nyuansu",
          "Korekara otoko no hito ni hana o kazatte hoshiitoiu nyuansu",
          "Hana ga mou karete shimattatoiu nyuansu"
        ],
        optionsId: [
          "Nuansa bahwa bunga mekar secara alami di halaman",
          "Nuansa bahwa seseorang sengaja memajang bunga tersebut demi suatu tujuan",
          "Nuansa meminta pria tersebut untuk memajang bunga nanti",
          "Nuansa bahwa bunganya sudah layu"
        ],
        answer: 1,
        quickAnswer: "Jawabannya B karena kata kerja transitif 「飾[かざ]る」 + 「てあります」 menyiratkan hasil tindakan yang dilakukan secara sengaja oleh seseorang demi tujuan tertentu (menyambut tamu).",
        explain: "Inilah pembeda terpenting Bab 29 vs Bab 30: 「他動詞[たどうし] + てあります」 selalu mengimplikasikan adanya pelaku manusia yang sengaja menata/memasang sesuatu demi tujuan tertentu, diperjelas pula oleh jawaban sang pria dengan 「母[はは]が 朝[あさ] 飾[かざ]って おいたんです」.",
        optionExplains: [
          "A (Salah): Keadaan alami tanpa pelaku manusia memakai kata kerja intransitif + 「ています」 (Bab 29), bukan 「てあります」.",
          "B (Benar): Pola 「花[はな]が 飾[かざ]って あります」 (他動詞[たどうし] + てあります) menekankan hasil perbuatan sengaja seseorang (ibunya) demi menyambut tamu.",
          "C (Salah): Bukan permintaan untuk masa depan, melainkan komentar atas keadaan yang sudah siap dilihat.",
          "D (Salah): Bunga tersebut sedang dipuji keindahannya (きれいな 花[はな]), bukan layu."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 30 (Sesi 2): Persiapan Acara, Pengaturan Kantor & Jadwal",
        grammarFocus: "他動詞[たどうし] + ～てあります / ～ておきます / まだ～ています",
        questions: [
          {
            id: "ch30_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Sebelum rapat dimulai, kepala bagian mengecek kesiapan bahan presentasi.",
            audioLines: [
              {
                speaker: "部長[ぶちょう]",
                gender: "male",
                slot: 0,
                jp: "会議[かいぎ]の 資料[しりょう]は もう コピーして ありますか。",
                id: "Apakah materi rapat sudah difotokopi?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari karyawan wanita tersebut?",
            options: [
              "はい、コピーして 机[つくえ]の 上[うえ]に 並[なら]べて あります。",
              "いいえ、資料[しりょう]が 落[お]ちて いますよ。",
              "はい、これから コピー機[き]が 止[と]まって おきます。",
              "いいえ、きのう 部屋[へや]を 壊[こわ]して ありました。"
            ],
            optionsRomaji: [
              "Hai, kopiishite tsukue no ue ni narabete arimasu.",
              "Iie, shiryou ga ochite imasu yo.",
              "Hai, korekara kopiiki ga tomatte okimasu.",
              "Iie, kinou heya o kowashite arimashita."
            ],
            optionsId: [
              "Ya, sudah difotokopi dan ditata di atas meja.",
              "Tidak, materinya terjatuh lho.",
              "Ya, mulai sekarang mesin fotokopinya akan berhenti dulu.",
              "Tidak, kemarin ruangannya sudah dirusak."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena pertanyaan kesiapan 「～て ありますか」 dijawab dengan hasil persiapan yang sudah tertata (「並[なら]べて あります」).",
            explain: "Pola 「他動詞[たどうし] + てあります」 dipakai untuk menjawab apakah suatu persiapan yang disengaja sudah selesai dilakukan dan hasilnya tampak.",
            optionExplains: [
              "A (Benar): Menjawab langsung dengan kondisi hasil persiapan yang rapi di atas meja.",
              "B (Salah): Tidak menjawab pertanyaan apakah sudah difotokopi.",
              "C (Salah): 「止[と]まる」 adalah kata kerja intransitif dan tidak masuk akal dipakai dengan 「ておきます」 di konteks ini.",
              "D (Salah): Kalimat tidak masuk akal dalam situasi kantor."
            ]
          },
          {
            id: "ch30_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua karyawan sedang mengecek daftar persiapan perjalanan dinas besok pagi.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あしたの 出張[しゅっちょう]の 準備[じゅんび]は どうですか。ホテルは もう 予約[よやく]しましたか。",
                id: "Bagaimana persiapan perjalanan dinas besok? Apakah hotel sudah dipesan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、ホテルは 予約[よやく]して あります。新幹線[しんかんせん]の 切符[きっぷ]も もう 買[か]って ありますよ。",
                id: "Ya, hotel sudah dipesan. Tiket Shinkansen juga sudah dibeli lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すばらしいですね。お土産[みやげ]は どう しますか。",
                id: "Luar biasa ya. Bagaimana dengan oleh-olehnya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "あ、それは まだ 買[か]って いないので、今日[きょう]の 夕方[ゆうがた] 買[か]って おきます。田中[たなか]さんは あしたの スケジュールを メモに 書[か]いて おいて くれませんか。",
                id: "Oh, itu belum dibeli, jadi sore ini akan saya beli lebih dulu. Pak Tanaka tolong tuliskan jadwal besok di memo ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "はい、すぐ 書[か]いて おきます。",
                id: "Baik, akan segera saya tuliskan terlebih dahulu."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]（田中[たなか]さん）は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu (Pak Tanaka) sekarang?",
            options: [
              "ホテルを 予約[よやく]します。",
              "新幹線[しんかんせん]の 切符[きっぷ]を 買[か]います。",
              "夕方[ゆうがた] お土産[みやげ]を 買[か]います。",
              "あしたの スケジュールを メモに 書[か]きます。"
            ],
            optionsRomaji: [
              "Hoteru o yoyakushimasu.",
              "Shinkansen no kippu o kaimasu.",
              "Yuugata omiyage o kaimasu.",
              "Ashita no sukejuuru o memo ni kakimasu."
            ],
            optionsId: [
              "Memesan hotel.",
              "Membeli tiket Shinkansen.",
              "Membeli oleh-oleh pada sore hari.",
              "Menulis jadwal besok di memo."
            ],
            answer: 3,
            quickAnswer: "Jawabannya D karena hotel dan tiket sudah beres, oleh-oleh akan dibeli oleh si wanita, dan Pak Tanaka diminta 「スケジュールを メモに 書[か]いて おいて」.",
            explain: "Perhatikan perbedaan fungsi di Bab 30: 「てあります」 untuk yang sudah selesai (hotel & tiket) dan 「ておきます」 untuk persiapan yang akan dilakukan (oleh-oleh oleh wanita, jadwal memo oleh Tanaka).",
            optionExplains: [
              "A (Salah): Hotel sudah dipesan (予約[よやく]して あります).",
              "B (Salah): Tiket Shinkansen sudah dibeli (買[か]って あります).",
              "C (Salah): Yang membeli oleh-oleh sore ini adalah pembicara wanita.",
              "D (Benar): Sesuai permintaan kepada Tanaka dan jawabannya 「すぐ 書[か]いて おきます」."
            ]
          },
          {
            id: "ch30_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang karyawan baru bertanya tentang tempat jadwal libur dan jadwal dinas kepala bagian.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、来月[らいげつ]の 休[やす]みの カレンダーは どこに ありますか。",
                id: "Permisi, kalender libur bulan depan ada di mana ya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ああ、あれなら 入口[いりぐち]の 壁[かべ]に 貼[は]って ありますよ。",
                id: "Oh, kalau itu sudah ditempel di dinding pintu masuk lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ありがとうございます。そこに 部長[ぶちょう]の 出張[しゅっちょう]の 予定[よてい]も 書[か]いて ありますか。",
                id: "Terima kasih. Apakah jadwal perjalanan dinas kepala bagian juga sudah ditulis di sana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、出張[しゅっちょう]の 予定[よてい]は まだ カレンダーには 書[か]いて ありません。パソコンの ファイルに 入[い]れて ありますから、そちらを 見[み]て ください。",
                id: "Tidak, jadwal dinasnya belum ditulis di kalender. Sudah dimasukkan ke dalam file di komputer, jadi silakan lihat yang itu."
              }
            ],
            prompt: "来月[らいげつ]の 休[やす]みの カレンダーは どこに ありますか。",
            promptId: "Di manakah kalender libur bulan depan berada?",
            options: [
              "机[つくえ]の 引[ひ]き出[だ]しの 中[なか]",
              "入口[いりぐち]の 壁[かべ]",
              "部長[ぶちょう]の パソコンの 中[なか]",
              "会議室[かいぎしつ]の テーブルの 上[うえ]"
            ],
            optionsRomaji: [
              "Tsukue no hikidashi no naka",
              "Iriguchi no kabe",
              "Buchou no pasokon no naka",
              "Kaigishitsu no teeburu no ue"
            ],
            optionsId: [
              "Di dalam laci meja",
              "Di dinding pintu masuk",
              "Di dalam komputer kepala bagian",
              "Di atas meja ruang rapat"
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena sang wanita mengatakan 「入[はい]り口[ぐち]の 壁[かべ]に 貼[は]って ありますよ」.",
            explain: "Soal ini memisahkan dua lokasi: kalender libur ada di dinding pintu masuk (壁[かべ]に 貼[は]って あります), sedangkan jadwal perjalanan dinas ada di file komputer (パソコンの ファイルに 入[い]れて あります).",
            optionExplains: [
              "A (Salah): Laci meja tidak disebutkan.",
              "B (Benar): Lokasi kalender libur sesuai ucapan wanita.",
              "C (Salah): Yang ada di file komputer adalah jadwal perjalanan dinas kepala bagian, bukan kalender libur.",
              "D (Salah): Meja ruang rapat tidak disebutkan."
            ]
          },
          {
            id: "ch30_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Setelah selesai rapat, seseorang hendak mematikan AC ruangan tetapi rekannya mencegah.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "会議[かいぎ]が 終[お]わりましたね。エアコンを 消[け]しましょうか。",
                id: "Rapatnya sudah selesai ya. Apakah AC-nya saya matikan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、次[つぎ]の グループが すぐ 使[つか]いますから、そのまま つけて おいて ください。",
                id: "Jangan, kelompok berikutnya akan segera memakai ruangan ini, jadi tolong biarkan tetap menyala saja."
              }
            ],
            prompt: "「そのまま つけて おいて ください」には どんな 意味[いみ]が ありますか。",
            promptId: "Apa makna dari ungkapan 「そのまま つけて おいて ください」?",
            options: [
              "次[つぎ]に 使[つか]う 人[ひと]の ために、今[いま]の 状態[じょうたい]を 変[か]えずに 残[のこ]して ほしいという 意味[いみ]",
              "部屋[へや]が 暑[あつ]すぎるので、もっと 強[つよ]く して ほしいという 意味[いみ]",
              "エアコンが 壊[こわ]れて いるので 修理[しゅうり]して ほしいという 意味[いみ]",
              "みんなが 帰[かえ]る とき 必[かなら]ず 消[け]して ほしいという 意味[いみ]"
            ],
            optionsRomaji: [
              "Tsugi ni tsukau hito no tame ni, ima no joutai o kaezu ni nokoshite hoshii to iu imi",
              "Heya ga atsusugiru node, motto tsuyoku shite hoshii to iu imi",
              "Eakon ga kowarete iru node shuurishite hoshii to iu imi",
              "Minna ga kaeru toki kanarazu keshite hoshii to iu imi"
            ],
            optionsId: [
              "Meminta agar kondisi saat ini dibiarkan tetap seperti itu tanpa diubah demi pengguna berikutnya",
              "Meminta agar AC dibesarkan karena ruangan terlalu panas",
              "Meminta agar AC diperbaiki karena rusak",
              "Meminta agar selalu mematikan AC saat semua pulang"
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena salah satu penggunaan khas 「～て おきます」 (Bab 30) adalah mempertahankan kondisi yang sudah ada untuk keperluan berikutnya (そのまま ～て おきます).",
            explain: "Selain bermakna 'melakukan persiapan sebelumnya', 「V-て おきます」 juga digunakan untuk 'membiarkan suatu keadaan tetap seperti itu sementara waktu' seperti 「そのまま つけて おく」 atau 「窓[まど]を 開[ひら]けて おく」.",
            optionExplains: [
              "A (Benar): Menjelaskan fungsi kedua dari 「～て おきます」 yaitu mempertahankan kondisi demi keperluan berikutnya.",
              "B (Salah): Tidak ada permintaan menambah suhu/kekuatan AC.",
              "C (Salah): AC berfungsi normal, tidak rusak.",
              "D (Salah): Justru meminta untuk TIDAK mematikannya sekarang."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 30 (Sesi 3): Tantangan JLPT N4 — Hasil Disengaja vs Persiapan",
        grammarFocus: "他動詞[たどうし] + ～てあります / ～ておきます / まだ～ています",
        questions: [
          {
            id: "ch30_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua panitia mengecek persiapan pesta penyambutan karyawan baru malam ini.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今晩[こんばん]の 歓迎会[かんげいかい]、レストランの 予約[よやく]は もう して ありますか。",
                id: "Untuk pesta penyambutan malam ini, apakah reservasi restorannya sudah dilakukan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、駅前[えきまえ]の 店[みせ]を 6時[ろくじ]に 予約[よやく]して あります。名前[なまえ]の カードも 作[つく]って 机[つくえ]の 上[うえ]に 置[お]いて ありますよ。",
                id: "Ya, restoran di depan stasiun sudah dipesan untuk jam 6. Kartu nama juga sudah dibuat dan diletakkan di atas meja."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "料理[りょうり]は もう 決[き]めて ありますか。",
                id: "Apakah makanannya juga sudah ditentukan?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、料理[りょうり]は まだ 決[き]めて いません。新[あたら]しい 人[ひと]の 好[す]き嫌[きら]いを 聞[き]いてから 注文[ちゅうもん]しようと 思[おも]って います。花束[はなたば]は きのう 店[みせ]に 頼[たの]んで おきました。",
                id: "Belum, makanannya belum ditentukan. Saya berencana memesan setelah menanyakan kesukaan karyawan baru. Kalau buket bunga sudah saya pesan kemarin di toko."
              }
            ],
            prompt: "今晩[こんばん]の 歓迎会[かんげいかい]で、まだ 決[き]めて いない ことは 何[なん]ですか。",
            promptId: "Dalam pesta penyambutan malam ini, hal apakah yang belum ditentukan?",
            options: [
              "レストランの 予約[よやく]",
              "名前[なまえ]の カード",
              "注文[ちゅうもん]する 料理[りょうり]",
              "プレゼントの 花束[はなたば]"
            ],
            optionsRomaji: [
              "Resutoran no yoyaku",
              "Namae no kaado",
              "Chuumonsuru ryouri",
              "Purezento no hanataba"
            ],
            optionsId: [
              "Reservasi restoran",
              "Kartu nama",
              "Makanan yang akan dipesan",
              "Buket bunga hadiah"
            ],
            answer: 2,
            quickAnswer: "Jawabannya C karena reservasi restoran, kartu nama, dan buket bunga sudah beres, sedangkan 「料理[りょうり]は まだ 決[き]めて いません」.",
            explain: "Perhatikan kontras antara hal yang sudah selesai (「予約[よやく]して あります」「置[お]いて あります」「頼[たの]んで おきました」) dan yang belum diputuskan (「まだ 決[き]めて いません」).",
            optionExplains: [
              "A (Salah): Restoran sudah dipesan untuk jam 6 (予約[よやく]して あります).",
              "B (Salah): Kartu nama sudah dibuat dan diletakkan di meja.",
              "C (Benar): Dinyatakan jelas 「料理[りょうり]は まだ 決[き]めて いません」.",
              "D (Salah): Buket bunga sudah dipesan kemarin (きのう 店[みせ]に 頼[たの]んで おきました)."
            ]
          },
          {
            id: "ch30_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang guru memberikan tugas persiapan kelas sebelum mengakhiri pelajaran hari ini.",
            audioLines: [
              {
                speaker: "先生[せんせい]",
                gender: "female",
                slot: 0,
                jp: "来週[らいしゅう]の 授業[じゅぎょう]は 30課[さんじゅっか]の 会話[かいわ]を します。週末[しゅうまつ]に 教科書[きょうかしょ]を 25ページまで 読[よ]んで おいて ください。",
                id: "Pelajaran minggu depan kita akan membahas percakapan Bab 30. Di akhir pekan silakan baca buku pelajaran sampai halaman 25 terlebih dahulu."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "先生[せんせい]、漢字[かんじ]の 練習[れんしゅう]も して おいた ほうが いいですか。",
                id: "Bu Guru, apakah latihan Kanji juga sebaiknya dikerjakan dulu?"
              },
              {
                speaker: "先生[せんせい]",
                gender: "female",
                slot: 0,
                jp: "漢字[かんじ]の テストは 再来週[さらいしゅう]ですから、今週[こんしゅう]は しなくても いいですよ。それより、新[あたら]しい 言葉[ことば]の 意味[いみ]を 辞書[じしょ]で 調[しら]べて おいて くださいね。",
                id: "Tes Kanji masih dua minggu lagi, jadi minggu ini tidak usah dulu tidak apa-apa. Daripada itu, tolong cari dulu arti kata-kata baru di kamus ya."
              }
            ],
            prompt: "学生[がくせい]は 来週[らいしゅう]の 授業[じゅぎょう]までに 何[なに]を して おきますか。",
            promptId: "Apa yang harus disiapkan mahasiswa sebelum pelajaran minggu depan?",
            options: [
              "教科書[きょうかしょ]を 読[よ]んで、新[あたら]しい 言葉[ことば]を 調[しら]べます。",
              "漢字[かんじ]の 練習[れんしゅう]と テストの 勉強[べんきょう]を します。",
              "25ページを コピーして、先生[せんせい]に 出[だ]します。",
              "辞書[じしょ]を 買[か]って、会話[かいわ]を 全部[ぜんぶ] 書[か]きます。"
            ],
            optionsRomaji: [
              "Kyoukasho o yonde, atarashii kotoba o shirabemasu.",
              "Kanji no renshuu to tesuto no benkyou o shimasu.",
              "Nijuugopeeji o kopiishite, sensei ni dashimasu.",
              "Jisho o katte, kaiwa o zenbu kakimasu."
            ],
            optionsId: [
              "Membaca buku pelajaran dan mencari arti kata-kata baru.",
              "Berlatih Kanji dan belajar untuk tes.",
              "Memfotokopi halaman 25 dan menyerahkannya kepada guru.",
              "Membeli kamus dan menulis seluruh percakapan."
            ],
            answer: 0,
            quickAnswer: "Jawabannya A karena guru meminta membaca buku hingga halaman 25 dan mencari arti kosakata baru di kamus (keduanya memakai 「～て おいて ください」), sementara latihan Kanji tidak perlu minggu ini.",
            explain: "Dalam soal instruksi kelas JLPT, opsi pengecoh sering mengambil hal yang ditolak guru («漢字[かんじ]の テストは 再来週[さらいしゅう]ですから、今週[こんしゅう]は しなくても いい»). Fokus pada dua perintah positif 「読[よ]んで おいて」「調[しら]べて おいて」.",
            optionExplains: [
              "A (Benar): Gabungan kedua tugas persiapan yang diminta oleh guru.",
              "B (Salah): Guru menyatakan minggu ini tidak perlu mengerjakan persiapan tes Kanji.",
              "C (Salah): Tidak ada perintah memfotokopi atau mengumpulkan halaman 25.",
              "D (Salah): Tidak ada perintah membeli kamus atau menyalin percakapan."
            ]
          },
          {
            id: "ch30_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di gedung kantor, seorang karyawan membawa kardus besar dan bertanya kepada petugas fasilitas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、この 荷物[にもつ]、しばらく 廊下[ろうか]に 置[お]いて おいても いいですか。",
                id: "Permisi, barang ini apakah boleh saya taruh sementara di koridor?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa jawaban yang tepat dari petugas tersebut?",
            options: [
              "はい、廊下[ろうか]に 並[なら]べて ありましたよ。",
              "いいえ、じゃまに なりますから、部屋[へや]の 中[なか]に しまって おいて ください。",
              "いいえ、荷物[にもつ]が まだ 開[あ]いて いますよ。",
              "はい、きのう 部屋[へや]を 掃除[そうじ]して おきました。"
            ],
            optionsRomaji: [
              "Hai, rouka ni narabete arimashita yo.",
              "Iie, jama ni narimasu kara, heya no naka ni shimatte oite kudasai.",
              "Iie, nimotsu ga mada aite imasu yo.",
              "Hai, kinou heya o soujishite okimashita."
            ],
            optionsId: [
              "Ya, kemarin sudah ditata di koridor kok.",
              "Tidak, nanti mengganggu, jadi tolong simpan ke dalam ruangan saja.",
              "Tidak, barangnya masih terbuka lho.",
              "Ya, kemarin saya sudah membersihkan ruangan lebih dulu."
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena menaruh kardus di koridor akan menghalangi jalan (じゃまに なります), sehingga petugas meminta menyimpannya ke dalam ruangan dengan 「しまって おいて ください」.",
            explain: "Pola 「しまって おきます」 (membereskan/menyimpan ke tempatnya terlebih dahulu) sangat sering muncul di Bab 30 bersama alasan praktis seperti 「じゃまに なりますから」.",
            optionExplains: [
              "A (Salah): Bentuk lampau 「ありました」 tidak menjawab izin meletakkan sekarang.",
              "B (Benar): Penolakan sopan disertai alasan dan instruksi alternatif yang tepat.",
              "C (Salah): Tidak menjawab izin penempatan barang di koridor.",
              "D (Salah): Membicarakan bersih-bersih kemarin, tidak relevan."
            ]
          },
          {
            id: "ch30_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Nuansa & Ekspresi (発話表現[はつわひょうげん]・ニュアンス)",
            situation: "Seorang anak pulang ke rumah dan melihat masakan di atas meja makan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あ、テーブルの 上[うえ]に 夕飯[ゆうはん]が 並[なら]べて ありますね。もう 食[た]べても いいですか。",
                id: "Wah, di atas meja makan malamnya sudah ditata ya. Sudah boleh dimakan?"
              },
              {
                speaker: "母[はは]",
                gender: "female",
                slot: 1,
                jp: "お父[とう]さんが まだ 帰[かえ]って いないから、もう 少[すこ]し 待[ま]って ね。冷[さ]めないように、お皿[さら]に ラップを かけて おきましたよ。",
                id: "Ayah masih belum pulang, jadi tunggu sebentar lagi ya. Supaya tidak dingin, piringnya sudah Ibu tutup dengan plastik pembungkus."
              }
            ],
            prompt: "お母[かあ]さんの 「ラップを かけて おきましたよ」には どんな ニュアンスが ありますか。",
            promptId: "Nuansa apa yang terkandung dalam ucapan Ibu 「ラップを かけて おきましたよ」?",
            options: [
              "誰[だれ]が ラップを かけたのか 分[わ]からないという ニュアンス",
              "料理[りょうり]を 温[あたた]かい まま 保[たも]つために、あらかじめ 準備[じゅんび]したという ニュアンス",
              "間違[まちが]えて ラップを かけて しまったという 後悔[こうかい]の ニュアンス",
              "今[いま]から 急[いそ]いで ラップを かけるという 予定[よてい]の ニュアンス"
            ],
            optionsRomaji: [
              "Dare ga rappu o kaketa no ka wakaranai to iu nyuansu",
              "Ryouri o atatakai mama tamotsu tame ni, arakajime junbishita to iu nyuansu",
              "Machigaete rappu o kakete shimatta to iu koukai no nyuansu",
              "Ima kara isoide rappu o kakeru to iu yotei no nyuansu"
            ],
            optionsId: [
              "Nuansa tidak tahu siapa yang memasang plastik pembungkusnya",
              "Nuansa sudah melakukan persiapan sebelumnya demi menjaga makanan tetap hangat",
              "Nuansa penyesalan karena tidak sengaja memasang plastik pembungkus",
              "Nuansa rencana akan segera memasang plastik pembungkus sekarang"
            ],
            answer: 1,
            quickAnswer: "Jawabannya B karena 「冷[ひ]めないように ～て おきました」 menunjukkan tindakan antisipatif yang sengaja dilakukan ibu sebelum ayah pulang agar makanan tetap hangat.",
            explain: "Dialog ini merangkum tiga pola utama Bab 30 sekaligus: 「並[なら]べて あります」 (hasil penataan disengaja), 「まだ 帰[かえ]って いない」 (keadaan belum pulang), dan 「かけて おきました」 (tindakan antisipatif demi tujuan 「冷[ひ]めないように」).",
            optionExplains: [
              "A (Salah): Pelakunya jelas yaitu ibu sendiri.",
              "B (Benar): Menangkap tujuan antisipatif dan persiapan dari 「～て おきました」.",
              "C (Salah): Penyesalan menggunakan 「～て しまいました」, bukan 「～て おきました」.",
              "D (Salah): Bentuk lampau 「おきました」 menunjukkan sudah selesai dilakukan sebelumnya."
            ]
          }
        ]
      }
    ]
  };
})();
