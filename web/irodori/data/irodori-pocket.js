/* Irodori A2 (初級 1 & 2) — Buku Saku 4 Tab (Darurat, Hitungan, Rambu, Simulasi)
 * Aturan ketat: 0 bare kanji (seluruh Kanji memakai format 漢字[かな]), audio 100% Kana murni.
 */
(function (root) {
  "use strict";

  var emergencyPhrases = [
    {
      jp: "もう 一度[いちど] ゆっくり お 願[ねが]い できますか。",
      romaji: "Mou ichido yukkuri onegai dekimasu ka.",
      id: "Bolehkah tolong diulangi sekali lagi dengan pelan?",
      audio: "もういちどゆっくりおねがいできますか。",
      situation: "Minta ulang ucapan lawan bicara"
    },
    {
      jp: "すみません、この 言葉[ことば]の 意味[いみ]が 分[わ]からないのですが、教[おし]えて いただけますか。",
      romaji: "Sumimasen, kono kotoba no imi ga wakaranai no desu ga, oshiete itadakemasu ka.",
      id: "Permisi, saya belum paham arti kata ini, bolehkah tolong dijelaskan?",
      audio: "すみません、このことばのいみがわからないのですが、おしえていただけますか。",
      situation: "Menanyakan arti istilah kerja/harian"
    },
    {
      jp: "電車[でんしゃ]が 遅[おく]れていて、15分[ふん]ぐらい 遅刻[ちこく] しそうです。",
      romaji: "Densha ga okurete ite, juu-go-fun gurai chikoku shisou desu.",
      id: "Keretanya terlambat, jadi sepertinya saya akan telat sekitar 15 menit.",
      audio: "でんしゃがおくれていて、じゅうごふんぐらいちこくしそうです。",
      situation: "Lapor telat ke tempat kerja / janjian"
    },
    {
      jp: "体調[たいちょう]が 悪[わる]いので、本日[ほんじつ] お 休[やす]みを いただいても よろしいでしょうか。",
      romaji: "Taichou ga warui node, honjitsu o-yasumi o itadaite mo yoroshii deshou ka.",
      id: "Karena kondisi badan kurang baik, bolehkah hari ini saya izin tidak masuk?",
      audio: "たいちょうがわるいので、ほんじつおやすみをいただいてもよろしいでしょうか。",
      situation: "Izin sakit sopan ke atasan"
    },
    {
      jp: "マイナ 保険証[ほけんしょう]を 持[も]って きました。受付[うけつけ]は こちらですか。",
      romaji: "Maina hokenshou o motte kimashita. Uketsuke wa kochira desu ka.",
      id: "Saya membawa kartu asuransi MyNumber (MyNa). Apakah pendaftarannya di sini?",
      audio: "まいなほけんしょうをもってきました。うけつけはこちらですか。",
      situation: "Pendaftaran klinik / rumah sakit modern"
    },
    {
      jp: "アレルギーが あるので、卵[たまご]と ピーナッツを 抜[ぬ]きで お 願[ねが]いします。",
      romaji: "Arerugii ga aru node, tamago to piinattsu o nuki de onegaishimasu.",
      id: "Karena ada alergi, tolong tanpa telur dan kacang tanah, ya.",
      audio: "あれるぎーがあるので、たまごとぴーなっつをぬきでおねがいします。",
      situation: "Pesan makanan aman di restoran"
    },
    {
      jp: "豚肉[ぶたにく]と お 酒[さけ]は 入[はい]って いませんか。確認[かくにん] させて ください。",
      romaji: "Butaniku to o-sake wa haitte imasen ka. Kakunin sasete kudasai.",
      id: "Apakah tidak mengandung daging babi atau alkohol? Mohon izin memastikan.",
      audio: "ぶたにくとおさけははいっていませんか。かくにんさせてください。",
      situation: "Cek bahan makanan halal / pantangan"
    },
    {
      jp: "機械[きかい]が 動[うご]かなく なったんですが、見[み]て いただけませんか。",
      romaji: "Kikai ga ugokanaku natta n desu ga, mite itadakemasen ka.",
      id: "Mesinnya berhenti bekerja, bisakah Anda tolong mengeceknya?",
      audio: "きかいがうごかなくなったんですが、みていただけませんか。",
      situation: "Lapor kendala alat di tempat kerja"
    },
    {
      jp: "すみません、財布[さいふ]を 落[お]としました。交番[こうばん]は どこですか。",
      romaji: "Sumimasen, saifu o otoshimashita. Kouban wa doko desu ka.",
      id: "Permisi, dompet saya jatuh/hilang. Pos polisi di sebelah mana?",
      audio: "すみません、さいふをおとしました。こうばんはどこですか。",
      situation: "Barang hilang di jalan / stasiun"
    },
    {
      jp: "地震[じしん]です！ 避難所[ひなんじょ]は どちらに なりますか。",
      romaji: "Jishin desu! Hinanjo wa dochira ni narimasu ka.",
      id: "Ada gempa! Tempat evakuasinya di sebelah mana?",
      audio: "じしんです！ひなんじょはどちらになりますか。",
      situation: "Situasi darurat bencana"
    },
    {
      jp: "救急車[きゅうきゅうしゃ]を 呼[よ]んで ください！ 119番[ばん]です。",
      romaji: "Kyuukyuusha o yonde kudasai! Hyakujuukyuuban desu.",
      id: "Tolong panggilkan ambulans! Nomornya 119.",
      audio: "きゅうきゅうしゃをよんでください！ひゃくじゅうきゅうばんです。",
      situation: "Kecelakaan / darurat medis (119)"
    },
    {
      jp: "警察[けいさつ]を お 願[ねが]いします！ 110番[ばん]です。",
      romaji: "Keisatsu o onegaishimasu! Hyakutooban desu.",
      id: "Tolong panggilkan polisi! Nomornya 110.",
      audio: "けいさつをおねがいします！ひゃくとおばんです。",
      situation: "Pencurian / darurat keamanan (110)"
    }
  ];

  var numbersAndCounters = [
    {
      id: "schedule-dates",
      title: "Tanggal, Shift & Tenggat",
      note: "Tanggal 1–10 dan 14, 20, 24 punya bacaan khusus. Untuk batas waktu gunakan ～までに (sebelum/paling lambat).",
      items: [
        { jp: "1日[ついたち] / 2日[ふつか] / 3日[みっか]", romaji: "tsuitachi / futsuka / mikka", id: "Tanggal 1 / 2 / 3", audio: "ついたち、ふつか、みっか" },
        { jp: "14日[じゅうよっか] / 20日[はつか] / 24日[にじゅうよっか]", romaji: "juuyokka / hatsuka / nijuuyokka", id: "Tanggal 14 / 20 / 24", audio: "じゅうよっか、はつか、にじゅうよっか" },
        { jp: "明日[あした]までに 出[だ]します", romaji: "ashita made ni dashimasu", id: "Diserahkan paling lambat besok", audio: "あしたまでにだします" },
        { jp: "今月[こんげつ]末[まつ] / 来月[らいげつ] 初[はじ]め", romaji: "kongetsumatsu / raigetsu hajime", id: "Akhir bulan ini / awal bulan depan", audio: "こんげつまつ、らいげつはじめ" },
        { jp: "有給[ゆうきゅう] 休暇[きゅうか] 1日[いちにち]", romaji: "yuukyuu kyuuka ichinichi", id: "Cuti berbayar 1 hari", audio: "ゆうきゅうきゅうかいちにち" }
      ]
    },
    {
      id: "duration-freq",
      title: "Durasi, Keterlambatan & Frekuensi",
      note: "Gunakan ～ぐらい (kira-kira) dan ～おきに (setiap selang) untuk kabar jadwal atau minum obat.",
      items: [
        { jp: "あと 10分[ぷん]ぐらい", romaji: "ato juppun gurai", id: "Sekitar 10 menit lagi", audio: "あとじゅっぷんぐらい" },
        { jp: "30分[ぷん] 遅[おく]れます", romaji: "sanjuppun okuremasu", id: "Terlambat 30 menit", audio: "さんじゅっぷんおくれます" },
        { jp: "1日[いちにち] 3回[かい] 食後[しょくご]に", romaji: "ichinichi sankai shokugo ni", id: "3 kali sehari sesudah makan", audio: "いちにちさんかいしょくごに" },
        { jp: "週[しゅう]に 2回[かい] 通[かよ]います", romaji: "shuu ni nikai kayoimasu", id: "Pergi rutin 2 kali seminggu", audio: "しゅうににかいかよいます" },
        { jp: "半年[はんとし] / 1年[いちねん] 経[た]ちました", romaji: "hantoshi / ichinen tachimashita", id: "Sudah lewat setengah tahun / 1 tahun", audio: "はんとし、いちねんたちました" }
      ]
    },
    {
      id: "payment-modern",
      title: "Kasir Modern, Diskon & Poin",
      note: "Sebagian besar minimarket/supermarket menyediakan セルフレジ dan pembayaran QR/IC HP.",
      items: [
        { jp: "セルフレジで 払[はら]います", romaji: "serufureji de haraimasu", id: "Membayar di kasir mandiri", audio: "せるふれじではらいます" },
        { jp: "QR[きゅーあーる] コード 決済[けっさい]", romaji: "QR koodo kessai", id: "Pembayaran kode QR (PayPay dll.)", audio: "きゅーあーるこーどけっさい" },
        { jp: "交通系[こうつうけい] IC[あいしー] カード", romaji: "koutsuukei IC kaado", id: "Kartu IC transportasi (Suica/PASMO HP)", audio: "こうつうけいあいしーかーど" },
        { jp: "ポイント カードは アプリに あります", romaji: "pointo kaado wa apuri ni arimasu", id: "Kartu poin ada di aplikasi HP", audio: "ぽいんとかーどはあぷりにあります" },
        { jp: "20%引[び]き / 半額[はんがく] シール", romaji: "nijuppaasento biki / hangaku shiiru", id: "Stiker diskon 20% / setengah harga", audio: "にじゅっぱーせんとびき、はんがくしーる" },
        { jp: "税込[ぜいこ]み / 税抜[ぜいぬ]き", romaji: "zeikomi / zeinuki", id: "Sudah termasuk pajak / belum termasuk pajak", audio: "ぜいこみ、ぜいぬき" }
      ]
    },
    {
      id: "rooms-floors",
      title: "Lantai, Ukuran & Suhu",
      note: "Perhatikan lantai 1 (いっかい), 3 (さんがい), dan tanda tanya lantai berapa (なんがい).",
      items: [
        { jp: "1階[いっかい] / 3階[さんがい] / 地下[ちか] 1階[いっかい]", romaji: "ikkai / sangai / chika ikkai", id: "Lantai 1 / lantai 3 / basemen B1", audio: "いっかい、さんがい、ちかいっかい" },
        { jp: "L[える] サイズ / 小[ちい]さめ", romaji: "eru saizu / chiisame", id: "Ukuran L / agak kecil", audio: "えるさいず、ちいさめ" },
        { jp: "最高[さいこう] 32度[ど] / 最低[さいてい] 5度[ど]", romaji: "saikou sanjuuni-do / saitei go-do", id: "Suhu tertinggi 32°C / terendah 5°C", audio: "さいこうさんじゅうにど、さいていごど" },
        { jp: "降水[こうすい] 確率[かくりつ] 70%", romaji: "kousui kakuritsu nanajuppaasento", id: "Peluang turun hujan 70%", audio: "こうすいかくりつななじゅっぱーせんと" }
      ]
    },
    {
      id: "dosage-quantity",
      title: "Dosis Obat & Berat Bahan",
      note: "Sering muncul di apotek (薬局[やっきょく]) dan bagian daging/sayur supermarket.",
      items: [
        { jp: "1回[かい] 2錠[じょう] / 1包[ほう]", romaji: "ikkai nijou / iphou", id: "2 tablet / 1 saset sekali minum", audio: "いっかいにじょう、いっぽう" },
        { jp: "300グラム / 2パック", romaji: "sanbyaku guramu / ni pakku", id: "300 gram / 2 pak", audio: "さんびゃくぐらむ、にぱっく" },
        { jp: "賞味[しょうみ] 期限[きげん] / 消費[しょうひ] 期限[きげん]", romaji: "shoumi kigen / shouhi kigen", id: "Baik sebelum / kedaluwarsa wajib konsumsi", audio: "しょうみきげん、しょうひきげん" },
        { jp: "2名[めい]様[さま] 19時[じ] 予約[よやく]", romaji: "nimeisama juukuji yoyaku", id: "Reservasi 2 orang pukul 19.00", audio: "にめいさまじゅうくじよやく" }
      ]
    }
  ];

  var signboardGlossary = [
    { jp: "営業中[えいぎょうちゅう]", romaji: "Eigyou-chuu", id: "Sedang buka", note: "Papan depan toko / restoran", audio: "えいぎょうちゅう", keepKanji: true },
    { jp: "準備中[じゅんびちゅう]", romaji: "Junbi-chuu", id: "Sedang persiapan / belum buka", note: "Tunggu sampai jam buka", audio: "じゅんびちゅう", keepKanji: true },
    { jp: "定休日[ていきゅうび]", romaji: "Teikyuubi", id: "Hari libur tetap toko", note: "Tutup rutin setiap minggu", audio: "ていきゅうび", keepKanji: true },
    { jp: "本日[ほんじつ] 休業[きゅうぎょう]", romaji: "Honjitsu kyuugyou", id: "Hari ini tutup", note: "Biasanya di pintu masuk", audio: "ほんじつきゅうぎょう", keepKanji: true },
    { jp: "撮影[さつえい] 禁止[きんし]", romaji: "Satsuei kinshi", id: "Dilarang memotret / merekam", note: "Museum, klinik, & area kerja", audio: "さつえいきんし", keepKanji: true },
    { jp: "立入[たちいり] 禁止[きんし]", romaji: "Tachiiri kinshi", id: "Dilarang masuk", note: "Area staf atau berbahaya", audio: "たちいりきんし", keepKanji: true },
    { jp: "土足[どそく] 厳禁[げんきん]", romaji: "Dosoku genkin", id: "Dilarang memakai sepatu luar", note: "Ganti sandal / lepas sepatu", audio: "どそくげんきん", keepKanji: true },
    { jp: "禁煙[きんえん] / 喫煙所[きつえんじょ]", romaji: "Kin'en / Kitsuenjo", id: "Dilarang merokok / area merokok", note: "Perhatikan batas area stasiun", audio: "きんえん、きつえんじょ", keepKanji: true },
    { jp: "アレルギー 表示[ひょうじ]", romaji: "Arerugii hyouji", id: "Label alergen makanan", note: "Cek 卵[たまご], 乳[ちち], 小麦[こむぎ], えび", audio: "あれるぎーひょうじ", keepKanji: true },
    { jp: "おかわり 無料[むりょう]", romaji: "Okawari muryou", id: "Gratis tambah porsi", note: "Umum di kedai 定食[ていしょく]", audio: "おかわりむりょう", keepKanji: true },
    { jp: "試着室[しちゃくしつ]", romaji: "Shichakushitsu", id: "Ruang pas baju", note: "Tanya staf sebelum masuk", audio: "しちゃくしつ", keepKanji: true },
    { jp: "会計[かいけい] / お 釣[つ]り", romaji: "Kaikei / O-tsuri", id: "Kasir pembayaran / uang kembalian", note: "Ikuti panah menuju レジ", audio: "かいけい、おつり", keepKanji: true },
    { jp: "故障中[こしょうちゅう]", romaji: "Koshou-chuu", id: "Sedang rusak / tidak berfungsi", note: "ATM, toilet, atau mesin tiket", audio: "こしょうちゅう", keepKanji: true },
    { jp: "節電[せつでん] / 省[しょう]エネ", romaji: "Setsuden / Shou-ene", id: "Hemat listrik / hemat energi", note: "Poster kantor & apartemen", audio: "せつでん、しょうえね", keepKanji: true },
    { jp: "燃[も]える ごみ / 燃[も]えない ごみ", romaji: "Moeru gomi / Moenai gomi", id: "Sampah bakar / tidak bisa dibakar", note: "Cek jadwal buang daerahmu", audio: "もえるごみ、もえないごみ", keepKanji: true },
    { jp: "不在[ふざい] 連絡票[れんらくひょう]", romaji: "Fuzai renrakuhyou", id: "Surat pemberitahuan paket gagal antar", note: "Pindai QR untuk 再配達[さいはいたつ]", audio: "ふざいれんらくひょう", keepKanji: true },
    { jp: "緊急[きんきゅう] 地震[じしん] 速報[そくほう]", romaji: "Kinkyuu jishin sokuhou", id: "Peringatan dini gempa bumi", note: "Lindungi kepala & jauhi kaca", audio: "きんきゅうじしんそくほう", keepKanji: true },
    { jp: "避難[ひなん] 経路[けいろ] / 非常口[ひじょうぐち]", romaji: "Hinan keiro / Hijouguchi", id: "Jalur evakuasi / pintu darurat", note: "Lampu hijau di lorong gedung", audio: "ひなんけいろ、ひじょうぐち", keepKanji: true },
    { jp: "運転[うんてん] 見合[みあ]わせ", romaji: "Unten miawase", id: "Operasional kereta ditunda sementara", note: "Papan layar LCD stasiun", audio: "うんてんみあわせ", keepKanji: true },
    { jp: "遅延[ちえん] 証明書[しょうめいしょ]", romaji: "Chien shoumeisho", id: "Surat keterangan kereta terlambat", note: "Ambil di gerbang / situs web", audio: "ちえんしょうめいしょ", keepKanji: true },
    { jp: "問診票[もんしんひょう] / 処方[しょほう]せん", romaji: "Monshinhyou / Shohousen", id: "Formulir gejala / resep obat", note: "Bawa ke apotek (薬局[やっきょく])", audio: "もんしんひょう、しょほうせん", keepKanji: true },
    { jp: "休暇届[きゅうかとどけ] / 承認[しょうにん]", romaji: "Kyuuka todoke / Shounin", id: "Formulir cuti / persetujuan atasan", note: "Ajukan sebelum hari libur", audio: "きゅうかとどけ、しょうにん", keepKanji: true }
  ];

  var miniTasks = [
    {
      id: "task-late",
      title: "Kirim Pesan Telat ke Rekan",
      prompt: "Kereta tertunda akibat hujan deras. Kamu akan terlambat 20 menit.",
      modelJp: "すみません。大雨[おおあめ]で 電車[でんしゃ]が 止[と]まって いて、20分[ぷん] 遅[おく]れます。先[さき]に 始[はじ]めて ください。",
      modelRomaji: "Sumimasen. Ooame de densha ga tomatte ite, nijuppun okuremasu. Saki ni hajimete kudasai.",
      modelId: "Maaf. Karena hujan lebat keretanya berhenti, saya telat 20 menit. Silakan mulai duluan.",
      audio: "すみません。おおあめででんしゃがとまっていて、にじゅっぷんおくれます。さきにはじめてください。"
    },
    {
      id: "task-allergy",
      title: "Sampaikan Pantangan di Restoran",
      prompt: "Kamu ingin memesan ramen tanpa daging babi dan tanpa alkohol.",
      modelJp: "すみません、宗教上[しゅうきょうじょう]の 理由[りゆう]で 豚肉[ぶたにく]と お 酒[さけ]が 食[た]べられません。抜[ぬ]きに できますか。",
      modelRomaji: "Sumimasen, shuukyoujou no riyuu de butaniku to o-sake ga taberaremasen. Nuki ni dekimasu ka.",
      modelId: "Permisi, karena alasan agama saya tidak bisa makan babi dan alkohol. Apakah bisa tanpa itu?",
      audio: "すみません、しゅうきょうじょうのりゆうでぶたにくとおさけがたべられません。ぬきにできますか。"
    },
    {
      id: "task-dayoff",
      title: "Minta Izin Cuti ke Atasan",
      prompt: "Minta izin cuti Jumat depan untuk urusan kantor kota.",
      modelJp: "部長[ぶちょう]、来週[らいしゅう]の 金曜日[きんようび]、市役所[しやくしょ]の 手続[てつづ]きで お 休[やす]みを いただいても よろしいでしょうか。",
      modelRomaji: "Buchou, raishuu no kinyoubi, shiyakusho no tetsuzuki de o-yasumi o itadaite mo yoroshii deshou ka.",
      modelId: "Pak/Bu Kepala Bagian, bolehkah Jumat depan saya izin libur untuk mengurus administrasi di balai kota?",
      audio: "ぶちょう、らいしゅうのきんようび、しやくしょのてつづきでおやすみをいただいてもよろしいでしょうか。"
    },
    {
      id: "task-clinic",
      title: "Jelaskan Gejala di Klinik",
      prompt: "Sejak kemarin malam demam 38 derajat dan tenggorokan sakit.",
      modelJp: "きのうの 夜[よる]から 38度[ど]の 熱[ねつ]が あって、のどが とても 痛[いた]いです。マイナ 保険証[ほけんしょう]を 持[も]って きました。",
      modelRomaji: "Kinou no yoru kara sanjuuhachi-do no netsu ga atte, nodo ga totemo itai desu. Maina hokenshou o motte kimashita.",
      modelId: "Sejak semalam saya demam 38 derajat dan tenggorokan sangat sakit. Saya membawa kartu MyNa.",
      audio: "きのうのよるからさんじゅうはちどのねつがあって、のどがとてもいたいです。まいなほけんしょうをもってきました。"
    },
    {
      id: "task-redelivery",
      title: "Pahami Resi Gagal Antar",
      prompt: "Kamu menemukan surat pemberitahuan paket gagal antar di kotak pos dan ingin pengiriman ulang jam 18–20.",
      modelJp: "QR[きゅーあーる] コードから 再配達[さいはいたつ]を 申[もう]し 込[こ]んで、18時[じ]から 20時[じ]の 間[あいだ]に 届[とど]けて もらいます。",
      modelRomaji: "QR koodo kara saihaitatsu o moushikonde, juuhachiji kara nijuuji no aida ni todokete moraimasu.",
      modelId: "Saya mendaftar pengantaran ulang lewat kode QR agar diantar antara pukul 18.00–20.00.",
      audio: "きゅーあーるこーどからさいはいたつをもうしこんで、じゅうはちじからにじゅうじのあいだにとどけてもらいます。"
    },
    {
      id: "task-disaster",
      title: "Tanya Tempat Evakuasi",
      prompt: "Setelah gempa besar, tanyakan lokasi tempat evakuasi terdekat.",
      modelJp: "すみません、この 近[ちか]くの 避難所[ひなんじょ]は どこですか。今[いま] 行[い]った ほうが いいでしょうか。",
      modelRomaji: "Sumimasen, kono chikaku no hinanjo wa doko desu ka. Ima itta hou ga ii deshou ka.",
      modelId: "Permisi, tempat evakuasi terdekat di sebelah mana? Apakah sebaiknya pergi sekarang?",
      audio: "すみません、このちかくのひなんじょはどこですか。いまいったほうがいいでしょうか。"
    }
  ];

  root.MNN_IRODORI_A2_POCKET = {
    emergencyPhrases: emergencyPhrases,
    numbersAndCounters: numbersAndCounters,
    signboardGlossary: signboardGlossary,
    miniTasks: miniTasks
  };
})(typeof window !== "undefined" ? window : globalThis);
