/* Latihan Menyimak (聴解) N4 — Minna no Nihongo II Edisi 2, Bab 26–30 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["26"] = {
    bab: 26,
    title: "聴解 Bab 26 — Penjelasan Situasi (～んです), Permintaan Halus & Saran",
    grammarFocus: "～んです / ～んですが、～ていただけませんか / ～たらいいですか",
    questions: [
      {
        id: "ch26_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawabannya B karena lawan bicara meminta saran tempat membuang sampah dengan 「どこに 出したら いいですか」, sehingga jawaban yang tepat adalah petunjuk lokasi.",
        explain: "Pola 「～んですが、どこに V-たら いいですか」 dipakai untuk menjelaskan kebutuhan lalu meminta saran atau petunjuk tempat. Respon naturalnya adalah memberi instruksi lokasi yang jelas.",
        optionExplains: [
          "A (Salah): Menyatakan dirinya belum membuang sampah, bukan menjawab pertanyaan lokasi pembuangan.",
          "B (Benar): Memberikan petunjuk tempat secara jelas sesuai pertanyaan 「どこに 出したら いいですか」.",
          "C (Salah): Menjelaskan bahwa ia bersih-bersih kemarin, tidak menjawab pertanyaan tempat membuang sampah.",
          "D (Salah): Membicarakan membeli barang, tidak nyambung dengan konteks membuang sampah."
        ]
      },
      {
        id: "ch26_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya C karena sang wanita memberi arahan 「まず、そちらへ 取りに 行って ください」 merujuk ke ruang tata usaha lantai 3.",
        explain: "Pria itu memakai 「～んですが、見て いただけませんか」 untuk meminta tolong dan 「どこで もらったら いいですか」 untuk meminta saran. Petunjuk kunci ada di kalimat terakhir dengan kata 「まず」 (pertama-tama).",
        optionExplains: [
          "A (Salah): Mesin tidak rusak, hanya kehabisan kertas (紙が なくなったんです).",
          "B (Salah): Memfotokopi 30 lembar adalah tujuannya, tetapi baru bisa dilakukan setelah mengambil kertas.",
          "C (Benar): Wanita itu secara eksplisit mengarahkan untuk terlebih dahulu mengambil kertas di ruang tata usaha lantai 3.",
          "D (Salah): Kertas tersedia di ruang tata usaha lantai 3, tidak perlu membeli ke toko."
        ]
      },
      {
        id: "ch26_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya A karena pria itu menjelaskan alasan sebenarnya dengan 「じつは 国から 両親が 来るんです。空港へ 迎えに 行くんです」.",
        explain: "Waspadai jebakan 「仕事が 忙しいんですか」 yang langsung disangkal dengan 「いいえ、仕事は 暇なんですが」. Alasan inti selalu muncul setelah penanda 「じつは」 disertai pola penjelas 「～んです」.",
        optionExplains: [
          "A (Benar): Ia secara jelas menjelaskan alasan sebenarnya bahwa orang tuanya datang dan ia harus menjemput mereka di bandara.",
          "B (Salah): Ia justru menyangkal sibuk bekerja dengan mengatakan 「仕事は 暇なんですが」.",
          "C (Salah): Tidak ada informasi tentang sakit atau kondisi tubuh yang kurang baik.",
          "D (Salah): Ia tidak berencana istirahat di rumah, melainkan menjemput orang tua."
        ]
      },
      {
        id: "ch26_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現・ニュアンス)",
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
        explain: "Pola 「[alasan] んですが、～て いただけませんか」 berfungsi memperhalus permintaan kepada atasan, petugas, atau orang yang lebih tua. Mengawali kalimat dengan 「まだ 電話が ないんですが」 membantu lawan bicara memahami alasan permintaan.",
        optionExplains: [
          "A (Salah): Ia belum punya telepon, sehingga meminta bantuan orang lain untuk menghubungi perusahaan gas.",
          "B (Salah): Ia meminta tolong menghubungi lewat telepon, bukan menanyakan arah jalan.",
          "C (Salah): Bentuk 「～て いただけませんか」 adalah bentuk permintaan sopan, bukan perintah tegas.",
          "D (Benar): Gabungan 「～んですが」 (penjelasan situasi) dan 「～て いただけませんか」 (permintaan halus) menunjukkan sopan santun khas Bab 26."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["27"] = {
    bab: 27,
    title: "聴解 Bab 27 — Bentuk Potensial (可能形), 見えます/聞こえます & しか～ない",
    grammarFocus: "可能形 / 見えます・聞こえます / できます / ～しか～ない / は (kontras)",
    questions: [
      {
        id: "ch27_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawabannya A karena langsung menjawab kemampuan menulis dengan 「ひらがなしか 書けません」 sekaligus mengontraskan kemampuan membaca Kanji memakai partikel 「は」.",
        explain: "Pertanyaan memakai bentuk potensial 「書けますか」 (bisa menulis?). Jawaban A memadukan 「しか + negatif」 (hanya bisa Hiragana) dan partikel kontras 「は」 (membaca Kanji sedikit bisa).",
        optionExplains: [
          "A (Benar): Menjawab pertanyaan kemampuan menulis secara tepat dengan pola 「～しか 書けません」 dan kontras 「漢字は 少し 読めます」.",
          "B (Salah): 「見えます」 berarti terlihat secara alami oleh mata, tidak nyambung dengan pertanyaan kemampuan menulis.",
          "C (Salah): Membicarakan meminjam buku di perpustakaan, di luar topik pertanyaan.",
          "D (Salah): Membicarakan membeli pena, bukan kemampuan menulis Kanji."
        ]
      },
      {
        id: "ch27_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya D karena tenis hanya tersedia pada hari kerja (平日しか できない), sehingga pada hari Minggu mereka sepakat berenang di kolam renang.",
        explain: "Perhatikan dua kata kunci Bab 27: 「できました」 (baru selesai dibangun) dan 「平日しか できない」 (hanya bisa di hari kerja). Karena mereka pergi hari Minggu, pilihannya jatuh pada kolam renang (プールで 泳ぎましょう).",
        optionExplains: [
          "A (Salah): Tenis hanya bisa dimainkan pada hari kerja (平日しか できない), bukan hari Minggu.",
          "B (Salah): Mereka tidak merencanakan kegiatan berbelanja.",
          "C (Salah): Mereka tetap jadi pergi pada hari Minggu, bukan menunda sampai hari kerja.",
          "D (Benar): Di kalimat terakhir pria itu sepakat 「日曜日は プールで 泳ぎましょう」."
        ]
      },
      {
        id: "ch27_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya B karena apartemennya memiliki pemandangan gunung dari jendela (山が 見えます) dan di malam hari terdengar suara kereta (夜は 電車の 音が 聞こえます).",
        explain: "Dialog ini menguji 「見えます / 聞こえます」 (terlihat/terdengar secara alami) dan kontras 「昼は 静かですが、夜は…」. Dengarkan pasangan kondisi siang vs malam secara teliti.",
        optionExplains: [
          "A (Salah): Kamarnya agak sempit (少し 狭い), dan yang terlihat adalah gunung (山), bukan laut.",
          "B (Benar): Cocok persis dengan 「窓から 山が よく 見えます」 dan 「夜は 電車の 音が 聞こえます」.",
          "C (Salah): Hanya siang hari yang tenang; malam hari terdengar suara kereta.",
          "D (Salah): Berlawanan dengan isi dialog yang justru menyebut gunung terlihat jelas."
        ]
      },
      {
        id: "ch27_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現・ニュアンス)",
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
        quickAnswer: "Jawabannya C karena 「一番 後ろの 席しか 買えませんでした」 bernuansa kurang puas, lalu dikontraskan bahwa suara terdengar jelas tetapi wajah penyanyi tidak jelas terlihat.",
        explain: "Pola 「～しか～ません」 selalu membawa nuansa 'hanya segitu / kurang memuaskan', diperkuat dengan kontras 「音は よく 聞こえましたが、顔は あまり 見えませんでした」.",
        optionExplains: [
          "A (Salah): Pria itu justru mengatakan suaranya terdengar dengan baik (音は よく 聞こえました).",
          "B (Salah): Penggunaan 「しか 買えませんでした」 menunjukkan keterbatasan dan rasa kecewa, bukan kepuasan.",
          "C (Benar): Menangkap nuansa 「しか～ませんでした」 dan kontras antara suara yang bagus serta pandangan yang kurang jelas.",
          "D (Salah): Ia tetap berhasil membeli tiket dan menonton konser, hanya saja kursinya paling belakang."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["28"] = {
    bab: 28,
    title: "聴解 Bab 28 — Aksi Bersamaan (～ながら), Kebiasaan & Deret Alasan (～し)",
    grammarFocus: "～ながら / ～ています (kebiasaan) / ～し～し / それで",
    questions: [
      {
        id: "ch28_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawabannya C karena menanggapi pertanyaan kebiasaan 「毎朝 走って いるんですか」 sekaligus menjelaskan cara melakukannya dengan 「音楽を 聞きながら」.",
        explain: "Bentuk 「～ています」 yang didampingi kata waktu berulang seperti 「毎朝」 menyatakan kebiasaan rutin. Di dalam V1-ながら V2, aksi utama berada di belakang (走っています = berlari) sambil melakukan V1 (音楽を 聞きながら).",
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
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya D karena pria itu menjelaskan penyebabnya tepat sebelum penghubung 「それで」: 「来月 試験が あるんです」.",
        explain: "Dalam Bab 28, 「それで」 menghubungkan sebab di kalimat pertama dengan akibat/tindakan di kalimat kedua. Begitu mendengar 「それで」, perhatikan kalimat tepat sebelumnya untuk menemukan alasan utamanya.",
        optionExplains: [
          "A (Salah): Menonton TV hanyalah kegiatan penyerta saat makan malam (テレビを 見ながら), bukan alasan belajar Kanji.",
          "B (Salah): Ia berlatih sendiri di rumah, tidak menyebut diajari guru di kantor.",
          "C (Salah): Tidak ada pembahasan soal tidak sempat memasak makan malam.",
          "D (Benar): Kalimat 「来月 試験が あるんです。それで、毎晩 1時間 勉強して います」 secara langsung menyatakan alasannya."
        ]
      },
      {
        id: "ch28_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現・ニュアンス)",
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
        quickAnswer: "Jawabannya A karena deretan 「店長も 親切だし、おいしい 料理も 食べられるし」 bernuansa memuji banyak sisi positif yang membuatnya betah.",
        explain: "Pola 「～し、～し」 dengan partikel 「も」 menyiratkan bahwa ada beberapa alasan bagus sekaligus (bahkan masih ada kelebihan lain yang tidak disebutkan). Selain itu, 「アルバイトを しながら 大学に 通って いる」 menegaskan bahwa kuliah (V2) adalah aktivitas utamanya.",
        optionExplains: [
          "A (Benar): Menangkap dengan tepat nuansa positif dari deretan alasan 「～し、～し」 yang membuat ia menikmati kerjanya.",
          "B (Salah): Ia justru menyangkal bahwa pekerjaannya berat dengan 「ううん、楽しいですよ」.",
          "C (Salah): Manajernya justru ramah (親切だし), bukan galak.",
          "D (Salah): Dalam 「アルバイトを しながら 大学に 通って いる」, aksi utamanya adalah kuliah (V2), bukan kerja paruh waktu."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["29"] = {
    bab: 29,
    title: "聴解 Bab 29 — Keadaan Hasil (自動詞+ています) & ～てしまいます",
    grammarFocus: "自動詞 + ～ています / ～てしまいました (selesai tuntas vs penyesalan)",
    questions: [
      {
        id: "ch29_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawabannya D karena 「割って しまいました」 menyatakan kecelakaan yang disesalkan, sehingga respons alami pertama adalah menanyakan keselamatan lawan bicara.",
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
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya A karena lampu sudah padam (消えています), jendela masih terbuka (開いています), dan sang wanita mengambil tugas menutup jendela.",
        explain: "Dengarkan bentuk kata kerja intransitif + 「ています」 untuk mengecek kondisi benda: 「電気が 消えて います」 (lampu sudah mati) dan 「窓が 開いて います」 (jendela terbuka). Pembagian tugasnya: wanita menutup jendela, pria mengunci pintu.",
        optionExplains: [
          "A (Benar): Sang wanita berkata 「じゃあ、わたしは 窓を 閉めます」 karena satu jendela masih terbuka.",
          "B (Salah): Lampu ruang rapat sudah dalam keadaan padam (電気は 消えて います).",
          "C (Salah): Mengunci pintu masuk adalah tugas Pak Suzuki (男の人), bukan wanita itu.",
          "D (Salah): Ia tidak langsung pulang karena harus menutup jendela terlebih dahulu."
        ]
      },
      {
        id: "ch29_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya C karena penyebab keterlambatannya adalah 「電車が 事故で 止まって しまったんです」 sehingga ia harus berjalan kaki.",
        explain: "Ada dua peristiwa 「～て しまいました」 dalam dialog: kereta berhenti karena kecelakaan (penyebab telat) dan lupa payung di kereta (kejadian tambahan yang disesalkan). Jangan tertukar antara penyebab telat dan kejadian lupa payung.",
        optionExplains: [
          "A (Salah): Ia memang lupa payung di kereta, tetapi tidak kembali mengambilnya—ia langsung datang tanpa payung.",
          "B (Salah): Hujan tidak menjadi penyebab ia gagal keluar rumah.",
          "C (Benar): Di baris kedua ia langsung menjelaskan alasan telatnya: 「電車が 事故で 止まって しまったんです」.",
          "D (Salah): Ia tidak tersesat atau salah jalan."
        ]
      },
      {
        id: "ch29_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現・ニュアンス)",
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
        promptId: "Apa makna ungkapan 「書いて しまいました」 yang diucapkan wanita tersebut?",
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
        quickAnswer: "Jawabannya B karena 「全部 書いて しまいました」 diikuti 「もう 部長に 出しました」 menunjukkan makna penyelesaian tuntas, bukan penyesalan.",
        explain: "「V-て しまいます」 memiliki dua makna berbeda: (1) selesai 100% / tuntas (sering bersama 「全部」「もう」) dan (2) penyesalan/tak sengaja. Petunjuk 「全部」 dan 「もう 部長に 出しました」 memastikan maknanya adalah selesai tuntas.",
        optionExplains: [
          "A (Salah): Tidak ada kesalahan penulisan ataupun nada menyesal dalam dialog.",
          "B (Benar): Kata kunci 「全部」 dan reaksi kagum 「早いですね！」 menegaskan makna selesai sepenuhnya.",
          "C (Salah): Laporan sudah diserahkan kepada kepala bagian, bukan hilang atau terlupa.",
          "D (Salah): Ia sudah menyelesaikan semuanya, bukan masih setengah jalan."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["30"] = {
    bab: 30,
    title: "聴解 Bab 30 — Keadaan Disengaja (他動詞+てあります) & Persiapan (～ておきます)",
    grammarFocus: "他動詞 + ～てあります / ～ておきます / まだ～ています",
    questions: [
      {
        id: "ch30_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
          "A (Salah): Bertentangan dengan ucapan pria bahwa rapat sudah selesai (会議が 終わりましたね).",
          "B (Salah): Kursinya sudah ada di ruangan dan baru selesai dipakai rapat.",
          "C (Benar): Memberikan alasan logis (siang dipakai lagi) diikuti ungkapan khas Bab 30 「そのままに して おいて ください」.",
          "D (Salah): Membicarakan kursi rusak tidak menjawab tawaran membereskan ruangan."
        ]
      },
      {
        id: "ch30_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya D karena minuman dan piring sudah selesai disiapkan (～てあります), kue dibeli oleh wanita, dan pria akan membersihkan ruangan (掃除を して おきます).",
        explain: "Bedakan dengan teliti antara 「～て あります」 (keadaan yang SUDAH selesai disiapkan sebelumnya: minuman & piring) dan 「～て おきます」 (tindakan persiapan yang AKAN dilakukan sekarang: wanita beli kue, pria bersih-bersih).",
        optionExplains: [
          "A (Salah): Sudah dilakukan sebelumnya, ditandai dengan 「冷蔵庫に 入れて あります」.",
          "B (Salah): Sudah selesai ditata sebelumnya, ditandai dengan 「並べて あります」.",
          "C (Salah): Membeli kue adalah tugas sang wanita (わたしは ケーキを 買って おきます).",
          "D (Benar): Di kalimat terakhir pria itu menyatakan 「わたしは 部屋の 掃除を して おきます」."
        ]
      },
      {
        id: "ch30_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya A karena hujan masih berlangsung (まだ 降っています) dan payung sudah disiapkan di pintu masuk (玄関に 置いて あります).",
        explain: "Dialog ini memadukan 「まだ～ています」 (keadaan yang masih berlanjut hingga sekarang) dengan dua contoh 「[Tempat] に [他動詞]-て あります」 (payung ditaruh di pintu masuk, jadwal ditulis di catatan dinding).",
        optionExplains: [
          "A (Benar): Sesuai persis dengan 「まだ 降って います」 dan 「玄関に 置いて あります」.",
          "B (Salah): Hujan baru diperkirakan reda sore nanti; saat ini masih turun.",
          "C (Salah): Payung berada di pintu masuk (玄関), bukan di dalam kamar.",
          "D (Salah): Jadwal malam ini sudah ditulis di catatan dinding (壁の メモに 書いて あります)."
        ]
      },
      {
        id: "ch30_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現・ニュアンス)",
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
        promptId: "Nuansa apa yang terkandung dalam ucapan 「花が 飾って ありますね」?",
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
        quickAnswer: "Jawabannya B karena kata kerja transitif 「飾る」 + 「てあります」 menyiratkan hasil tindakan yang dilakukan secara sengaja oleh seseorang demi tujuan tertentu (menyambut tamu).",
        explain: "Inilah pembeda terpenting Bab 29 vs Bab 30: 「他動詞 + てあります」 selalu mengimplikasikan adanya pelaku manusia yang sengaja menata/memasang sesuatu demi tujuan tertentu, diperjelas pula oleh jawaban sang pria dengan 「母が 朝 飾って おいたんです」.",
        optionExplains: [
          "A (Salah): Keadaan alami tanpa pelaku manusia memakai kata kerja intransitif + 「ています」 (Bab 29), bukan 「てあります」.",
          "B (Benar): Pola 「花が 飾って あります」 (他動詞 + てあります) menekankan hasil perbuatan sengaja seseorang (ibunya) demi menyambut tamu.",
          "C (Salah): Bukan permintaan untuk masa depan, melainkan komentar atas keadaan yang sudah siap dilihat.",
          "D (Salah): Bunga tersebut sedang dipuji keindahannya (きれいな 花), bukan layu."
        ]
      }
    ]
  };
})();
