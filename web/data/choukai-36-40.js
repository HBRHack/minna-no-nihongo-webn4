/* CHOUKAI (聴解) N4 — Minna no Nihongo II Edisi 2, Bab 36–40 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["36"] = {
    bab: 36,
    title: "聴解 Bab 36 — Tujuan (～ように) & Kebiasaan (～ようにしています)",
    grammarFocus: "～ように (tujuan), ～ようになりました (perubahan kemampuan/kebiasaan), ～ようにしています (mengusahakan), ～ようにしてください",
    questions: [
      {
        id: "ch36_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban yang benar adalah B karena pujian atas perubahan kemampuan (読めるようになりました) paling wajar dijawab dengan usaha rutin yang dilakukan setiap hari (覚えるようにしています).",
        explain: "Pembicara memuji perubahan kemampuan dengan ～ようになりました ('sudah menjadi bisa'). Balasan paling alami adalah menjelaskan kebiasaan yang diusahakan secara rutin dengan ～ようにしています ('berusaha membiasakan diri ...') disertai から sebagai alasan.",
        optionExplains: [
          "A Salah: 読まないようにしています berarti berusaha tidak membaca setiap hari, bertentangan dengan pujian bahwa ia makin bisa membaca kanji.",
          "B Benar: 毎日少しずつ覚えるようにしていますから secara alami menjelaskan usaha rutin di balik perubahan kemampuan membaca kanji.",
          "C Salah: 忘れるようにしてください ('tolong usahakan supaya lupa') tidak masuk akal dan tidak sopan sebagai tanggapan pujian.",
          "D Salah: まだ読めないようになりました secara tata bahasa dan makna janggal karena bertolak belakang dengan pujian dan kata まだ."
        ]
      },
      {
        id: "ch36_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawaban yang benar adalah D karena wanita itu berkata akan segera memeriksa alamat terlebih dahulu (すぐ確認してから) sebelum pergi ke kantor pos.",
        explain: "Perhatikan pola tujuan 届くように ('agar tiba') dan 間違えないように ('agar tidak salah'), serta imbauan 確かめるようにしてください ('usahakan untuk memastikan'). Kunci urutan tugas (まず) ada pada kalimat terakhir: すぐ確認してから郵便局へ行きます.",
        optionExplains: [
          "A Salah: tidak ada instruksi untuk menelepon pabrik dalam percakapan.",
          "B Salah: paket harus dikirim pagi hari ini (今日の午前中) agar tiba paling lambat besok, bukan dikirim besok.",
          "C Salah: atasan menyetujui agar dokumen dimasukkan bersama paket (一緒に入れます), bukan dipisahkan.",
          "D Benar: atasan meminta memeriksa alamat sebelum mengirim (出す前に住所を必ず確かめるようにしてください), dan wanita itu langsung mengonfirmasi akan mengeceknya dulu."
        ]
      },
      {
        id: "ch36_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解)",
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
        quickAnswer: "Jawaban yang benar adalah A karena pria itu berkata setelah lewat jam 8 malam ia berusaha sebisa mungkin tidak makan apa pun (8時を過ぎたらできるだけ何も食べないようにしています).",
        explain: "Kalimat kunci memakai pola tujuan negatif 太らないように ('supaya tidak gemuk') diikuti kebiasaan yang diusahakan 食べないようにしています ('berusaha tidak makan'). Kata できるだけ ('sebisa mungkin') diparafrasekan di pilihan A menjadi なるべく.",
        optionExplains: [
          "A Benar: 8時のあとはなるべく食べないこと adalah parafrase tepat dari 夜8時を過ぎたらできるだけ何も食べないようにしています.",
          "B Salah: ia berenang setiap minggu (毎週), bukan setiap malam (毎晩).",
          "C Salah: jam 8 yang disebut adalah batas waktu makan, bukan waktu tidur.",
          "D Salah: ia justru tidak makan apa pun setelah jam 8 agar tidak gemuk, bukan makan makanan manis."
        ]
      },
      {
        id: "ch36_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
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
        quickAnswer: "Jawaban yang benar adalah C karena pola 食べられるようになりました menunjukkan perubahan dari dulunya tidak bisa menjadi sekarang sudah bisa makan sedikit demi sedikit.",
        explain: "Soal ini membedakan dua nuansa Bab 36: 食べられるようになりました menyatakan perubahan kondisi/kemampuan dari sebelumnya (前は絶対に食べられませんでした), sedangkan 週に一回ぐらいは食べるようにしています menyatakan kebiasaan rutin yang diusahakan, bukan berarti makan setiap hari.",
        optionExplains: [
          "A Salah: dulu ia sama sekali tidak bisa makan natto (前は絶対に食べられませんでした), bukan suka sejak awal.",
          "B Salah: kebalikannya, akhir-akhir ini ia sudah mulai bisa makan sedikit demi sedikit.",
          "C Benar: tepat menangkap makna perubahan kemampuan 食べられるようになりました.",
          "D Salah: ia secara tegas menyangkal makan setiap hari (毎日じゃないです) dan hanya mengusahakan sekitar seminggu sekali."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["37"] = {
    bab: 37,
    title: "聴解 Bab 37 — Kalimat Pasif (受身形) & Pencipta (～によって)",
    grammarFocus: "Bentuk Pasif (受身形 / ～られる), pasif langsung, pasif kerugian (迷惑の受身), pencipta/penemu (～によって), bahan (～から/～で)",
    questions: [
      {
        id: "ch37_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban yang benar adalah C karena pertanyaan 'kelihatan tidak bersemangat' cocok dijawab dengan pengalaman tidak menyenangkan dalam bentuk pasif kerugian (足を踏まれたんです).",
        explain: "Isyarat dengar 元気がないですね ('tidak bersemangat') menuntut alasan kejadian buruk. Pola 迷惑の受身 (pasif kerugian) [bagian tubuh] を 踏まれた ('kaki saya diinjak') mengekspresikan rasa kesal/dirugikan secara alami.",
        optionExplains: [
          "A Salah: dipuji atasan (褒められてうれしい) adalah hal menyenangkan, tidak cocok dengan kondisi tidak bersemangat.",
          "B Salah: diundang ke pesta (招待されました) juga kabar baik, bukan alasan tampak murung.",
          "C Benar: 今朝、電車の中で足を踏まれたんです adalah bentuk pasif kerugian yang sangat alami untuk menjelaskan penyebab suasana hati buruk.",
          "D Salah: membahas pelukis sebuah lukisan (～によってかかれました) sama sekali tidak nyambung dengan pertanyaan kondisi diri."
        ]
      },
      {
        id: "ch37_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawaban yang benar adalah A karena rekan wanitanya menyarankan agar pertama-tama segera melapor kepada polisi (まずすぐ警官に話して).",
        explain: "Pria tersebut menggunakan pasif kerugian 泥棒にかばんを盗られた ('tas saya dicuri pencuri'). Untuk pertanyaan urutan tugas (まず), dengarkan penanda まず ('pertama-tama') → 警官に話して, baru diikuti それから ('lalu') → 部長にも連絡する.",
        optionExplains: [
          "A Benar: rekan kerja secara eksplisit menyebut まずすぐ警官に話して sebagai langkah pertama.",
          "B Salah: menghubungi kepala departemen (部長に連絡する) adalah langkah kedua setelah melapor ke polisi (それから).",
          "C Salah: membeli tas baru tidak dibicarakan dalam dialog.",
          "D Salah: tidak disarankan mencari pencuri sendiri di stasiun."
        ]
      },
      {
        id: "ch37_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解)",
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
        quickAnswer: "Jawaban yang benar adalah D karena museum ini dirancang oleh arsitek terkenal Jepang (日本の有名な建築家によって設計されました) dan dinding dalamnya terbuat dari kayu (中の壁はこの町の木で造られています).",
        explain: "Pola pasif karya/bangunan memakai ～によって + V-受身 (建築家によって設計されました = 'dirancang oleh arsitek'). Bahan fisik yang masih terlihat bentuknya memakai ～で造られています (外は石、中の壁は木). Hati-hati terhadap jebakan kebalikan luar vs dalam.",
        optionExplains: [
          "A Salah: perancangnya adalah arsitek Jepang (日本の有名な建築家), bukan ilmuwan asing (外国の科学者).",
          "B Salah: pemandu membantah 全部石 dengan いいえ; hanya bagian luar yang dari batu.",
          "C Salah: terbalik — bagian luar dari batu (外は石), sedangkan kayu dipakai untuk dinding dalam (中の壁).",
          "D Benar: menggabungkan kedua informasi kunci secara akurat (arsitek Jepang + dinding dalam dari kayu)."
        ]
      },
      {
        id: "ch37_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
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
        quickAnswer: "Jawaban yang benar adalah B karena dua bentuk pasif kerugian (雨に降られて dan 母に叱られた) serta ungkapan 大変でした menunjukkan ia mengalami malam yang sial dan tidak menyenangkan.",
        explain: "Dalam bahasa Jepang, kata kerja intransitif seperti 降ります yang diubah ke pasif (雨に降られました) membawa nuansa 迷惑 (merasa dirugikan/kehujanan), berbeda dari sekadar 雨が降りました. Ditambah pasif langsung 母に叱られた ('dimarahi ibu') dan komentar ついていませんでしたね ('sial sekali'), nuansanya jelas negatif.",
        optionExplains: [
          "A Salah: ia dimarahi ibu (叱られた), bukan dipuji (褒められた).",
          "B Benar: tepat menangkap nuansa pasif kerugian ganda (kehujanan + dimarahi ibu) yang membuatnya merasa tidak enak/sial.",
          "C Salah: ia tidak membawa payung dan basah kuyup; tidak ada yang meminjaminya payung.",
          "D Salah: 雨に降られて大変でした menandakan ia kerepotan oleh hujan, bukan senang karena sejuk."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["38"] = {
    bab: 38,
    title: "聴解 Bab 38 — Nominalisasi (～のは / ～のが / ～のを)",
    grammarFocus: "Nominalisasi V-辞書形 + のは [KS], ～のが 好き/上手, ～のを 忘れました/知っています, penegas ～のは [N] です",
    questions: [
      {
        id: "ch38_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban yang benar adalah A karena pola V-辞書形 + のを忘れました (切るのを忘れました) adalah tanggapan alami ketika baru sadar lupa mematikan komputer.",
        explain: "Di depan 忘れました wajib menggunakan nominalisasi のを (bukan ことを). Pilihan A (あ、いけない！切るのを忘れました) langsung menjawab pertanyaan konfirmasi apakah sudah mematikan daya komputer.",
        optionExplains: [
          "A Benar: 切るのを忘れました ('lupa mematikan') diikuti tindakan segera 今消して来ます sangat tepat secara tata bahasa dan situasi.",
          "B Salah: 切るのが上手です ('pandai mematikan daya') tidak sesuai konteks pertanyaan ya/tidak tentang sudah dimatikan atau belum.",
          "C Salah: pola penegas 切ったのは会議室です keliru makna karena ruang rapat tidak bisa mematikan daya, atau tidak menjawab pertanyaan.",
          "D Salah: menjawab はい lalu menyatakan 知らない tidak nyambung dengan pertanyaan apakah ia sudah mematikannya."
        ]
      },
      {
        id: "ch38_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Di ruang kantor, staf senior perempuan mengingatkan staf baru laki-laki tentang surat edaran (回覧).",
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
        quickAnswer: "Jawaban yang benar adalah C karena pria itu berkata akan segera mengecap stempel terlebih dahulu (すぐ押してから) sebelum menyerahkannya kepada Bu Sato.",
        explain: "Peringatan はんこを押すのを忘れないでください ('jangan lupa mengecap stempel') memakai pola V-辞書形 + のを忘れないでください. Urutan tindakannya jelas di kalimat terakhir: すぐ押してから佐藤さんに渡します.",
        optionExplains: [
          "A Salah: ia sudah membacanya tadi (さっき読みました) dan tidak diminta membaca ulang.",
          "B Salah: menyerahkan ke Bu Sato dilakukan setelah mengecap stempel (押してから), bukan langsung sekarang.",
          "C Benar: ia lupa mengecap stempel dan memutuskan segera mengecapnya dulu sebelum mengoper surat edaran.",
          "D Salah: merapikan dokumen tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch38_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解)",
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
        quickAnswer: "Jawaban yang benar adalah B karena wanita itu sudah tahu Pak Tanaka dirawat (入院していたのは知っていましたが), tetapi baru kaget mendengar beliau sudah keluar minggu lalu (もう退院したんですね).",
        explain: "Pola V-た + のを知っていますか menanyakan apakah lawan bicara mengetahui suatu peristiwa. Perhatikan kontras partikel が: 入院していたのは知っていましたが ('tahu bahwa dirawat, TETAPI...') diikuti reaksi terkejut えっ、本当ですか…もう退院したんですね.",
        optionExplains: [
          "A Salah: ia menyatakan secara langsung sudah mengetahui kabar rawat inap tersebut (入院していたのは知っていました).",
          "B Benar: ia terkejut mendengar Pak Tanaka sudah keluar dari rumah sakit minggu lalu (先週退院したの).",
          "C Salah: keduanya berbicara sebagai rekan sekantor yang sudah mengenal Pak Tanaka.",
          "D Salah: ia sudah tahu Pak Tanaka dirawat di rumah sakit."
        ]
      },
      {
        id: "ch38_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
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
        explain: "Dialog ini menguji pola penegas ～のは [Nama] です bersama ～のが好き/上手. Dengarkan baik-baik siapa yang dipasangkan dengan tiap aktivitas: olahraga di luar → ユカさん; merapikan kamar, memasak, dan merawat hewan (世話をするのも好き) → ミカさん.",
        optionExplains: [
          "A Salah: yang suka berolahraga di luar ruangan adalah Yuka (好きなのはユカさんです), bukan Mika.",
          "B Salah: kebalikannya, Mika justru pandai merapikan kamar dengan rapi (きちんと整理するのが上手).",
          "C Salah: sejak awal ditegaskan bahwa sifat mereka sangat berbeda (性格はずいぶん違います).",
          "D Benar: sesuai konfirmasi そうです dari pria tersebut dan tambahan informasi tentang kesukaan merawat hewan."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["39"] = {
    bab: 39,
    title: "聴解 Bab 39 — Sebab-Akibat Emosi (～て/～で) & Alasan Sopan (～ので)",
    grammarFocus: "Sebab-akibat V-て / KS-くて / N で (emosi & akibat alami), alasan sopan ～ので, 途中で",
    questions: [
      {
        id: "ch39_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban yang benar adalah D karena permintaan maaf akibat kecelakaan di tengah jalan (途中で事故があって) paling wajar ditanggapi dengan empati (大変でしたね) lalu mempersilakan duduk.",
        explain: "Pola sebab-akibat 途中で事故があって遅れてしまいました menggunakan bentuk て untuk kejadian tak terduga di perjalanan. Respons atasan yang wajar di kantor adalah menunjukkan empati (それは大変でしたね) dan langsung mengajak melanjutkan rapat (どうぞ座ってください).",
        optionExplains: [
          "A Salah: よかったですね dipakai untuk kabar baik, bukan saat bawahan mengalami hambatan kecelakaan.",
          "B Salah: おめでとうございます adalah ucapan selamat, sangat tidak pantas untuk keterlambatan.",
          "C Salah: menyuruh melihat kecelakaan sekali lagi tidak masuk akal.",
          "D Benar: それは大変でしたね menunjukkan simpati yang alami diikuti ajakan duduk di ruang rapat."
        ]
      },
      {
        id: "ch39_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        explain: "Saat meminta izin secara sopan (早退してもいいでしょうか), pembicara wajib memakai ～ので (熱もあるので), bukan ～て. Perhatikan pula siapa yang mengerjakan dokumen: 書類は私がやっておきます ('saya [atasan] yang akan mengerjakannya'), sehingga wanita itu cukup pulang awal dan ke rumah sakit.",
        optionExplains: [
          "A Salah: dokumen hari ini diambil alih oleh kepala departemen (私がやっておきます).",
          "B Benar: atasan mengizinkan pulang awal (すぐ帰って) dan menyarankan langsung ke rumah sakit (病院へ行ってください).",
          "C Salah: tidak ada pembicaraan tentang rapat bersama.",
          "D Salah: ia diminta segera pulang, bukan beristirahat di kantor sampai sore."
        ]
      },
      {
        id: "ch39_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解)",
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
        quickAnswer: "Jawaban yang benar adalah C karena tamu itu menelepon untuk meminta handuk (タオルがないので) sekaligus menanyakan cara pakai AC yang rumit (複雑でわからない).",
        explain: "Dialog ini memadukan dua pola sebab-akibat Bab 39 secara berdampingan: permintaan sopan memakai ～ので (タオルがないので、持って来ていただけませんか), sedangkan ketidakmampuan/keadaan alami memakai KS-な + で (複雑でわからない).",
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
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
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
        quickAnswer: "Jawaban yang benar adalah A karena pria itu lega melihat pengumuman lulus (安心して = ほっとして) dan ibunya menangis bahagia karena sangat senang (うれしくて泣いていました).",
        explain: "Pola Bab 39 V-て / KS-くて dipakai untuk penyebab reaksi emosi: 通知を見て安心しました ('lega setelah melihat pemberitahuan', sinonim ほっとした) dan ニュースを聞いてうれしくて泣いていました ('menangis karena senang mendengar kabar'). Jangan terkecoh oleh kata 泣いていました — alasannya adalah うれしくて (senang), bukan sedih!",
        optionExplains: [
          "A Benar: ほっとした adalah padanan alami dari 安心した, dan うれしくて泣いていた berarti sangat gembira (とても喜んだ).",
          "B Salah: mereka lulus ujian; bukan kecewa (がっかり) ataupun sedih (悲しんだ).",
          "C Salah: rasa malu (恥ずかしい) tidak disebutkan sama sekali.",
          "D Salah: ibu menangis terharu bahagia, bukan marah (怒ってしまった)."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["40"] = {
    bab: 40,
    title: "聴解 Bab 40 — Kalimat Tanya Sisipan (～か / ～かどうか) & ～てみます",
    grammarFocus: "Kalimat tanya sisipan [Kata Tanya] ～か & ～かどうか (ya/tidak), mencoba aksi ～てみます, ukuran ～さ",
    questions: [
      {
        id: "ch40_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban yang benar adalah B karena permintaan izin mencoba celana (はいてみてもいいですか) paling tepat dibalas dengan mempersilakan ke ruang pas (はい、どうぞ。試着室はあちらでございます).",
        explain: "Kalimat pelanggan menggabungkan pertanyaan sisipan ya/tidak サイズが合うかどうか ('apakah ukurannya pas atau tidak') dengan permohonan izin mencoba はいてみてもいいですか ('bolehkah mencoba memakainya'). Pramuniaga menjawab dengan mempersilakan dan mengarahkan ke ruang pas (試着室).",
        optionExplains: [
          "A Salah: menolak dengan alasan pramuniaga sudah memakainya sendiri tidak masuk akal.",
          "B Benar: はい、どうぞ mempersilakan pelanggan mencoba dan menunjukkan lokasi ruang pas secara sopan.",
          "C Salah: pelanggan sudah memegang/menunjuk celananya (このズボン), jadi menjawab tidak tahu letaknya tidak nyambung.",
          "D Salah: kata 数えます dipakai untuk menghitung jumlah benda, bukan memeriksa kecocokan ukuran pakaian."
        ]
      },
      {
        id: "ch40_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
        situation: "Dua rekan kantor sedang mengatur persiapan pesta tutup tahun (忘年会) perusahaan.",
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
        quickAnswer: "Jawaban yang benar adalah C karena pria itu diminta memastikan kehadiran Pak Suzuki di pesta ronde kedua lewat email sebelum memesan restoran (予約する前に…メールで確かめてみてください).",
        explain: "Dialog ini menampilkan kedua pola pertanyaan sisipan Bab 40 sekaligus: kata tanya 何人出席するか ('berapa orang yang hadir') tanpa どうか, dan pertanyaan ya/tidak 二次会にも参加するかどうか ('apakah ikut ronde kedua atau tidak'). Kunci urutan tugas ada di レストランを予約する前に…確かめてみてください.",
        optionExplains: [
          "A Salah: memesan restoran dilakukan setelah mengonfirmasi ke Pak Suzuki (予約する前に).",
          "B Salah: tidak ada pembicaraan mengenai mengganti lokasi pesta.",
          "C Benar: langkah pertama yang disepakati (すぐ送ってみます) adalah mengirim email konfirmasi kepada Pak Suzuki.",
          "D Salah: total peserta utama (20 orang) sudah diketahui dan tidak diminta dihitung ulang."
        ]
      },
      {
        id: "ch40_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin Penting (ポイント理解)",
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
        quickAnswer: "Jawaban yang benar adalah A karena setelah ditimbang berat kopernya 18 kilo (di bawah batas 20 kilo) sehingga bisa langsung diterima petugas (そのままお預かりできます).",
        explain: "Perhatikan kosa kata dan tata bahasa Bab 40: 何時に出発するか (pertanyaan sisipan WH), 20キロ以下かどうか (pertanyaan sisipan ya/tidak tanpa だ sebelum かどうか), 重さ (nominalisasi sifat 重い→重さ), dan 量ってみます (mencoba menimbang). Hasil 18キロ masuk kategori 20キロ以下.",
        optionExplains: [
          "A Benar: berat koper 18 kilo berarti 20キロ以下, dan petugas menyatakan 大丈夫ですよ、そのままお預かりできます.",
          "B Salah: 18 kilo berada di bawah 20 kilo, bukan 20キロ以上.",
          "C Salah: petugas justru menimbang kopernya untuk mengecek batas berat.",
          "D Salah: yang diuji adalah beratnya (重さ), bukan ukuran panjang/lebar yang kebesaran."
        ]
      },
      {
        id: "ch40_4",
        mondaiType: "nuance",
        mondaiLabel: "Pemahaman Nuansa & Maksud (発話表現)",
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
        quickAnswer: "Jawaban yang benar adalah D karena wanita itu menawarkan latihan di depannya (練習してみませんか) untuk menenangkan pria yang khawatir apakah bisa berbicara lancar saat kontes nanti.",
        explain: "Pria tersebut mengungkapkan kecemasan memakai pola ～かどうか心配です (本番で上手に話せるかどうか、とても心配なんです). Tanggapan wanita dengan 大丈夫ですよ dan ajakan halus 練習してみませんか ('bagaimana kalau mencoba berlatih?') dimaksudkan untuk membantu meredakan rasa cemas tersebut.",
        optionExplains: [
          "A Salah: formulir pendaftaran sudah dicek bagian depan dan belakang tanpa disebutkan ada kesalahan.",
          "B Salah: pria itu sudah mengisi formulir pendaftaran untuk tampil di kontes.",
          "C Salah: wanita itu hanya menawarkan menjadi pendengar latihan (私の前で), tidak menyebut dirinya ikut kontes.",
          "D Benar: tepat menangkap maksud empati wanita tersebut atas kekhawatiran pria itu (上手に話せるかどうか心配 → うまく話せるか心配している)."
        ]
      }
    ]
  };
})();
