/* Irodori A2 Shokyuu 1 (初級 1) — Wave 3: Bab 13–18 (Can-do 43–69)
 * Konten orisinal berbahasa Indonesia dengan konteks Jepang modern 2025–2026.
 * Aturan ketat: 0 bare kanji (semua Kanji memakai 漢字[かな]), audio 100% Kana murni.
 */
(function (root) {
  "use strict";
  const L = ((root.MNN_IRODORI_A2_LESSONS = root.MNN_IRODORI_A2_LESSONS || { s1: {}, s2: {} }).s1 = root.MNN_IRODORI_A2_LESSONS.s1 || {});

  /* =========================================================================
   * BAB 13 — Lapor Kerja & Cara Pakai Alat (Can-do 43–47)
   * ========================================================================= */
  L[13] = {
    dialogs: [
      {
        title: "パソコンが 動[うご]かないんですが… — Lapor via IT Ticket & Chat",
        context: "Bima melapor kepada atasannya, Pak 田中[たなか], lewat chat kantor karena laptop kerjanya tiba-tiba membeku sebelum rapat daring.",
        note: "Pola 〜んですが… dipakai untuk membuka laporan masalah dengan sopan agar lawan bicara mudah menindaklanjuti.",
        lines: [
          { speaker: "ビマ", gender: "male", jp: "田中[たなか]さん、すみません。パソコンが 急[きゅう]に 動[うご]かないんですが…", romaji: "Tanaka-san, sumimasen. Pasokon ga kyuu ni ugokanai n desu ga...", id: "Pak Tanaka, maaf. Laptop saya tiba-tiba tidak bisa bergerak...", audio: "たなかさん、すみません。ぱそこんがきゅうにうごかないんですが…" },
          { speaker: "田中[たなか]", gender: "male", jp: "えっ、本当[ほんとう]ですか。画面[がめん]に 何[なに]か メッセージが 出[で]て いますか。", romaji: "E, hontou desu ka. Gamen ni nani ka messeeji ga dete imasu ka.", id: "Oh, benarkah? Apakah muncul pesan sesuatu di layar?", audio: "えっ、ほんとうですか。がめんになにかめっせーじがでていますか。" },
          { speaker: "ビマ", gender: "male", jp: "はい、エラーの 画面[がめん]の ままで、再起動[さいきどう]も できません。", romaji: "Hai, eraa no gamen no mama de, saikidou mo dekimasen.", id: "Iya, masih di layar eror, dan tidak bisa di-restart juga.", audio: "はい、えらーのがめんのままで、さいきどうもできません。" },
          { speaker: "田中[たなか]", gender: "male", jp: "分[わ]かりました。社内[しゃない] チャットから IT[あいてぃー] チケットを 出[だ]して ください。", romaji: "Wakarimashita. Shanai chatto kara IT chiketto o dashite kudasai.", id: "Mengerti. Silakan buat tiket IT lewat chat internal kantor ya.", audio: "わかりました。しゃないちゃっとからあいてぃーちけっとをだしてください。" },
          { speaker: "ビマ", gender: "male", jp: "承知[しょうち]しました。画面[がめん]の 写真[しゃしん]も いっしょに 送[おく]ります。", romaji: "Shouchi shimashita. Gamen no shashin mo issho ni okurimasu.", id: "Baik, dimengerti. Foto layarnya juga saya kirimkan sekalian.", audio: "しょうちしました。がめんのしゃしんもいっしょにおくります。" },
          { speaker: "田中[たなか]", gender: "male", jp: "助[たす]かります。直[なお]る まで、予備[よび]の ノートパソコンを 使[つか]って ください。", romaji: "Tasukarimasu. Naoru made, yobi no nootopasokon o tsukatte kudasai.", id: "Bagus sekali. Sambil menunggu diperbaiki, silakan pakai laptop cadangan dulu ya.", audio: "たすかります。なおるまで、よびののーとぱそこんをつかってください。" }
        ]
      },
      {
        title: "レジが 止[と]まって しまいました — Lapor Gangguan Mesin",
        context: "Rani yang bekerja paruh waktu segera memanggil manajer toko saat alat pemindai barcode di kasir tidak merespons.",
        note: "Ketika mesin di tempat kerja bermasalah, sebutkan gejala singkatnya (〜が 出[で]ません, 〜が 止[と]まりました) supaya penanganan cepat.",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "店長[てんちょう]、すみません。2番[にばん]の レジが 止[と]まって しまいました。", romaji: "Tenchou, sumimasen. Niban no reji ga tomatte shimaimashita.", id: "Manajer, maaf. Mesin kasir nomor 2 tiba-tiba berhenti.", audio: "てんちょう、すみません。にばんのれじがとまってしまいました。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "お 客[きゃく]さんは まだ 待[ま]って いますか。", romaji: "O-kyakusan wa mada matte imasu ka.", id: "Apakah pelanggannya masih menunggu?", audio: "おきゃくさんはまだまっていますか。" },
          { speaker: "ラニ", gender: "female", jp: "いいえ、1番[いちばん]の レジに 案内[あんない]しました。", romaji: "Iie, ichiban no reji ni annai shimashita.", id: "Tidak, sudah saya arahkan ke kasir nomor 1.", audio: "いいえ、いちばんのれじにあんないしました。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "対応[たいおう]が 早[はや]くて いいですね。どこが 悪[わる]いですか。", romaji: "Taiou ga hayakute ii desu ne. Doko ga warui desu ka.", id: "Penanganannya cepat, bagus sekali. Bagian mana yang bermasalah?", audio: "たいおうがはやくていいですね。どこがわるいですか。" },
          { speaker: "ラニ", gender: "female", jp: "QR[きゅーあーる] 決済[けっさい]の リーダーが 読[よ]み 取[と]れなく なりました。", romaji: "QR kessai no riidaa ga yomitorenaku narimashita.", id: "Alat baca pembayaran QR jadi tidak bisa memindai.", audio: "きゅーあーるけっさいのりーだーがよみとれなくなりました。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "すぐ 確認[かくにん]しますね。ケーブルを ちょっと 見[み]て みましょう。", romaji: "Sugu kakunin shimasu ne. Keeburu o chotto mite mimashou.", id: "Segera saya periksa ya. Mari kita lihat kabelnya sebentar.", audio: "すぐかくにんしますね。けーぶるをちょっとみてみましょう。" }
        ]
      },
      {
        title: "あと 10分[じゅっぷん]ぐらいで 終[お]わりそうです — Update Progres Kerja",
        context: "Dimas menjawab pertanyaan rekannya, あやか, soal berapa lama lagi dokumen presentasi tim selesai dirapikan.",
        note: "Bentuk V-ます (buang ます) + そうです dipakai untuk memperkirakan progres yang sebentar lagi tercapai.",
        lines: [
          { speaker: "あやか", gender: "female", jp: "ディマスさん、会議[かいぎ]の 資料[しりょう]、どのぐらい かかりそうですか。", romaji: "Dimasu-san, kaigi no shiryou, dono gurai kakarisou desu ka.", id: "Dimas, materi rapatnya kira-kira butuh berapa lama lagi?", audio: "でぃますさん、かいぎのしりょう、どのぐらいかかりそうですか。" },
          { speaker: "ディマス", gender: "male", jp: "今[いま]、最後[さいご]の グラフを 入[い]れて います。あと 10分[じゅっぷん]ぐらいで 終[お]わりそうです。", romaji: "Ima, saigo no gurafu o irete imasu. Ato juppun gurai de owarisou desu.", id: "Sekarang sedang memasukkan grafik terakhir. Sekitar 10 menit lagi sepertinya selesai.", audio: "いま、さいごのぐらふをいれています。あとじゅっぷんぐらいでおわりそうです。" },
          { speaker: "あやか", gender: "female", jp: "よかったです。終[お]わったら 共有[きょうゆう] フォルダに 上[あ]げて もらえますか。", romaji: "Yokatta desu. Owattara kyouyuu foruda ni agete moraemasu ka.", id: "Syukurlah. Kalau sudah selesai, bisa unggah ke folder bersama?", audio: "よかったです。おわったらきょうゆうふぉるだにあげてもらえますか。" },
          { speaker: "ディマス", gender: "male", jp: "はい！できたら チャットで リンクも 送[おく]ります。", romaji: "Hai! Dekitara chatto de rinku mo okurimasu.", id: "Iya! Kalau sudah siap, saya kirimkan juga tautannya lewat chat.", audio: "はい！できたらちゃっとでりんくもおくります。" },
          { speaker: "あやか", gender: "female", jp: "ありがとう。確認[かくにん]したら、すぐ 返信[へんしん]しますね。", romaji: "Arigatou. Kakunin shitara, sugu henshin shimasu ne.", id: "Terima kasih. Setelah saya cek, langsung saya balas ya.", audio: "ありがとう。かくにんしたら、すぐへんしんしますね。" }
        ]
      },
      {
        title: "コピー機[き]の 使[つか]い方[かた] — Panduan QR Printer Kantor",
        context: "Arif meminta bantuan みほ karena baru pertama kali mencetak bolak-balik menggunakan printer multifungsi dengan login kartu staf.",
        note: "Gunakan 〜の 使[つか]い方[かた]を 教[おし]えて もらえませんか saat meminta diajari cara mengoperasikan alat kantor.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "みほさん、今[いま] よろしいですか。コピー機[き]の 使[つか]い方[かた]を 教[おし]えて もらえませんか。", romaji: "Miho-san, ima yoroshii desu ka. Kopiiki no tsukaikata o oshiete moraemasen ka.", id: "Miho, apakah sekarang ada waktu? Bisa ajari saya cara memakai mesin fotokopi?", audio: "みほさん、いまよろしいですか。こぴーきのつかいかたをおしえてもらえませんか。" },
          { speaker: "みほ", gender: "female", jp: "いいですよ。まず、ここに 社員証[しゃいんしょう]を かざして ください。", romaji: "Ii desu yo. Mazu, koko ni shainshou o kazashite kudasai.", id: "Boleh. Pertama, tempelkan kartu karyawan di sini.", audio: "いいですよ。まず、ここにしゃいんしょうをかざしてください。" },
          { speaker: "アリフ", gender: "male", jp: "あ、名前[なまえ]が 出[で]ました！両面[りょうめん] 印刷[いんさつ]は どこを 押[お]しますか。", romaji: "A, namae ga demashita! Ryoumen insatsu wa doko o oshimasu ka.", id: "Oh, nama saya muncul! Untuk cetak bolak-balik tekan tombol mana?", audio: "あ、なまえがでました！りょうめんいんさつはどこをおしますか。" },
          { speaker: "みほ", gender: "female", jp: "右側[みぎがわ]の この ボタンです。分[わ]からない ときは 横[よこ]の QR[きゅーあーる]を 読[よ]むと 動画[どうが]が 見[み]られますよ。", romaji: "Migigawa no kono botan desu. Wakaranai toki wa yoko no QR o yomu to douga ga miraremasu yo.", id: "Tombol sebelah kanan ini. Kalau bingung, pindai kode QR di samping untuk menonton videonya.", audio: "みぎがわのこのぼたんです。わからないときはよこのきゅーあーるをよむとどうががみられますよ。" },
          { speaker: "アリフ", gender: "male", jp: "便利[べんり]ですね！スマホで すぐ 確認[かくにん] できますね。", romaji: "Benri desu ne! Sumaho de sugu kakunin dekimasu ne.", id: "Praktis sekali ya! Bisa langsung dicek lewat ponsel.", audio: "べんりですね！すまほですぐかくにんできますね。" },
          { speaker: "みほ", gender: "female", jp: "そうなんです。最後[さいご]に ログアウトを 忘[わす]れないで くださいね。", romaji: "Sou nan desu. Saigo ni roguauto o wasurenaide kudasai ne.", id: "Betul. Terakhir, jangan lupa keluar (logout) ya.", audio: "そうなんです。さいごにろぐあうとをわすれないでくださいね。" }
        ]
      },
      {
        title: "会議[かいぎ]の 準備[じゅんび]は どう しますか — Instruksi Rapat Hybrid",
        context: "Tari menerima arahan dari けんじ tentang persiapan ruang rapat hybrid yang memakai kamera dan mikrofon meja.",
        note: "Kata urutan seperti まず (pertama), 次[つぎ]に (berikutnya), dan それから (lalu) membantu memahami instruksi kerja secara runtut.",
        lines: [
          { speaker: "タリ", gender: "female", jp: "けんじさん、午後[ごご] 2時[にじ]の 会議[かいぎ]の 準備[じゅんび]は どう しますか。", romaji: "Kenji-san, gogo niji no kaigi no junbi wa dou shimasu ka.", id: "Kenji, persiapan untuk rapat jam 2 siang nanti bagaimana?", audio: "けんじさん、ごごにじのかいぎのじゅんびはどうしますか。" },
          { speaker: "けんじ", gender: "male", jp: "まず、テーブルに いすを 八[やっ]つ 並[なら]べて ください。", romaji: "Mazu, teeburu ni isu o yattsu narabete kudasai.", id: "Pertama, tolong susun 8 kursi di meja rapat.", audio: "まず、てーぶるにいすをやっつならべてください。" },
          { speaker: "タリ", gender: "female", jp: "はい。オンライン 参加[さんか]の 人[ひと]も いますか。", romaji: "Hai. Onrain sanka no hito mo imasu ka.", id: "Baik. Apakah ada peserta yang ikut secara daring juga?", audio: "はい。おんらいんさんかのひともいますか。" },
          { speaker: "けんじ", gender: "male", jp: "ええ。次[つぎ]に、モニターの 電源[でんげん]を 入[い]れて、マイクを 真[ま]ん中[なか]に 置[お]いて ください。", romaji: "Ee. Tsugi ni, monitaa no dengen o irete, maiku o mannaka ni oite kudasai.", id: "Iya. Berikutnya, nyalakan monitor dan taruh mikrofon di tengah meja.", audio: "ええ。つぎに、もにたーのでんげんをいれて、まいくをまんなかにおいてください。" },
          { speaker: "タリ", gender: "female", jp: "資料[しりょう]は 紙[かみ]に 印刷[いんさつ] しますか。", romaji: "Shiryou wa kami ni insatsu shimasu ka.", id: "Apakah materinya perlu dicetak di kertas?", audio: "しりょうはかみにいんさつしますか。" },
          { speaker: "けんじ", gender: "male", jp: "いいえ、ペーパーレスなので、PDF[ぴーでぃーえふ]を 画面[がめん]に 共有[きょうゆう] して ください。", romaji: "Iie, peepaaresu na node, PDF o gamen ni kyouyuu shite kudasai.", id: "Tidak, karena tanpa kertas, cukup bagikan file PDF di layar saja.", audio: "いいえ、ぺーぱーれすなので、ぴーでぃーえふをがめんにきょうゆうしてください。" }
        ]
      },
      {
        title: "お 知[し]らせの メール — Cek Email Maintenance Sistem",
        context: "Nadia dan ゆうた membaca email pemberitahuan kantor tentang jadwal pemeliharaan server akhir pekan.",
        note: "Dalam email kerja Jepang, perhatikan bagian 日時[にちじ] (tanggal & jam), 対象[たいしょう] (sistem terdampak), dan 対応[たいおう] (tindakan yang diminta).",
        lines: [
          { speaker: "ナディア", gender: "female", jp: "ゆうたさん、総務[そうむ]からの お 知[し]らせの メールを 見[み]ましたか。", romaji: "Yuuta-san, soumu kara no oshirase no meeru o mimashita ka.", id: "Yuuta, sudah lihat email pemberitahuan dari bagian umum (soumu)?", audio: "ゆうたさん、そうむからのおしらせのめーるをみましたか。" },
          { speaker: "ゆうた", gender: "male", jp: "はい、土曜日[どようび]の メンテナンスの 連絡[れんらく]ですね。", romaji: "Hai, doyoubi no mentenansu no renraku desu ne.", id: "Iya, pemberitahuan pemeliharaan hari Sabtu itu, kan?", audio: "はい、どようびのめんてなんすのれんらくですね。" },
          { speaker: "ナディア", gender: "female", jp: "午前[ごぜん] 9時[くじ]から 午後[ごご] 1時[いちじ]まで、社内[しゃない] ネットが 使[つか]えないんですね。", romaji: "Gozen kuji kara gogo ichiji made, shanai netto ga tsukaenai n desu ne.", id: "Dari jam 9 pagi sampai jam 1 siang, jaringan internal tidak bisa dipakai ya.", audio: "ごぜんくじからごごいちじまで、しゃないねっとがつかえないんですね。" },
          { speaker: "ゆうた", gender: "male", jp: "そうです。それまでに 必要[ひつよう]な ファイルは 保存[ほぞん]して おきましょう。", romaji: "Sou desu. Sore made ni hitsuyou na fairu wa hozon shite okimashou.", id: "Betul. Sebelum itu, mari kita simpan file yang diperlukan dulu.", audio: "そうです。それまでにひつようなふぁいるはほぞんしておきましょう。" },
          { speaker: "ナディア", gender: "female", jp: "あと、メールの 最後[さいご]に『返信[へんしん]は 不要[ふよう]です』と 書[か]いて ありました。", romaji: "Ato, meeru no saigo ni 'henshin wa fuyou desu' to kaite arimashita.", id: "Lalu, di akhir email tertulis 'tidak perlu dibalas'.", audio: "あと、めーるのさいごに、へんしんはふようです、とかいてありました。" }
        ]
      }
    ],
    cards: [
      { title: "Lapor Masalah Alat", jp: "パソコンが 動[うご]かないんですが、見[み]て もらえますか。", romaji: "Pasokon ga ugokanai n desu ga, mite moraemasu ka.", id: "Laptopnya tidak jalan, bisa tolong diperiksa?", audio: "ぱそこんがうごかないんですが、みてもらえますか。" },
      { title: "Lapor Progres Kerja", jp: "あと 10分[じゅっぷん]ぐらいで 終[お]わりそうです。", romaji: "Ato juppun gurai de owarisou desu.", id: "Kira-kira 10 menit lagi sepertinya selesai.", audio: "あとじゅっぷんぐらいでおわりそうです。" },
      { title: "Tanya Cara Pakai Mesin", jp: "この コピー機[き]の 使[つか]い方[かた]を 教[おし]えて もらえませんか。", romaji: "Kono kopiiki no tsukaikata o oshiete moraemasen ka.", id: "Bisa ajari saya cara memakai mesin fotokopi ini?", audio: "このこぴーきのつかいかたをおしえてもらえませんか。" },
      { title: "Konfirmasi Email Kerja", jp: "ご連絡[れんらく] ありがとう ございます。承知[しょうち] しました。", romaji: "Go-renraku arigatou gozaimasu. Shouchi shimashita.", id: "Terima kasih atas kabarnya. Saya mengerti dengan baik.", audio: "ごれんらくありがとうございます。しょうちしました。" }
    ],
    grammar: [
      {
        title: "〜んですが… (Membuka Laporan Masalah)",
        pattern: "問題[もんだい]の 普通形[ふつうけい] + んですが…",
        explain: "Dipakai di awal percakapan kerja untuk menyampaikan masalah atau kendala secara tidak kaku dan sopan.",
        examples: [
          { jp: "プリンターが 動[うご]かないんですが…", romaji: "Purintaa ga ugokanai n desu ga...", id: "Printernya tidak mau jalan..." },
          { jp: "紙[かみ]が 詰[つ]まって しまったんですが…", romaji: "Kami ga tsumatte shimatta n desu ga...", id: "Kertasnya macet di dalam..." }
        ]
      },
      {
        title: "V-ます + そうです (Perkiraan Progres)",
        pattern: "V-ます (tanpa ます) + そうです",
        explain: "Menyatakan perkiraan bahwa sesuatu akan selesai atau berlangsung berdasarkan situasi saat ini.",
        examples: [
          { jp: "仕事[しごと]は もうすぐ 終[お]わりそうです。", romaji: "Shigoto wa mousugu owarisou desu.", id: "Pekerjaannya sepertinya sebentar lagi selesai." },
          { jp: "この 作業[さぎょう]は 30分[さんじゅっぷん]ぐらい かかりそうです。", romaji: "Kono sagyou wa sanjuppun gurai kakarisou desu.", id: "Tugas ini kira-kira butuh sekitar 30 menit." }
        ]
      },
      {
        title: "V-ます + 方[かた] (Cara Melakukan)",
        pattern: "V-ます (tanpa ます) + 方[かた]",
        explain: "Membentuk kata benda berarti 'cara melakukan suatu tindakan', sangat berguna untuk menanyakan prosedur alat atau tugas.",
        examples: [
          { jp: "スキャナーの 使[つか]い方[かた]が 分[わ]かりません。", romaji: "Sukyanaa no tsukaikata ga wakarimasen.", id: "Saya tidak tahu cara memakai scanner." },
          { jp: "資料[しりょう]の まとめる やり方[かた]を 教[おし]えて ください。", romaji: "Shiryou no matomeru yarikata o oshiete kudasai.", id: "Tolong ajari cara merapikan dokumennya." }
        ]
      },
      {
        title: "〜て もらえませんか (Meminta Bantuan Sopan)",
        pattern: "V-て + もらえませんか",
        explain: "Cara lebih sopan dari 〜て ください untuk meminta rekan kerja mengajari atau membantu tugas tertentu.",
        examples: [
          { jp: "設定[せってい]を 確認[かくにん]して もらえませんか。", romaji: "Settei o kakunin shite moraemasen ka.", id: "Bisakah Anda membantu mengecek pengaturannya?" },
          { jp: "もう一度[いちど] 説明[せつめい]して もらえませんか。", romaji: "Mou ichido setsumei shite moraemasen ka.", id: "Bisakah dijelaskan sekali lagi?" }
        ]
      }
    ],
    tips: [
      {
        title: "Sistem IT Ticket & Chat Kantor Modern",
        body: "Di kantor Jepang 2025–2026, laporan PC atau Wi-Fi bermasalah biasanya dikirim lewat IT[あいてぃー] チケット di chat internal (Teams/Slack) lengkap dengan スクリーンショット agar tim IT[あいてぃー] cepat mendiagnosis."
      },
      {
        title: "Panduan QR pada Printer Multifungsi",
        body: "Banyak printer kantor modern menempelkan stiker QR[きゅーあーる] di samping bodi mesin. Saat kertas macet (紙[かみ]詰[づ]まり) atau bingung cara pindai ke PDF[ぴーでぃーえふ], pindai QR[きゅーあーる] untuk membuka panduan video singkat."
      },
      {
        title: "Bedakan 承知[しょうち]しました dan 了解[りょうかい]しました",
        body: "Saat membalas atasan atau email pemberitahuan resmi, pakai 承知[しょうち]しました (sopan). 了解[りょうかい]です cocok dipakai di chat santai sesama rekan sejawat. Jika tertulis 返信[へんしん]不要[ふよう], Anda tidak perlu membalas emailnya."
      }
    ],
    quiz: [
      {
        prompt: "Arti kalimat あと 10分[じゅっぷん]ぐらいで 終[お]わりそうです adalah?",
        audio: "あとじゅっぷんぐらいでおわりそうです。",
        options: ["Kira-kira 10 menit lagi sepertinya selesai.", "Sudah selesai 10 menit yang lalu.", "Akan dimulai 10 menit lagi.", "Sudah menunggu selama 10 menit."],
        optionRomajis: ["Kira-kira 10 menit lagi sepertinya selesai.", "Sudah selesai 10 menit yang lalu.", "Akan dimulai 10 menit lagi.", "Sudah menunggu selama 10 menit."],
        answer: 0,
        explain: "V-そう menyatakan perkiraan. 終[お]わりそうです berarti sepertinya akan selesai."
      },
      {
        prompt: "Anda ingin bertanya cara memakai mesin fotokopi dengan sopan. Ungkapan yang tepat adalah?",
        audio: "こぴーきのつかいかたをおしえてもらえませんか。",
        options: ["コピー機[き]の 使[つか]い方[かた]を 教[おし]えて もらえませんか。", "コピー機[き]を 買[か]って もいいですか。", "コピー機[き]は どこに 売[う]って いますか。", "コピー機[き]を 捨[す]てて ください。"],
        optionRomajis: ["Kopiiki no tsukaikata o oshiete moraemasen ka.", "Kopiiki o katte mo ii desu ka.", "Kopiiki wa doko ni utte imasu ka.", "Kopiiki o sutete kudasai."],
        answer: 0,
        explain: "使[つか]い方[かた] berarti cara pakai, dan 〜て もらえませんか meminta bantuan dengan sopan."
      },
      {
        prompt: "Dalam email kerja tertulis 返信[へんしん]は 不要[ふよう]です。Apa maksudnya?",
        audio: "へんしんはふようです。",
        options: ["Harap segera dibalas hari ini.", "Tidak perlu membalas email ini.", "Email ini salah alamat.", "Mohon cetak email ini."],
        optionRomajis: ["Harap segera dibalas hari ini.", "Tidak perlu membalas email ini.", "Email ini salah alamat.", "Mohon cetak email ini."],
        answer: 1,
        explain: "返信[へんしん] berarti balasan dan 不要[ふよう] berarti tidak diperlukan."
      },
      {
        prompt: "Lengkapi kalimat laporan kendala: パソコンが 動[うご]かない（　）…",
        audio: "ぱそこんがうごかないんですが…",
        options: ["んですか", "んですが", "ですから", "でしたか"],
        optionRomajis: ["n desu ka", "n desu ga", "desu kara", "deshita ka"],
        answer: 1,
        explain: "〜んですが… digunakan untuk menyampaikan situasi atau masalah secara halus agar dibantu."
      },
      {
        prompt: "Balasan paling sopan untuk instruksi atasan di email atau chat kerja adalah?",
        audio: "しょうちしました。",
        options: ["了解[りょうかい]！", "承知[しょうち]しました。", "わかったよ。", "いいんじゃない？"],
        optionRomajis: ["Ryoukai!", "Shouchi shimashita.", "Wakatta yo.", "Ii n ja nai?"],
        answer: 1,
        explain: "承知[しょうち]しました adalah bentuk sopan untuk mengatakan 'baik, dimengerti' kepada atasan."
      },
      {
        prompt: "Apa maksud instruksi 社員証[しゃいんしょう]を かざして ください di printer kantor?",
        audio: "しゃいんしょうをかざしてください。",
        options: ["Masukkan uang koin ke mesin.", "Tempelkan kartu karyawan ke pembaca.", "Tekan tombol daya dua kali.", "Ganti kertas dengan ukuran A3."],
        optionRomajis: ["Masukkan uang koin ke mesin.", "Tempelkan kartu karyawan ke pembaca.", "Tekan tombol daya dua kali.", "Ganti kertas dengan ukuran A3."],
        answer: 1,
        explain: "社員証[しゃいんしょう] adalah kartu identitas karyawan, dan かざす berarti menempelkan/mengarahkan kartu ke sensor."
      }
    ]
  };

  /* =========================================================================
   * BAB 14 — Izin Telat, Cuti & Formulir (Can-do 48–51)
   * ========================================================================= */
  L[14] = {
    dialogs: [
      {
        title: "少[すこ]し 遅[おそ]く なります — Telepon Lapor Telat",
        context: "Arif menelepon kantor pagi hari karena jalur kereta mengalami gangguan, lalu diminta mencatat di aplikasi absensi.",
        note: "Saat menelepon tempat kerja, sebutkan nama sendiri dulu, alasan jelas (〜ので), dan perkiraan jam tiba.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "おつかれさまです。アリフです。今[いま]、田中[たなか]さんは いらっしゃいますか。", romaji: "Otsukaresama desu. Arifu desu. Ima, Tanaka-san wa irasshaimasu ka.", id: "Permisi (salam kerja). Saya Arif. Apakah Pak Tanaka ada?", audio: "おつかれさまです。ありふです。いま、たなかさんはいらっしゃいますか。" },
          { speaker: "田中[たなか]", gender: "male", jp: "はい、田中[たなか]です。どう しましたか。", romaji: "Hai, Tanaka desu. Dou shimashita ka.", id: "Iya, saya Tanaka. Ada apa?", audio: "はい、たなかです。どうしましたか。" },
          { speaker: "アリフ", gender: "male", jp: "すみません。電車[でんしゃ]が 遅[おく]れて いるので、今日[きょう]は 20分[にじゅっぷん]ぐらい 遅[おそ]く なります。", romaji: "Sumimasen. Densha ga okurete iru node, kyou wa nijuppun gurai osoku narimasu.", id: "Maaf. Karena keretanya terlambat, hari ini saya datang telat sekitar 20 menit.", audio: "すみません。でんしゃがおくれているので、きょうはにじゅっぷんぐらいおそくなります。" },
          { speaker: "田中[たなか]", gender: "male", jp: "分[わ]かりました。気[き]を つけて 来[き]て ください。アプリにも 登録[とうろく]して くださいね。", romaji: "Wakarimashita. Ki o tsukete kite kudasai. Apuri ni mo touroku shite kudasai ne.", id: "Mengerti. Hati-hati di jalan ya. Tolong catat juga di aplikasi absensi.", audio: "わかりました。きをつけてきてください。あぷりにもとうろくしてくださいね。" },
          { speaker: "アリフ", gender: "male", jp: "はい、後[あと]で 遅延[ちえん] 証明書[しょうめいしょ]も 添付[てんぷ] します。失礼[しつれい] します。", romaji: "Hai, ato de chien shoumeisho mo tenpu shimasu. Shitsurei shimasu.", id: "Baik, nanti surat bukti delay juga saya lampirkan. Permisi.", audio: "はい、あとでちえんしょうめいしょもてんぷします。しつれいします。" }
        ]
      },
      {
        title: "熱[ねつ]が あるので、休[やす]ませて ください — Telepon Izin Sakit",
        context: "Rani menelepon manajer toko sebelum shift dimulai karena bangun dengan demam tinggi.",
        note: "Untuk izin tidak masuk karena sakit, gunakan 今日[きょう]は お 休[やす]みを いただき たいんですが atau 休[やす]ませて いただけませんか.",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "お 疲[つか]れ様[さま]です、ラニです。朝[あさ]から 熱[ねつ]が 38度[さんじゅうはちど] あって…", romaji: "Otsukaresama desu, Rani desu. Asa kara netsu ga sanjuuhachido atte...", id: "Permisi, saya Rani. Sejak pagi saya demam 38 derajat...", audio: "おつかれさまです、らにです。あさからねつがさんじゅうはちどあって…" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "それは 大変[たいへん]ですね。今日[きょう]は 病院[びょういん]に 行[い]きますか。", romaji: "Sore wa taihen desu ne. Kyou wa byouin ni ikimasu ka.", id: "Wah, berat ya. Hari ini mau pergi ke klinik?", audio: "それはたいへんですね。きょうはびょういんにいきますか。" },
          { speaker: "ラニ", gender: "female", jp: "はい。すみませんが、今日[きょう]の シフトを 休[やす]ませて いただけませんか。", romaji: "Hai. Sumimasen ga, kyou no shifuto o yasumasete itadakemasen ka.", id: "Iya. Maaf, bolehkah saya izin tidak masuk shift hari ini?", audio: "はい。すみませんが、きょうのしふとをやすませていただけませんか。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "分[わ]かりました。ゆっくり 休[やす]んで ください。病院[びょういん]の 結果[けっか]が 分[わ]かったら 送[おく]って ください。", romaji: "Wakarimashita. Yukkuri yasunde kudasai. Byouin no kekka ga wakattara okutte kudasai.", id: "Mengerti. Istirahat yang cukup ya. Kalau hasil periksa sudah keluar tolong kabari.", audio: "わかりました。ゆっくりやすんでください。びょういんのけっかがわかったらおくってください。" },
          { speaker: "ラニ", gender: "female", jp: "ご 迷惑[めいわく]を お かけして すみません。お 大事[だいじ]に との お 言葉[ことば]、ありがとう ございます。", romaji: "Go-meiwaku o o-kake shite sumimasen. O-daiji ni to no o-kotoba, arigatou gozaimasu.", id: "Maaf sudah merepotkan. Terima kasih atas perhatiannya.", audio: "ごめいわくをおかけしてすみません。おだいじにとのおことば、ありがとうございます。" }
        ]
      },
      {
        title: "トイレに 行[い]って 来[き]ても いいですか — Izin Tinggalkan Meja",
        context: "Dimas izin sebentar kepada rekannya, さくら, saat sedang berjaga di loket layanan pelanggan.",
        note: "Pola 〜て 来[き]ても いいですか menekankan bahwa Anda hanya pergi sebentar dan akan segera kembali ke posisi kerja.",
        lines: [
          { speaker: "ディマス", gender: "male", jp: "さくらさん、今[いま] 少[すこ]し 落[お]ち着[つ]いて いますね。トイレに 行[い]って 来[き]ても いいですか。", romaji: "Sakura-san, ima sukoshi ochitsuite imasu ne. Toire ni itte kite mo ii desu ka.", id: "Sakura, sekarang sedang agak sepi ya. Boleh saya izin ke toilet sebentar?", audio: "さくらさん、いますこしおちついていますね。といれにいってきてもいいですか。" },
          { speaker: "さくら", gender: "female", jp: "はい、いいですよ。私[わたし]が ここを 見[み]て いますね。", romaji: "Hai, ii desu yo. Watashi ga koko o mite imasu ne.", id: "Iya, silakan. Biar saya yang berjaga di sini ya.", audio: "はい、いいですよ。わたしがここをみていますね。" },
          { speaker: "ディマス", gender: "male", jp: "ありがとう ございます。5分[ごふん]ぐらいで 戻[もど]ります。", romaji: "Arigatou gozaimasu. Gofun gurai de modorimasu.", id: "Terima kasih. Sekitar 5 menit lagi saya kembali.", audio: "ありがとうございます。ごふんぐらいでもどります。" },
          { speaker: "さくら", gender: "female", jp: "分[わ]かりました。あ、戻[もど]ったら 休憩[きゅうけい]も 10分[じゅっぷん] 取[と]って いいですよ。", romaji: "Wakarimashita. A, modottara kyuukei mo juppun totte ii desu yo.", id: "Siap. Oh, nanti setelah kembali boleh sekalian istirahat 10 menit juga ya.", audio: "わかりました。あ、もどったらきゅうけいもじゅっぷんとっていいですよ。" },
          { speaker: "ディマス", gender: "male", jp: "助[たす]かります！では、ちょっと 失礼[しつれい] します。", romaji: "Tasukarimasu! Dewa, chotto shitsurei shimasu.", id: "Terima kasih banyak! Kalau begitu, permisi sebentar.", audio: "たすかります！では、ちょっとしつれいします。" }
        ]
      },
      {
        title: "明日[あした]の 午後[ごご]、早退[そうたい] しても いいでしょうか — Izin Pulang Cepat",
        context: "Tari meminta izin pulang lebih awal ke atasannya karena ada jadwal perpanjangan kartu tinggal di kantor imigrasi.",
        note: "Bentuk 〜ても いいでしょうか lebih sopan dan halus daripada 〜ても いいですか saat berbicara dengan atasan.",
        lines: [
          { speaker: "タリ", gender: "female", jp: "田中[たなか]さん、今[いま] お 時間[じかん] よろしいでしょうか。", romaji: "Tanaka-san, ima o-jikan yoroshii deshou ka.", id: "Pak Tanaka, apakah sekarang ada waktu sebentar?", audio: "たなかさん、いまおじかんよろしいでしょうか。" },
          { speaker: "田中[たなか]", gender: "male", jp: "はい、どうぞ。何[なん]ですか。", romaji: "Hai, douzo. Nan desu ka.", id: "Iya, silakan. Ada perlu apa?", audio: "はい、どうぞ。なんですか。" },
          { speaker: "タリ", gender: "female", jp: "明日[あした]の 午後[ごご] 3時[さんじ]に、入管[にゅうかん]の 予約[よやく]が あるので、早退[そうたい] しても いいでしょうか。", romaji: "Ashita no gogo sanji ni, nyuukan no yoyaku ga aru node, soutai shite mo ii deshou ka.", id: "Besok jam 3 siang saya ada janji di kantor imigrasi, bolehkah saya pulang lebih awal?", audio: "あしたのごごさんじに、にゅうかんのよやくがあるので、そうたいしてもいいでしょうか。" },
          { speaker: "田中[たなか]", gender: "male", jp: "分[わ]かりました。午前中[ごぜんちゅう]の 仕事[しごと]が 終[お]わって いれば 大丈夫[だいじょうぶ]ですよ。", romaji: "Wakarimashita. Gozenchuu no shigoto ga owatte ireba daijoubu desu yo.", id: "Mengerti. Selama tugas pagi sudah selesai tidak apa-apa kok.", audio: "わかりました。ごぜんちゅうのしごとがおわっていればだいじょうぶですよ。" },
          { speaker: "タリ", gender: "female", jp: "ありがとう ございます。すぐ 勤怠[きんたい] アプリで 申請[しんせい] します。", romaji: "Arigatou gozaimasu. Sugu kintai apuri de shinsei shimasu.", id: "Terima kasih. Segera saya ajukan lewat aplikasi absensi.", audio: "ありがとうございます。すぐきんたいあぷりでしんせいします。" }
        ]
      },
      {
        title: "来月[らいげつ]、休[やす]みを 取[と]っても いいでしょうか — Ajukan Cuti Berbayar",
        context: "Bima berdiskusi lebih awal dengan manajer soal pengambilan cuti berbayar (有給[ゆうきゅう]) untuk pulang ke Indonesia.",
        note: "Di Jepang, cuti tahunan (有給[ゆうきゅう] 休暇[きゅうか]) sebaiknya diminta minimal 2–4 minggu sebelumnya agar jadwal tim aman.",
        lines: [
          { speaker: "ビマ", gender: "male", jp: "鈴木[すずき]さん、来月[らいげつ] 12日[じゅうににち]から 3日間[みっかかん]、休[やす]みを 取[と]っても いいでしょうか。", romaji: "Suzuki-san, raigetsu juuninichi kara mikkakan, yasumi o totte mo ii deshou ka.", id: "Pak Suzuki, bulan depan mulai tanggal 12 selama 3 hari, bolehkah saya mengambil cuti?", audio: "すずきさん、らいげつじゅうににちからみっかかん、やすみをとってもいいでしょうか。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "有給[ゆうきゅう] 休暇[きゅうか]ですね。ちょっと チーム カレンダーを 見[み]ますね。", romaji: "Yuukyuu kyuuka desu ne. Chotto chiimu karendaa o mimasu ne.", id: "Cuti berbayar ya. Saya lihat kalender tim sebentar.", audio: "ゆうきゅうきゅうかですね。ちょっとちーむかれんだーをみますね。" },
          { speaker: "ビマ", gender: "male", jp: "はい。家族[かぞく]の 結婚式[けっこんしき]で 帰国[きこく] したいんです。", romaji: "Hai. Kazoku no kekkonshiki de kikoku shitai n desu.", id: "Iya. Saya ingin pulang kampung untuk pernikahan keluarga.", audio: "はい。かぞくのけっこんしきできこくしたいんです。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "おめでとう ございます！その 日[ひ]は ほかの 人[ひと]の 休[やす]みと 重[かさ]なって いないので 大丈夫[だいじょうぶ]です。", romaji: "Omedetou gozaimasu! Sono hi wa hoka no hito no yasumi to kasanatte inai node daijoubu desu.", id: "Selamat! Tanggal itu tidak bentrok dengan cuti rekan lain, jadi aman.", audio: "おめでとうございます！そのひはほかのひとのやすみとかさなっていないのでだいじょうぶです。" },
          { speaker: "ビマ", gender: "male", jp: "ありがとう ございます！前[まえ]の 日[ひ]までに 引[ひ]き継[つ]ぎの メモを まとめます。", romaji: "Arigatou gozaimasu! Mae no hi made ni hikitsugi no memo o matomemasu.", id: "Terima kasih! Sebelum hari H saya rapikan catatan serah terima tugasnya.", audio: "ありがとうございます！まえのひまでにひきつぎのめもをまとめます。" }
        ]
      },
      {
        title: "休暇届[きゅうかとどけ]の 書[か]き方[かた] — Tanya Cara Isi Formulir",
        context: "Nadia bertanya kepada あやか cara mengisi kolom pada formulir cuti kertas dan pengajuan digital di perusahaan.",
        note: "Untuk menanyakan arti kolom formulir, katakan ここには 何[なに]を 書[か]いたら いいですか (bagian ini baiknya diisi apa?).",
        lines: [
          { speaker: "ナディア", gender: "female", jp: "あやかさん、休暇届[きゅうかとどけ]を 出[だ]したいんですが、書[か]き方[かた]を 聞[き]いても いいですか。", romaji: "Ayaka-san, kyuuka todoke o dashitai n desu ga, kakikata o kiite mo ii desu ka.", id: "Ayaka, saya mau menyerahkan formulir cuti, boleh tanya cara mengisinya?", audio: "あやかさん、きゅうかとどけをだしたいんですが、かきかたをきいてもいいですか。" },
          { speaker: "あやか", gender: "female", jp: "もちろんです。まず、日付[ひづけ]と 名前[なまえ]と 社員[しゃいん] 番号[ばんごう]を 書[か]きます。", romaji: "Mochiron desu. Mazu, hizuke to namae to shain bangou o kakimasu.", id: "Tentu. Pertama, tulis tanggal, nama, dan nomor karyawan.", audio: "もちろんです。まず、ひづけとなまえとしゃいんばんごうをかきます。" },
          { speaker: "ナディア", gender: "female", jp: "この『理由[りゆう]』の ところには 何[なに]を 書[か]いたら いいですか。", romaji: "Kono 'riyuu' no tokoro ni wa nani o kaitara ii desu ka.", id: "Di bagian 'Alasan' ini sebaiknya saya tulis apa?", audio: "この、りゆう、のところにはなにをかいたらいいですか。" },
          { speaker: "あやか", gender: "female", jp: "詳[くわ]しく 書[か]かなくても 大丈夫[だいじょうぶ]ですよ。『私用[しよう]のため』で いいです。", romaji: "Kuwashiku kakanakute mo daijoubu desu yo. 'Shiyou no tame' de ii desu.", id: "Tidak perlu ditulis detail kok. Cukup 'keperluan pribadi' (shiyou no tame) saja.", audio: "くわしくかかなくてもだいじょうぶですよ。しようのため、でいいです。" },
          { speaker: "ナディア", gender: "female", jp: "そうなんですね！ハンコは まだ 必要[ひつよう]ですか。", romaji: "Sou nan desu ne! Hanko wa mada hitsuyou desu ka.", id: "Begitu ya! Apakah masih perlu cap stempel (hanko)?", audio: "そうなんですね！はんこはまだひつようですか。" },
          { speaker: "あやか", gender: "female", jp: "今年[ことし]から アプリの 電子[でんし] 承認[しょうにん]に なったので、ハンコは いりませんよ。", romaji: "Kotoshi kara apuri no denshi shounin ni natta node, hanko wa irimasen yo.", id: "Mulai tahun ini sudah pakai persetujuan elektronik di aplikasi, jadi tidak perlu hanko lagi.", audio: "ことしからあぷりのでんししょうにんになったので、はんこはいりませんよ。" }
        ]
      }
    ],
    cards: [
      { title: "Lapor Telat Telepon", jp: "電車[でんしゃ]が 遅[おく]れて いるので、20分[にじゅっぷん] 遅[おそ]く なります。", romaji: "Densha ga okurete iru node, nijuppun osoku narimasu.", id: "Karena kereta terlambat, saya akan telat 20 menit.", audio: "でんしゃがおくれているので、にじゅっぷんおそくなります。" },
      { title: "Izin Tinggalkan Meja", jp: "すみません、トイレに 行[い]って 来[き]ても いいですか。", romaji: "Sumimasen, toire ni itte kite mo ii desu ka.", id: "Maaf, boleh saya izin ke toilet sebentar?", audio: "すみません、といれにいってきてもいいですか。" },
      { title: "Minta Cuti / Pulang Cepat", jp: "明日[あした]の 午後[ごご]、早退[そうたい] しても いいでしょうか。", romaji: "Ashita no gogo, soutai shite mo ii deshou ka.", id: "Bolehkah saya pulang lebih awal besok siang?", audio: "あしたのごご、そうたいしてもいいでしょうか。" },
      { title: "Tanya Cara Isi Formulir", jp: "ここには 何[なに]を 書[か]いたら いいですか。", romaji: "Koko ni wa nani o kaitara ii desu ka.", id: "Bagian ini sebaiknya diisi apa?", audio: "ここにはなにをかいたらいいですか。" }
    ],
    grammar: [
      {
        title: "〜ても いいでしょうか (Izin Sangat Sopan)",
        pattern: "V-て + も いいでしょうか",
        explain: "Bentuk lebih sopan dari 〜ても いいですか, dipakai saat meminta izin cuti atau pulang cepat kepada atasan.",
        examples: [
          { jp: "来週[らいしゅう]、有給[ゆうきゅう]を 取[と]っても いいでしょうか。", romaji: "Raishuu, yuukyuu o totte mo ii deshou ka.", id: "Bolehkah saya mengambil cuti berbayar minggu depan?" },
          { jp: "今日[きょう]は 5時[ごじ]に 帰[かえ]っても いいでしょうか。", romaji: "Kyou wa goji ni kaette mo ii deshou ka.", id: "Bolehkah hari ini saya pulang jam 5?" }
        ]
      },
      {
        title: "〜て 来[き]ても いいですか (Pergi Sebentar)",
        pattern: "V-て 来[き]ても いいですか",
        explain: "Menunjukkan izin untuk meninggalkan posisi sebentar lalu segera kembali.",
        examples: [
          { jp: "ちょっと 電話[でんわ]を して 来[き]ても いいですか。", romaji: "Chotto denwa o shite kite mo ii desu ka.", id: "Boleh saya menelepon sebentar lalu kembali?" },
          { jp: "水[みず]を 飲[の]んで 来[き]ても いいですか。", romaji: "Mizu o nonde kite mo ii desu ka.", id: "Boleh saya minum air sebentar?" }
        ]
      },
      {
        title: "〜ので (Menyatakan Alasan Sopan)",
        pattern: "普通形[ふつうけい] (な/N + な) + ので",
        explain: "Lebih lembut dan objektif dibanding 〜から, sangat disarankan saat melapor keterlambatan atau alasan cuti di kantor.",
        examples: [
          { jp: "病院[びょういん]に 行[い]くので、早退[そうたい] します。", romaji: "Byouin ni iku node, soutai shimasu.", id: "Karena pergi ke klinik, saya pulang lebih awal." },
          { jp: "熱[ねつ]が あるので、今日[きょう]は 休[やす]ませて ください。", romaji: "Netsu ga aru node, kyou wa yasumasete kudasai.", id: "Karena demam, izinkan saya istirahat hari ini." }
        ]
      },
      {
        title: "〜たら いいですか (Tanya Saran Pengisian)",
        pattern: "何[なに]を / どう + V-たら いいですか",
        explain: "Berguna untuk menanyakan cara yang tepat saat mengisi formulir cuti atau dokumen administrasi.",
        examples: [
          { jp: "日付[ひづけ]は どこに 書[か]いたら いいですか。", romaji: "Hizuke wa doko ni kaitara ii desu ka.", id: "Tanggalnya sebaiknya ditulis di sebelah mana?" },
          { jp: "だれに 出[だ]したら いいですか。", romaji: "Dare ni dashitara ii desu ka.", id: "Sebaiknya diserahkan kepada siapa?" }
        ]
      }
    ],
    tips: [
      {
        title: "Aplikasi Absensi & Cuti Digital (勤怠[きんたい] アプリ)",
        body: "Banyak perusahaan Jepang 2025–2026 memakai 勤怠[きんたい] アプリ seperti Jobcan atau King of Time untuk 欠勤[けっきん] (absen), 遅刻[ちこく] (telat), dan 有給[ゆうきゅう] (cuti) dengan persetujuan elektronik tanpa stempel fisik."
      },
      {
        title: "Aturan Telepon Saat Telat atau Sakit",
        body: "Walaupun ada chat atau aplikasi, jika telat mendadak atau sakit sebelum jam mulai shift, tetap telepon atasan langsung sebelum jam kerja dimulai agar jadwal tim bisa segera diatur."
      },
      {
        title: "Istilah Formulir Cuti Jepang",
        body: "有給[ゆうきゅう] 休暇[きゅうか] artinya cuti berbayar, 早退[そうたい] artinya pulang lebih awal, dan 私用[しよう]のため adalah istilah resmi untuk 'keperluan pribadi' sehingga Anda tidak wajib menjelaskan urusan privat secara rinci."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari 明日[あした]の 午後[ごご]、早退[そうたい] しても いいでしょうか adalah?",
        audio: "あしたのごご、そうたいしてもいいでしょうか。",
        options: ["Bolehkah saya pulang lebih awal besok siang?", "Bolehkah saya lembur besok siang?", "Apakah besok siang libur nasional?", "Bolehkah saya makan siang besok?"],
        optionRomajis: ["Bolehkah saya pulang lebih awal besok siang?", "Bolehkah saya lembur besok siang?", "Apakah besok siang libur nasional?", "Bolehkah saya makan siang besok?"],
        answer: 0,
        explain: "早退[そうたい] artinya pulang sebelum jam kerja selesai, dan 〜ても いいでしょうか adalah izin sangat sopan."
      },
      {
        prompt: "Kalimat paling pas untuk izin ke toilet sebentar dari meja kerja adalah?",
        audio: "といれにいってきてもいいですか。",
        options: ["トイレに 行[い]って 来[き]ても いいですか。", "トイレを 掃除[そうじ] しますか。", "トイレは 2階[にかい]ですか。", "トイレで 休[やす]みます。"],
        optionRomajis: ["Toire ni itte kite mo ii desu ka.", "Toire o souji shimasu ka.", "Toire wa nikai desu ka.", "Toire de yasumimasu."],
        answer: 0,
        explain: "行[い]って 来[き]ても いいですか menandakan pergi sebentar dan segera kembali ke pos kerja."
      },
      {
        prompt: "Pada formulir cuti (休暇届[きゅうかとどけ]), jika ingin menulis 'keperluan pribadi' di kolom alasan, kata yang baku adalah?",
        audio: "しようのため。",
        options: ["私用[しよう]のため", "風邪[かぜ]で 遅刻[ちこく]", "電車[でんしゃ]の 遅延[ちえん]", "社員[しゃいん] 番号[ばんごう]"],
        optionRomajis: ["Shiyou no tame", "Kaze de chikoku", "Densha no chien", "Shain bangou"],
        answer: 0,
        explain: "私用[しよう]のため adalah istilah resmi dan sopan untuk menyatakan keperluan pribadi pada formulir cuti."
      },
      {
        prompt: "Lengkapi kalimat alasan sopan: 熱[ねつ]が ある（　）、今日[きょう]は 休[やす]ませて ください。",
        audio: "ねつがあるので、きょうはやすませてください。",
        options: ["のに", "ので", "けど", "でも"],
        optionRomajis: ["noni", "node", "kedo", "demo"],
        answer: 1,
        explain: "〜ので menghubungkan alasan dengan sopan dan objektif di situasi kerja."
      },
      {
        prompt: "Apa arti istilah 有給[ゆうきゅう] 休暇[きゅうか]?",
        audio: "ゆうきゅうきゅうか。",
        options: ["Izin tidak dibayar", "Cuti berbayar (cuti tahunan)", "Shift malam", "Kerja jarak jauh"],
        optionRomajis: ["Izin tidak dibayar", "Cuti berbayar (cuti tahunan)", "Shift malam", "Kerja jarak jauh"],
        answer: 1,
        explain: "有給[ゆうきゅう] berarti gaji tetap dibayar saat mengambil 休暇[きゅうか] (cuti)."
      },
      {
        prompt: "Pertanyaan tepat saat bingung mau menulis apa di suatu kolom formulir adalah?",
        audio: "ここにはなにをかいたらいいですか。",
        options: ["ここには 何[なに]を 書[か]いたら いいですか。", "この 紙[かみ]は いくらですか。", "ペンを 買[か]って ください。", "ハンコは どこで 買[か]えますか。"],
        optionRomajis: ["Koko ni wa nani o kaitara ii desu ka.", "Kono kami wa ikura desu ka.", "Pen o katte kudasai.", "Hanko wa doko de kaemasu ka."],
        answer: 0,
        explain: "何[なに]を 書[か]いたら いいですか dipakai untuk menanyakan isi yang tepat pada kolom formulir."
      }
    ]
  };

  /* =========================================================================
   * BAB 15 — Klinik, MyNa & Aturan Obat (Can-do 52–56)
   * ========================================================================= */
  L[15] = {
    dialogs: [
      {
        title: "マイナ保険[ほけん]証[しょう]で 受付[うけつけ] — Check-in Klinik Modern",
        context: "Nadia melakukan pendaftaran di klinik penyakit dalam memakai kartu マイナ保険[ほけん]証[しょう] dan mengisi kuesioner digital lewat ponsel.",
        note: "Mulai 2024–2026, hampir semua klinik Jepang menerima マイナ保険[ほけん]証[しょう] di mesin pembaca wajah atau PIN di meja resepsionis.",
        lines: [
          { speaker: "受付[うけつけ]", gender: "female", jp: "こんにちは。今日[きょう]は どう されましたか。", romaji: "Konnichiwa. Kyou wa dou saremashita ka.", id: "Halo. Hari ini ada keluhan apa?", audio: "こんにちは。きょうはどうされましたか。" },
          { speaker: "ナディア", gender: "female", jp: "きのうから 頭[あたま]が 痛[いた]くて、熱[ねつ]も あるんです。", romaji: "Kinou kara atama ga itakute, netsu mo aru n desu.", id: "Sejak kemarin kepala saya sakit, dan saya juga demam.", audio: "きのうからあたまがいたくて、ねつもあるんです。" },
          { speaker: "受付[うけつけ]", gender: "female", jp: "分[わ]かりました。マイナ保険[ほけん]証[しょう]を こちらの 機械[きかい]に 置[お]いて ください。", romaji: "Wakarimashita. Maina hokenshou o kochira no kikai ni oite kudasai.", id: "Mengerti. Silakan letakkan kartu MyNa asuransi Anda di mesin ini.", audio: "わかりました。まいなほけんしょうをこちらのきかいにおいてください。" },
          { speaker: "ナディア", gender: "female", jp: "はい、置[お]きました。顔[かお] 認証[にんしょう]ですね。", romaji: "Hai, okimashita. Kao ninshou desu ne.", id: "Sudah saya letakkan. Pakai pengenalan wajah ya.", audio: "はい、おきました。かおにんしょうですね。" },
          { speaker: "受付[うけつけ]", gender: "female", jp: "そうです。終[お]わったら、この QR[きゅーあーる]から 問診票[もんしんひょう]に 入力[にゅうりょく]して お待[ま]ち ください。", romaji: "Sou desu. Owattara, kono QR kara monshinhyou ni nyuuryoku shite omachi kudasai.", id: "Betul. Setelah selesai, silakan isi kuesioner medis lewat QR ini sambil menunggu.", audio: "そうです。おわったら、このきゅーあーるからもんしんひょうににゅうりょくしておまちください。" }
        ]
      },
      {
        title: "熱[ねつ]が あって のどが 痛[いた]いんです — Jelaskan Gejala ke Dokter",
        context: "Bima menjelaskan keluhannya di ruang periksa dokter dengan kalimat gejala yang ringkas dan jelas.",
        note: "Gabungkan dua atau lebih gejala dengan bentuk 〜て: 熱[ねつ]が あって、のどが 痛[いた]くて、せきも 出[で]ます。",
        lines: [
          { speaker: "医者[いしゃ]", gender: "male", jp: "ビマさん、今日[きょう]は どんな 症状[しょうじょう]ですか。", romaji: "Bima-san, kyou wa donna shoujou desu ka.", id: "Bima, hari ini gejalanya seperti apa?", audio: "びまさん、きょうはどんなしょうじょうですか。" },
          { speaker: "ビマ", gender: "male", jp: "熱[ねつ]が あって、のどが 痛[いた]いんです。", romaji: "Netsu ga atte, nodo ga itai n desu.", id: "Saya demam, dan tenggorokan saya sakit.", audio: "ねつがあって、のどがいたいんです。" },
          { speaker: "医者[いしゃ]", gender: "male", jp: "いつからですか。熱[ねつ]は どのぐらい ありますか。", romaji: "Itsu kara desu ka. Netsu wa dono gurai arimasu ka.", id: "Sejak kapan? Demamnya sekitar berapa derajat?", audio: "いつからですか。ねつはどのぐらいありますか。" },
          { speaker: "ビマ", gender: "male", jp: "おとといの 夜[よる]からです。今朝[けさ]は 38度[さんじゅうはちど] 5分[ごぶ] ありました。", romaji: "Ototoi no yoru kara desu. Kesa wa sanjuuhachido gobu arimashita.", id: "Sejak malam kemarin lusa. Tadi pagi 38,5 derajat.", audio: "おとといのよるからです。けさはさんじゅうはちどごぶありました。" },
          { speaker: "医者[いしゃ]", gender: "male", jp: "体[からだ]は だるいですか。お腹[なか]は 大丈夫[だいじょうぶ]ですか。", romaji: "Karada wa darui desu ka. Onaka wa daijoubu desu ka.", id: "Badan terasa lemas? Perutnya tidak apa-apa?", audio: "からだはだるいですか。おなかはだいじょうぶですか。" },
          { speaker: "ビマ", gender: "male", jp: "少[すこ]し だるいですが、お腹[なか]は 痛[いた]く ありません。", romaji: "Sukoshi darui desu ga, onaka wa itaku arimasen.", id: "Sedikit lemas, tetapi perut tidak sakit.", audio: "すこしだるいですが、おなかはいたくありません。" }
        ]
      },
      {
        title: "インフルエンザですね — Pahami Instruksi Dokter",
        context: "Dokter menyampaikan hasil tes cepat kepada Tari beserta instruksi istirahat dan pencegahan penularan.",
        note: "Perhatikan instruksi penting dokter seperti 〜ないで ください (jangan dilakukan) dan 〜ように して ください (usahakan dilakukan).",
        lines: [
          { speaker: "医者[いしゃ]", gender: "female", jp: "検査[けんさ]の 結果[けっか]、インフルエンザA型[えーがた]ですね。", romaji: "Kensa no kekka, infuruenza Ee-gata desu ne.", id: "Dari hasil pemeriksaan, ini influenza tipe A.", audio: "けんさのけっか、いんふるえんざえーがたですね。" },
          { speaker: "タリ", gender: "female", jp: "そうですか。会社[かいしゃ]は いつから 行[い]っても いいですか。", romaji: "Sou desu ka. Kaisha wa itsu kara itte mo ii desu ka.", id: "Begitu ya. Kapan saya boleh mulai masuk kantor lagi?", audio: "そうですか。かいしゃはいつからいってもいいですか。" },
          { speaker: "医者[いしゃ]", gender: "female", jp: "5日間[いつかかん]ぐらいは 無理[むり]を しないで、家[いえ]で ゆっくり 休[やす]んで ください。", romaji: "Itsukakan gurai wa muri o shinaide, ie de yukkuri yasunde kudasai.", id: "Selama sekitar 5 hari jangan memaksakan diri, istirahat tenang di rumah ya.", audio: "いつかかんぐらいはむりをしないで、いえでゆっくりやすんでください。" },
          { speaker: "タリ", gender: "female", jp: "分[わ]かりました。食事[しょくじ]は どう したら いいですか。", romaji: "Wakarimashita. Shokuji wa dou shitara ii desu ka.", id: "Mengerti. Untuk makan sebaiknya bagaimana?", audio: "わかりました。しょくじはどうしたらいいですか。" },
          { speaker: "医者[いしゃ]", gender: "female", jp: "消化[しょうか]が いい ものを 食[た]べて、水分[すいぶん]を たくさん 取[と]る ように して ください。", romaji: "Shouka ga ii mono o tabete, suibun o takusan toru you ni shite kudasai.", id: "Makanlah yang mudah dicerna, dan usahakan banyak minum cairan.", audio: "しょうかがいいものをたべて、すいぶんをたくさんとるようにしてください。" }
        ]
      },
      {
        title: "問診票[もんしんひょう]の 入力[にゅうりょく] — Isi Kuesioner Medis Digital",
        context: "Arif bertanya kepada perawat tentang arti istilah medis saat mengisi kuesioner digital di tablet klinik.",
        note: "Istilah umum di 問診票[もんしんひょう]: アレルギー (alergi), 持病[じびょう] (penyakit bawaan), 服用中[ふくようちゅう]の 薬[くすり] (obat yang sedang diminum).",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "すみません。この 問診票[もんしんひょう]の 質問[しつもん]が 少[すこ]し 分[わ]からないんですが…", romaji: "Sumimasen. Kono monshinhyou no shitsumon ga sukoshi wakaranai n desu ga...", id: "Maaf. Saya agak kurang paham pertanyaan di kuesioner medis ini...", audio: "すみません。このもんしんひょうのしつもんがすこしわからないんですが…" },
          { speaker: "看護師[かんごし]", gender: "female", jp: "どちらですか。いっしょに 見[み]ましょう。", romaji: "Dochira desu ka. Issho ni mimashou.", id: "Bagian yang mana? Mari kita lihat bersama.", audio: "どちらですか。いっしょにみましょう。" },
          { speaker: "アリフ", gender: "male", jp: "『薬[くすり]の アレルギー』と『今[いま] 飲[の]んで いる 薬[くすり]』です。", romaji: "'Kusuri no arerugii' to 'ima nonde iru kusuri' desu.", id: "Bagian 'alergi obat' dan 'obat yang sedang diminum'.", audio: "くすりのあれるぎー、と、いまのんでいるくすり、です。" },
          { speaker: "看護師[かんごし]", gender: "female", jp: "薬[くすり]を 飲[の]んで かゆくなったり した ことは ありますか。", romaji: "Kusuri o nonde kayuku nattari shita koto wa arimasu ka.", id: "Apakah pernah gatal atau bereaksi setelah minum obat tertentu?", audio: "くすりをのんでかゆくなったりしたことはありますか。" },
          { speaker: "アリフ", gender: "male", jp: "いいえ、ありません。毎日[まいにち] 飲[の]んで いる 薬[くすり]も ないです。", romaji: "Iie, arimasen. Mainichi nonde iru kusuri mo nai desu.", id: "Tidak ada. Obat rutin harian juga tidak ada.", audio: "いいえ、ありません。まいにちのんでいるくすりもないです。" },
          { speaker: "看護師[かんごし]", gender: "female", jp: "じゃあ、両方[りょうほう]『なし』を タップして『送信[そうしん]』を 押[お]して ください。", romaji: "Jaa, ryouhou 'nashi' o tappu shite 'soushin' o oshite kudasai.", id: "Kalau begitu, ketuk 'tidak ada' untuk keduanya lalu tekan 'kirim'.", audio: "じゃあ、りょうほう、なし、をたっぷして、そうしん、をおしてください。" }
        ]
      },
      {
        title: "熱[ねつ]を 下[さ]げる お薬[くすり]です — Penjelasan Apoteker",
        context: "Rani menebus resep di apotek terdekat dan mendengarkan penjelasan apoteker mengenai fungsi dan efek samping obat.",
        note: "Di Jepang, resep (処方箋[しょほうせん]) biasanya ditebus di apotek terpisah (調剤[ちょうざい] 薬局[やっきょく]) dan bisa dikirim lebih dulu lewat aplikasi.",
        lines: [
          { speaker: "薬剤師[やくざいし]", gender: "female", jp: "お 待[ま]たせ しました。お薬[くすり]を 2種類[にしゅるい] 出[だ]しますね。", romaji: "O-matase shimashita. O-kusuri o nishurui dashimasu ne.", id: "Terima kasih sudah menunggu. Saya berikan 2 jenis obat ya.", audio: "おまたせしました。おくすりをにしゅるいだしますね。" },
          { speaker: "ラニ", gender: "female", jp: "はい。こちらは いつ 飲[の]みますか。", romaji: "Hai. Kochira wa itsu nomimasu ka.", id: "Baik. Yang ini diminum kapan?", audio: "はい。こちらはいつのみますか。" },
          { speaker: "薬剤師[やくざいし]", gender: "female", jp: "白[しろ]い 方[ほう]は 1日[いちにち] 3回[さんかい]、毎食後[まいしょくご]に 1錠[いちじょう] 飲[の]んで ください。", romaji: "Shiroi hou wa ichinichi sankai, maishokugo ni ichijou nonde kudasai.", id: "Yang putih diminum 3 kali sehari, 1 tablet setiap selesai makan.", audio: "しろいほうはいちにちさんかい、まいしょくごにいちじょうのんでください。" },
          { speaker: "ラニ", gender: "female", jp: "黄色[きいろ]い 方[ほう]は 何[なん]の 薬[くすり]ですか。", romaji: "Kiiroi hou wa nan no kusuri desu ka.", id: "Yang kuning itu obat untuk apa?", audio: "きいろいほうはなんのくすりですか。" },
          { speaker: "薬剤師[やくざいし]", gender: "female", jp: "熱[ねつ]を 下[さ]げる お薬[くすり]です。38度[さんじゅうはちど] 以上[いじょう]の ときだけ 飲[の]んで ください。眠[ねむ]く なるので 運転[うんてん]は しないで ください。", romaji: "Netsu o sageru o-kusuri desu. Sanjuuhachido ijou no toki dake nonde kudasai. Nemuku naru node unten wa shinaide kudasai.", id: "Ini obat penurun panas. Minum hanya saat demam 38 derajat ke atas. Karena bisa mengantuk, jangan menyetir ya.", audio: "ねつをさげるおくすりです。さんじゅうはちどいじょうのときだけのんでください。ねむくなるのでうんてんはしないでください。" }
        ]
      },
      {
        title: "薬[くすり]の 説明[せつめい] — Baca Aturan & お薬[くすり]手帳[てちょう]",
        context: "Dimas mengecek kembali kertas aturan pakai obat dan mencatatnya ke aplikasi buku obat digital bersama さくら.",
        note: "Pahami singkatan aturan minum di kantong obat: 食前[しょくぜん] (sebelum makan), 食後[しょくご] (sesudah makan), 寝[ね]る 前[まえ] (sebelum tidur).",
        lines: [
          { speaker: "ディマス", gender: "male", jp: "この 薬袋[やくたい]、『食後[しょくご] 30分[さんじゅっぷん] 以内[いない]』と 書[か]いて ありますね。", romaji: "Kono yakutai, 'shokugo sanjuppun inai' to kaite arimasu ne.", id: "Di kantong obat ini tertulis 'maksimal 30 menit sesudah makan' ya.", audio: "このやくたい、しょくごさんじゅっぷんいない、とかいてありますね。" },
          { speaker: "さくら", gender: "female", jp: "はい。ご飯[はん]を 食[た]べて すぐ 飲[の]めば 大丈夫[だいじょうぶ]ですよ。", romaji: "Hai. Gohan o tabete sugu nomeba daijoubu desu yo.", id: "Iya. Diminum segera setelah makan tidak apa-apa kok.", audio: "はい。ごはんをたべてすぐのめばだいじょうぶですよ。" },
          { speaker: "ディマス", gender: "male", jp: "1回[いっかい] 2錠[にじょう]、5日分[いつかぶん]ですね。お水[みず]で 飲[の]みます。", romaji: "Ikkai nijou, itsukabun desu ne. O-mizu de nomimasu.", id: "Sekali minum 2 tablet, untuk 5 hari ya. Diminum dengan air putih.", audio: "いっかいにじょう、いつかぶんですね。おみずでのみます。" },
          { speaker: "さくら", gender: "female", jp: "そうだ、薬局[やっきょく]の QR[きゅーあーる]で お薬[くすり]手帳[てちょう] アプリに 登録[とうろく]しましたか。", romaji: "Sou da, yakkyoku no QR de o-kusuri techou apuri ni touroku shimashita ka.", id: "Oh iya, sudah daftarkan lewat QR apotek ke aplikasi buku obat (okusuri techou)?", audio: "そうだ、やっきょくのきゅーあーるでおくすりてちょうあぷりにとうろくしましたか。" },
          { speaker: "ディマス", gender: "male", jp: "はい！これなら なくさないし、次[つぎ]の 病院[びょういん]でも すぐ 見[み]せられますね。", romaji: "Hai! Kore nara nakusanai shi, tsugi no byouin de mo sugu miseraremasu ne.", id: "Sudah! Dengan ini tidak mudah hilang, dan bisa langsung ditunjukkan di kunjungan klinik berikutnya.", audio: "はい！これならなくさないし、つぎのびょういんでもすぐみせられますね。" }
        ]
      }
    ],
    cards: [
      { title: "Check-in MyNa Asuransi", jp: "マイナ保険[ほけん]証[しょう]を 機械[きかい]に 置[お]いて ください。", romaji: "Maina hokenshou o kikai ni oite kudasai.", id: "Silakan letakkan kartu MyNa asuransi di mesin.", audio: "まいなほけんしょうをきかいにおいてください。" },
      { title: "Jelaskan Gejala", jp: "熱[ねつ]が あって、のどが 痛[いた]いんです。", romaji: "Netsu ga atte, nodo ga itai n desu.", id: "Saya demam, dan tenggorokan saya sakit.", audio: "ねつがあって、のどがいたいんです。" },
      { title: "Dosis Minum Obat", jp: "1日[いちにち] 3回[さんかい]、食後[しょくご]に 1錠[いちじょう] 飲[の]んで ください。", romaji: "Ichinichi sankai, shokugo ni ichijou nonde kudasai.", id: "Minum 3 kali sehari, 1 tablet sesudah makan.", audio: "いちにちさんかい、しょくごにいちじょうのんでください。" },
      { title: "Peringatan Efek Samping", jp: "眠[ねむ]く なるので、車[くるま]の 運転[うんてん]は しないで ください。", romaji: "Nemuku naru node, kuruma no unten wa shinaide kudasai.", id: "Karena menyebabkan kantuk, jangan menyetir mobil.", audio: "ねむくなるので、くるまのうんてんはしないでください。" }
    ],
    grammar: [
      {
        title: "〜が あって、〜んです (Gabungkan Gejala)",
        pattern: "症状[しょうじょう]1 + て、症状[しょうじょう]2 + んです",
        explain: "Memudahkan pasien menjelaskan beberapa gejala sekaligus kepada dokter atau resepsionis klinik.",
        examples: [
          { jp: "頭[あたま]が 痛[いた]くて、吐[は]き気[け]も します。", romaji: "Atama ga itakute, hakike mo shimasu.", id: "Kepala saya sakit, dan saya juga merasa mual." },
          { jp: "せきが 出[で]て、声[こえ]が 出[で]にくいんです。", romaji: "Seki ga dete, koe ga denikui n desu.", id: "Saya batuk, dan suara agak susah keluar." }
        ]
      },
      {
        title: "1日[いちにち] 〜回[かい] / 1回[いっかい] 〜錠[じょう]",
        pattern: "期間[きかん] + 回数[かいすう] + タイミング + 量[りょう]",
        explain: "Pola baku untuk membaca maupun memahami dosis obat di Jepang.",
        examples: [
          { jp: "1日[いちにち] 2回[にかい]、朝[あさ]と 夜[よる]に 飲[の]みます。", romaji: "Ichinichi nikai, asa to yoru ni nomimasu.", id: "Diminum 2 kali sehari, pagi dan malam." },
          { jp: "1回[いっかい] 1袋[ひとふくろ]を 水[みず]で 飲[の]んで ください。", romaji: "Ikkai hitofukuro o mizu de nonde kudasai.", id: "Minum 1 bungkus setiap kali dengan air." }
        ]
      },
      {
        title: "V-ないで ください (Larangan Dokter/Apoteker)",
        pattern: "V-ない + で ください",
        explain: "Menyatakan hal yang tidak boleh dilakukan saat sakit atau selama mengonsumsi obat.",
        examples: [
          { jp: "お 風呂[ふろ]に 入[はい]らないで ください。", romaji: "O-furo ni hairanaide kudasai.", id: "Tolong jangan mandi berendam dulu." },
          { jp: "お酒[さけ]は 飲[の]まないで ください。", romaji: "O-sake wa nomanaide kudasai.", id: "Tolong jangan minum alkohol." }
        ]
      },
      {
        title: "〜と 眠[ねむ]く なります (Efek Samping Obat)",
        pattern: "条件[じょうけん] + と + 変化[へんか]",
        explain: "Menjelaskan reaksi tubuh yang pasti atau sering muncul setelah meminum obat tertentu.",
        examples: [
          { jp: "この 薬[くすり]を 飲[の]むと 眠[ねむ]く なります。", romaji: "Kono kusuri o nomu to nemuku narimasu.", id: "Kalau minum obat ini akan terasa mengantuk." },
          { jp: "冷[つめ]たい ものを 飲[の]むと 痛[いた]く なります。", romaji: "Tsumetai mono o nomu to itaku narimasu.", id: "Kalau minum yang dingin akan terasa sakit." }
        ]
      }
    ],
    tips: [
      {
        title: "マイナ保険[ほけん]証[しょう] di Klinik Jepang 2025–2026",
        body: "Jepang telah beralih ke マイナ保険[ほけん]証[しょう] (kartu My Number terintegrasi asuransi kesehatan). Di resepsionis, cukup letakkan kartu di pembaca dan lakukan verifikasi wajah (顔[かお]認証[にんしょう]) atau PIN[ぴん] 4桁[よんけた]."
      },
      {
        title: "Digital 問診票[もんしんひょう] & アプリ お薬[くすり]手帳[てちょう]",
        body: "Banyak klinik menyediakan kuesioner medis (問診票[もんしんひょう]) lewat QR[きゅーあーる] agar pasien asing bisa menerjemahkan di ponsel. Di apotek, pindai QR[きゅーあーる] resep ke aplikasi お薬[くすり]手帳[てちょう] untuk menyimpan riwayat obat."
      },
      {
        title: "Arti Istilah Penting pada Kantong Obat",
        body: "食前[しょくぜん] = 30 menit sebelum makan, 食後[しょくご] = dalam 30 menit sesudah makan, 就寝前[しゅうしんまえ] = sebelum tidur, dan 頓服[とんぷく] = diminum hanya saat gejala muncul (misal demam tinggi/nyeri)."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari aturan obat 1日[いちにち] 3回[さんかい] 毎食後[まいしょくご] 1錠[いちじょう] adalah?",
        audio: "いちにちさんかい、まいしょくごいちじょう。",
        options: ["3 kali sehari, 1 tablet setiap sesudah makan.", "1 kali sehari, 3 tablet sebelum tidur.", "3 hari sekali, 1 tablet sebelum makan.", "3 kali sehari, 3 tablet sebelum makan."],
        optionRomajis: ["3 kali sehari, 1 tablet setiap sesudah makan.", "1 kali sehari, 3 tablet sebelum tidur.", "3 hari sekali, 1 tablet sebelum makan.", "3 kali sehari, 3 tablet sebelum makan."],
        answer: 0,
        explain: "1日[いちにち] 3回[さんかい] = 3x sehari, 毎食後[まいしょくご] = tiap sesudah makan, 1錠[いちじょう] = 1 tablet."
      },
      {
        prompt: "Di klinik, apa itu 問診票[もんしんひょう]?",
        audio: "もんしんひょう。",
        options: ["Kuitansi pembayaran obat", "Formulir kuesioner gejala & riwayat medis", "Kartu antrean apotek", "Jadwal vaksin tahunan"],
        optionRomajis: ["Kuitansi pembayaran obat", "Formulir kuesioner gejala & riwayat medis", "Kartu antrean apotek", "Jadwal vaksin tahunan"],
        answer: 1,
        explain: "問診票[もんしんひょう] adalah kuesioner medis yang diisi sebelum masuk ruang periksa dokter."
      },
      {
        prompt: "Dokter berkata: 熱[ねつ]を 下[さ]げる お薬[くすり]です。眠[ねむ]く なるので 運転[うんてん]は しないで ください。Maksudnya?",
        audio: "ねつをさげるおくすりです。ねむくなるのでうんてんはしないでください。",
        options: ["Obat sakit perut; jangan olahraga.", "Obat penurun demam; jangan menyetir karena mengantuk.", "Obat batuk; minum dengan susu.", "Obat alergi; wajib diminum pagi hari."],
        optionRomajis: ["Obat sakit perut; jangan olahraga.", "Obat penurun demam; jangan menyetir karena mengantuk.", "Obat batuk; minum dengan susu.", "Obat alergi; wajib diminum pagi hari."],
        answer: 1,
        explain: "熱[ねつ]を 下[さ]げる = menurunkan demam; 眠[ねむ]く なる = menjadi mengantuk; 運転[うんてん] = menyetir."
      },
      {
        prompt: "Istilah pada kantong obat yang artinya 'minum sebelum makan' adalah?",
        audio: "しょくぜん。",
        options: ["食後[しょくご]", "食前[しょくぜん]", "毎食[まいしょく]", "頓服[とんぷく]"],
        optionRomajis: ["shokugo", "shokuzen", "maishoku", "tonpuku"],
        answer: 1,
        explain: "前[ぜん] berarti sebelum (食前[しょくぜん]), sedangkan 後[ご] berarti sesudah (食後[しょくご])."
      },
      {
        prompt: "Cara alami mengatakan 'Saya demam dan tenggorokan sakit' adalah?",
        audio: "ねつがあって、のどがいたいんです。",
        options: ["熱[ねつ]が あって、のどが 痛[いた]いんです。", "熱[ねつ]を 買[か]って、のどが 広[ひろ]いんです。", "熱[ねつ]が 終[お]わって、のどが 暑[あつ]いんです。", "熱[ねつ]を 飲[の]んで、のどが 眠[ねむ]いんです。"],
        optionRomajis: ["Netsu ga atte, nodo ga itai n desu.", "Netsu o katte, nodo ga hiroi n desu.", "Netsu ga owatte, nodo ga atsui n desu.", "Netsu o nonde, nodo ga nemui n desu."],
        answer: 0,
        explain: "熱[ねつ]が ある (demam) digabung dengan bentuk 〜て menjadi 熱[ねつ]が あって、のどが 痛[いた]いんです."
      },
      {
        prompt: "Kartu asuransi kesehatan terintegrasi dengan My Number yang dipakai di klinik Jepang saat ini disebut?",
        audio: "まいなほけんしょう。",
        options: ["マイナ保険[ほけん]証[しょう]", "診察券[しんさつけん]", "社員証[しゃいんしょう]", "在留[ざいりゅう]カード"],
        optionRomajis: ["Maina hokenshou", "Shinsatsuken", "Shainshou", "Zairyuu kaado"],
        answer: 0,
        explain: "マイナ保険[ほけん]証[しょう] adalah kartu My Number yang telah ditautkan sebagai kartu asuransi kesehatan resmi."
      }
    ]
  };

  /* =========================================================================
   * BAB 16 — Menjaga Kesehatan & Pencegahan (Can-do 57–60)
   * ========================================================================= */
  L[16] = {
    dialogs: [
      {
        title: "具合[ぐあい]が 悪[わる]そうですね — Saran Saat Kurang Enak Badan",
        context: "みほ melihat Dimas tampak pucat di kantor dan memberinya saran sederhana supaya kondisi cepat pulih.",
        note: "Pola 〜た ほうが いいですよ cocok untuk memberi saran kesehatan yang ramah kepada rekan.",
        lines: [
          { speaker: "みほ", gender: "female", jp: "ディマスさん、顔色[かおいろ]が 白[しろ]いですね。具合[ぐあい]が 悪[わる]そうですね。", romaji: "Dimasu-san, kaoiro ga shiroi desu ne. Guai ga warusou desu ne.", id: "Dimas, wajahmu pucat ya. Kelihatannya kurang enak badan.", audio: "でぃますさん、かおいろがしろいですね。ぐあいがわるそうですね。" },
          { speaker: "ディマス", gender: "male", jp: "ええ、きのう よく 寝[ね]られなくて、ちょっと 頭痛[ずつう]が します。", romaji: "Ee, kinou yoku nerarenakute, chotto zutsuu ga shimasu.", id: "Iya, kemarin tidak bisa tidur nyenyak, agak sakit kepala.", audio: "ええ、きのうよくねられなくて、ちょっとずつうがします。" },
          { speaker: "みほ", gender: "female", jp: "無理[むり] しないで、温[あたた]かい お湯[ゆ]や お茶[ちゃ]を 飲[の]んだ ほうが いいですよ。", romaji: "Muri shinaide, atatakai oyu ya ocha o nonda hou ga ii desu yo.", id: "Jangan dipaksakan, sebaiknya minum air hangat atau teh hangat ya.", audio: "むりしないで、あたたかいおゆやおちゃをのんだほうがいいですよ。" },
          { speaker: "ディマス", gender: "male", jp: "そうですね。昼休[ひるやす]みに 休憩室[きゅうけいしつ]で 少[すこ]し 休[やす]みます。", romaji: "Sou desu ne. Hiruyasumi ni kyuukeishitsu de sukoshi yasumimasu.", id: "Betul juga. Pas istirahat siang nanti saya mau istirahat sebentar di ruang santai.", audio: "そうですね。ひるやすみにきゅうけいしつですこしやすみます。" },
          { speaker: "みほ", gender: "female", jp: "それが いいですね。冷房[れいぼう]が 寒[さむ]いので、上着[うわぎ]も 着[き]て ください。", romaji: "Sore ga ii desu ne. Reibou ga samui node, uwagi mo kite kudasai.", id: "Bagus sekali. AC-nya dingin, jadi pakai jaket juga ya.", audio: "それがいいですね。れいぼうがさむいので、うわぎもきてください。" }
        ]
      },
      {
        title: "目[め]が 疲[つか]れて 肩[かた]も 凝[こ]ります — Keluhan Kerja Komputer",
        context: "あやか dan Bima saling bertukar tips mengatasi mata lelah dan bahu kaku saat bekerja seharian di depan monitor.",
        note: "Untuk menyebutkan terlalu banyak melakukan sesuatu, pakai bentuk 〜すぎます (見[み]すぎます, 座[すわ]りすぎます).",
        lines: [
          { speaker: "あやか", gender: "female", jp: "リモート ワークが 多[おお]くて、最近[さいきん] 目[め]が とても 疲[つか]れるんです。", romaji: "Rimooto waaku ga ookute, saikin me ga totemo tsukareru n desu.", id: "Karena sering kerja jarak jauh, belakangan mata saya lelah sekali.", audio: "りもーとわーくがおおくて、さいきんめがとてもつかれるんです。" },
          { speaker: "ビマ", gender: "male", jp: "画面[がめん]を 見[み]すぎなのかも しれませんね。肩[かた]も 凝[こ]りませんか。", romaji: "Gamen o misugi na no kamo shiremasen ne. Kata mo korimasen ka.", id: "Mungkin karena terlalu lama menatap layar ya. Bahu tidak ikut kaku?", audio: "がめんをみすぎなのかもしれませんね。かたもこりませんか。" },
          { speaker: "あやか", gender: "female", jp: "そうなんです！夕方[ゆうがた]に なると すごく 重[おも]いです。", romaji: "Sou nan desu! Yuugata ni naru to sugoku omoi desu.", id: "Betul sekali! Menjelang sore terasa berat banget.", audio: "そうなんです！ゆうがたになるとすごくおもいです。" },
          { speaker: "ビマ", gender: "male", jp: "僕[ぼく]は 1時間[いちじかん]ごとに 立[た]って、ストレッチを する ように して います。", romaji: "Boku wa ichijikan goto ni tatte, sutoretchi o suru you ni shite imasu.", id: "Saya membiasakan berdiri setiap 1 jam sekali untuk peregangan.", audio: "ぼくはいちじかんごとにたって、すとれっちをするようにしています。" },
          { speaker: "あやか", gender: "female", jp: "いいですね！私[わたし]も タイマーを 置[お]いて やって みます。", romaji: "Ii desu ne! Watashi mo taimaa o oite yatte mimasu.", id: "Bagus sekali! Saya juga mau pasang timer dan coba ah.", audio: "いいですね！わたしもたいまーをおいてやってみます。" }
        ]
      },
      {
        title: "食[た]べすぎないように して います — Kebiasaan Sehat",
        context: "Rani dan けんじ bercerita soal kebiasaan sehari-hari yang mereka jaga supaya tetap bugar.",
        note: "Pola 〜ように して います menyatakan kebiasaan positif yang disadari dan dijaga terus-menerus, sedangkan 〜ないように して います untuk hal yang dihindari.",
        lines: [
          { speaker: "けんじ", gender: "male", jp: "ラニさんは いつも 元気[げんき]ですね。健康[けんこう]の ために 何[なに]か して いますか。", romaji: "Rani-san wa itsumo genki desu ne. Kenkou no tame ni nani ka shite imasu ka.", id: "Rani selalu tampak bugar ya. Ada yang dilakukan demi kesehatan?", audio: "らにさんはいつもげんきですね。けんこうのためになにかしていますか。" },
          { speaker: "ラニ", gender: "female", jp: "そうですね、夜[よる]は 遅[おそ]い 時間[じかん]に 食[た]べすぎないように して います。", romaji: "Sou desu ne, yoru wa osoi jikan ni tabesuginai you ni shite imasu.", id: "Hmm, malam hari saya berusaha tidak makan berlebihan di jam larut.", audio: "そうですね、よるはおそいじかんにたべすぎないようにしています。" },
          { speaker: "けんじ", gender: "male", jp: "えらいですね！私[わたし]も 甘[あま]い 飲[の]み物[もの]を 控[ひか]えて います。", romaji: "Erai desu ne! Watashi mo amai nomimono o hikaete imasu.", id: "Hebat ya! Saya juga sedang membatasi minuman manis.", audio: "えらいですね！わたしもあまいのみものをひかえています。" },
          { speaker: "ラニ", gender: "female", jp: "あと、なるべく 夜[よる] 11時[じゅういちじ] 前[まえ]に 寝[ね]る ように して います。", romaji: "Ato, narubeku yoru juuichiji mae ni neru you ni shite imasu.", id: "Lalu, sebisa mungkin saya usahakan tidur sebelum jam 11 malam.", audio: "あと、なるべくよるじゅういちじまえにねるようにしています。" },
          { speaker: "けんじ", gender: "male", jp: "睡眠[すいみん]は 大切[たいせつ]ですね。私[わたし]も 今日[きょう]から 早[はや]く 寝[ね]て みようと 思[おも]います。", romaji: "Suimin wa taisetsu desu ne. Watashi mo kyou kara hayaku nete miyou to omoimasu.", id: "Tidur memang penting ya. Saya juga mau coba tidur lebih awal mulai hari ini.", audio: "すいみんはたいせつですね。わたしもきょうからはやくねてみようとおもいます。" }
        ]
      },
      {
        title: "毎日[まいにち] 8千歩[はっせんぽ] 歩[ある]く ように して います — Smartwatch & Aplikasi",
        context: "Tari dan ゆうた membandingkan catatan langkah harian serta skor tidur dari aplikasi ponsel.",
        note: "Untuk membicarakan target kesehatan dengan satuan, gunakan pola 毎日[まいにち] + target + ように して います.",
        lines: [
          { speaker: "タリ", gender: "female", jp: "ゆうたさん、いい スマートウォッチですね。健康[けんこう] 管理[かんり]に 使[つか]って いますか。", romaji: "Yuuta-san, ii sumaato wotchi desu ne. Kenkou kanri ni tsukatte imasu ka.", id: "Yuuta, smartwatch-nya bagus ya. Dipakai untuk memantau kesehatan?", audio: "ゆうたさん、いいすまーとうぉっちですね。けんこうかんりにつかっていますか。" },
          { speaker: "ゆうた", gender: "male", jp: "はい！毎日[まいにち] 8千歩[はっせんぽ] 歩[ある]く ように して います。", romaji: "Hai! Mainichi hassenpo aruku you ni shite imasu.", id: "Iya! Setiap hari saya usahakan berjalan 8.000 langkah.", audio: "はい！まいにちはっせんぽあるくようにしています。" },
          { speaker: "タリ", gender: "female", jp: "すごい！エスカレーターじゃなくて 階段[かいだん]を 使[つか]いますか。", romaji: "Sugoi! Esukareetaa ja nakute kaidan o tsukaimasu ka.", id: "Keren! Pakai tangga daripada eskalator?", audio: "すごい！えすかれーたーじゃなくてかいだんをつかいますか。" },
          { speaker: "ゆうた", gender: "male", jp: "はい、駅[えき]では 階段[かいだん]を 選[えら]びます。睡眠[すいみん] 時間[じかん]も アプリで 見[み]られるんですよ。", romaji: "Hai, eki de wa kaidan o erabimasu. Suimin jikan mo apuri de mirareru n desu yo.", id: "Iya, di stasiun saya pilih tangga. Durasi tidur juga bisa dilihat di aplikasi.", audio: "はい、えきではかいだんをえらびます。すいみんじかんもあぷりでみられるんですよ。" },
          { speaker: "タリ", gender: "female", jp: "分[わ]かりやすいですね。ゲーム みたいで 続[つづ]けやすそうです。", romaji: "Wakariyasui desu ne. Geemu mitai de tsuzukeyasusou desu.", id: "Mudah dipahami ya. Seperti main game jadi terasa gampang diteruskan.", audio: "わかりやすいですね。げーむみたいでつづけやすそうです。" }
        ]
      },
      {
        title: "食中毒[しょくちゅうどく]が 増[ふ]えて います — Berita Wabah & Pencegahan",
        context: "Nadia dan さくら membahas berita TV tentang meningkatnya keracunan makanan saat musim hujan dan panas.",
        note: "Saat membaca/menonton berita penyakit, tangkap 3 unsur utama: nama penyakit (病名[びょうめい]), gejala (症状[しょうじょう]), dan cara pencegahan (予防法[よぼうほう]).",
        lines: [
          { speaker: "ナディア", gender: "female", jp: "さくらさん、今朝[けさ]の ニュースで 食中毒[しょくちゅうどく]が 増[ふ]えて いるって 言[い]って いましたね。", romaji: "Sakura-san, kesa no nyuusu de shokuchuudoku ga fuete iru tte itte imashita ne.", id: "Sakura, di berita tadi pagi dibilang kasus keracunan makanan sedang meningkat ya.", audio: "さくらさん、けさのにゅーすでしょくちゅうどくがふえているっていっていましたね。" },
          { speaker: "さくら", gender: "female", jp: "そうなんですよ。湿度[しつど]が 高[たか]い 季節[きせつ]は 気[き]を つけないと いけませんね。", romaji: "Sou nan desu yo. Shitsudo ga takai kisetsu wa ki o tsukenai to ikemasen ne.", id: "Betul sekali. Musim yang lembap harus ekstra hati-hati ya.", audio: "そうなんですよ。しつどがたかいきせつはきをつけないといけませんね。" },
          { speaker: "ナディア", gender: "female", jp: "お腹[なか]が 痛[いた]く なったり、熱[ねつ]が 出[で]たり する そうですね。", romaji: "Onaka ga itaku nattari, netsu ga detari suru sou desu ne.", id: "Katanya bisa bikin sakit perut dan demam ya.", audio: "おなかがいたくなったり、ねつがでたりするそうですね。" },
          { speaker: "さくら", gender: "female", jp: "予防[よぼう]には、調理[ちょうり] 前[まえ]に しっかり 手[て]を 洗[あら]って、肉[にく]を よく 焼[や]く ことが 大事[だいじ]ですよ。", romaji: "Yobou ni wa, chouri mae ni shikkari te o aratte, niku o yoku yaku koto ga daiji desu yo.", id: "Untuk mencegahnya, penting mencuci tangan bersih sebelum masak dan memasak daging sampai matang.", audio: "よぼうには、ちょうりまえにしっかりてをあらって、にくをよくやくことがだいじですよ。" },
          { speaker: "ナディア", gender: "female", jp: "お 弁当[べんとう]も 涼[すず]しい 場所[ばしょ]に 置[お]く ように します！", romaji: "O-bentou mo suzushii basho ni oku you ni shimasu!", id: "Bekal makanan juga akan saya usahakan ditaruh di tempat sejuk!", audio: "おべんとうもすずしいばしょにおくようにします！" }
        ]
      },
      {
        title: "熱中症[ねっちゅうしょう] 予防[よぼう]の ポスター — Baca Poster Kesehatan",
        context: "Arif dan Pak 田中[たなか] melihat poster pencegahan sengatan panas (熱中症[ねっちゅうしょう]) yang dipasang di papan pengumuman kantor.",
        note: "Peringatan cuaca panas di Jepang (熱中症[ねっちゅうしょう] 警戒[けいかい] アラート) biasanya disiarkan lewat aplikasi berita dan poster fasilitas umum.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "田中[たなか]さん、ここにある ポスター、『熱中症[ねっちゅうしょう]に 気[き]を つけて』と 書[か]いて ありますね。", romaji: "Tanaka-san, koko ni aru posutaa, 'necchuushou ni ki o tsukete' to kaite arimasu ne.", id: "Pak Tanaka, poster di sini bertuliskan 'waspada heatstroke' ya.", audio: "たなかさん、ここにあるぽすたー、ねっちゅうしょうにきをつけて、とかいてありますね。" },
          { speaker: "田中[たなか]", gender: "male", jp: "ええ、今年[ことし]の 夏[なつ]は とても 暑[あつ]いので、外[そと]に 出[で]る ときは 要注意[ようちゅうい]ですよ。", romaji: "Ee, kotoshi no natsu wa totemo atsui node, soto ni deru toki wa youchuui desu yo.", id: "Iya, musim panas tahun ini panas sekali, jadi saat keluar ruangan harus ekstra waspada.", audio: "ええ、ことしのなつはとてもあついので、そとにでるときはようちゅういですよ。" },
          { speaker: "アリフ", gender: "male", jp: "のどが 渇[かわ]く 前[まえ]に、こまめに 水[みず]や 塩分[えんぶん]を 取[と]って くださいと あります。", romaji: "Nodo ga kawaku mae ni, komame ni mizu ya enbun o totte kudasai to arimasu.", id: "Tertulis agar rutin minum air dan asupan garam sebelum merasa haus.", audio: "のどがかわくまえに、こまめにみずやえんぶんをとってくださいとあります。" },
          { speaker: "田中[たなか]", gender: "male", jp: "エアコンも 我慢[がまん] しないで 使[つか]って くださいね。電気代[でんきだい]より 体[からだ]が 大事[だいじ]です。", romaji: "Eakon mo gaman shinaide tsukatte kudasai ne. Denkidai yori karada ga daiji desu.", id: "Jangan menahan diri menyalakan AC juga ya. Kesehatan lebih penting daripada tagihan listrik.", audio: "えあこんもがまんしないでつかってくださいね。でんきだいよりからだがだいじです。" },
          { speaker: "アリフ", gender: "male", jp: "はい、今日[きょう]から 水筒[すいとう]を 持[も]ち歩[ある]く ように します。", romaji: "Hai, kyou kara suitou o mochiaruku you ni shimasu.", id: "Baik, mulai hari ini saya akan selalu membawa botol minum.", audio: "はい、きょうからすいとうをもちあるくようにします。" }
        ]
      }
    ],
    cards: [
      { title: "Saran Saat Kurang Sehat", jp: "温[あたた]かい ものを 飲[の]んで、早[はや]く 寝[ね]た ほうが いいですよ。", romaji: "Atatakai mono o nonde, hayaku neta hou ga ii desu yo.", id: "Sebaiknya minum yang hangat dan tidur lebih awal ya.", audio: "あたたかいものをのんで、はやくねたほうがいいですよ。" },
      { title: "Hindari Kebiasaan Buruk", jp: "夜[よる]は 食[た]べすぎないように して います。", romaji: "Yoru wa tabesuginai you ni shite imasu.", id: "Malam hari saya berusaha tidak makan berlebihan.", audio: "よるはたべすぎないようにしています。" },
      { title: "Target Kebiasaan Sehat", jp: "毎日[まいにち] 30分[さんじゅっぷん] 歩[ある]く ように して います。", romaji: "Mainichi sanjuppun aruku you ni shite imasu.", id: "Setiap hari saya usahakan berjalan kaki 30 menit.", audio: "まいにちさんじゅっぷんあるくようにしています。" },
      { title: "Peringatan Pencegahan", jp: "のどが 渇[かわ]く 前[まえ]に、水分[すいぶん]を 取[と]って ください。", romaji: "Nodo ga kawaku mae ni, suibun o totte kudasai.", id: "Minumlah cairan sebelum merasa haus.", audio: "のどがかわくまえに、すいぶんをとってください。" }
    ],
    grammar: [
      {
        title: "〜ように して います / 〜ないように して います",
        pattern: "V-る / V-ない + ように して います",
        explain: "Dipakai untuk menceritakan usaha atau kebiasaan sehat yang rutin dijaga dalam kehidupan sehari-hari.",
        examples: [
          { jp: "毎日[まいにち] 野菜[やさい]を 食[た]べる ように して います。", romaji: "Mainichi yasai o taberu you ni shite imasu.", id: "Saya berusaha makan sayur setiap hari." },
          { jp: "エレベーターを 使[つか]わないように して います。", romaji: "Erebeetaa o tsukawanai you ni shite imasu.", id: "Saya berusaha menghindari pemakaian lift." }
        ]
      },
      {
        title: "V-た ほうが いいですよ (Saran Kesehatan)",
        pattern: "V-た / V-ない + ほうが いいですよ",
        explain: "Memberikan saran yang ramah dan praktis kepada seseorang yang sedang tidak enak badan.",
        examples: [
          { jp: "病院[びょういん]に 行[い]った ほうが いいですよ。", romaji: "Byouin ni itta hou ga ii desu yo.", id: "Sebaiknya Anda pergi ke klinik ya." },
          { jp: "今日[きょう]は 無理[むり] しない ほうが いいですよ。", romaji: "Kyou wa muri shinai hou ga ii desu yo.", id: "Hari ini sebaiknya tidak memaksakan diri ya." }
        ]
      },
      {
        title: "V-ます / Adj + すぎます (Berlebihan)",
        pattern: "V-ます (tanpa ます) + すぎます",
        explain: "Menyatakan tindakan yang dilakukan melewati batas sehat sehingga menimbulkan keluhan.",
        examples: [
          { jp: "スマホを 見[み]すぎて、目[め]が 疲[つか]れました。", romaji: "Sumaho o misugite, me ga tsukaremashita.", id: "Karena terlalu lama melihat ponsel, mata saya lelah." },
          { jp: "昨日[きのう]は 食[た]べすぎました。", romaji: "Kinou wa tabesugimashita.", id: "Kemarin saya makan terlalu banyak." }
        ]
      },
      {
        title: "〜に 気[き]を つけて ください (Waspada)",
        pattern: "N + に 気[き]を つけて ください",
        explain: "Frasa yang sering muncul di poster pencegahan dan berita kesehatan untuk mengingatkan agar waspada.",
        examples: [
          { jp: "熱中症[ねっちゅうしょう]に 気[き]を つけて ください。", romaji: "Necchuushou ni ki o tsukete kudasai.", id: "Harap berhati-hati terhadap heatstroke." },
          { jp: "食中毒[しょくちゅうどく]に 気[き]を つけて ください。", romaji: "Shokuchuudoku ni ki o tsukete kudasai.", id: "Harap waspada terhadap keracunan makanan." }
        ]
      }
    ],
    tips: [
      {
        title: "Peringatan 熱中症[ねっちゅうしょう] di Musim Panas Jepang",
        body: "Suhu musim panas Jepang 2025–2026 sangat tinggi. Pantau 熱中症[ねっちゅうしょう] 警戒[けいかい] アラート lewat aplikasi cuaca, bawa botol minum, dan jangan ragu memakai AC[えーしー] di rumah agar terhindar dari dehidrasi."
      },
      {
        title: "Kebiasaan 手洗[てあら]い・うがい Saat Musim Flu",
        body: "Sepulang dari stasiun atau tempat ramai, warga Jepang membiasakan 手洗[てあら]い (cuci tangan pakai sabun) dan うがい (berkumur air bersih) serta memakai masker jika sedang batuk atau flu."
      },
      {
        title: "Manfaatkan 健康[けんこう] 診断[しんだん] Tahunan",
        body: "Perusahaan dan pemerintah kota di Jepang menyediakan pemeriksaan kesehatan rutin (健康[けんこう] 診断[しんだん]) setiap tahun. Catat perubahan berat badan, jam tidur, dan target langkah di aplikasi ponsel untuk menjaga pola hidup sehat."
      }
    ],
    quiz: [
      {
        prompt: "Arti dari 夜[よる]は 食[た]べすぎないように して います adalah?",
        audio: "よるはたべすぎないようにしています。",
        options: ["Malam hari saya berusaha tidak makan berlebihan.", "Malam hari saya selalu makan porsi besar.", "Saya suka memasak di malam hari.", "Saya tidak pernah makan siang."],
        optionRomajis: ["Malam hari saya berusaha tidak makan berlebihan.", "Malam hari saya selalu makan porsi besar.", "Saya suka memasak di malam hari.", "Saya tidak pernah makan siang."],
        answer: 0,
        explain: "食[た]べすぎ = makan berlebihan, 〜ないように して います = berusaha untuk tidak melakukan."
      },
      {
        prompt: "Di poster tertulis: 熱中症[ねっちゅうしょう]の 予防[よぼう]に、こまめに 水分[すいぶん]を 取[と]って ください。Apa artinya?",
        audio: "ねっちゅうしょうのよぼうに、こまめにすいぶんをとってください。",
        options: ["Untuk mencegah flu, minum kopi panas.", "Untuk mencegah heatstroke, rutinlah minum cairan.", "Saat demam tinggi, segera lari pagi.", "Jangan bawa botol air ke luar ruangan."],
        optionRomajis: ["Untuk mencegah flu, minum kopi panas.", "Untuk mencegah heatstroke, rutinlah minum cairan.", "Saat demam tinggi, segera lari pagi.", "Jangan bawa botol air ke luar ruangan."],
        answer: 1,
        explain: "熱中症[ねっちゅうしょう] = heatstroke, 予防[よぼう] = pencegahan, 水分[すいぶん]を 取[と]る = minum cairan."
      },
      {
        prompt: "Teman Anda terlihat pucat dan kurang enak badan. Saran yang tepat adalah?",
        audio: "はやくねたほうがいいですよ。",
        options: ["早[はや]く 寝[ね]た ほうが いいですよ。", "遅[おそ]く まで 働[はたら]いた ほうが いいですよ。", "氷[こおり]を たくさん 食[た]べた ほうが いいですよ。", "エアコンを 一番[いちばん] 低[ひく]く した ほうが いいですよ。"],
        optionRomajis: ["Hayaku neta hou ga ii desu yo.", "Osoku made hataraita hou ga ii desu yo.", "Koori o takusan tabeta hou ga ii desu yo.", "Eakon o ichiban hikuku shita hou ga ii desu yo."],
        answer: 0,
        explain: "〜た ほうが いいですよ memberi saran yang membantu saat kondisi teman sedang menurun."
      },
      {
        prompt: "Apa arti istilah 食中毒[しょくちゅうどく] dalam berita kesehatan?",
        audio: "しょくちゅうどく。",
        options: ["Keracunan makanan", "Sakit gigi", "Patah tulang", "Alergi serbuk bunga"],
        optionRomajis: ["Keracunan makanan", "Sakit gigi", "Patah tulang", "Alergi serbuk bunga"],
        answer: 0,
        explain: "食中毒[しょくちゅうどく] berarti keracunan makanan, yang sering meningkat saat musim lembap dan panas."
      },
      {
        prompt: "Lengkapi kalimat kebiasaan positif: 毎日[まいにち] 30分[さんじゅっぷん] 運動[うんどう]（　）して います。",
        audio: "まいにちさんじゅっぷんうんどうするようにしています。",
        options: ["する ように", "しない ように", "した ばかり", "する まえに"],
        optionRomajis: ["suru you ni", "shinai you ni", "shita bakari", "suru mae ni"],
        answer: 0,
        explain: "Untuk target rutin yang ingin dilakukan, gunakan V-る + ように して います."
      },
      {
        prompt: "Keluhan mata lelah karena terlalu lama menatap layar diucapkan dengan?",
        audio: "がめんをみすぎました。",
        options: ["画面[がめん]を 見[み]すぎました。", "画面[がめん]を 洗[あら]いすぎました。", "画面[がめん]を 寝[ね]すぎました。", "画面[がめん]を 飲[の]みすぎました。"],
        optionRomajis: ["Gamen o misugimashita.", "Gamen o araisugimashita.", "Gamen o nesugimashita.", "Gamen o nomisugimashita."],
        answer: 0,
        explain: "見[み]すぎました berasal dari 見[み]る (melihat) + すぎます (terlalu banyak/lama)."
      }
    ]
  };

  /* =========================================================================
   * BAB 17 — Bertamu, Oleh-oleh & Terima Kasih (Can-do 61–64)
   * ========================================================================= */
  L[17] = {
    dialogs: [
      {
        title: "ごめんください — Salam Saat Bertamu ke Rumah",
        context: "Rani pertama kali berkunjung ke rumah rekan kerjanya, あやか, dan mengikuti etika dasar saat masuk di area 玄関[げんかん].",
        note: "Di depan pintu ucapkan ごめんください, lalu saat melangkah masuk lepas sepatu di 玄関[げんかん] sambil mengucapkan お じゃまします.",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "ごめんください！あやかさん、今日[きょう]は ありがとう ございます。", romaji: "Gomen kudasai! Ayaka-san, kyou wa arigatou gozaimasu.", id: "Permisi! Ayaka, terima kasih untuk hari ini.", audio: "ごめんください！あやかさん、きょうはありがとうございます。" },
          { speaker: "あやか", gender: "female", jp: "ラニさん、いらっしゃい！よく 来[き]て くれましたね。", romaji: "Rani-san, irasshai! Yoku kite kuremashita ne.", id: "Rani, selamat datang! Senang sekali kamu sudah datang.", audio: "らにさん、いらっしゃい！よくきてくれましたね。" },
          { speaker: "ラニ", gender: "female", jp: "では、お じゃまします。靴[くつ]は ここに 置[お]いて いいですか。", romaji: "Dewa, o-jama shimasu. Kutsu wa koko ni oite ii desu ka.", id: "Kalau begitu, permisi masuk. Sepatunya boleh ditaruh di sini?", audio: "では、おじゃまします。くつはここにおいていいですか。" },
          { speaker: "あやか", gender: "female", jp: "はい、どうぞ。スリッパを 出[だ]して ありますから、使[つか]って くださいね。", romaji: "Hai, douzo. Surippa o dashite arimasu kara, tsukatte kudasai ne.", id: "Iya, silakan. Sandal rumah sudah saya siapkan, silakan dipakai ya.", audio: "はい、どうぞ。すりっぱをだしてありますから、つかってくださいね。" },
          { speaker: "ラニ", gender: "female", jp: "わあ、とても きれいなお 家[うち]ですね。", romaji: "Waa, totemo kirei na o-uchi desu ne.", id: "Wah, rumahnya bersih dan rapi sekali ya.", audio: "わあ、とてもきれいなおうちですね。" }
        ]
      },
      {
        title: "これ、お 土産[みやげ]です — Jelaskan Oleh-oleh",
        context: "Arif menyerahkan oleh-oleh kopi dan kue kering khas kampung halamannya kepada さくら sambil menjelaskan sedikit isinya.",
        note: "Sebelum menyerahkan oleh-oleh, banyak orang Jepang memakai frasa merendah これ、つまらない ものですが (ini barang sederhana, tapi silakan diterima) atau 〜よかったら どうぞ.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "さくらさん、これ、お 土産[みやげ]です。よかったら どうぞ。", romaji: "Sakura-san, kore, o-miyage desu. Yokattara douzo.", id: "Sakura, ini oleh-oleh. Silakan diterima jika berkenan.", audio: "さくらさん、これ、おみやげです。よかったらどうぞ。" },
          { speaker: "さくら", gender: "female", jp: "えっ、わざわざ ありがとう ございます！何[なん]ですか。", romaji: "E, wazawaza arigatou gozaimasu! Nan desu ka.", id: "Wah, terima kasih sudah repot-repot! Ini apa?", audio: "えっ、わざわざありがとうございます！なんですか。" },
          { speaker: "アリフ", gender: "male", jp: "インドネシアの コーヒーと クッキーです。少[すこ]し 甘[あま]くて 香[かお]りが いいですよ。", romaji: "Indoneshia no koohii to kukkii desu. Sukoshi amakute kaori ga ii desu yo.", id: "Ini kopi dan kue kering Indonesia. Rasanya agak manis dan aromanya harum.", audio: "いんどねしあのこーひーとくっきーです。すこしあまくてかおりがいいですよ。" },
          { speaker: "さくら", gender: "female", jp: "わあ、コーヒー 好[す]きなんです！うれしく なります。", romaji: "Waa, koohii suki nan desu! Ureshiku narimasu.", id: "Wah, saya suka kopi! Senang sekali.", audio: "わあ、こーひーすきなんです！うれしくなります。" },
          { speaker: "アリフ", gender: "male", jp: "あとで みんなで 飲[の]みましょう。ハラル 認証[にんしょう]も ありますよ。", romaji: "Ato de minna de nomimashou. Hararu ninshou mo arimasu yo.", id: "Nanti kita minum bersama ya. Ada sertifikasi halalnya juga.", audio: "あとでみんなでのみましょう。はらるにんしょうもありますよ。" }
        ]
      },
      {
        title: "兄[あに]が くれた お 守[まも]りです — Asal Barang Kesayangan",
        context: "Bima menunjukkan gantungan jimat (お守[まも]り) di tas kerjanya kepada けんじ saat mengobrol santai.",
        note: "Untuk menerangkan kata benda dengan asal pemberian, pakai Orang + が + くれた + 名詞[めいし] (bukan 私[わたし]を/に di depan, cukup orang yang memberi).",
        lines: [
          { speaker: "けんじ", gender: "male", jp: "ビマさんの かばんに 付[つ]いて いる もの、かわいいですね。どこで 買[か]いましたか。", romaji: "Bima-san no kaban ni tsuite iru mono, kawaii desu ne. Doko de kaimashita ka.", id: "Yang menggantung di tas Bima lucu ya. Beli di mana?", audio: "びまさんのかばんについているもの、かわいいですね。どこでかいましたか。" },
          { speaker: "ビマ", gender: "male", jp: "これですか？兄[あに]が くれた お 守[まも]りです。", romaji: "Kore desu ka? Ani ga kureta o-mamori desu.", id: "Yang ini? Ini jimat (omamori) yang diberikan kakak laki-laki saya.", audio: "これですか？あにがくれたおまもりです。" },
          { speaker: "けんじ", gender: "male", jp: "そうなんですか！どこの 神社[じんじゃ]の ですか。", romaji: "Sou nan desu ka! Doko no jinja no desu ka.", id: "Begitu ya! Dari kuil Shinto mana?", audio: "そうなんですか！どこのじんじゃのですか。" },
          { speaker: "ビマ", gender: "male", jp: "京都[きょうと]に 旅行[りょこう] した ときに 買[か]って 来[き]て くれました。仕事[しごと]の お 守[まも]りです。", romaji: "Kyouto ni ryokou shita toki ni katte kite kuremashita. Shigoto no o-mamori desu.", id: "Dibelikan waktu kakak berwisata ke Kyoto. Ini jimat kelancaran kerja.", audio: "きょうとにりょこうしたときにかってきてくれました。しごとのおまもりです。" },
          { speaker: "けんじ", gender: "male", jp: "大切[たいせつ]な ものですね。色[いろ]も すごく きれいですね。", romaji: "Taisetsu na mono desu ne. Iro mo sugoku kirei desu ne.", id: "Barang yang berharga ya. Warnanya juga bagus sekali.", audio: "たいせつなものですね。いろもすごくきれいですね。" }
        ]
      },
      {
        title: "誕生日[たんじょうび]に もらったんです — Cerita Hadiah Teman",
        context: "みほ mengomentari cangkir termos (タンブラー) bergaya minimalis milik Tari di meja kantor.",
        note: "Bedakan fokus kalimat: 友[とも]だちが くれた (teman memberi kepada saya) vs 友[とも]だちに もらった (saya menerima dari teman).",
        lines: [
          { speaker: "みほ", gender: "female", jp: "タリさん、その タンブラー、おしゃれですね！新[あたら]しいんですか。", romaji: "Tari-san, sono tanburaa, oshare desu ne! Atarashii n desu ka.", id: "Tari, termosnya keren ya! Masih baru?", audio: "たりさん、そのたんぶらー、おしゃれですね！あたらしいんですか。" },
          { speaker: "タリ", gender: "female", jp: "はい、先月[せんげつ]の 誕生日[たんじょうび]に 大学[だいがく]の 友[とも]だちに もらったんです。", romaji: "Hai, sengetsu no tanjoubi ni daigaku no tomodachi ni moratta n desu.", id: "Iya, saya dapat dari teman kuliah saat ulang tahun bulan lalu.", audio: "はい、せんげつのたんじょうびにだいがくのともだちにもらったんです。" },
          { speaker: "みほ", gender: "female", jp: "いい 友[とも]だちですね！温[あたた]かい まま 長[なが]く 持[も]ちますか。", romaji: "Ii tomodachi desu ne! Atatakai mama nagaku mochimasu ka.", id: "Teman yang baik ya! Apakah bisa tahan panas lama?", audio: "いいともだちですね！あたたかいままながくもちますか。" },
          { speaker: "タリ", gender: "female", jp: "ええ、午後[ごご]まで 温[あたた]かいです。毎日[まいにち] 使[つか]って います。", romaji: "Ee, gogo made atatakai desu. Mainichi tsukatte imasu.", id: "Iya, sampai siang pun masih hangat. Setiap hari saya pakai.", audio: "ええ、ごごまであたたかいです。まいにちつかっています。" },
          { speaker: "みほ", gender: "female", jp: "私[わたし]も 同[おな]じ ブランドを 見[み]て みようかな。", romaji: "Watashi mo onaji burando o mite miyou ka na.", id: "Saya jadi ingin lihat merek yang sama juga nih.", audio: "わたしもおなじぶらんどをみてみようかな。" }
        ]
      },
      {
        title: "そろそろ 失礼[しつれい] します — Pamit Pulang Sopan",
        context: "Setelah makan malam bersama di rumah ゆうた, Dimas pamit pulang dengan sopan.",
        note: "Saat hendak pulang dari rumah orang lain, ucapkan そろそろ 失礼[しつれい] します (saya pamit sekarang ya) dan お じゃましました (terima kasih sudah diizinkan bertamu).",
        lines: [
          { speaker: "ディマス", gender: "male", jp: "あ、もう 9時[くじ]ですね。今日[きょう]は とても 楽[たの]しかったです。そろそろ 失礼[しつれい] します。", romaji: "A, mou kuji desu ne. Kyou wa totemo tanoshikatta desu. Sorosoro shitsurei shimasu.", id: "Oh, sudah jam 9 ya. Hari ini menyenangkan sekali. Saya pamit pulang dulu ya.", audio: "あ、もうくじですね。きょうはとてもたのしかったです。そろそろしつれいします。" },
          { speaker: "ゆうた", gender: "male", jp: "もう 帰[かえ]るんですか。今日[きょう]は 来[き]て くれて ありがとう。", romaji: "Mou kaeru n desu ka. Kyou wa kite kurete arigatou.", id: "Sudah mau pulang? Terima kasih sudah datang hari ini.", audio: "もうかえるんですか。きょうはきてくれてありがとう。" },
          { speaker: "ディマス", gender: "male", jp: "ごちそうさまでした。手料理[てりょうり]、本当[ほんとう]に おいしかったです。", romaji: "Gochisousama deshita. Teryouri, hontou ni oishikatta desu.", id: "Terima kasih atas jamuannya. Masakan rumahannya benar-benar enak.", audio: "ごちそうさまでした。てりょうり、ほんとうにおいしかったです。" },
          { speaker: "ゆうた", gender: "male", jp: "よかったです。駅[えき]まで 気[き]を つけて 帰[かえ]って くださいね。", romaji: "Yokatta desu. Eki made ki o tsukete kaette kudasai ne.", id: "Syukurlah. Hati-hati di jalan sampai stasiun ya.", audio: "よかったです。えきまできをつけてかえってくださいね。" },
          { speaker: "ディマス", gender: "male", jp: "はい！お じゃましました。また 今度[こんど]、私[わたし]の 家[いえ]にも 来[き]て ください。", romaji: "Hai! O-jama shimashita. Mata kondo, watashi no ie ni mo kite kudasai.", id: "Iya! Terima kasih sudah mengizinkan bertamu. Lain kali main ke rumah saya juga ya.", audio: "はい！おじゃましました。またこんど、わたしのいえにもきてください。" }
        ]
      },
      {
        title: "お 礼[れい]の メール — Ucapan Terima Kasih Pasca Undangan",
        context: "Nadia menulis email terima kasih pada malam yang sama setelah diundang makan malam oleh keluarga Pak 田中[たなか].",
        note: "Pola sopan email terima kasih: 〜に ご 招待[しょうたい] いただき、ありがとう ございます (terima kasih telah mengundang saya).",
        lines: [
          { speaker: "ナディア", gender: "female", jp: "田中[たなか]さん、今日[きょう]は すてきな ディナーに ご 招待[しょうたい] いただき、ありがとう ございました。", romaji: "Tanaka-san, kyou wa suteki na dinaa ni go-shoutai itadaki, arigatou gozaimashita.", id: "Pak Tanaka, terima kasih banyak telah mengundang saya ke makan malam yang menyenangkan hari ini.", audio: "たなかさん、きょうはすてきなでぃなーにごしょうたいいただき、ありがとうございました。" },
          { speaker: "田中[たなか]", gender: "male", jp: "こちらこそ、遠[とお]い ところ 来[き]て くださって ありがとう ございました。", romaji: "Kochira koso, tooi tokoro kite kudasatte arigatou gozaimashita.", id: "Sama-sama, terima kasih juga sudah jauh-jauh datang.", audio: "こちらこそ、とおいところきてくださってありがとうございました。" },
          { speaker: "ナディア", gender: "female", jp: "お 料理[りょうり]も とても おいしかったです。特[とく]に お 手製[てせい]の カレーが 最高[さいこう]でした。", romaji: "O-ryouri mo totemo oishikatta desu. Toku ni o-tesei no karee ga saikou deshita.", id: "Masakannya juga enak sekali. Terutama kari buatannya luar biasa.", audio: "おりょうりもとてもおいしかったです。とくにおてせいのかれーがさいこうでした。" },
          { speaker: "田中[たなか]", gender: "male", jp: "妻[つま]も 喜[よろこ]ぶと 思[おも]います。無事[ぶじ]に 着[つ]いて よかったです。", romaji: "Tsuma mo yorokobu to omoimasu. Buji ni tsuite yokatta desu.", id: "Istri saya pasti senang mendengarnya. Syukurlah sudah sampai dengan selamat.", audio: "つまもよろこぶとおもいます。ぶじについてよかったです。" },
          { speaker: "ナディア", gender: "female", jp: "また 月曜日[げつようび]に 会社[かいしゃ]で お 願[ねが]い します。お やすみなさい。", romaji: "Mata getsuyoubi ni kaisha de o-negai shimasu. O-yasuminasai.", id: "Sampai jumpa lagi hari Senin di kantor ya. Selamat istirahat.", audio: "またげつようびにかいしゃでおねがいします。おやすみなさい。" }
        ]
      }
    ],
    cards: [
      { title: "Salam Bertamu & Pamit", jp: "お じゃまします。／ そろそろ 失礼[しつれい] します。", romaji: "O-jama shimasu. / Sorosoro shitsurei shimasu.", id: "Permisi masuk. / Saya pamit pulang dulu ya.", audio: "おじゃまします。そろそろしつれいします。" },
      { title: "Serahkan Oleh-oleh", jp: "これ、お 土産[みやげ]です。よかったら どうぞ。", romaji: "Kore, o-miyage desu. Yokattara douzo.", id: "Ini oleh-oleh. Silakan diterima jika berkenan.", audio: "これ、おみやげです。よかったらどうぞ。" },
      { title: "Asal Barang Kesayangan", jp: "これは 兄[あに]が くれた お 守[まも]りです。", romaji: "Kore wa ani ga kureta o-mamori desu.", id: "Ini jimat yang diberikan oleh kakak saya.", audio: "これはあにがくれたおまもりです。" },
      { title: "Email Terima Kasih", jp: "今日[きょう]は ご 招待[しょうたい] いただき、ありがとう ございました。", romaji: "Kyou wa go-shoutai itadaki, arigatou gozaimashita.", id: "Terima kasih banyak telah mengundang saya hari ini.", audio: "きょうはごしょうたいいただき、ありがとうございました。" }
    ],
    grammar: [
      {
        title: "人[ひと]が くれた 名詞[めいし] (Anak Kalimat Pemberian)",
        pattern: "N (pemberi) + が + くれた + N (barang)",
        explain: "Dipakai untuk menerangkan barang yang diberikan oleh orang lain kepada kita atau keluarga kita.",
        examples: [
          { jp: "母[はは]が くれた カップを 使[つか]って います。", romaji: "Haha ga kureta kappu o tsukatte imasu.", id: "Saya memakai cangkir yang diberikan ibu." },
          { jp: "上司[じょうし]が くれた ペンです。", romaji: "Joushi ga kureta pen desu.", id: "Ini pulpen yang diberikan atasan." }
        ]
      },
      {
        title: "人[ひと]に もらった 名詞[めいし]",
        pattern: "N (pemberi) + に + もらった + N (barang)",
        explain: "Berfokus pada penerima ('saya menerima dari siapa'), sering dipakai untuk bercerita asal hadiah.",
        examples: [
          { jp: "友[とも]だちに もらった お 菓子[かし]です。", romaji: "Tomodachi ni moratta o-kashi desu.", id: "Ini camilan yang saya terima dari teman." },
          { jp: "これは 先輩[せんぱい]に もらった 本[ほん]です。", romaji: "Kore wa senpai ni moratta hon desu.", id: "Ini buku yang saya dapat dari senior." }
        ]
      },
      {
        title: "よかったら どうぞ / つまらない ものですが",
        pattern: "Frasa baku menyerahkan oleh-oleh",
        explain: "Digunakan saat menyerahkan 手土産[てみやげ] atau お土産[みやげ] agar terdengar ramah dan rendah hati.",
        examples: [
          { jp: "つまらない ものですが、どうぞ。", romaji: "Tsumaranai mono desu ga, douzo.", id: "Hanya barang sederhana, silakan diterima." },
          { jp: "みんな で どうぞ。よかったら 食[た]べて ください。", romaji: "Minna de douzo. Yokattara tabete kudasai.", id: "Silakan dinikmati bersama jika berkenan." }
        ]
      },
      {
        title: "〜て いただき、ありがとう ございます",
        pattern: "N / ご〜 いただき、ありがとう ございました",
        explain: "Kalimat pembuka email atau pesan terima kasih yang sopan kepada tuan rumah, guru, atau atasan.",
        examples: [
          { jp: "おいしい お 食事[しょくじ]を いただき、ありがとう ございました。", romaji: "Oishii o-shokuji o itadaki, arigatou gozaimashita.", id: "Terima kasih atas hidangan yang lezat." },
          { jp: "お 招[まね]き いただき、ありがとう ございました。", romaji: "O-maneki itadaki, arigatou gozaimashita.", id: "Terima kasih banyak telah mengundang saya." }
        ]
      }
    ],
    tips: [
      {
        title: "Etika 玄関[げんかん] & Merapikan Sepatu",
        body: "Saat masuk rumah orang Jepang, langkahlah naik ke lantai sambil tidak membelakangi tuan rumah secara kasar. Setelah masuk, rapikan ujung sepatu mengarah keluar (ke pintu) agar mudah dipakai saat pulang."
      },
      {
        title: "Memilih Oleh-oleh (手土産[てみやげ]) yang Aman",
        body: "Kue kering atau camilan yang terbungkus satuan (個包装[こほうそう]) sangat populer di Jepang karena praktis dibagi dan tahan lama. Pastikan memberi tahu bila ada kandungan alergen atau label halal."
      },
      {
        title: "Waktu Ideal Mengirim Pesan お礼[れい]",
        body: "Kirim email atau pesan chat terima kasih di hari yang sama setelah sampai di rumah (atau paling lambat keesokan pagi) sambil menyebutkan detail kecil yang berkesan, misalnya rasa makanan favorit Anda."
      }
    ],
    quiz: [
      {
        prompt: "Salam yang tepat saat baru melangkah masuk ke dalam rumah orang Jepang adalah?",
        audio: "おじゃまします。",
        options: ["お じゃまします。", "ごちそうさまでした。", "いってらっしゃい。", "ただいま。"],
        optionRomajis: ["O-jama shimasu.", "Gochisousama deshita.", "Itterasshai.", "Tadaima."],
        answer: 0,
        explain: "お じゃまします (maaf mengganggu) diucapkan saat memasuki rumah orang lain."
      },
      {
        prompt: "Arti kalimat 兄[あに]が くれた お 守[まも]りです adalah?",
        audio: "あにがくれたおまもりです。",
        options: ["Ini jimat yang saya belikan untuk kakak.", "Ini jimat yang diberikan kakak kepada saya.", "Kakak saya kehilangan jimat ini.", "Saya mau menjual jimat ini kepada kakak."],
        optionRomajis: ["Ini jimat yang saya belikan untuk kakak.", "Ini jimat yang diberikan kakak kepada saya.", "Kakak saya kehilangan jimat ini.", "Saya mau menjual jimat ini kepada kakak."],
        answer: 1,
        explain: "くれた menunjukkan orang lain (兄[あに]) memberi sesuatu kepada saya."
      },
      {
        prompt: "Lengkapi kalimat: 誕生日[たんじょうび]に 友[とも]だち（　）もらった 時計[とけい]です。",
        audio: "たんじょうびにともだちにもらったとけいです。",
        options: ["を", "に", "で", "へ"],
        optionRomajis: ["o", "ni", "de", "e"],
        answer: 1,
        explain: "Saat memakai kata kerja もらう (menerima), pemberi ditandai dengan partikel に (atau から)."
      },
      {
        prompt: "Ketika menyerahkan oleh-oleh, ungkapan ramah & umum di Jepang adalah?",
        audio: "これ、おみやげです。よかったらどうぞ。",
        options: ["これ、お 土産[みやげ]です。よかったら どうぞ。", "これ、高[たか]かったので お金[かね]を ください。", "これ、今[いま]すぐ 捨[す]てて ください。", "これ、お じゃましました。"],
        optionRomajis: ["Kore, o-miyage desu. Yokattara douzo.", "Kore, takakatta node o-kane o kudasai.", "Kore, ima sugu sutete kudasai.", "Kore, o-jama shimashita."],
        answer: 0,
        explain: "よかったら どうぞ digunakan dengan lembut saat memberikan oleh-oleh."
      },
      {
        prompt: "Kalimat yang tepat saat hendak berpamitan pulang dari rumah tuan rumah adalah?",
        audio: "そろそろしつれいします。",
        options: ["そろそろ 失礼[しつれい] します。", "ごめんください。", "いらっしゃいませ。", "はじめまして。"],
        optionRomajis: ["Sorosoro shitsurei shimasu.", "Gomen kudasai.", "Irasshaimase.", "Hajimemashite."],
        answer: 0,
        explain: "そろそろ 失礼[しつれい] します dipakai untuk berpamitan pulang dengan sopan."
      },
      {
        prompt: "Kapan waktu paling sopan untuk mengirim pesan terima kasih (お礼[れい]) setelah diundang makan?",
        audio: "そのひのよるか、よくあさ。",
        options: ["Malam hari itu juga atau keesokan pagi.", "Satu bulan setelah acara.", "Tidak perlu mengirim pesan sama sekali.", "Satu tahun berikutnya."],
        optionRomajis: ["Malam hari itu juga atau keesokan pagi.", "Satu bulan setelah acara.", "Tidak perlu mengirim pesan sama sekali.", "Satu tahun berikutnya."],
        answer: 0,
        explain: "Di Jepang, mengirim pesan terima kasih segera di malam yang sama atau esok pagi dianggap sangat sopan."
      }
    ]
  };

  /* =========================================================================
   * BAB 18 — Selamat, Kado & Perpisahan (Can-do 65–69)
   * ========================================================================= */
  L[18] = {
    dialogs: [
      {
        title: "おめでとう ございます — Ucapan Ulang Tahun & Pernikahan",
        context: "Nadia memberi ucapan selamat kepada ゆうた yang baru saja mengumumkan pertunangan dan ulang tahunnya di kantor.",
        note: "Untuk teman sebaya cukup おめでとう！, sedangkan kepada atasan, senior, atau rekan formal gunakan おめでとう ございます。",
        lines: [
          { speaker: "ナディア", gender: "female", jp: "ゆうたさん、ご 結婚[けっこん] おめでとう ございます！さっき 聞[き]きましたよ。", romaji: "Yuuta-san, go-kekkon omedetou gozaimasu! Sakki kikimashita yo.", id: "Yuuta, selamat atas pernikahannya! Saya baru dengar barusan.", audio: "ゆうたさん、ごけっこんおめでとうございます！さっきききましたよ。" },
          { speaker: "ゆうた", gender: "male", jp: "わあ、ナディアさん、ありがとう ございます！来月[らいげつ]の 週末[しゅうまつ]に 式[しき]を 挙[あ]げます。", romaji: "Waa, Nadia-san, arigatou gozaimasu! Raigetsu no shuumatsu ni shiki o agemasu.", id: "Wah, Nadia, terima kasih banyak! Resepsinya akhir pekan bulan depan.", audio: "わあ、なでぃあさん、ありがとうございます！らいげつのしゅうまつにしきをあげます。" },
          { speaker: "ナディア", gender: "female", jp: "すてきですね！お 二人[ふたり]、いつも 幸[しあわ]せそうですね。", romaji: "Suteki desu ne! O-futari, itsumo shiawasesou desu ne.", id: "Indah sekali! Kalian berdua selalu tampak bahagia ya.", audio: "すてきですね！おふたり、いつもしあわせそうですね。" },
          { speaker: "ゆうた", gender: "male", jp: "ありがとう ございます。今度[こんど] 写真[しゃしん]を 見[み]せますね。", romaji: "Arigatou gozaimasu. Kondo shashin o misemasu ne.", id: "Terima kasih. Nanti saya tunjukkan fotonya ya.", audio: "ありがとうございます。こんどしゃしんをみせますね。" },
          { speaker: "ナディア", gender: "female", jp: "楽[たの]しみに して います！末永[すえなが]く お 幸[しあわ]せに。", romaji: "Tanoshimi ni shite imasu! Suenagaku o-shiawase ni.", id: "Saya tunggu! Semoga bahagia selalu selamanya.", audio: "たのしみにしています！すえながくおしあわせに。" }
        ]
      },
      {
        title: "何[なに]か プレゼントを あげませんか — Pilih Kado & e-Gift",
        context: "Bima dan さくら berdiskusi memilih kado untuk acara perpisahan rekan kerja (送別会[そうべつかい]), termasuk opsi e-gift QR.",
        note: "Dalam diskusi memilih hadiah, gunakan pola 〜ませんか (mengajak), 〜は どうですか (usul opsi), dan 〜に しましょう (memutuskan).",
        lines: [
          { speaker: "ビマ", gender: "male", jp: "さくらさん、来週[らいしゅう]の 送別会[そうべつかい]で、けんじさんに 何[なに]か プレゼントを あげませんか。", romaji: "Sakura-san, raishuu no soubetsukai de, Kenji-san ni nani ka purezento o agemasen ka.", id: "Sakura, di acara perpisahan minggu depan, bagaimana kalau kita memberi kado untuk Kenji?", audio: "さくらさん、らいしゅうのそうべつかいで、けんじさんになにかぷれぜんとをあげませんか。" },
          { speaker: "さくら", gender: "female", jp: "いいですね！何[なに]に しましょうか。コーヒーが 好[す]きですよね。", romaji: "Ii desu ne! Nani ni shimashou ka. Koohii ga suki desu yo ne.", id: "Bagus! Mau pilih apa ya? Dia suka kopi, kan?", audio: "いいですね！なににしましょうか。こーひーがすきですよね。" },
          { speaker: "ビマ", gender: "male", jp: "引[ひ]っ越[こ]し前[まえ]なので、荷物[にもつ]に ならない カフェの e[いー]ギフトは どうですか。", romaji: "Hikkoshi mae na node, nimotsu ni naranai kafe no e-gifuto wa dou desu ka.", id: "Karena menjelang pindahan, bagaimana kalau e-gift kafe supaya tidak jadi beban barang?", audio: "ひっこしまえなので、にもつにならないかふぇのいーぎふとはどうですか。" },
          { speaker: "さくら", gender: "female", jp: "あ、QR[きゅーあーる]の ギフトカードですね！今[いま]、すごく 人気[にんき]がありますよね。", romaji: "A, QR no gifutokaado desu ne! Ima, sugoku ninki ga arimasu yo ne.", id: "Oh, kartu hadiah QR ya! Sekarang populer banget.", audio: "あ、きゅーあーるのぎふとかーどですね！いま、すごくにんきがありますよね。" },
          { speaker: "ビマ", gender: "male", jp: "はい。じゃあ、それと 小[ちい]さな お 花[はな]に しましょうか。", romaji: "Hai. Jaa, sore to chiisana o-hana ni shimashou ka.", id: "Iya. Kalau begitu, kita pilih itu ditambah buket bunga kecil ya?", audio: "はい。じゃあ、それとちいさなおはなにしましょうか。" },
          { speaker: "さくら", gender: "female", jp: "さんせい！予算[よさん]は 1人[ひとり] 千円[せんえん]ぐらいで 集[あつ]めますね。", romaji: "Sansei! Yosan wa hitori sen'en gurai de atsumemasu ne.", id: "Setuju! Patungannya saya kumpulkan sekitar seribu yen per orang ya.", audio: "さんせい！よさんはひとりせんえんぐらいであつめますね。" }
        ]
      },
      {
        title: "スマホで 割[わ]り勘[かん] & メッセージ — Patungan Kado Tim",
        context: "Arif dan みほ mengatur patungan e-money dan kartu pesan digital untuk ulang tahun rekan satu divisi.",
        note: "Di Jepang modern 2025–2026, patungan kado tim sering dilakukan dengan pembayaran cashless (PayPay dsb.) dan kartu pesan online.",
        lines: [
          { speaker: "アリフ", gender: "male", jp: "みほさん、あやかさんの 誕生日[たんじょうび] プレゼント、どう しますか。", romaji: "Miho-san, Ayaka-san no tanjoubi purezento, dou shimasu ka.", id: "Miho, hadiah ulang tahun Ayaka bagaimana jadinya?", audio: "みほさん、あやかさんのたんじょうびぷれぜんと、どうしますか。" },
          { speaker: "みほ", gender: "female", jp: "香[かお]りの いい ハンドクリーム セットを 買[か]いました！", romaji: "Kaori no ii handokuriimu setto o kaimashita!", id: "Saya sudah beli paket krim tangan yang harum!", audio: "かおりのいいはんどくりーむせっとをかいました！" },
          { speaker: "アリフ", gender: "male", jp: "わあ、喜[よろこ]びそうですね！私[わたし]の 分[ぶん]、今[いま] ペイペイで 送[おく]っても いいですか。", romaji: "Waa, yorokobisou desu ne! Watashi no bun, ima Peipei de okutte mo ii desu ka.", id: "Wah, pasti dia senang! Bagian saya boleh saya kirim lewat PayPay sekarang?", audio: "わあ、よろこびそうですね！わたしのぶん、いまぺいぺいでおくってもいいですか。" },
          { speaker: "みほ", gender: "female", jp: "はい、助[たす]かります。あ、メッセージの リンクも 送[おく]ったので、今日中[きょうじゅう]に 書[か]いて ください。", romaji: "Hai, tasukarimasu. A, messeeji no rinku mo okutta node, kyoujuu ni kaite kudasai.", id: "Iya, terima kasih banyak. Oh, tautan kartu pesannya juga sudah saya kirim, tolong tulis hari ini ya.", audio: "はい、たすかります。あ、めっせーじのりんくもおくったので、きょうじゅうにかいてください。" },
          { speaker: "アリフ", gender: "male", jp: "分[わ]かりました！あとで 短[みじか]い コメントと 写真[しゃしん]を 入[い]れて おきます。", romaji: "Wakarimashita! Ato de mijikai komento to shashin o irete okimasu.", id: "Mengerti! Nanti saya isi komentar singkat dan foto.", audio: "わかりました！あとでみじかいこめんととしゃしんをいれておきます。" }
        ]
      },
      {
        title: "いろいろ お 世話[せわ]に なりました — Terima Kado Perpisahan",
        context: "Tari menerima hadiah perpisahan dari rekan tim di hari terakhirnya bekerja dan menyampaikan terima kasih serta kesan.",
        note: "Frasa klasik perpisahan di Jepang: いろいろ お 世話[せわ]に なりました (terima kasih atas segala bantuan & bimbingannya selama ini).",
        lines: [
          { speaker: "けんじ", gender: "male", jp: "タリさん、これ、みんなで 選[えら]んだ プレゼントです。どうぞ！", romaji: "Tari-san, kore, minna de eranda purezento desu. Douzo!", id: "Tari, ini hadiah yang kami pilih bersama. Silakan diterima!", audio: "たりさん、これ、みんなでえらんだぷれぜんとです。どうぞ！" },
          { speaker: "タリ", gender: "female", jp: "えっ、本当[ほんとう]に いいんですか。わあ、開[あ]けて みても いいですか。", romaji: "E, hontou ni ii n desu ka. Waa, akete mite mo ii desu ka.", id: "Eh, benar ini untuk saya? Wah, boleh saya buka sekarang?", audio: "えっ、ほんとうにいいんですか。わあ、あけてみてもいいですか。" },
          { speaker: "けんじ", gender: "male", jp: "もちろんです！どうぞ。", romaji: "Mochiron desu! Douzo.", id: "Tentu saja! Silakan.", audio: "もちろんです！どうぞ。" },
          { speaker: "タリ", gender: "female", jp: "すてきな カップと QR[きゅーあーる]の ギフトカードですね！色[いろ]も 大好[だいす]きです。", romaji: "Suteki na kappu to QR no gifutokaado desu ne! Iro mo daisuki desu.", id: "Cangkir dan kartu hadiah QR yang cantik sekali! Warnanya juga favorit saya.", audio: "すてきなかっぷときゅーあーるのぎふとかーどですね！いろもだいすきです。" },
          { speaker: "けんじ", gender: "male", jp: "新[あたら]しい 場所[ばしょ]でも 元気[げんき]で がんばって くださいね。", romaji: "Atarashii basho de mo genki de ganbatte kudasai ne.", id: "Di tempat baru nanti tetap sehat dan semangat terus ya.", audio: "あたらしいばしょでもげんきでがんばってくださいね。" },
          { speaker: "タリ", gender: "female", jp: "ありがとう ございます。2年間[にねんかん]、いろいろ お 世話[せわ]に なりました！", romaji: "Arigatou gozaimasu. Ninenkan, iroiro o-sewa ni narimashita!", id: "Terima kasih banyak. Selama 2 tahun ini terima kasih atas segala bantuannya!", audio: "ありがとうございます。にねんかん、いろいろおせわになりました！" }
        ]
      },
      {
        title: "誕生日[たんじょうび]の 書[か]き込[こ]み — Baca Postingan SNS",
        context: "Rani dan あやか membaca unggahan ulang tahun teman mereka di media sosial lengkap dengan foto dan hashtag.",
        note: "Di media sosial Jepang (SNS[えすえぬえす]), ungkapan santai seperti 最高[さいこう]の一年[いちねん]に したい atau 祝[いわ]って くれて ありがとう sering digunakan saat ulang tahun.",
        lines: [
          { speaker: "ラニ", gender: "female", jp: "あやかさん、さくらちゃんの SNS[えすえぬえす]、見[み]ましたか。今日[きょう]、誕生日[たんじょうび]ですね。", romaji: "Ayaka-san, Sakura-chan no SNS, mimashita ka. Kyou, tanjoubi desu ne.", id: "Ayaka, sudah lihat SNS Sakura? Hari ini ulang tahunnya ya.", audio: "あやかさん、さくらちゃんのえすえぬえす、みましたか。きょう、たんじょうびですね。" },
          { speaker: "あやか", gender: "female", jp: "はい！『25歳[にじゅうごさい]に なりました！みんなからの お 祝[いわ]い メッセージ、ありがとう』と 書[か]いて ありました。", romaji: "Hai! 'Nijuugosai ni narimashita! Minna kara no o-iwai messeeji, arigatou' to kaite arimashita.", id: "Iya! Tertulis 'Sekarang umur 25 tahun! Terima kasih ucapan selamat dari semuanya'.", audio: "はい！にじゅうごさいになりました！みんなからのおいわいめっせーじ、ありがとう、とかいてありました。" },
          { speaker: "ラニ", gender: "female", jp: "ケーキの 写真[しゃしん]も とても おいしそうですね！", romaji: "Keeki no shashin mo totemo oishisou desu ne!", id: "Foto kuenya juga terlihat enak sekali!", audio: "けーきのしゃしんもとてもおいしそうですね！" },
          { speaker: "あやか", gender: "female", jp: "『今年[ことし]は もっと 旅行[りょこう]に 行[い]きたい』って。いいね を 押[お]しましょう。", romaji: "'Kotoshi wa motto ryokou ni ikitai' tte. Iine o oshimashou.", id: "Katanya 'tahun ini mau lebih sering liburan'. Yuk kasih tanda suka (like).", audio: "ことしはもっとりょこうにいきたい、って。いいね、をおしましょう。" },
          { speaker: "ラニ", gender: "female", jp: "私[わたし]、コメントで『すてきな 一年[いちねん]に なりますように』って 送[おく]ります！", romaji: "Watashi, komento de 'suteki na ichinen ni narimasu you ni' tte okurimasu!", id: "Saya mau komentar 'semoga menjadi tahun yang indah'!", audio: "わたし、こめんとで、すてきないちねんになりますように、っておくります！" }
        ]
      },
      {
        title: "お 祝[いわ]いの メッセージ — Tulis di 色紙[しきし] Digital",
        context: "Dimas dan Pak 鈴木[すずき] mengisi papan pesan perpisahan digital (オンライン色紙[しきし]) sebelum dikirimkan kepada rekan yang pindah tugas.",
        note: "Pesan pada 色紙[しきし] (papan pesan ucapan) biasanya singkat, hangat, dan diakhiri harapan baik seperti お 体[からだ]に 気[き]を つけて / これからも お 元気[げんき]で.",
        lines: [
          { speaker: "ディマス", gender: "male", jp: "鈴木[すずき]さん、オンライン 色紙[しきし]に 何[なに]を 書[か]こうか 迷[まよ]って います。", romaji: "Suzuki-san, onrain shikishi ni nani o kakou ka mayotte imasu.", id: "Pak Suzuki, saya bingung mau menulis apa di papan pesan digital.", audio: "すずきさん、おんらいんしきしになにをかこうかまよっています。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "短[みじか]くても 気持[きも]ちが 伝[つた]われば 大丈夫[だいじょうぶ]ですよ。", romaji: "Mijikakute mo kimochi ga tsutawareba daijoubu desu yo.", id: "Pendek pun tidak apa-apa, yang penting perasaan tulusnya tersampaikan.", audio: "みじかくてもきもちがつたわればだいじょうぶですよ。" },
          { speaker: "ディマス", gender: "male", jp: "じゃあ、『いつも 助[たす]けて くださって ありがとう ございました』は どうですか。", romaji: "Jaa, 'itsumo tasukete kudasatte arigatou gozaimashita' wa dou desu ka.", id: "Kalau begitu, 'terima kasih selalu membantu saya' bagaimana?", audio: "じゃあ、いつもたすけてくださってありがとうございました、はどうですか。" },
          { speaker: "鈴木[すずき]", gender: "male", jp: "とても いい ですね。最後[さいご]に『大阪[おおさか]でも お 元気[げんき]で！』と 入[い]れましょう。", romaji: "Totemo ii desu ne. Saigo ni 'Oosaka de mo o-genki de!' to iremashou.", id: "Bagus sekali. Di bagian akhir tambahkan 'sehat selalu di Osaka juga!' ya.", audio: "とてもいいですね。さいごに、おおさかでもおげんきで！といれましょう。" },
          { speaker: "ディマス", gender: "male", jp: "はい！スタンプも 貼[は]って、送信[そうしん] します。", romaji: "Hai! Sutanpu mo hatte, soushin shimasu.", id: "Siap! Sekalian saya tempel stiker lucu lalu kirim.", audio: "はい！すたんぷもはって、そうしんします。" }
        ]
      }
    ],
    cards: [
      { title: "Ucapan Selamat", jp: "お 誕生日[たんじょうび]・ご 結婚[けっこん] おめでとう ございます。", romaji: "O-tanjoubi / go-kekkon omedetou gozaimasu.", id: "Selamat ulang tahun / selamat atas pernikahannya.", audio: "おたんじょうび、ごけっこんおめでとうございます。" },
      { title: "Usul Hadiah / e-Gift", jp: "荷物[にもつ]に ならない カフェの e[いー]ギフトは どうですか。", romaji: "Nimotsu ni naranai kafe no e-gifuto wa dou desu ka.", id: "Bagaimana kalau e-gift kafe supaya tidak merepotkan barang?", audio: "にもつにならないかふぇのいーぎふとはどうですか。" },
      { title: "Terima Kado Perpisahan", jp: "いろいろ お 世話[せわ]に なりました。大切[たいせつ]に 使[つか]います。", romaji: "Iroiro o-sewa ni narimashita. Taisetsu ni tsukaimasu.", id: "Terima kasih atas segala bantuannya. Akan saya pakai baik-baik.", audio: "いろいろおせわになりました。たいせつにつかいます。" },
      { title: "Pesan Kartu / Shikishi", jp: "新[あたら]しい 場所[ばしょ]でも お 元気[げんき]で！", romaji: "Atarashii basho de mo o-genki de!", id: "Sehat selalu juga di tempat yang baru!", audio: "あたらしいばしょでもおげんきで！" }
    ],
    grammar: [
      {
        title: "〜を あげる / くれる / もらう (Arah Hadiah)",
        pattern: "私[わたし]は 人[ひと]に N を あげる",
        explain: "Pastikan arah pemberi dan penerima tepat: あげる (saya memberi), くれる (orang lain memberi ke saya), もらう (saya menerima).",
        examples: [
          { jp: "友[とも]だちに 花[はな]を あげました。", romaji: "Tomodachi ni hana o agemashita.", id: "Saya memberi bunga kepada teman." },
          { jp: "チームのみんなに カードを もらいました。", romaji: "Chiimu no minna ni kaado o moraimashita.", id: "Saya menerima kartu dari seluruh tim." }
        ]
      },
      {
        title: "〜ませんか / 〜ましょうか (Diskusi Hadiah)",
        pattern: "V-ませんか / 何[なに]に しましょうか",
        explain: "Dipakai saat mengajak rekan patungan kado atau memutuskan bersama pilihan hadiah yang cocok.",
        examples: [
          { jp: "プレゼントを あげませんか。", romaji: "Purezento o agemasen ka.", id: "Bagaimana kalau kita memberi hadiah?" },
          { jp: "お菓子[かし]の セットに しましょうか。", romaji: "O-kashi no setto ni shimashou ka.", id: "Bagaimana kalau pilih paket kue saja?" }
        ]
      },
      {
        title: "〜に なりますように (Harapan di SNS/Kartu)",
        pattern: "V-ます / N に なりますように",
        explain: "Menyatakan doa atau harapan baik pada postingan ulang tahun atau kartu ucapan.",
        examples: [
          { jp: "すてきな 一年[いちねん]に なりますように。", romaji: "Suteki na ichinen ni narimasu you ni.", id: "Semoga menjadi tahun yang indah." },
          { jp: "いつまでも 元気[げんき]で いられますように。", romaji: "Itsu made mo genki de iraremasu you ni.", id: "Semoga selalu diberikan kesehatan." }
        ]
      },
      {
        title: "〜て くださって ありがとう ございました",
        pattern: "V-て + くださって / くれて + ありがとう",
        explain: "Menyampaikan terima kasih spesifik atas tindakan seseorang dalam kartu pesan atau perpisahan.",
        examples: [
          { jp: "いつも 助[たす]けて くださって ありがとう ございました。", romaji: "Itsumo tasukete kudasatte arigatou gozaimashita.", id: "Terima kasih selalu membantu saya." },
          { jp: "来[き]て くれて ありがとう！", romaji: "Kite kurete arigatou!", id: "Terima kasih sudah datang!" }
        ]
      }
    ],
    tips: [
      {
        title: "Tren e-Gift & QR Gift Card di Jepang 2025–2026",
        body: "Untuk hadiah ulang tahun atau perpisahan praktis (terutama untuk teman yang akan pindah rumah/kota), layanan e-gift seperti LINE[らいん]ギフト atau kartu hadiah QR[きゅーあーる] kafe sangat populer dan tidak menambah beban barang."
      },
      {
        title: "Budaya オンライン色紙[しきし] di Tempat Kerja",
        body: "Selain papan karton tanda tangan fisik (色紙[しきし]), tim hybrid dan remote modern banyak memakai オンライン色紙[しきし] (seperti Yosetti) sehingga semua anggota bisa mengirim pesan hangat plus foto dan stiker dari mana saja."
      },
      {
        title: "Etika Ucapan & お返[かえ]し",
        body: "Saat menerima kado resmi (seperti hadiah pernikahan atau pindahan), di Jepang ada tradisi membalas dengan tanda terima kasih kecil bernama お返[かえ]し atau 内祝[うちいわ]い. Untuk kado tim kecil, ucapan tulus langsung sudah sangat cukup."
      }
    ],
    quiz: [
      {
        prompt: "Mengapa e-gift atau QR gift card cocok sebagai hadiah perpisahan?",
        audio: "にもつにならないから。",
        options: ["Karena wajib dipakai hari itu juga.", "Karena tidak menjadi beban barang saat pindahan.", "Karena harus dikirim lewat pos.", "Karena harganya selalu nol yen."],
        optionRomajis: ["Karena wajib dipakai hari itu juga.", "Karena tidak menjadi beban barang saat pindahan.", "Karena harus dikirim lewat pos.", "Karena harganya selalu nol yen."],
        answer: 1,
        explain: "荷物[にもつ]に ならない (tidak menjadi barang bawaan) sangat praktis bagi orang yang akan pindah."
      },
      {
        prompt: "Ucapan sopan yang tepat untuk rekan kerja yang akan menikah adalah?",
        audio: "ごけっこんおめでとうございます。",
        options: ["ご 結婚[けっこん] おめでとう ございます。", "お じゃまします。", "お だいじに。", "そろそろ 失礼[しつれい] します。"],
        optionRomajis: ["Go-kekkon omedetou gozaimasu.", "O-jama shimasu.", "O-daiji ni.", "Sorosoro shitsurei shimasu."],
        answer: 0,
        explain: "ご 結婚[けっこん] おめでとう ございます artinya selamat atas pernikahannya."
      },
      {
        prompt: "Arti frasa klasik perpisahan いろいろ お 世話[せわ]に なりました adalah?",
        audio: "いろいろおせわになりました。",
        options: ["Terima kasih atas segala bantuannya selama ini.", "Maaf saya terlambat datang.", "Boleh saya pinjam kartu Anda?", "Selamat tidur dan mimpi indah."],
        optionRomajis: ["Terima kasih atas segala bantuannya selama ini.", "Maaf saya terlambat datang.", "Boleh saya pinjam kartu Anda?", "Selamat tidur dan mimpi indah."],
        answer: 0,
        explain: "お 世話[せわ]に なる menyatakan rasa terima kasih atas bantuan, perhatian, dan bimbingan selama bekerja bersama."
      },
      {
        prompt: "Pesan doa yang cocok ditulis pada komentar ulang tahun SNS adalah?",
        audio: "すてきないちねんになりますように。",
        options: ["すてきな 一年[いちねん]に なりますように。", "画面[がめん]を 見[み]すぎました。", "返信[へんしん]は 不要[ふよう]です。", "早退[そうたい] しても いいでしょうか。"],
        optionRomajis: ["Suteki na ichinen ni narimasu you ni.", "Gamen o misugimashita.", "Henshin wa fuyou desu.", "Soutai shite mo ii deshou ka."],
        answer: 0,
        explain: "〜に なりますように adalah ungkapan harapan 'semoga menjadi...' yang populer saat ulang tahun."
      },
      {
        prompt: "Papan pesan ucapan berisi komentar banyak rekan kerja untuk perpisahan disebut?",
        audio: "しきし。",
        options: ["問診票[もんしんひょう]", "色紙[しきし]", "休暇届[きゅうかとどけ]", "保険証[ほけんしょう]"],
        optionRomajis: ["Monshinhyou", "Shikishi", "Kyuuka todoke", "Hokenshou"],
        answer: 1,
        explain: "色紙[しきし] (baik fisik maupun オンライン色紙[しきし]) adalah papan pesan kenang-kenangan untuk acara perpisahan atau perayaan."
      },
      {
        prompt: "Lengkapi kalimat diskusi hadiah: 何[なに]か プレゼントを（　）か。",
        audio: "なにかぷれぜんとをあげませんか。",
        options: ["あげません", "おじゃまします", "遅[おく]れます", "休[やす]みました"],
        optionRomajis: ["agemasen", "ojama shimasu", "okuremasu", "yasumimashita"],
        answer: 0,
        explain: "〜を あげませんか dipakai untuk mengajak teman memberi hadiah bersama."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
