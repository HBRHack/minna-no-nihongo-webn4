/* Latihan Mendengarkan (聴解) JLPT N4 — Minna no Nihongo II Edisi 2 Bab 41–45 */
(function () {
  window.MNN_N4_CHOUKAI = window.MNN_N4_CHOUKAI || {};

  window.MNN_N4_CHOUKAI["41"] = {
    bab: 41,
    title: "聴解 Bab 41 — Pemberian & Penerimaan Sopan",
    grammarFocus: "いただきます / くださいます / やります / ～てくださいます / ～ていただきます / ～てくださいますか",
    questions: [
      {
        id: "ch41_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
          "A (Salah):「聞いて いただきました」berarti 'saya telah mendapat bantuan didengarkan', sehingga arah dan waktunya tidak cocok untuk menyetujui permintaan sekarang.",
          "B (Salah):「聞いて ください」malah meminta balik agar si pria yang mendengarkan, bertolak belakang dengan permintaannya.",
          "C (Benar): Menyatakan kesediaan membantu (「ええ、いいですよ」) dan mempersilakan rekan memulai presentasinya (「どうぞ」).",
          "D (Salah):「やります」digunakan untuk memberi ke bawah/hewan/tanaman dan secara makna tidak nyambung dengan konteks."
        ]
      },
      {
        id: "ch41_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya A, karena si istri meminta tolong sebelum berangkat untuk menyiram bunga (「花に 水を やって くれますか」) dan si pria langsung menyanggupinya.",
        explain: "Perhatikan dua arah pemberian:「先生が 迎えに 来て くださる」berarti guru yang menjemput mereka, sedangkan「花に 水を やります」memakai「やります」untuk tanaman. Tugas segera si pria adalah menyiram bunga.",
        optionExplains: [
          "A (Benar): Si istri meminta tolong menyiram bunga sebelum berangkat, dan si pria menjawab「すぐ やって くるよ」.",
          "B (Salah): Justru Tanaka-sensei yang akan menjemput mereka ke stasiun (「先生が 迎えに 来て くださる」), bukan sebaliknya.",
          "C (Salah): Buku bergambar untuk cucu guru sudah dibeli sebelumnya (「買った けど」).",
          "D (Salah): Si istri sudah memasukkan buku bergambar tersebut ke dalam tas (「かばんに 入れました」)."
        ]
      },
      {
        id: "ch41_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya D, karena si wanita menjelaskan bahwa saputangan cantik itu diberikan oleh istri Pak Direktur (「社長の 奥さんが くださったんです」).",
        explain: "Bedakan dua pemberi dalam dialog: istri Direktur (「社長の 奥さんが くださった」) memberi saputangan, sedangkan Kepala Bagian (「部長には ～ いただきました」) memberi teh langka.",
        optionExplains: [
          "A (Salah): Teh langka diterima dari Kepala Bagian (「部長には 珍しい お茶を いただきました」), bukan dari istri Direktur.",
          "B (Salah): Kaus kaki tidak disebutkan dalam percakapan.",
          "C (Salah): Sarung tangan tidak disebutkan dalam percakapan.",
          "D (Benar): Si pria memuji saputangan tersebut, lalu si wanita menjawab bahwa istri Direktur memberikannya sebagai hadiah pernikahan."
        ]
      },
      {
        id: "ch41_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現)",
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
        quickAnswer: "Jawabannya B, karena bentuk「管理人さんに 見て いただいた」dan「直して くださって」menunjukkan pengurus apartemenlah pelaku perbaikannya.",
        explain: "Pada pola「[Orang]に V-て いただきます」dan「[Orang]が V-て くださいます」, pelaku tindakan V adalah orang yang dihormati tersebut, bukan pembicara. Jadi pengurus apartemen (管理人さん) yang memeriksa dan memperbaikinya.",
        optionExplains: [
          "A (Salah): Wanita itu adalah pihak penerima bantuan, bukan yang memperbaiki pemanas.",
          "B (Benar):「管理人さんに 見て いただいた」dan「すぐ 直して くださって」secara jelas menunjuk pengurus apartemen sebagai pelakunya.",
          "C (Salah): Pria itu hanya menanyakan keadaan pemanas ruangan setelah mendengar cerita kemarin.",
          "D (Salah): Tidak ada teknisi toko elektronik yang disebut dalam dialog."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["42"] = {
    bab: 42,
    title: "聴解 Bab 42 — Tujuan (～ために) & Kegunaan/Kebutuhan (～のに)",
    grammarFocus: "～ために (tujuan/kepentingan) / ～のに (kegunaan alat, penilaian, biaya & waktu)",
    questions: [
      {
        id: "ch42_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawabannya B, karena pola「V-辞書形 + のに 使います」digunakan khusus untuk menjelaskan kegunaan suatu benda atau alat.",
        explain: "Saat ditanya kegunaan benda (「何に 使うんですか」), bahasa Jepang menggunakan pola Bab 42「V-辞書形 + のに 使います」. Jangan tertukar dengan「ために」(tujuan kemauan) atau「のに」Bab 45 (padahal).",
        optionExplains: [
          "A (Salah): Memakai kabar berita「～そうです」dan tidak menjawab pertanyaan fungsi umum kain tersebut.",
          "B (Benar):「包む のに 使います」secara tepat menjelaskan fungsi kain pembungkus (furoshiki).",
          "C (Salah): Pertanyaannya tentang kegunaan (何に 使う), bukan biaya yang diperlukan.",
          "D (Salah):「包んだ のに」bermakna kontradiksi 'padahal', tidak sesuai dengan pertanyaan."
        ]
      },
      {
        id: "ch42_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya D, karena sebelum berangkat ke lokasi konser mereka sepakat membeli roti di toko roti stasiun (「駅の パン屋で 買って 行きましょう」).",
        explain: "Tangkap urutan waktunya: konser mulai 6:00, target tiba 5:30 demi kursi bagus (「いい 席を 取る ために」), berangkat 4:30, dan sebelum itu (「その 前に」) membeli roti di toko roti stasiun.",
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
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya A, karena si pria menyatakan secara langsung bahwa ia belajar hukum demi menjadi pengacara (「弁護士に なる ために」).",
        explain: "Kata kunci tujuan ada pada pola「V-辞書形 + ために」di baris kedua:「弁護士に なる ために、来年の 試験を 受ける」.",
        optionExplains: [
          "A (Benar): Si pria belajar hukum di perpustakaan demi mengikuti ujian dan menjadi pengacara (弁護士).",
          "B (Salah): Tidak ada pembahasan mengenai rencana studi ke luar negeri (留学).",
          "C (Salah): Bidang yang ia pelajari adalah hukum (法律), bukan musik.",
          "D (Salah): Ia tidak menyebut ingin mendirikan perusahaan baru."
        ]
      },
      {
        id: "ch42_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現)",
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
        quickAnswer: "Jawabannya C, karena si wanita menyetujui kepraktisannya (「本当ね」) namun menilai harga 10.000 yen terlalu mahal (「一万円も するわよ。ちょっと 高すぎない？」).",
        explain: "Perhatikan nuansa partikel jumlah「も」pada「一万円も する」(sampai sebanyak 10.000 yen — menekankan mahal) dibandingkan「は」pada「五千円は かかる」(minimal butuh 5.000 yen).",
        optionExplains: [
          "A (Salah): Sebaliknya, ia merasa harganya terlalu mahal.",
          "B (Salah): Ia menyetujui ucapan suaminya bahwa teko itu praktis untuk merebus air (「本当ね」).",
          "C (Benar): Ia mengakui kepraktisannya, lalu keberatan dengan harga 10.000 yen dan memilih mencari yang sekitar 5.000 yen.",
          "D (Salah): Ia tidak menyatakan teko pertama tidak awet; keberatannya murni soal harga."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["43"] = {
    bab: 43,
    title: "聴解 Bab 43 — Kesan Visual (～そうです) & Pergi Kembali (～てきます)",
    grammarFocus: "V-ます / KS + そうです (kelihatan / hampir terjadi) / V-て来ます (pergi sebentar lalu kembali)",
    questions: [
      {
        id: "ch43_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawabannya D, karena「買って 来ます」berarti pergi sebentar lalu kembali, sehingga balasan yang tepat adalah「いって らっしゃい」.",
        explain: "Pola「V-て 来ます」menunjukkan pembicara pergi melakukan V lalu kembali ke tempat semula. Lawan bicara yang tinggal di tempat merespons dengan「いって らっしゃい」(selamat jalan/hati-hati).",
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
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya B, karena payungnya tertinggal di ruang kelas dan ia berkata「ちょっと 取って 来る」(pergi mengambil sebentar lalu kembali).",
        explain: "Pola「今にも 雨が 降りそう」menunjukkan hujan hampir turun, sehingga si wanita sadar payungnya tertinggal di kelas dan pergi mengambilnya dengan pola「取って 来る」.",
        optionExplains: [
          "A (Salah): Ia tidak membeli payung baru, melainkan mengambil payungnya yang tertinggal.",
          "B (Benar):「教室に 忘れちゃった。ちょっと 取って 来る」jelas berarti pergi ke kelas mengambil payung.",
          "C (Salah): Si pria membawa payung untuk dirinya sendiri, bukan meminjamkannya kepada si wanita.",
          "D (Salah): Justru si pria yang diminta menunggu di tempat sekarang (「ここで 待って て」)."
        ]
      },
      {
        id: "ch43_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        mondaiLabel: "Nuansa & Ekspresi (発話表現)",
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
          "D (Salah): Bertolak belakang dengan ucapannya「店の 雰囲気も よさそうで」."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["44"] = {
    bab: 44,
    title: "聴解 Bab 44 — Berlebihan (～すぎます), Mudah/Sulit & Mengubah Keadaan",
    grammarFocus: "～すぎます / ～やすい・～にくい / ～く・～にします / どちらにしますか",
    questions: [
      {
        id: "ch44_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
          "A (Benar):「和食に します」adalah jawaban standar dan alami untuk memilih dari opsi yang ditawarkan.",
          "B (Salah):「すぎます」tidak bisa ditempelkan pada kata benda dengan partikel「が」.",
          "C (Salah):「なりました」menyatakan perubahan keadaan, bukan pilihan menu yang diinginkan tamu.",
          "D (Salah): Mengomentari kesulitan memasak tidak menjawab pertanyaan menu apa yang dipilih."
        ]
      },
      {
        id: "ch44_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya C, karena pelanggan meminta rambut dibuat lebih pendek (「短く して ください」) dengan bagian belakang dipotong sekitar 3 cm.",
        explain: "Pola Bab 44「KS-い(-い)く します」(「短く します」「軽く します」) berarti sengaja mengubah keadaan suatu benda menjadi lebih ~. Dengarkan permintaan spesifik tiap bagian rambut.",
        optionExplains: [
          "A (Salah): Kebalikan dari permintaan pelanggan「前より 短く して ください」.",
          "B (Salah): Tidak ada permintaan mewarnai atau memekatkan warna rambut.",
          "C (Benar): Sesuai instruksi: dibuat lebih pendek dari sebelumnya, bagian belakang dipotong sekitar 3 cm, dan depan dibuat ringan.",
          "D (Salah): Bagian belakang justru diminta dipotong sekitar 3 cm."
        ]
      },
      {
        id: "ch44_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya B, karena si pria mengaku semalam terlalu banyak minum sake di pesta (「お酒を 飲みすぎたんです」).",
        explain: "Pola「V-ます stem + すぎます」menunjukkan tindakan berlebihan. Waspadai pengecoh dengan pola「～すぎた」yang mirip seperti「食べすぎた」atau「働きすぎた」; kata kerja asli dalam audio adalah「飲みすぎた」.",
        optionExplains: [
          "A (Salah): Tidak ada keluhan mengenai rasa lauk yang terlalu pekat/asin.",
          "B (Benar): Alasan langsungnya adalah「きのうの 夜、お酒を 飲みすぎたんです」.",
          "C (Salah): Pengecoh—di pesta ia terlalu banyak minum sake, bukan makan terlalu banyak.",
          "D (Salah): Semalam ia menghadiri pesta bersama teman, bukan bekerja lembur."
        ]
      },
      {
        id: "ch44_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現)",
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
        quickAnswer: "Jawabannya D, karena si wanita mengatakan sepatu hitam itu agak berat dan susah dipakai jalan (「ちょっと 重くて 歩きにくいわ」).",
        explain: "Bandingkan pasangan「V-ます stem + にくい / やすい」: sepatu hitam「歩きにくい」(susah dipakai jalan), sedangkan sepatu putih「滑りにくい」(tidak mudah terpeleset — positif!) dan「履きやすい」(nyaman/mudah dipakai).",
        optionExplains: [
          "A (Salah): Keduanya justru memuji desain sepatu hitam itu keren (「デザインは いいね」「かっこいい」).",
          "B (Salah): Harga sepatu tidak dibahas dalam percakapan.",
          "C (Salah): Yang disebut tentang hari hujan adalah sepatu putih yang tidak mudah licin (「滑りにくい」), bukan soal pengeringan.",
          "D (Benar): Ia membatalkan sepatu hitam persis karena berat dan susah dipakai berjalan (「重くて 歩きにくい」)."
        ]
      }
    ]
  };

  window.MNN_N4_CHOUKAI["45"] = {
    bab: 45,
    title: "聴解 Bab 45 — Kondisi Kasus (～場合は) & Kontradiksi (～のに)",
    grammarFocus: "～場合は (apabila terjadi kasus) / ～のに (padahal, kecewa/tak terduga)",
    questions: [
      {
        id: "ch45_1",
        mondaiType: "quick_response",
        mondaiLabel: "Tanya-Jawab Singkat (即時応答)",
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
        quickAnswer: "Jawabannya C, karena pertanyaan prosedur「～場合は、どう したら いいですか」dijawab dengan instruksi tindakan yang jelas.",
        explain: "Pola「～場合は、～」dipakai untuk menanyakan atau menjelaskan prosedur antisipasi kondisi khusus. Respons petugas harus memberikan langkah konkret yang harus dilakukan tamu.",
        optionExplains: [
          "A (Salah): Memakai「のに」(padahal) dengan makna yang janggal dan tidak menjawab pertanyaan prosedur.",
          "B (Salah): Penggunaan「簡単な 場合です」tidak wajar secara tata bahasa maupun isi jawaban.",
          "C (Benar): Memberikan prosedur pembatalan yang jelas dan sopan (hubungi lewat telepon maksimal 3 hari sebelumnya).",
          "D (Salah): Tidak masuk akal menyuruh tamu meminta maaf hanya karena membuat reservasi."
        ]
      },
      {
        id: "ch45_2",
        mondaiType: "task",
        mondaiLabel: "Pemahaman Tugas (課題理解)",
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
        quickAnswer: "Jawabannya D, karena setengah tahun masih dalam masa 1 tahun (「一年 以内の 場合は」), jadi ia cukup membawa kartu garansi ke petugas di lantai dua.",
        explain: "Perhatikan sambungan Kata Benda +「の 場合は」(「一年 以内の 場合は」) dan detail syaratnya: dokumen yang diminta adalah kartu garansi (保証書), bukan kuitansi (領収書), dan lokasinya lantai dua (二階).",
        optionExplains: [
          "A (Salah): Kamera masih dalam masa garansi 1 tahun sehingga dapat diperbaiki, tidak perlu beli baru.",
          "B (Salah): Dalam 1 tahun perbaikan tidak dipungut biaya (「無料で 直せます」).",
          "C (Salah): Salah dokumen dan salah lantai—yang dibutuhkan adalah kartu garansi (保証書) ke lantai dua (二階).",
          "D (Benar): Setengah tahun masih di bawah satu tahun, sehingga ia membawa kartu garansi ke petugas di lantai dua."
        ]
      },
      {
        id: "ch45_3",
        mondaiType: "point",
        mondaiLabel: "Pemahaman Poin (ポイント理解)",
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
        quickAnswer: "Jawabannya B, karena si wanita menjelaskan acara berkemah dibatalkan akibat topan datang (「台風が 来たから 中止に なっちゃったの」).",
        explain: "Pola「～のに」di sini menekankan rasa kecewa karena kenyataan bertolak belakang dengan persiapan dan penantian (「楽しみにしていたのに」「用意したのに」), sedangkan alasan pembatalannya ditandai oleh「から」:「台風が 来たから」.",
        optionExplains: [
          "A (Salah): Semua peralatan justru sudah disiapkan (「道具も 全部 用意した のに」).",
          "B (Benar): Penyebab langsung pembatalan adalah datangnya topan (「台風が 来たから」).",
          "C (Salah): Tidak ada penyebutan teman yang sakit.",
          "D (Salah): Si wanita tidak kesiangan; ia sendiri menegaskan bahwa ini karena cuaca (「天気だから」)."
        ]
      },
      {
        id: "ch45_4",
        mondaiType: "nuance",
        mondaiLabel: "Nuansa & Ekspresi (発話表現)",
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
        quickAnswer: "Jawabannya A, karena ungkapan「せっかく 休みな のに」dan「行く つもりだった のに……」menyampaikan rasa kecewa mendalam akibat kerja mendadak di hari libur.",
        explain: "Pola Bab 45「N + な のに」(「休みな のに」) dan「V-た のに」yang dibiarkan menggantung di akhir kalimat (「～のに……」) khas dipakai untuk mengekspresikan kekecewaan atau penyesalan.",
        optionExplains: [
          "A (Benar): Sesuai nuansa「元気がない」,「休みなのに」, dan rencana kebun binatang yang batal sehingga ia harus minta maaf ke anaknya.",
          "B (Salah): Bertolak belakang 180 derajat dengan ekspresi murung dan keluhan「せっかく 休みなのに」.",
          "C (Salah): Ia justru tidak jadi pergi ke kebun binatang karena mendadak harus ke kantor.",
          "D (Salah): Bukan anaknya yang lupa janji, melainkan ia sendiri yang terpaksa membatalkan janji dan harus meminta maaf."
        ]
      }
    ]
  };
})();
