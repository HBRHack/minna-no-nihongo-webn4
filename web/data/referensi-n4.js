/* REFERENSI RESMI BUKU MINNA NO NIHONGO II (BAB 26–50) + PANDUAN SURVIVE & HIDUP DI JEPANG (TANPA KUIS)
 * Urutan: 12 Modul Resmi Buku Minna II (8 Hidup & Budaya + 4 Lampiran Tata Bahasa) → 11 Modul Survive & Kerja Jepang.
 * Seluruh Kanji pada 12 modul buku baru memakai format furigana ketat 漢字[かな]; field audio bersih kana untuk TTS.
 */
window.MNN_N4_REFERENCES = [
  /* ===== BAGIAN 1A: REFERENSI RESMI BUKU MINNA NO NIHONGO II — HIDUP & BUDAYA (8 MODUL) ===== */
  {
    id: "mnn2_toko_jasa_dan_kamar",
    category: "buku_hidup",
    icon: "🏠",
    title: "Toko Jasa Lokal & Denah Apartemen (Bab 27–28)",
    subtitle: "Kosakata layanan sekitar tempat tinggal, kelas kursus lokal, serta istilah sewa kamar & denah hunian dari Minna II Bab 27–28.",
    summary: "Saat mencari tempat tinggal atau kebutuhan harian di Jepang, Anda akan sering bertemu istilah denah seperti 1K・1DK・2LDK serta jenis toko jasa lokal (クリーニング・修理[しゅうり]・美容院[びよういん]) tanpa terjemahan Inggris.",
    items: [
      { jp: "クリーニング屋[や] / 修理[しゅうり]屋[や]", read: "kuriiningu-ya / shuuri-ya", id: "Toko laundry dry-clean / Bengkel perbaikan barang & sepatu", note: "Biasa ada di dekat stasiun. Cek jam buka dan tanda 定休日[ていきゅうび] (hari libur rutin).", audio: "クリーニングや。しゅうりや" },
      { jp: "美容院[びよういん] / 床屋[とこや]", read: "biyouin / tokoya", id: "Salon rambut (pria & wanita) / Pangkas rambut pria", note: "Di 美容院[びよういん] umumnya perlu reservasi (予約[よやく]) terlebih dahulu lewat aplikasi atau telepon.", audio: "びよういん。とこや" },
      { jp: "〜教室[きょうしつ] (料理[りょうり]・ヨガ・英会話[えいかいわ])", read: "~kyoushitsu (ryouri / yoga / eikaiwa)", id: "Kelas kursus lokal (memasak, yoga, percakapan Inggris)", note: "Muncul di Bab 27 bersama bentuk potensial (習[なら]えます). Cek papan pengumuman 公民館[こうみんかん] untuk kelas murah.", audio: "りょうりきょうしつ。えいかいわきょうしつ" },
      { jp: "1K / 1DK / 2LDK", read: "wan-kee / wan-dii-kee / nii-eru-dii-kee", id: "1 Kamar+Dapur kecil / 1 Kamar+Ruang makan-dapur / 2 Kamar+Ruang tamu-makan-dapur", note: "K = Kitchen (< 4,5 畳[じょう]), DK = Dining Kitchen (4,5–8 畳[じょう]), LDK = Living Dining Kitchen (≥ 8 畳[じょう]).", audio: "ワンケー。ワンディーケー。にエルディーケー" },
      { jp: "和室[わしつ] / 洋室[ようしつ] / 畳[たたみ]", read: "washitsu / youshitsu / tatami", id: "Kamar gaya Jepang / Kamar gaya Barat / Tikar lantai tatami", note: "Ukuran kamar Jepang dihitung dalam 畳[じょう] (1 畳[じょう] ≈ 1,62 m²). Contoh: 6 畳[じょう] = sekitar 9,7 m².", audio: "わしつ。ようしつ。たたみ" },
      { jp: "押[お]し入[い]れ / クローゼット / 網戸[あみど]", read: "oshiire / kuroozetto / amido", id: "Lemari pintu geser kamar Jepang / Lemari gantung / Pintu kasa nyamuk", note: "押[お]し入[い]れ dirancang untuk menyimpan 布団[ふとん] (kasur lipat futon).", audio: "おしいれ。クローゼット。あみど" },
      { jp: "管理人[かんりにん] / 大家[おおや]さん / 不動産屋[ふどうさんや]", read: "kanrinin / ooya-san / fudousan-ya", id: "Pengelola gedung / Pemilik apartemen / Agen properti", note: "Bila ada kebocoran atau kerusakan fasilitas, segera hubungi 管理人[かんりにん] atau 大家[おおや]さん.", audio: "かんりにん。おおやさん。ふどうさんや" },
      { jp: "家賃[やちん] / 共益費[きょうえきひ] / 駐車場[ちゅうしゃじょう]", read: "yachin / kyouekihi / chuushajou", id: "Uang sewa bulanan / Biaya perawatan area bersama / Tempat parkir", note: "Selain 家賃[やちん], periksa kontrak apakah ada 敷金[しききん] (deposit) dan 礼金[れいきん] (uang terima kasih hangus).", audio: "やちん。きょうえきひ。ちゅうしゃじょう" }
    ]
  },
  {
    id: "mnn2_barang_hilang_dan_kerusakan",
    category: "buku_hidup",
    icon: "🧳",
    title: "Barang Hilang & Laporan Kerusakan (Bab 29)",
    subtitle: "Kosakata saat tertinggal barang di kereta (網棚[あみだな]) atau melapor ke pos polisi (交番[こうばん]) beserta deskripsi kerusakan.",
    summary: "Referensi Minna II Bab 29 memadukan kata kerja otomatis (壊[こわ]れる・割[わ]れる・折[お]れる・破[やぶ]れる) dengan kosakata barang hilang (忘[わす]れ物[もの]・落[お]とし物[もの]) yang wajib dipakai saat melapor ke petugas stasiun.",
    items: [
      { jp: "忘[わす]れ物[もの] / 落[お]とし物[もの]", read: "wasuremono / otoshimono", id: "Barang yang tertinggal / Barang yang jatuh (hilang)", note: "Ucapkan 「財布[さいふ]を 落[お]としました」 (dompet jatuh) atau 「電車[でんしゃ]に 忘[わす]れました」 (tertinggal di kereta).", audio: "わすれもの。おとしもの" },
      { jp: "網棚[あみだな] / 駅員室[えきいんしつ] / 交番[こうばん]", read: "amidana / ekiinshitsu / kouban", id: "Rak atas kepala di kereta / Ruang petugas stasiun / Pos polisi", note: "Jika tertinggal di kereta, lapor dulu ke 駅員室[えきいんしつ]; setelah beberapa hari biasanya dipindah ke kantor polisi (警察署[けいさつしょ]).", audio: "あみだな。えきいんしつ。こうばん" },
      { jp: "書類[しょるい] / 免許証[めんきょしょう] / 印鑑[いんかん]", read: "shorui / menkyoshou / inkan", id: "Dokumen penting / SIM (surat izin mengemudi) / Stempel pribadi", note: "Catat nomor penting kartu dan foto dokumen di HP agar laporan 紛失届[ふんしつとどけ] (laporan kehilangan) cepat.", audio: "しょるい。めんきょしょう。いんかん" },
      { jp: "壊[こわ]れる / 割[わ]れる / 折[お]れる", read: "kowareru / wareru / oreru", id: "Rusak (mesin/benda) / Pecah berkeping (kaca/piring) / Patah (kayu/tulang/tangkai)", note: "Bentuk hasil Bab 29: 壊[こわ]れています (sedang dalam keadaan rusak), 割[わ]れています (pecah).", audio: "こわれる。われる。おれる" },
      { jp: "破[やぶ]れる / 汚[よご]れる / 外[はず]れる", read: "yabureru / yogoreru / hazureru", id: "Robek (kertas/kain) / Kotor (terkena noda) / Copot/lepas (kancing/tutup)", note: "Contoh: 「ボタンが 外[はず]れています」 (kancingnya lepas), 「シャツが 汚[よご]れました」 (kemejanya kotor).", audio: "やぶれる。よごれる。はずれる" },
      { jp: "色[いろ]・形[かたち]・大[おお]きさ・模様[もよう]", read: "iro / katachi / ookisa / moyou", id: "Warna · Bentuk · Ukuran · Motif (ciri barang hilang)", note: "Sebutkan ciri secara berurutan: warna + motif + jenis (例[れい]: 黒[くろ]い 革[かわ]の かばん).", audio: "いろ。かたち。おおきさ。もよう" },
      { jp: "丸[まる]い / 四角[しかく]い / 細長[ほそなが]い", read: "marui / shikakui / hosonagai", id: "Bulat / Kotak (segi empat) / Panjang & ramping", note: "Berguna untuk mendeskripsikan payung, dompet, kotak kacamata, atau botol.", audio: "まるい。しかくい。ほそながい" },
      { jp: "〜側[がわ] / 〜辺[へん] / 真[ま]ん中[なか]", read: "~gawa / ~hen / mannaka", id: "Sebelah/sisi ~ / Sekitar area ~ / Tepat di tengah", note: "Contoh posisi barang: 「前[まえ]の 車両[しゃりょう]の 窓側[まどがわ]」 (sisi jendela gerbong depan).", audio: "がわ。へん。まんなか" }
    ]
  },
  {
    id: "mnn2_bencana_dan_tas_darurat",
    category: "buku_hidup",
    icon: "🚨",
    title: "Tas Darurat, Bencana Alam & Reaksi Emosi (Bab 30 & 39)",
    subtitle: "Daftar isi 非常袋[ひじょうぶくろ] (persiapan ～ておきます Bab 30) plus kosakata bencana, gangguan kota, & reaksi perasaan (Bab 39).",
    summary: "Buku Minna II Bab 30 menekankan persiapan sebelum bencana (準備[じゅんび]して おきます), sedangkan Bab 39 melatih cara menyebutkan sebab akibat bencana/kecelakaan serta perasaan yang timbul karenanya.",
    items: [
      { jp: "非常袋[ひじょうぶくろ] / 非常食[ひじょうしょく]", read: "hijoubukuro / hijoushoku", id: "Tas siaga darurat / Makanan tahan lama darurat", note: "Simpan 非常袋[ひじょうぶくろ] dekat pintu keluar (玄関[げんかん]) dan periksa tanggal kedaluwarsa tiap setengah tahun.", audio: "ひじょうぶくろ。ひじょうしょく" },
      { jp: "懐中電灯[かいちゅうでんとう] / 乾電池[かんでんち] / モバイルバッテリー", read: "kaichuu dentou / kandenchi / mobairu batterii", id: "Senter / Baterai kering / Powerbank", note: "Pastikan powerbank terisi penuh saat ada peringatan 台風[たいふう] (topan).", audio: "かいちゅうでんとう。かんでんち" },
      { jp: "軍手[ぐんて] / 救急箱[きゅうきゅうばこ] / 笛[ふえ]", read: "gunte / kyuukyuubako / fue", id: "Sarung tangan kerja kain / Kotak P3K / Peluit darurat", note: "軍手[ぐんて] melindungi tangan dari pecahan kaca; 笛[ふえ] dipakai untuk meminta tolong bila terjebak.", audio: "ぐんて。きゅうきゅうばこ。ふえ" },
      { jp: "地震[じしん] / 津波[つなみ] / 台風[たいふう] / 洪水[こうずい]", read: "jishin / tsunami / taifuu / kouzui", id: "Gempa bumi / Tsunami / Topan / Banjir", note: "Gunakan partikel で pada Bab 39 untuk sebab: 「台風[たいふう]で 電車[でんしゃ]が 止[と]まりました」.", audio: "じしん。つなみ。たいふう。こうずい" },
      { jp: "火事[かじ] / 停電[ていでん] / 断水[だんすい]", read: "kaji / teiden / dansui", id: "Kebakaran / Pemadaman listrik / Air mati", note: "Saat 地震[じしん] besar, bila keluar mengungsi matikan sekring listrik (ブレーカー) agar mencegah 火事[かじ].", audio: "かじ。ていでん。だんすい" },
      { jp: "交通事故[こうつうじこ] / 渋滞[じゅうたい] / 事故[じこ]", read: "koutsuu jiko / juutai / jiko", id: "Kecelakaan lalu lintas / Kemacetan parah / Insiden", note: "Saat telat kerja karena 電車[でんしゃ]の 事故[じこ], minta 遅延証明書[ちえんしょうめいしょ] di gerbang stasiun.", audio: "こうつうじこ。じゅうたい" },
      { jp: "安心[あんしん]します / びっくりします / がっかりします", read: "anshin shimasu / bikkuri shimasu / gakkari shimasu", id: "Merasa lega / Terkejut kaget / Kecewa berat", note: "Bentuk sebab Bab 39: 「ニュースを 聞[き]いて、びっくりしました」 (Kaget mendengar berita).", audio: "あんしんします。びっくりします。がっかりします" },
      { jp: "心配[しんぱい]します / 恥[は]ずかしい / 複雑[ふくざつ]", read: "shinpai shimasu / hazukashii / fukuzatsu", id: "Khawatir / Malu / Rumit (perasaan atau masalah)", note: "Kata kerja/sifat emosi sering dipasangkan dengan bentuk て sebagai penyebab langsung.", audio: "しんぱいします。はずかしい。ふくざつ" }
    ]
  },
  {
    id: "mnn2_pendidikan_dan_kursus",
    category: "buku_hidup",
    icon: "🎓",
    title: "Sistem Pendidikan Jepang & Kursus Hobi (Bab 31 & 48)",
    subtitle: "Jenjang sekolah di Jepang dari TK sampai Pascasarjana (Bab 31) serta daftar les tradisional/modern (習[なら]い事[ごと], Bab 48).",
    summary: "Jenjang wajib belajar Jepang adalah 9 tahun (6 tahun SD + 3 tahun SMP). Informasi ini sering muncul di percakapan rencana masa depan (～つもり・～予定[よてい], Bab 31) dan cerita anak yang les (習[なら]い事[ごと], Bab 48).",
    items: [
      { jp: "幼稚園[ようちえん] / 保育園[ほいくえん]", read: "youchien / hoikuen", id: "Taman kanak-kanak (TK) / Tempat penitipan anak (Daycare)", note: "保育園[ほいくえん] khusus bagi anak yang kedua orang tuanya bekerja penuh waktu.", audio: "ようちえん。ほいくえん" },
      { jp: "小学校[しょうがっこう] (6年[ねん]) / 中学校[ちゅうがっこう] (3年[ねん])", read: "shougakkou / chuugakkou", id: "Sekolah Dasar (SD, 6 thn) / Sekolah Menengah Pertama (SMP, 3 thn)", note: "Keduanya termasuk 義務教育[ぎむきょういく] (pendidikan wajib) di Jepang.", audio: "しょうがっこう。ちゅうがっこう" },
      { jp: "高校[こうこう] (高等[こうとう]学校[がっこう]) / 専門学校[せんもんがっこう]", read: "koukou / senmon gakkou", id: "SMA (3 thn) / Sekolah Vokasi Kejuruan (2–3 thn)", note: "Lulusan 専門学校[せんもんがっこう] (desain, IT, otomotif, tata boga) sangat diminati industri Jepang.", audio: "こうこう。せんもんがっこう" },
      { jp: "大学[だいがく] / 大学院[だいがくいん] / 留学[りゅうがく]", read: "daigaku / daigakuin / ryuugaku", id: "Universitas (S1, 4 thn) / Pascasarjana (S2/S3) / Studi ke luar negeri", note: "Tahun ajaran baru Jepang dimulai setiap bulan April (4月[がつ]) dan lulus bulan Maret (3月[がつ]).", audio: "だいがく。だいがくいん。りゅうがく" },
      { jp: "入学式[にゅうがくしき] / 卒業式[そつぎょうしき] / 試験[しけん]", read: "nyuugakushiki / sotsugyoushiki / shiken", id: "Upacara masuk sekolah / Upacara kelulusan / Ujian", note: "Pada bulan Maret–April, bunga 桜[さくら] (sakura) mekar bertepatan dengan masa 卒業[そつぎょう] dan 入学[にゅうがく].", audio: "にゅうがくしき。そつぎょうしき。しけん" },
      { jp: "書道[しょどう] / 茶道[さどう] / 華道[かどう]", read: "shodou / sadou / kadou", id: "Kaligrafi Jepang / Upacara minum teh / Seni merangkai bunga (Ikebana)", note: "Akhiran 道[どう] berarti 'jalan/seni disiplin'. Banyak tersedia kelas percobaan (体験[たいけん]).", audio: "しょどう。さどう。かどう" },
      { jp: "空手[からて] / 柔道[じゅうどう] / 剣道[けんどう]", read: "karate / juudou / kendou", id: "Karate / Judo / Kendo (seni pedang bambu)", note: "Sering muncul bersama kalimat kausatif Bab 48: 「子[こ]どもに 空手[からて]を 習[なら]わせます」.", audio: "からて。じゅうどう。けんどう" },
      { jp: "塾[じゅく] / 習[なら]い事[ごと] / 英会話[えいかいわ]", read: "juku / naraigoto / eikaiwa", id: "Bimbingan belajar (Bimbel) / Kursus & les / Percakapan bahasa Inggris", note: "Banyak pelajar Jepang pergi ke 塾[じゅく] sepulang sekolah untuk persiapan ujian masuk SMA/Universitas.", audio: "じゅく。ならいごと。えいかいわ" }
    ]
  },
  {
    id: "mnn2_cuaca_dan_wisata",
    category: "buku_hidup",
    icon: "🌤️",
    title: "Ramalan Cuaca & Brosur Wisata (Bab 32 & 35)",
    subtitle: "Istilah 天気予報[てんきよほう] (晴[は]れ・曇[くも]り・降水確率[こうすいかくりつ]) untuk Bab 32 (～でしょう) dan istilah brosur wisata untuk Bab 35.",
    summary: "Memahami kosakata ramalan cuaca memudahkan Anda menyimak berita pagi TV dan merencanakan perjalanan dengan tepat, terutama saat musim hujan (梅雨[つゆ]) dan musim topan (台風[たいふう]).",
    items: [
      { jp: "晴[は]れ / 曇[くも]り / 雨[あめ] / 雪[ゆき]", read: "hare / kumori / ame / yuki", id: "Cerah / Mendung (berawan) / Hujan / Salju", note: "Tanda ramalan TV: ☀ = 晴[は]れ, ☁ = 曇[くも]り, ☂ = 雨[あめ], ☃ = 雪[ゆき].", audio: "はれ。くもり。あめ。ゆき" },
      { jp: "〜のち〜 / 〜一時[いちじ]〜 / ところにより", read: "~nochi~ / ~ichiji~ / tokoro ni yori", id: "Kemudian berubah menjadi / Sementara diselingi / Di beberapa wilayah", note: "Contoh: 「曇[くも]り のち 雨[あめ]」 = mendung lalu hujan. 「ところにより 雨[あめ]」 = hujan lokal di sebagian tempat.", audio: "のち。いちじ。ところにより" },
      { jp: "降水確率[こうすいかくりつ] / 最高気温[さいこうきおん] / 最低気温[さいていきおん]", read: "kousui kakuritsu / saikou kion / saitei kion", id: "Kemungkinan hujan (%) / Suhu tertinggi / Suhu terendah", note: "Bila 降水確率[こうすいかくりつ] ≥ 50%, sebaiknya bawa payung lipat (折[お]りたたみ傘[がさ]).", audio: "こうすいかくりつ。さいこうきおん。さいていきおん" },
      { jp: "雷[かみなり] / 霧[きり] / 強風[きょうふう] / 湿気[しっけ]", read: "kaminari / kiri / kyoufuu / shikke", id: "Petir/guntur / Kabut / Angin kencang / Kelembapan udara", note: "Musim panas Jepang sangat lembap (湿気[しっけ]が 高[たか]い) dan sering terjadi 夕立[ゆうだち] (hujan petir sore).", audio: "かみなり。きり。きょうふう。しっけ" },
      { jp: "梅雨[つゆ] / 花粉症[かふんしょう] / 熱中症[ねっちゅうしょう]", read: "tsuyu / kafunshou / necchuushou", id: "Musim hujan (Juni–Juli) / Alergi serbuk sari / Sengatan panas (heatstroke)", note: "Tiga istilah kesehatan musim wajib di Jepang: 花粉症[かふんしょう] (semi), 梅雨[つゆ] (awal panas), 熱中症[ねっちゅうしょう] (puncak panas).", audio: "つゆ。かふんしょう。ねっちゅうしょう" },
      { jp: "旅館[りょかん] / 温泉[おんせん] / 露天風呂[ろてんぶろ]", read: "ryokan / onsen / rotenburo", id: "Penginapan tradisional Jepang / Pemandian air panas / Kolam onsen terbuka", note: "Di 旅館[りょかん] biasanya harga sudah termasuk 朝夕食[あさゆうしょく] (sarapan & makan malam kaiseki).", audio: "りょかん。おんせん。ろてんぶろ" },
      { jp: "案内書[あんないしょ] / 景色[けしき] / お土産[みやげ]", read: "annaisho / keshiki / omiyage", id: "Buku panduan wisata / Pemandangan / Oleh-oleh khas daerah", note: "Budaya kantor Jepang: pulang dari liburan di daerah selalu membawa お土産[みやげ] kotak isi kue satuan untuk rekan.", audio: "あんないしょ。けしき。おみやげ" },
      { jp: "指定席[していせき] / 自由席[じゆうせき] / 片道[かたみち]・往復[おうふく]", read: "shiteiseki / jiyuuseki / katamichi / oufuku", id: "Kursi bernomor (reservasi) / Kursi bebas / Sekali jalan · Pulang pergi", note: "Pada musim sibuk seperti ゴールデンウィーク atau お盆[ぼん], selalu pesan 指定席[していせき].", audio: "していせき。じゆうせき。かたみち。おうふく" }
    ]
  },
  {
    id: "mnn2_memasak_dan_bumbu",
    category: "buku_hidup",
    icon: "🍳",
    title: "Cara Memasak & Bumbu Dapur Jepang (Bab 34)",
    subtitle: "Kata kerja memasak langkah demi langkah (～とおりに・～あとで) dan nama bumbu dasar dapur di resep & supermarket Jepang.",
    summary: "Saat mengikuti resep Jepang (レシピ) atau memasak di rumah sendiri, kata kerja teknik masak (焼[や]く・煮[に]る・炒[いた]める・揚[あ]げる・蒸[む]す) serta kanji bumbu (醤油[しょうゆ]・味噌[みそ]・酢[す]) paling sering muncul di kemasan.",
    items: [
      { jp: "切[き]る / 洗[あら]う / 皮[かわ]を むく", read: "kiru / arau / kawa o muku", id: "Memotong / Mencuci / Mengupas kulit (sayur/buah)", note: "Langkah awal resep Bab 34: 「野菜[やさい]を 洗[あら]った あとで、細[こま]かく 切[き]ります」.", audio: "きる。あらう。かわをむく" },
      { jp: "焼[や]く / 炒[いた]める / 揚[あ]げる", read: "yaku / itameru / ageru", id: "Memanggang / Menumis (dengan sedikit minyak) / Menggoreng (minyak banyak)", note: "Bedakan: 焼[や]き魚[ざかな] (ikan bakar), 野菜炒[やさいいた]め (tumis sayur), 唐揚[からあ]げ (ayam goreng).", audio: "やく。いためる。あげる" },
      { jp: "煮[に]る / 蒸[む]す / ゆでる", read: "niru / musu / yuderu", id: "Merebus dengan bumbu (semur) / Mengukus / Merebus air biasa", note: "Contoh: 卵[たまご]を ゆでる (rebus telur), 肉[にく]じゃがを 煮[に]る (masak semur daging-kentang).", audio: "にる。むす。ゆでる" },
      { jp: "混[ま]ぜる / 炊[た]く / 温[あたた]める", read: "mazeru / taku / atatameru", id: "Mengaduk / Menanak nasi (rice cooker) / Menghangatkan", note: "炊飯器[すいはんき] adalah penanak nasi listrik (rice cooker).", audio: "まぜる。たく。あたためる" },
      { jp: "醤油[しょうゆ] / 味噌[みそ] / みりん", read: "shouyu / miso / mirin", id: "Kecap asin Jepang / Pasta kedelai fermentasi / Mirin (bumbu masak manis)", note: "Catatan halal: みりん dan sebagian 醤油[しょうゆ] mengandung alkohol fermentasi — cek label 原材料名[げんざいりょうめい].", audio: "しょうゆ。みそ。みりん" },
      { jp: "塩[しお] / 砂糖[さとう] / 酢[す]", read: "shio / satou / su", id: "Garam / Gula / Cuka", note: "Tiga dari 5 bumbu pokok Jepang (さしすせそ): 砂糖[さとう] (sa), 塩[しお] (shi), 酢[す] (su), 醤油[しょうゆ] (se), 味噌[みそ] (so).", audio: "しお。さとう。す" },
      { jp: "油[あぶら] / こしょう / ソース", read: "abura / koshou / soosu", id: "Minyak goreng / Lada (merica) / Saus kental gurih", note: "Hati-hati pada kemasan bertuliskan 豚脂[とんし] (lard/lemak babi) atau 動物油脂[どうぶつゆし].", audio: "あぶら。こしょう。ソース" },
      { jp: "鍋[なべ] / フライパン / 包丁[ほうちょう] / まな板[いた]", read: "nabe / furaipan / houchou / manaita", id: "Panci / Wajan penggorengan / Pisau dapur / Talenan", note: "Saat membuang 包丁[ほうちょう] rusak, bungkus koran tebal dan beri tulisan 「キケン」.", audio: "なべ。フライパン。ほうちょう。まないた" }
    ]
  },
  {
    id: "mnn2_warisan_bahan_dan_sifat",
    category: "buku_hidup",
    icon: "🏛️",
    title: "Kesehatan, Warisan Dunia, Bahan & Sifat Orang (Bab 36–38)",
    subtitle: "Kebiasaan sehat (Bab 36), bahan pembuatan & 世界遺産[せかいいさん] (Bab 37), serta sifat kepribadian seseorang (Bab 38).",
    summary: "Menggabungkan referensi tiga bab penting: kosakata gaya hidup sehat (運動[うんどう]・食事[しょくじ]), bahan baku dalam kalimat pasif (～から 作[つく]られる), dan kata sifat menilai karakter seseorang.",
    items: [
      { jp: "木[き] / 石[いし] / 鉄[てつ] / 紙[かみ]", read: "ki / ishi / tetsu / kami", id: "Kayu / Batu / Besi / Kertas", note: "Pola Bab 37: 「で」 untuk bahan yang masih terlihat jelas (木[き]で 作[つく]られています).", audio: "き。いし。てつ。かみ" },
      { jp: "ガラス / プラスチック / 皮[かわ] / 布[ぬの]", read: "garasu / purasuchikku / kawa / nuno", id: "Kaca / Plastik / Kulit (bahan jaket/tas) / Kain", note: "Untuk bahan yang berubah wujud kimia (seperti beras jadi sake), gunakan 「から」: 「米[こめ]から 作[つく]られます」.", audio: "ガラス。プラスチック。かわ。ぬの" },
      { jp: "世界遺産[せかいいさん] / 発明[はつめい] / 発見[はっけん]", read: "sekai isan / hatsumei / hakken", id: "Warisan Dunia (UNESCO) / Penemuan alat baru / Penemuan fakta/tempat", note: "Contoh pasif Bab 37: 「富士山[ふじさん]は 世界遺産[せかいいさん]に 登録[とうろく]されました」.", audio: "せかいいさん。はつめい。はっけん" },
      { jp: "運動[うんどう]不足[ぶそく] / 睡眠[すいみん] / 栄養[えいよう]", read: "undou busoku / suimin / eiyou", id: "Kurang olahraga / Tidur (istirahat) / Nutrisi & gizi", note: "Pola kebiasaan sehat Bab 36: 「毎日[まいにち] 30分[ぷん] 歩[ある]くように しています」.", audio: "うんどうぶそく。すいみん。えいよう" },
      { jp: "まじめ（な） / 熱心[ねっしん]（な） / 責任感[せきにんかん]", read: "majime (na) / nesshin (na) / sekininkan", id: "Serius & tekun / Antusias & rajin / Rasa tanggung jawab", note: "Sifat positif yang paling dicari perusahaan Jepang saat wawancara kerja (Mensetsu).", audio: "まじめ。ねっしん。せきにんかん" },
      { jp: "優[やさ]しい / 厳[きび]しい / 丁寧[ていねい]（な）", read: "yasashii / kibishii / teinei (na)", id: "Baik hati & ramah / Tegas & disiplin / Sopan & teliti", note: "Jangan tertukar: 優[やさ]しい (baik hati) berbeda dengan 易[やさ]しい (mudah/gampang).", audio: "やさしい。きびしい。ていねい" },
      { jp: "失礼[しつれい]（な） / 器用[きよう]（な） / 不器用[ぶきよう]（な）", read: "shitsurei (na) / kiyou (na) / bukiyou (na)", id: "Tidak sopan / Terampil cekatan tangan / Kurang terampil (kaku)", note: "Pada konteks kerja kerajinan atau masak, 手先[てさき]が 器用[きよう] (tangan terampil) adalah pujian besar.", audio: "しつれい。きよう。ぶきよう" },
      { jp: "明[あか]るい / 静[しず]か（な） / 活発[かっぱつ]（な）", read: "akarui / shizuka (na) / kappatsu (na)", id: "Ceria & terbuka / Tenang & kalem / Aktif & energik", note: "Pola Bab 38: 「田中[たなか]さんは 気持[きも]ちが 明[あか]るい 人[ひと]です」.", audio: "あかるい。しずか。かっぱつ" }
    ]
  },
  {
    id: "mnn2_acara_tahunan_salon_berita",
    category: "buku_hidup",
    icon: "🎏",
    title: "Acara Tahunan, Salon Rambut & Berita (Bab 41, 44, 47)",
    subtitle: "Kalender 年中行事[ねんじゅうぎょうじ] & tradisi hadiah (Bab 41), pesan gaya rambut di 美容院[びよういん] (Bab 44), serta kosakata berita (Bab 47).",
    summary: "Tiga topik budaya & kehidupan nyata yang melengkapi paruh akhir buku Minna no Nihongo II: tradisi musiman Jepang, dialog praktis potong rambut, dan istilah berita harian NHK.",
    items: [
      { jp: "お正月[しょうがつ] / 初詣[はつもうで] / お年玉[としだま]", read: "oshougatsu / hatsumoude / otoshidama", id: "Tahun Baru / Kunjungan pertama ke kuil awal tahun / Uang saku tahun baru untuk anak", note: "1–3 Januari banyak toko tutup atau beroperasi jam khusus (年末年始[ねんまつねんし]).", audio: "おしょうがつ。はつもうで。おとしだま" },
      { jp: "お花見[はなみ] / 七夕[たなばた] / お盆[ぼん]", read: "ohanami / tanabata / obon", id: "Piknik melihat sakura (April) / Festival bintang (7 Juli) / Libur arwah leluhur (Agustus)", note: "Pada minggu お盆[ぼん] (pertengahan Agustus), harga tiket kereta/pesawat naik dan jalanan macet (帰省[きせい]).", audio: "おはなみ。たなばた。おぼん" },
      { jp: "七五三[しちごさん] / お中元[ちゅうげん] / お歳暮[せいぼ]", read: "shichigosan / ochuugen / oseibo", id: "Perayaan anak usia 3-5-7 thn / Hadiah musim panas / Hadiah akhir tahun", note: "お中元[ちゅうげん] (Juli) dan お歳暮[せいぼ] (Desember) adalah budaya memberi bingkisan terima kasih kepada atasan/relasi.", audio: "しちごさん。おちゅうげん。おせいぼ" },
      { jp: "カット / 前髪[まえがみ] / すいてください", read: "katto / maegami / suite kudasai", id: "Potong rambut / Poni depan / Tolong tipiskan (layer tipis)", note: "Tunjukkan foto contoh lalu bilang: 「これくらい 短[みじか]く してください」 (pendekkan kira-kira segini).", audio: "カット。まえがみ。すいてください" },
      { jp: "シャンプー / パーマ / カラー", read: "shanpuu / paama / karaa", id: "Cuci rambut (keramas) / Keriting permanen / Cat warna rambut", note: "Banyak 美容院[びよういん] memasang paket 1000円[えん]カット (potong cepat 10 menit tanpa keramas).", audio: "シャンプー。パーマ。カラー" },
      { jp: "ニュース / 記事[きじ] / 天気予報[てんきよほう]", read: "nyuusu / kiji / tenkiyohou", id: "Berita (TV/radio) / Artikel (koran/web) / Ramalan cuaca", note: "Dipakai bersama kabar Bab 47: 「ニュースによると、〜そうです」 (Menurut berita, katanya...).", audio: "ニュース。きじ。てんきよほう" },
      { jp: "経済[けいざい] / 政治[せいじ] / 選挙[せんきょ]", read: "keizai / seiji / senkyo", id: "Ekonomi / Politik / Pemilihan umum (Pemilu)", note: "Kosakata inti agar bisa menangkap topik utama saat membaca NHK NEWS WEB EASY.", audio: "けいざい。せいじ。せんきょ" },
      { jp: "発表[はっぴょう] / 調査[ちょうさ] / 予定[よてい]", read: "happyou / chousa / yotei", id: "Pengumuman resmi / Survei & penyelidikan / Jadwal rencana", note: "Contoh: 「調査[ちょうさ]に よると、物価[ぶっか]が 上[あ]がるそうです」.", audio: "はっぴょう。ちょうさ。よてい" }
    ]
  },

  /* ===== BAGIAN 1B: LAMPIRAN TATA BAHASA & KOSAKATA WAJIB MINNA NO NIHONGO II (4 MODUL) ===== */
  {
    id: "mnn2_ukuran_dan_satuan",
    category: "buku_lampiran",
    icon: "📏",
    title: "Ukuran, Dimensi & Satuan Lanjutan (Bab 40 & 42)",
    subtitle: "Kata benda dimensi (長[なが]さ・重[おも]さ・高[たか]さ・広[ひろ]さ) dan cara baca satuan panjang, berat, volume, suhu, & persen.",
    summary: "Mengubah kata sifat-い menjadi kata benda ukuran cukup ganti akhiran ～い → ～さ (長[なが]い → 長[なが]さ). Tabel ini merangkum satuan fisik & angka yang paling sering keluar di soal dokkai/choukai N4.",
    items: [
      { jp: "長[なが]さ / 重[おも]さ / 高[たか]さ", read: "nagasa / omosa / takasa", id: "Panjang (m/cm) / Berat (kg/g) / Tinggi (m/cm)", note: "Rumus: [Kata Sifat-い hapus い] ＋ さ → kata benda ukuran (例[れい]: 高[たか]い → 高[たか]さ).", audio: "ながさ。おもさ。たかさ" },
      { jp: "広[ひろ]さ / 深[ふか]さ / 速[はや]さ / 厚[あつ]さ", read: "hirosa / fukasa / hayasa / atsusa", id: "Luas area / Kedalaman / Kecepatan / Ketebalan", note: "Dipakai dalam kalimat tanya Bab 40: 「この プールは 深[ふか]さが どのくらい ありますか」.", audio: "ひろさ。ふかさ。はやさ。あつさ" },
      { jp: "ミリ (mm) / センチ (cm) / メートル (m) / キロ (km)", read: "miri / senchi / meetoru / kiro", id: "Milimeter / Sentimeter / Meter / Kilometer", note: "Tanya panjang: 「何[なん]センチですか」. Awas: 1 km juga dibaca いちキロ (sama seperti 1 kg, bedakan dari konteks).", audio: "ミリ。センチ。メートル。キロ" },
      { jp: "グラム (g) / キログラム (kg) / トン (t)", read: "guramu / kiroguramu / ton", id: "Gram / Kilogram / Ton", note: "Di supermarket Jepang, harga daging/buah sering ditulis per 100g (100グラムあたり).", audio: "グラム。キログラム。トン" },
      { jp: "ミリリットル (ml) / リットル (l) / ㏄ (cc)", read: "miririttoru / rittoru / shii-shii", id: "Mililiter / Liter / Centimeter kubik (setara ml)", note: "Botol minum umum 500 ml dibaca ごひゃくミリリットル; bensin dihitung per リットル.", audio: "ミリリットル。リットル" },
      { jp: "℃ (度[ど]) / マイナス (－)", read: "do / mainasu", id: "Derajat Celsius / Minus (di bawah nol)", note: "Contoh: 38.5℃ = さんじゅうはちてんごど; −3℃ = マイナスさんど.", audio: "ど。マイナスさんど" },
      { jp: "％ (パーセント) / 割[わり] (10%)", read: "paasento / wari", id: "Persen / Persepuluh (1 wari = 10%, 2 wari = 20%, hangaku = 50%)", note: "Di supermarket sering tertulis 「3割[わり]引[び]き」 = diskon 30%!", audio: "パーセント。さんわりびき" },
      { jp: "回[かい] / 倍[ばい] / 度[ど]", read: "kai / bai / do", id: "Kali (frekuensi) / Kali lipat (ganda) / Derajat atau kali", note: "Perubahan bunyi: 1回[いっかい], 6回[ろっかい], 8回[はっかい], 10回[じゅっかい]; 2倍[にばい] (2× lipat).", audio: "いっかい。にばい。いちど" },
      { jp: "面積[めんせき] / ㎡ (平方[へいほう]メートル)", read: "menseki / heihou meetoru", id: "Luas wilayah / Meter persegi (m²)", note: "Wajib muncul di brosur apartemen bersama jumlah 畳[じょう] (tikar tatami).", audio: "めんせき。へいほうメートル" },
      { jp: "時速[じそく] 〜キロ / 約[やく]〜 / 以内[いない]・以上[いじょう]・以下[いか]", read: "jisoku ~kiro / yaku~ / inai / ijou / ika", id: "Kecepatan ~km/jam / Kira-kira / Maksimal dalam · ≥ · ≤", note: "10日[とおか]以内[いない] berarti paling lambat dalam 10 hari (termasuk hari ke-10).", audio: "じそく。やく。いない。いじょう。いか" }
    ]
  },
  {
    id: "mnn2_pasangan_jidoshi_tadoshi",
    category: "buku_lampiran",
    icon: "⚖️",
    title: "14 Pasangan Wajib 自動詞[じどうし] vs 他動詞[たどうし] (Bab 29–30)",
    subtitle: "Daftar lengkap 14 pasangan kata kerja otomatis (partikel が) vs disengaja (partikel を) — jebakan nomor 1 di ujian JLPT N4.",
    summary: "自動詞[じどうし] (intransitif) fokus pada benda & keadaan alami (partikel が ＋ ています), sedangkan 他動詞[たどうし] (transitif) fokus pada tindakan manusia (partikel を ＋ てあります). Hafalkan secara berpasangan!",
    items: [
      { jp: "開[あ]く [が] ↔ 開[あ]ける [を]", read: "aku ↔ akeru", id: "Terbuka (sendiri) ↔ Membuka (oleh orang)", note: "自動詞[じどうし]: ドアが 開[あ]いています (pintu dalam keadaan terbuka). 他動詞[たどうし]: ドアを 開[あ]けます.", audio: "あく。あける" },
      { jp: "閉[し]まる [が] ↔ 閉[し]める [を]", read: "shimaru ↔ shimeru", id: "Tertutup ↔ Menutup", note: "自動詞[じどうし] berakhiran -aru sering punya pasangan 他動詞[たどうし] -eru.", audio: "しまる。しめる" },
      { jp: "つく [が] ↔ つける [を]", read: "tsuku ↔ tsukeru", id: "Menyala (lampu/AC) ↔ Menyalakan", note: "Contoh: 「電気[でんき]が ついています」 (lampunya menyala).", audio: "つく。つける" },
      { jp: "消[き]える [が] ↔ 消[け]す [を]", read: "kieru ↔ kesu", id: "Padam / hilang ↔ Memadamkan / menghapus", note: "Pasangan ini juga berlaku untuk tulisan papan tulis dan api kompor.", audio: "きえる。けす" },
      { jp: "壊[こわ]れる [が] ↔ 壊[こわ]す [を]", read: "kowareru ↔ kowasu", id: "Rusak (alat/mesin/benda) ↔ Merusak", note: "Pola Bab 29: 「パソコンが 壊[こわ]れて しまいました」 (laptopnya rusak).", audio: "こわれる。こわす" },
      { jp: "割[わ]れる [が] ↔ 割[わ]る [を]", read: "wareru ↔ waru", id: "Pecah (kaca/gelas/piring) ↔ Memecahkan", note: "Bentuk -reru hampir selalu 自動詞[じどうし] (terjadi), -su/-ru umumnya 他動詞[たどうし].", audio: "われる。わる" },
      { jp: "折[お]れる [が] ↔ 折[お]る [を]", read: "oreru ↔ oru", id: "Patah (ranting/tulang/tangkai) ↔ Mematahkan / melipat", note: "Juga bisa dipakai untuk makna melipat kertas (折[お]り紙[がみ]).", audio: "おれる。おる" },
      { jp: "破[やぶ]れる [が] ↔ 破[やぶ]る [を]", read: "yabureru ↔ yaburu", id: "Robek (kertas/baju/kantong) ↔ Merobek / melanggar aturan", note: "約束[やくそく]を 破[やぶ]る = mengingkari janji.", audio: "やぶれる。やぶる" },
      { jp: "汚[よご]れる [が] ↔ 汚[よご]す [を]", read: "yogoreru ↔ yogosu", id: "Kotor (terkena noda) ↔ Mengotori", note: "Contoh: 「服[ふく]が 汚[よご]れています」 vs 「服[ふく]を 汚[よご]して しまいました」.", audio: "よごれる。よごす" },
      { jp: "止[と]まる [が] ↔ 止[と]める [を]", read: "tomaru ↔ tomeru", id: "Berhenti (mobil/jam/mesin) ↔ Menghentikan / memarkir", note: "Sama-sama punya pasangan -aru ↔ -eru.", audio: "とまる。とめる" },
      { jp: "直[なお]る [が] ↔ 直[なお]す [を]", read: "naoru ↔ naosu", id: "Membaik / sudah benar ↔ Memperbaiki / membetulkan", note: "Untuk sembuh dari sakit dipakai Kanji 治[なお]る / 治[なお]す.", audio: "なおる。なおす" },
      { jp: "落[お]ちる [が] ↔ 落[お]とす [を]", read: "ochiru ↔ otosu", id: "Jatuh (sendiri) ↔ Menjatuhkan / menghilangkan", note: "財布[さいふ]を 落[お]とした = dompetku jatuh/hilang.", audio: "おちる。おとす" },
      { jp: "見[み]つかる [が] ↔ 見[み]つける [を]", read: "mitsukaru ↔ mitsukeru", id: "Ketemu / ditemukan ↔ Menemukan / mencari sampai dapat", note: "Contoh: 「鍵[かぎ]が 見[み]つかりました」 (kuncinya sudah ketemu!).", audio: "みつかる。みつける" },
      { jp: "始[はじ]まる [が] ↔ 始[はじ]める [を]", read: "hajimaru ↔ hajimeru", id: "Dimulai (acara/kelas) ↔ Memulai (seseorang memulai)", note: "Pasangan sejenis: 終[お]わる (selesai) · 変[か]わる ↔ 変[か]える (berubah ↔ mengubah).", audio: "はじまる。はじめる" }
    ]
  },
  {
    id: "mnn2_keigo_dan_memberi_menerima",
    category: "buku_lampiran",
    icon: "🙇",
    title: "Matriks Keigo 4 Lapis & Memberi-Menerima (Bab 41, 49–50)",
    subtitle: "Ringkasan satu tabel perubahan kata kerja spesial: 普通形[ふつうけい] ↔ 丁寧語[ていねいご] ↔ 尊敬語[そんけいご] (meninggikan lawan) ↔ 謙譲語[けんじょうご] (merendahkan diri).",
    summary: "Aturan emas: 尊敬語[そんけいご] HANYA untuk aksi atasan/tamu/pelanggan; 謙譲語[けんじょうご] HANYA untuk aksi diri sendiri atau anggota perusahaan sendiri saat berbicara ke pihak luar/atasan. Jangan tertukar!",
    items: [
      { jp: "行[い]く・来[く]る・いる → いらっしゃる （尊[そん]） ／ 参[まい]る・おる （謙[けん]）", read: "iku/kuru/iru -> irassharu (sonkeigo) / mairu, oru (kenjougo)", id: "Pergi · Datang · Ada/berada", note: "尊[そん] = 尊敬語[そんけいご] (untuk atasan/tamu); 謙[けん] = 謙譲語[けんじょうご] (untuk diri sendiri). 参[まい]ります & おります juga sopan netral.", audio: "いらっしゃる。まいる。おる" },
      { jp: "食[た]べる・飲[の]む → 召[め]し上[あ]がる （尊[そん]） ／ いただく （謙[けん]）", read: "taberu/nomu -> meshiagaru (sonkeigo) / itadaku (kenjougo)", id: "Makan · Minum", note: "Contoh ke tamu: 「どうぞ 召[め]し上[あ]がってください」. Diri sendiri: 「おいしく いただきました」.", audio: "めしあがる。いただく" },
      { jp: "見[み]る → ご覧[らん]に なる （尊[そん]） ／ 拝見[はいけん]する （謙[けん]）", read: "miru -> goran ni naru (sonkeigo) / haiken suru (kenjougo)", id: "Melihat / membaca", note: "Contoh: 「資料[しりょう]を ご覧[らん]ください」 (Silakan lihat dokumennya) / 「メールを 拝見[はいけん]しました」.", audio: "ごらんになる。はいけんする" },
      { jp: "言[い]う → おっしゃる （尊[そん]） ／ 申[もう]す （謙[けん]）", read: "iu -> ossharu (sonkeigo) / mousu (kenjougo)", id: "Berkata / bernama", note: "Perkenalan diri formal: 「〜と 申[もう]します」. Menyebut ucapan atasan: 「部長[ぶちょう]が おっしゃいました」.", audio: "おっしゃる。もうす" },
      { jp: "する → なさる （尊[そん]） ／ いたす （謙[けん]）", read: "suru -> nasaru (sonkeigo) / itasu (kenjougo)", id: "Melakukan", note: "Ungkapan kerja wajib: 「確認[かくにん]いたします」 (Akan saya periksa).", audio: "なさる。いたす" },
      { jp: "知[し]っている → ご存[ぞん]じ （尊[そん]） ／ 存[ぞん]じております （謙[けん]）", read: "shitte iru -> gozonji (sonkeigo) / zonjite orimasu (kenjougo)", id: "Mengetahui / kenal", note: "Untuk menjawab 'tidak tahu' secara sopan: 「存[ぞん]じません」 (bukan 知[し]りません).", audio: "ごぞんじ。ぞんじております" },
      { jp: "聞[き]く・訪[たず]ねる → 伺[うかが]う （謙[けん]）", read: "kiku/tazuneru -> ukagau (kenjougo)", id: "Bertanya / mengunjungi (rumah atau kantor atasan/klien)", note: "Contoh: 「明日[あした] 10時[じ]に 伺[うかが]います」 (Besok jam 10 saya akan berkunjung).", audio: "うかがう" },
      { jp: "会[あ]う → お目[め]に かかる （謙[けん]）", read: "au -> ome ni kakaru (kenjougo)", id: "Bertemu (dengan atasan/klien)", note: "Contoh: 「お目[め]に かかれて うれしいです」 (Senang dapat bertemu dengan Anda).", audio: "おめにかかる" },
      { jp: "Rumus Umum: お ＋ [Kata Kerja bentuk ます tanpa ます] ＋ に なる （尊[そん]） ／ ＋ する （謙[けん]）", read: "o + [Kata Kerja akar masu] + ni naru (sonkeigo) / + suru (kenjougo)", id: "Pola sopan otomatis untuk kata kerja reguler", note: "Contoh: お持[も]ちになる (sonkeigo) vs お持[も]ちする (kenjougo); お待[ま]ちになる (sonkeigo) vs お待[ま]ちする (kenjougo).", audio: "おもちになる。おもちする。おまちする" },
      { jp: "Memberi (dari saya): やる [bawah] · あげる [setara] · 差[さ]し上[あ]げる [atas]", read: "yaru / ageru / sashiageru", id: "Memberi kepada: anak/hewan · teman · atasan/orang tua", note: "Hati-hati: jangan pakai 差[さ]し上[あ]げる terlalu sering langsung di depan atasan karena kadang terasa menggurui; cukup pakai [Kata Kerja bentuk て] さしあげましょうか → お ＋ [Kata Kerja bentuk ます tanpa ます] ＋ しましょうか.", audio: "やる。あげる。さしあげる" },
      { jp: "Menerima: もらう [biasa] · いただく [sopan/atasan]", read: "morau / itadaku", id: "Menerima dari orang lain (subjek = penerima + に/から)", note: "Bentuk jasa Bab 41: 「部長[ぶちょう]に 教[おし]えて いただきました」 (Diajari oleh Pak Manajer).", audio: "もらう。いただく" },
      { jp: "Memberi (ke saya): くれる [biasa] · くださる [sopan/atasan]", read: "kureru / kudasaru", id: "Orang lain memberi kepada saya/keluarga saya", note: "Contoh jasa Bab 41: 「先生[せんせい]が 説明[せつめい]して くださいました」. Bentuk sopan permintaan: ～て ください.", audio: "くれる。くださる" }
    ]
  },
  {
    id: "mnn2_adverbia_dan_konjungsi",
    category: "buku_lampiran",
    icon: "🔗",
    title: "Adverbia & Konjungsi Lengkap N4 (Bab 26–50 · 6 Kategori)",
    subtitle: "Kata keterangan (副詞[ふくし]) dan penghubung kalimat (接続詞[せつぞくし]) penentu nuansa dalam Dokkai, Choukai, & percakapan kerja N4 (6 kategori lengkap).",
    summary: "Banyak soal pilihan ganda & bacaan N4 menguji pasangan adverbia serta 6 kategori kata sambung: Tambah/Urut, Syarat, Sebab-Akibat, Kontras, Pilihan, dan Transisi/Ringkasan — plus kontras register baku vs kasual (例[れい]: 〜ても vs 〜たって, 〜から / なぜなら vs だって).",
    items: [
      { jp: "ずいぶん", read: "zuibun", id: "Cukup banyak / lumayan sekali (biasanya perasaan terkejut akan perubahan)", note: "Contoh: 「ずいぶん 暖[あたた]かく なりましたね」 (Sudah jadi cukup hangat ya!).", audio: "ずいぶん" },
      { jp: "はっきり", read: "hakkiri", id: "Dengan jelas & tegas (terlihat, terdengar, atau berbicara)", note: "Contoh: 「ここからは 富士山[ふじさん]が はっきり 見[み]えます」 (Bab 27).", audio: "はっきり" },
      { jp: "やっと", read: "yatto", id: "Akhirnya (setelah usaha/menunggu lama — bernuansa lega)", note: "Contoh: 「やっと 仕事[しごと]が 終[お]わりました」 (Akhirnya selesai juga!).", audio: "やっと" },
      { jp: "かなり", read: "kanari", id: "Cukup / lumayan jauh di atas rata-rata", note: "Lebih kuat daripada 少[すこ]し, sedikit di bawah とても. Contoh: 「今日[きょう]は かなり 寒[さむ]いですね」 (Hari ini lumayan dingin ya!).", audio: "かなり" },
      { jp: "必[かなら]ず", read: "kanarazu", id: "Pasti / wajib tanpa gagal (aturan, janji, atau kejadian pasti)", note: "Contoh: 「明日[あした] 必[かなら]ず 連絡[れんらく]します」.", audio: "かならず" },
      { jp: "絶対[ぜったい]に", read: "zettai ni", id: "Mutlak / sama sekali tidak boleh (+ negatif / larangan / tekad kuat)", note: "Contoh: 「ここには 絶対[ぜったい]に 入[はい]らないで ください」.", audio: "ぜったいに" },
      { jp: "ぜひ", read: "zehi", id: "Sangat ingin / pastikan datang (selalu diikuti ～たい / ～てください / ～ましょう)", note: "Tidak boleh dipakai untuk fakta masa lalu biasa — wajib nuansa ajakan/keinginan. Contoh: 「今度[こんど] ぜひ 遊[あそ]びに 来[き]て ください」 (Lain kali pastikan mampir main ya!).", audio: "ぜひ" },
      { jp: "急[きゅう]に", read: "kyuu ni", id: "Tiba-tiba / mendadak", note: "Contoh: 「急[きゅう]に 雨[あめ]が 降[ふ]り出[だ]しました」.", audio: "きゅうに" },
      { jp: "たいてい / ほとんど", read: "taitei / hotondo", id: "Biasanya (mayoritas) / Hampir seluruhnya (dengan negatif = hampir tidak)", note: "Contoh: 「週末[しゅうまつ]は たいてい 家[いえ]に います」 / 「ほとんど 残[のこ]って いません」.", audio: "たいてい。ほとんど" },
      { jp: "たとえば", read: "tatoeba", id: "Sebagai contoh / misalnya", note: "Dipakai untuk memberi ilustrasi konkret setelah pernyataan umum. Contoh: 「日本[にほん]の 料理[りょうり]、たとえば すしや 天[てん]ぷらが 好[す]きです」.", audio: "たとえば" },
      { jp: "それに", read: "sore ni", id: "Lagipula / tambahan lagi (menambah alasan searah)", note: "Pasangan akrab pola ～し、～し (Bab 28): 「安[やす]いし、それに おいしいです」. Bandingkan dengan しかも (lebih kuat/mengejutkan daripada それに).", audio: "それに" },
      { jp: "それで", read: "sore de", id: "Karena itu / sehingga (akibat logis dari kalimat sebelumnya)", note: "Contoh: 「道[みち]が 混[こ]んで いました。それで 遅[おく]れました」.", audio: "それで" },
      { jp: "すると", read: "suru to", id: "Lalu / maka segera setelah itu (kejadian yang tak terduga)", note: "Sering muncul dalam bacaan cerita: 「窓[まど]を 開[あ]けました。すると 鳥[とり]が 入[はい]って 来[き]ました」.", audio: "すると" },
      { jp: "ところが / しかし", read: "tokoro ga / shikashi", id: "Akan tetapi / namun ternyata (berlawanan dari dugaan)", note: "Penanda perubahan arah utama pada teks Dokkai N4 — baca kalimat sesudahnya dengan teliti! Contoh: 「天気[てんき]が いいと 思[おも]いました。ところが、急[きゅう]に 雨[あめ]が 降[ふ]りました」. Bandingkan: でも (lisan santai) vs それでも (meski begitu tetap saja) vs ところが (hasil ternyata di luar dugaan).", audio: "ところが。しかし" },
      { jp: "そして / それから", read: "soshite / sorekara", id: "Dan lalu (setara) / Setelah itu (urutan waktu atau daftar baru)", note: "Contoh: 「掃除[そうじ]しました。それから、買[か]い物[もの]に 行[い]きました」 (sorekara = urutan waktu; soshite = sifat/aksi setara).", audio: "そして。それから" },
      { jp: "さらに / その上[うえ]", read: "sarani / sono ue", id: "Terlebih lagi / di atas itu semua (eskalasi tambahan formal & Dokkai)", note: "Sering muncul dalam artikel/email kerja: 「安[やす]いです。その上[うえ]、駅[えき]から 近[ちか]いです」 (sono ue = lebih kuat daripada それに).", audio: "さらに。そのうえ" },
      { jp: "しかも", read: "shikamo", id: "Apalagi / sudah begitu... (menambah fakta mengejutkan searah)", note: "Lebih kuat & dramatis daripada それに. Contoh: 「この 部屋[へや]は 広[ひろ]いです。しかも 家賃[やちん]が 安[やす]いです」.", audio: "しかも" },
      { jp: "また", read: "mata", id: "Selain itu / juga (menambah poin setara dalam tulisan/presentasi)", note: "Berbeda dengan adverbia 'lagi'. Contoh: 「味[あじ]がいいです。また、値段[ねだん]も 安[やす]いです」.", audio: "また" },
      { jp: "もし〜たら / 〜ば", read: "moshi ~tara / ~ba", id: "Kalau / seandainya (syarat umum 〜たら vs syarat logis/aturan 〜ば, Bab 35)", note: "〜たら serbaguna & boleh diikuti ajakan/keinginan; 〜ば menyorot syarat logis. Contoh: 「安[やす]ければ 買[か]います」 (yasukereba kaimasu).", audio: "もしたら。ば" },
      { jp: "〜なら", read: "~nara", id: "Kalau memang begitu / soal topik itu... (Bab 35)", note: "Menanggapi info/rencana lawan bicara. Contoh: 「日本[にほん]へ 行[い]くなら、京都[きょうと]が おすすめです」.", audio: "なら" },
      { jp: "〜場合[ばあい]", read: "~baai", id: "Dalam hal / apabila terjadi situasi... (Bab 45, formal)", note: "Wajib hafal untuk rambu kerja & prosedur darurat. Contoh: 「地震[じしん]の 場合[ばあい]、エレベーターを 使[つか]わないで ください」.", audio: "ばあい" },
      { jp: "だから / ですから", read: "dakara / desukara", id: "Oleh karena itu / jadi (kasual-netral vs sopan formal)", note: "Membuka kalimat akibat. Contoh: 「明日[あした] 試験[しけん]が あります。ですから、早[はや]く 寝[ね]ます」.", audio: "だから。ですから" },
      { jp: "〜ので", read: "~node", id: "Karena (halus, sopan & objektif — Bab 39)", note: "Lebih lembut & cocok untuk izin/alasan di kantor dibanding 〜から. Contoh: 「熱[ねつ]が あるので、休[やす]ませて ください」 (KB/KS-な wajib pakai な: 休[やす]みなので).", audio: "ので" },
      { jp: "なぜなら", read: "nazenara", id: "Alasannya karena... (penghubung sebab formal/tertulis)", note: "Selalu berpasangan dengan 〜からです di akhir kalimat. Contoh: 「今日[きょう] 休[やす]みました。なぜなら、かぜを ひいたからです」. Kontras dengan だって (kasual).", audio: "なぜなら" },
      { jp: "だって", read: "datte", id: "Soalnya / tapi kan... (kasual membela diri dalam obrolan akrab)", note: "[Kasual] Jangan dipakai di email/situasi formal atau ujian JLPT — ganti dengan 〜から atau なぜなら. Contoh: 「だって、電車[でんしゃ]が 遅[おく]れたんだもん」.", audio: "だって" },
      { jp: "でも / だが", read: "demo / daga", id: "Tetapi (lisan awal kalimat) / namun (tertulis & tegas)", note: "でも umum di obrolan harian, だが bernuansa pidato/berita/novel. Contoh: 「難[むずか]しいです。でも、楽[たの]しいです」.", audio: "でも。だが" },
      { jp: "〜けど / けれども", read: "~kedo / keredomo", id: "Tapi / walaupun (penghubung 2 klausa lisan lembut)", note: "Versi lisan dari 〜が. Contoh: 「行[い]きたいけど、時間[じかん]が ないんです」 (ikitai kedo, jikan ga nain desu).", audio: "けど。けれども" },
      { jp: "〜のに", read: "~noni", id: "Padahal / meskipun begitu... (Bab 45, nuansa kecewa/heran)", note: "Menunjukkan hasil yang berlawanan dari harapan. Contoh: 「薬[くすり]を 飲[の]んだのに、まだ 痛[いた]いです」 (KB/KS-な wajib pakai な: 日曜[にちよう]なのに).", audio: "のに" },
      { jp: "それでも", read: "soredemo", id: "Meski begitu tetap saja... (kontras kuat di balik hambatan)", note: "Contoh: 「雨[あめ]が 強[つよ]かったです。それでも、試合[しあい]は ありました」 (soredemo = tetap terjadi walau ada halangan).", audio: "それでも" },
      { jp: "〜たって", read: "~tatte", id: "Meskipun / kalaupun tetap saja... (versi kasual dari 〜ても)", note: "[Kasual] Jangan dipakai di situasi formal atau ujian JLPT — gunakan 〜ても. Contoh: 「急[いそ]いだって 間[ま]に合[あ]わないよ」.", audio: "たって" },
      { jp: "それとも", read: "soretomo", id: "Ataukah... (menghubungkan 2 pilihan dalam kalimat tanya)", note: "Contoh: 「バスで 行[い]きますか。それとも、電車[でんしゃ]で 行[い]きますか」.", audio: "それとも" },
      { jp: "または / もしくは / あるいは", read: "matawa / moshikuwa / aruiwa", id: "Atau / alternatifnya (resmi, formulir, & dokumen kerja)", note: "または umum di buku panduan; もしくは & あるいは bernuansa lebih formal/hukum. Contoh: 「現金[げんきん]または カードで 払[はら]います」.", audio: "または。もしくは。あるいは" },
      { jp: "ところで", read: "tokorode", id: "Ngomong-ngomong / omong-omong (berpindah topik dengan halus)", note: "Contoh: 「ところで、来週[らいしゅう]の 会議[かいぎ]は 何時[なんじ]ですか」.", audio: "ところで" },
      { jp: "それでは / じゃあ", read: "soredewa / jaa", id: "Kalau begitu / baiklah (sopan rapat/kelas vs akrab harian)", note: "Contoh: 「それでは、始[はじ]めましょう」 (soredewa, hajimemashou) / 「じゃあ、またね！」 (jaa, mata ne!).", audio: "それでは。じゃあ" },
      { jp: "つまり", read: "tsumari", id: "Dengan kata lain / intinya (merangkum ulang ucapan sebelumnya)", note: "Sangat sering menjadi kunci jawaban soal Dokkai N4! Contoh: 「無料[むりょう]です。つまり、お金[かね]は かかりません」.", audio: "つまり" }
    ]
  },
  {
    id: "mnn2_tabel_sambung_kelas_kata",
    category: "buku_lampiran",
    icon: "🧩",
    title: "Tabel Sambungan Kelas Kata (Plain / Bentuk Biasa) N4",
    subtitle: "Panduan anti-bingung cara menyambung Kata Kerja, Kata Benda (+ の / な / だ), Kata Sifat-い, Kata Sifat-な, & Kata Keterangan ke seluruh pola Bab 26–50.",
    summary: "Bila rumus terasa singkat, gunakan tabel ini: cek jenis katanya dulu (Kata Kerja / Kata Benda / Kata Sifat-い / Kata Sifat-な / Kata Keterangan), lalu lihat apakah ia wajib memakai partikel の, な, だ, atau dipangkas い/ます.",
    items: [
      { jp: "Kata Kerja — Bentuk Biasa (Plain): 書[か]く / 書[か]かない / 書[か]いた / 書[か]かなかった", read: "kaku / kakanai / kaita / kakanakatta", id: "Positif kamus · Negatif ない · Lampau た · Negatif lampau なかった", note: "Dipakai langsung sebelum んだ/んです, と, らしい, そう (kabar), よう, はず, のに, ので, ために (khusus kamus), dan なら.", audio: "かく。かかない。かいた。かかなかった" },
      { jp: "Kata Kerja — Akar ます & Bentuk て: 書[か]き(ます) / 書[か]いて", read: "kaki(masu) / kaite", id: "Akar ます (buang ます) & Bentuk て", note: "Akar ます dipakai untuk ～ながら, ～やすい/～にくい, ～すぎます, ～そう (visual), serta お～になります / お～します. Bentuk て dipakai untuk ～てみる/～ておく/～てしまう/～てあげる/～てくれる/～てもらう.", audio: "かき。かいて" },
      { jp: "Kata Benda ＋ の: 日本[にほん]の / 休[やす]みの ために・ようです・はずです", read: "Nihon no / yasumi no tame ni, you desu, hazu desu", id: "Kata Benda wajib memakai の sebelum kata benda lain, ために, ようです, はずです, とおりに, dan あとで", note: "Jangan lupakan の! Salah: 休[やす]みようです / 健康[けんこう]ために → Benar: 休[やす]みのようです / 健康[けんこう]のために.", audio: "やすみの ために。やすみの ようです。やすみの はずです" },
      { jp: "Kata Benda ＋ な vs ＋ だ vs langsung (tanpa だ/の)", read: "yasumi na noni / yasumi da sou desu / yasumi rashii desu", id: "＋ な (sebelum ので/のに/んです) · ＋ だ (sebelum そう kabar) · langsung (sebelum らしい/なら)", note: "Jebakan nomor 1 N4: 休[やす]みなので / 休[やす]みなのに / 休[やす]みなんだ (pakai な!), 休[やす]みだそうです (pakai だ!), 休[やす]みらしいです / 休[やす]みなら (tanpa な/だ!).", audio: "やすみなので。やすみなのに。やすみだそうです。やすみらしいです" },
      { jp: "Kata Sifat-い (Bentuk Biasa): 高[たか]い / 高[たか]くない / 高[たか]かった / 高[たか]くなかった", read: "takai / takakunai / takakatta / takakunakatta", id: "Langsung tanpa だ sebelum んです, ので, のに, そう (kabar), よう, らしい, はず, なら", note: "Khusus ～そう (visual) & ～さ (ukuran): pangkas い! Contoh: おいしそう, 高[たか]さ. Pengecualian いい → よさそう (visual) & よければ (syarat ば), tetapi いいそうです (kabar).", audio: "たかい。たかくない。たかかった。たかくなかった" },
      { jp: "Kata Sifat-な ＋ な vs ＋ だ vs pangkas な", read: "shizuka na / shizuka da sou / shizuka sou", id: "＋ な (sebelum Kata Benda/ので/のに/んです/よう/はず) · ＋ だ (sebelum そう kabar) · pangkas な (sebelum そう visual/らしい/なら)", note: "Bandingkan 静[しず]かそうです (kelihatannya tenang = visual, buang な) vs 静[しず]かだそうです (katanya tenang = kabar, tambah だ) vs 静[しず]かなのに (padahal tenang = tambah な).", audio: "しずかな。しずかだそうです。しずかそうです" },
      { jp: "Kata Keterangan (副詞[ふくし]) & Pasangan Wajib Kalimat", read: "zenzen / amari / zehi / yatto / kanarazu / zettai ni", id: "Posisi umumnya sebelum Kata Kerja / Kata Sifat yang diterangkan (tanpa partikel の/な/だ)", note: "Hafalkan pasangannya: ぜんぜん・あまり・ほとんど (+ negatif), ぜひ (+ ～たい/～てください/～ましょう), 絶対[ぜったい]に (+ negatif/larangan/tekad), やっと (+ lampau lega).", audio: "ぜんぜん。あまり。ぜひ。やっと。かならず。ぜったいに" },
      { jp: "Bonus: Mengubah Kata Sifat → Kata Keterangan (Cara Melakukan)", read: "hayai -> hayaku / shizuka -> shizuka ni", id: "Kata Sifat-い (い → く) · Kata Sifat-な (＋ に) ＋ Kata Kerja", note: "Contoh: 早[はや]く 走[はし]ります (berlari dengan cepat) · 静[しず]かに 話[はな]します (berbicara dengan tenang) · 丁寧[ていねい]に 書[か]きます (menulis dengan rapi).", audio: "はやく はしります。しずかに はなします。ていねいに かきます" }
    ]
  },
  {
    id: "mnn2_pronomina_dan_kosoado",
    category: "buku_lampiran",
    icon: "👉",
    title: "Kata Ganti Orang (4 Register), Kepemilikan (I/Me/My/Mine/Us) & こそあど Lanjutan N4",
    subtitle: "Matriks sapaan Aku・Kamu・Dia・Kami・Mereka, tabel lengkap Subjek・Objek・Kepemilikan・Refleksif (I/me/my/mine/myself/we/us/our/ours/your/his/her/their/whose), serta こそあど bisnis & anaforis.",
    summary: "Di tempat kerja Jepang, salah memilih kata ganti (例[れい]: あなた atau お前[まえ] ke atasan) bisa langsung merusak kesan sopan. Kuasai 4 tingkat register sapaan, padanan kepemilikan ala bahasa Inggris (my → の + Benda, mine → のもの / の), serta analogi anaforis こそあど: そ = info baru dari lawan bicara, あ = memori yang sama-sama kita alami.",
    items: [
      { jp: "わたくし", read: "watakushi", id: "Aku / saya (sangat formal · Keigo, wawancara & pidato)", note: "Dipakai saat perkenalan resmi, resepsionis, atau rapat klien. Contoh: 「わたくしは 本社[ほんしゃ]の 佐藤[さとう]と 申[もう]します」.", audio: "わたくし" },
      { jp: "私[わたし]", read: "watashi", id: "Aku / saya (sopan standar · aman di semua situasi)", note: "Pilihan utama pria maupun wanita dalam kehidupan kerja dan harian.", audio: "わたし" },
      { jp: "自分[じぶん]", read: "jibun", id: "Diri sendiri / saya (konteks tim kerja, olahraga, atau refleksi)", note: "Sering dipakai pria muda di lingkungan kerja/klub olahraga. Contoh: 「自分[じぶん]で 確認[かくにん]します」 (Akan saya cek sendiri).", audio: "じぶん" },
      { jp: "僕[ぼく] / 俺[おれ]", read: "boku / ore", id: "Aku (pria kasual-sopan) / Gue (pria sangat kasual atau kasar)", note: "Hindari 俺[おれ] di depan atasan/klien. 僕[ぼく] masih aman untuk teman atau senior yang akrab.", audio: "ぼく。おれ" },
      { jp: "そちら / お宅[たく]", read: "sochira / otaku", id: "Pihak Anda / perusahaan Anda (bahasa bisnis & telepon)", note: "Jauh lebih sopan daripada あなた saat menyebut kantor/pihak lawan. Contoh: 「そちらの 会社[かいしゃ]は 何時[なんじ]までですか」.", audio: "そちら。おたく" },
      { jp: "あなた", read: "anata", id: "Kamu / Anda (pantangan ke atasan, guru, atau orang asing)", note: "Kontras: salah pakai 「あなたの 名前[なまえ]は?」 ke atasan -> benar pakai 「佐藤[さとう]さんの お名前[なまえ]は?」 atau jabatan (課長[かちょう]・先生[せんせい]).", audio: "あなた" },
      { jp: "君[きみ] / お前[まえ]", read: "kimi / omae", id: "Kamu (ke bawahan/akrab) / Lo (sangat kasar · risiko sosial tinggi)", note: "Jangan pernah memakai 君[きみ] atau お前[まえ] kepada senior, guru, atau rekan yang belum sangat dekat.", audio: "きみ。おまえ" },
      { jp: "あの方[かた] / あちら", read: "ano kata / achira", id: "Beliau / orang itu (sangat sopan & hormat)", note: "Wajib dipakai saat menunjuk/membicarakan atasan, tamu, atau klien di kantor.", audio: "あのかた。あちら" },
      { jp: "彼[かれ] / 彼女[かのじょ]", read: "kare / kanojo", id: "Dia laki-laki / dia perempuan (waspada makna ganda: pacar!)", note: "Dalam percakapan santai, 彼[かれ] = pacar laki-laki & 彼女[かのじょ] = pacar perempuan. Untuk rekan kerja lebih aman sebut [Nama]+さん atau あの人[ひと].", audio: "かれ。かのじょ" },
      { jp: "あいつ", read: "aitsu", id: "Dia / si itu (sangat kasual/kasar · hanya teman sangat akrab)", note: "Bentuk akrab-kasar dari あの人[ひと]; hindari dalam situasi formal maupun tulisan.", audio: "あいつ" },
      { jp: "我々[われわれ] / こちら", read: "wareware / kochira", id: "Kami (formal organisasi/pidato) / Pihak kami (bisnis)", note: "Contoh: 「こちらから ご連絡[れんらく]します」 (Dari pihak kami yang akan menghubungi).", audio: "われわれ。こちら" },
      { jp: "私[わたし]たち / 僕[ぼく]ら", read: "watashitachi / bokura", id: "Kami / kita (sopan standar & kasual pria)", note: "Bahasa Jepang tidak membedakan 'kami' (eksklusif) dan 'kita' (inklusif) — dibaca dari konteks.", audio: "わたしたち。ぼくら" },
      { jp: "皆様[みなさま] / あの方[かた]がた", read: "minasama / ano katagata", id: "Hadirin sekalian / Beliau-beliau (jamak sangat hormat)", note: "Lazim dipakai dalam pengumuman stasiun, email massal, dan pembukaan rapat: 「皆様[みなさま]、おはようございます」.", audio: "みなさま。あのかたがた" },
      { jp: "彼[かれ]ら / あの人[ひと]たち", read: "karera / ano hitotachi", id: "Mereka (tulisan/berita vs percakapan lisan alami)", note: "Dalam obrolan sehari-hari, あの人[ひと]たち terdengar jauh lebih alami daripada 彼[かれ]ら.", audio: "かれら。あのひとたち" },
      { jp: "これ・それ・あれ / この・その・あの", read: "kore / sore / are — kono / sono / ano", id: "Ringkasan 3 zona benda (dekat pembicara / dekat lawan / jauh keduanya)", note: "Ingat batas salah: これ tidak boleh langsung menempel ke kata benda (salah: これ 本[ほん] -> benar: この 本[ほん]).", audio: "これ。それ。あれ。この。その。あの" },
      { jp: "こちら・そちら・あちら・どちら", read: "kochira / sochira / achira / dochira", id: "Arah sopan, pihak perusahaan, perkenalan orang, & pilihan 2 opsi", note: "Contoh perkenalan: 「こちらは 田中[たなか]さんです」. Untuk pilihan 2 opsi pakai どちら (bukan どれ).", audio: "こちら。そちら。あちら。どちら" },
      { jp: "こんな・そんな・あんな・どんな", read: "konna / sonna / anna / donna", id: "Jenis / sifat seperti ini, seperti itu, seperti itu jauh, & seperti apa", note: "Selalu diikuti kata benda. Contoh: 「そんな 話[はなし]は 聞[き]いたことが ありません」 (Belum pernah dengar cerita seperti itu).", audio: "こんな。そんな。あんな。どんな" },
      { jp: "こう・そう・ああ・どう", read: "kou / sou / aa / dou", id: "Cara atau keadaan seperti ini, begitu, begitu jauh, & bagaimana", note: "Diikuti kata kerja/sifat (bukan kata benda). Contoh: 「こう 書[か]いて ください」 (Tolong tulis seperti ini).", audio: "こう。そう。ああ。どう" },
      { jp: "その話[はなし] vs あの話[はなし]", read: "sono hanashi vs ano hanashi", id: "Aturan anaforis N4: そ (info baru/lawan) vs あ (memori bersama)", note: "Kunci Dokkai & Choukai! Pakai その saat merujuk topik yang baru disebut lawan bicara / tidak kamu alami langsung; pakai あの saat kedua belah pihak sama-sama tahu atau pernah mengalaminya bersama.", audio: "そのはなし。あのはなし" },
      { jp: "私[わたし]は / 私[わたし]を・私[わたし]に", read: "watashi wa / watashi o · watashi ni", id: "I (subjek) / me (objek langsung & tidak langsung)", note: "Bahasa Jepang tidak mengganti bentuk kata 'I' menjadi 'me' — cukup ganti partikelnya! Contoh: 「私[わたし]を 手伝[てつだ]ってください」 (Tolong bantu saya / help me).", audio: "わたしは。わたしを。わたしに" },
      { jp: "私[わたし]の〜 / 私[わたし]のもの (私[わたし]のです)", read: "watashi no ~ / watashi no mono (watashi no desu)", id: "my ... (kepemilikan di depan benda) / mine (milikku, berdiri sendiri)", note: "Pola emas: my = の ＋ Kata Benda; mine = のもの atau cukup の di belakang. Contoh: 「私[わたし]の 傘[かさ]です」 (my umbrella) vs 「これは 私[わたし]のです／私[わたし]のものです」 (mine).", audio: "わたしの。わたしのもの。わたしのです" },
      { jp: "私[わたし]自身[じしん] / 自分[じぶん]で・自分[じぶん]の", read: "watashi jishin / jibun de · jibun no", id: "myself / by myself (sendiri) / my own (milik sendiri)", note: "Bedakan! 自分[じぶん]で = melakukan sendiri tanpa bantuan orang lain. Contoh: 「自分[じぶん]で 修理[しゅうり]しました」 (Saya memperbaikinya sendiri / by myself).", audio: "わたしじしん。じぶんで。じぶんの" },
      { jp: "私[わたし]たちは / 私[わたし]たちを・に", read: "watashitachi wa / watashitachi o · ni", id: "we (kami/kita sebagai subjek) / us (kami/kita sebagai objek)", note: "Tambahkan たち untuk jamak, lalu pasang は・が (we) atau を・に (us). Contoh: 「先生[せんせい]が 私[わたし]たちに 教[おし]えてくれました」 (Guru mengajari kami / us).", audio: "わたしたちは。わたしたちを。わたしたちに" },
      { jp: "私[わたし]たちの〜 / 私[わたし]たちのもの (うちの〜)", read: "watashitachi no ~ / watashitachi no mono (uchi no ~)", id: "our ... (milik kami/kita) / ours (punya kami/kita)", note: "Dalam percakapan kerja maupun keluarga, orang Jepang sering memakai うちの〜 untuk 'punya kami/rumah kami/perusahaan kami'. Contoh: 「これは 私[わたし]たちのものです」 (ours).", audio: "わたしたちの。わたしたちのもの。うちの" },
      { jp: "あなたの〜 / [名前[なまえ]]さんの〜 / そちらの〜", read: "anata no ~ / [namae]-san no ~ / sochira no ~", id: "your ... / yours (wajib etika N4: utamakan [Nama]さん atau そちら)", note: "Di dunia kerja Jepang, ganti 'your' dari あなたの menjadi nama orang atau jabatan. Contoh: 「田中[たなか]さんの かばんですか」 (Apakah ini tas Anda / your bag?).", audio: "あなたの。そちらの" },
      { jp: "彼[かれ]の〜・彼[かれ]のもの / 彼[かれ]を・に", read: "kare no ~ · kare no mono / kare o · ni", id: "he / him / his (kepemilikan & objek laki-laki)", note: "Semua peran pakai kata dasar 彼[かれ] ditambah partikel: は/が (he), を/に (him), の (his). Contoh: 「これは 彼[かれ]のものです」 (Ini miliknya / his).", audio: "かれの。かれのもの。かれを。かれに" },
      { jp: "彼女[かのじょ]の〜・彼女[かのじょ]のもの / 彼女[かのじょ]を・に", read: "kanojo no ~ · kanojo no mono / kanojo o · ni", id: "she / her / hers (kepemilikan & objek perempuan)", note: "Untuk rekan kerja atau atasan wanita, lebih sopan memakai [Nama]さんの〜 daripada 彼女[かのじょ]の〜. Contoh: 「彼女[かのじょ]に 電話[でんわ]しました」 (Saya meneleponnya / called her).", audio: "かのじょの。かのじょのもの。かのじょを。かのじょに" },
      { jp: "彼[かれ]ら・あの人[ひと]たちの〜 / 彼[かれ]らを・に", read: "karera · ano hitotachi no ~ / karera o · ni", id: "they / them / their / theirs (bentuk jamak orang ketiga)", note: "Lisan alami gunakan あの人[ひと]たちの〜; laporan/berita gunakan 彼[かれ]らの〜. Contoh: 「あの人[ひと]たちの 意見[いけん]を 聞[き]きました」 (Saya mendengar pendapat mereka / their opinion).", audio: "かれらの。あのひとたちの。かれらを。かれらに" },
      { jp: "誰[だれ]の〜 / 誰[だれ]のもの (どなたの〜)", read: "dare no ~ / dare no mono (donata no ~)", id: "whose ... / whose is it? (milik siapa · どなた lebih sopan)", note: "Kata tanya kepemilikan paling sering muncul di Choukai & Kaiwa kantor. Contoh: 「この 鍵[かぎ]は 誰[だれ]のものですか」 / sopan: 「どなたのですか」.", audio: "だれの。だれのもの。どなたの" }
    ]
  },

  /* ===== BAGIAN 2: PANDUAN SURVIVE & HIDUP DI JEPANG (11 MODUL LAMA — UTUH) ===== */
  {
    id: "rambu_publik_jepang",
    category: "rambu",
    icon: "🚧",
    title: "Rambu & Kosakata Papan Tanda Jepang",
    subtitle: "Papan peringatan jalan, gedung, stasiun, toko, dan fasilitas umum yang wajib langsung terbaca tanpa buka kamus.",
    summary: "Di Jepang, hampir semua rambu darurat dan larangan memakai Kanji singkat tanpa furigana. Hafalkan bentuk Kanji kunci beserta bacaannya agar tidak salah masuk pintu, salah parkiran, atau melanggar aturan toko.",
    items: [
      { jp: "非[ひ]常[じょう]口[ぐち]", read: "hijouguchi", id: "Pintu darurat (biasanya ikon hijau orang berlari)", note: "Selalu cek posisi hijouguchi saat masuk gedung/kereta/hotel di Jepang.", audio: "ひじょうぐち" },
      { jp: "立[た]ち入[い]り禁[きん]止[し]", read: "tachiiri kinshi", id: "Dilarang masuk (area terbatas/staf/konstruksi)", note: "Sering disingkat 立入禁止[たちいりきんし]. Jangan menerobos meskipun tidak ada penjaga.", audio: "たちいりきんし" },
      { jp: "土[ど]足[そく]厳[げん]禁[きん]", read: "dosoku genkin", id: "Dilarang keras memakai sepatu masuk ke dalam", note: "Banyak di kuil, klinik, ruang ganti, dan sekolah. Lepas sepatu di genkan/batas lantai.", audio: "どそくげんきん" },
      { jp: "撮[さつ]影[えい]禁[きん]止[し]", read: "satsuei kinshi", id: "Dilarang memotret / merekam video", note: "Sering terpasang di museum, kasir supermarket, dan dalam toko tertentu.", audio: "さつえいきんし" },
      { jp: "禁[きん]煙[えん] / 喫[きつ]煙[えん]所[じょ]", read: "kin'en / kitsuenjo", id: "Dilarang merokok / Area khusus merokok", note: "Di banyak distrik Tokyo/Osaka, merokok sambil jalan bisa kena denda di tempat.", audio: "きんえん。きつえんじょ" },
      { jp: "優[ゆう]先[せん]席[せき]", read: "yuusenseki", id: "Kursi prioritas (lansia, ibu hamil, disabilitas)", note: "Saat kereta padat, dekat priority seat diminta matikan nada dering / matikan ponsel jika ada tanda.", audio: "ゆうせんせき" },
      { jp: "営[えい]業[ぎょう]中[ちゅう] / 準[じゅん]備[び]中[ちゅう]", read: "eigyouchuu / junbichuu", id: "Sedang buka (beroperasi) / Sedang persiapan (tutup sementara)", note: "Papan kayu di depan restoran ramen/izakaya. Jika tertulis 準備中[じゅんびちゅう], jangan langsung masuk.", audio: "えいぎょうちゅう。じゅんびちゅう" },
      { jp: "満[まん]車[しゃ] / 空[くう]車[しゃ]", read: "mansha / kuusha", id: "Parkiran penuh / Parkiran kosong", note: "Juga muncul di lampu atap taksi: 空車[くうしゃ] (merah) berarti taksi kosong dan bisa distop.", audio: "まんしゃ。くうしゃ" },
      { jp: "止[と]まれ", read: "tomare", id: "BERHENTI (rambu segitiga merah terbalik)", note: "Wajib berhenti penuh meski jalan sepi—termasuk saat naik sepeda!", audio: "とまれ" },
      { jp: "歩[ほ]行[こう]者[しゃ]専[せん]用[よう]", read: "hokousha sen'you", id: "Khusus pejalan kaki", note: "Sepeda pun dilarang ngebut atau harus dituntun bila jalan khusus pejalan kaki.", audio: "ほこうしゃせんよう" },
      { jp: "押[お]す / 引[ひ]く", read: "osu / hiku", id: "Dorong / Tarik (di pintu toko & gedung)", note: "押[お]す = dorong, 引[ひ]く = tarik. Ingat 押[お] (tangan menekan) vs 引[ひ] (menarik).", audio: "おす。ひく" },
      { jp: "工[こう]事[じ]中[ちゅう] / 危[き]険[けん]", read: "koujichuu / kiken", id: "Sedang ada perbaikan/konstruksi / Bahaya", note: "Jika ada papan 迂回[うかい] (ukai), ikuti panah jalan memutar.", audio: "こうじちゅう。きけん" },
      { jp: "横[おう]断[だん]歩[ほ]道[どう]", read: "oudan hodou", id: "Zebra cross / Penyeberangan pejalan kaki", note: "Papan biru penyeberangan. Mobil wajib berhenti jika ada pejalan kaki menunggu.", audio: "おうだんほどう" },
      { jp: "故[こ]障[しょう]中[ちゅう] / 点[てん]検[けん]中[ちゅう]", read: "koshouchuu / tenkenchuu", id: "Sedang rusak / Sedang diperiksa (maintenance)", note: "Sering di mesin tiket, toilet, atau lift. Cari mesin/lift lain.", audio: "こしょうちゅう。てんけんちゅう" }
    ]
  },
  {
    id: "baca_alamat_dan_pos_jepang",
    category: "administrasi",
    icon: "📮",
    title: "Cara Baca Alamat Jepang, Kode Pos & Paket Kurir",
    subtitle: "Urutan penulisan alamat Jepang yang terbalik dari Indonesia + istilah paket saat Anda tidak di rumah.",
    summary: "Alamat Jepang ditulis dari wilayah PALING BESAR ke PALING KECIL (Kode Pos → Prefektur → Kota → Distrik → Blok-Kavling-Nomor Rumah → Nama Apartemen & Kamar). Sering tidak memakai nama jalan, melainkan sistem blok bernomor.",
    items: [
      { jp: "〒160-0022 東[とう]京[きょう]都[と]新[しん]宿[じゅく]区[く]新[しん]宿[じゅく] 3-14-5 サクラハイツ 203号[ごう]室[しつ]", read: "yuubin bangou 160-0022 Toukyou-to Shinjuku-ku Shinjuku 3-chome 14-ban 5-go Sakura Haitsu 203-goushitsu", id: "Contoh format alamat lengkap Jepang", note: "Tanda 〒 adalah simbol kode pos (郵便番号[ゆうびんばんごう]). Gunakan format ini saat isi formulir bank, HP, & belanja online.", audio: "ゆうびんばんごう、ひゃくろくじゅうのゼロゼロにに、とうきょうと しんじゅくく しんじゅく さんちょうめ じゅうよんばん ごごう" },
      { jp: "都[と]道[どう]府[ふ]県[けん]", read: "todoufuken", id: "Tingkat Provinsi/Prefektur (47 wilayah di Jepang)", note: "4 jenis: 都[と] (Tokyo), 道[みち] (Hokkaido), 府[ふ] (Osaka & Kyoto), dan 県[けん] (43 prefektur lainnya).", audio: "とどうふけん" },
      { jp: "市[し]・区[く]・町[ちょう]・村[そん]", read: "shi / ku / chou / son", id: "Kota / Distrik (Ward) / Kota kecil / Desa", note: "Contoh: 大阪市[おおさかし] (Kota Osaka), 渋谷区[しぶやく] (Distrik Shibuya).", audio: "し、く、ちょう、そん" },
      { jp: "〜丁[ちょう]目[め] 〜番[ばん] 〜号[ごう]", read: "~choume ~ban ~gou", id: "Blok-Kavling-Nomor bangunan (sering ditulis 3-14-5)", note: "Angka pertama = chome, kedua = nomor blok (ban), ketiga = nomor gedung (gou).", audio: "ちょうめ、ばん、ごう" },
      { jp: "〜号[ごう]室[しつ] / 部屋[へや]番号[ばんごう]", read: "~goushitsu / heya bangou", id: "Nomor kamar apartemen", note: "Contoh: 203号室[ごうしつ] berarti Lantai 2, kamar 03.", audio: "ごうしつ、へやばんごう" },
      { jp: "不[ふ]在[ざい]連[れん]絡[らく]票[ひょう]", read: "fuzai renrakuhyou", id: "Kertas pemberitahuan paket gagal antar (Anda tidak di rumah)", note: "Di kertasnya ada QR code, nomor resi (追跡番号[ついせきばんごう]), dan jam pilih pengantaran ulang.", audio: "ふざいれんらくひょう" },
      { jp: "再[さい]配[はい]達[たつ]", read: "saihaitatsu", id: "Minta antar ulang paket (GRATIS lewat web/QR/telepon)", note: "Scan QR di 不在連絡票[ふざいれんらくひょう] lalu pilih slot jam Anda ada di rumah (misal 19:00–21:00).", audio: "さいはいたつ" },
      { jp: "置[お]き配[はい] / 宅[たく]配[はい]ボックス", read: "okihai / takuhai bokkusu", id: "Taruh di depan pintu / Loker paket otomatis apartemen", note: "Jika tidak mau menunggu kurir, pilih 置[お]き配[くば] (玄関前[げんかんまえ]) saat checkout Amazon/Rakuten.", audio: "おきはい。たくはいボックス" },
      { jp: "着[ちゃく]払[ばら]い / 元[もと]払[ばら]い", read: "chakubarai / motobarai", id: "Ongkir bayar di tujuan (COD ongkir) / Ongkir dibayar pengirim", note: "Hati-hati bila ada kiriman 着払[ちゃくばら]い — Anda harus membayar tunai ke kurir saat terima.", audio: "ちゃくばらい。もとばらい" }
    ]
  },
  {
    id: "baca_slip_gaji_pajak_bank",
    category: "administrasi",
    icon: "💴",
    title: "Cara Baca Slip Gaji, Potongan Pajak & Bank Jepang",
    subtitle: "Membedakan gaji kotor vs gaji bersih (手取[てど]り) di 給与明細[きゅうよめいさい] serta istilah penting di ATM & buku tabungan.",
    summary: "Gaji di iklan lowongan kerja selalu angka kotor (額面[がくめん] / 総支給[そうしきゅう]). Setelah dipotong asuransi kesehatan, pensiun, dan pajak (控除[こうじょ]), gaji bersih yang masuk rekening disebut 手取[てど]り (biasanya sekitar 78%–83% dari gaji kotor).",
    items: [
      { jp: "給[きゅう]与[よ]明[めい]細[さい]", read: "kyuuyo meisai", id: "Slip gaji bulanan", note: "Simpan slip gaji atau PDF-nya karena sering diminta saat memperpanjang visa atau menyewa apartemen.", audio: "きゅうよめいさい" },
      { jp: "基[き]本[ほん]給[きゅう]", read: "kihonkyuu", id: "Gaji pokok (sebelum lembur dan tunjangan)", note: "Angka dasar yang dipakai menghitung bonus atau upah lembur per jam.", audio: "きほんきゅう" },
      { jp: "残[ざん]業[ぎょう]手[て]当[あて] / 深[しん]夜[や]手[て]当[あて]", read: "zangyou teate / shin'ya teate", id: "Tunjangan lembur / Tunjangan shift malam (22:00–05:00)", note: "Di Jepang, lembur dibayar minimal +25%, shift malam +25% (total +50% jika lembur tengah malam).", audio: "ざんぎょうてあて、しんやてあて" },
      { jp: "通[つう]勤[きん]手[て]当[あて]", read: "tsuukin teate", id: "Tunjangan transport berangkat kerja", note: "Perusahaan biasanya mengganti tiket bulanan kereta (定期券[ていきけん]) sesuai rute rumah–kantor.", audio: "つうきんてあて" },
      { jp: "総[そう]支[し]給[きゅう]額[がく] (額[がく]面[めん])", read: "soushikyuugaku (gakumen)", id: "Total gaji kotor (sebelum potongan)", note: "Angka terbesar di bagian kiri/atas slip gaji.", audio: "そうしきゅうがく" },
      { jp: "控[こう]除[じょ] (健[けん]康[こう]保[ほ]険[けん]・厚[こう]生[せい]年[ねん]金[きん]・雇[こ]用[よう]保[ほ]険[けん])", read: "koujo (kenkou hoken / kousei nenkin / koyou hoken)", id: "Potongan wajib: Asuransi Kesehatan, Pensiun Karyawan, Asuransi Kerja", note: "Jika pulang permanen ke Indonesia, sebagian dana 年金[ねんきん] bisa diklaim balik (脱退一時金[だったいいちじきん] / lump-sum withdrawal).", audio: "こうじょ。けんこうほけん、こうせいねんきん、こようほけん" },
      { jp: "所[しょ]得[とく]税[ぜい] / 住[じゅう]民[みん]税[ぜい]", read: "shotokuzei / juuminzei", id: "Pajak Penghasilan / Pajak Daerah (Penduduk)", note: "住民税[じゅうみんぜい] baru mulai ditagih di tahun ke-2 tinggal di Jepang berdasarkan penghasilan tahun sebelumnya!", audio: "しょとくぜい、じゅうみんぜい" },
      { jp: "差[さし]引[ひき]支[し]給[きゅう]額[がく] (手[て]取[ど]り)", read: "sashihiki shikyuugaku (tedori)", id: "Gaji bersih yang benar-benar diterima di rekening", note: "Rumus: 総支給額[そうしきゅうがく] − 控除合計[こうじょごうけい] = 差引支給額[さしひきしきゅうがく] (手取[てど]り).", audio: "さしひきしきゅうがく、てどり" },
      { jp: "通[つう]帳[ちょう] / キャッシュカード / 口[こう]座[ざ]番[ばん]号[ごう]", read: "tsuuchou / kyasshu kaado / kouza bangou", id: "Buku tabungan / Kartu ATM / Nomor rekening", note: "Untuk pekerja baru, bank yang paling mudah dibuka tanpa menunggu 6 bulan biasanya ゆうちょ銀行[ぎんこう] (Japan Post Bank).", audio: "つうちょう、キャッシュカード、こうざばんごう" },
      { jp: "引[ひ]き出[だ]し・お預[あず]け入[い]れ・お振[ふ]り込[こ]み・残[ざん]高[だか]照[しょう]会[かい]", read: "hikidashi / azukeire / furikomi / zandaka shoukai", id: "Tarik tunai / Setor tunai / Transfer / Cek saldo (Menu ATM)", note: "Perhatikan jam operasional ATM & biaya admin (手数料[てすうりょう]) — banyak ATM mengenakan biaya ¥110–¥220 di luar jam kerja/akhir pekan.", audio: "ひきだし、あずけいれ、ふりこみ、ざんだかしょうかい" }
    ]
  },
  {
    id: "dokumen_imigrasi_dan_shiyakusho",
    category: "administrasi",
    icon: "✈️",
    title: "Dokumen Sebelum Berangkat & Lapor Balai Kota (14 Hari)",
    subtitle: "Checklist paspor, CoE/visa, Residence Card, hingga wajib lapor domisili maksimal 14 hari setelah masuk Jepang.",
    summary: "Begitu mendarat dan menempati tempat tinggal tetap, Anda WAJIB melapor ke Balai Kota (市役所[しやくしょ] / 区役所[くやくしょ]) dalam 14 hari untuk mendaftarkan alamat di bagian belakang 在留[ざいりゅう]カード dan mengurus asuransi kesehatan.",
    items: [
      { jp: "在[ざい]留[りゅう]カード", read: "zairyuu kaado", id: "Kartu Izin Tinggal (Wajib dibawa ke mana pun 24/7)", note: "Di bandara utama (Narita/Haneda/Kansai/Chubu) langsung dicetak saat imigrasi. Denda berat jika ketahuan keluar rumah tanpa membawanya.", audio: "ざいりゅうカード" },
      { jp: "市[し]役[やく]所[しょ] / 区[く]役[やく]所[しょ]", read: "shiyakusho / kuyakusho", id: "Balai Kota / Kantor Distrik setempat", note: "Tempat mengurus alamat (転入届[てんにゅうとどけ]), asuransi kesehatan (国保[こくほ]), dan surat domisili (住民票[じゅうみんひょう]).", audio: "しやくしょ、くやくしょ" },
      { jp: "転[てん]入[にゅう]届[とどけ] (14日[にち]以[い]内[ない])", read: "tennyuu todoke", id: "Laporan pindah masuk / registrasi alamat baru", note: "Wajib dilakukan maksimal 14 hari setelah pindah/tiba di alamat tetap. Alamat baru akan dicetak di belakang 在留[ざいりゅう]カード.", audio: "てんにゅうとどけ" },
      { jp: "住[じゅう]民[みん]票[ひょう]", read: "juuminhyou", id: "Surat Keterangan Domisili Resmi", note: "Biaya sekitar ¥300. Diperlukan untuk buka rekening bank, beli nomor HP, atau mendaftar pekerjaan.", audio: "じゅうみんひょう" },
      { jp: "国[こく]民[みん]健[けん]康[こう]保[ほ]険[けん] / 社[しゃ]会[かい]保[ほ]険[けん]", read: "kokumin kenkou hoken / shakai hoken", id: "Asuransi Kesehatan Nasional (pelajar/warga) / Asuransi Perusahaan", note: "Dengan kartu asuransi, Anda hanya membayar 30% dari total biaya dokter/rumah sakit.", audio: "こくみんけんこうほけん、しゃかいほけん" },
      { jp: "マイナンバー (個人番号[こじんばんごう])", read: "mai nanbaa", id: "Nomor Identitas Tunggal Pajak & Sosial (12 digit)", note: "Kartu pemberitahuan akan dikirim ke pos alamat setelah Anda lapor 転入届[てんにゅうとどけ]. Jangan pernah unggah foto nomornya ke media sosial.", audio: "マイナンバー" },
      { jp: "印[いん]鑑[かん] / はんこ", read: "inkan / hanko", id: "Stempel tanda tangan pribadi", note: "Siapkan 1 stempel katakana huruf nama Anda (untuk buka rekening bank/kontrak apartemen jika diminta). Tidak memakai tinta bantalan untuk bank—pakai tinta stampel merah 朱肉[しゅにく] (shuniku).", audio: "いんかん、はんこ" },
      { jp: "資[し]格[かく]外[がい]活[かつ]動[どう]許[きょ]可[か]", read: "shikakugai katsudou kyoka", id: "Izin kerja part-time (baito) untuk pemegang visa pelajar (maks 28 jam/minggu)", note: "Paling praktis diajukan langsung di loket imigrasi bandara saat baru pertama kali tiba!", audio: "しかくがいかつどうきょか" },
      { jp: "転[てん]出[しゅつ]届[とどけ]", read: "tenshutsu todoke", id: "Laporan pindah keluar (sebelum pindah kota/pulang permanen)", note: "Wajib diurus di Balai Kota lama sebelum pindah ke kota lain agar dapat 転出証明書[てんしゅつしょうめいしょ].", audio: "てんしゅつとどけ" }
    ]
  },
  {
    id: "komunikasi_dan_memahami_orang_jepang",
    category: "komunikasi",
    icon: "🗣️",
    title: "Memahami & Berkomunikasi dengan Orang Jepang",
    subtitle: "Membaca maksud tersirat (本音[ほんね]/建前[たてまえ]), cara menolak/mendengar penolakan halus, & teknik menyimak ala penutur asli.",
    summary: "Orang Jepang jarang berkata 'Tidak' secara langsung demi menjaga harmoni (和[わ]). Jika lawan bicara menarik napas panjang atau menjawab mengambang, besar kemungkinan itu penolakan halus. Di sisi lain, tunjukkan bahwa Anda mendengarkan dengan 相槌[あいづち] (aizuchi) pendek.",
    items: [
      { jp: "本[ほん]音[ね] と 建[たて]前[まえ]", read: "honne to tatemae", id: "Perasaan sebenarnya (honne) vs Sikap sopan di depan umum (tatemae)", note: "Pujian basa-basi seperti 「日本語[にほんご]が上手[じょうず]ですね」 sering berupa 建前[たてまえ] pembuka obrolan—jawab dengan merendah: 「いいえ、まだまだです」.", audio: "ほんね と たてまえ" },
      { jp: "ちょっと… (考[かんが]えておきます / 難[むずか]しいです)", read: "chotto... (kangaete okimasu / muzukashii desu)", id: "Penolakan halus ('Agak susah / Saya pikir-pikir dulu')", note: "Jika mendengar 「その日[ひ]はちょっと…」 atau 「検討[けんとう]します」, anggap saja JAWABANNYA TIDAK. Jangan memaksa menanyakan alasan detail.", audio: "そのひは ちょっと むずかしいです" },
      { jp: "相[あい]槌[づち]: ええ / なるほど / そうなんですか", read: "aizuchi: ee / naruhodo / sou nan desu ka", id: "Respons pendek tanda Anda fokus menyimak", note: "Diam seribu bahasa dianggap bingung atau tidak tertarik. Angguk ringan dan sisipkan 「はい」「そうなんですね」 di jeda kalimat.", audio: "なるほど、そうなんですか" },
      { jp: "すみません、もう少[すこ]しゆっくりお願[ねが]いします。", read: "sumimasen, mou sukoshi yukkuri onegai shimasu.", id: "Maaf, tolong bicara sedikit lebih pelan.", note: "Jauh lebih efektif daripada hanya diam mengangguk saat tidak mengerti di bank, klinik, atau balai kota.", audio: "すみません、もうすこしゆっくりおねがいします。" },
      { jp: "紙[かみ]に書[か]いていただけますか。", read: "kami ni kaite itadakemasu ka.", id: "Bisakah tolong tuliskan di kertas?", note: "Sangat membantu saat mengurus angka, jam janji, atau istilah kanji sulit di loket.", audio: "かみに かいて いただけますか。" },
      { jp: "お先[さき]にどうぞ / 失[しつ]礼[れい]します", read: "osaki ni douzo / shitsurei shimasu", id: "Silakan duluan / Permisi (saat lewat/masuk/angkat telepon)", note: "Mengucapkan 「すみません」 atau 「失礼[しつれい]します」 saat bersenggolan ringan atau lewat di depan orang sangat meredakan ketegangan.", audio: "おさきに どうぞ。しつれいします" },
      { jp: "お邪魔[じゃま]します / ご馳走[ちそう]様[さま]でした", read: "ojama shimasu / gochisousama deshita", id: "Permisi bertamu / Terima kasih atas makanannya (saat selesai makan)", note: "Ucapkan ご馳走様[ちそうさま]でした juga ke staf kasir/koki restoran kecil saat keluar pintu.", audio: "おじゃまします。ごちそうさまでした" },
      { jp: "気[き]を遣[つか]う / 空[くう]気[き]を読[よ]む (KY)", read: "ki o tsukau / kuuki o yomu", id: "Peka terhadap suasana & perasaan sekitar", note: "Misal: turunkan volume suara di kereta, taruh tas ransel di depan dada saat kereta penuh.", audio: "くうきを よむ" }
    ]
  },
  {
    id: "kerja_hourenso_5s_dan_budaya_kantor",
    category: "komunikasi",
    icon: "💼",
    title: "Etos Kerja Jepang: 報連相[ほうれんそう] (Hou-Ren-Sou), 5S & Kantor",
    subtitle: "Aturan tak tertulis di tempat kerja/baito Jepang agar Anda dipercaya atasan dan rekan kerja.",
    summary: "Kesalahan kecil yang langsung dilaporkan (報告[ほうこく]) dianggap hal wajar; menyembunyikan kesalahan sampai meledak adalah pelanggaran kepercayaan terberat di lingkungan kerja Jepang.",
    items: [
      { jp: "報[ほう]連[れん]相[そう] (報[ほう]告[こく]・連[れん]絡[らく]・相[そう]談[だん])", read: "hourensou (houkoku, renraku, soudan)", id: "Lapor hasil kerja · Kabari perubahan/info · Konsultasi saat ragu", note: "Jangan menunggu ditanya atasan. Selesai tugas langsung bilang: 「終[お]わりました。報告[ほうこく]します。」", audio: "ほうれんそう。ほうこく、れんらく、そうだん" },
      { jp: "5S (整[せい]理[り]・整[せい]頓[とん]・清[せい]掃[そう]・清[せい]潔[けつ]・躾[しつけ])", read: "go-esu (seiri, seiton, seisou, seiketsu, shitsuke)", id: "Pilah buang barang tak perlu · Rapikan posisi · Bersihkan · Jaga bersih · Disiplin", note: "Wajib di pabrik, restoran, gudang, hingga kantor Jepang.", audio: "せいり、せいとん、せいそう、せいけつ、しつけ" },
      { jp: "5分[ふん]前[まえ]行[こう]動[どう]", read: "gofun-mae koudou", id: "Sudah siap di tempat minimal 5–10 menit sebelum jam mulai", note: "Tiba tepat pukul 09:00 saat shift dimulai 09:00 sering dianggap terlambat karena belum ganti seragam/siap.", audio: "ごふんまえこうどう" },
      { jp: "遅[ち]延[えん]証[しょう]明[めい]書[しょ]", read: "chien shoumeisho", id: "Surat keterangan kereta terlambat (gratis di gerbang stasiun / web)", note: "Jika kereta telat dan Anda telat masuk kerja/sekolah, minta kertas ini di petugas stasiun (駅員[えきいん]).", audio: "ちえんしょうめいしょ" },
      { jp: "お疲[つか]れ様[さま]です", read: "otsukaresama desu", id: "Terima kasih atas kerja kerasnya (salam sepanjang hari ke rekan)", note: "Dipakai sebagai pengganti 'halo', saat berpapasan di koridor, maupun mengawali telepon/chat kantor.", audio: "おつかれさまです" },
      { jp: "お先[さき]に失[しつ]礼[れい]します", read: "osaki ni shitsurei shimasu", id: "Saya izin pulang duluan ya (saat masih ada rekan/atasan kerja)", note: "Yang masih tinggal akan membalas: 「お疲[つか]れ様[さま]でした」.", audio: "おさきに しつれいします" },
      { jp: "申[もう]し訳[わけ]ございません", read: "moushiwake gozaimasen", id: "Mohon maaf sebesar-besarnya (resmi ke atasan/pelanggan)", note: "Saat melakukan kesalahan di tempat kerja, akui dulu dengan cepat, baru jelaskan solusinya.", audio: "もうしわけございません" },
      { jp: "体[たい]調[ちょう]不[ふ]良[りょう]で休[やす]ませていただけますか。", read: "taichou furyou de yasumasete itadakemasu ka.", id: "Karena kondisi kurang fit, bolehkah saya izin tidak masuk hari ini?", note: "Jika sakit pagi hari, telepon langsung atasan sebelum jam masuk (jangan cuma kirim chat kalau atasan belum bangun/baca).", audio: "たいちょうふりょうで やすませて いただけますか。" }
    ]
  },
  {
    id: "internet_sim_wifi_dan_nhk",
    category: "survive",
    icon: "📡",
    title: "Cara Pasang Internet, SIM, Listrik/Gas & Serba-serbi NHK",
    subtitle: "Paket data murah (格安[かくやす]SIM), Wi-Fi apartemen, aktifkan gas (開栓[かいせん]立[た]ち会[あ]い), plus aturan jujur & legal soal penagih NHK!",
    summary: "Pasang internet di Jepang butuh rekening bank atau kartu kredit; alternatif termudah di minggu pertama adalah SIM prabayar/MVNO atau Pocket Wi-Fi. Sementara itu, kenali aturan TV & NHK受信料[じゅしんりょう] agar tidak kaget saat ada petugas mengetuk pintu apartemen.",
    items: [
      { jp: "格[かく]安[やす]SIM (MVNO: Rakuten / LINEMO / povo / IIJmio)", read: "kakuyasu simu", id: "Kartu SIM operator murah (sekitar ¥1.000–¥3.000/bulan)", note: "Jauh lebih hemat dibanding Docomo/au/SoftBank konter utama (bisa ¥7.000+/bln). Pastikan HP Anda SIM-Free.", audio: "かくやすシム" },
      { jp: "ポケットWi-Fi / ホームルーター / 光[ひかり]回[かい]線[せん]", read: "poketto waifai / hoomu ruutaa / hikari kaisen", id: "Wi-Fi portabel / Router colok listrik / Internet fiber optic rumah", note: "Fiber 光回線[ひかりかいせん] sangat cepat untuk WFH/gaming tapi perlu teknisi datang (工事[こうじ]) 2–4 minggu tunggu. Kalau sering pindah, pilih router tanpa 工事[こうじ].", audio: "ポケットワイファイ。ひかりかいせん" },
      { jp: "電[でん]気[き]・水[みず]道[どう]・ガス (開[かい]栓[せん]立[た]ち会[あ]い)", read: "denki / suidou / gasu (kaisen tachiai)", id: "Aktivasi Listrik, Air, & Gas apartemen baru", note: "Listrik & air bisa dinyalakan lewat web/telepon, TAPI GAS WAJIB dihadiri langsung di rumah saat petugas datang cek kebocoran (立[た]ち会[あ]い)! Cek juga jenis gas: 都市[とし]ガス (kota, lebih murah) vs プロパンガス (tabung LPG).", audio: "でんき、すいどう、ガス、かいせんたちあい" },
      { jp: "NHK受[じゅ]信[しん]料[りょう] (テレビ有無[うむ]のルール)", read: "enu-eichi-kee jushinryou", id: "Iuran wajib TV NHK (hanya berlaku bila punya perangkat penerima siaran TV)", note: "Menurut UU Penyiaran Jepang, kewajiban kontrak NHK hanya berlaku jika Anda memiliki TV, tuner 1seg/Fullseg, atau navigasi mobil yang bisa tangkap siaran NHK. Jika hanya punya HP/laptop/iPad tanpa tuner TV, Anda TIDAK wajib berlangganan.", audio: "エヌエイチケー じゅしんりょう" },
      { jp: "テレビはありません。スマホとパソコンだけです。", read: "terebi wa arimasen. sumaho to pasokon dake desu.", id: "Kalimat sopan menolak kontrak jika petugas NHK datang & Anda tidak punya TV", note: "Jangan tanda tangani formulir atau tablet petugas bila tidak punya TV dan jangan izinkan petugas masuk kamar (mereka tidak punya hak menggeledah). Jika ragu, katakan 「日本語[にほんご]がよく分[わ]かりません」 dan tutup pintu dengan sopan.", audio: "テレビは ありません。スマホと パソコンだけです。" },
      { jp: "解[かい]約[やく]手[て]続[つ]き (2年[ねん]縛[しば]り・違[い]約[やく]金[きん])", read: "kaiyaku tetsuzuki (ninen shibari / iyakukin)", id: "Prosedur putus langganan Wi-Fi / HP sebelum pulang", note: "Cek apakah ada kontrak minimal (縛[しば]り) dan denda putus kontrak (違約金[いやくきん]). Jika punya NHK dan pindah/pulang, wajib telepon NHK untuk 解約[かいやく] (tutup akun) agar tagihan tidak terus berjalan.", audio: "かいやくてつづき" },
      { jp: "NHK NEWS WEB EASY (やさしい日[に]本[ほん]語[ご])", read: "yasashii nihongo", id: "Situs berita gratis NHK ber-furigana + audio asli (level N4–N3)", note: "Aneka program & fitur resmi NHK yang gratis dan legal untuk belajar bahasa Jepang: berita ber-furigana, audio lambat, dan definisi kosakata harian.", audio: "やさしい にほんご" }
    ]
  },
  {
    id: "survive_sampah_apartemen_dan_etiket",
    category: "survive",
    icon: "🏡",
    title: "Survive Apartemen: Sampah (ゴミ分別[ぶんべつ]), Biaya Sewa & Onsen",
    subtitle: "Aturan ketat 4 kategori sampah kota, istilah biaya kontrak apartemen, & tata krama tinggal bersama warga Jepang.",
    summary: "Kesalahan membuang sampah atau membuang di hari yang salah bisa membuat kantong sampah Anda ditempeli stiker merah dan dikembalikan ke depan pintu. Cek jadwal pengumpulan sampah (ゴミ出[だ]しカレンダー) dari balai kota Anda.",
    items: [
      { jp: "燃[も]えるごみ (可[か]燃[ねん]ごみ)", read: "moeru gomi (kanen gomi)", id: "Sampah mudah terbakar (sisa makanan, tisu, kertas kotor, ranting)", note: "Biasanya diangkut 2× seminggu (mis. Selasa & Jumat) sebelum jam 08:00 pagi. Keringkan air dari sisa makanan sebelum dibuang.", audio: "もえるごみ" },
      { jp: "燃[も]えないごみ (不[ふ]燃[ねん]ごみ)", read: "moenai gomi (funen gomi)", id: "Sampah tidak mudah terbakar (kaca pecah, keramik, payung rusak, panci kecil)", note: "Pisau atau pecahan kaca wajib dibungkus koran tebal dan ditulis 「キケン」(Bahaya) di luarnya.", audio: "もえないごみ" },
      { jp: "資[し]源[げん]ごみ (ペットボトル・缶[かん]・瓶[びん]・古[こ]紙[し])", read: "shigen gomi", id: "Sampah daur ulang: Botol PET, Kaleng, Botol Kaca, Kardus/Kertas", note: "Botol PET wajib dicopot label plastiknya, lepas tutupnya, dibilas, dan dipenyetkan!", audio: "しげんごみ、ペットボトル、かん、びん" },
      { jp: "粗[そ]大[だい]ごみ (一[いっ]辺[ぺん]30cm以[い]上[じょう])", read: "sodai gomi", id: "Sampah berukuran besar (meja, kasur, koper, microwave, sepeda)", note: "TIDAK BOLEH langsung taruh di tempat sampah! Harus daftar online ke kota, beli stiker 粗大[そだい]ごみ処理券[しょりけん] di konbini, tempel, lalu taruh sesuai tanggal janji.", audio: "そだいごみ" },
      { jp: "敷[しき]金[きん] / 礼[れい]金[きん] / 管[かん]理[り]費[ひ] / 更[こう]新[しん]料[りょう]", read: "shikikin / reikin / kanrihi / koushinryou", id: "Deposit jaminan / Uang terima kasih (hangus) / Biaya gedung / Biaya perpanjang kontrak", note: "Saat masuk apartemen baru, biaya awal (初期費用[しょきひよう]) bisa mencapai 4–6× harga sewa bulanan.", audio: "しききん、れいきん、かんりひ、こうしんりょう" },
      { jp: "騒[そう]音[おん]マナー (夜[よる]9時[じ]以[い]降[こう])", read: "souon manaa", id: "Etiket kebisingan (di atas jam 21:00–22:00)", note: "Dinding apartemen kayu (アパート) sangat tipis: hindari nyalakan mesin cuci, vacuum cleaner, atau telepon keras di malam hari.", audio: "そうおんマナー" },
      { jp: "温[おん]泉[せん]・銭[せん]湯[とう] (掛[か]け湯[ゆ]・タトゥー)", read: "onsen / sentou (kakeyu / tatuu)", id: "Pemandian air panas: wajib mandi bersih (kakeyu) sebelum masuk kolam & aturan tato", note: "Baju renang tidak boleh dipakai di onsen tradisional, handuk kecil tidak boleh dicelup ke air kolam, dan cek papan 入[い]れ墨[ずみ]・タトゥーお断[ことわ]り jika bertato.", audio: "おんせん、かけゆ" }
    ]
  },
  {
    id: "survive_kereta_konbini_dan_belanja",
    category: "survive",
    icon: "🚃",
    title: "Kereta, Kartu IC, Kasir Konbini & Belanja Hemat",
    subtitle: "Istilah wajib di gerbang stasiun, pertanyaan cepat kasir konbini, & stiker diskon supermarket malam.",
    summary: "Kasir konbini berbicara cepat dengan pola kalimat tetap (teineigo standar). Begitu paham 3–4 pertanyaan kasir dan istilah kereta berikut, aktivitas harian jauh lebih lancar.",
    items: [
      { jp: "Suica / PASMO / ICOCA (電[でん]子[し]マネー・チャージ)", read: "suika / pasumo / ikoka (chaaji)", id: "Kartu IC multifungsi untuk kereta, bus, & belanja di konbini", note: "Di iPhone (Apple Wallet) bisa langsung buat Suica/PASMO digital dan top-up (チャージ) lewat kartu.", audio: "スイカ、パスモ、チャージ" },
      { jp: "改[かい]札[さつ] / 乗[の]り換[か]え / 終[しゅう]電[でん]", read: "kaisatsu / norikae / shuuden", id: "Gerbang tiket / Transit pindah jalur / Kereta terakhir", note: "Jika lewat gerbang tanpa cukup saldo atau salah masuk, cari mesin 乗[の]り越[こ]し精算機[せいさんき] (Norikoshi Seisanki) sebelum keluar gerbang.", audio: "かいさつ、のりかえ、しゅうでん" },
      { jp: "各[かく]駅[えき]停[てい]車[しゃ] / 急[きゅう]行[こう] / 特[とっ]急[きゅう]・新[しん]幹[かん]線[せん]", read: "kakueki teisha / kyuukou / tokkyuu / shinkansen", id: "Kereta berhenti tiap stasiun (Lokal) / Ekspres / Limited Express & Shinkansen", note: "各駅[かくえき] berhenti di semua stasiun (tarif dasar); 特急[とっきゅう]/新幹線[しんかんせん] butuh tiket ekspres tambahan (特急券[とっきゅうけん]).", audio: "かくえきていしゃ、きゅうこう、とっきゅう" },
      { jp: "レジ袋[ぶくろ]は ご利用[りよう]ですか。", read: "rejibukuro wa goriyou desu ka.", id: "Apakah perlu kantong plastik belanja? (berbayar ¥3–¥10)", note: "Cukup jawab 「はい、お願[ねが]いします」 atau 「いいえ、大丈夫[だいじょうぶ]です」 jika bawa tote bag sendiri.", audio: "レジぶくろは ごりようですか。" },
      { jp: "温[あたた]めますか。", read: "atatamemasu ka.", id: "Apakah bento/makanannya mau dihangatkan (microwave kasir)?", note: "Jawab 「はい、お願[ねが]いします」 untuk menghangatkan langsung di konbini.", audio: "あたためますか。" },
      { jp: "ポイントカードは お持[も]ちですか。", read: "pointo kaado wa omochi desu ka.", id: "Apakah punya kartu poin? (d point / Ponta / Rakuten / V Point)", note: "Jika tidak punya atau tidak mau pakai, bilang 「ないです」 atau 「大丈夫[だいじょうぶ]です」.", audio: "ポイントカードは おもちですか。" },
      { jp: "半[はん]額[がく] / 〇〇％引[び]き / 見[み]切[き]り品[ひん]", read: "hangaku / ~paasento biki / mikirihin", id: "Diskon 50% (Setengah harga) / Diskon ~% / Produk cuci gudang hari itu", note: "Di supermarket (スーパー), stiker 半額[はんがく] biasanya ditempel antara jam 19:00–20:30 pada bento, lauk (惣菜[そうざい]), dan daging/ikan.", audio: "はんがく、わりびき" },
      { jp: "食[しょっ]券[けん]機[き] (券[けん]売[ばい]機[き])", read: "shokkenki / kenbaiki", id: "Mesin tiket menu makanan (banyak di kedai ramen, gyudon, soba)", note: "Masukkan uang dulu → pencet tombol menu → ambil tiket kertas & kembalian → serahkan tiket ke staf dapur.", audio: "しょっけんき" }
    ]
  },
  {
    id: "klinik_apotek_dan_darurat_gempa",
    category: "survive",
    icon: "🏥",
    title: "Klinik, Apotek, Nomor Darurat (110/119) & Gempa Bumi",
    subtitle: "Alur berobat pakai asuransi, beli obat bebas (第[だい]1類[るい]・第[だい]2類[るい]), panggilan polisi/ambulans, & tas darurat gempa.",
    summary: "Di Jepang, Anda tidak langsung ke rumah sakit besar (大病院[だいびょういん]) untuk sakit ringan — mulailah dari klinik spesialis kecil (クリニック / 病院[びょういん] lokal) agar tidak kena biaya tambahan khusus (選定療養費[せんていりょうようひ] ¥7.000+).",
    items: [
      { jp: "保[ほ]険[けん]証[しょう] / マイナ保[ほ]険[けん]証[しょう]", read: "hokenshou / maina hokenshou", id: "Kartu Asuransi Kesehatan (wajib dibawa saat ke klinik/dokter gigi)", note: "Tanpa kartu asuransi, Anda harus membayar 100% biaya di muka (bisa diganti belakangan tapi repot).", audio: "ほけんしょう" },
      { jp: "問[もん]診[しん]票[ひょう] / アレルギー・持[じ]病[びょう]", read: "monshinhyou / arerugii / jibyou", id: "Formulir gejala & riwayat penyakit / Alergi / Penyakit bawaan", note: "Jika butuh bantuan isi form karena kanji medis sulit, bilang saja ke resepsionis atau pakai Google Translate kamera.", audio: "もんしんひょう、アレルギー" },
      { jp: "処[しょ]方[ほう]箋[せん] / 調[ちょう]剤[ざい]薬[やっ]局[きょく]", read: "shohousen / chouzai yakkyoku", id: "Resep dokter / Apotek tebus resep (terpisah dari klinik)", note: "Setelah bayar di klinik, Anda dapat kertas 処方箋[しょほうせん] (berlaku 4 hari!) untuk ditebus di 薬局[やっきょく] terdekat.", audio: "しょほうせん、ちょうざいやっきょく" },
      { jp: "ドラッグストア (市[し]販[はん]薬[やく]: 風[か]邪[ぜ]薬[ぐすり]・胃[い]腸[ちょう]薬[やく])", read: "doraggu sutoa (shihan'yaku)", id: "Toko obat bebas tanpa resep (obat flu, sakit perut, plester)", note: "Catatan bagi yang menghindari alkohol/babi: banyak obat cair/kapsul lunak memakai gelatin/etanol — cek tabel komposisi 添加物[てんかぶつ] atau tanya apoteker (薬剤師[やくざいし]).", audio: "かぜぐすり、いちょうやく" },
      { jp: "110番[ばん] (警[けい]察[さつ]) / 119番[ばん] (救[きゅう]急[きゅう]・消[しょう]防[ぼう])", read: "hyakutouban / hyakujuukyuu-ban", id: "110 Polisi (kejahatan/kecelakaan) · 119 Ambulans & Pemadam Kebakaran", note: "Jika butuh info apakah harus ke UGD tengah malam, hubungi #7119 (layanan konsultasi medis darurat). Ambulans (救急車[きゅうきゅうしゃ]) GRATIS di Jepang.", audio: "ひゃくとおばん。ひゃくじゅうきゅうばん" },
      { jp: "地[じ]震[しん] / 津[つ]波[なみ] / 避[ひ]難[なん]場[ば]所[しょ]", read: "jishin / tsunami / hinan basho", id: "Gempa bumi / Tsunami / Tempat evakuasi resmi", note: "Saat gempa besar: lindungi kepala, buka pintu keluar sedikit agar tidak macet terhimpit, matikan kompor setelah guncangan mereda, jangan naik lift!", audio: "じしん、つなみ、ひなんばしょ" },
      { jp: "防[ぼう]災[さい]バッグ (非[ひ]常[じょう]持[も]ち出[だ]し袋[ぶくろ])", read: "bousai baggu", id: "Tas siaga bencana (air minum 3 hari, senter, powerbank, paspor/zairyuu card, uang tunai koin)", note: "Saat gempa listrik mati, pembayaran QR/kartu tidak jalan—selalu simpan uang tunai pecahan ¥1.000 dan koin di tas siaga.", audio: "ぼうさいバッグ" },
      { jp: "インドネシア語[ご]の 通[つう]訳[やく]を お願[ねが]いできますか。", read: "Indoneshia-go no tsuuyaku o onegai dekimasu ka.", id: "Bisakah minta bantuan penerjemah bahasa Indonesia? (untuk darurat/RS/polisi)", note: "Operator 110/119 kota besar menyediakan layanan penerjemah telepon multi-bahasa termasuk bahasa Indonesia/Inggris.", audio: "インドネシアごの つうやくを おねがい できますか。" }
    ]
  },
  {
    id: "aisatsu_salam_dan_ucapan_wajib",
    category: "komunikasi",
    icon: "🙏",
    title: "Aisatsu (挨拶[あいさつ]): Salam Pagi-Malam, Rumah, Kabar, Ucapan Selamat & Duka",
    subtitle: "Daftar lengkap salam harian, berangkat/pulang rumah, menanyakan kabar, ucapan selamat (ultah, lulus, nikah, tahun baru), hingga ucapan semangat & belasungkawa.",
    summary: "Aisatsu adalah fondasi sopan santun di Jepang. Beberapa ungkapan memiliki pasangan tetap (misal 行[い]ってきます ↔ 行[い]ってらっしゃい, ただいま ↔ おかえりなさい), dan tidak boleh tertukar siapa yang mengucapkan.",
    items: [
      { jp: "おはようございます / おはよう", read: "ohayou gozaimasu / ohayou", id: "Selamat pagi (sopan ke atasan/umum · kasual ke teman)", note: "Di tempat kerja shift malam atau saat pertama bertemu rekan di kantor/kampus, tetap sering dipakai sebagai 'selamat memulai kerja'.", audio: "おはようございます。おはよう" },
      { jp: "こんにちは", read: "konnichiwa", id: "Selamat siang / Halo (sekitar pukul 10:30–17:00)", note: "Jarang dipakai ke keluarga serumah atau teman sangat akrab; lebih sering ke tetangga, staf, atau kenalan.", audio: "こんにちは" },
      { jp: "こんばんは", read: "konbanwa", id: "Selamat malam (saat bertemu mulai senja/malam)", note: "Untuk berpisah sebelum tidur, jangan pakai こんばんは — gunakan おやすみなさい.", audio: "こんばんは" },
      { jp: "おやすみなさい / おやすみ", read: "oyasuminasai / oyasumi", id: "Selamat tidur / Selamat beristirahat malam", note: "Dipakai sebelum tidur atau saat berpisah di malam hari setelah nongkrong/kerja.", audio: "おやすみなさい" },
      { jp: "行[い]ってきます ↔ 行[い]ってらっしゃい", read: "ittekimasu ↔ itterasshai", id: "Saya pergi/berangkat dulu ↔ Hati-hati di jalan / Selamat berangkat", note: "Yang keluar rumah mengucap 行[い]ってきます; yang tinggal/melepas membalas 行[い]ってらっしゃい.", audio: "いってきます。いってらっしゃい" },
      { jp: "ただいま ↔ おかえりなさい / おかえり", read: "tadaima ↔ okaerinasai / okaeri", id: "Saya sudah pulang ↔ Selamat datang kembali di rumah", note: "Pasangan wajib saat tiba di rumah/asrama. Kasual antar teman/keluarga: ただいま → おかえり!", audio: "ただいま。おかえりなさい" },
      { jp: "ようこそ / いらっしゃい / いらっしゃいませ", read: "youkoso / irasshai / irasshaimase", id: "Selamat datang (di kota/acara · tamu ke rumah · pelanggan toko)", note: "いらっしゃいませ dari staf toko/konbini TIDAK wajib dijawab — cukup angguk ringan atau bilang お願[ねが]いします saat memesan.", audio: "ようこそ。いらっしゃいませ" },
      { jp: "お邪魔[じゃま]します ↔ よくいらっしゃいました", read: "ojama shimasu ↔ yoku irasshaimashita", id: "Permisi masuk (bertamu ke rumah orang) ↔ Terima kasih sudah jauh-jauh datang", note: "Saat pulang bertamu, ucapkan お邪魔[じゃま]しました (terima kasih sudah menerima kunjungan saya).", audio: "おじゃまします。よく いらっしゃいました" },
      { jp: "お元気[げんき]ですか → はい、おかげさまで元気[げんき]です", read: "ogenki desu ka → hai, okagesama de genki desu", id: "Apa kabar / Sehat? → Ya, berkat doa Anda saya sehat", note: "Jangan hanya menjawab 元気[げんき]です terus-menerus ke orang yang baru saja bertemu kemarin — お元気[げんき]ですか cocok bila sudah agak lama tidak bertemu.", audio: "おげんきですか。はい、おかげさまで げんきです" },
      { jp: "お久[ひさ]しぶりです / ご無[ぶ]沙[さ]汰[た]しております", read: "ohisashiburi desu / gobusata shite orimasu", id: "Lama tidak berjumpa! (sopan ke teman · sangat formal ke atasan/klien)", note: "Jika lewat telepon/chat ke kenalan yang lama tidak dihubungi, ini pembuka paling natural.", audio: "おひさしぶりです。ごぶさたして おります" },
      { jp: "調[ちょう]子[し]はどうですか / お大[だい]事[じ]に", read: "choushi wa dou desu ka / odaiji ni", id: "Bagaimana keadaannya? / Semoga lekas sembuh (jaga kesehatan ya)", note: "お大事[だいじ]に dipakai ke orang sakit/cedera atau di akhir kunjungan apotek/klinik.", audio: "ちょうしは どうですか。おだいじに" },
      { jp: "いただきます ↔ ごちそうさまでした", read: "itadakimasu ↔ gochisousama deshita", id: "Selamat makan (sebelum makan) ↔ Terima kasih atas makanannya (sesudah makan)", note: "Berlaku juga saat ditraktir kopi atau camilan dari teman.", audio: "いただきます。ごちそうさまでした" },
      { jp: "お誕[たん]生[じょう]日[び] おめでとうございます", read: "otanjoubi omedetou gozaimasu", id: "Selamat ulang tahun!", note: "Ke teman sebaya cukup: 誕生日[たんじょうび]おめでとう！", audio: "おたんじょうび おめでとう ございます" },
      { jp: "ご卒[そつ]業[ぎょう] おめでとうございます", read: "gosotsugyou omedetou gozaimasu", id: "Selamat atas kelulusannya!", note: "Juga bisa dipakai untuk momen masuk sekolah (ご入学[にゅうがく]) atau diterima kerja (ご就職[しゅうしょく]).", audio: "ごそつぎょう おめでとう ございます" },
      { jp: "ご結[けっ]婚[こん] おめでとうございます / あけましておめでとうございます", read: "gokekkon omedetou gozaimasu / akemashite omedetou gozaimasu", id: "Selamat menikah! / Selamat Tahun Baru! (ことしも よろしく おねがいします)", note: "Ucapan selamat umum untuk kabar gembira apa pun: おめでとうございます!", audio: "ごけっこん おめでとう ございます。あけまして おめでとう ございます" },
      { jp: "お世[せ]話[わ]になりました / これからもよろしくお願[ねが]いします", read: "osewa ni narimashita / korekara mo yoroshiku onegaishimasu", id: "Terima kasih banyak atas bantuan selama ini / Mohon kerja samanya terus ke depan", note: "Wajib saat pindah tempat kerja, lulus, atau mengucapkan salam perpisahan resmi.", audio: "おせわに なりました。これからも よろしく おねがいします" },
      { jp: "頑[がん]張[ば]りましょう！ / 応援[おうえん]しています", read: "ganbarimashou! / ouen shite imasu", id: "Ayo semangat berusaha bersama! / Saya selalu mendukung Anda!", note: "Hati-hati memakai 頑張[がんば]ってください ke orang yang sedang kelelahan berat/sakit — lebih baik pakai 応援[おうえん]しています atau 無理[むり]しないでね (jangan memaksakan diri).", audio: "がんばりましょう。おうえんしています" },
      { jp: "ご愁[しゅう]傷[しょう]様[さま]です / お見[み]舞[ま]い申[もう]し上[あ]げます", read: "goshuushousama desu / omimai moushiagemasu", id: "Turut berduka cita sedalam-dalamnya (kabar duka) / Semoga tabah & cepat pulih (musibah/sakit)", note: "Kata penting ketika rekan kerja atau kenalan Jepang mengalami musibah keluarga/bencana.", audio: "ごしゅうしょうさまです。おみまい もうしあげます" }
    ]
  },

  /* ===== BAGIAN 2B: TAMBAHAN EKSTRA JLPT N4 / JFT A2 / KERJA SSW (3 MODUL) ===== */
  {
    id: "ekstra_onomatope_n4",
    category: "komunikasi",
    icon: "✨",
    title: "Onomatope Wajib N4 (擬音語[ぎおんご]・擬態語[ぎたいご])",
    subtitle: "14 kata ekspresi bunyi & keadaan yang sangat sering dipakai penutur asli Jepang di percakapan harian, anime, serta soal Choukai N4.",
    summary: "Bahasa Jepang kaya akan kata tiruan keadaan (擬態語[ぎたいご]). Menguasai 14 kata inti ini membuat percakapan Anda langsung terdengar jauh lebih alami daripada sekadar terjemahan buku teks.",
    items: [
      { jp: "ぎりぎり", read: "girigiri", id: "Nyaris / mepet banget (waktu, uang, atau skor lulus)", note: "Contoh: 「終電[しゅうでん]に ぎりぎり 間[ま]に 合[あ]いました」 (nyaris ketinggalan kereta terakhir).", audio: "ぎりぎり" },
      { jp: "ぴったり", read: "pittari", id: "Pas banget / cocok sempurna (ukuran, waktu, atau tebakan)", note: "Contoh: 「この 靴[くつ]は サイズが ぴったりです」.", audio: "ぴったり" },
      { jp: "しっかり", read: "shikkari", id: "Dengan kuat, mantap, & sungguh-sungguh", note: "Contoh: 「朝[あさ]ごはんを しっかり 食[た]べて ください」.", audio: "しっかり" },
      { jp: "はっきり", read: "hakkiri", id: "Dengan jelas & tegas (terlihat, terdengar, atau berbicara)", note: "Contoh: 「もっと はっきり 話[はな]して ください」.", audio: "はっきり" },
      { jp: "ゆっくり", read: "yukkuri", id: "Pelan-pelan / santai tanpa terburu-buru", note: "Contoh: 「週末[しゅうまつ]は 家[いえ]で ゆっくり 休[やす]みました」.", audio: "ゆっくり" },
      { jp: "びっくり (する)", read: "bikkuri (suru)", id: "Kaget / terkejut tiba-tiba", note: "Dipakai sangat sering di percakapan sehari-hari menggantikan 驚[おどろ]く.", audio: "びっくり" },
      { jp: "がっかり (する)", read: "gakkari (suru)", id: "Kecewa / lesu karena tidak sesuai harapan", note: "Contoh: 「試験[しけん]に 落[お]ちて がっかりしました」.", audio: "がっかり" },
      { jp: "うっかり (する)", read: "ukkari (suru)", id: "Tidak sengaja / teledor karena lengah", note: "Contoh: 「うっかり 約束[やくそく]を 忘[わす]れて しまいました」.", audio: "うっかり" },
      { jp: "どんどん", read: "dondon", id: "Terus-menerus dengan cepat / makin maju", note: "Contoh: 「日本語[にほんご]が どんどん 上手[じょうず]に なりますね」.", audio: "どんどん" },
      { jp: "だんだん", read: "dandan", id: "Sedikit demi sedikit / lama-kelamaan (bertahap)", note: "Contoh: 「秋[あき]に なって だんだん 涼[すず]しく なりました」.", audio: "だんだん" },
      { jp: "ぺらぺら", read: "perapera", id: "Lancar banget (bahasa asing) / juga berarti tipis sekali (kertas/kain)", note: "Contoh: 「日本語[にほんご]が ぺらぺらですね」.", audio: "ぺらぺら" },
      { jp: "ぐっすり", read: "gussuri", id: "Tidur nyenyak sekali (pulas)", note: "Contoh: 「疲[つか]れて いたので、ぐっすり 眠[ねむ]れました」.", audio: "ぐっすり" },
      { jp: "いらいら (する)", read: "iraira (suru)", id: "Kesal / gelisah jengkel (mis. saat macet atau menunggu lama)", note: "Contoh: 「電車[でんしゃ]が 遅[おく]れて いらいらしました」.", audio: "いらいら" },
      { jp: "どきどき (する)", read: "dokidoki (suru)", id: "Berdebar-debar (gugup, tegang sebelum wawancara, atau senang)", note: "Contoh: 「面接[めんせつ]の 前[まえ]は どきどきします」.", audio: "どきどき" }
    ]
  },
  {
    id: "ekstra_telepon_email_kerja",
    category: "komunikasi",
    icon: "📞",
    title: "Bahasa Telepon, Chat & Email Kerja Dasar (電話[でんわ]・メール対応[たいおう])",
    subtitle: "Ungkapan sopan wajib saat mengangkat telepon kantor, mengirim chat/email izin kerja, dan konfirmasi jadwal di perusahaan Jepang.",
    summary: "Di dunia kerja Jepang, salam pembuka telepon dan email sangat baku. Gunakan template ini agar pesan Anda ke atasan, rekan, atau klien selalu terdengar profesional.",
    items: [
      { jp: "お世[せ]話[わ]に なって おります", read: "osewa ni natte orimasu", id: "Terima kasih atas kerja sama & dukungannya selama ini (pembuka email/telepon resmi)", note: "Wajib ditulis di baris pertama email bisnis atau saat telepon ke klien.", audio: "おせわに なって おります" },
      { jp: "お電話[でんわ] ありがとうございます（〜株式会社[かぶしきがいしゃ]です）", read: "odenwa arigatou gozaimasu (~kabushiki gaisha desu)", id: "Terima kasih telah menelepon (PT ~ di sini)", note: "Di kantor JANGAN menjawab telepon dengan 「もしもし」 — sebutkan nama perusahaan lalu nama Anda.", audio: "おでんわ ありがとうございます" },
      { jp: "少々[しょうしょう] お待[ま]ち ください", read: "shoushou omachi kudasai", id: "Mohon tunggu sebentar (lebih sopan dari ちょっと待[ま]ってください)", note: "Standar saat menyambungkan telepon atau memeriksa data pelanggan.", audio: "しょうしょう おまち ください" },
      { jp: "折[お]り 返[かえ]し お電話[でんわ] いたします", read: "orikaeshi odenwa itashimasu", id: "Saya akan segera menelepon kembali", note: "Dipakai saat yang dicari sedang tidak ada di tempat atau Anda butuh waktu mengecek informasi.", audio: "おりかえし おでんわ いたします" },
      { jp: "申[もう]し 訳[わけ] ございませんが、〜", read: "moushiwake gozaimasen ga, ~", id: "Mohon maaf sebesar-besarnya, tetapi… (pembuka penolakan/kabar buruk)", note: "Contoh: 「申[もう]し訳[わけ]ございませんが、担当者[たんとうしゃ]は 只今[ただいま] 席[せき]を 外[はず]しております」.", audio: "もうしわけ ございませんが" },
      { jp: "承知[しょうち] いたしました", read: "shouchi itashimashita", id: "Baik, saya mengerti / laksanakan (sangat sopan ke atasan/klien)", note: "Hindari 「了解[りょうかい]しました」 ke atasan tinggi; gunakan 承知[しょうち]いたしました atau かしこまりました.", audio: "しょうち いたしました" },
      { jp: "確認[かくにん] いたします", read: "kakunin itashimasu", id: "Akan segera saya periksa / konfirmasi", note: "Bentuk rendah hati (謙譲語[けんじょうご]) dari 確認[かくにん]します.", audio: "かくにん いたします" },
      { jp: "ご連絡[れんらく] ありがとうございます", read: "gorenraku arigatou gozaimasu", id: "Terima kasih atas informasinya / telah menghubungi", note: "Pembuka balasan email atau chat LINE kantor yang sopan dan aman.", audio: "ごれんらく ありがとうございます" },
      { jp: "添付[てんぷ] ファイルを ご確認[かくにん] ください", read: "tenpu fairu o gokakunin kudasai", id: "Mohon periksa file lampiran pada email ini", note: "Setelah kirim email dengan lampiran, selalu pastikan filenya tidak lupa terpasang.", audio: "てんぷファイルを ごかくにん ください" },
      { jp: "体調不良[たいちょうふりょう]で 休[やす]ませて いただけますか / 遅刻[ちこく]しそうです", read: "taichou furyou de yasumasete itadakemasu ka / chikoku shisou desu", id: "Izin tidak masuk karena kurang sehat / Kemungkinan saya akan terlambat", note: "Untuk cuti berbayar, gunakan istilah 有給休暇[ゆうきゅうきゅうか] (disingkat 有給[ゆうきゅう]).", audio: "たいちょうふりょうで やすませて いただけますか。ちこくしそうです" },
      { jp: "日程[にってい]の 調整[ちょうせい]を お願[ねが]い いたします", read: "nittei no chousei o onegai itashimasu", id: "Mohon kerja samanya untuk penyesuaian jadwal", note: "Berguna saat mengatur rapat, interview, atau tukar shift kerja.", audio: "にっていの ちょうせいを おねがい いたします" },
      { jp: "引[ひ]き 続[つづ]き よろしく お願[ねが]い いたします", read: "hikitsuzuki yoroshiku onegai itashimasu", id: "Mohon kerja samanya terus ke depannya (salam penutup email kerja)", note: "Jauh lebih profesional untuk menutup email bisnis dibandingkan バイバイ atau またね.", audio: "ひきつづき よろしく おねがい いたします" }
    ]
  },
  {
    id: "ekstra_kasir_kafe_restoran",
    category: "survive",
    icon: "☕",
    title: "Dialog Praktis Kasir, Kafe & Restoran Lanjutan (レジ・カフェ・飲食店[いんしょくてん])",
    subtitle: "Pertanyaan cepat staf kasir (pajak 10% vs 8%, sendok/sumpit, bayar IC/QR) serta kalimat pesan makan & minta pantangan bahan.",
    summary: "Di Jepang, pajak konsumsi makanan berbeda: makan di tempat (店内[てんない]) = 10%, sedangkan bawa pulang (お持[も]ち帰[かえ]り) = 8%. Kuasai dialog praktis berikut agar transaksi di kafe dan restoran mulus.",
    items: [
      { jp: "店内[てんない]で お召[め]し 上[あ]がりですか / お持[も]ち 帰[かえ]りですか", read: "tennai de omeshiagari desu ka / omochikaeri desu ka", id: "Makan di tempat (pajak 10%) atau bawa pulang / take-out (pajak 8%)?", note: "Jawab singkat: 「店内[てんない]で」 (di sini) atau 「持[も]ち帰[かえ]りで」 (bawa pulang).", audio: "てんないで おめしあがりですか。おもちかえりですか" },
      { jp: "温[あたた]めますか", read: "atatamemasu ka", id: "Apakah makanannya ingin dihangatkan?", note: "Sering ditanyakan di konbini & kafe roti. Jawab: 「はい、お願[ねが]いします」 atau 「大丈夫[だいじょうぶ]です」.", audio: "あたためますか" },
      { jp: "お箸[はし]は 何膳[なんぜん] お付[つ]け しますか / スプーン", read: "ohashi wa nanzen otsuke shimasu ka / supuun", id: "Perlu berapa pasang sumpit? / Sendok", note: "Jawab: 「一膳[いちぜん] お願[ねが]いします」 (1 pasang) atau 「いりません」 (tidak perlu).", audio: "おはしは なんぜん おつけしますか" },
      { jp: "お支払[しはら]い 方法[ほうほう]: 現金[げんきん]・クレジットカード・交通系[こうつうけい]IC・バーコード決済[けっさい]", read: "oshiharai houhou: genkin / kurejitto kaado / koutsuukei IC / baakoodo kessai", id: "Metode bayar: Tunai · Kartu Kredit · Suica/PASMO · QR (PayPay dll.)", note: "Tinggal sebut metodenya: 「Suicaで」 atau 「カードで お願[ねが]いします」.", audio: "げんきん。クレジットカード。こうつうけいアイシー。バーコードけっさい" },
      { jp: "レシートは ご利用[りよう]ですか", read: "reshiito wa goriyou desu ka", id: "Apakah Anda memerlukan struk belanja?", note: "Jawab: 「はい、お願[ねが]いします」 (ambil untuk catat pengeluaran/reimburse) atau 「いりません」.", audio: "レシートは ごりようですか" },
      { jp: "お水[みず]（お冷[ひ]や）を お願[ねが]いします", read: "omizu (ohiya) o onegai shimasu", id: "Minta air putih (di restoran Jepang biasanya gratis)", note: "Di banyak restoran ramen/kafe, air putih sistem ambil sendiri (セルフサービス).", audio: "おみずを おねがいします" },
      { jp: "お会計[かいけい]を お願[ねが]いします", read: "okaikei o onegai shimasu", id: "Minta bon / saya mau bayar", note: "Di Jepang umumnya tidak perlu memberi tip — bayar di kasir dekat pintu keluar dengan membawa kertas nomor meja.", audio: "おかいけいを おねがいします" },
      { jp: "別々[べつべつ]で お願[ねが]いします / 一緒[いっしょ]で", read: "betsubetsu de onegai shimasu / issho de", id: "Bayar pisah masing-masing / Bayar gabung jadi satu", note: "Saat ramai di jam sibuk, sebagian restoran meminta 1 orang bayar dulu baru patungan di luar.", audio: "べつべつで おねがいします。いっしょで" },
      { jp: "食[た]べ放題[ほうだい] / 飲[の]み放題[ほうだい]", read: "tabehoudai / nomihoudai", id: "Makan sepuasnya (All You Can Eat) / Minum sepuasnya (Free Flow)", note: "Selalu periksa batas waktu (通常[つうじょう] 90–120分[ぷん]) dan aturan sisa makanan.", audio: "たべほうだい。のみほうだい" },
      { jp: "アレルギーが あります / 豚肉[ぶたにく]・アルコール抜[ぬ]きで お願[ねが]いします", read: "arerugii ga arimasu / butaniku / arukooru nuki de onegai shimasu", id: "Saya punya alergi / Tolong tanpa daging babi · tanpa alkohol", note: "Akhiran 抜[ぬ]き berarti 'tanpa bahan tersebut'. Selalu tanyakan juga soal kaldu atau bumbu masak.", audio: "アレルギーが あります。ぶたにく、アルコールぬきで おねがいします" },
      { jp: "禁煙席[きんえんせき] / 個室[こしつ]", read: "kin'enseki / koshitsu", id: "Meja bebas rokok / Ruang privat (terpisah)", note: "Staf akan menanyakan jumlah tamu: 「何名様[なんめいさま]ですか」 (Berapa orang?).", audio: "きんえんせき。こしつ" },
      { jp: "おすすめは 何[なん]ですか", read: "osusume wa nan desu ka", id: "Apa menu rekomendasi di sini?", note: "Kalimat sederhana yang sangat membantu saat daftar menu seluruhnya berkanji tanpa foto.", audio: "おすすめは なんですか" }
    ]
  },

  /* ===== BAGIAN 4: JEMBATAN N5 → N4 (IMBUHAN, ANTONIM & ETIKET 内/外) ===== */
  {
    id: "mnn2_imbuhan_awalan_akhiran",
    category: "buku_lampiran",
    icon: "🧩",
    title: "Imbuhan Awalan & Akhiran Pembentuk Kata (接頭辞[せっとうじ]・接尾辞[せつびじ] · Jembatan N5 → N4)",
    subtitle: "8 awalan wajib N5→N4 & 8 akhiran produktif N4 untuk menebak ratusan kata baru secara cepat di Goi & Dokkai.",
    summary: "Begitu hafal imbuhan pembentuk kata, kamu tidak perlu menghafal satu per satu dari nol: 不[ふ]〜 membuat lawan kata negatif, 〜やすい/〜にくい menyatakan mudah/sulit dilakukan, dan 〜代[だい]/〜料[りょう]/〜費[ひ] langsung membedakan jenis biaya.",
    items: [
      { jp: "お〜 / ご〜", read: "o- / go-", id: "Awalan sopan (N5 → N4): お untuk kata asli Jepang, ご untuk serapan Kanji", note: "Contoh: 「お茶[ちゃ]・お名前[なまえ]・お仕事[しごと]」 vs 「ご家族[かぞく]・ご連絡[れんらく]・ご案内[あんない]」. Wajib dipakai saat bicara dengan tamu atau atasan.", audio: "おちゃ。おなまえ。ごかぞく。ごれんらく" },
      { jp: "毎[まい]〜", read: "mai-", id: "Awalan 'setiap …' (N5 → N4): 毎日[まいにち]・毎週[まいしゅう]・毎年[まいとし]", note: "Langsung tempel di depan satuan waktu: 「毎朝[まいあさ] (setiap pagi), 毎月[まいつき] (setiap bulan), 毎回[まいかい] (setiap kali)」.", audio: "まいにち。まいしゅう。まいとし。まいかい" },
      { jp: "大[おお]〜 / 小[こ]〜", read: "oo- / ko-", id: "Awalan ukuran/intensitas: besar/lebat vs kecil/ringan", note: "Contoh: 「大雨[おおあめ] (hujan lebat), 大雪[おおゆき] (salju lebat), 小雨[こさめ] (gerimis), 小包[こづつみ] (paket kecil)」.", audio: "おおあめ。おおゆき。こさめ。こづつみ" },
      { jp: "新[しん]〜 / 再[さい]〜", read: "shin- / sai-", id: "Awalan 'baru' vs 'ulang / kembali' (sering di papan info & paket)", note: "Contoh: 「新幹線[しんかんせん] (kereta baru), 新製品[しんせいひん] (produk baru), 再配達[さいはいたつ] (antar ulang paket), 再確認[さいかくにん] (cek ulang)」.", audio: "しんかんせん。しんせいひん。さいはいたつ。さいかくにん" },
      { jp: "不[ふ]〜", read: "fu-", id: "Awalan 'tidak / kurang' (membentuk lawan kata negatif N4)", note: "Contoh: 「不便[ふべん] (tidak praktis), 不安[ふあん] (cemas), 不合格[ふごうかく] (tidak lulus), 不規則[ふきそく] (tidak teratur)」.", audio: "ふべん。ふあん。ふごうかく。ふきそく" },
      { jp: "無[む]〜", read: "mu-", id: "Awalan 'tanpa / bebas' (sangat sering di rambu, kasir & kontrak)", note: "Contoh: 「無料[むりょう] (gratis), 無理[むり] (mustahil/dipaksakan), 無言[むごん] (tanpa bicara), 無事故[むじこ] (nol kecelakaan)」.", audio: "むりょう。むり。むごん。むじこ" },
      { jp: "未[み]〜 / 非[ひ]〜", read: "mi- / hi-", id: "Awalan 'belum' vs 'bukan / darurat / tidak resmi'", note: "Contoh: 「未経験[みけいけん] (belum berpengalaman · sering di lowongan kerja), 未成年[みせいねん] (di bawah umur), 非常口[ひじょうぐち] (pintu darurat), 非常識[ひじょうしき] (tidak tahu adat)」.", audio: "みけいけん。みせいねん。ひじょうぐち。ひじょうしき" },
      { jp: "最[さい]〜 / 約[やく]〜", read: "sai- / yaku-", id: "Awalan 'paling …' vs 'kira-kira / sekitar' (dokumen & berita)", note: "Contoh: 「最新[さいしん] (terbaru), 最初[さいしょ] (paling awal), 最後[さいご] (terakhir), 約[やく]30分[ぷん] (sekitar 30 menit)」.", audio: "さいしん。さいしょ。さいご。やくさんじゅっぷん" },
      { jp: "〜やすい / 〜にくい", read: "-yasui / -nikui", id: "Akhiran 'mudah di…' / 'sulit di…' (akar kata kerja ＋ やすい・にくい)", note: "Contoh: 「使[つか]いやすい (mudah dipakai), 分[わ]かりやすい (mudah dipahami), 読[よ]みにくい (sulit dibaca), 歩[ある]きにくい (sulit dipakai berjalan)」.", audio: "つかいやすい。わかりやすい。よみにくい。あるきにくい" },
      { jp: "〜すぎる", read: "-sugiru", id: "Akhiran 'terlalu … / berlebihan' (akar kerja & kata sifat tanpa い/な)", note: "Contoh: 「食[た]べすぎる (makan terlalu banyak), 高[たか]すぎる (terlalu mahal), 静[しず]かすぎる (terlalu sepi)」. Jebakan: いい → よすぎる.", audio: "たべすぎる。たかすぎる。しずかすぎる。よすぎる" },
      { jp: "〜方[かた]", read: "-kata", id: "Akhiran 'cara melakukan …' (akar kata kerja ＋ 方[かた])", note: "Contoh: 「読[よ]み方[かた] (cara baca), 書[か]き方[かた] (cara tulis), 使[つか]い方[かた] (cara pakai), 乗[の]り方[かた] (cara naik)」.", audio: "よみかた。かきかた。つかいかた。のりかた" },
      { jp: "〜中[ちゅう] / 〜中[じゅう]", read: "-chuu / -juu", id: "Akhiran 'sedang …' (ちゅう) vs 'seluruh / sepanjang …' (じゅう)", note: "Bandingkan bacaannya! 「会議中[かいぎちゅう] (sedang rapat), 準備中[じゅんびちゅう] (sedang persiapan)」 vs 「世界中[せかいじゅう] (seluruh dunia), 一日中[いちにちじゅう] (sepanjang hari)」.", audio: "かいぎちゅう。じゅんびちゅう。せかいじゅう。いちにちじゅう" },
      { jp: "〜的[てき]", read: "-teki", id: "Akhiran 'bersifat / secara …' (mengubah kata benda menjadi sifat-な)", note: "Contoh: 「日本的[にほんてき]な (khas Jepang), 具体的[ぐたいてき]な (konkret), 国際的[こくさいてき]な (internasional), 積極的[せっきょくてき]な (aktif)」.", audio: "にほんてき。ぐたいてき。こくさいてき。せっきょくてき" },
      { jp: "〜目[め]", read: "-me", id: "Akhiran urutan ke-… (pada bilangan/satuan · N4 Dokkai)", note: "Contoh: 「2つ目[め] (yang ke-2), 3回[かい]目[め] (kali ke-3), 左[ひだり]から 2番[ばん]目[め] (nomor 2 dari kiri)」.", audio: "ふたつめ。さんかいめ。にばんめ" },
      { jp: "〜者[しゃ] / 〜家[か] / 〜員[いん]", read: "-sha / -ka / -in", id: "Akhiran pelaku: orang terkait / ahli atau seniman / anggota staf", note: "Contoh: 「運転者[うんてんしゃ] (pengemudi), 参加者[さんかしゃ] (peserta), 専門[せんもん]家[か] (pakar), 会社員[かいしゃいん] (karyawan), 駅員[えきいん] (petugas stasiun)」.", audio: "うんてんしゃ。さんかしゃ。せんもんか。かいしゃいん。えきいん" },
      { jp: "〜代[だい] / 〜料[りょう] / 〜費[ひ]", read: "-dai / -ryou / -hi", id: "Akhiran biaya: tagihan/ganti barang · tarif jasa/sewa · anggaran/ongkos", note: "Contoh: 「電気代[でんきだい]・食事代[しょくじだい]」 (tagihan/bayar barang), 「入場料[にゅうじょうりょう]・送料[そうりょう]」 (tiket/ongkir), 「交通費[こうつうひ]・生活費[せいかつひ]」 (ongkos transport/biaya hidup).", audio: "でんきだい。にゅうじょうりょう。そうりょう。こうつうひ" }
    ]
  },
  {
    id: "mnn2_antonim_n4",
    category: "buku_lampiran",
    icon: "🔁",
    title: "Lawan Kata Wajib N4 (対義語[たいぎご] · Kata Kerja & Kata Sifat)",
    subtitle: "14 pasangan antonim paling sering muncul di soal Goi, Choukai, & parafrasa bacaan Dokkai JLPT N4.",
    summary: "Sambungan langsung dari daftar lawan kata sifat N5: di N4, lawan kata juga didominasi pasangan kata kerja perubahan, istilah bisnis/rapat, dan kanji berlawanan (出[で]↔入[い], 合[ごう]↔不合[ふごう], 増[ふ]↔減[へ]).",
    items: [
      { jp: "増[ふ]える ↔ 減[へ]る", read: "fueru ↔ heru", id: "Bertambah / meningkat ↔ Berkurang / menurun", note: "Otomatis (自動詞[じどうし]) pakai が. Contoh: 「人口[じんこう]が 増[ふ]える」 vs 「残業[ざんぎょう]が 減[へ]る」.", audio: "ふえる。へる" },
      { jp: "続[つづ]く ↔ 終[お]わる", read: "tsuzuku ↔ owaru", id: "Berlanjut / berlangsung terus ↔ Berakhir / selesai", note: "Contoh: 「雨[あめ]が 3日[みっか] 続[つづ]いた」 (Hujan berlanjut 3 hari) vs 「会議[かいぎ]が 終[お]わった」.", audio: "つづく。おわる" },
      { jp: "集[あつ]まる ↔ 別[わか]れる", read: "atsumaru ↔ wakareru", id: "Berkumpul ↔ Berpisah", note: "Contoh: 「駅前[えきまえ]に 集[あつ]まる」 vs 「駅[えき]で 友[とも]だちと 別[わか]れる」.", audio: "あつまる。わかれる" },
      { jp: "開[ひら]く ↔ 閉[と]じる", read: "hiraku ↔ tojiru", id: "Membuka (buku/acara/pintu lebar) ↔ Menutup (buku/mata/acara)", note: "Juga dipakai sebagai pasangan untuk membuka/menutup rapat dan teks: 「本[ほん]を 開[ひら]く・閉[と]じる」.", audio: "ひらく。とじる" },
      { jp: "輸出[ゆしゅつ] ↔ 輸入[ゆにゅう]", read: "yushutsu ↔ yunyuu", id: "Ekspor (kirim keluar negeri) ↔ Impor (masuk dari luar negeri)", note: "Ingat arah kanji: 出[しゅつ] = keluar, 入[にゅう] = masuk. Sangat sering muncul di bacaan berita & ekonomi N4.", audio: "ゆしゅつ。ゆにゅう" },
      { jp: "合格[ごうかく] ↔ 不合格[ふごうかく]", read: "goukaku ↔ fugoukaku", id: "Lulus (ujian/seleksi) ↔ Tidak lulus / gagal", note: "Memakai awalan 不[ふ]〜. Contoh: 「JLPTに 合格[ごうかく]しました」.", audio: "ごうかく。ふごうかく" },
      { jp: "賛成[さんせい] ↔ 反対[はんたい]", read: "sansei ↔ hantai", id: "Setuju / mendukung ↔ Menolak / menentang (juga: arah berlawanan)", note: "Pakai partikel に: 「その 意見[いけん]に 賛成[さんせい]です／反対[はんたい]です」.", audio: "さんせい。はんたい" },
      { jp: "安全[あんぜん] ↔ 危険[きけん]", read: "anzen ↔ kiken", id: "Aman (kata sifat-な) ↔ Berbahaya (kata sifat-な)", note: "Wajib terbaca di rambu pabrik dan keselamatan kerja: 「危険[きけん]！ 触[さわ]るな」.", audio: "あんぜん。きけん" },
      { jp: "簡単[かんたん] ↔ 複雑[ふくざつ]", read: "kantan ↔ fukuzatsu", id: "Sederhana / mudah ↔ Rumit / kompleks", note: "Keduanya kata sifat-な. Contoh: 「ルールは 簡単[かんたん]です」 vs 「手続[てつづ]きが 複雑[ふくざつ]です」.", audio: "かんたん。ふくざつ" },
      { jp: "成功[せいこう] ↔ 失敗[しっぱい]", read: "seikou ↔ shippai", id: "Berhasil / sukses ↔ Gagal", note: "Contoh: 「実験[じっけん]に 成功[せいこう]する」 vs 「試験[しけん]に 失敗[しっぱい]する」.", audio: "せいこう。しっぱい" },
      { jp: "出席[しゅっせき] ↔ 欠席[けっせき]", read: "shusseki ↔ kesseki", id: "Hadir (rapat/kelas) ↔ Absen / tidak hadir", note: "Contoh: 「会議[かいぎ]に 出席[しゅっせき]します」 vs 「風邪[かぜ]で 欠席[けっせき]します」.", audio: "しゅっせき。けっせき" },
      { jp: "開始[かいし] ↔ 中止[ちゅうし]", read: "kaishi ↔ chuushi", id: "Mulai (resmi) ↔ Dibatalkan / dihentikan", note: "Lazim di pengumuman kereta & acara: 「雨[あめ]のため 大会[たいかい]は 中止[ちゅうし]です」.", audio: "かいし。ちゅうし" },
      { jp: "硬[かた]い ↔ 柔[やわ]らかい", read: "katai ↔ yawarakai", id: "Keras / kaku ↔ Lunak / empuk / lembut", note: "Sering muncul saat mengulas makanan atau bahan kerja: 「この パンは 柔[やわ]らかい」.", audio: "かたい。やわらかい" },
      { jp: "浅[あさ]い ↔ 深[ふか]い", read: "asai ↔ fukai", id: "Dangkal ↔ Dalam (air, luka, maupun pemahaman)", note: "Contoh: 「この 川[かわ]は 浅[あさ]い」 vs 「この 池[いけ]は 深[ふか]い」.", audio: "あさい。ふかい" }
    ]
  },
  {
    id: "ekstra_uchi_soto_panggilan_kerja",
    category: "komunikasi",
    icon: "🏢",
    title: "Etiket Panggilan 内[うち] (Dalam) vs 外[そと] (Luar) di Dunia Kerja & Bisnis",
    subtitle: "Sambungan etika keluarga & profesi N5 ke lingkungan kerja Jepang: kapan lepas さん, kapan pakai 弊社[へいしゃ] vs 御社[おんしゃ], serta cara menyebut atasan di depan klien.",
    summary: "Aturan emas masyarakat Jepang adalah 内[うち] (lingkaran dalam: diri sendiri, keluarga, perusahaan sendiri) direndahkan, sedangkan 外[そと] (lingkaran luar: klien, tamu, perusahaan lain) ditinggikan. Kesalahan menyebut 「部長[ぶちょう]さん」 atau memakai さん untuk atasan sendiri di telepon klien langsung terdengar belum terlatih.",
    items: [
      { jp: "内[うち]（身内[みうち]） vs 外[そと]（社外[しゃがい]）", read: "uchi (miuchi) vs soto (shagai)", id: "Lingkaran dalam (saya, keluarga, rekan sekantor) vs Lingkaran luar (klien, tamu)", note: "Prinsip inti: di depan 外[そと], semua anggota 内[うち] (termasuk direktur sendiri!) dihitung satu kubu denganmu sehingga direndahkan memakai 謙譲語[けんじょうご].", audio: "うち。そと" },
      { jp: "弊社[へいしゃ] / 当社[とうしゃ] vs 御社[おんしゃ] / 貴社[きしゃ]", read: "heisha / tousha vs onsha / kisha", id: "Perusahaan kami (rendah hati) vs Perusahaan Anda (hormat)", note: "Lisan/wawancara: 「弊社[へいしゃ] (kami)」 & 「御社[おんしゃ] (Anda)」. Tulisan/email: 「当社[とうしゃ] (kami)」 & 「貴社[きしゃ] (Anda)」.", audio: "へいしゃ。とうしゃ。おんしゃ。きしゃ" },
      { jp: "社外[しゃがい]では 呼[よ]び捨[す]て: 田中[たなか]は / 部長[ぶちょう]の 佐藤[さとう]は", read: "shagai dewa yobisute: Tanaka wa / buchou no Satou wa", id: "Saat bicara dengan klien, LEPAS さん dari nama rekan maupun atasan sendiri", note: "Salah: 「山田[やまだ]さんは もう 帰[かえ]りました」 ke klien. Benar: 「山田[やまだ]は もう 帰[かえ]りました (atau 帰宅[きたく]いたしました)」.", audio: "たなかは。ぶちょうの さとうは" },
      { jp: "部長[ぶちょう]・課長[かちょう]・社長[しゃちょう]（さん 禁止[きんし]！）", read: "buchou / kachou / shachou (san kinshi!)", id: "Di dalam kantor panggil dengan jabatan saja — JANGAN tambah さん", note: "Salah: 「部長[ぶちょう]さん・社長[しゃちょう]さん」. Benar: 「部長[ぶちょう]・社長[しゃちょう]」 atau 「佐藤[さとう]部長[ぶちょう]」.", audio: "ぶちょう。かちょう。しゃちょう" },
      { jp: "先輩[せんぱい] / 後輩[こうはい] / 同僚[どうりょう]", read: "senpai / kouhai / douryou", id: "Senior / junior / rekan kerja sejawat", note: "Jika kamu baru masuk, ikuti cara panggilan senior: 「[Nama]先輩[せんぱい]」 atau 「[Nama]さん」 (lebih aman di perusahaan formal).", audio: "せんぱい。こうはい。どうりょう" },
      { jp: "お客様[きゃくさま] / 取引先[とりひきさき]", read: "okyakusama / torihikisaki", id: "Pelanggan / tamu & perusahaan mitra/klien", note: "Untuk orang dari perusahaan luar, selalu panggil 「[Perusahaan]の [Nama]様[さま]」.", audio: "おきゃくさま。とりひきさき" },
      { jp: "家族[かぞく]（母[はは]・父[ちち]・妻[つま]・夫[おっと]） vs お宅[たく]の（お母[かあ]さん・ご主人[しゅじん]）", read: "kazoku (haha/chichi/tsuma/otto) vs otaku no (okaasan/goshujin)", id: "Keluarga sendiri (内[うち]) vs Keluarga orang lain (外[そと]) — lanjutan N5", note: "Sama persis di dunia kerja: 「うちの 社長[しゃちょう]」 (direktur kami) vs 「そちらの 社長様[しゃちょうさま]」 (direktur Anda).", audio: "はは。ちち。おかあさん。ごしゅじん" },
      { jp: "私[わたし]ども / こちら vs そちら様[さま] / 先方[せんぽう]", read: "watashidomo / kochira vs sochirasama / senpou", id: "Kami (pihak perusahaan, sangat hormat) vs Pihak sana / pihak klien", note: "Contoh: 「先方[せんぽう]から 連絡[れんらく]が ありました」 (Ada kabar dari pihak klien).", audio: "わたしども。こちら。そちらさま。せんぽう" },
      { jp: "〜様[さま] / 〜さん / 〜殿[どの]", read: "-sama / -san / -dono", id: "Sapaan paling hormat (klien/surat) / standar / surat resmi/administrasi", note: "Di email bisnis ke luar perusahaan selalu pakai 「[Nama]様[さま]」, sedangkan untuk sesama rekan internal cukup 「[Nama]さん」.", audio: "さま。さん。どの" },
      { jp: "電話[でんわ]の 実例[じつれい]: 「申[もう]し訳[わけ]ございません、佐藤[さとう]は 只今[ただいま] 席[せき]を 外[はず]しております」", read: "moushiwake gozaimasen, Satou wa tadaima seki o hazushite orimasu", id: "Contoh sempurna aturan 内[うち]／外[そと] saat menerima telepon klien", note: "Perhatikan 3 unsur sekaligus: lepas さん (佐藤[さとう]は), gunakan おります (謙譲語[けんじょうご]), dan buka dengan 申[もう]し訳[わけ]ございません.", audio: "もうしわけございません、さとうは ただいま せきを はずしております" }
    ]
  },
  {
    id: "mnn2_adverbia_berpasangan_waktu",
    category: "buku_lampiran",
    icon: "🎯",
    title: "Adverbia Berpasangan (呼応[こおう]の 副詞[ふくし]) & Nuansa Waktu N4",
    subtitle: "10 adverbia wajib-gandeng ekornya (bonus poin JLPT N4!) + 4 pembeda nuansa waktu yang sering menjebak di Goi & Dokkai.",
    summary: "Banyak soal Bunpou N4 bisa ditebak langsung hanya dari pasangan kata keterangan di depan dan ekor kalimat di belakang: ぜんぜん wajib negatif (〜ない), きっと wajib dugaan kuat (〜はず／だろう), ぜひ wajib keinginan/permintaan (〜たい／〜てください).",
    items: [
      { jp: "ぜんぜん 〜 ない / まったく 〜 ない", read: "zenzen ~ nai / mattaku ~ nai", id: "Sama sekali tidak … (pasangan wajib bentuk negatif)", note: "Jebakan: tidak boleh diikuti positif baku. Contoh: 「昨日[きのう]は ぜんぜん 寝[ね]られませんでした」 (Kemarin sama sekali tidak bisa tidur).", audio: "ぜんぜん ない。まったく ない" },
      { jp: "あまり 〜 ない / ほとんど 〜 ない", read: "amari ~ nai / hotondo ~ nai", id: "Tidak terlalu / jarang … · Hampir tidak … (pasangan negatif)", note: "Contoh: 「最近[さいきん] あまり 運動[うんどう]して いません」 / 「お金[かね]が ほとんど ありません」.", audio: "あまり ない。ほとんど ない" },
      { jp: "なかなか 〜 ない", read: "nakanaka ~ nai", id: "Tidak kunjung / sulit sekali tercapai (nuansa sudah berusaha/menunggu)", note: "Sangat sering di JLPT N4! Contoh: 「電車[でんしゃ]が なかなか 来[き]ません」 (Keretanya tidak kunjung datang).", audio: "なかなか ない" },
      { jp: "めったに 〜 ない", read: "mettani ~ nai", id: "Jarang sekali (hampir tidak pernah terjadi dalam setahun)", note: "Lebih jarang daripada あまり〜ない. Contoh: 「父[ちち]は めったに 怒[おこ]りません」 (Ayah saya jarang sekali marah).", audio: "めったに ない" },
      { jp: "きっと 〜 はずだ / だろう", read: "kitto ~ hazu da / darou", id: "Pasti / saya yakin … (dugaan kuat berdasarkan keyakinan/logika)", note: "Contoh: 「毎日[まいにち] 勉強[べんきょう]したから、きっと 合格[ごうかく]するはずです」 (Karena belajar tiap hari, pasti lulus).", audio: "きっと はずだ。きっと だろう" },
      { jp: "たぶん 〜 だろう / と思[おも]う", read: "tabun ~ darou / to omou", id: "Mungkin / barangkali … (tingkat keyakinan sedang sekitar 70%)", note: "Contoh: 「明日[あした]は たぶん 雨[あめ]が 降[ふ]るでしょう」 (Besok mungkin akan turun hujan).", audio: "たぶん だろう。たぶん とおもう" },
      { jp: "もしかしたら 〜 かもしれない", read: "moshikashitara ~ kamo shirenai", id: "Jangan-jangan / barangkali saja … (kemungkinan kecil sekitar 30–50%)", note: "Pasangan klasik soal ujian! Contoh: 「もしかしたら 遅刻[ちこく]するかもしれません」 (Jangan-jangan saya akan terlambat).", audio: "もしかしたら かもしれない" },
      { jp: "ぜひ 〜 たい / 〜てください", read: "zehi ~ tai / -te kudasai", id: "Sangat ingin / pastikan … (harapan kuat atau undangan hangat)", note: "Jebakan: tidak dipakai dengan kalimat fakta lampau. Contoh: 「ぜひ 日本[にほん]へ 行[い]きたいです」 / 「ぜひ 来[き]てください」.", audio: "ぜひ たい。ぜひ てください" },
      { jp: "せっかく 〜 のに", read: "sekkaku ~ noni", id: "Sayang sekali, padahal sudah susah payah …", note: "Mengekspresikan usaha yang terbuang. Contoh: 「せっかく 作[つく]ったのに、誰[だれ]も 食[た]べなかった」 (Padahal sudah susah payah dibuat, tak ada yang makan).", audio: "せっかく のに" },
      { jp: "まるで 〜 ようだ / みたいだ", read: "marude ~ you da / mitai da", id: "Seolah-olah / persis seperti … (perumpamaan visual/suasana)", note: "Contoh: 「この 部屋[へや]は まるで ホテルの ようです」 (Kamar ini persis seperti hotel).", audio: "まるで ようだ。まるで みたいだ" },
      { jp: "もう 〜 た vs まだ 〜 ていない", read: "mou ~ ta vs mada ~ te inai", id: "Sudah selesai … vs Belum … (ingat pasangan negatif untuk まだ!)", note: "Jebakan klasik: 「もう 昼[ひる]ごはんを 食[た]べましたか」 → jawab negatif: 「いいえ、まだ 食[た]べていません」 (bukan 食[た]べませんでした).", audio: "もう た。まだ ていない" },
      { jp: "さっき / たった今[いま] / これから", read: "sakki / tatta ima / korekara", id: "Tadi (beberapa saat lalu) · Baru saja detik ini · Mulai sekarang", note: "Pasangkan dengan waktu yang tepat: たった今[いま] sangat cocok dengan 〜たばかりです. Contoh: 「たった今[いま] 着[つ]いたばかりです」.", audio: "さっき。たったいま。これから" },
      { jp: "そろそろ / もうすぐ", read: "sorosoro / mousugu", id: "Sudah waktunya (aksi kita) vs Sebentar lagi (peristiwa akan terjadi)", note: "Bedakan! 「そろそろ 帰[かえ]ります」 (Sudah waktunya saya pulang) vs 「もうすぐ 電車[でんしゃ]が 来[き]ます」 (Sebentar lagi kereta datang).", audio: "そろそろ。もうすぐ" },
      { jp: "ずっと / しばらく", read: "zutto / shibaraku", id: "Terus-menerus / jauh lebih … vs Untuk sementara waktu", note: "Contoh: 「ずっと 日本[にほん]に 住[す]みたいです」 (Ingin terus tinggal di Jepang) vs 「しばらく お待[ま]ちください」 (Mohon tunggu sebentar/sementara).", audio: "ずっと。しばらく" }
    ]
  },
  {
    id: "ekstra_singkatan_lisan_kasual",
    category: "komunikasi",
    icon: "💬",
    title: "Singkatan Lisan & Bentuk Kasual Nyata (口語縮約[こうごしゅくやく] · Choukai & Irodori)",
    subtitle: "12 singkatan percakapan asli orang Jepang yang tidak tertulis di tabel buku tetapi selalu muncul di Choukai, Irodori A2, & dunia kerja.",
    summary: "Banyak pelajar paham versi buku (〜ています, 〜てしまいます, 〜なければ), tetapi bingung saat mendengarnya diucapkan cepat menjadi 〜てる, 〜ちゃう, atau 〜なきゃ. Kuasai 12 bentuk lisan berikut agar telinga langsung nyambung.",
    items: [
      { jp: "〜てる / 〜てた（← 〜ている / 〜ていた）", read: "-teru / -teta", id: "Sedang / masih … (huruf い hilang di tengah)", note: "Paling sering terdengar! Contoh: 「今[いま] 何[なに] してる？」 (Lagi ngapain?) · 「昨日[きのう]も 雨[あめ] 降[ふ]ってた」.", audio: "てる。てた。なにしてる" },
      { jp: "〜とく / 〜どく（← 〜ておく / 〜でおく）", read: "-toku / -doku", id: "Menyiapkan lebih dulu / membiarkan begitu", note: "Bentuk でおく berubah jadi 〜どく (飲[の]んどく). Contoh: 「買[か]っとくね」 (Nanti kubeliin duluan ya) · 「メモしとく」.", audio: "とく。どく。かっとくね" },
      { jp: "〜ちゃう / 〜じゃう（← 〜てしまう / 〜でしまう）", read: "-chau / -jau", id: "Telanjur / habis tuntas / nggak sengaja …", note: "てしまう → ちゃう, でしまう → じゃう. Contoh: 「全部[ぜんぶ] 食[た]べちゃった！」 (Habis kumakan semua!) · 「遅[おく]れちゃう」.", audio: "ちゃう。じゃう。たべちゃった" },
      { jp: "〜なきゃ / 〜なくちゃ（← 〜なければ / 〜なくては）", read: "-nakya / -nakucha", id: "Harus … (sering tanpa ekor いけない karena sudah dipahami)", note: "Contoh: 「もう 行[い]かなきゃ！」 (Sudah harus pergi nih!) · 「早[はや]く 寝[ね]なくちゃ」.", audio: "なきゃ。なくちゃ。いかなきゃ" },
      { jp: "〜じゃ / 〜じゃない（← 〜では / 〜ではない）", read: "-ja / -janai", id: "Kalau begitu / bukan … (〜じゃん = kan? di bahasa akrab)", note: "Contoh: 「これ、高[たか]くない？ いいじゃん」 (Bukannya ini mahal? Bagus kok!). Hindari 〜じゃん saat bicara formal.", audio: "じゃ。じゃない。いいじゃん" },
      { jp: "〜って（← 〜と / 〜という / 〜というのは）", read: "-tte", id: "Katanya … / maksudnya … / yang namanya …", note: "Sangat serbaguna di lisan! Contoh: 「田中[たなか]さん、明日[あした] 休[やす]みだって」 (Katanya Pak Tanaka besok libur).", audio: "って。やすみだって" },
      { jp: "〜んだ / 〜んです（← 〜のだ / 〜のです）", read: "-nda / -ndesu", id: "Sebenarnya / soalnya … (menjelaskan alasan atau minta klarifikasi)", note: "Contoh: 「どうして 遅[おく]れたの？ — バスが 来[こ]なかったんだ」 (Kenapa telat? Soalnya busnya nggak datang).", audio: "んだ。んです。こなかったんだ" },
      { jp: "〜かな / 〜かしら", read: "-kana / -kashira", id: "Kira-kira … nggak ya? (gumam bertanya pada diri sendiri)", note: "〜かな dipakai semua gender; 〜かしら bernuansa lembut/wanita. Contoh: 「明日[あした]、晴[は]れるかな」.", audio: "かな。かしら。はれるかな" },
      { jp: "〜っけ", read: "-kke", id: "… ya? (mencoba mengingat ulang hal yang pernah diketahui)", note: "Contoh: 「会議[かいぎ]、何時[なんじ]からだったっけ？」 (Rapatnya mulai jam berapa ya tadi?).", audio: "っけ。なんじからだったっけ" },
      { jp: "〜の？（← 〜のですか？）", read: "-no?", id: "… ya? / memangnya …? (intonasi naik; nada akrab-lembut)", note: "Hindari pada atasan langsung! Contoh: 「もう 帰[かえ]るの？」 (Sudah mau pulang?).", audio: "もう かえるの" },
      { jp: "〜みたい（← 〜のよう）", read: "-mitai", id: "Kelihatannya / seperti … (versi lisan alami dari よう)", note: "Tanpa partikel の setelah kata benda! Contoh: 「風邪[かぜ]みたいだね」 (Kayaknya masuk angin ya).", audio: "みたい。かぜみたいだね" },
      { jp: "〜もん / 〜もの（← 〜からだ）", read: "-mon / -mono", id: "Habisnya / soalnya … (nada alasan akrab / manja ke teman dekat)", note: "Jangan pernah dipakai dalam wawancara atau rapat! Contoh: 「だって、忙[いそが]しかったんだもん」 (Habisnya aku sibuk banget).", audio: "もん。いそがしかったんだもん" }
    ]
  },
  {
    id: "mnn2_sinonim_nuansa_n4",
    category: "buku_lampiran",
    icon: "🔁",
    title: "Sinonim & Nuansa Kata N4 (類義語[るいぎご])",
    subtitle: "Pasangan kata bermakna mirip (adverbia, kata kerja & sifat) + beda pemakaiannya di JLPT N4",
    summary: "Menguasai sinonim (類義語[るいぎご]) sangat penting untuk soal JLPT N4 tipe paraphrase (言[い]い換[か]え), bacaan Dokkai, dan memilih kata paling alami di percakapan kerja. Perhatikan perbedaan nuansa, objek, dan tingkat kesopanannya.",
    items: [
      { jp: "きっと ≒ 必[かなら]ず", read: "kitto ≈ kanarazu", id: "Pasti (dugaan kuat pembicara vs kepastian mutlak / aturan)", note: "きっと dipakai untuk keyakinan pribadi (「きっと 受[う]かるよ」); 必[かなら]ず untuk aturan atau janji tanpa pengecualian (「必[かなら]ず 守[まも]ってください」).", audio: "きっと。かならず" },
      { jp: "たぶん ≒ たしか", read: "tabun ≈ tashika", id: "Mungkin (perkiraan ~70%) vs Seingatku / kalau tidak salah", note: "たぶん memperkirakan masa depan/kondisi (「たぶん 雨[あめ]でしょう」); たしか menggali ingatan lampau (「たしか 明日[あした]は 休[やす]みです」).", audio: "たぶん。たしか" },
      { jp: "すぐ ≒ もうすぐ", read: "sugu ≈ mousugu", id: "Segera (aksi sekarang) vs Sebentar lagi (peristiwa alami)", note: "すぐ cocok untuk perintah/aksi langsung (「すぐ 来[き]てください」); もうすぐ untuk kejadian yang makin dekat waktunya (「もうすぐ 春[はる]です」).", audio: "すぐ。もうすぐ" },
      { jp: "やっと ≒ ようやく", read: "yatto ≈ youyaku", id: "Akhirnya (setelah usaha/penantian panjang)", note: "Keduanya bernuansa lega! やっと lebih lisan & santai dalam obrolan; ようやく lebih rapi/formal untuk laporan atau tulisan.", audio: "やっと。ようやく" },
      { jp: "ちょうど ≒ ぴったり", read: "choudo ≈ pittari", id: "Pas tepat (waktu/jumlah) vs Pas cocok sekali (ukuran/jadwal/suasana)", note: "ちょうど untuk angka/jam genap (「ちょうど 1000円[えん]」); ぴったり menekankan kecocokan penuh (「サイズが ぴったりだ」).", audio: "ちょうど。ぴったり" },
      { jp: "とても ≒ ずいぶん", read: "totemo ≈ zuibun", id: "Sangat (netral) vs Cukup / jauh lebih dari perkiraan", note: "とても netral untuk semua kata sifat. ずいぶん sering memuat rasa kaget karena melebihi dugaan (「ずいぶん 暑[あつ]くなりましたね」).", audio: "とても。ずいぶん" },
      { jp: "調[しら]べる ≒ 探[さが]す", read: "shiraberu ≈ sagasu", id: "Memeriksa / mencari info-data vs Mencari barang/orang yang hilang", note: "辞書[じしょ]で 調[しら]べる (mengecek arti di kamus), sedangkan かぎを 探[さが]す (mencari kunci yang hilang).", audio: "しらべる。さがす" },
      { jp: "直[なお]す ≒ 治[なお]す", read: "naosu ≈ naosu", id: "Memperbaiki barang/tulisan vs Menyembuhkan penyakit/luka", note: "Cara baca sama (なおす), tapi hurufnya beda! 直[なお]す untuk mesin/kesalahan (「故障[こしょう]を 直[なお]す」); 治[なお]す untuk badan (「病気[びょうき]を 治[なお]す」).", audio: "なおす。なおす" },
      { jp: "終[お]わる ≒ 済[す]む", read: "owaru ≈ sumu", id: "Selesai (waktu/acara) vs Beres / tuntas (urusan & kewajiban)", note: "授業[じゅぎょう]が 終[お]わる (pelajaran selesai sesuai jadwal); 支払[しはら]いが 済[す]む (pembayaran sudah beres tuntas).", audio: "おわる。すむ" },
      { jp: "言[い]う ≒ 話[はな]す ≒ 伝[つた]える", read: "iu ≈ hanasu ≈ tsutaeru", id: "Mengucapkan kutipan vs Berbicara/bercerita vs Menyampaikan pesan", note: "言[い]う fokus pada isi ucapan; 話[はな]す fokus pada interaksi/bahasa; 伝[つた]える meneruskan info ke pihak ketiga (「田中[たなか]さんに 伝[つた]えてください」).", audio: "いう。はなす。つたえる" },
      { jp: "聞[き]く ≒ 尋[たず]ねる", read: "kiku ≈ tazuneru", id: "Mendengar / bertanya umum vs Bertanya sopan", note: "聞[き]く sangat fleksibel (dengar musik maupun bertanya). 尋[たず]ねる khusus untuk bertanya secara lebih sopan, misalnya menanyakan jalan atau alamat.", audio: "きく。たずねる" },
      { jp: "分[わ]かる ≒ 知[し]る", read: "wakaru ≈ shiru", id: "Paham / mengerti maknanya vs Mengetahui info/fakta/kenal orang", note: "Bedakan bentuk negatifnya! 「分[わ]かりません」 (tidak mengerti) vs 「知[し]りません」 (tidak tahu info itu; jangan katakan 知[し]っていません untuk orang baru dikenal).", audio: "わかる。しる" },
      { jp: "変[か]える ≒ 代[か]える ≒ 換[か]える", read: "kaeru ≈ kaeru ≈ kaeru", id: "Mengubah sifat/rencana vs Menggantikan peran vs Menukar uang/barang", note: "Tiga kanji penting N4 berbunyi かえる: 予定[よてい]を 変[か]える (ubah jadwal), 担当[たんとう]を 代[か]える (ganti petugas), 円[えん]を 換[か]える (tukar mata uang).", audio: "かえる。かえる。かえる" },
      { jp: "見[み]る ≒ 確[たし]かめる", read: "miru ≈ tashikameru", id: "Melihat umum vs Mengecek / memastikan kebenaran", note: "見[み]る cukup mengamati dengan mata; 確[たし]かめる mengecek ulang agar yakin tidak ada salah (「メールの 内容[ないよう]を 確[たし]かめる」).", audio: "みる。たしかめる" }
    ]
  }
];
window.MNN_N4_REFERENSI = window.MNN_N4_REFERENCES;
