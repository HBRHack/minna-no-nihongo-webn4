/* DATA CHOUKAI (聴解) MINNA NO NIHONGO II (N4) BAB 46–50 — EDISI 2 (第2版) */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["46"] = {
    bab: 46,
    title: "聴解 Bab 46 — Titik Waktu (～ところ), Baru Saja (～ばかり) & Seharusnya (～はず)",
    grammarFocus: "～ところです (baru akan / sedang / baru saja), ～たばかりです, ～はずです",
    questions: [
      {
        id: "ch46_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        explain: "Pola 「今 ちょうど V-ている ところです」 menyatakan bahwa suatu tindakan sedang tepat berlangsung pada saat berbicara, sehingga paling alami untuk merespons pertanyaan apakah bahan rapat sudah selesai.",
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
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        explain: "Perhatikan isyarat urutan tindakan 「今から すぐ パン屋へ 行って、3時 前に 戻るよ」. Meski paket seharusnya tiba sekitar jam 3 (～はずだよ), tindakan pertama yang dilakukan sekarang adalah membeli roti.",
        optionExplains: [
          "A salah: tidak ada rencana menelepon perusahaan kurir karena paket seharusnya diantar ulang jam 3.",
          "B salah: wanita sempat meminta menunggu sampai jam 3, tetapi langsung menambah permintaan membeli roti sebelumnya.",
          "C benar: pria menyatakan 「今から すぐ パン屋へ 行って」 sebagai tindakan pertamanya.",
          "D salah: wanita akan pulang sendiri sebelum jam 3; tidak ada permintaan menjemput ke stasiun."
        ]
      },
      {
        id: "ch46_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        explain: "Pola 「～たばかりです」 dipakai untuk kejadian minggu lalu (部品を取り替えたばかり) dan bulan lalu (変えたばかり), sehingga petugas yakin 「故障しているはずはない」 (tidak mungkin rusak). Di akhir, pria menyadari penyebab aslinya adalah 「ガスの 元栓が 閉まって いました」.",
        optionExplains: [
          "A benar: pelanggan sendiri langsung menyadari dan mengakui bahwa keran utama gasnya masih tertutup.",
          "B salah: berkebalikan dengan dialog yang menyebut komponen baru saja diganti minggu lalu.",
          "C salah: baterai justru baru saja diganti bulan lalu (先月 新しいのに 変えた ばかり).",
          "D salah: tidak ada kerusakan pada kompor; masalahnya semata karena keran gas tertutup."
        ]
      },
      {
        id: "ch46_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現)",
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
        quickAnswer: "Jawaban D: bentuk kamus 「出る ところだよ」 ditambah 「ドアが 閉まりそう」 menandakan bus tepat baru akan berangkat.",
        explain: "Bedakan tiga bentuk ところです: 「出る ところ」 (bentuk kamus = baru akan berangkat), 「出て いる ところ」 (sedang keluar), dan 「出た ところ」 (baru saja berangkat). Kata 「ちょうど」 dan 「ドアが 閉まりそう」 memperkuat momen tepat sebelum berangkat.",
        optionExplains: [
          "A salah: ia baru akan menghubungi lagi nanti setelah tiba di bandara.",
          "B salah: makna ini hanya cocok jika kalimatnya menggunakan bentuk lampau 「出た ところ」.",
          "C salah: tidak ada informasi mengenai bus yang rusak.",
          "D benar: 「今 ちょうど 出る ところだよ」 berarti tepat pada detik-detik akan berangkat."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["47"] = {
    bab: 47,
    title: "聴解 Bab 47 — Kabar Berita (～そうです) & Dugaan Indera (～ようです)",
    grammarFocus: "～によると～そうです (katanya), ～ようです (tampaknya berdasar bukti/indera), ～がします",
    questions: [
      {
        id: "ch47_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        explain: "Pola 「～ようです」 digunakan untuk menyampaikan dugaan pribadi berdasarkan bukti langsung yang dilihat atau dirasakan. Melihat orang-orang memakai payung membuat pembicara menduga 「雨が 降って きた ようですね」.",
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
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        explain: "Informasi sumber cuaca ditandai 「天気予報によると～そうです」. Akibat perubahan rencana ke restoran, simak komitmen terakhir pembicara pria: 「わたしが 今から 電話して、みんなにも メールで 連絡して おきます」.",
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
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        explain: "Waspadai jebakan informasi awal yang salah! Pria mengira Tanaka berhenti kerja, tetapi wanita membantahnya (いいえ、会社は やめない ようですよ) lalu menyampaikan kabar dari Watanabe memakai pola kabar berita 「～そうです」: mutasi ke Osaka dan bertunangan (婚約した).",
        optionExplains: [
          "A salah: ini rumor keliru dari pria yang langsung dibantah oleh wanita.",
          "B salah: justru kebalikannya, mereka bertunangan (婚約した), bukan berpisah (別れた).",
          "C salah: Tanaka akan dimutasi ke cabang Osaka, bukan tetap di Tokyo.",
          "D benar: merangkum dua fakta dari cerita Watanabe: 「大阪の 支店へ 転勤に なる そうです」 dan 「婚約した そうです」."
        ]
      },
      {
        id: "ch47_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現)",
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
        promptId: "Mengapa pria itu mengatakan 「留守のようです」?",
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
        explain: "Pola 「音[おと]が します」 (terdengar suara) dalam bentuk negatif 「何の音もしません」 bersama lampu yang padam menjadi dasar indera bagi dugaan 「どうも 留守の ようです」 (perhatikan kata benda 留守 memakai partikel の sebelum ようです).",
        optionExplains: [
          "A salah: jika tahu dari email teman, bukan lagi dugaan indera 「ようです」, melainkan info langsung/kabar.",
          "B benar: pria secara eksplisit menyebut dua bukti indera: lampu padam (電気が消えている) dan tidak ada suara (何の音もしません).",
          "C salah: pintu tidak disebut terbuka; justru tidak ada respons sama sekali.",
          "D salah: jika mendengar dari tetangga, seharusnya memakai pola kabar angin 「留守だそうです」."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["48"] = {
    bab: 48,
    title: "聴解 Bab 48 — Kausatif (使役形 / ～させる) & Memohon Izin Sopan",
    grammarFocus: "Bentuk Kausatif (～させる: menyuruh/mengizinkan), partikel を vs に, ～させていただけませんか",
    questions: [
      {
        id: "ch48_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban A: memberikan izin dengan wajar memakai 「～ても かまいませんよ」 sebagai respons atas permohonan 「帰らせて いただけませんか」.",
        explain: "Ungkapan 「V-使役て いただけませんか」 (帰らせていただけませんか) adalah cara sangat sopan untuk meminta izin atasan melakukan sesuatu. Respons paling tepat dari atasan adalah memberi persetujuan memakai 「～ても かまいませんよ」 (tidak masalah / silakan).",
        optionExplains: [
          "A benar: atasan menyetujui permohonan izin pulang pukul 3 dengan syarat pekerjaan selesai.",
          "B salah: menggunakan bentuk lampau 「帰らせました」 yang tidak nyambung dengan permintaan izin untuk nanti sore.",
          "C salah: subjeknya terbalik—seolah-olah Pak Kasi yang meminta izin pergi ke kantor imigrasi.",
          "D salah: komentar yang sama sekali tidak menanggapi permohonan izin pulang awal."
        ]
      },
      {
        id: "ch48_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawaban D: awalnya Yamada yang dipertimbangkan, tetapi karena Yamada ada rapat, Pak Kabag memutuskan menugaskan Sato (佐藤くんに 届けさせよう).",
        explain: "Perhatikan pola kausatif transitif 「[pelaku] に [objek] を V-させる」 pada kalimat 「佐藤くんに 書類を 届けさせよう」. Pelaku tugas mengantar dokumen berubah dari Yamada menjadi Sato.",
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
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawaban B: meski tidak memaksa ikut les, pria itu mewajibkan anaknya mengurus anjing setiap hari (毎日 犬の 世話だけは させて います).",
        explain: "Dialog ini membedakan kausatif larangan paksaan (行かせないで), kausatif mengizinkan (自由に やらせて います), dan kausatif menyuruh/mewajibkan (犬の 世話だけは させて います). Kata 「ただ…だけは」 menjadi penanda kunci jawaban.",
        optionExplains: [
          "A salah: pria justru berkata tidak memaksa anaknya pergi ke tempat les yang tidak disukai (行かせないで).",
          "B benar: secara tegas dinyatakan 「毎日 犬の 世話だけは させて いますよ」.",
          "C salah: yang bermain game terus setiap hari adalah anak dari pembicara wanita.",
          "D salah: membersihkan kamar tidak disebutkan dalam percakapan."
        ]
      },
      {
        id: "ch48_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現)",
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
        quickAnswer: "Jawaban C: pola kausatif 「話させて いただけませんか」 berarti penutur sendiri yang meminta izin berbicara, bukan meminta dosen berbicara.",
        explain: "Waspadai perbedaan krusial JLPT N4: 「話して いただけませんか」 = meminta lawan bicara berbicara, sedangkan 「話させて いただけませんか」 (kausatif) = meminta izin agar DIRI SENDIRI boleh berbicara.",
        optionExplains: [
          "A salah: jebakan klasik! Itu arti 「話して いただけませんか」 (tanpa bentuk kausatif).",
          "B salah: mahasiswi ingin tetap presentasi, bukan meminta izin absen.",
          "C benar: 「話させて いただけませんか」 berarti memohon izin agar ia sendiri boleh mempresentasikan tema pilihan sendiri.",
          "D salah: temanya sudah dipilih sendiri oleh mahasiswi (自分で 選んだ 日本の 音楽)."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["49"] = {
    bab: 49,
    title: "聴解 Bab 49 — Bahasa Hormat (尊敬語 / Sonkeigo)",
    grammarFocus: "お＋Vます＋になります, いらっしゃる, おっしゃる, 召し上がる, なさる, ご覧になる, ご存じです",
    questions: [
      {
        id: "ch49_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban D: Sonkeigo (召し上がります) tidak boleh dipakai untuk diri sendiri; tamu menjawab sopan dengan 「いただきます」.",
        explain: "Aturan emas Sonkeigo Bab 49: kata hormat seperti 「召し上がります」 (makan/minum), 「ご覧になります」 (melihat), dan 「いらっしゃいます」 (ada/datang/pergi) HANYA dipakai untuk tindakan lawan bicara atau orang yang dihormati, tidak pernah untuk diri sendiri.",
        optionExplains: [
          "A salah: jebakan fatal Keigo! Pembicara tidak boleh memakai Sonkeigo 「召し上がります」 untuk dirinya sendiri.",
          "B salah: selain salah arti (ご覧になります = melihat), Sonkeigo tidak boleh dipakai untuk diri sendiri.",
          "C salah: 「いらっしゃいます」 adalah Sonkeigo yang tidak boleh dipakai untuk subjek 「わたし」.",
          "D benar: sopan dan alami menerima tawaran minuman dengan 「いただきます」."
        ]
      },
      {
        id: "ch49_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawaban B: setelah tahu dosen akan kembali pukul 2 (お戻りに なる), mahasiswa memutuskan makan siang dulu di kantin hingga pukul 2.",
        explain: "Kenali tiga bentuk Sonkeigo dalam dialog: 「いらっしゃらない」 (tidak ada), 「いらっしゃって」 (pergi ke perpustakaan), 「お戻りに なる」 (kembali), dan 「おっしゃって いました」 (beliau berkata). Keputusan mahasiswa ada di kalimat terakhir.",
        optionExplains: [
          "A salah: yang pergi ke perpustakaan adalah Profesor Kimura pada pagi hari, bukan mahasiswa pria.",
          "B benar: sesuai ucapan akhir 「2時まで 食堂で 昼ごはんを 食べて 待ちます」.",
          "C salah: ia memilih menunggu dosen sendiri, tidak menitipkan laporan kepada mahasiswi.",
          "D salah: ia tidak pulang ke rumah, melainkan menunggu sampai pukul 2."
        ]
      },
      {
        id: "ch49_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawaban C: sang penulis menolak olahraga/golf (ちっとも しない) dan berkata sering ke museum seni melihat lukisan, lalu ditegaskan dengan 「ご覧に なるんですね」.",
        explain: "Perhatikan padanan Sonkeigo yang muncul: 「お過ごしになります」 (menghabiskan waktu), 「なさいます」 (melakukan), dan 「ご覧になります」 (melihat). Kata 「ちっとも～ない」 berarti sama sekali tidak, sedangkan 「よく」 (sering) merujuk pada melihat lukisan di museum.",
        optionExplains: [
          "A salah: golf hanya ditanyakan pewawancara dan langsung dibantah penulis karena ia sama sekali tidak berolahraga.",
          "B salah: penulis menegaskan 「運動は ちっとも しないんです」.",
          "C benar: penulis berkata 「よく 美術館へ 行って 絵を 見ます」, ditegaskan lagi oleh pewawancara dengan 「絵を ご覧に なるんですね」.",
          "D salah: ia hanya sesekali (たまに) menonton film lama, bukan merekam film baru setiap hari."
        ]
      },
      {
        id: "ch49_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現)",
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
        quickAnswer: "Jawaban A: menjawab pertanyaan hormat 「お読みに なりましたか」, wanita itu mengiyakan bahwa ia sudah membacanya bulan lalu.",
        explain: "Dialog ini memuat empat bentuk Sonkeigo Bab 49: 「いらっしゃる」 (datang), 「お読みになりましたか」 (apakah Anda sudah membaca), 「受けられた」 (pasif hormat = menerima), dan 「ご存じですか」 (apakah Anda mengetahui).",
        optionExplains: [
          "A benar: wanita menjawab 「ええ、先月 読みましたよ」 terhadap pertanyaan 「もう お読みに なりましたか」.",
          "B salah: pria menjawab 「いいえ、知りませんでした」, artinya ia belum mengetahuinya.",
          "C salah: Pak Dosen Tanaka baru akan datang minggu depan (来週 いらっしゃる), bukan bulan lalu.",
          "D salah: wanita justru memujinya sangat mudah dipahami (とても わかりやすかったです)."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["50"] = {
    bab: 50,
    title: "聴解 Bab 50 — Bahasa Merendah (謙譲語 / Kenjougo)",
    grammarFocus: "お＋Vます＋します, 参ります, おります, いただきます, 申します, 存じます, 拝見します, いたします",
    questions: [
      {
        id: "ch50_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawaban B: menerima tawaran bantuan Kenjougo 「お持ち しましょうか」 secara sopan dan wajar dengan 「すみません、では お願い します」.",
        explain: "Pola 「お＋Vます＋しましょうか」 (お持ちしましょうか) adalah bentuk Kenjougo saat pembicara menawarkan diri membantu lawan bicara. Jawaban wajar dari pihak yang menerima bantuan adalah mengucapkan maaf/terima kasih lalu mempersilakan (すみません、では お願い します).",
        optionExplains: [
          "A salah: memakai 「お持ちします」 berarti tamu justru menawarkan diri untuk membawakan barang karyawan.",
          "B benar: respons paling alami dan sopan dalam budaya Jepang saat menerima tawaran bantuan.",
          "C salah: 「拝見いたしました」 artinya 'saya telah melihat/membaca (milik Anda)', tidak nyambung dengan tawaran mengangkat tas.",
          "D salah: 「参ります」 berarti 'saya akan pergi/datang', tidak menjawab tawaran bantuan barang."
        ]
      },
      {
        id: "ch50_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawaban A: 「御社へ 伺っても よろしいでしょうか」 memakai Kenjougo 「伺います」 (saya berkunjung ke tempat Anda), lalu wanita berkata 「お待ちして おります」.",
        explain: "Kunci mendengarkan Keigo bisnis adalah memahami arah pelaku! 「申します」 (nama saya), 「拝見いたしました」 (saya melihat), 「伺います」 (saya berkunjung ke perusahaan Anda / 御社), dan 「お待ちして おります」 (kami menunggu Anda) menunjukkan pihak pria yang mendatangi kantor pihak wanita.",
        optionExplains: [
          "A benar: pria (Yamada) meminta izin berkunjung ke perusahaan wanita (御社へ 伺う) pada pukul 10 besok.",
          "B salah: arah kunjungannya terbalik—wanita justru yang menunggu di kantornya (お待ちして おります).",
          "C salah: katalog sudah dikirim tempo hari (先日 送って いただいた) dan sudah dibaca pria.",
          "D salah: besok pukul 10 adalah jadwal kunjungan langsung ke kantor, bukan telepon."
        ]
      },
      {
        id: "ch50_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawaban D: petugas memakai bentuk negatif Kenjougo 「存じません」 (saya tidak tahu) khusus untuk pertanyaan apakah Pak Kimura sudah tiba.",
        explain: "「存じません」 adalah bentuk merendah (Kenjougo) dari 「知りません」 (tidak tahu). Sementara itu, petugas tahu letak lift (あちらに ございます) dan menawarkan diri memandu ke ruang acara (ご案内 いたします).",
        optionExplains: [
          "A salah: petugas tahu persis lokasi lift dan langsung menunjukkannya (あちらに ございます).",
          "B salah: tamu sendiri sudah menyebut ruang rapat berada di lantai 3 (3階の 会議室).",
          "C salah: petugas justru menawarkan diri memandu tamu ke tempat acara (会場まで ご案内 いたします).",
          "D benar: kalimat 「木村様が もう お着きに なったかどうかは、私は 存じませんが」 menyatakan ia tidak tahu soal kedatangan Pak Kimura."
        ]
      },
      {
        id: "ch50_4",
        mondaiType: "nuance",
        mondaiLabel: "Ekspresi & Nuansa (発話表現)",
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
        promptId: "Apa arti ungkapan 「部長に お目に かかれて」?",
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
        quickAnswer: "Jawaban C: 「お目に かかります」 adalah kata kerja Kenjougo dari 「会います」 (bertemu), sehingga bentuk potensialnya berarti 'dapat bertemu'.",
        explain: "Waspadai jebakan kanji 「目」 (mata)! 「お目に かかります」 BUKAN berarti melihat (melihat = 拝見します), melainkan bentuk merendah (Kenjougo I) untuk 「会います」 (bertemu dengan orang yang dihormati). Dalam salam ini juga tampak Kenjougo lain: 「参りました」 (datang), 「申します」 (bernama), 「存じます」 (merasa/berpikir), dan 「いたします」 (melakukan).",
        optionExplains: [
          "A salah: jebakan kanji 目 (mata); bentuk Kenjougo untuk 'melihat' adalah 「拝見します」, bukan 「お目に かかります」.",
          "B salah: tidak ada kaitannya dengan menelepon.",
          "C benar: 「お目に かかります」 = 「会います」 (bertemu), sehingga 「お目に かかれて」 = 「会えて」 (bisa bertemu).",
          "D salah: menerima pekerjaan/bantuan memakai 「いただきます」, bukan 「お目に かかります」."
        ]
      }
    ]
  };
})();
