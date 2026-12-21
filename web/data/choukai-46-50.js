/* DATA CHOUKAI (聴解) MINNA NO NIHONGO II (N4) BAB 46–50 — EDISI 2 (第2版) */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["46"] = {
    bab: 46,
    title: "聴解[ちょうかい] Bab 46 — Titik Waktu (～ところ), Baru Saja (～ばかり) & Seharusnya (～はず)",
    grammarFocus: "～ところです (baru akan / sedang / baru saja), ～たばかりです, ～はずです",
    questions: [
      {
        id: "ch46_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Seorang rekan kerja menanyakan apakah bahan rapat sudah selesai disiapkan.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "すみません、会議[かいぎ]の 資料[しりょう]は もう できましたか。",
            id: "Permisi, apakah bahan untuk rapatnya sudah selesai?"
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa yang dijawab oleh pria itu?",
        options: [
          "はい、これから 休[やす]む ところです。",
          "すみません、今[いま] ちょうど コピーして いる ところです。すぐ 持[も]って 行[い]きます。",
          "ええ、先週[せんしゅう] 買[か]った ばかりです。",
          "いいえ、昨日[きのう] 始[はじ]まる はずでした。"
        ],
        optionsRomaji: [
          "Hai, korekara yasumu tokoro desu.",
          "Sumimasen, ima choudo kopiishite iru tokoro desu. sugu motte ikimasu.",
          "Ee, senshuu katta bakari desu.",
          "Iie, kinou hajimaru hazu deshita."
        ],
        optionsId: [
          "Ya, sebentar lagi saya akan beristirahat.",
          "Maaf, sekarang pas sedang saya fotokopi. Akan segera saya bawakan.",
          "Ya, baru saja dibeli minggu lalu.",
          "Tidak, seharusnya dimulai kemarin."
        ],
        answer: 1,
        quickAnswer: "Jawaban B: tepat menjawab pertanyaan status bahan rapat dengan pola V-ているところです (sedang dalam proses fotokopi sekarang).",
        explain: "Pola 「今[いま] ちょうど V-ている ところです」 menyatakan bahwa suatu tindakan sedang tepat berlangsung pada saat berbicara, sehingga paling alami untuk merespons pertanyaan apakah bahan rapat sudah selesai.",
        optionExplains: [
          "A salah: tidak nyambung dengan pertanyaan soal kesiapan bahan rapat, justru malah mengatakan akan beristirahat.",
          "B benar: memakai V-ているところです (sedang difotokopi saat ini) dan berjanji segera membawanya.",
          "C salah: bahan rapat dibuat/difotokopi, bukan sesuatu yang dibeli minggu lalu.",
          "D salah: tidak logis menjawab pertanyaan kesiapan bahan dengan mengatakan seharusnya dimulai kemarin."
        ]
      },
      {
        id: "ch46_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Sepasang suami istri berbicara melalui telepon tentang kedatangan paket dan persiapan makan malam.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "もしもし、今[いま] 帰[かえ]って 来[き]た ところ？ 宅配便[たくはいびん]は もう 届[とど]いた？",
            id: "Halo, kamu baru saja pulang? Paketnya sudah sampai?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "うん、たった 今[いま] 家[いえ]に 着[つ]いた ところだよ。でも、まだ 届[とど]いて いないんだ。午前中[ごぜんちゅう]は 留守[るす]だったから、午後[ごご] 3時[さんじ]ごろ また 来[く]る はずだよ。",
            id: "Ya, aku baru saja barusan sampai di rumah. Tapi belum sampai. Karena tadi pagi tidak ada orang di rumah, seharusnya kurirnya datang lagi sekitar pukul 3 sore."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "じゃあ、3時[さんじ]までに 帰[かえ]るから、それまで 待[ま]って いて ね。あ、その 前[まえ]に 夕飯[ゆうはん]の パンを 買[か]って おいて くれる？",
            id: "Kalau begitu aku pulang sebelum jam 3, jadi tunggu sampai waktu itu ya. Oh, sebelum itu tolong belikan roti untuk makan malam ya?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "わかった。今[いま]から すぐ パン屋[や]へ 行[い]って、3時[さんじ] 前[まえ]に 戻[もど]るよ。",
            id: "Oke. Sekarang juga aku langsung pergi ke toko roti, lalu kembali sebelum pukul 3."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は これから まず 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan pria itu pertama-tama setelah ini?",
        options: [
          "宅配便[たくはいびん]の 会社[かいしゃ]へ 電話[でんわ]を かける",
          "午後[ごご] 3時[さんじ]まで ずっと 家[いえ]で 待[ま]つ",
          "パン屋[や]へ 行[い]って パンを 買[か]う",
          "駅[えき]まで 女[おんな]の 人[ひと]を 迎[むか]えに 行[い]く"
        ],
        optionsRomaji: [
          "Takuhaibin no kaisha e denwa o kakeru",
          "Gogo sanji made zutto ie de matsu",
          "Pan'ya e itte pan o kau",
          "Eki made onna no hito o mukaeni iku"
        ],
        optionsId: [
          "Menelepon perusahaan jasa pengiriman paket",
          "Menunggu terus di rumah sampai pukul 3 sore",
          "Pergi ke toko roti untuk membeli roti",
          "Pergi ke stasiun untuk menjemput wanita itu"
        ],
        answer: 2,
        quickAnswer: "Jawaban C: di akhir percakapan pria itu berkata akan segera pergi ke toko roti sekarang juga sebelum kembali menunggu paket jam 3.",
        explain: "Perhatikan isyarat urutan tindakan 「今[いま]から すぐ パン屋[や]へ 行[い]って、3時[じ] 前[まえ]に 戻[もど]るよ」. Meski paket seharusnya tiba sekitar jam 3 (～はずだよ), tindakan pertama yang dilakukan sekarang adalah membeli roti.",
        optionExplains: [
          "A salah: tidak ada rencana menelepon perusahaan kurir karena paket seharusnya diantar ulang jam 3.",
          "B salah: wanita sempat meminta menunggu sampai jam 3, tetapi langsung menambah permintaan membeli roti sebelumnya.",
          "C benar: pria menyatakan 「今[いま]から すぐ パン屋[や]へ 行[い]って」 sebagai tindakan pertamanya.",
          "D salah: wanita akan pulang sendiri sebelum jam 3; tidak ada permintaan menjemput ke stasiun."
        ]
      },
      {
        id: "ch46_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Seorang pelanggan menelepon petugas pusat layanan gas karena kompor gasnya tidak mau menyala.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "すみません、ガスコンロの 具合[ぐあい]が また 悪[わる]いんです。火[ひ]が つかなくて……。",
            id: "Permisi, kondisi kompor gas saya bermasalah lagi. Apinya tidak mau menyala..."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "あれ、おかしいですね。先週[せんしゅう] 部品[ぶひん]を 取[と]り替[か]えた ばかりですから、故障[こしょう]して いる はずは ないんですが。",
            id: "Lho, aneh ya. Karena komponennya baru saja diganti minggu lalu, seharusnya tidak mungkin rusak."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "電池[でんち]も 先月[せんげつ] 新[あたら]しいのに 変[か]えた ばかりなんですけど……。あ、すみません、ガスの 元栓[もとせん]が 閉[し]まって いました！",
            id: "Baterainya juga baru saja saya ganti yang baru bulan lalu padahal... Oh, maaf, keran utama gasnya ternyata tertutup!"
          }
        ],
        prompt: "ガスコンロの 火[ひ]が つかなかった 原因[げんいん]は 何[なん]ですか。",
        promptId: "Apa penyebab api kompor gas tidak menyala?",
        options: [
          "ガスの 元栓[もとせん]が 閉[し]まって いたから",
          "先週[せんしゅう] 部品[ぶひん]を 取[と]り替[か]えなかったから",
          "電池[でんち]が 古[ふる]く なって いたから",
          "ガスコンロが 壊[こわ]れて いたから"
        ],
        optionsRomaji: [
          "Gasu no motosen ga shimatte itakara",
          "Senshuu buhin o torikaenakattakara",
          "Denchi ga furuku natte itakara",
          "Gasukonro ga kowarete itakara"
        ],
        optionsId: [
          "Karena keran utama gasnya tertutup",
          "Karena minggu lalu komponennya tidak diganti",
          "Karena baterainya sudah lama/habis",
          "Karena kompor gasnya rusak"
        ],
        answer: 0,
        quickAnswer: "Jawaban A: penyebab sebenarnya baru disadari pelanggan di akhir kalimat, yaitu keran utama gasnya tertutup.",
        explain: "Pola 「～たばかりです」 dipakai untuk kejadian minggu lalu (部品[ぶひん]を取[と]り替[か]えたばかり) dan bulan lalu (変[か]えたばかり), sehingga petugas yakin 「故障[こしょう]しているはずはない」 (tidak mungkin rusak). Di akhir, pria menyadari penyebab aslinya adalah 「ガスの 元栓[もとせん]が 閉[と]まって いました」.",
        optionExplains: [
          "A benar: pelanggan sendiri langsung menyadari dan mengakui bahwa keran utama gasnya masih tertutup.",
          "B salah: berkebalikan dengan dialog yang menyebut komponen baru saja diganti minggu lalu.",
          "C salah: baterai justru baru saja diganti bulan lalu (先月[せんげつ] 新[あたら]しいのに 変[か]えた ばかり).",
          "D salah: tidak ada kerusakan pada kompor; masalahnya semata karena keran gas tertutup."
        ]
      },
      {
        id: "ch46_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
        situation: "Dua orang teman berbicara lewat telepon menanyakan status keberangkatan bus ke bandara.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "もしもし、ケンジくん？ 空港[くうこう]への バス、もう 出[で]た？",
            id: "Halo, Kenji? Bus ke bandaranya sudah berangkat?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いや、今[いま] ちょうど 出[で]る ところだよ。ドアが 閉[し]まりそうだから、空港[くうこう]に 着[つ]いたら また 連絡[れんらく]するね。",
            id: "Belum, sekarang pas baru akan berangkat. Pintunya sudah mau ditutup, jadi nanti kalau sudah sampai bandara aku kabari lagi ya."
          }
        ],
        prompt: "バスは 今[いま] どんな 状態[じょうたい]ですか。",
        promptId: "Bagaimana keadaan bus saat ini?",
        options: [
          "もう 空港[くうこう]に 着[つ]いた",
          "さっき 出発[しゅっぱつ]して しまった",
          "故障[こしょう]して 動[うご]かなく なった",
          "これから ちょうど 出発[しゅっぱつ]する"
        ],
        optionsRomaji: [
          "Mou kuukou ni tsuita",
          "Sakki shuppatsushite shimatta",
          "Koshoushite ugokanaku natta",
          "Korekara choudo shuppatsusuru"
        ],
        optionsId: [
          "Sudah tiba di bandara",
          "Tadi baru saja terlanjur berangkat",
          "Rusak sehingga tidak bisa berjalan",
          "Tepat baru akan berangkat sekarang"
        ],
        answer: 3,
        quickAnswer: "Jawaban D: bentuk kamus 「出[で]る ところだよ」 ditambah 「ドアが 閉[と]まりそう」 menandakan bus tepat baru akan berangkat.",
        explain: "Bedakan tiga bentuk ところです: 「出[で]る ところ」 (bentuk kamus = baru akan berangkat), 「出[で]て いる ところ」 (sedang keluar), dan 「出[で]た ところ」 (baru saja berangkat). Kata 「ちょうど」 dan 「ドアが 閉[と]まりそう」 memperkuat momen tepat sebelum berangkat.",
        optionExplains: [
          "A salah: ia baru akan menghubungi lagi nanti setelah tiba di bandara.",
          "B salah: makna ini hanya cocok jika kalimatnya menggunakan bentuk lampau 「出[で]た ところ」.",
          "C salah: tidak ada informasi mengenai bus yang rusak.",
          "D benar: 「今[いま] ちょうど 出[で]る ところだよ」 berarti tepat pada detik-detik akan berangkat."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 46 (Sesi 2): Aktivitas Harian, Masak & Janji",
        grammarFocus: "～ところです (baru akan / sedang / baru saja), ～たばかりです, ～はずです",
        questions: [
          {
            id: "ch46_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang teman menelepon untuk menanyakan apakah kamu sudah berangkat keluar dari rumah.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "もしもし、もう 家[いえ]を 出[で]ましたか。",
                id: "Halo, apakah kamu sudah keluar rumah?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh pria itu?",
            options: [
              "はい、これから 寝[ね]る ところです。",
              "いいえ、先週[せんしゅう] 帰[かえ]って 来[き]た ばかりです。",
              "あ、ちょうど 今[いま]、靴[くつ]を 履[は]いて 出[で]かける ところです。",
              "ええ、明日[あした]の 朝[あさ] 着[つ]く はずですよ。"
            ],
            optionsRomaji: [
              "Hai, korekara neru tokoro desu.",
              "Iie, senshuu kaette kita bakari desu.",
              "A, choudo ima, kutsu o haite dekakeru tokoro desu.",
              "Ee, ashita no asa tsuku hazu desu yo."
            ],
            optionsId: [
              "Ya, sebentar lagi saya akan tidur.",
              "Tidak, saya baru saja pulang minggu lalu.",
              "Oh, tepat sekarang saya sedang memakai sepatu dan baru akan berangkat.",
              "Ya, seharusnya tiba besok pagi."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: 「ちょうど 今[いま]、出[で]かける ところです」 (bentuk kamus + ところです) tepat menyatakan baru akan berangkat saat ini juga.",
            explain: "Pertanyaan menanyakan apakah lawan bicara sudah keluar rumah. Respon C memakai 「ちょうど 今[いま]、V-る ところです」 untuk menjelaskan bahwa ia tepat pada detik ini akan berangkat keluar.",
            optionExplains: [
              "A salah: tidak nyambung menjawab 'akan tidur' saat ditanya apakah sudah keluar rumah.",
              "B salah: 'baru pulang minggu lalu' tidak menjawab posisi keberangkatan sekarang.",
              "C benar: memakai bentuk kamus 「出[で]かける ところです」 yang bermakna baru akan berangkat tepat saat ini.",
              "D salah: tidak logis menyatakan seharusnya tiba besok pagi."
            ]
          },
          {
            id: "ch46_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di dapur restoran, dua staf sedang menyiapkan makan siang untuk tamu yang dijadwalkan datang pukul 12.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今[いま]、野菜[やさい]を 切[き]った ところです。次[つぎ]は 何[なに]を しましょうか。",
                id: "Sekarang saya baru saja selesai memotong sayuran. Selanjutnya saya harus melakukan apa?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ありがとう。わたしは 今[いま] スープを 温[あたた]めて いる ところなの。お客[きゃく]さまは 12時[じゅうにじ]に いらっしゃる はずだから、あと 10分[じゅっぷん]しか ないわ。",
                id: "Terima kasih. Saya sekarang sedang menghangatkan sup. Karena tamu seharusnya tiba pukul 12, waktunya tinggal 10 menit lagi."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "じゃあ、急[いそ]いで テーブルに お 皿[さら]を 並[なら]べましょうか。",
                id: "Kalau begitu, apakah sebaiknya saya cepat-cepat menata piring di meja?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "ええ、お 願[ねが]い。パンは もう 焼[や]けて あるから、お 皿[さら]を お 願[ねが]いね。",
                id: "Ya, tolong ya. Rotinya sudah dipanggang, jadi tolong urus piringnya ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu setelah ini?",
            options: [
              "テーブルに お 皿[さら]を 並[なら]べる",
              "スープを 温[あたた]める",
              "パンを 焼[や]く",
              "野菜[やさい]を 切[き]る"
            ],
            optionsRomaji: [
              "Teeburu ni o-sara o naraberu",
              "Suupu o atatameru",
              "Pan o yaku",
              "Yasai o kiru"
            ],
            optionsId: [
              "Menata piring di atas meja",
              "Menghangatkan sup",
              "Memanggang roti",
              "Memotong sayuran"
            ],
            answer: 0,
            quickAnswer: "Jawaban A: wanita menyetujui usulan pria untuk menata piring di meja karena roti sudah matang dan sup sedang dihangatkan wanita.",
            explain: "Dialog ini memadukan tiga bentuk ところ/はず: pria baru selesai memotong sayur (切[き]った ところ), wanita sedang menghangatkan sup (温[あたた]めて いる ところ), tamu seharusnya datang jam 12 (いらっしゃる はず). Tugas pria selanjutnya adalah menata piring.",
            optionExplains: [
              "A benar: wanita menyetujui langsung dengan 「お 皿[さら]を お 願[ねが]いね」.",
              "B salah: sup sedang dihangatkan oleh wanita.",
              "C salah: roti sudah selesai dipanggang sebelumnya (もう 焼[や]けて ある).",
              "D salah: memotong sayuran baru saja diselesaikan pria (切[き]った ところです)."
            ]
          },
          {
            id: "ch46_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua teman mengobrol tentang sepeda yang baru dibeli si pria tetapi sudah rusak.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "先月[せんげつ] 買[か]った ばかりの 自転車[じてんしゃ]が、もう 壊[こわ]れて しまったんだ。",
                id: "Sepeda yang baru saja aku beli bulan lalu, ternyata sudah rusak."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "えっ、先月[せんげつ] 買[か]った ばかりなのに？ じゃあ、まだ 保証書[ほしょうしょ]が ある はずでしょう？ 店[みせ]で 無料[むりょう]で 直[なお]して もらえるよ。",
                id: "Hah, padahal baru saja dibeli bulan lalu? Kalau begitu, seharusnya masih ada kartu garansi dong? Bisa diperbaiki gratis di toko lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "それが、店[みせ]で 買[か]ったんじゃなくて、卒業[そつぎょう]する 友達[ともだち]から 安[やす]く 譲[ゆず]って もらったんだ。だから 保証書[ほしょうしょ]は ないんだよ。",
                id: "Masalahnya, aku bukan membelinya di toko, melainkan dibeli murah dari teman yang akan lulus. Jadi tidak ada kartu garansi."
              }
            ],
            prompt: "どうして 無料[むりょう]で 直[なお]して もらえませんか。",
            promptId: "Mengapa sepeda itu tidak bisa diperbaiki secara gratis?",
            options: [
              "保証書[ほしょうしょ]の 期限[きげん]が 切[き]れて しまったから",
              "修理[しゅうり]の 店[みせ]が もう 閉[し]まって いるから",
              "自転車[じてんしゃ]を 買[か]って から 1年[いちねん] たったから",
              "店[みせ]ではなく 友達[ともだち]から 買[か]って 保証書[ほしょうしょ]が ないから"
            ],
            optionsRomaji: [
              "Hoshousho no kigen ga kirete shimatta kara",
              "Shuuri no mise ga mou shimatte iru kara",
              "Jitensha o katte kara ichinen tatta kara",
              "Mise dewa naku tomodachi kara katte hoshousho ga nai kara"
            ],
            optionsId: [
              "Karena masa berlaku kartu garansinya sudah habis",
              "Karena toko perbaikannya sudah tutup",
              "Karena sudah lewat 1 tahun sejak membeli sepeda",
              "Karena membelinya dari teman bukan dari toko sehingga tidak ada garansi"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: pria menjelaskan ia membelinya bekas dari teman yang akan lulus, sehingga tidak memiliki kartu garansi.",
            explain: "Wanita menduga seharusnya ada garansi (ある はずでしょう) karena baru dibeli bulan lalu (先月[せんげつ] 買[か]った ばかり). Namun pria meluruskan alasan ketiadaan garansi karena bukan dibeli di toko melainkan dari teman.",
            optionExplains: [
              "A salah: bukan habis masa berlaku, melainkan memang tidak ada kartu garansi.",
              "B salah: toko yang tutup tidak dibahas dalam percakapan.",
              "C salah: pria membelinya baru bulan lalu (先月[せんげつ] 買[か]った ばかり).",
              "D benar: pria mendapatkannya dari teman yang lulus sehingga tidak ada kartu garansi."
            ]
          },
          {
            id: "ch46_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Seorang karyawan baru bercerita kepada manajernya bahwa ia masih belum terbiasa dengan sistem komputer kantor.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、今年[ことし]の 4月[しがつ]に 入社[にゅうしゃ]した ばかりなので、この システムの 使[つか]い方[かた]が まだ よく わからなくて……。",
                id: "Maaf, karena saya baru saja masuk perusahaan pada bulan April tahun ini, saya masih belum begitu paham cara memakai sistem ini..."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "大丈夫[だいじょうぶ]ですよ。だれでも 最初[さいしょ]は そうですから、ゆっくり 覚[おぼ]えて ください。",
                id: "Tidak apa-apa. Semua orang awalnya begitu kok, jadi silakan pelajari pelan-pelan."
              }
            ],
            prompt: "「4月[しがつ]に 入社[にゅうしゃ]した ばかり」は どんな 気持[きも]ちを 表[あらわ]して いますか。",
            promptId: "Perasaan apakah yang diungkapkan oleh 「4月[つき]に 入社[にゅうしゃ]した ばかり」?",
            options: [
              "今[いま] ちょうど 会社[かいしゃ]の 玄関[げんかん]に 入[はい]った 瞬間[しゅんかん]だ",
              "入社[にゅうしゃ]してから まだ 時間[じかん]が たって いないと 感[かん]じて いる",
              "もう すぐ 会社[かいしゃ]を 辞[や]める つもりだ",
              "来月[らいげつ]の 4月[しがつ]に 入社[にゅうしゃ]する 予定[よてい]だ"
            ],
            optionsRomaji: [
              "Ima choudo kaisha no genkan ni haitta shunkan da",
              "Nyuusha shite kara mada jikan ga tatte inai to kanjite iru",
              "Mou sugu kaisha o yameru tsumori da",
              "Raigetsu no shigatsu ni nyuusha suru yotei da"
            ],
            optionsId: [
              "Tepat pada detik ini baru melangkah masuk pintu depan perusahaan",
              "Merasa bahwa waktu sejak masuk kerja masih sangat singkat/baru",
              "Berencana segera berhenti dari perusahaan",
              "Dijadwalkan masuk perusahaan pada bulan April bulan depan"
            ],
            answer: 1,
            quickAnswer: "Jawaban B: 「～たばかり」 menyatakan perasaan subjektif pembicara bahwa suatu peristiwa masih terasa sangat baru meski sudah lewat beberapa waktu.",
            explain: "Berbeda dengan 「～たところ」 yang merujuk pada waktu tepat beberapa detik/menit lalu, 「～たばかり」 (seperti 「4月[つき]に 入社[にゅうしゃ]した ばかり」) mengungkapkan persepsi subjektif bahwa kejadian itu masih baru saja berlalu.",
            optionExplains: [
              "A salah: makna tepat detik itu memakai 「～たところです」, bukan 「～たばかり」 untuk bulan April.",
              "B benar: menyatakan perasaan bahwa sejak bergabung di bulan April waktunya terasa masih baru.",
              "C salah: tidak ada niat berhenti bekerja.",
              "D salah: kata kerja lampau 「入社[にゅうしゃ]した」 berarti sudah bergabung, bukan rencana bulan depan."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 46 (Sesi 3): Analisis Ketepatan Waktu & Kepastian",
        grammarFocus: "Perbedaan ～たところ vs ～たばかり, ～ているところ, ～はずがない / ～はずです",
        questions: [
          {
            id: "ch46_s3_1",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di kantor, dua karyawan membicarakan pengiriman laporan bulanan yang perlu diperiksa oleh kepala seksi.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あのう、今月[こんげつ]の レポート、もう 本社[ほんしゃ]へ 送[おく]りましたか。",
                id: "Anu, laporan bulan ini apakah sudah dikirim ke kantor pusat?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "いいえ、今[いま] ちょうど メールを 書[か]いて いる ところです。あと 5分[ごふん]で 送[おく]れますよ。",
                id: "Belum, sekarang pas sedang menulis emailnya. Lima menit lagi bisa dikirim."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "ちょっと 待[ま]って ください。さっき 課長[かちょう]が 数字[すうじ]を チェックしたいと 言[い]って いましたよ。課長[かちょう]は 今[いま] 昼[ひる]ごはんを 食[た]べに 出[で]た ばかりだから、1時[いちじ]ごろ 戻[もど]る はずです。",
                id: "Tunggu sebentar. Tadi Pak Kabag/Kasi bilang ingin memeriksa angkanya. Karena Pak Kasi baru saja keluar untuk makan siang, seharusnya beliau kembali sekitar pukul 1."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "そうですか。じゃあ、先[さき]に 送[おく]らないで、課長[かちょう]が 戻[もど]ってから 見[み]て もらいます。",
                id: "Begitu ya. Kalau begitu, saya tidak mengirimnya dulu, dan setelah Pak Kasi kembali saya akan minta beliau memeriksanya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから どう しますか。",
            promptId: "Apa yang akan dilakukan pria itu setelah ini?",
            options: [
              "あと 5分[ごふん]で 本社[ほんしゃ]へ メールを 送[おく]る",
              "課長[かちょう]が 戻[もど]るまで 待[ま]って チェックして もらう",
              "昼[ひる]ごはんを 食[た]べに 外[そと]へ 出[で]かける",
              "数字[すうじ]を 全部[ぜんぶ] 書[か]き直[なお]して 帰[かえ]る"
            ],
            optionsRomaji: [
              "Ato gofun de honsha e meeru o okuru",
              "Kachou ga modoru made matte chekku shite morau",
              "Hirugohan o tabeni soto e dekakeru",
              "Suuji o zenbu kakinaoshite kaeru"
            ],
            optionsId: [
              "Mengirim email ke kantor pusat dalam 5 menit lagi",
              "Menunggu sampai kepala seksi kembali lalu meminta dicek",
              "Pergi keluar untuk makan siang",
              "Menulis ulang semua angka lalu pulang"
            ],
            answer: 1,
            quickAnswer: "Jawaban B: setelah mendengar kepala seksi ingin mengecek angka dan baru keluar makan siang (1時[じ]ごろ 戻[もど]る はず), pria memutuskan menunggu dan meminta dicek dulu.",
            explain: "Awalnya pria sedang menulis email untuk dikirim dalam 5 menit (書[か]いて いる ところです), tetapi wanita memberi tahu rencana kepala seksi yang baru saja pergi makan siang (出[で]た ばかり). Keputusan akhir pria ada di kalimat terakhir.",
            optionExplains: [
              "A salah: rencana mengirim dalam 5 menit dibatalkan setelah mendapat informasi dari wanita.",
              "B benar: pria berkata 「先[さき]に 送[おく]らないで、課長[かちょう]が 戻[もど]ってから 見[み]て もらいます」.",
              "C salah: yang pergi makan siang adalah kepala seksi, bukan pria itu.",
              "D salah: tidak ada perintah menulis ulang seluruh laporan lalu pulang."
            ]
          },
          {
            id: "ch46_s3_2",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang penumpang bertanya kepada petugas peron mengenai keterlambatan kereta ekspres.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、10時[じゅうじ] 15分[じゅうごふん]に 出[で]る はずの 電車[でんしゃ]が まだ 来[こ]ないんですが。",
                id: "Permisi, kereta yang seharusnya berangkat pukul 10.15 belum juga datang."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "申[もう]し訳[わけ] ございません。先[さき]ほど 前[まえ]の 駅[えき]の 近[ちか]くで 強[つよ]い 雨[あめ]が 降[ふ]ったため、安全[あんぜん]を 確認[かくにん]して おりました。電車[でんしゃ]は たった 今[いま] 前[まえ]の 駅[えき]を 出[で]た ところですので、あと 5分[ごふん]ほどで 参[まい]ります。",
                id: "Mohon maaf. Tadi turun hujan deras di dekat stasiun sebelumnya, sehingga kami melakukan pemeriksaan keamanan. Keretanya baru saja meninggalkan stasiun sebelumnya, jadi akan tiba sekitar 5 menit lagi."
              }
            ],
            prompt: "電車[でんしゃ]は どうして 遅[おく]れて いますか。",
            promptId: "Mengapa keretanya mengalami keterlambatan?",
            options: [
              "駅[えき]の 信号[しんごう]が 故障[こしょう]したから",
              "乗客[じょうきゃく]が 多[おお]くて ドアが 閉[し]まらなかったから",
              "強[つよ]い 雨[あめ]のため 安全[あんぜん]を 確認[かくにん]して いたから",
              "運転手[うんてんしゅ]が 時間[じかん]を 間違[まちが]えたから"
            ],
            optionsRomaji: [
              "Eki no shingou ga koshoushita kara",
              "Joukyaku ga ookute doa ga shimaranakatta kara",
              "Tsuyoi ame no tame anzen o kakuninshite ita kara",
              "Untenshu ga jikan o machigaeta kara"
            ],
            optionsId: [
              "Karena lampu sinyal stasiun rusak",
              "Karena penumpang terlalu banyak sehingga pintu tidak bisa menutup",
              "Karena hujan deras sehingga dilakukan pemeriksaan keamanan",
              "Karena masinis salah melihat jadwal"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: petugas menjelaskan penyebab keterlambatan adalah hujan deras di dekat stasiun sebelumnya dan pemeriksaan keselamatan.",
            explain: "Perhatikan kalimat alasan 「強[つよ]い 雨[あめ]が 降[ふ]ったため、安全[あんぜん]を 確認[かくにん]して おりました」 dan posisi kereta sekarang dengan pola 「たった 今[いま] 前[まえ]の 駅[えき]を 出[で]た ところ」 (baru saja keluar beberapa saat lalu).",
            optionExplains: [
              "A salah: kerusakan sinyal tidak disebutkan.",
              "B salah: jumlah penumpang tidak dibahas.",
              "C benar: sesuai penjelasan petugas mengenai hujan deras dan pengecekan keselamatan.",
              "D salah: tidak ada kesalahan jadwal oleh masinis."
            ]
          },
          {
            id: "ch46_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang rekan bertanya mengenai keberadaan Tanaka menjelang rapat dimulai.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "あれ、田中[たなか]さんは まだ 来[き]て いませんか。もう 会議[かいぎ]の 時間[じかん]ですよ。",
                id: "Lho, Pak Tanaka belum datang juga? Sudah waktunya rapat lho."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh wanita itu?",
            options: [
              "さっき 電話[でんわ]が あって、今[いま] 駅[えき]を 出[で]た ところだそうです。",
              "ええ、会議[かいぎ]は 昨日[きのう] 終[お]わった ところです。",
              "田中[たなか]さんは いつも 休[やす]む ばかりです。",
              "いいえ、もう すぐ 始[はじ]まった はずですよ。"
            ],
            optionsRomaji: [
              "Sakki denwa ga atte, ima eki o deta tokoro da sou desu.",
              "Ee, kaigi wa kinou owatta tokoro desu.",
              "Tanaka-san wa itsumo yasumu bakari desu.",
              "Iie, mou sugu hajimatta hazu desu yo."
            ],
            optionsId: [
              "Tadi ada telepon, katanya sekarang baru saja keluar dari stasiun.",
              "Ya, rapatnya baru saja selesai kemarin.",
              "Pak Tanaka selalu hanya beristirahat terus.",
              "Tidak, seharusnya sebentar lagi sudah dimulai."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: memberikan informasi status terbaru Tanaka menggunakan 「駅[えき]を 出[で]た ところ」 (baru saja keluar dari stasiun).",
            explain: "Pola 「出[で]た ところだそうです」 menggabungkan 「～たところ」 (baru saja keluar dari stasiun) dengan kabar telepon dari Tanaka, sangat alami untuk menjawab keterlambatan rekan.",
            optionExplains: [
              "A benar: menjawab langsung keberadaan dan status perjalanan Tanaka saat ini.",
              "B salah: kontradiktif menyatakan rapat baru saja selesai kemarin (kinou tidak cocok dengan tokoro).",
              "C salah: 「V-る ばかり」 tidak tepat dalam konteks ini dan tidak menjawab di mana Tanaka.",
              "D salah: 「もう すぐ」 (sebentar lagi) tidak cocok dipasangkan dengan bentuk lampau 「始[はじ]まった」."
            ]
          },
          {
            id: "ch46_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Dua mahasiswa mencari kunci loker di ruang klub yang baru saja dikunci.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "変[へん]だなあ。机[つくえ]の 上[うえ]に 置[お]いた はずなのに、鍵[かぎ]が 見[み]つからないんです。",
                id: "Aneh ya. Padahal seharusnya aku taruh di atas meja, tapi kuncinya tidak ketemu."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "おかしいですね。この 部屋[へや]は さっき 鍵[かぎ]を 閉[し]めた ばかりだから、だれも 入[はい]った はずが ありませんよ。もう一度[いちど] かばんの 中[なか]を 探[さが]して みたら どうですか。",
                id: "Aneh ya. Karena ruangan ini baru saja dikunci tadi, tidak mungkin ada orang yang masuk lho. Bagaimana kalau coba cari sekali lagi di dalam tas?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]が 「だれも 入[はい]った はずが ありません」と 言[い]ったのは どういう 意味[いみ]ですか。",
            promptId: "Apa maksud wanita itu saat mengatakan 「だれも 入[はい]った はずが ありません」?",
            options: [
              "だれか 部屋[へや]に 入[はい]った かも しれないと 思[おも]って いる",
              "部屋[へや]に 入[はい]りたい 人[ひと]が たくさん いる",
              "鍵[かぎ]を 閉[し]める のを 忘[わす]れて しまった",
              "部屋[へや]に だれも 入[はい]っていないと 強[つよ]く 信[しん]じて いる"
            ],
            optionsRomaji: [
              "Dareka heya ni haitta kamo shirenai to omotte iru",
              "Heya ni hairitai hito ga takusan iru",
              "Kagi o shimeru no o wasurete shimatta",
              "Heya ni daremo haitte inai to tsuyoku shinjite iru"
            ],
            optionsId: [
              "Menduga mungkin ada seseorang yang masuk ke ruangan",
              "Ada banyak orang yang ingin masuk ke ruangan",
              "Terlanjur lupa mengunci pintu ruangan",
              "Sangat yakin bahwa tidak mungkin ada orang yang masuk ke ruangan"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: 「～はずが ありません」 menyatakan keyakinan kuat bahwa suatu hal mustahil terjadi berdasarkan alasan yang jelas.",
            explain: "Bentuk negatif 「V-た はずが ありません」 berarti 'tidak mungkin telah melakukan ~' berdasarkan logika/bukti yang kuat (ruangan baru saja dikunci tadi).",
            optionExplains: [
              "A salah: 「～かも しれない」 artinya mungkin, jauh lebih lemah dan berlawanan dengan 「はずがない」.",
              "B salah: bukan tentang orang yang ingin masuk.",
              "C salah: justru kunci pintu sudah dikunci tadi (閉[と]めた ばかり).",
              "D benar: 「はずがありません」 mengekspresikan kepastian negatif ('mustahil ada yang masuk')."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["47"] = {
    bab: 47,
    title: "聴解[ちょうかい] Bab 47 — Kabar Berita (～そうです) & Dugaan Indera (～ようです)",
    grammarFocus: "～によると～そうです (katanya), ～ようです (tampaknya berdasar bukti/indera), ～がします",
    questions: [
      {
        id: "ch47_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Dua rekan kantor melihat ke luar jendela dan memperhatikan pejalan kaki di jalan.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "あれ、外[そと]を 歩[ある]いて いる 人[ひと]が みんな 傘[かさ]を さして いますね。",
            id: "Lho, orang-orang yang berjalan di luar semuanya membuka payung ya."
          }
        ],
        prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa yang dijawab oleh wanita itu?",
        options: [
          "ええ、みんな 傘[かさ]を 忘[わす]れた そうですよ。",
          "本当[ほんとう]ですね。とても 晴[は]れて いる ようですよ。",
          "本当[ほんとう]ですね。雨[あめ]が 降[ふ]って きた ようですね。",
          "いいえ、天気予報[てんきよほう]の ようです。"
        ],
        optionsRomaji: [
          "Ee, minna kasa o wasureta soudesuyo.",
          "Hontoudesune. totemo harete iru youdesuyo.",
          "Hontoudesune. ame ga futte kita youdesune.",
          "Iie, tenkiyohou no you desu."
        ],
        optionsId: [
          "Ya, katanya semuanya lupa membawa payung lho.",
          "Betul ya. Tampaknya cuaca sangat cerah lho.",
          "Betul ya. Tampaknya hujan sudah mulai turun ya.",
          "Tidak, tampaknya prakiraan cuaca."
        ],
        answer: 2,
        quickAnswer: "Jawaban C: menyimpulkan turun hujan berdasarkan bukti visual (orang membuka payung) menggunakan pola ～ようです.",
        explain: "Pola 「～ようです」 digunakan untuk menyampaikan dugaan pribadi berdasarkan bukti langsung yang dilihat atau dirasakan. Melihat orang-orang memakai payung membuat pembicara menduga 「雨[あめ]が 降[ふ]って きた ようですね」.",
        optionExplains: [
          "A salah: selain maknanya bertolak belakang (mereka justru membuka payung), 「そうです」 dipakai untuk kabar berita yang didengar, bukan pengamatan mata.",
          "B salah: melihat banyak orang membuka payung adalah tanda hujan, bukan cuaca cerah.",
          "C benar: logis dan tepat menggunakan 「～ようです」 untuk dugaan dari bukti visual.",
          "D salah: kalimatnya tidak bermakna dan tidak nyambung dengan situasi."
        ]
      },
      {
        id: "ch47_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua rekan kerja mendiskusikan rencana piknik besok setelah mendengar prakiraan cuaca.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "明日[あした]の 公園[こうえん]の ピクニック、楽[たの]しみですね。",
            id: "Piknik di taman besok sangat dinantikan ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "それが、さっきの 天気予報[てんきよほう]によると、明日[あした]は 午後[ごご]から ひどい 雨[あめ]に なる そうですよ。",
            id: "Masalahnya, menurut prakiraan cuaca tadi, katanya besok mulai siang akan turun hujan deras lho."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "えっ、そうなんですか。それじゃあ、外[そと]は 無理[むり]ですね。駅前[えきまえ]の レストランを 予約[よやく]しましょうか。",
            id: "Wah, benarkah? Kalau begitu di luar tidak mungkin ya. Bagaimana kalau kita memesan restoran di depan stasiun?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いいですね。わたしが 今[いま]から 電話[でんわ]して、みんなにも メールで 連絡[れんらく]して おきます。",
            id: "Ide bagus. Saya akan menelepon sekarang, lalu mengabari semua orang lewat email juga."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は これから 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan pria itu setelah ini?",
        options: [
          "レストランを 予約[よやく]して、みんなに 連絡[れんらく]する",
          "公園[こうえん]へ 行[い]って 場所[ばしょ]を 確[たし]かめる",
          "天気予報[てんきよほう]を もう一度[いちど] テレビで 見[み]る",
          "雨[あめ]の ために 傘[かさ]を 買[か]いに 行[い]く"
        ],
        optionsRomaji: [
          "Resutoran o yoyakushite, minnani renrakusuru",
          "Kouen e itte basho o tashikameru",
          "Tenkiyohou o mouichido terebi de miru",
          "Ame no tameni kasa o kaini iku"
        ],
        optionsId: [
          "Memesan restoran dan menghubungi semua orang",
          "Pergi ke taman untuk memastikan tempatnya",
          "Menonton prakiraan cuaca sekali lagi di TV",
          "Pergi membeli payung untuk persiapan hujan"
        ],
        answer: 0,
        quickAnswer: "Jawaban A: karena katanya besok hujan deras, pria itu akan menelepon untuk reservasi restoran lalu mengabari semua peserta lewat email.",
        explain: "Informasi sumber cuaca ditandai 「天気予報[てんきよほう]によると～そうです」. Akibat perubahan rencana ke restoran, simak komitmen terakhir pembicara pria: 「わたしが 今[いま]から 電話[でんわ]して、みんなにも メールで 連絡[れんらく]して おきます」.",
        optionExplains: [
          "A benar: sesuai persis dengan dua tugas yang diambil alih pria di baris terakhir.",
          "B salah: rencana ke taman justru dibatalkan karena tidak mungkin di luar ruangan.",
          "C salah: pria sudah mengetahui prakiraan cuaca dan tidak berencana menontonnya lagi.",
          "D salah: tidak ada pembahasan soal pergi membeli payung."
        ]
      },
      {
        id: "ch47_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua karyawan kantor membicarakan kabar terbaru mengenai rekan mereka, Pak Tanaka.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "あの、田中[たなか]さんの こと、聞[き]きましたか。来月[らいげつ] 会社[かいしゃ]を やめて、大阪[おおさか]へ 引[ひ]っ越[こ]す そうですね。",
            id: "Anu, apakah Anda sudah dengar tentang Pak Tanaka? Katanya bulan depan dia berhenti dari perusahaan dan pindah ke Osaka ya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "いいえ、会社[かいしゃ]は やめない ようですよ。渡辺[わたなべ]さんの 話[はなし]では、大阪[おおさか]の 支店[してん]へ 転勤[てんきん]に なる そうです。それに、大学時代[だいがくじだい]の 恋人[こいびと]と 婚約[こんやく]した そうですよ。",
            id: "Tidak, tampaknya dia tidak berhenti kerja lho. Menurut cerita Watanabe, katanya dia akan dimutasi ke cabang Osaka. Selain itu, katanya dia bertunangan dengan pacarnya sejak zaman kuliah."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "へえ、それは おめでたい 話[はなし]ですね！",
            id: "Wah, itu kabar yang sangat membahagiakan ya!"
          }
        ],
        prompt: "渡辺[わたなべ]さんの 話[はなし]によると、田中[たなか]さんは どう なりますか。",
        promptId: "Menurut cerita Watanabe, bagaimana kabar Pak Tanaka?",
        options: [
          "来月[らいげつ] 会社[かいしゃ]を やめる",
          "大学時代[だいがくじだい]の 恋人[こいびと]と 別[わ]れた",
          "東京[とうきょう]の 本社[ほんしゃ]で 働[はたら]き 続[つづ]ける",
          "大阪[おおさか]へ 転勤[てんきん]し、婚約[こんやく]も した"
        ],
        optionsRomaji: [
          "Raigetsu kaisha o yameru",
          "Daigakujidai no koibito to wareta",
          "Toukyou no honsha de hataraki tsuzukeru",
          "Oosaka e tenkinshi, kon'yaku mo shita"
        ],
        optionsId: [
          "Bulan depan berhenti dari perusahaan",
          "Berpisah dengan pacar zaman kuliahnya",
          "Terus bekerja di kantor pusat Tokyo",
          "Dimutasi ke Osaka dan juga telah bertunangan"
        ],
        answer: 3,
        quickAnswer: "Jawaban D: wanita meluruskan rumor awal dengan mengutip Watanabe bahwa Tanaka dimutasi ke cabang Osaka dan bertunangan.",
        explain: "Waspadai jebakan informasi awal yang salah! Pria mengira Tanaka berhenti kerja, tetapi wanita membantahnya (いいえ、会社[かいしゃ]は やめない ようですよ) lalu menyampaikan kabar dari Watanabe memakai pola kabar berita 「～そうです」: mutasi ke Osaka dan bertunangan (婚約[こんやく]した).",
        optionExplains: [
          "A salah: ini rumor keliru dari pria yang langsung dibantah oleh wanita.",
          "B salah: justru kebalikannya, mereka bertunangan (婚約[こんやく]した), bukan berpisah (別[わ]れた).",
          "C salah: Tanaka akan dimutasi ke cabang Osaka, bukan tetap di Tokyo.",
          "D benar: merangkum dua fakta dari cerita Watanabe: 「大阪[おおさか]の 支店[してん]へ 転勤[てんきん]に なる そうです」 dan 「婚約[こんやく]した そうです」."
        ]
      },
      {
        id: "ch47_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
        situation: "Dua orang teman berkunjung ke apartemen temannya dan memencet bel pintu.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "あれ、何度[なんど] チャイムを 押[お]しても 返事[へんじ]が ないですね。",
            id: "Lho, berkali-kali memencet bel tetap tidak ada jawaban ya."
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "部屋[へや]の 電気[でんき]も 消[き]えて いるし、中[なか]から 何[なん]の 音[おと]も しませんね。どうも 留守[るす]の ようです。",
            id: "Lampu kamarnya juga mati, dan dari dalam tidak terdengar suara apa pun ya. Tampaknya sedang tidak ada di rumah."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]は どうして 「留守[るす]の ようです」と 言[い]いましたか。",
        promptId: "Mengapa pria itu mengatakan 「留守[るす]のようです」?",
        options: [
          "友達[ともだち]から 留守[るす]だと メールを もらったから",
          "電気[でんき]が 消[き]えて いて、中[なか]から 音[おと]も しないから",
          "玄関[げんかん]の かぎが 開[あ]いて いたから",
          "隣[となり]の 人[ひと]に 留守[るす]だと 聞[き]いたから"
        ],
        optionsRomaji: [
          "Tomodachi kara rusudato meeru o morattakara",
          "Denki ga kiete ite, naka kara oto mo shinaikara",
          "Genkan no kagiga aite itakara",
          "Tonari no hito ni rusudato kiitakara"
        ],
        optionsId: [
          "Karena menerima email dari temannya bahwa ia sedang pergi",
          "Karena lampunya mati dan tidak terdengar suara dari dalam",
          "Karena kunci pintu depannya terbuka",
          "Karena mendengar dari tetangga sebelah bahwa ia tidak di rumah"
        ],
        answer: 1,
        quickAnswer: "Jawaban B: pola 「どうも Nの ようです」 didasarkan pada bukti langsung di tempat, yaitu lampu mati dan tidak ada suara.",
        explain: "Pola 「音[おと]が します」 (terdengar suara) dalam bentuk negatif 「何[なん]の音[おと]もしません」 bersama lampu yang padam menjadi dasar indera bagi dugaan 「どうも 留守[るす]の ようです」 (perhatikan kata benda 留守[るす] memakai partikel の sebelum ようです).",
        optionExplains: [
          "A salah: jika tahu dari email teman, bukan lagi dugaan indera 「ようです」, melainkan info langsung/kabar.",
          "B benar: pria secara eksplisit menyebut dua bukti indera: lampu padam (電気[でんき]が消[き]えている) dan tidak ada suara (何[なん]の音[おと]もしません).",
          "C salah: pintu tidak disebut terbuka; justru tidak ada respons sama sekali.",
          "D salah: jika mendengar dari tetangga, seharusnya memakai pola kabar angin 「留守[るす]だそうです」."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 47 (Sesi 2): Berita di Kantor & Pengamatan Sekitar",
        grammarFocus: "～によると～そうです (kabar berita), ～ようです (dugaan indera), ～が します",
        questions: [
          {
            id: "ch47_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di ruang istirahat kantor, seorang rekan mencium aroma manis dari arah dapur kecil.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あれ、どこからか 甘[あま]い においが しませんか。",
                id: "Lho, apakah tercium bau manis dari suatu tempat?"
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh pria itu?",
            options: [
              "ええ、テレビに よると 甘[あま]いそうです。",
              "いいえ、とても 大[おお]きい 音[おと]が しますよ。",
              "きのう 買[か]った ところですよ。",
              "本当[ほんとう]ですね。田中[たなか]さんが ケーキを 焼[や]いて 来[き]た ようですよ。"
            ],
            optionsRomaji: [
              "Ee, terebi ni yoru to amai sou desu.",
              "Iie, totemo ookii oto ga shimasu yo.",
              "Kinou katta tokoro desu yo.",
              "Hontou desu ne. Tanaka-san ga keeki o yaite kita you desu yo."
            ],
            optionsId: [
              "Ya, menurut televisi katanya manis.",
              "Tidak, terdengar suara yang sangat keras lho.",
              "Baru saja dibeli kemarin lho.",
              "Benar juga ya. Tampaknya Ibu Tanaka memanggang kue dan membawanya."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: merespons sensasi bau manis (においが する) dengan dugaan langsung 「～ようです」.",
            explain: "Saat lawan bicara bertanya tentang bau yang tercium (においが しませんか), jawaban paling wajar adalah menyetujui sensasi indera tersebut dan memberi dugaan dengan 「～ようです」.",
            optionExplains: [
              "A salah: bau langsung tidak dilaporkan melalui kabar berita televisi.",
              "B salah: pertanyaan tentang bau (におい), bukan suara (音[おと]).",
              "C salah: 'kinou' tidak cocok dengan 'tokoro desu' dan tidak menjelaskan sumber bau.",
              "D benar: membenarkan aroma manis lalu menduga alasannya memakai 「～ようです」."
            ]
          },
          {
            id: "ch47_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Dua teman berencana makan siang di restoran kari baru di dekat stasiun.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "駅[えき]の 前[まえ]の 新[あたら]しい カレー屋[や]、雑誌[ざっし]に よると、とても 人気[にんき]が あって 昼[ひる]は いつも 混[こ]んで いるそうだよ。",
                id: "Restoran kari baru di depan stasiun, menurut majalah katanya sangat populer dan saat siang selalu ramai lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "じゃあ、12時[じゅうにじ]に 行[い]ったら 並[なら]ばなければ ならないね。今[いま] 11時[じゅういちじ]半[はん]だから、すぐ 行[い]こうか。",
                id: "Kalau begitu, kalau pergi pukul 12 pasti harus mengantre ya. Sekarang pukul 11.30, mau langsung pergi?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "うん。あ、でも その 前[まえ]に 私[わたし]は 銀行[ぎんこう]で お 金[かね]を おろさなくちゃ。",
                id: "Ya. Oh, tapi sebelum itu aku harus menarik uang di bank dulu."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "わかった。じゃあ、僕[ぼく]は 先[さき]に 店[みせ]の 前[まえ]へ 行[い]って 待[ま]って いるよ。",
                id: "Oke. Kalau begitu, aku pergi ke depan toko duluan dan menunggu di sana ya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu setelah ini?",
            options: [
              "女[おんな]の 人[ひと]と 一緒[いっしょ]に 銀行[ぎんこう]へ 行[い]く",
              "先[さき]に カレー屋[や]の 前[まえ]へ 行[い]って 待[ま]つ",
              "12時[じゅうにじ]まで オフィスで 待[ま]つ",
              "新[あたら]しい 雑誌[ざっし]を 買[か]いに 行[い]く"
            ],
            optionsRomaji: [
              "Onna no hito to issho ni ginkou e iku",
              "Saki ni kareeya no mae e itte matsu",
              "Juuniji made ofisu de matsu",
              "Atarashii zasshi o kai ni iku"
            ],
            optionsId: [
              "Pergi ke bank bersama wanita itu",
              "Pergi duluan ke depan restoran kari untuk menunggu",
              "Menunggu di kantor sampai pukul 12",
              "Pergi membeli majalah baru"
            ],
            answer: 1,
            quickAnswer: "Jawaban B: wanita pergi ke bank sendirian, sedangkan pria pergi ke depan restoran kari duluan untuk menunggu.",
            explain: "Informasi kabar angin dari majalah (雑誌[ざっし]によると～そうだよ) mendorong mereka berangkat lebih awal, lalu pembagian tugas di akhir dialog menegaskan pria menuju depan restoran lebih dulu.",
            optionExplains: [
              "A salah: wanita yang harus menarik uang di bank, pria langsung menuju toko.",
              "B benar: pria mengatakan 「僕[ぼく]は 先[さき]に 店[みせ]の 前[まえ]へ 行[い]って 待[ま]って いるよ」.",
              "C salah: mereka berangkat jam 11.30 agar tidak mengantre di jam 12.",
              "D salah: majalah hanya menjadi sumber informasi awal."
            ]
          },
          {
            id: "ch47_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di rumah, ibu dan anak berbicara mengenai suara aneh yang terdengar dari dapur.",
            audioLines: [
              {
                speaker: "男[おとこ]の 子[こ]",
                gender: "male",
                slot: 0,
                jp: "お母[かあ]さん、台所[だいどころ]から 変[へん]な 音[おと]が するよ。",
                id: "Ibu, ada suara aneh terdengar dari dapur."
              },
              {
                speaker: "お母[かあ]さん",
                gender: "female",
                slot: 1,
                jp: "本当[ほんとう]ね。冷蔵庫[れいぞうこ]から 聞[き]こえる みたい。古[ふる]いから、壊[こわ]れた ようね。",
                id: "Benar ya. Sepertinya terdengar dari kulkas. Karena sudah tua, tampaknya rusak ya."
              },
              {
                speaker: "男[おとこ]の 子[こ]",
                gender: "male",
                slot: 0,
                jp: "じゃあ、電気屋[でんきや]に 電話[でんわ]しようか。",
                id: "Kalau begitu, apa kita telepon tukang listrik saja?"
              },
              {
                speaker: "お母[かあ]さん",
                gender: "female",
                slot: 1,
                jp: "ううん、お父[とう]さんに よると、先週[せんしゅう]も 同[おな]じ 音[おと]が して、ドアが きちんと 閉[し]まって いなかっただけだそうよ。あ、やっぱり 少[すこ]し 開[あ]いて いたわ。",
                id: "Tidak, menurut ayah, minggu lalu juga bunyi seperti ini dan katanya hanya karena pintunya tidak tertutup rapat. Oh, benar saja, sedikit terbuka ternyata."
              }
            ],
            prompt: "どうして 冷蔵庫[れいぞうこ]から 変[へん]な 音[おと]が しましたか。",
            promptId: "Mengapa terdengar suara aneh dari kulkas?",
            options: [
              "ドアが きちんと 閉[し]まって いなかったから",
              "冷蔵庫[れいぞうこ]が 古[ふる]くて 壊[こわ]れたから",
              "電気屋[でんきや]が 修理[しゅうり]を 忘[わす]れたから",
              "中[なか]に 物[もの]が たくさん 入[はい]り すぎたから"
            ],
            optionsRomaji: [
              "Doa ga kichinto shimatte inakatta kara",
              "Reizouko ga furukute kowareta kara",
              "Denkiya ga shuuri o wasureta kara",
              "Naka ni mono ga takusan hairisugita kara"
            ],
            optionsId: [
              "Karena pintunya tidak tertutup dengan rapat",
              "Karena kulkasnya sudah tua dan rusak",
              "Karena toko elektronik lupa memperbaikinya",
              "Karena barang di dalamnya terlalu penuh"
            ],
            answer: 0,
            quickAnswer: "Jawaban A: ibu awalnya menduga rusak (壊[こわ]れた ようね), tetapi setelah mengecek ternyata pintu kulkas memang sedikit terbuka.",
            explain: "Perhatikan pengalihan dari dugaan awal (壊[こわ]れた ようね) ke informasi ayah (お父[ちち]さんに よると～閉[と]まって いなかっただけだそうよ) dan verifikasi langsung di kalimat akhir 「やっぱり 少[すこ]し 開[ひら]いて いたわ」.",
            optionExplains: [
              "A benar: pintu kulkas tidak tertutup rapat sehingga berbunyi.",
              "B salah: itu hanya dugaan awal ibu sebelum memeriksa pintu kulkas.",
              "C salah: tidak pernah memanggil atau dijanjikan perbaikan tukang listrik.",
              "D salah: isi kulkas yang penuh tidak disebut dalam dialog."
            ]
          },
          {
            id: "ch47_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Dua orang berdiri di luar pintu teater bioskop sambil mendengar suara dari dalam ruangan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "中[なか]から 大[おお]きな 拍手[はくしゅ]の 音[おと]が 聞[き]こえますね。映画[えいが]は もう 終[お]わった ようですよ。",
                id: "Dari dalam terdengar suara tepuk tangan yang keras ya. Tampaknya filmnya sudah selesai."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "本当[ほんとう]ですね。もう すぐ お客[きゃく]さんが 出[で]て 来[き]ますね。",
                id: "Benar ya. Sebentar lagi para penonton akan keluar."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なに]を もとに 「終[お]わった よう」だと 思[おも]いましたか。",
            promptId: "Berdasarkan apakah pria itu mengira filmnya sudah selesai?",
            options: [
              "ポスターに 終[お]わる 時間[じかん]が 書[か]いて あったこと",
              "係[かかり]の 人[ひと]に 「もう 終[お]わった」と 聞[き]いたこと",
              "中[なか]から 大[おお]きな 拍手[はくしゅ]の 音[おと]が 聞[き]こえたこと",
              "お客[きゃく]さんが みんな 外[そと]へ 出[で]て 来[き]たこと"
            ],
            optionsRomaji: [
              "Posutaa ni owaru jikan ga kaite atta koto",
              "Kakari no hito ni 'mou owatta' to kiita koto",
              "Naka kara ookina hakushu no oto ga kikoeta koto",
              "Okyakusan ga minna soto e dete kita koto"
            ],
            optionsId: [
              "Adanya jam selesai yang tertulis di poster",
              "Mendengar dari petugas bahwa film sudah selesai",
              "Terdengarnya suara tepuk tangan yang keras dari dalam",
              "Para penonton yang semuanya sudah keluar"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: dugaan 「ようです」 diucapkan tepat setelah pria mendengar suara tepuk tangan dari dalam (indera pendengaran).",
            explain: "Pola 「～ようです」 digunakan untuk kesimpulan berdasarkan bukti indera langsung. Di sini buktinya adalah 「中[なか]から 大[おお]きな 拍手[はくしゅ]の 音[おと]が 聞[き]こえます」.",
            optionExplains: [
              "A salah: tidak ada penyebutan membaca poster jadwal.",
              "B salah: jika mendengar dari petugas, bukan lagi dugaan indera 「ようです」 melainkan kabar 「そうです」.",
              "C benar: suara tepuk tangan dari dalam adalah bukti pendengaran langsung.",
              "D salah: wanita berkata penonton baru akan segera keluar sebentar lagi."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 47 (Sesi 3): Membedakan Kabar Angin & Dugaan",
        grammarFocus: "～によると～そうです vs ～ようです (pengamatan), ～の におい / 音[おと] / 味[あじ] / 気[き] がします",
        questions: [
          {
            id: "ch47_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua rekan kerja berhenti di depan sebuah restoran Italia di pinggir jalan.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あれ、あそこの レストラン、今日[きょう]は 電気[でんき]が 消[き]えて いて、人[ひと]も いない ようですね。",
                id: "Lho, restoran di sana hari ini lampunya mati, dan tampaknya tidak ada orang juga ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "おかしいですね。新聞[しんぶん]の 広告[こうこく]に よると、水曜日[すいようび]が 休[やす]みだそうですよ。今日[きょう]は 木曜日[もくようび]なのに。",
                id: "Aneh ya. Menurut iklan di koran, katanya tutupnya hari Rabu lho. Padahal hari ini hari Kamis."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あ、ドアに 紙[かみ]が はって ありますよ。『店主[てんしゅ]が 病気[びょうき]のため、今週[こんしゅう] 休[やす]みます』と 書[か]いて あります。それで 休[やす]んで いる ようですね。",
                id: "Oh, ada kertas ditempel di pintu lho. Tertulis 'Karena pemilik sakit, minggu ini tutup.' Tampaknya karena itu mereka libur ya."
              }
            ],
            prompt: "この レストランは どうして 今日[きょう] 休[やす]みですか。",
            promptId: "Mengapa restoran ini tutup hari ini?",
            options: [
              "毎週[まいしゅう] 木曜日[もくようび]が 休[やす]みの 日[ひ]だから",
              "新聞[しんぶん]の 広告[こうこく]に 休[やす]みだと 書[か]いて あったから",
              "店[みせ]の 主人[しゅじん]が 病気[びょうき]だから",
              "電気[でんき]が 壊[こわ]れて しまったから"
            ],
            optionsRomaji: [
              "Maishuu mokuyoubi ga yasumi no hi dakara",
              "Shinbun no koukoku ni yasumi da to kaite atta kara",
              "Mise no shujin ga byouki dakara",
              "Denki ga kowarete shimatta kara"
            ],
            optionsId: [
              "Karena setiap hari Kamis adalah hari libur",
              "Karena tertulis libur di iklan koran",
              "Karena pemilik restoran sedang sakit",
              "Karena listriknya rusak"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: catatan di pintu menyebutkan pemilik sakit minggu ini, bukan karena libur rutin.",
            explain: "Koran memberi informasi umum (新聞[しんぶん]の 広告[こうこく]に よると 水曜日[すいようび]が 休[やす]みだそうです), sedangkan pengamatan langsung tulisan di pintu menjelaskan alasan sebenarnya hari Kamis ini tutup.",
            optionExplains: [
              "A salah: hari libur rutin menurut koran adalah hari Rabu, bukan Kamis.",
              "B salah: iklan koran menyatakan liburnya Rabu.",
              "C benar: sesuai pengumuman di pintu 「店主[てんしゅ]が 病気[びょうき]のため、今週[こんしゅう] 休[やす]みます」.",
              "D salah: lampu padam adalah ciri toko tutup, bukan karena listrik rusak."
            ]
          },
          {
            id: "ch47_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Di kantor, dua staf mendiskusikan lokasi pesta penyambutan karyawan baru minggu depan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "来週[らいしゅう]の 歓迎会[かんげいかい]、山田[やまだ]さんに よると、ホテルの レストランで するそうですよ。",
                id: "Pesta penyambutan minggu depan, menurut Pak Yamada katanya akan diadakan di restoran hotel lho."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "えっ、でも さっき 部長[ぶちょう]の 部屋[へや]から 話[はな]し声[ごえ]が 聞[き]こえて、人数[にんずう]が 多[おお]いから 会社[かいしゃ]の 食堂[しょくどう]に 変[か]える ようでしたよ。",
                id: "Eh, tapi tadi terdengar suara pembicaraan dari ruangan Pak Kabag, sepertinya karena pesertanya banyak akan diubah ke kantin perusahaan lho."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "本当[ほんとう]ですか？ じゃあ、ホテルに 予約[よやく]の 電話[でんわ]を する 前[まえ]に、まず 部長[ぶちょう]に 確認[かくにん]して きます。",
                id: "Benarkah? Kalau begitu, sebelum menelepon hotel untuk memesan, saya akan konfirmasi ke Pak Kabag dulu."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は これから まず 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan pria itu pertama-tama setelah ini?",
            options: [
              "部長[ぶちょう]に 場所[ばしょ]を 確認[かくにん]する",
              "ホテルの レストランを 予約[よやく]する",
              "会社[かいしゃ]の 食堂[しょくどう]を 掃除[そうじ]する",
              "山田[やまだ]さんに 電話[でんわ]を かける"
            ],
            optionsRomaji: [
              "Buchou ni basho o kakunin suru",
              "Hoteru no resutoran o yoyaku suru",
              "Kaisha no shokudou o souji suru",
              "Yamada-san ni denwa o kakeru"
            ],
            optionsId: [
              "Mengonfirmasi tempatnya kepada kepala bagian",
              "Memesan restoran hotel",
              "Membersihkan kantin perusahaan",
              "Menelepon Pak Yamada"
            ],
            answer: 0,
            quickAnswer: "Jawaban A: pria menunda menelepon hotel dan memilih memastikan dulu kepada kepala bagian (まず 部長[ぶちょう]に 確認[かくにん]して きます).",
            explain: "Terjadi perbedaan antara info lama dari Yamada (～そうです) dan dugaan terbaru dari percakapan di ruang Kabag (～ようでした), sehingga tindakan pertama pria adalah mengonfirmasi ke Kabag.",
            optionExplains: [
              "A benar: pria menyatakan 「まず 部長[ぶちょう]に 確認[かくにん]して きます」.",
              "B salah: menelepon hotel ditunda sebelum mendapat kepastian.",
              "C salah: tidak ada tugas membersihkan kantin.",
              "D salah: tidak ada rencana menelepon Yamada."
            ]
          },
          {
            id: "ch47_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang rekan kerja memperhatikan suara rekannya yang terdengar serak.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "あれ、風邪[かぜ]ですか。声[こえ]が いつもと 違[ちが]う ようですが。",
                id: "Lho, sedang masuk angin ya? Suara Anda tampaknya berbeda dari biasanya."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh pria itu?",
            options: [
              "いいえ、ニュースに よると 雨[あめ]だそうです。",
              "ええ、きのうから のどが 痛[いた]くて、熱[ねつ]も あるんです。",
              "はい、とても おいしい 味[あじ]が します。",
              "ええ、もう すぐ 帰[かえ]る ところです。"
            ],
            optionsRomaji: [
              "Iie, nyuusu ni yoru to ame da sou desu.",
              "Ee, kinou kara nodo ga itakute, netsu mo arun desu.",
              "Hai, totemo oishii aji ga shimasu.",
              "Ee, mou sugu kaeru tokoro desu."
            ],
            optionsId: [
              "Tidak, menurut berita katanya akan hujan.",
              "Ya, sejak kemarin tenggorokan saya sakit dan demam juga.",
              "Ya, rasanya sangat enak.",
              "Ya, sebentar lagi saya baru akan pulang."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: merespons kepedulian terhadap suara serak dengan menjelaskan gejala sakit tenggorokan dan demam.",
            explain: "Pertanyaan menggunakan 「ようです」 berdasar suara yang berbeda (pendengaran). Respon B memberikan konfirmasi dan penjelasan kondisi fisik dengan natural.",
            optionExplains: [
              "A salah: tidak nyambung membicarakan ramalan cuaca.",
              "B benar: membenarkan kondisi masuk angin dengan gejala tenggorokan sakit dan demam.",
              "C salah: 「味[あじ]が します」 (terasa di lidah) tidak berkaitan dengan suara/flu.",
              "D salah: tidak menjawab pertanyaan apakah ia sedang sakit flu."
            ]
          },
          {
            id: "ch47_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Seorang teman mencicipi sup buatan temannya di meja makan.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ん？ この スープ、なんだか 変[へん]な 味[あじ]が するね。砂糖[さとう]と 塩[しお]を 間違[まちが]えた ようだよ。",
                id: "Hm? Sup ini, entah kenapa terasa rasa yang aneh ya. Tampaknya kamu salah menukar gula dan garam."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "えっ、本当[ほんとう]？ あっ、容器[ようき]が 同[おな]じだったから 間違[まちが]えた みたい！",
                id: "Hah, benarkah? Astaga, karena wadahnya sama sepertinya aku memang salah!"
              }
            ],
            prompt: "「間違[まちが]えた ようだよ」と 言[い]った 理由[りゆう]は 何[なん]ですか。",
            promptId: "Apa alasan pria itu mengatakan 「間違[まちが]えた ようだよ」?",
            options: [
              "料理[りょうり]の 本[ほん]に そう 書[か]いて あったから",
              "女[おんな]の 人[ひと]が 「間違[まちが]えた」と 先[さき]に 言[い]ったから",
              "砂糖[さとう]と 塩[しお]の 容器[ようき]が 空[から]だったから",
              "スープを 飲[の]んで 変[へん]な 味[あじ]が したから"
            ],
            optionsRomaji: [
              "Ryouri no hon ni sou kaite atta kara",
              "Onna no hito ga 'machigaeta' to saki ni itta kara",
              "Satou to shio no youki ga kara datta kara",
              "Suupu o nonde hen na aji ga shita kara"
            ],
            optionsId: [
              "Karena tertulis begitu di buku masakan",
              "Karena wanita itu bilang 'salah' duluan",
              "Karena wadah gula dan garam kosong",
              "Karena setelah minum supnya terasa rasa yang aneh"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: indera pengecapan (変[か]な 味[あじ]が する) menjadi dasar langsung dugaan 「～ようだよ」.",
            explain: "Pola 「味[あじ]が します」 (terasa rasa tertentu) mengekspresikan sensasi pengecapan langsung, yang kemudian disimpulkan oleh pembicara menggunakan 「～ようだよ」.",
            optionExplains: [
              "A salah: tidak ada buku resep yang disebut.",
              "B salah: wanita baru menyadari kesalahannya setelah pria mencicipi.",
              "C salah: wadahnya sama (同[おな]じだった), bukan kosong.",
              "D benar: pria mencicipi rasa aneh langsung dan menduga gula-garam tertukar."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["48"] = {
    bab: 48,
    title: "聴解[ちょうかい] Bab 48 — Kausatif (使役形[しえきけい] / ～させる) & Memohon Izin Sopan",
    grammarFocus: "Bentuk Kausatif (～させる: menyuruh/mengizinkan), partikel を vs に, ～させていただけませんか",
    questions: [
      {
        id: "ch48_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Seorang karyawan meminta izin kepada kepala seksi untuk pulang lebih awal demi mengurus urusan imigrasi.",
        audioLines: [
          {
            speaker: "社員[しゃいん]",
            gender: "male",
            slot: 0,
            jp: "課長[かちょう]、すみません。今日[きょう]は 入管[にゅうかん]へ 行[い]かなければ ならないので、3時[さんじ]に 帰[かえ]らせて いただけませんか。",
            id: "Pak Kasi, permisi. Karena hari ini saya harus pergi ke kantor imigrasi, bolehkah saya diizinkan pulang pukul 3?"
          }
        ],
        prompt: "課長[かちょう]は 何[なん]と 答[こた]えますか。",
        promptId: "Apa yang dijawab oleh Pak Kasi?",
        options: [
          "わかりました。仕事[しごと]が 終[お]わったら、帰[かえ]っても かまいませんよ。",
          "いいえ、わたしは 3時[さんじ]に 帰[かえ]らせました。",
          "はい、わたしが 入管[にゅうかん]へ 行[い]かせて いただきます。",
          "ええ、今日[きょう]は とても 厳[きび]しいですね。"
        ],
        optionsRomaji: [
          "Wakarimashita. shigoto ga owattara, kaettemo kamaimasen'yo.",
          "Iie, watashi wa sanji ni kaerasemashita.",
          "Hai, watashiga nyuukan e ikasete itadakimasu.",
          "Ee, kyou wa totemo kibishiidesune."
        ],
        optionsId: [
          "Baik, mengerti. Kalau pekerjaannya sudah selesai, tidak masalah pulang kok.",
          "Tidak, saya sudah menyuruh pulang pukul 3.",
          "Ya, saya yang akan minta izin pergi ke imigrasi.",
          "Ya, hari ini sangat ketat ya."
        ],
        answer: 0,
        quickAnswer: "Jawaban A: memberikan izin dengan wajar memakai 「～ても かまいませんよ」 sebagai respons atas permohonan 「帰[かえ]らせて いただけませんか」.",
        explain: "Ungkapan 「V-使役[しえき]て いただけませんか」 (帰[かえ]らせていただけませんか) adalah cara sangat sopan untuk meminta izin atasan melakukan sesuatu. Respons paling tepat dari atasan adalah memberi persetujuan memakai 「～ても かまいませんよ」 (tidak masalah / silakan).",
        optionExplains: [
          "A benar: atasan menyetujui permohonan izin pulang pukul 3 dengan syarat pekerjaan selesai.",
          "B salah: menggunakan bentuk lampau 「帰[かえ]らせました」 yang tidak nyambung dengan permintaan izin untuk nanti sore.",
          "C salah: subjeknya terbalik—seolah-olah Pak Kasi yang meminta izin pergi ke kantor imigrasi.",
          "D salah: komentar yang sama sekali tidak menanggapi permohonan izin pulang awal."
        ]
      },
      {
        id: "ch48_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Kepala bagian dan bawahannya berdiskusi siapa yang akan ditugaskan mengantar dokumen besok pagi.",
        audioLines: [
          {
            speaker: "部長[ぶちょう]",
            gender: "male",
            slot: 0,
            jp: "鈴木[すずき]さん、明日[あした]の 朝[あさ]、A社[しゃ]へ 書類[しょるい]を 届[とど]ける 件[けん]、山田[やまだ]くんに 行[い]かせようと 思[おも]うんだけど。",
            id: "Suzuki, soal mengantar dokumen ke Perusahaan A besok pagi, saya berpikir untuk menugaskan Yamada pergi."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "あ、山田[やまだ]さんは 明日[あした]の 午前中[ごぜんちゅう]、英語[えいご]の 会議[かいぎ]が 入[はい]って います。佐藤[さとう]さんなら 空[あ]いて いますよ。",
            id: "Oh, besok pagi Yamada ada jadwal rapat bahasa Inggris. Kalau Sato, jadwalnya kosong lho."
          },
          {
            speaker: "部長[ぶちょう]",
            gender: "male",
            slot: 0,
            jp: "そうか。じゃあ、佐藤[さとう]くんに 書類[しょるい]を 届[とど]けさせよう。鈴木[すずき]さんは 佐藤[さとう]くんに 場所[ばしょ]と 時間[じかん]を 伝[つた]えて おいて くれる？",
            id: "Begitu ya. Kalau begitu, biar kita tugaskan Sato yang mengantar dokumen. Suzuki, tolong sampaikan lokasi dan waktunya ke Sato ya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "はい、わかりました。すぐ 伝[つた]えます。",
            id: "Baik, mengerti. Akan segera saya sampaikan."
          }
        ],
        prompt: "明日[あした]の 朝[あさ]、A社[しゃ]へ 書類[しょるい]を 届[とど]けるのは だれですか。",
        promptId: "Siapa yang akan mengantar dokumen ke Perusahaan A besok pagi?",
        options: [
          "部長[ぶちょう]",
          "鈴木[すずき]さん",
          "山田[やまだ]さん",
          "佐藤[さとう]さん"
        ],
        optionsRomaji: [
          "Buchou",
          "Suzuki-san",
          "Yamada-san",
          "Satou-san"
        ],
        optionsId: [
          "Pak Kabag",
          "Suzuki",
          "Yamada",
          "Sato"
        ],
        answer: 3,
        quickAnswer: "Jawaban D: awalnya Yamada yang dipertimbangkan, tetapi karena Yamada ada rapat, Pak Kabag memutuskan menugaskan Sato (佐藤[さとう]くんに 届[とど]けさせよう).",
        explain: "Perhatikan pola kausatif transitif 「[pelaku] に [objek] を V-させる」 pada kalimat 「佐藤[さとう]くんに 書類[しょるい]を 届[とど]けさせよう」. Pelaku tugas mengantar dokumen berubah dari Yamada menjadi Sato.",
        optionExplains: [
          "A salah: Pak Kabag hanya memberi instruksi, bukan yang pergi mengantar sendiri.",
          "B salah: tugas Suzuki hanyalah menyampaikan lokasi dan waktu kepada Sato.",
          "C salah: Yamada dibatalkan karena ada rapat bahasa Inggris besok pagi.",
          "D benar: Pak Kabag akhirnya memutuskan menugaskan Sato yang jadwalnya kosong."
        ]
      },
      {
        id: "ch48_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Dua orang tua mengobrol tentang cara mereka mendidik anak di rumah.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "うちの 子[こ]、毎日[まいにち] ゲームばかり して 困[こま]るんです。お宅[たく]は 厳[きび]しいですか。",
            id: "Anak saya setiap hari main game terus, bikin pusing. Apakah di rumah Bapak tegas?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 1,
            jp: "いや、わたしは あまり 厳[きび]しく ありませんよ。嫌[いや]な 塾[じゅく]には 無理[むり]に 行[い]かせないで、子[こ]どもが やりたがる サッカーを 自由[じゆう]に やらせて います。ただ、毎日[まいにち] 犬[いぬ]の 世話[せわ]だけは させて いますよ。",
            id: "Tidak, saya tidak terlalu tegas kok. Saya tidak memaksanya pergi ke tempat les yang tidak disukainya, dan membiarkannya bebas bermain sepak bola yang ia inginkan. Cuma, khusus mengurus anjing setiap hari tetap saya suruh melakukannya."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "なるほど、いい 考[かんが]えですね。",
            id: "Oh begitu, pemikiran yang bagus ya."
          }
        ],
        prompt: "男[おとこ]の 人[ひと]が 子[こ]どもに 毎日[まいにち] させて いる ことは 何[なん]ですか。",
        promptId: "Apa yang disuruh oleh pria itu kepada anaknya untuk dilakukan setiap hari?",
        options: [
          "塾[じゅく]へ 通[かよ]う こと",
          "犬[いぬ]の 世話[せわ]を する こと",
          "毎日[まいにち] ゲームを する こと",
          "部屋[へや]の 掃除[そうじ]を する こと"
        ],
        optionsRomaji: [
          "Juku e kayou koto",
          "Inu no sewa o suru koto",
          "Mainichi geemu o suru koto",
          "Heya no souji o suru koto"
        ],
        optionsId: [
          "Pergi belajar ke tempat les",
          "Mengurus anjing peliharaan",
          "Bermain game setiap hari",
          "Membersihkan kamar"
        ],
        answer: 1,
        quickAnswer: "Jawaban B: meski tidak memaksa ikut les, pria itu mewajibkan anaknya mengurus anjing setiap hari (毎日[まいにち] 犬[いぬ]の 世話[せわ]だけは させて います).",
        explain: "Dialog ini membedakan kausatif larangan paksaan (行[い]かせないで), kausatif mengizinkan (自由[じゆう]に やらせて います), dan kausatif menyuruh/mewajibkan (犬[いぬ]の 世話[せわ]だけは させて います). Kata 「ただ…だけは」 menjadi penanda kunci jawaban.",
        optionExplains: [
          "A salah: pria justru berkata tidak memaksa anaknya pergi ke tempat les yang tidak disukai (行[い]かせないで).",
          "B benar: secara tegas dinyatakan 「毎日[まいにち] 犬[いぬ]の 世話[せわ]だけは させて いますよ」.",
          "C salah: yang bermain game terus setiap hari adalah anak dari pembicara wanita.",
          "D salah: membersihkan kamar tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch48_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
        situation: "Seorang mahasiswi berkonsultasi dengan dosennya mengenai topik presentasi minggu depan.",
        audioLines: [
          {
            speaker: "学生[がくせい]",
            gender: "female",
            slot: 0,
            jp: "先生[せんせい]、来週[らいしゅう]の 発表[はっぴょう]の テーマなんですが、自分[じぶん]で 選[えら]んだ 日本[にほん]の 音楽[おんがく]に ついて 話[はな]させて いただけませんか。",
            id: "Pak Dosen, mengenai tema presentasi minggu depan, bolehkah saya diizinkan berbicara tentang musik Jepang yang saya pilih sendiri?"
          },
          {
            speaker: "先生[せんせい]",
            gender: "male",
            slot: 1,
            jp: "いいですね。興味[きょうみ]が ある テーマの ほうが 楽[たの]しめますから、ぜひ それに して ください。",
            id: "Bagus sekali. Tema yang kamu minati memang lebih bisa dinikmati, jadi silakan gunakan tema itu."
          }
        ],
        prompt: "女[おんな]の 学生[がくせい]は 先生[せんせい]に 何[なに]を お 願[ねが]い しましたか。",
        promptId: "Apa yang diminta oleh mahasiswi itu kepada dosennya?",
        options: [
          "先生[せんせい]に 日本[にほん]の 音楽[おんがく]に ついて 話[はな]して ほしい",
          "来週[らいしゅう]の 発表[はっぴょう]を 休[やす]みたい",
          "自分[じぶん]が 選[えら]んだ テーマで 発表[はっぴょう]する 許可[きょか]が ほしい",
          "先生[せんせい]に 発表[はっぴょう]の テーマを 決[き]めて ほしい"
        ],
        optionsRomaji: [
          "Sensei ni nihon no ongaku ni tsuite hanashite hoshii",
          "Raishuu no happyou o yasumitai",
          "Jibun ga eranda teema de happyousuru kyoka ga hoshii",
          "Sensei ni happyou no teema o kimete hoshii"
        ],
        optionsId: [
          "Meminta dosen agar berbicara tentang musik Jepang",
          "Ingin absen dari presentasi minggu depan",
          "Meminta izin untuk presentasi dengan tema yang dipilihnya sendiri",
          "Meminta dosen menentukan tema presentasinya"
        ],
        answer: 2,
        quickAnswer: "Jawaban C: pola kausatif 「話[はな]させて いただけませんか」 berarti penutur sendiri yang meminta izin berbicara, bukan meminta dosen berbicara.",
        explain: "Waspadai perbedaan krusial JLPT N4: 「話[はな]して いただけませんか」 = meminta lawan bicara berbicara, sedangkan 「話[はな]させて いただけませんか」 (kausatif) = meminta izin agar DIRI SENDIRI boleh berbicara.",
        optionExplains: [
          "A salah: jebakan klasik! Itu arti 「話[はな]して いただけませんか」 (tanpa bentuk kausatif).",
          "B salah: mahasiswi ingin tetap presentasi, bukan meminta izin absen.",
          "C benar: 「話[はな]させて いただけませんか」 berarti memohon izin agar ia sendiri boleh mempresentasikan tema pilihan sendiri.",
          "D salah: temanya sudah dipilih sendiri oleh mahasiswi (自分[じぶん]で 選[えら]んだ 日本[にほん]の 音楽[おんがく])."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 48 (Sesi 2): Penugasan Tim & Permohonan Izin",
        grammarFocus: "Bentuk Kausatif ～させる (menyuruh/mengizinkan), ～させて いただけませんか",
        questions: [
          {
            id: "ch48_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang karyawan merasa sakit kepala di kantor dan meminta izin pulang lebih awal.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、頭[あたま]が 痛[いた]いので、今日[きょう]は 少[すこ]し 早[はや]く 帰[かえ]らせて いただけませんか。",
                id: "Permisi, karena kepala saya sakit, bolehkah hari ini saya minta izin pulang sedikit lebih awal?"
              }
            ],
            prompt: "上司[じょうし]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh atasannya?",
            options: [
              "はい、たくさん 仕事[しごと]を させましょう。",
              "ええ、いいですよ。無理[むり]を しないで 帰[かえ]って 休[やす]んで ください。",
              "いいえ、わたしが 帰[かえ]らせて あげます。",
              "すみません、まだ 帰[かえ]った ばかりです。"
            ],
            optionsRomaji: [
              "Hai, takusan shigoto o sasemashou.",
              "Ee, ii desu yo. Muri o shinaide kaette yasunde kudasai.",
              "Iie, watashi ga kaerasete agemasu.",
              "Sumimasen, mada kaetta bakari desu."
            ],
            optionsId: [
              "Ya, mari kita suruh bekerja banyak.",
              "Ya, boleh silakan. Jangan memaksakan diri, silakan pulang dan beristirahat.",
              "Tidak, saya akan mengizinkan Anda pulang.",
              "Maaf, baru saja pulang."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: menerima permohonan izin 「帰[かえ]らせて いただけませんか」 dengan ramah dan menyarankan beristirahat.",
            explain: "Permohonan izin memakai kausatif sopan 「V-させて いただけませんか」 dijawab secara alami dengan persetujuan 「ええ、いいですよ」 dan perhatian.",
            optionExplains: [
              "A salah: sangat tidak wajar menyuruh orang sakit bekerja banyak.",
              "B benar: menyetujui izin pulang awal dengan sopan dan penuh perhatian.",
              "C salah: selain kontradiktif ('いいえ' lalu 'mengizinkan'), 「～て あげます」 kepada bawahan/orang lain terdengar merendahkan/tidak wajar.",
              "D salah: tidak nyambung secara konteks."
            ]
          },
          {
            id: "ch48_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Kepala seksi dan karyawan bernama Miller mengatur pembagian tugas untuk pameran besok.",
            audioLines: [
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "明日[あした]の 展示会[てんじかい]、ミラーさんには 案内[あんない]の パンフレットを 配[くば]らせて、佐藤[さとう]さんには お客[きゃく]さまの 案内[あんない]を させようと 思[おも]って います。",
                id: "Untuk pameran besok, saya berencana menugaskan Miller membagikan brosur informasi, dan Sato memandu para tamu."
              },
              {
                speaker: "ミラー",
                gender: "male",
                slot: 1,
                jp: "課長[かちょう]、すみません。わたしに 受付[うけつけ]の 手伝[てつだ]いも させて いただけませんか。日本語[にほんご]の 会話[かいわ]を もっと 練習[れんしゅう]したいんです。",
                id: "Pak Kasi, permisi. Bolehkah saya juga diizinkan membantu meja resepsionis? Saya ingin lebih banyak berlatih percakapan bahasa Jepang."
              },
              {
                speaker: "課長[かちょう]",
                gender: "male",
                slot: 0,
                jp: "わかりました。じゃあ、午後[ごご]は ミラーさんに 受付[うけつけ]を お 願[ねが]いします。午前中[ごぜんちゅう]は 予定[よてい]どおり パンフレットを お 願[ねが]いね。",
                id: "Baiklah. Kalau begitu, siang hari saya minta Miller di resepsionis ya. Pagi hari sesuai rencana tolong bagikan brosur ya."
              }
            ],
            prompt: "ミラーさんは 明日[あした]の 午前中[ごぜんちゅう]、何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Miller pada pagi hari besok?",
            options: [
              "お客[きゃく]さまを 会場[かいじょう]へ 案内[あんない]する",
              "受付[うけつけ]の 手伝[てつだ]いを する",
              "日本語[にほんご]の 会話[かいわ]を 授業[じゅぎょう]で 練習[れんしゅう]する",
              "案内[あんない]の パンフレットを 配[くば]る"
            ],
            optionsRomaji: [
              "Okyakusama o kaijou e annai suru",
              "Uketsuke no tetsudai o suru",
              "Nihongo no kaiwa o jugyou de renshuu suru",
              "Annai no panfuretto o kubaru"
            ],
            optionsId: [
              "Memandu para tamu ke ruang acara",
              "Membantu di meja resepsionis",
              "Berlatih percakapan bahasa Jepang di kelas",
              "Membagikan brosur informasi"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: di kalimat terakhir, kepala seksi menyetujui resepsionis untuk siang hari (午後[ごご]), sedangkan pagi hari (午前中[ごぜんちゅう]) tetap membagikan brosur sesuai rencana awal.",
            explain: "Perhatikan perubahan jadwal parsial: Miller memohon izin membantu resepsionis (わたしに 受付[うけつけ]の 手伝[てつだ]いも させて いただけませんか), lalu kepala seksi membaginya menjadi pagi brosur dan siang resepsionis.",
            optionExplains: [
              "A salah: memandu tamu adalah tugas Sato.",
              "B salah: membantu resepsionis dilakukan pada siang hari (午後[ごご]), bukan pagi hari.",
              "C salah: Miller hanya menyebut ingin berlatih percakapan di resepsionis, bukan di kelas.",
              "D benar: 「午前中[ごぜんちゅう]は 予定[よてい]どおり パンフレットを お願[ねが]いね」 = pagi tetap membagikan brosur."
            ]
          },
          {
            id: "ch48_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua teman mengobrol tentang rencana masa depan adik laki-laki si pria setelah lulus kuliah.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "弟[おとうと]さん、大学[だいがく]を 卒業[そつぎょう]したら、どう するんですか。",
                id: "Adik laki-laki Anda, setelah lulus universitas nanti akan bagaimana?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "父[ちち]は 自分[じぶん]の 会社[かいしゃ]で 働[はたら]かせたかったんですが、弟[おとうと]は 料理[りょうり]の 勉強[べんきょう]が したくて、フランスへ 行[い]きたいと 言[い]ったんです。それで、母[はは]が 賛成[さんせい]して、行[い]かせる ことに なりました。",
                id: "Ayah ingin menyuruhnya bekerja di perusahaan ayah sendiri, tetapi adik ingin belajar memasak dan bilang ingin pergi ke Prancis. Lalu ibu setuju, dan akhirnya diputuskan untuk mengizinkannya pergi."
              }
            ],
            prompt: "弟[おとうと]さんは 大学[だいがく]を 卒業[そつぎょう]したら、何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan adik laki-laki itu setelah lulus universitas?",
            options: [
              "料理[りょうり]の 勉強[べんきょう]をするために フランスへ 行[い]く",
              "お父[とう]さんの 会社[かいしゃ]で 働[はたら]く",
              "お母[かあ]さんと 日本[にほん]で レストランを 開[ひら]く",
              "大学[だいがく]に 残[のこ]って 勉強[べんきょう]を 続[つづ]ける"
            ],
            optionsRomaji: [
              "Ryouri no benkyou o suru tame ni Furansu e iku",
              "Otousan no kaisha de hataraku",
              "Okaasan to Nihon de resutoran o hiraku",
              "Daigaku ni nokotte benkyou o tsuzukeru"
            ],
            optionsId: [
              "Pergi ke Prancis untuk belajar memasak",
              "Bekerja di perusahaan ayahnya",
              "Membuka restoran di Jepang bersama ibunya",
              "Tetap tinggal di universitas untuk melanjutkan studi"
            ],
            answer: 0,
            quickAnswer: "Jawaban A: meski ayah ingin menyuruhnya bekerja di perusahaan ayah (働[はたら]かせたかった), akhirnya diputuskan mengizinkannya pergi ke Prancis untuk belajar memasak.",
            explain: "Dialog memperlihatkan dua makna kausatif: keinginan memaksa/menyuruh dari ayah (働[はたら]かせたかった) dan izin dari ibu (行[い]かせる ことに なりました).",
            optionExplains: [
              "A benar: 「料理[りょうり]の 勉強[べんきょう]が したくて」 dan 「行[い]かせる ことに なりました」.",
              "B salah: itu hanyalah keinginan awal ayah, tidak jadi dilakukan.",
              "C salah: ibu hanya menyetujui kepergiannya ke Prancis.",
              "D salah: ia tidak tinggal di universitas setelah lulus."
            ]
          },
          {
            id: "ch48_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Di kantor, seorang senior menawarkan bantuan kepada juniornya untuk menangani pekerjaan yang cukup sulit.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "その 仕事[しごと]、ちょっと 難[むずか]しいから わたしが やろうか。",
                id: "Pekerjaan itu agak sulit, jadi biar aku saja yang mengerjakannya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "いいえ、ぜひ わたしに やらせて ください。一人[ひとり]で できるか 試[ため]して みたいんです。",
                id: "Tidak, tolong sekali izinkan saya yang mengerjakannya. Saya ingin mencoba apakah bisa melakukannya sendiri."
              }
            ],
            prompt: "女[おんな]の 人[ひと]の 「ぜひ わたしに やらせて ください」は どんな 気持[きも]ちですか。",
            promptId: "Perasaan apakah yang disampaikan wanita lewat 「ぜひ わたしに やらせて ください」?",
            options: [
              "難[むずか]しいので 男[おとこ]の 人[ひと]に 代[か]わりに やって ほしい",
              "自分[じぶん]では できないので やりたくない",
              "自分[じぶん]から 進[すす]んで 挑戦[ちょうせん]したいので 任[まか]せて ほしい",
              "男[おとこ]の 人[ひと]に 手伝[てつだ]いを 頼[たの]みたい"
            ],
            optionsRomaji: [
              "Muzukashii node otoko no hito ni kawari ni yatte hoshii",
              "Jibun dewa dekinai node yaritakunai",
              "Jibun kara susunde chousen shitai node makasete hoshii",
              "Otoko no hito ni tetsudai o tanomitai"
            ],
            optionsId: [
              "Karena sulit, ingin pria itu mengerjakannya sebagai gantinya",
              "Karena tidak bisa sendiri, tidak mau melakukannya",
              "Ingin mencoba menantang dirinya sendiri sehingga meminta agar tugas dipercayakan kepadanya",
              "Ingin meminta bantuan pria itu"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: 「わたしに やらせて ください」 (berikan izin agar saya melakukan) menyatakan kemauan kuat untuk mencobanya sendiri.",
            explain: "Pola 「V-させて ください」 bukan meminta orang lain melakukan pekerjaan itu, melainkan memohon izin agar si pembicara sendiri diberi kesempatan mengerjakannya.",
            optionExplains: [
              "A salah: berkebalikan! Itu arti 「やって ください」, sedangkan 「やらせて ください」 berarti 'biarkan saya yang mengerjakan'.",
              "B salah: wanita justru bersemangat ingin mencoba (試[ため]して みたい).",
              "C benar: mengekspresikan antusiasme meminta kesempatan mengerjakan sendiri.",
              "D salah: ia ingin mencoba sendiri terlebih dahulu (一人[ひとり]で)."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 48 (Sesi 3): Partikel を vs に & Izin Sopan",
        grammarFocus: "Vさせる (intransitif を vs transitif に～を), ～させて いただけませんか, izin vs perintah",
        questions: [
          {
            id: "ch48_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua guru sekolah bahasa Jepang berdiskusi memilih siswa yang akan diikutsertakan dalam lomba pidato.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "来月[らいげつ]の スピーチ大会[たいかい]、だれに 出[で]させますか。",
                id: "Lomba pidato bulan depan, siapa yang akan kita tugaskan untuk ikut tampil?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "マリアさんが いいと 思[おも]いますよ。先週[せんしゅう] クラスで 発表[はっぴょう]させたら、とても 上手[じょうず]でしたから。",
                id: "Saya rasa Maria bagus. Karena minggu lalu ketika saya minta presentasi di kelas, dia sangat mahir."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "でも、マリアさんは 今[いま] アルバイトが 忙[いそが]しくて、練習[れんしゅう]する 時間[じかん]が ないそうですよ。それより、ワンさんは 自分[じぶん]から 出[で]たいと 言[い]って いました。",
                id: "Tapi, Maria katanya sekarang sibuk kerja paruh waktu dan tidak punya waktu latihan. Daripada itu, Wang sendiri yang bilang ingin ikut."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "そうですか。本人[ほんにん]が やりたがって いるなら、ワンさんに 出[で]させましょう。",
                id: "Begitu ya. Kalau orangnya sendiri ingin melakukannya, mari kita izinkan/tugaskan Wang untuk ikut."
              }
            ],
            prompt: "どうして ワンさんに 出[で]させる ことに なりましたか。",
            promptId: "Mengapa akhirnya diputuskan untuk mengikutsertakan Wang?",
            options: [
              "ワンさんの ほうが マリアさんより 日本語[にほんご]が 上手[じょうず]だから",
              "ワンさんが 自分[じぶん]から 出[で]たいと 希望[きぼう]し、マリアさんは 忙[いそが]しいから",
              "マリアさんが スピーチを やりたくないと 言[い]ったから",
              "先週[せんしゅう] クラスで 発表[はっぴょう]したのが ワンさんだったから"
            ],
            optionsRomaji: [
              "Wan-san no hou ga Maria-san yori Nihongo ga jouzu dakara",
              "Wan-san ga jibun kara detai to kiboushi, Maria-san wa isogashii kara",
              "Maria-san ga supiichi o yaritakunai to itta kara",
              "Senshuu kurasu de happyoushitano ga Wan-san datta kara"
            ],
            optionsId: [
              "Karena bahasa Jepang Wang lebih mahir daripada Maria",
              "Karena Wang sendiri berharap ingin ikut, sedangkan Maria sedang sibuk",
              "Karena Maria berkata tidak mau melakukan pidato",
              "Karena yang berpresentasi di kelas minggu lalu adalah Wang"
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Maria tidak punya waktu karena kerja paruh waktu, sementara Wang sendiri berkeinginan ikut sehingga guru memutuskan mengikutsertakannya.",
            explain: "Perhatikan pemakaian partikel 「だれに 出[だ]させますか」 dan perubahan pilihan guru berdasarkan motivasi peserta (本人[ほんにん]が やりたがって いるなら).",
            optionExplains: [
              "A salah: tidak ada perbandingan kemampuan Wang lebih mahir dari Maria.",
              "B benar: sesuai alasan Maria sibuk kerja paruh waktu dan Wang sendiri ingin tampil.",
              "C salah: Maria sibuk, bukan menolak karena tidak mau.",
              "D salah: yang presentasi minggu lalu dengan baik adalah Maria."
            ]
          },
          {
            id: "ch48_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Manajer dan staf mendiskusikan siapa yang akan dikirim untuk kunjungan ke pabrik.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "今度[こんど]の 工場[こうじょう] 見学[けんがく]、新入社員[しんにゅうしゃいん]の 鈴木[すずき]くんにも 参加[さんか]させましょう。",
                id: "Kunjungan pabrik nanti, mari kita ikutsertakan juga Suzuki, karyawan baru kita."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "あ、鈴木[すずき]くんは 昨日[きのう] おなかが 痛[いた]いと 言[い]って 早退[そうたい]しましたから、今日[きょう]は 会社[かいしゃ]で 軽[かる]い 仕事[しごと]を させた ほうが いいと 思[おも]います。",
                id: "Oh, Suzuki kemarin pulang cepat karena sakit perut, jadi menurut saya hari ini sebaiknya dia mengerjakan tugas ringan di kantor saja."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうだね。じゃあ、鈴木[すずき]くんは 事務所[じむしょ]に 残[のこ]らせて、代[か]わりに 田中[たなか]さんを 行[い]かせよう。君[きみ]は 田中[たなか]さんに 連絡[れんらく]して くれる？",
                id: "Benar juga. Kalau begitu, biarkan Suzuki tinggal di kantor, dan sebagai gantinya kita kirim Tanaka pergi. Kamu tolong hubungi Tanaka ya?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan wanita itu setelah ini?",
            options: [
              "鈴木[すずき]くんを 病院[びょういん]へ 連[つ]れて 行[い]く",
              "自分[じぶん]で 工場[こうじょう] 見学[けんがく]に 行[い]く",
              "田中[たなか]さんに 連絡[れんらく]する",
              "鈴木[すずき]くんに 工場[こうじょう]の 資料[しりょう]を 渡[わた]す"
            ],
            optionsRomaji: [
              "Suzuki-kun o byouin e tsurete iku",
              "Jibun de koujou kengaku ni iku",
              "Tanaka-san ni renraku suru",
              "Suzuki-kun ni koujou no shiryou o watasu"
            ],
            optionsId: [
              "Mengantar Suzuki ke rumah sakit",
              "Pergi sendiri ke kunjungan pabrik",
              "Menghubungi Pak Tanaka",
              "Menyerahkan dokumen pabrik kepada Suzuki"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: manajer memutuskan mengganti Suzuki dengan Tanaka dan meminta wanita itu menghubungi Tanaka.",
            explain: "Manajer memakai kausatif 「残[のこ]らせて」 (membiarkan tinggal di kantor) dan 「行[い]かせよう」 (mengutus Tanaka pergi), lalu menutup dengan perintah langsung kepada wanita.",
            optionExplains: [
              "A salah: Suzuki tetap di kantor melakukan tugas ringan.",
              "B salah: yang diutus sebagai pengganti adalah Tanaka.",
              "C benar: kalimat terakhir 「君[きみ]は 田中[たなか]さんに 連絡[れんらく]して くれる？」.",
              "D salah: tidak ada instruksi menyerahkan dokumen pabrik."
            ]
          },
          {
            id: "ch48_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di ruang seminar yang terasa pengap, seorang peserta meminta izin membuka jendela.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、こちらの 部屋[へや]の 窓[まど]、暑[あつ]いので 少[すこ]し 開[あ]けさせて いただけませんか。",
                id: "Permisi, karena ruangan ini panas, bolehkah saya minta izin membuka jendelanya sedikit?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh wanita itu?",
            options: [
              "あ、どうぞ。わたしも 暑[あつ]いと 思[おも]って いた ところです。",
              "はい、窓[まど]を 開[あ]けさせて くださいませんか。",
              "いいえ、わたしが 開[あ]けさせました。",
              "ええ、もう 閉[し]めた はずですよ。"
            ],
            optionsRomaji: [
              "A, douzo. Watashi mo atsui to omotte ita tokoro desu.",
              "Hai, mado o akesasete kudasaimasen ka.",
              "Iie, watashi ga akesasemashita.",
              "Ee, mou shimeta hazu desu yo."
            ],
            optionsId: [
              "Oh, silakan. Saya juga baru saja merasa ruangannya panas.",
              "Ya, tidakkah Anda mengizinkan saya membuka jendela?",
              "Tidak, saya yang menyuruh membukanya.",
              "Ya, seharusnya sudah ditutup lho."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: memberikan izin dengan ramah (あ、どうぞ) dan menyetujui bahwa ruangan memang panas.",
            explain: "Saat seseorang meminta izin melakukan sesuatu dengan 「～させて いただけませんか」, jawaban yang tepat adalah mempersilakan (どうぞ / かまいませんよ).",
            optionExplains: [
              "A benar: mempersilakan dengan sopan dan memadukan ungkapan 「思[おも]って いた ところです」.",
              "B salah: terbalik meminta izin balik.",
              "C salah: tidak logis menyatakan 'saya menyuruh membukanya'.",
              "D salah: tidak menjawab permohonan izin membuka jendela."
            ]
          },
          {
            id: "ch48_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Dua ibu rumah tangga mengobrol tentang kebiasaan anak laki-laki mereka di rumah.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "息子[むすこ]が 毎日[まいにち] ゲームばかり して 困[こま]って いるんです。それで、毎日[まいにち] 犬[いぬ]の 散歩[さんぽ]を させる ことに したんです。",
                id: "Anak laki-laki saya setiap hari hanya main gim terus sehingga saya kewalahan. Karena itu, saya memutuskan menyuruhnya mengajak anjing jalan-jalan setiap hari."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ああ、それは いい 考[かんが]えですね。外[そと]に 出[で]る いい きっかけに なりますね。",
                id: "Oh, itu ide yang bagus ya. Menjadi kesempatan yang baik baginya untuk keluar rumah."
              }
            ],
            prompt: "「散歩[さんぽ]を させる」は ここで どんな 意味[いみ]ですか。",
            promptId: "Apakah arti 「散歩[さんぽ]を させる」 dalam konteks ini?",
            options: [
              "息子[むすこ]が 散歩[さんぽ]したいと 頼[たの]んだので 許[ゆる]した",
              "母親[ははおや]が 自分[じぶん]で 犬[いぬ]の 散歩[さんぽ]に 行[い]く",
              "犬[いぬ]が 息子[むすこ]に 散歩[さんぽ]を 頼[たの]んだ",
              "ゲームばかり しない ように、息子[むすこ]に 役目[やくめ]として やらせる"
            ],
            optionsRomaji: [
              "Musuko ga sanpo shitai to tanonda node yurushita",
              "Hahaoya ga jibun de inu no sanpo ni iku",
              "Inu ga musuko ni sanpo o tanonda",
              "Geemu bakari shinai you ni, musuko ni yakume to shite yaraseru"
            ],
            optionsId: [
              "Karena anak meminta ingin jalan-jalan lalu diizinkan",
              "Ibu sendiri yang pergi mengajak anjing jalan-jalan",
              "Anjing yang meminta anak laki-laki jalan-jalan",
              "Menugaskan/menyuruh anak sebagai kewajiban agar tidak melulu bermain gim"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: kausatif bisa bermakna 'mengizinkan' atau 'menyuruh/menugaskan'; konteks ibu yang kewalahan menunjukkan makna menugaskan.",
            explain: "Dalam bahasa Jepang, bentuk kausatif 「～させる」 memiliki dua nuansa utama: menyuruh/menugaskan (強制[きょうせい]) dan mengizinkan (許可[きょか]). Karena anak hanya bermain gim dan ibu ingin mendisiplinkannya, maknanya adalah menugaskan.",
            optionExplains: [
              "A salah: bukan keinginan anak, melainkan keputusan ibu karena kesal anaknya bermain gim terus.",
              "B salah: subjek pelakunya adalah anak laki-laki (息子[むすこ]に～させる), bukan ibunya sendiri.",
              "C salah: secara tata bahasa dan makna tidak logis.",
              "D benar: bentuk kausatif di sini bermakna menyuruh/memberi tanggung jawab."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["49"] = {
    bab: 49,
    title: "聴解[ちょうかい] Bab 49 — Bahasa Hormat (尊敬語[そんけいご] / Sonkeigo)",
    grammarFocus: "お＋Vます＋になります, いらっしゃる, おっしゃる, 召[め]し上[あ]がる, なさる, ご覧[らん]になる, ご存[ぞん]じです",
    questions: [
      {
        id: "ch49_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Seorang staf mempersilakan tamu duduk dan menawarkan minuman di ruang tamu perusahaan.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "どうぞ こちらへ お 掛[か]け ください。お 飲[の]み 物[もの]は コーヒーと 紅茶[こうちゃ]、どちらを 召[め]し 上[あ]がりますか。",
            id: "Silakan duduk di sini. Untuk minumannya, kopi atau teh hitam, mana yang ingin Bapak/Ibu minum?"
          }
        ],
        prompt: "お客[きゃく]さんは 何[なん]と 答[こた]えますか。",
        promptId: "Apa yang dijawab oleh tamu itu?",
        options: [
          "ありがとうございます。では、コーヒーを 召[め]し 上[あ]がります。",
          "はい、コーヒーを ご 覧[らん]に なります。",
          "いいえ、わたしは もう いらっしゃいました。",
          "ありがとうございます。では、コーヒーを いただきます。"
        ],
        optionsRomaji: [
          "Arigatougozaimasu. dewa, koohii o meshi agarimasu.",
          "Hai, koohii o go ran ni narimasu.",
          "Iie, watashi wa mou irasshaimashita.",
          "Arigatougozaimasu. dewa, koohii o itadakimasu."
        ],
        optionsId: [
          "Terima kasih. Kalau begitu, saya akan minum kopi (memakai Sonkeigo untuk diri sendiri).",
          "Ya, saya akan melihat kopi (memakai Sonkeigo untuk diri sendiri).",
          "Tidak, saya sudah datang (memakai Sonkeigo untuk diri sendiri).",
          "Terima kasih. Kalau begitu, saya pilih/minum kopi."
        ],
        answer: 3,
        quickAnswer: "Jawaban D: Sonkeigo (召[め]し上[あ]がります) tidak boleh dipakai untuk diri sendiri; tamu menjawab sopan dengan 「いただきます」.",
        explain: "Aturan emas Sonkeigo Bab 49: kata hormat seperti 「召[め]し上[あ]がります」 (makan/minum), 「ご覧[らん]になります」 (melihat), dan 「いらっしゃいます」 (ada/datang/pergi) HANYA dipakai untuk tindakan lawan bicara atau orang yang dihormati, tidak pernah untuk diri sendiri.",
        optionExplains: [
          "A salah: jebakan fatal Keigo! Pembicara tidak boleh memakai Sonkeigo 「召[め]し上[あ]がります」 untuk dirinya sendiri.",
          "B salah: selain salah arti (ご覧[らん]になります = melihat), Sonkeigo tidak boleh dipakai untuk diri sendiri.",
          "C salah: 「いらっしゃいます」 adalah Sonkeigo yang tidak boleh dipakai untuk subjek 「わたし」.",
          "D benar: sopan dan alami menerima tawaran minuman dengan 「いただきます」."
        ]
      },
      {
        id: "ch49_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Dua orang mahasiswa berbicara di depan ruang kerja Profesor Kimura.",
        audioLines: [
          {
            speaker: "男[おとこ]の 学生[がくせい]",
            gender: "male",
            slot: 0,
            jp: "あれ、木村[きむら] 先生[せんせい]は 今日[きょう] 研究室[けんきゅうしつ]に いらっしゃらないんですか。レポートを 出[だ]したいんですが。",
            id: "Lho, apakah Pak Dosen Kimura hari ini tidak ada di ruang kerjanya? Saya ingin mengumpulkan laporan."
          },
          {
            speaker: "女[おんな]の 学生[がくせい]",
            gender: "female",
            slot: 1,
            jp: "先生[せんせい]は 午前中[ごぜんちゅう] 図書館[としょかん]へ いらっしゃって、午後[ごご] 2時[にじ]に お 戻[もど]りに なると おっしゃって いましたよ。",
            id: "Tadi pagi beliau pergi ke perpustakaan, dan beliau berkata akan kembali pukul 2 siang lho."
          },
          {
            speaker: "男[おとこ]の 学生[がくせい]",
            gender: "male",
            slot: 0,
            jp: "そうですか。じゃあ、2時[にじ]まで 食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べて 待[ま]ちます。",
            id: "Begitu ya. Kalau begitu, sampai jam 2 saya akan makan siang di kantin sambil menunggu."
          }
        ],
        prompt: "男[おとこ]の 学生[がくせい]は これから どう しますか。",
        promptId: "Apa yang akan dilakukan mahasiswa pria itu setelah ini?",
        options: [
          "図書館[としょかん]へ 先生[せんせい]を 探[さが]しに 行[い]く",
          "2時[にじ]まで 食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べる",
          "女[おんな]の 学生[がくせい]に レポートを 渡[わた]す",
          "今日[きょう]は あきらめて 家[いえ]へ 帰[かえ]る"
        ],
        optionsRomaji: [
          "Toshokan e sensei o sagashini iku",
          "Niji made shokudou de hirugohan o taberu",
          "Onna no gakusei ni repooto o watasu",
          "Kyou wa akiramete ie e kaeru"
        ],
        optionsId: [
          "Pergi ke perpustakaan untuk mencari dosen",
          "Makan siang di kantin sambil menunggu sampai pukul 2",
          "Menyerahkan laporan kepada mahasiswi",
          "Menyerah hari ini dan pulang ke rumah"
        ],
        answer: 1,
        quickAnswer: "Jawaban B: setelah tahu dosen akan kembali pukul 2 (お戻[もど]りに なる), mahasiswa memutuskan makan siang dulu di kantin hingga pukul 2.",
        explain: "Kenali tiga bentuk Sonkeigo dalam dialog: 「いらっしゃらない」 (tidak ada), 「いらっしゃって」 (pergi ke perpustakaan), 「お戻[もど]りに なる」 (kembali), dan 「おっしゃって いました」 (beliau berkata). Keputusan mahasiswa ada di kalimat terakhir.",
        optionExplains: [
          "A salah: yang pergi ke perpustakaan adalah Profesor Kimura pada pagi hari, bukan mahasiswa pria.",
          "B benar: sesuai ucapan akhir 「2時[じ]まで 食堂[しょくどう]で 昼[ひる]ごはんを 食[た]べて 待[ま]ちます」.",
          "C salah: ia memilih menunggu dosen sendiri, tidak menitipkan laporan kepada mahasiswi.",
          "D salah: ia tidak pulang ke rumah, melainkan menunggu sampai pukul 2."
        ]
      },
      {
        id: "ch49_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Seorang pewawancara bertanya kepada seorang penulis terkenal tentang kebiasaan di hari liburnya.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "先生[せんせい]は お 休[やす]みの 日[ひ]、いつも どのように お 過[す]ごしに なりますか。ゴルフなどを なさいますか。",
            id: "Bapak, pada hari libur biasanya bagaimana Bapak menghabiskan waktu? Apakah Bapak bermain golf atau semacamnya?"
          },
          {
            speaker: "作家[さっか]",
            gender: "male",
            slot: 1,
            jp: "いや、運動[うんどう]は ちっとも しないんですよ。朝[あさ] ゆっくり 新聞[しんぶん]を 読[よ]んで、午後[ごご]は よく 美術館[びじゅつかん]へ 行[い]って 絵[え]を 見[み]ます。たまに 古[ふる]い 映画[えいが]を 見[み]る ことも ありますね。",
            id: "Tidak, saya sama sekali tidak berolahraga. Pagi hari saya membaca koran dengan santai, lalu sorenya sering pergi ke museum seni melihat lukisan. Sesekali saya juga menonton film lama."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "美術館[びじゅつかん]で 絵[え]を ご 覧[らん]に なるんですね。すてきですね。",
            id: "Bapak melihat lukisan di museum seni ya. Indah sekali."
          }
        ],
        prompt: "作家[さっか]の 先生[せんせい]が 休[やす]みの 日[ひ]に よく する ことは 何[なん]ですか。",
        promptId: "Apa yang sering dilakukan oleh Bapak penulis pada hari libur?",
        options: [
          "友達[ともだち]と ゴルフを する こと",
          "公園[こうえん]で 運動[うんどう]する こと",
          "美術館[びじゅつかん]で 絵[え]を 見[み]る こと",
          "毎日[まいにち] 新[あたら]しい 映画[えいが]を 撮[と]る こと"
        ],
        optionsRomaji: [
          "Tomodachi to gorufu o suru koto",
          "Kouen de undousuru koto",
          "Bijutsukan de e o miru koto",
          "Mainichi atarashii eiga o toru koto"
        ],
        optionsId: [
          "Bermain golf bersama teman",
          "Berolahraga di taman",
          "Melihat lukisan di museum seni",
          "Merekam film baru setiap hari"
        ],
        answer: 2,
        quickAnswer: "Jawaban C: sang penulis menolak olahraga/golf (ちっとも しない) dan berkata sering ke museum seni melihat lukisan, lalu ditegaskan dengan 「ご覧[らん]に なるんですね」.",
        explain: "Perhatikan padanan Sonkeigo yang muncul: 「お過[す]ごしになります」 (menghabiskan waktu), 「なさいます」 (melakukan), dan 「ご覧[らん]になります」 (melihat). Kata 「ちっとも～ない」 berarti sama sekali tidak, sedangkan 「よく」 (sering) merujuk pada melihat lukisan di museum.",
        optionExplains: [
          "A salah: golf hanya ditanyakan pewawancara dan langsung dibantah penulis karena ia sama sekali tidak berolahraga.",
          "B salah: penulis menegaskan 「運動[うんどう]は ちっとも しないんです」.",
          "C benar: penulis berkata 「よく 美術館[びじゅつかん]へ 行[い]って 絵[え]を 見[み]ます」, ditegaskan lagi oleh pewawancara dengan 「絵[え]を ご覧[らん]に なるんですね」.",
          "D salah: ia hanya sesekali (たまに) menonton film lama, bukan merekam film baru setiap hari."
        ]
      },
      {
        id: "ch49_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
        situation: "Dua rekan kerja membicarakan buku baru dan penghargaan seorang dosen tamu yang akan datang minggu depan.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "鈴木[すずき]さん、来週[らいしゅう] いらっしゃる 講師[こうし]の 田中[たなか] 先生[せんせい]の 新[あたら]しい 本[ほん]、もう お 読[よ]みに なりましたか。",
            id: "Suzuki, buku baru Pak Dosen Tanaka yang akan datang minggu depan, apakah Anda sudah membacanya?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ええ、先月[せんげつ] 読[よ]みましたよ。とても わかりやすかったです。ところで、田中[たなか] 先生[せんせい]が 今年[ことし] 賞[しょう]を 受[う]けられた ことは ご 存[ぞん]じですか。",
            id: "Ya, saya sudah membacanya bulan lalu. Sangat mudah dipahami. Ngomong-ngomong, apakah Anda tahu bahwa Pak Dosen Tanaka menerima penghargaan tahun ini?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "いいえ、知[し]りませんでした。すごいですね。",
            id: "Tidak, saya belum tahu. Hebat sekali ya."
          }
        ],
        prompt: "会話[かいわ]の 内容[ないよう]と 合[あ]って いるのは どれですか。",
        promptId: "Manakah pernyataan yang sesuai dengan isi percakapan?",
        options: [
          "女[おんな]の 人[ひと]は 田中[たなか] 先生[せんせい]の 本[ほん]を もう 読[よ]んだ",
          "男[おとこ]の 人[ひと]は 田中[たなか] 先生[せんせい]が 賞[しょう]を もらった ことを 知[し]って いた",
          "田中[たなか] 先生[せんせい]は 先月[せんげつ] 会社[かいしゃ]へ 来[き]た",
          "女[おんな]の 人[ひと]は 田中[たなか] 先生[せんせい]の 本[ほん]が 難[むずか]しかったと 言[い]った"
        ],
        optionsRomaji: [
          "Onna no hito wa tanaka sensei no hon o mou yonda",
          "Otoko no hito wa tanaka sensei ga shou o moratta koto o shitte ita",
          "Tanaka sensei wa sengetsu kaisha e kita",
          "Onna no hito wa tanaka sensei no hon ga muzukashikattato itta"
        ],
        optionsId: [
          "Wanita itu sudah membaca buku Pak Dosen Tanaka",
          "Pria itu sudah tahu bahwa Pak Dosen Tanaka menerima penghargaan",
          "Pak Dosen Tanaka datang ke perusahaan bulan lalu",
          "Wanita itu mengatakan buku Pak Dosen Tanaka sulit"
        ],
        answer: 0,
        quickAnswer: "Jawaban A: menjawab pertanyaan hormat 「お読[よ]みに なりましたか」, wanita itu mengiyakan bahwa ia sudah membacanya bulan lalu.",
        explain: "Dialog ini memuat empat bentuk Sonkeigo Bab 49: 「いらっしゃる」 (datang), 「お読[よ]みになりましたか」 (apakah Anda sudah membaca), 「受[う]けられた」 (pasif hormat = menerima), dan 「ご存[ぞん]じですか」 (apakah Anda mengetahui).",
        optionExplains: [
          "A benar: wanita menjawab 「ええ、先月[せんげつ] 読[よ]みましたよ」 terhadap pertanyaan 「もう お読[よ]みに なりましたか」.",
          "B salah: pria menjawab 「いいえ、知[し]りませんでした」, artinya ia belum mengetahuinya.",
          "C salah: Pak Dosen Tanaka baru akan datang minggu depan (来週[らいしゅう] いらっしゃる), bukan bulan lalu.",
          "D salah: wanita justru memujinya sangat mudah dipahami (とても わかりやすかったです)."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 49 (Sesi 2): Menyambut Tamu & Berbicara dengan Atasan",
        grammarFocus: "お＋Vます＋になります, いらっしゃる, おっしゃる, 召[め]し上[あ]がる, なさる, ご覧[らん]になる",
        questions: [
          {
            id: "ch49_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang staf menanyakan kepada kepala bagian apakah ia sudah melihat katalog produk yang baru tiba.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "部長[ぶちょう]、先[さき]ほど 届[とど]いた 新[あたら]しい カタログを もう ご 覧[らん]に なりましたか。",
                id: "Pak Kabag, apakah Anda sudah melihat katalog baru yang baru saja tiba tadi?"
              }
            ],
            prompt: "部長[ぶちょう]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh Pak Kabag?",
            options: [
              "はい、もう お 帰[かえ]りに なりました。",
              "いいえ、まだ 召[め]し 上[あ]がって いません。",
              "ううん、まだなんだ。机[つくえ]の 上[うえ]に 置[お]いて おいて くれる？",
              "ええ、昨日[きのう] いらっしゃいましたよ。"
            ],
            optionsRomaji: [
              "Hai, mou o-kaeri ni narimashita.",
              "Iie, mada meshiagatte imasen.",
              "Uun, mada nanda. Tsukue no ue ni oite oite kureru?",
              "Ee, kinou irasshaimashita yo."
            ],
            optionsId: [
              "Ya, saya sudah pulang.",
              "Belum, saya belum makan/minum.",
              "Belum tuh. Tolong letakkan saja di atas meja ya?",
              "Ya, kemarin saya sudah datang lho."
            ],
            answer: 2,
            quickAnswer: "Jawaban C: 「ご覧[らん]に なりましたか」 berarti 'apakah Anda sudah melihat?'; Kabag menjawab santai kepada bawahan bahwa ia belum melihatnya.",
            explain: "Bawahan memakai Sonkeigo 「ご覧[らん]に なりましたか」 (apakah Bapak sudah melihat), dan atasan menjawab secara wajar tanpa memakai Sonkeigo untuk dirinya sendiri.",
            optionExplains: [
              "A salah: tidak boleh memakai Sonkeigo 「お帰[かえ]りに なる」 untuk diri sendiri dan tidak nyambung dengan katalog.",
              "B salah: 「召[め]し上[あ]がる」 artinya makan/minum dan merupakan Sonkeigo.",
              "C benar: menjawab belum melihat dan meminta meletakkan katalog di meja.",
              "D salah: 「いらっしゃいます」 adalah Sonkeigo yang tidak dipakai untuk diri sendiri."
            ]
          },
          {
            id: "ch49_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang staf junior menanyakan keberadaan direktur (社長[しゃちょう]) kepada seniornya untuk menyerahkan dokumen.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "先輩[せんぱい]、社長[しゃちょう]は 今[いま] どちらに いらっしゃいますか。",
                id: "Senior, Pak Direktur sekarang sedang berada di mana ya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "さっき 会議室[かいぎしつ]へ 行[い]かれたよ。午後[ごご] 2時[にじ]から お客[きゃく]さまと 食事[しょくじ]を なさるそうだから、あと 30分[さんじゅっぷん]で 戻[もど]って いらっしゃる はずだよ。",
                id: "Tadi beliau pergi ke ruang rapat lho. Katanya pukul 2 siang akan makan siang bersama tamu, jadi seharusnya 30 menit lagi beliau kembali."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。社長[しゃちょう]が 戻[もど]られたら、この 書類[しょるい]を 見[み]て いただきたいんですが。",
                id: "Begitu ya. Setelah Pak Direktur kembali, saya ingin meminta beliau memeriksa dokumen ini."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "じゃあ、秘書[ひしょ]の 木村[きむら]さんに 渡[わた]して おくと いいよ。",
                id: "Kalau begitu, sebaiknya titipkan saja dulu kepada Ibu Kimura sang sekretaris."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は この あと どう しますか。",
            promptId: "Apa yang sebaiknya dilakukan pria itu setelah ini?",
            options: [
              "秘書[ひしょ]の 木村[きむら]さんに 書類[しょるい]を 渡[わた]す",
              "会議室[かいぎしつ]へ 社長[しゃちょう]を 探[さが]しに 行[い]く",
              "社長[しゃちょう]と 一緒[いっしょ]に 午後[ごご] 2時[にじ]から 食事[しょくじ]をする",
              "30分[さんじゅっぷん] 会議室[かいぎしつ]の 前[まえ]で 待[ま]つ"
            ],
            optionsRomaji: [
              "Hisho no Kimura-san ni shorui o watasu",
              "Kaigishitsu e shachou o sagashi ni iku",
              "Shachou to issho ni gogo niji kara shokuji o suru",
              "Sanjuppun kaigishitsu no mae de matsu"
            ],
            optionsId: [
              "Menyerahkan dokumen kepada sekretaris Kimura",
              "Pergi ke ruang rapat untuk mencari direktur",
              "Makan siang bersama direktur mulai pukul 2 siang",
              "Menunggu selama 30 menit di depan ruang rapat"
            ],
            answer: 0,
            quickAnswer: "Jawaban A: senior menyarankan agar dokumen dititipkan kepada sekretaris Kimura (木村[きむら]さんに 渡[わた]して おくと いいよ).",
            explain: "Perhatikan bentuk Sonkeigo untuk direktur: 「いらっしゃいますか」 (ada di mana), 「行[い]かれた」 (pergi - pasif hormat), 「食事[しょくじ]を なさる」 (makan), dan 「戻[もど]られたら」 (kalau sudah kembali).",
            optionExplains: [
              "A benar: saran langsung dari senior di akhir percakapan.",
              "B salah: direktur sedang di ruang rapat dan sebentar lagi makan dengan tamu.",
              "C salah: yang makan bersama tamu adalah direktur.",
              "D salah: tidak disarankan menunggu di depan ruang rapat."
            ]
          },
          {
            id: "ch49_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua staf menyiapkan jamuan makan malam untuk tamu penting bernama Bapak Yoshida.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "今度[こんど] いらっしゃる 吉田[よしだ]さまは、魚[さかな]料理[りょうり]を 召[め]し 上[あ]がりますか。",
                id: "Bapak Yoshida yang akan datang nanti, apakah beliau menyantap hidangan ikan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "ええ、お 好[す]きだそうですよ。でも、お 肉[にく]は あまり 召[め]し 上[あ]がらないと おっしゃって いました。それから、お 酒[さけ]も 飲[の]まれないそうです。",
                id: "Ya, katanya beliau suka sekali lho. Tapi, beliau berkata tidak begitu menyantap daging. Selain itu, katanya beliau juga tidak minum alkohol."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "わかりました。では、お 魚[さかな]の コースと お 茶[ちゃ]を 予約[よやく]しますね。",
                id: "Mengerti. Kalau begitu, saya akan memesan menu ikan dan teh ya."
              }
            ],
            prompt: "吉田[よしだ]さまに ついて 合[あ]って いるのは どれですか。",
            promptId: "Manakah pernyataan yang benar tentang Bapak Yoshida?",
            options: [
              "お 肉[にく]と お 酒[さけ]が とても 好[す]きだ",
              "魚[さかな]料理[りょうり]は あまり 召[め]し 上[あ]がらない",
              "お 酒[さけ]は 少[すこ]し だけ 飲[の]まれる",
              "魚[さかな]料理[りょうり]が 好[す]きで、お 酒[さけ]は 飲[の]まれない"
            ],
            optionsRomaji: [
              "O-niku to o-sake ga totemo suki da",
              "Sakana ryouri wa amari meshiagaranai",
              "O-sake wa sukoshi dake nomareru",
              "Sakana ryouri ga suki de, o-sake wa nomarenai"
            ],
            optionsId: [
              "Sangat menyukai daging dan alkohol",
              "Tidak terlalu suka menyantap hidangan ikan",
              "Minum alkohol sedikit saja",
              "Menyukai hidangan ikan dan tidak minum alkohol"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Pak Yoshida menyukai ikan, jarang makan daging, dan tidak minum alkohol (飲[の]まれない).",
            explain: "Dialog ini memadukan Sonkeigo 「召[め]し上[あ]がります / 召[め]し上[あ]がらない」 (makan/minum), 「おっしゃって いました」 (beliau berkata), dan pasif hormat 「飲[の]まれない」 (beliau tidak minum).",
            optionExplains: [
              "A salah: justru beliau tidak banyak makan daging dan tidak minum alkohol.",
              "B salah: ikan adalah makanan yang disukainya (お好[す]きだそうです).",
              "C salah: 「飲[の]まれないそうです」 artinya tidak minum sama sekali.",
              "D benar: sesuai detail makanan dan minuman Pak Yoshida."
            ]
          },
          {
            id: "ch49_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Di meja resepsionis museum seni, petugas memberikan arahan kepada pengunjung.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "大[おお]きい お 荷物[にもつ]は こちらの ロッカーに お 入[い]れ ください。それから、お 名前[なまえ]と ご 住所[じゅうしょ]を ここに お 書[か]き ください。",
                id: "Barang bawaan yang besar silakan dimasukkan ke loker di sini. Lalu, silakan tuliskan nama dan alamat Anda di sini."
              }
            ],
            prompt: "「お 入[い]れ ください」「お 書[か]き ください」は どんな ときに 使[つか]いますか。",
            promptId: "Kapan ungkapan 「お 入[い]れ ください」「お 書[か]き ください」 digunakan?",
            options: [
              "友達[ともだち]に 厳[きび]しく 命令[めいれい]するとき",
              "お客[きゃく]さまや 目上[めうえ]の 人[ひと]に 丁寧[ていねい]に 頼[たの]むとき",
              "自分[じぶん]が これから する ことを 約束[やくそく]するとき",
              "もう 終[お]わった ことを 報告[ほうこく]するとき"
            ],
            optionsRomaji: [
              "Tomodachi ni kibishiku meirei suru toki",
              "Okyakusama ya meue no hito ni teinei ni tanomu toki",
              "Jibun ga korekara suru koto o yakusoku suru toki",
              "Mou owatta koto o houkoku suru toki"
            ],
            optionsId: [
              "Saat memerintah teman dengan tegas",
              "Saat meminta atau mengarahkan tamu/orang yang dihormati dengan sopan",
              "Saat berjanji akan melakukan sesuatu sendiri",
              "Saat melaporkan hal yang sudah selesai"
            ],
            answer: 1,
            quickAnswer: "Jawaban B: pola 「お＋Vます＋ください」 adalah bentuk Sonkeigo untuk meminta atau mempersilakan tamu/atasan dengan sangat sopan.",
            explain: "Berbeda dengan 「～て ください」 biasa, pola 「お＋Vます＋ください」 (seperti 「お掛[か]け ください」, 「お入[い]れ ください」, 「お書[か]き ください」) memberi kesan hormat kepada tamu atau pelanggan.",
            optionExplains: [
              "A salah: tidak digunakan untuk perintah kasar kepada teman.",
              "B benar: merupakan bentuk instruksi/permintaan sopan Sonkeigo bagi tamu/pelanggan.",
              "C salah: yang melakukan tindakan adalah lawan bicara (tamu), bukan pembicara.",
              "D salah: bukan bentuk laporan kejadian lampau."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 49 (Sesi 3): Jebakan Subjek & Bentuk Khusus Sonkeigo",
        grammarFocus: "Bentuk Khusus Sonkeigo (いらっしゃる・おっしゃる・なさる・ご存[ぞん]じです), V(ら)れます",
        questions: [
          {
            id: "ch49_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Dua mahasiswa mendiskusikan jadwal Profesor Sato untuk mengumpulkan tugas.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "佐藤[さとう] 先生[せんせい]が 明日[あした]の 授業[じゅぎょう]に ついて 何[なん]と おっしゃって いましたか。",
                id: "Profesor Sato berkata apa mengenai kuliah besok?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "先生[せんせい]は、来週[らいしゅう] 東京[とうきょう]で 学会[がっかい]が あるので、明日[あした]の 午後[ごご]は 研究室[けんきゅうしつ]に いらっしゃらないと おっしゃいました。ですから、レポートは 明後日[あさって]までに 出[だ]す ようにと。",
                id: "Beliau berkata bahwa karena minggu depan ada konferensi di Tokyo, besok siang beliau tidak berada di ruang penelitian. Jadi, katanya laporan dikumpulkan paling lambat lusa."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "明日[あした] 先生[せんせい]に 会[あ]えるか どうか ご 存[ぞん]じですか。",
                id: "Apakah Anda tahu apakah besok bisa bertemu Profesor?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "午前中[ごぜんちゅう]なら 大学[だいがく]に いらっしゃるそうですよ。",
                id: "Kalau pagi hari, katanya beliau ada di universitas lho."
              }
            ],
            prompt: "明日[あした]、佐藤[さとう] 先生[せんせい]に 会[あ]いたい ときは いつ 行[い]けば いいですか。",
            promptId: "Besok, kalau ingin bertemu Profesor Sato sebaiknya pergi kapan?",
            options: [
              "明日[あした]の 午後[ごご]",
              "明後日[あさって]の 午後[ごご]",
              "明日[あした]の 午前中[ごぜんちゅう]",
              "来週[らいしゅう]の 東京[とうきょう]"
            ],
            optionsRomaji: [
              "Ashita no gogo",
              "Asatte no gogo",
              "Ashita no gozenchuu",
              "Raishuu no Toukyou"
            ],
            optionsId: [
              "Besok sore/siang",
              "Lusa sore/siang",
              "Besok pagi",
              "Minggu depan di Tokyo"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: besok sore Profesor tidak di ruang penelitian (いらっしゃらない), sedangkan pagi hari beliau ada di universitas (午前中[ごぜんちゅう]なら いらっしゃる).",
            explain: "Perhatikan pasangan Sonkeigo 「おっしゃいました」 (beliau berkata), 「いらっしゃらない」 (tidak berada), dan 「ご存[ぞん]じですか」 (apakah Anda tahu). Jangan tertukar jadwal pengumpulan tugas (明後日[あさって]) dengan waktu keberadaan dosen besok pagi.",
            optionExplains: [
              "A salah: besok siang/sore beliau tidak ada di ruang penelitian.",
              "B salah: lusa adalah batas pengumpulan laporan, bukan waktu temu yang disebut.",
              "C benar: 「午前中[ごぜんちゅう]なら 大学[だいがく]に いらっしゃるそうですよ」.",
              "D salah: minggu depan beliau pergi ke konferensi di Tokyo."
            ]
          },
          {
            id: "ch49_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Seorang staf melaporkan kepada kepala seksi bahwa tamu penting bernama Pak Mori sudah datang lebih awal.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "課長[かちょう]、さっき 森[もり]さまが いらっしゃいました。",
                id: "Pak Kasi, tadi Bapak Mori sudah tiba."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "えっ、森[もり]さまは 午後[ごご] 3時[さんじ]に いらっしゃる はずだったのに。今[いま] どちらに いらっしゃるの？",
                id: "Hah, padahal Pak Mori seharusnya datang pukul 3 sore. Sekarang beliau berada di mana?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "応接室[おうせつしつ]で 新聞[しんぶん]を ご 覧[らん]に なって いらっしゃいます。",
                id: "Beliau sedang membaca koran di ruang tamu."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "そう。わたしは 今[いま] すぐ 会議[かいぎ]の 資料[しりょう]を まとめるから、先[さき]に 森[もり]さまに コーヒーを お 出[だ]し して、10分[じゅっぷん]ほど お 待[ま]ち いただく ように お 伝[つた]え して。",
                id: "Begitu. Saya sekarang harus segera merapikan dokumen rapat, jadi tolong sajikan kopi untuk Pak Mori terlebih dahulu, dan sampaikan agar beliau menunggu sekitar 10 menit."
              }
            ],
            prompt: "女[おんな]の 人[ひと]は これから 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan wanita itu setelah ini?",
            options: [
              "会議[かいぎ]の 資料[しりょう]を まとめる",
              "森[もり]さまに コーヒーを 出[だ]して、少[すこ]し 待[ま]って もらう よう 伝[つた]える",
              "午後[ごご] 3時[さんじ]まで 応接室[おうせつしつ]へ 案内[あんない]しない",
              "森[もり]さまに 新聞[しんぶん]を 買[か]って 来[く]る"
            ],
            optionsRomaji: [
              "Kaigi no shiryou o matomeru",
              "Mori-sama ni koohii o dashite, sukoshi matte morau you tsutaeru",
              "Gogo sanji made ousetsushitsu e annai shinai",
              "Mori-sama ni shinbun o katte kuru"
            ],
            optionsId: [
              "Merapikan dokumen rapat",
              "Menyajikan kopi kepada Pak Mori dan menyampaikan agar menunggu sebentar",
              "Tidak memandu ke ruang tamu sampai pukul 3 sore",
              "Pergi membelikan koran untuk Pak Mori"
            ],
            answer: 1,
            quickAnswer: "Jawaban B: kepala seksi meminta staf menyajikan kopi lebih dulu dan menyampaikan pesan agar Pak Mori menunggu sekitar 10 menit.",
            explain: "Dialog memadukan Sonkeigo untuk tamu (いらっしゃいました, ご覧[らん]に なって いらっしゃいます) dengan instruksi kepala seksi di akhir kalimat.",
            optionExplains: [
              "A salah: merapikan dokumen dilakukan oleh kepala seksi sendiri.",
              "B benar: sesuai instruksi 「先[さき]に 森[もり]さまに コーヒーを お出[だ]し して、10分[ぷん]ほど お待[ま]ち いただく ように お伝[つた]え して」.",
              "C salah: Pak Mori sudah berada di ruang tamu sekarang.",
              "D salah: Pak Mori sudah sedang membaca koran di ruang tamu."
            ]
          },
          {
            id: "ch49_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang rekan kerja bertanya apakah kepala bagian sudah pulang dari kantor.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、部長[ぶちょう]は もう お 帰[かえ]りに なりましたか。",
                id: "Permisi, apakah Pak Kabag sudah pulang?"
              }
            ],
            prompt: "女[おんな]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh wanita itu?",
            options: [
              "ええ、わたしが お 帰[かえ]りに なりました。",
              "いいえ、もう 召[め]し 上[あ]がりましたよ。",
              "はい、よく ご 存[ぞん]じですよ。",
              "いいえ、まだ 会議室[かいぎしつ]に いらっしゃいます。"
            ],
            optionsRomaji: [
              "Ee, watashi ga o-kaeri ni narimashita.",
              "Iie, mou meshiagarimashita yo.",
              "Hai, yoku go-zonji desu yo.",
              "Iie, mada kaigishitsu ni irasshaimasu."
            ],
            optionsId: [
              "Ya, saya sudah pulang.",
              "Tidak, beliau sudah makan/minum lho.",
              "Ya, saya sangat mengetahuinya lho.",
              "Belum, beliau masih berada di ruang rapat."
            ],
            answer: 3,
            quickAnswer: "Jawaban D: menjawab pertanyaan tentang keberadaan Pak Kabag dengan benar memakai Sonkeigo 「いらっしゃいます」.",
            explain: "Dalam Sonkeigo, 「いらっしゃいます」 dipakai untuk menyatakan keberadaan orang yang dihormati (Pak Kabag di ruang rapat).",
            optionExplains: [
              "A salah: Sonkeigo 「お帰[かえ]りに なる」 tidak boleh dipakai untuk subjek 「わたし」.",
              "B salah: 「召[め]し上[あ]がりました」 (sudah makan/minum) tidak menjawab apakah Kabag sudah pulang.",
              "C salah: 「ご存[ぞん]じ」 (Sonkeigo untuk 'tahu') tidak menjawab lokasi Kabag dan salah subjek jika untuk diri sendiri.",
              "D benar: menjawab dengan tepat bahwa Kabag belum pulang dan masih ada di ruang rapat."
            ]
          },
          {
            id: "ch49_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Dua rekan kerja mengevaluasi cara bicara karyawan baru bernama Yamada saat berbicara dengan kepala bagian.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "さっき 山田[やまだ]くん、部長[ぶちょう]に 『昨日[きのう]の メールは もう ご 覧[らん]に なりましたか』って 聞[き]いて いたね。",
                id: "Tadi Yamada bertanya kepada Pak Kabag 'Apakah Anda sudah melihat email kemarin?', ya."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 1,
                jp: "うん、そこは よかったよ。でも、部長[ぶちょう]が 『わたしは もう 帰[かえ]るよ』と おっしゃったのに、山田[やまだ]くんが 『わたしも いらっしゃいます』と 言[い]ったのは おかしかったね。",
                id: "Ya, bagian itu bagus. Tapi, padahal Pak Kabag berkata 'Saya mau pulang sekarang', Yamada malah bilang 'Saya juga irasshaimasu', itu aneh sekali ya."
              }
            ],
            prompt: "山田[やまだ]くんの 言葉[ことば]の どこが おかしかったですか。",
            promptId: "Bagian manakah dari ucapan Yamada yang keliru?",
            options: [
              "自分[じぶん]の 行動[こうどう]に 尊敬語[そんけいご]の 「いらっしゃいます」を 使[つか]ったこと",
              "部長[ぶちょう]の 行動[こうどう]に 「ご 覧[らん]に なりましたか」と 使[つか]ったこと",
              "部長[ぶちょう]の 発言[はつげん]を 「おっしゃった」と 言[い]ったこと",
              "部長[ぶちょう]に 昨日[きのう]の メールの ことを 聞[き]いたこと"
            ],
            optionsRomaji: [
              "Jibun no koudou ni sonkeigo no 'irasshaimasu' o tsukatta koto",
              "Buchou no koudou ni 'go-ran ni narimashita ka' to tsukatta koto",
              "Buchou no hatsugen o 'osshatta' to itta koto",
              "Buchou ni kinou no meeru no koto o kiita koto"
            ],
            optionsId: [
              "Menggunakan Sonkeigo 「いらっしゃいます」 untuk tindakan dirinya sendiri",
              "Menggunakan 「ご覧[らん]に なりましたか」 untuk tindakan Pak Kabag",
              "Menyebut perkataan Pak Kabag dengan 「おっしゃった」",
              "Menanyakan perihal email kemarin kepada Pak Kabag"
            ],
            answer: 0,
            quickAnswer: "Jawaban A: Sonkeigo (seperti いらっしゃいます) tidak boleh digunakan untuk tindakan diri sendiri (わたし).",
            explain: "Kesalahan Keigo paling umum di JLPT N4 adalah memakai Sonkeigo untuk subjek 「わたし」. Untuk pergi/pulang sendiri secara merendah, seharusnya memakai 「参[まい]ります」 atau 「帰[かえ]ります」.",
            optionExplains: [
              "A benar: 「いらっしゃいます」 adalah Sonkeigo khusus untuk orang lain yang dihormati, bukan diri sendiri.",
              "B salah: 「ご覧[らん]に なりましたか」 sudah benar dipakai untuk tindakan Kabag.",
              "C salah: 「おっしゃった」 sudah benar dipakai untuk perkataan Kabag.",
              "D salah: menanyakan konfirmasi email kepada atasan adalah hal yang wajar."
            ]
          }
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["50"] = {
    bab: 50,
    title: "聴解[ちょうかい] Bab 50 — Bahasa Merendah (謙譲語[けんじょうご] / Kenjougo)",
    grammarFocus: "お＋Vます＋します, 参[まい]ります, おります, いただきます, 申[もう]します, 存[ぞん]じます, 拝見[はいけん]します, いたします",
    questions: [
      {
        id: "ch50_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
        situation: "Di lobi kantor, seorang karyawan menawarkan bantuan membawakan barang bawaan tamu yang tampak berat.",
        audioLines: [
          {
            speaker: "社員[しゃいん]",
            gender: "male",
            slot: 0,
            jp: "重[おも]そうですね。よろしければ、お 荷物[にもつ]を お 持[も]ち しましょうか。",
            id: "Tampaknya berat ya. Jika berkenan, bolehkah saya bantu membawakan barang Anda?"
          }
        ],
        prompt: "お客[きゃく]さんは 何[なん]と 答[こた]えますか。",
        promptId: "Apa yang dijawab oleh tamu itu?",
        options: [
          "ええ、ぜひ お 持[も]ち します。",
          "すみません、では お 願[ねが]い します。",
          "いいえ、荷物[にもつ]は 拝見[はいけん] いたしました。",
          "はい、わたしが 参[まい]ります。"
        ],
        optionsRomaji: [
          "Ee, zehi o mochi shimasu.",
          "Sumimasen, dewa o negai shimasu.",
          "Iie, nimotsu wa haiken itashimashita.",
          "Hai, watashiga mairimasu."
        ],
        optionsId: [
          "Ya, saya pasti akan membawakannya.",
          "Maaf merepotkan, kalau begitu tolong ya.",
          "Tidak, barangnya sudah saya lihat.",
          "Ya, saya yang akan pergi."
        ],
        answer: 1,
        quickAnswer: "Jawaban B: menerima tawaran bantuan Kenjougo 「お持[も]ち しましょうか」 secara sopan dan wajar dengan 「すみません、では お願[ねが]い します」.",
        explain: "Pola 「お＋Vます＋しましょうか」 (お持[も]ちしましょうか) adalah bentuk Kenjougo saat pembicara menawarkan diri membantu lawan bicara. Jawaban wajar dari pihak yang menerima bantuan adalah mengucapkan maaf/terima kasih lalu mempersilakan (すみません、では お願[ねが]い します).",
        optionExplains: [
          "A salah: memakai 「お持[も]ちします」 berarti tamu justru menawarkan diri untuk membawakan barang karyawan.",
          "B benar: respons paling alami dan sopan dalam budaya Jepang saat menerima tawaran bantuan.",
          "C salah: 「拝見[はいけん]いたしました」 artinya 'saya telah melihat/membaca (milik Anda)', tidak nyambung dengan tawaran mengangkat tas.",
          "D salah: 「参[まい]ります」 berarti 'saya akan pergi/datang', tidak menjawab tawaran bantuan barang."
        ]
      },
      {
        id: "ch50_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
        situation: "Seorang pegawai menelepon staf perusahaan lain untuk membuat janji pertemuan setelah membaca katalog.",
        audioLines: [
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "もしもし、さくら電気[でんき]の 山田[やまだ]と 申[もう]します。先日[せんじつ] 送[おく]って いただいた カタログを 拝見[はいけん] いたしました。",
            id: "Halo, nama saya Yamada dari Sakura Denki. Saya telah membaca katalog yang tempo hari Anda kirimkan."
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "ありがとうございます。いかがでしたか。",
            id: "Terima kasih. Bagaimana menurut Bapak?"
          },
          {
            speaker: "男[おとこ]の 人[ひと]",
            gender: "male",
            slot: 0,
            jp: "新[あたら]しい 製品[せいひん]に とても 興味[きょうみ]が あります。詳[くわ]しい お 話[はなし]を 聞[き]きたいので、明日[あした] 10時[じゅうじ]に 御社[おんしゃ]へ 伺[うかが]っても よろしいでしょうか。",
            id: "Saya sangat tertarik dengan produk barunya. Karena saya ingin mendengar penjelasan detailnya, bolehkah besok pukul 10 saya berkunjung ke perusahaan Anda?"
          },
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 1,
            jp: "はい、10時[じゅうじ]ですね。お 待[ま]ち して おります。",
            id: "Baik, pukul 10 ya. Kami tunggu kedatangan Bapak."
          }
        ],
        prompt: "明日[あした] 10時[じゅうじ]に 何[なに]を しますか。",
        promptId: "Apa yang akan dilakukan besok pukul 10?",
        options: [
          "男[おとこ]の 人[ひと]が 女[おんな]の 人[ひと]の 会社[かいしゃ]へ 行[い]く",
          "女[おんな]の 人[ひと]が 男[おとこ]の 人[ひと]の 会社[かいしゃ]へ 行[い]く",
          "女[おんな]の 人[ひと]が 新[あたら]しい カタログを 送[おく]る",
          "2人[ふたり]で 電話[でんわ]で 話[はな]す"
        ],
        optionsRomaji: [
          "Otoko no hito ga onna no hito no kaisha e iku",
          "Onna no hito ga otoko no hito no kaisha e iku",
          "Onna no hito ga atarashii katarogu o okuru",
          "Futari de denwa de hanasu"
        ],
        optionsId: [
          "Pria itu pergi mengunjungi perusahaan wanita itu",
          "Wanita itu pergi mengunjungi perusahaan pria itu",
          "Wanita itu mengirimkan katalog baru",
          "Mereka berdua berbicara melalui telepon"
        ],
        answer: 0,
        quickAnswer: "Jawaban A: 「御社[おんしゃ]へ 伺[うかが]っても よろしいでしょうか」 memakai Kenjougo 「伺[うかが]います」 (saya berkunjung ke tempat Anda), lalu wanita berkata 「お待[ま]ちして おります」.",
        explain: "Kunci mendengarkan Keigo bisnis adalah memahami arah pelaku! 「申[もう]します」 (nama saya), 「拝見[はいけん]いたしました」 (saya melihat), 「伺[うかが]います」 (saya berkunjung ke perusahaan Anda / 御社[おんしゃ]), dan 「お待[ま]ちして おります」 (kami menunggu Anda) menunjukkan pihak pria yang mendatangi kantor pihak wanita.",
        optionExplains: [
          "A benar: pria (Yamada) meminta izin berkunjung ke perusahaan wanita (御社[おんしゃ]へ 伺[うかが]う) pada pukul 10 besok.",
          "B salah: arah kunjungannya terbalik—wanita justru yang menunggu di kantornya (お待[ま]ちして おります).",
          "C salah: katalog sudah dikirim tempo hari (先日[せんじつ] 送[おく]って いただいた) dan sudah dibaca pria.",
          "D salah: besok pukul 10 adalah jadwal kunjungan langsung ke kantor, bukan telepon."
        ]
      },
      {
        id: "ch50_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
        situation: "Seorang tamu bertanya di meja resepsionis mengenai lokasi lift dan kehadiran rekannya, Pak Kimura.",
        audioLines: [
          {
            speaker: "お客[きゃく]さん",
            gender: "female",
            slot: 0,
            jp: "すみません、3階[さんがい]の 会議室[かいぎしつ]へ 行[い]きたいんですが、エレベーターは どこですか。それから、木村[きむら]さんは もう 来[き]て いらっしゃいますか。",
            id: "Permisi, saya ingin pergi ke ruang rapat lantai 3, liftnya di mana ya? Lalu, apakah Pak Kimura sudah datang?"
          },
          {
            speaker: "受付[うけつけ]",
            gender: "male",
            slot: 1,
            jp: "エレベーターは あちらに ございます。ただ、木村[きむら]様[さま]が もう お 着[つ]きに なったかどうかは、私[わたくし]は 存[ぞん]じませんが、よろしければ 会場[かいじょう]まで ご 案内[あんない] いたします。",
            id: "Liftnya ada di sebelah sana. Namun, apakah Bapak Kimura sudah tiba atau belum, saya tidak mengetahuinya; jika berkenan, saya akan memandu Anda sampai ke tempat acara."
          },
          {
            speaker: "お客[きゃく]さん",
            gender: "female",
            slot: 0,
            jp: "助[たす]かります。お 願[ねが]い します。",
            id: "Sangat membantu. Tolong ya."
          }
        ],
        prompt: "受付[うけつけ]の 人[ひと]が わからないと 言[い]った ことは 何[なん]ですか。",
        promptId: "Apa yang dikatakan tidak diketahui oleh petugas resepsionis?",
        options: [
          "エレベーターの 場所[ばしょ]",
          "会議室[かいぎしつ]が 何階[なんがい]に あるか",
          "お客[きゃく]さんを 会場[かいじょう]へ 案内[あんない]する 道[みち]",
          "木村[きむら]さんが もう 着[つ]いたかどうか"
        ],
        optionsRomaji: [
          "Erebeetaa no basho",
          "Kaigishitsu ga nangai ni aruka",
          "Okyaku-san o kaijou e annaisuru michi",
          "Kimura-sanga mou tsuitakadouka"
        ],
        optionsId: [
          "Lokasi lift",
          "Di lantai berapa ruang rapat berada",
          "Jalan untuk memandu tamu ke tempat acara",
          "Apakah Pak Kimura sudah tiba atau belum"
        ],
        answer: 3,
        quickAnswer: "Jawaban D: petugas memakai bentuk negatif Kenjougo 「存[ぞん]じません」 (saya tidak tahu) khusus untuk pertanyaan apakah Pak Kimura sudah tiba.",
        explain: "「存[ぞん]じません」 adalah bentuk merendah (Kenjougo) dari 「知[し]りません」 (tidak tahu). Sementara itu, petugas tahu letak lift (あちらに ございます) dan menawarkan diri memandu ke ruang acara (ご案内[あんない] いたします).",
        optionExplains: [
          "A salah: petugas tahu persis lokasi lift dan langsung menunjukkannya (あちらに ございます).",
          "B salah: tamu sendiri sudah menyebut ruang rapat berada di lantai 3 (3階[かい]の 会議室[かいぎしつ]).",
          "C salah: petugas justru menawarkan diri memandu tamu ke tempat acara (会場[かいじょう]まで ご案内[あんない] いたします).",
          "D benar: kalimat 「木村[きむら]様[さま]が もう お着[つ]きに なったかどうかは、私[わたし]は 存[ぞん]じませんが」 menyatakan ia tidak tahu soal kedatangan Pak Kimura."
        ]
      },
      {
        id: "ch50_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
        situation: "Seorang peserta pelatihan baru dari Indonesia memperkenalkan diri di hadapan kepala bagian.",
        audioLines: [
          {
            speaker: "女[おんな]の 人[ひと]",
            gender: "female",
            slot: 0,
            jp: "初[はじ]めまして。インドネシアから 参[まい]りました サリと 申[もう]します。先月[せんげつ] 日本[にほん]へ 来[き]た ばかりで、今日[きょう] 部長[ぶちょう]に お 目[め]に かかれて とても うれしく 存[ぞん]じます。これから 一生懸命[いっしょうけんめい] 勉強[べんきょう] いたしますので、どうぞ よろしく お 願[ねが]い いたします。",
            id: "Perkenalkan. Nama saya Sari, saya datang dari Indonesia. Saya baru saja datang ke Jepang bulan lalu, dan saya merasa sangat senang hari ini dapat bertemu dengan Bapak Kabag. Mulai sekarang saya akan belajar dengan sungguh-sungguh, jadi mohon bimbingannya."
          },
          {
            speaker: "部長[ぶちょう]",
            gender: "male",
            slot: 1,
            jp: "よく いらっしゃいました。わからない ことが あったら、遠慮[えんりょ]なく 何[なん]でも 聞[き]いて ください。",
            id: "Selamat datang. Kalau ada hal yang tidak dimengerti, silakan tanya apa saja tanpa sungkan."
          }
        ],
        prompt: "「部長[ぶちょう]に お 目[め]に かかれて」は どんな 意味[いみ]ですか。",
        promptId: "Apa arti ungkapan 「部長[ぶちょう]に お目[め]に かかれて」?",
        options: [
          "部長[ぶちょう]の 写真[しゃしん]を 見[み]られて",
          "部長[ぶちょう]に 電話[でんわ]を かけられて",
          "部長[ぶちょう]に 会[あ]えて",
          "部長[ぶちょう]から 仕事[しごと]を もらえて"
        ],
        optionsRomaji: [
          "Buchou no shashin o mirarete",
          "Buchou ni denwa o kakerarete",
          "Buchou ni aete",
          "Buchou kara shigoto o moraete"
        ],
        optionsId: [
          "Dapat melihat foto Pak Kabag",
          "Dapat menelepon Pak Kabag",
          "Dapat bertemu dengan Pak Kabag",
          "Dapat menerima pekerjaan dari Pak Kabag"
        ],
        answer: 2,
        quickAnswer: "Jawaban C: 「お目[め]に かかります」 adalah kata kerja Kenjougo dari 「会[あ]います」 (bertemu), sehingga bentuk potensialnya berarti 'dapat bertemu'.",
        explain: "Waspadai jebakan kanji 「目[め]」 (mata)! 「お目[め]に かかります」 BUKAN berarti melihat (melihat = 拝見[はいけん]します), melainkan bentuk merendah (Kenjougo I) untuk 「会[あ]います」 (bertemu dengan orang yang dihormati). Dalam salam ini juga tampak Kenjougo lain: 「参[まい]りました」 (datang), 「申[もう]します」 (bernama), 「存[ぞん]じます」 (merasa/berpikir), dan 「いたします」 (melakukan).",
        optionExplains: [
          "A salah: jebakan kanji 目[め] (mata); bentuk Kenjougo untuk 'melihat' adalah 「拝見[はいけん]します」, bukan 「お目[め]に かかります」.",
          "B salah: tidak ada kaitannya dengan menelepon.",
          "C benar: 「お目[め]に かかります」 = 「会[あ]います」 (bertemu), sehingga 「お目[め]に かかれて」 = 「会[あ]えて」 (bisa bertemu).",
          "D salah: menerima pekerjaan/bantuan memakai 「いただきます」, bukan 「お目[め]に かかります」."
        ]
      }
    ],
    extraSessions: [
      {
        session: 2,
        label: "Situasi Sehari-hari / Kerja",
        title: "Bab 50 (Sesi 2): Telepon Bisnis & Pelayanan Tamu",
        grammarFocus: "お＋Vます＋します, 参[まい]ります, おります, 申[もう]します, 存[ぞん]じます, 拝見[はいけん]します, 伺[うかが]います",
        questions: [
          {
            id: "ch50_s2_1",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Di kantor klien, staf menyodorkan foto produk baru yang ingin dilihat oleh tamu.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "お 待[ま]たせ いたしました。こちらが 新[あたら]しい 製品[せいひん]の 写真[しゃしん]でございます。",
                id: "Terima kasih telah menunggu. Ini adalah foto produk baru kami."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh pria itu?",
            options: [
              "はい、お 目[め]に かかりました。",
              "ありがとうございます。さっそく 拝見[はいけん]します。",
              "いいえ、わたしは 存[ぞん]じません。",
              "ええ、もう 参[まい]りましたよ。"
            ],
            optionsRomaji: [
              "Hai, o-me ni kakarimashita.",
              "Arigatou gozaimasu. Sassoku haiken shimasu.",
              "Iie, watashi wa zonjimasen.",
              "Ee, mou mairimashita yo."
            ],
            optionsId: [
              "Ya, saya sudah bertemu.",
              "Terima kasih. Akan segera saya lihat.",
              "Tidak, saya tidak tahu.",
              "Ya, saya sudah datang/pergi lho."
            ],
            answer: 1,
            quickAnswer: "Jawaban B: 「拝見[はいけん]します」 adalah bentuk Kenjougo dari 「見[み]ます」 (melihat barang/dokumen milik lawan bicara).",
            explain: "Saat menerima atau ditunjukkan foto/katalog oleh pihak lain dengan sopan, merendahkan tindakan melihat kita sendiri menggunakan 「拝見[はいけん]します」 adalah respon yang paling tepat.",
            optionExplains: [
              "A salah: 「お目[め]に かかりました」 artinya 'saya telah bertemu', bukan melihat foto.",
              "B benar: 「拝見[はいけん]します」 tepat untuk 'melihat/memeriksa' foto produk tersebut.",
              "C salah: 'saya tidak tahu' tidak nyambung saat menerima foto.",
              "D salah: 「参[まい]りました」 artinya datang/pergi, bukan melihat."
            ]
          },
          {
            id: "ch50_s2_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Pegawai bernama Sato menelepon kantor klien untuk menanyakan jalan dan mengonfirmasi dokumen sebelum berkunjung besok.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "もしもし、桜[さくら]商事[しょうじ]の 佐藤[さとう]と 申[もう]します。明日[あした] 午前[ごぜん] 10時[じゅうじ]に お 宅[たく]へ 伺[うかが]いますが、駅[えき]からの 道[みち]を 教[おし]えて いただけませんか。",
                id: "Halo, nama saya Sato dari Sakurashoji. Besok pukul 10 pagi saya akan berkunjung ke tempat Anda, bolehkah saya diberitahu jalan dari stasiun?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、北口[きたぐち]を 出[で]て 真[ま]っすぐ 5分[ごふん]ほど 歩[ある]いて ください。もし 道[みち]に 迷[まよ]われたら、お 電話[でんわ] ください。",
                id: "Baik, silakan keluar dari pintu utara lalu berjalan lurus sekitar 5 menit. Jika tersesat, silakan menelepon."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "かしこまりました。それから、先[さき]ほど メールで 送[おく]って いただいた 資料[しりょう]は もう 拝見[はいけん]しました。明日[あした] 印刷[いんさつ]して 持[も]って 参[まい]ります。",
                id: "Dimengerti. Lalu, dokumen yang tadi Anda kirimkan lewat email sudah saya baca. Besok akan saya cetak dan bawa ke sana."
              }
            ],
            prompt: "佐藤[さとう]さんは 明日[あした]、何[なに]を 持[も]って 行[い]きますか。",
            promptId: "Apa yang akan dibawa Sato besok?",
            options: [
              "駅[えき]の 近[ちか]くの 地図[ちず]",
              "新[あたら]しい パソコン",
              "メールで 送[おく]って もらった 資料[しりょう]",
              "桜[さくら]商事[しょうじ]の 名刺[めいし]だけ"
            ],
            optionsRomaji: [
              "Eki no chikaku no chizu",
              "Atarashii pasokon",
              "Meeru de okutte moratta shiryou",
              "Sakurashouji no meishi dake"
            ],
            optionsId: [
              "Peta sekitar stasiun",
              "Komputer baru",
              "Dokumen yang sudah dikirimkan melalui email",
              "Hanya kartu nama Sakurashoji"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: Sato mengatakan 「送[おく]って いただいた 資料[しりょう]は もう 拝見[はいけん]しました。明日[あした] 印刷[いんさつ]して 持[も]って 参[まい]ります」.",
            explain: "Perhatikan pemakaian Kenjougo beruntun oleh Sato: 「申[もう]します」 (nama saya), 「伺[うかが]います」 (saya berkunjung), 「拝見[はいけん]しました」 (saya sudah baca), dan 「持[も]って 参[まい]ります」 (saya akan membawanya ke tempat Anda).",
            optionExplains: [
              "A salah: Sato hanya menanyakan rute jalan dari pintu utara, bukan membawa peta.",
              "B salah: komputer tidak disebutkan.",
              "C benar: dokumen dari email yang sudah dibacanya akan dicetak dan dibawa besok.",
              "D salah: kartu nama tidak disebutkan."
            ]
          },
          {
            id: "ch50_s2_3",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Di sebuah toko elektronik, pelanggan menanyakan produk tahun lalu kepada staf.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "すみません、去年[きょねん]の モデルは まだ ありますか。",
                id: "Permisi, apakah model tahun lalu masih ada?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "申[もう]し訳[わけ] ございません。去年[きょねん]の モデルは もう 売[う]り切[き]れて しまいました。でも、来月[らいげつ] 新[あたら]しい モデルが 入[はい]りますので、よろしければ ご 案内[あんない] いたしましょうか。",
                id: "Mohon maaf. Model tahun lalu sudah terjual habis. Namun, bulan depan model baru akan masuk, jadi jika berkenan bolehkah saya informasikan?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "ええ、お 願[ねが]いします。",
                id: "Ya, tolong ya."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "では、こちらの 紙[かみ]に お 名前[なまえ]と お 電話[でんわ]番号[ばんごう]を お 書[か]き いただけますか。商品[しょうひん]が 届[とど]き次第[しだい]、すぐ お 電話[でんわ] いたします。",
                id: "Kalau begitu, bisakah Anda menuliskan nama dan nomor telepon pada kertas ini? Begitu barang tiba, saya akan segera menelepon Anda."
              }
            ],
            prompt: "店員[てんいん]は どうして お客[きゃく]さまに 電話[でんわ]番号[ばんごう]を 聞[き]きましたか。",
            promptId: "Mengapa petugas toko menanyakan nomor telepon pelanggan?",
            options: [
              "来月[らいげつ] 新[あたら]しい モデルが 届[とど]いたら 連絡[れんらく]するため",
              "去年[きょねん]の モデルを 他[ほか]の 店[みせ]から 取[と]り寄[よ]せるため",
              "今日[きょう] 買[か]った 商品[しょうひん]を 届[とど]けるため",
              "会員[かいいん]カードを 作[つく]るため"
            ],
            optionsRomaji: [
              "Raigetsu atarashii moderu ga todoitara renraku suru tame",
              "Kyonen no moderu o hoka no mise kara toriyoseru tame",
              "Kyou katta shouhin o todokeru tame",
              "Kaiin kaado o tsukuru tame"
            ],
            optionsId: [
              "Untuk menghubungi begitu model baru tiba bulan depan",
              "Untuk memesan model tahun lalu dari toko lain",
              "Untuk mengantar barang yang dibeli hari ini",
              "Untuk membuat kartu anggota"
            ],
            answer: 0,
            quickAnswer: "Jawaban A: model tahun lalu habis, sehingga staf akan menelepon (お電話[でんわ] いたします) segera setelah model baru datang bulan depan.",
            explain: "Perhatikan ungkapan sopan bisnis: 「申[もう]し訳[わけ] ございません」 (mohon maaf), 「ご案内[あんない] いたしましょうか」 (bolehkah kami infokan/pandu), dan 「お電話[でんわ] いたします」 (saya akan menelepon Anda).",
            optionExplains: [
              "A benar: sesuai penjelasan di kalimat terakhir petugas.",
              "B salah: model tahun lalu sudah habis terjual; tidak ada janji memesan dari cabang lain.",
              "C salah: pelanggan belum membeli apa pun hari ini.",
              "D salah: tidak ada pembuatan kartu anggota."
            ]
          },
          {
            id: "ch50_s2_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Seorang karyawan melaporkan kepada atasannya mengenai buku yang ditulis oleh direktur perusahaan mitra.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "課長[かちょう]、ABC会社[がいしゃ]の 社長[しゃちょう]が 書[か]かれた 本[ほん]、もう 拝見[はいけん]しました。",
                id: "Pak Kasi, buku yang ditulis oleh Bapak Direktur perusahaan ABC sudah saya baca."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "そう、早[はや]いね。どう 思[おも]った？",
                id: "Oh, cepat sekali ya. Bagaimana pendapatmu?"
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "とても 勉強[べんきょう]に なりました。明日[あした] 社長[しゃちょう]に お 目[め]に かかったら、感想[かんそう]を 申[もう]し 上[あ]げようと 思[おも]って います。",
                id: "Sangat bermanfaat bagi saya. Besok kalau saya bertemu dengan Pak Direktur, saya berencana menyampaikan kesan saya kepada beliau."
              }
            ],
            prompt: "男[おとこ]の 人[ひと]が 「拝見[はいけん]しました」「お 目[め]に かかったら」を 使[つか]ったのは なぜですか。",
            promptId: "Mengapa pria itu menggunakan 「拝見[はいけん]しました」 dan 「お目[め]に かかったら」?",
            options: [
              "社長[しゃちょう]の 行動[こうどう]を 高[たか]く 評価[ひょうか]し 尊敬語[そんけいご]に するため",
              "課長[かちょう]より 自分[じぶん]の ほうが 立場[たちば]が 上[うえ]だと 示[しめ]すため",
              "自分[じぶん]の 友人[ゆうじん]に 親[した]しく 話[はな]しかけるため",
              "社長[しゃちょう]への 敬意[けいい]を 表[あらわ]すため、自分[じぶん]の 行動[こうどう]を 謙譲語[けんじょうご]に したから"
            ],
            optionsRomaji: [
              "Shachou no koudou o takaku hyoukashi sonkeigo ni suru tame",
              "Kachou yori jibun no hou ga tachiba ga ue da to shimesu tame",
              "Jibun no yuujin ni shitashiku hanashikakeru tame",
              "Shachou e no keii o arawasu tame, jibun no koudou o kenjougo ni shita kara"
            ],
            optionsId: [
              "Untuk meninggikan tindakan direktur dengan bentuk Sonkeigo",
              "Untuk menunjukkan posisinya lebih tinggi dari kepala seksi",
              "Untuk berbicara akrab kepada temannya sendiri",
              "Karena merendahkan tindakan dirinya sendiri (Kenjougo) demi menghormati direktur"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: 「拝見[はいけん]します」 (membaca/melihat) dan 「お目[め]に かかります」 (bertemu) adalah Kenjougo yang merendahkan tindakan pembicara terhadap pihak yang dihormati.",
            explain: "Di kalimat pertama tampak kontras sempurna antara Sonkeigo untuk direktur (書[か]かれた = yang beliau tulis) dan Kenjougo untuk diri sendiri (拝見[はいけん]しました, お目[め]に かかったら).",
            optionExplains: [
              "A salah: kata tersebut merupakan Kenjougo (tindakan sendiri), bukan Sonkeigo (tindakan direktur).",
              "B salah: justru sebaliknya, ia bersikap rendah hati.",
              "C salah: bukan bahasa akrab untuk teman.",
              "D benar: Kenjougo merendahkan tindakan pembicara terhadap direktur."
            ]
          }
        ]
      },
      {
        session: 3,
        label: "Tantangan Gaya Ujian",
        title: "Bab 50 (Sesi 3): Membedakan Sonkeigo, Kenjougo & Teineigo",
        grammarFocus: "Kenjougo (伺[うかが]います・参[まい]ります・おります・存[ぞん]じます) vs Sonkeigo, Teineigo (ございます)",
        questions: [
          {
            id: "ch50_s3_1",
            mondaiType: "point",
            mondaiLabel: "Pemahaman Poin (ポイント理解[りかい])",
            situation: "Seorang tamu bernama Tanaka menelepon kantor untuk berbicara dengan Kepala Bagian Suzuki.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "もしもし、田中[たなか]と 申[もう]しますが、鈴木[すずき] 部長[ぶちょう]は いらっしゃいますか。",
                id: "Halo, nama saya Tanaka, apakah Bapak Kabag Suzuki ada di tempat?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "申[もう]し訳[わけ] ございません。鈴木[すずき]は 今[いま] 会議[かいぎ]に 出[で]て おりまして、3時[さんじ]ごろ 戻[もど]る 予定[よてい]でございます。",
                id: "Mohon maaf. Suzuki sekarang sedang mengikuti rapat, dan dijadwalkan kembali sekitar pukul 3."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "そうですか。では、わたしの 携帯[けいたい]の 番号[ばんごう]は 鈴木[すずき]さんが ご 存[ぞん]じですので、戻[もど]られましたら お 電話[でんわ] くださる ように お 伝[つた]え いただけますか。",
                id: "Begitu ya. Kalau begitu, karena nomor ponsel saya Pak Suzuki sudah mengetahuinya, bisakah Anda sampaikan agar beliau menelepon saya setelah kembali?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "かしこまりました。申[もう]し伝[つた]えます。",
                id: "Baik, saya mengerti. Akan saya sampaikan."
              }
            ],
            prompt: "田中[たなか]さんは どうして 電話[でんわ]番号[ばんごう]を 言[い]いませんでしたか。",
            promptId: "Mengapa Pak Tanaka tidak menyebutkan nomor teleponnya?",
            options: [
              "あとで 自分[じぶん]から もう一度[いちど] かけるから",
              "電話[でんわ]に 出[で]た 女[おんな]の 人[ひと]が 知[し]って いるから",
              "今日[きょう]は 携帯[けいたい]電話[でんわ]を 忘[わす]れて 来[き]たから",
              "鈴木[すずき] 部長[ぶちょう]が もう 番号[ばんごう]を 知[し]って いるから"
            ],
            optionsRomaji: [
              "Ato de jibun kara mou ichido kakeru kara",
              "Denwa ni deta onna no hito ga shitte iru kara",
              "Kyou wa keitai denwa o wasurete kita kara",
              "Suzuki buchou ga mou bangou o shitte iru kara"
            ],
            optionsId: [
              "Karena nanti akan menelepon sekali lagi sendiri",
              "Karena wanita yang mengangkat telepon sudah tahu",
              "Karena hari ini lupa membawa ponsel",
              "Karena Pak Kabag Suzuki sudah mengetahui nomornya"
            ],
            answer: 3,
            quickAnswer: "Jawaban D: Tanaka berkata 「わたしの 携帯[けいたい]の 番号[ばんごう]は 鈴木[すずき]さんが ご存[ぞん]じですので」 (karena Pak Suzuki sudah tahu).",
            explain: "Perhatikan etika telepon perusahaan: staf menyebut atasannya tanpa gelar (鈴木[すずき]は) dengan Kenjougo 「出[で]て おりまして」 dan Teineigo 「予定[よてい]でございます」, sedangkan tamu memakai Sonkeigo 「ご存[ぞん]じですので」 untuk Suzuki.",
            optionExplains: [
              "A salah: Tanaka meminta Suzuki yang menelepon balik setelah kembali.",
              "B salah: bukan petugas penerima telepon yang tahu, melainkan Pak Suzuki.",
              "C salah: tidak ada info lupa membawa ponsel.",
              "D benar: 「鈴木[すずき]さんが ご存[ぞん]じですので」 = Pak Suzuki sudah mengetahuinya."
            ]
          },
          {
            id: "ch50_s3_2",
            mondaiType: "task",
            mondaiLabel: "Pemahaman Tugas (課題理解[かだいりかい])",
            situation: "Manajer dan staf bernama Kobayashi bersiap menyambut tamu penting yang baru tiba di resepsionis lantai 1.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "小林[こばやし]さん、今[いま] 受付[うけつけ]から 電話[でんわ]が あって、東京[とうきょう]銀行[ぎんこう]の 森[もり]さまが お 見[み]えに なったそうだよ。",
                id: "Kobayashi, barusan ada telepon dari resepsionis, katanya Bapak Mori dari Bank Tokyo sudah datang."
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "わかりました。すぐ 1階[いっかい]へ 参[まい]って、森[もり]さまを 3階[さんがい]の 会議室[かいぎしつ]へ ご 案内[あんない] いたします。",
                id: "Baik. Saya akan segera turun ke lantai 1 dan memandu Bapak Mori ke ruang rapat di lantai 3."
              },
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "お 願[ねが]い。わたしは 資料[しりょう]を 準備[じゅんび]して おくから、会議室[かいぎしつ]に お 通[とお]し したら、お 茶[ちゃ]を お 出[だ]し して おいて くれる？",
                id: "Tolong ya. Saya akan menyiapkan dokumennya dulu, jadi setelah mengantar beliau masuk ke ruang rapat, tolong sajikan teh juga ya?"
              },
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 1,
                jp: "はい、かしこまりました。",
                id: "Baik, dimengerti."
              }
            ],
            prompt: "小林[こばやし]さんは まず 何[なに]を しますか。",
            promptId: "Apa yang akan dilakukan Kobayashi pertama-tama?",
            options: [
              "会議[かいぎ]の 資料[しりょう]を コピーして 準備[じゅんび]する",
              "1階[いっかい]へ 行[い]って、森[もり]さまを 会議室[かいぎしつ]へ 案内[あんない]する",
              "すぐ 3階[さんがい]で お 茶[ちゃ]を 入[い]れて 待[ま]つ",
              "受付[うけつけ]へ 電話[でんわ]を かけ直[なお]す"
            ],
            optionsRomaji: [
              "Kaigi no shiryou o kopiishite junbi suru",
              "Ikkai e itte, Mori-sama o kaigishitsu e annai suru",
              "Sugu sangai de o-cha o irete matsu",
              "Uketsuke e denwa o kakenaosu"
            ],
            optionsId: [
              "Memfotokopi dan menyiapkan dokumen rapat",
              "Pergi ke lantai 1 untuk memandu Bapak Mori ke ruang rapat",
              "Langsung membuat teh di lantai 3 dan menunggu",
              "Menelepon balik ke resepsionis"
            ],
            answer: 1,
            quickAnswer: "Jawaban B: Kobayashi segera ke lantai 1 (1階[かい]へ 参[まい]って) menjemput dan memandu Pak Mori ke lantai 3, barulah setelah itu menyajikan teh.",
            explain: "Urutan tindakan: pertama Kobayashi turun ke lantai 1 menjemput tamu (参[まい]って～ご案内[あんない] いたします), kemudian setelah tiba di ruang rapat barulah menyajikan teh (お通[とお]し したら、お茶[ちゃ]を お出[だ]し して).",
            optionExplains: [
              "A salah: menyiapkan dokumen adalah tugas sang manajer.",
              "B benar: langkah pertama Kobayashi adalah menjemput tamu di lantai 1 dan memandu ke lantai 3.",
              "C salah: teh baru disajikan setelah tamu dipersilakan masuk ke ruang rapat.",
              "D salah: tidak ada perintah menelepon resepsionis."
            ]
          },
          {
            id: "ch50_s3_3",
            mondaiType: "quick_response",
            mondaiLabel: "Tanya-Jawab Singkat (即時応答[そくじおうとう])",
            situation: "Seorang tamu hotel bertanya kepada petugas mengenai halte bus menuju bandara.",
            audioLines: [
              {
                speaker: "女[おんな]の 人[ひと]",
                gender: "female",
                slot: 0,
                jp: "すみません、空港[くうこう]へ 行[い]く バスの 乗[の]り場[ば]が どこに あるか ご 存[ぞん]じですか。",
                id: "Permisi, apakah Anda tahu di mana letak halte bus yang pergi ke bandara?"
              }
            ],
            prompt: "ホテルの 人[ひと]は 何[なん]と 答[こた]えますか。",
            promptId: "Apa yang dijawab oleh staf hotel?",
            options: [
              "はい、存[ぞん]じて おります。あちらの 3番[さんばん] 乗[の]り場[ば]で ございます。",
              "はい、ご 存[ぞん]じで おります。あちらへ いらっしゃいます。",
              "いいえ、よく 拝見[はいけん]して おります。",
              "ええ、もう お 帰[かえ]りに なりました。"
            ],
            optionsRomaji: [
              "Hai, zonjite orimasu. Achira no sanban noriba de gozaimasu.",
              "Hai, go-zonji de orimasu. Achira e irasshaimasu.",
              "Iie, yoku haiken shite orimasu.",
              "Ee, mou o-kaeri ni narimashita."
            ],
            optionsId: [
              "Ya, saya mengetahuinya. Ada di peron nomor 3 di sebelah sana.",
              "Ya, Anda mengetahuinya. Pergi ke sebelah sana.",
              "Tidak, saya sering melihatnya.",
              "Ya, sudah pulang."
            ],
            answer: 0,
            quickAnswer: "Jawaban A: pertanyaan 「ご存[ぞん]じですか」 dijawab dengan bentuk Kenjougo 「存[ぞん]じて おります」 ditambah Teineigo 「でございます」.",
            explain: "Pasangan tanya-jawab Keigo yang wajib dikuasai di N4: 「ご存[ぞん]じですか」 (Sonkeigo: apakah Anda tahu?) dijawab dengan 「存[ぞん]じて おります」 (Kenjougo: ya, saya tahu) atau 「存[ぞん]じません」 (saya tidak tahu).",
            optionExplains: [
              "A benar: menggunakan 「存[ぞん]じて おります」 dan 「～でございます」 secara akurat dan sopan.",
              "B salah: 「ご存[ぞん]じ」 adalah Sonkeigo, tidak boleh digabung dengan 「おります」 atau dipakai untuk diri sendiri.",
              "C salah: 「拝見[はいけん]して おります」 artinya melihat/membaca, bukan mengetahui lokasi.",
              "D salah: tidak menjawab pertanyaan letak halte bus."
            ]
          },
          {
            id: "ch50_s3_4",
            mondaiType: "nuance",
            mondaiLabel: "Ekspresi & Nuansa (発話表現[はつわひょうげん])",
            situation: "Setelah pelanggan pergi, seorang senior menasihati karyawan baru mengenai pemakaian Keigo.",
            audioLines: [
              {
                speaker: "男[おとこ]の 人[ひと]",
                gender: "male",
                slot: 0,
                jp: "さっき お客[きゃく]さまが 『もう 本社[ほんしゃ]へ いらっしゃいましたか』と 聞[き]いた とき、君[きみ]が 『はい、きのう 参[まい]りました』と 答[こた]えたのは よかったよ。でも、お 名前[なまえ]を 聞[き]く ときに 『何[なん]と 申[もう]しますか』と 言[い]ったのは 間違[まちが]いだよ。",
                id: "Tadi saat pelanggan bertanya 'Apakah Anda sudah pergi ke kantor pusat?', jawabanmu 'Ya, kemarin saya telah pergi (mairimashita)' itu sudah bagus. Tapi, saat menanyakan nama pelanggan, ucapanmu 'Nanto moushimasu ka' itu salah lho."
              }
            ],
            prompt: "お客[きゃく]さまの 名前[なまえ]を 聞[き]く とき、どうして 「何[なん]と 申[もう]しますか」は 間違[まちが]いですか。",
            promptId: "Mengapa ungkapan 「何[なに]と 申[もう]しますか」 salah saat menanyakan nama pelanggan?",
            options: [
              "「申[もう]します」は 目上[めうえ]の 人[ひと]の 行動[こうどう]に 使[つか]う 尊敬語[そんけいご]だから",
              "「申[もう]します」は 丁寧[ていねい]さが 足[た]りない 友達[ともだち]言葉[ことば]だから",
              "「申[もう]します」は 自分[じぶん]に 使[つか]う 謙譲語[けんじょうご]で、相手[あいて]には 「おっしゃいますか」などを 使[つか]うべきだから",
              "「参[まい]りました」と 一緒[いっしょ]に 使[つか]う ことが できないから"
            ],
            optionsRomaji: [
              "'Moushimasu' wa meue no hito no koudou ni tsukau sonkeigo dakara",
              "'Moushimasu' wa teineisa ga tarinai tomodachi kotoba dakara",
              "'Moushimasu' wa jibun ni tsukau kenjougo de, aite niwa 'osshaimasu ka' nado o tsukau beki dakara",
              "'Mairimashita' to issho ni tsukau koto ga dekinai kara"
            ],
            optionsId: [
              "Karena 「申[もう]します」 adalah Sonkeigo yang dipakai untuk tindakan atasan",
              "Karena 「申[もう]します」 adalah bahasa akrab untuk teman yang kurang sopan",
              "Karena 「申[もう]します」 adalah Kenjougo untuk diri sendiri, sedangkan untuk lawan bicara seharusnya memakai 「おっしゃいますか」",
              "Karena tidak dapat digunakan bersamaan dengan 「参[まい]りました」"
            ],
            answer: 2,
            quickAnswer: "Jawaban C: 「申[もう]します」 adalah Kenjougo ('nama saya adalah / saya berkata') sehingga tidak boleh ditujukan kepada pelanggan; untuk menanyakan nama lawan bicara gunakan 「何[なに]とおっしゃいますか」 atau 「お名前[なまえ]をお伺[うかが]いできますか」.",
            explain: "Banyak pembelajar keliru mengira semua Keigo boleh dipakai kepada tamu. 「申[もう]します」 khusus merendahkan tindakan diri sendiri (Kenjougo), sedangkan untuk menanyakan nama tamu harus memakai Sonkeigo 「おっしゃいます」.",
            optionExplains: [
              "A salah: 「申[もう]します」 adalah Kenjougo, bukan Sonkeigo.",
              "B salah: 「申[もう]します」 adalah ragam sopan merendah, bukan bahasa santai.",
              "C benar: menjelaskan perbedaan mendasar arah pelaku Kenjougo vs Sonkeigo.",
              "D salah: tidak ada larangan kemunculan bersama 「参[まい]りました」."
            ]
          }
        ]
      }
    ]
  };
})();
