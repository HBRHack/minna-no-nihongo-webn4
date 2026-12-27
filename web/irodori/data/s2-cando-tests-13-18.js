/* Irodori A2 Shokyuu 2 — Bank Uji Can-do Gelombang 3 (Bab 13–18 / 24 Can-do × 5 = 120 soal)
 * Aturan ketat:
 * - Seluruh field tampilan (instruction, scenario, prompt, answer, options, explain): 0 bare kanji (漢字[かな]).
 * - Field accepted: hanya kana murni & kanji polos TANPA kurung siku [].
 * - Field audio: 100% kana murni (tanpa kanji, tanpa [], tanpa ASCII/angka).
 */
(function (root) {
  "use strict";
  const T = ((root.MNN_IRODORI_A2_CANDO_TESTS = root.MNN_IRODORI_A2_CANDO_TESTS || { s1: {}, s2: {} }).s2 = root.MNN_IRODORI_A2_CANDO_TESTS.s2 || {});

  const tests = {
    // ── Bab 13 (Can-do 55–59) ────────────────────────────────────────────────
    "55": {
      candoNo: "55",
      lesson: 13,
      items: [
        {
          id: "s2-c55-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan isi ruang pameran yang sedang ditampilkan.",
          scenario: "Saat memandu teman baru di pusat budaya kota, kamu menunjuk panel sejarah dan benda koleksi di ruang pameran.",
          prompt: "Sampaikan: \"Berbagai materi dipamerkan di sini.\"",
          accepted: [
            "いろいろな しりょうが てんじしてあります",
            "いろいろなしりょうがてんじしてあります",
            "いろいろな資料が展示してあります",
            "いろいろな 資料が 展示してあります",
            "色々なしりょうがてんじしてあります",
            "色々な資料が展示してあります",
            "いろいろな資料が展示されています",
            "いろいろなしりょうがてんじされています"
          ],
          answer: "いろいろな 資料[しりょう]が 展示[てんじ]してあります",
          answerRomaji: "Iroiro na shiryou ga tenji shite arimasu",
          explain: "Pola V-てあります dipakai untuk menyatakan keadaan hasil tindakan yang sengaja dipersiapkan di suatu fasilitas, seperti 展示[てんじ]してあります (dipamerkan)."
        },
        {
          id: "s2-c55-b",
          type: "audio-choice",
          instruction: "Dengarkan panduan fasilitas di pusat komunitas kota, lalu pilih pernyataan yang benar.",
          scenario: "Staf menjelaskan fungsi ruangan di lantai dua kepada peserta orientasi warga baru.",
          prompt: "Apa yang tersedia di lantai dua fasilitas tersebut?",
          audio: "にかいには、むりょうでつかえるわいふぁいと、べんきょうすぺーすがあります。おんらいんでせきをよやくすることもできます。",
          options: [
            "Kolam renang umum yang harus dibayar tunai",
            "Wi-Fi gratis dan ruang belajar yang kursinya bisa dipesan online",
            "Kantor pos dan layanan pengiriman paket luar negeri",
            "Kantin khusus karyawan kota yang tutup setiap akhir pekan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "無料[むりょう]で使[つか]える berarti bisa dipakai gratis, dan オンラインで席[せき]を予約[よやく]することもできます berarti kursinya juga bisa dipesan secara daring."
        },
        {
          id: "s2-c55-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan apa yang bisa dilakukan di ruang aula.",
          scenario: "Kamu sedang diajak berkeliling gedung pertemuan warga dan ingin tahu apakah aula boleh dipakai untuk latihan menari.",
          prompt: "Tanyakan: \"Di sini bisa melakukan apa?\"",
          accepted: [
            "ここではなにができますか",
            "ここでは なにが できますか",
            "ここでは何が出来ますか",
            "ここでは何ができますか",
            "ここでは 何が できますか",
            "ここはなにができますか",
            "ここは何ができますか"
          ],
          answer: "ここでは 何[なに]が できますか",
          answerRomaji: "Koko dewa nani ga dekimasu ka",
          explain: "Untuk menanyakan kegiatan atau fasilitas yang tersedia saat dipandu, gunakan 「tempat」では 何[なに]ができますか."
        },
        {
          id: "s2-c55-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan staf museum mengenai lantai satu dan lantai tiga.",
          scenario: "Kamu mengikuti tur pengenalan museum daerah bersama teman sekelas.",
          prompt: "Aktivitas apa yang dapat dilakukan di lantai tiga?",
          audio: "いっかいのほーるは、しのぎょうじにつかわれています。さんかいにはりょうりきょうしつがあって、れきしのたべものをつくるたいけんができます。",
          options: [
            "Membeli tiket kereta cepat untuk perjalanan antarkota",
            "Meminjam buku pelajaran sekolah selama satu bulan",
            "Menonton konser musik klasik setiap malam Jumat",
            "Mengikuti kelas memasak dan mencoba membuat makanan bersejarah"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "料理[りょうり]教室[きょうしつ] adalah kelas memasak, dan 体験[たいけん]ができます berarti bisa mencoba/mengikuti pengalaman langsung."
        },
        {
          id: "s2-c55-e",
          type: "audio-choice",
          instruction: "Dengarkan informasi mengenai ruang pertemuan dan pilih nama fasilitas yang dimaksud.",
          scenario: "Pemandu menunjuk sebuah pintu di sebelah kafe perpustakaan.",
          prompt: "Ruangan apa yang sedang dijelaskan pemandu?",
          audio: "ここはしちょうかくしつです。ぱそこんやたぶれっとをかりて、にほんごのどうがをみることができます。",
          options: [
            "視聴覚室[しちょうかくしつ]",
            "駐車場[ちゅうしゃじょう]",
            "会議室[かいぎしつ]",
            "更衣室[こういしつ]"
          ],
          optionRomajis: [
            "Shichoukakushitsu",
            "Chuushajou",
            "Kaigishitsu",
            "Kouishitsu"
          ],
          answer: 0,
          explain: "視聴覚室[しちょうかくしつ] adalah ruang audio-visual tempat meminjam komputer/tablet untuk menonton video pembelajaran."
        }
      ]
    },
    "56": {
      candoNo: "56",
      lesson: 13,
      items: [
        {
          id: "s2-c56-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memberi tahu bahwa ini pertama kalinya kamu memakai gym.",
          scenario: "Kamu datang ke resepsionis gym kota dan ingin staf menjelaskan cara masuk serta aturannya.",
          prompt: "Sampaikan: \"Ini pertama kalinya saya menggunakan (tempat ini)...\"",
          accepted: [
            "はじめてりようするんですが",
            "はじめて りようするんですが",
            "初めて利用するんですが",
            "初めて 利用するんですが",
            "はじめてつかいますが",
            "初めて使いますが",
            "はじめてりようします"
          ],
          answer: "初[はじ]めて 利用[りよう]するんですが",
          answerRomaji: "Hajimete riyou suru n desu ga",
          explain: "Akhiran 〜んですが memberi isyarat sopan bahwa pembicara meminta penjelasan lanjutan, sangat cocok saat baru pertama kali mendaftar di 公共[こうきょう]施設[しせつ] (fasilitas umum)."
        },
        {
          id: "s2-c56-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan staf gym tentang aturan pemesanan dan masuk ruangan.",
          scenario: "Gym kota sekarang memakai aplikasi ponsel untuk reservasi dan check-in.",
          prompt: "Apa yang harus dilakukan pengguna sebelum masuk ke ruang latihan?",
          audio: "まずすまほのあぷりでじかんをよやくしてください。うけつけできゅーあーるこーどをぴっとよみこんで、しつないようのくつにはきかえてください。",
          options: [
            "Membayar uang tunai kepada pelatih pribadi di luar gedung",
            "Mengirim surat pos berisi fotokopi paspor satu minggu sebelumnya",
            "Memesan waktu di aplikasi, memindai kode QR di resepsionis, lalu ganti sepatu indoor",
            "Menunggu giliran tanpa reservasi sambil membawa sepatu luar ke dalam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "室内[しつない]用[よう]の靴[くつ]に履[は]き替[か]えてください berarti ganti ke sepatu khusus dalam ruangan. Reservasi dilakukan lewat アプリ (aplikasi) dan check-in memakai コード QR."
        },
        {
          id: "s2-c56-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan kewajiban membawa sepatu dalam ruangan.",
          scenario: "Kamu bersiap berolahraga di pusat kebugaran kota dan ingin memastikan aturan alas kaki.",
          prompt: "Tanyakan: \"Apakah harus membawa sepatu dalam ruangan?\"",
          accepted: [
            "しつないようのくつをもってこなければなりませんか",
            "しつないようのくつをもってこないとだめですか",
            "室内用の靴を持ってこなければなりませんか",
            "室内用の靴を持って来なければなりませんか",
            "室内用の靴を持ってこないとだめですか",
            "しつないようのくつがいりますか",
            "室内用の靴がいりますか",
            "室内用の靴が必要ですか"
          ],
          answer: "室内[しつない]用[よう]の 靴[くつ]を 持[も]ってこなければなりませんか",
          answerRomaji: "Shitsunaiyou no kutsu o motte konakereba narimasen ka",
          explain: "Pola 〜なければなりませんか menanyakan kewajiban atau aturan fasilitas. Alternatif santai yang juga lazim adalah 〜ないとだめですか atau 〜がいりますか."
        },
        {
          id: "s2-c56-d",
          type: "audio-choice",
          instruction: "Dengarkan aturan penggunaan kolam renang umum di pusat olahraga kota.",
          scenario: "Sebelum turun ke kolam, petugas menjelaskan tata tertib di papan pintu masuk.",
          prompt: "Barang apa yang wajib dipakai di dalam kolam renang?",
          audio: "ぷーるにはいるまえに、しゃわーをあびてください。かならずすいえいぼうをかぶって、めがねやとけいははずしてください。",
          options: [
            "Topi renang wajib dipakai dan kacamata/jam tangan harus dilepas",
            "Jaket anti-air dan sepatu olahraga bertali",
            "Kacamata hitam agar tidak silau terkena lampu kolam",
            "Sarung tangan karet dan masker wajah selama berenang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "必[かなら]ず水泳帽[すいえいぼう]をかぶって berarti wajib mengenakan topi renang, dan 外[はず]してください berarti silakan dilepas."
        },
        {
          id: "s2-c56-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan cara memakai loker barang di gym.",
          scenario: "Teman Jepangmu menjelaskan sistem loker koin 100 yen di ruang ganti.",
          prompt: "Apa maksud penjelasan tentang uang 100 yen di loker tersebut?",
          audio: "ろっかーをつかうとき、ひゃくえんだまをいれますが、あとでかえってきますのであんしんしてください。",
          options: [
            "Harus membayar 100 yen per jam tanpa pengembalian",
            "Loker hanya bisa dibuka oleh staf dengan biaya tambahan 100 yen",
            "Uang 100 yen wajib ditukar menjadi kupon kantin",
            "Memasukkan koin 100 yen, tetapi uangnya akan kembali setelah selesai"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あとで返[かえ]ってきます berarti uang koinnya akan kembali lagi saat loker dibuka, jadi pengguna cukup menyiapkan 100円玉[ひゃくえんだま] (koin 100 yen)."
        }
      ]
    },
    "57": {
      candoNo: "57",
      lesson: 13,
      items: [
        {
          id: "s2-c57-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan batas jumlah buku yang boleh dipinjam.",
          scenario: "Kamu baru membuat kartu anggota di perpustakaan kota dan ingin tahu berapa buku yang boleh dibawa pulang sekaligus.",
          prompt: "Tanyakan: \"Berapa buku yang bisa saya pinjam?\"",
          accepted: [
            "なんさつまでかりられますか",
            "なんさつ まで かりられますか",
            "何冊まで借りられますか",
            "何冊まで 借りられますか",
            "なんさつかりられますか",
            "何冊借りられますか",
            "なんさつまでかりることができますか",
            "何冊まで借りることができますか"
          ],
          answer: "何冊[なんさつ]まで 借[か]りられますか",
          answerRomaji: "Nan-satsu made kariraremasu ka",
          explain: "Satuan hitung buku adalah 〜冊[さつ]. Bentuk potensial 借[か]りられますか (atau 借[か]りることができますか) dipakai untuk menanyakan batas izin meminjam."
        },
        {
          id: "s2-c57-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban pustakawan tentang cara meminjam buku elektronik.",
          scenario: "Kamu bertanya apakah perpustakaan menyediakan layanan e-book yang bisa dibaca di ponsel.",
          prompt: "Apa yang perlu digunakan untuk meminjam e-book perpustakaan?",
          audio: "でんししょせきは、としょかんのうぇぶさいとかあぷりでかりられます。りようしゃかーどばんごうと、ぱすわーどをいれてろぐいんしてください。",
          options: [
            "Harus datang langsung ke meja informasi untuk menyalin file ke USB",
            "Masuk ke situs web atau aplikasi perpustakaan dengan nomor kartu anggota dan kata sandi",
            "Membeli kupon bulanan di minimarket terdekat terlebih dahulu",
            "Menyerahkan buku fisik sebagai jaminan sebelum mengunduh e-book"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "電子書籍[でんししょせき] adalah buku elektronik (e-book). Untuk meminjamnya cukup login memakai 利用者[りようしゃ]カード番号[ばんごう] dan パスワード."
        },
        {
          id: "s2-c57-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan tempat mengembalikan buku saat perpustakaan tutup.",
          scenario: "Kamu bekerja lembur sampai malam dan khawatir tidak sempat mengembalikan buku sebelum jam tutup.",
          prompt: "Tanyakan: \"Kalau sudah tutup, di mana saya harus mengembalikannya?\"",
          accepted: [
            "しまっているときはどこにかえせばいいですか",
            "しまっているときどこにかえせばいいですか",
            "閉まっているときはどこに返せばいいですか",
            "閉まっている時はどこに返せばいいですか",
            "閉まっているときは どこに 返せば いいですか",
            "しまっているときはどこにかえしたらいいですか",
            "閉まっているときはどこに返したらいいですか"
          ],
          answer: "閉[し]まっている ときは どこに 返[かえ]せば いいですか",
          answerRomaji: "Shimatte iru toki wa doko ni kaeseba ii desu ka",
          explain: "Pola 〜ばいいですか (atau 〜たらいいですか) sangat berguna untuk meminta petunjuk prosedur seperti lokasi 返却[へんきゃく]ポスト (kotak pengembalian)."
        },
        {
          id: "s2-c57-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan pustakawan saat kamu bertanya cara memperpanjang pinjaman.",
          scenario: "Buku yang kamu pinjam belum selesai dibaca dan batas pengembaliannya tinggal dua hari.",
          prompt: "Kapan perpanjangan pinjaman tidak bisa dilakukan?",
          audio: "つぎのよやくがはいっていないばあいは、あぷりからいっかいだけえんちょうできます。ただし、よやくがあるほんや、へんきゃくびをすぎたほんはえんちょうできません。",
          options: [
            "Jika buku tersebut berbahasa asing atau memiliki banyak halaman",
            "Jika peminjam tidak datang sendiri bersama dua orang saksi",
            "Jika sudah ada pemesan berikutnya atau telah melewati tanggal pengembalian",
            "Jika buku dipinjam pada hari Sabtu atau hari libur nasional"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "予約[よやく]がある本[ほん] (buku yang sudah direservasi orang lain) dan 返却日[へんきゃくび]を過[す]ぎた本[ほん] (buku yang melewati jatuh tempo) tidak dapat di-延長[えんちょう] (diperpanjang)."
        },
        {
          id: "s2-c57-e",
          type: "audio-choice",
          instruction: "Dengarkan jawaban pustakawan tentang syarat membuat kartu perpustakaan.",
          scenario: "Kamu menanyakan dokumen yang diperlukan untuk mendaftar kartu anggota baru.",
          prompt: "Dokumen apa yang diminta untuk ditunjukkan?",
          audio: "かーどをつくるときは、じゅうしょとなまえがわかるもの、たとえばざいりゅうかーどやまいなんばーかーどをみせてください。",
          options: [
            "在留[ざいりゅう]カードや マイナンバーカード",
            "パスポートと 飛行機[ひこうき]の チケット",
            "銀行[ぎんこう]の 通帳[つうちょう]と 印鑑[いんかん]",
            "職場[しょくば]の 社員証[しゃいんしょう]と 給与[きゅうよ]明細[めいさい]"
          ],
          optionRomajis: [
            "Zairyuu kaado ya Mainanbaa kaado",
            "Pasupooto to hikouki no chiketto",
            "Ginkou no tsuuchou to inkan",
            "Shokuba no shainshou to kyuuyo meisai"
          ],
          answer: 0,
          explain: "Untuk verifikasi nama dan alamat (住所[じゅうしょ]と名前[なまえ]がわかるもの), warga asing di Jepang biasanya menunjukkan 在留[ざいりゅう]カード atau マイナンバーカード."
        }
      ]
    },
    "58": {
      candoNo: "58",
      lesson: 13,
      items: [
        {
          id: "s2-c58-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan jadwal hari libur perpustakaan dari brosur.",
          scenario: "Kamu membaca panduan berbahasa Jepang sederhana mengenai jadwal buka perpustakaan kota.",
          prompt: "Sampaikan: \"Perpustakaan libur setiap hari Senin.\"",
          accepted: [
            "としょかんはまいしゅうげつようびがやすみです",
            "としょかんは まいしゅう げつようびが やすみです",
            "図書館は毎週月曜日が休みです",
            "図書館は 毎週 月曜日が 休みです",
            "まいしゅうげつようびはやすみです",
            "毎週月曜日は休みです",
            "図書館は月曜日が休みです",
            "としょかんはげつようびがやすみです"
          ],
          answer: "図書館[としょかん]は 毎週[まいしゅう] 月曜日[げつようび]が 休[やす]みです",
          answerRomaji: "Toshokan wa maishuu getsuyoubi ga yasumi desu",
          explain: "Pada panduan fasilitas, hari tutup rutin ditulis dengan 休館日[きゅうかんび] atau 毎週[まいしゅう]月曜日[げつようび]が休[やす]みです."
        },
        {
          id: "s2-c58-b",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan panduan peminjaman mandiri dari brosur perpustakaan.",
          scenario: "Kamu membaca selebaran panduan menggunakan mesin self-checkout dan pemesanan online.",
          prompt: "Apa keuntungan memesan ruang belajar lewat sistem daring perpustakaan?",
          audio: "べんきょうしつは、としょかんのさいとからおんらいんでよやくできます。とうじつならぶひつようがなく、にじかんまでつかうことができます。",
          options: [
            "Bisa membawa pulang meja dan kursi belajar ke rumah",
            "Mendapatkan makan siang gratis dari kantin perpustakaan",
            "Bebas mengobrol keras bersama teman selama lima jam",
            "Tidak perlu mengantre di hari kunjungan dan bisa dipakai sampai 2 jam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "当日[とうじつ]並[なら]ぶ必要[ひつよう]がなく berarti tidak perlu mengantre pada hari itu, dan 2時間[にじかん]まで berarti paling lama dua jam."
        },
        {
          id: "s2-c58-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan aturan durasi pinjam buku.",
          scenario: "Temanmu bertanya berapa lama batas waktu meminjam buku berdasarkan panduan perpustakaan.",
          prompt: "Sampaikan: \"Bisa meminjam sampai dua minggu.\"",
          accepted: [
            "にしゅうかんまでかりられます",
            "にしゅうかん まで かりられます",
            "二週間まで借りられます",
            "2週間まで借りられます",
            "2週間まで 借りられます",
            "にしゅうかんかりられます",
            "2週間借りられます",
            "にしゅうかんまでかりることができます",
            "2週間まで借りることができます"
          ],
          answer: "2週間[にしゅうかん]まで 借[か]りられます",
          answerRomaji: "Ni-shuukan made kariraremasu",
          explain: "Batas waktu peminjaman dinyatakan dengan durasi + まで + 借[か]りられます. Di banyak perpustakaan Jepang batasnya 2週間[にしゅうかん] (dua minggu)."
        },
        {
          id: "s2-c58-d",
          type: "audio-choice",
          instruction: "Dengarkan bagian panduan mengenai pengembalian CD dan DVD.",
          scenario: "Kamu mengecek catatan kecil di bagian bawah panduan perpustakaan.",
          prompt: "Aturan mana yang benar untuk pengembalian CD dan DVD?",
          audio: "しーでぃーやでぃーぶいでぃーは、こわれやすいため、へんきゃくぽすとにはいれないでください。ちょくせつ、うけつけへかえしてください。",
          options: [
            "Harus dikirim lewat pos tercatat ke balai kota",
            "Jangan dimasukkan ke kotak pengembalian; kembalikan langsung ke resepsionis",
            "Masukkan ke kotak pengembalian buku luar ruangan pada malam hari",
            "Boleh disimpan permanen jika sudah dipinjam lebih dari dua kali"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "壊[こわ]れやすい berarti mudah rusak, sehingga tidak boleh dimasukkan ke 返却[へんきゃく]ポスト dan harus dikembalikan langsung ke 受付[うけつけ] (resepsionis)."
        },
        {
          id: "s2-c58-e",
          type: "audio-choice",
          instruction: "Dengarkan aturan penggunaan ponsel di ruang baca perpustakaan.",
          scenario: "Ada penjelasan singkat tentang etika ruangan di panduan ramah warga asing.",
          prompt: "Pengaturan ponsel apa yang diminta di dalam perpustakaan?",
          audio: "えつらんしつでは、すまーとふぉんをまなーもーどにして、つうわはごえんりょください。",
          options: [
            "Wajib mematikan layar ponsel di lobi sebelum masuk gedung",
            "Boleh menelepon asal volumenya sedang di dekat rak buku",
            "Mengatur ponsel ke mode senyap dan tidak melakukan panggilan telepon",
            "Menghubungkan ponsel ke pengeras suara ruang baca"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "マナーモード berarti mode senyap/getar, dan 通話[つうわ]はご遠慮[えんりょ]ください adalah cara halus mengatakan dilarang menelepon."
        }
      ]
    },
    "59": {
      candoNo: "59",
      lesson: 13,
      items: [
        {
          id: "s2-c59-a",
          type: "type-answer",
          instruction: "Tulis kalimat larangan sopan yang sesuai dengan rambu 「撮影[さつえい]禁止[きんし]」.",
          scenario: "Temanmu mengangkat kamera di ruang pameran yang memasang tanda 「撮影[さつえい]禁止[きんし]」.",
          prompt: "Beri tahu temanmu: \"Di sini tidak boleh memotret.\"",
          accepted: [
            "ここはしゃしんをとってはいけません",
            "ここでしゃしんをとってはいけません",
            "ここは写真を撮ってはいけません",
            "ここで写真を撮ってはいけません",
            "ここで 写真を 撮ってはいけません",
            "ここはさつえいきんしです",
            "ここは撮影禁止です",
            "しゃしんをとらないでください",
            "写真を撮らないでください"
          ],
          answer: "ここで 写真[しゃしん]を 撮[と]ってはいけません",
          answerRomaji: "Koko de shashin o totte wa ikemasen",
          explain: "Rambu 撮影[さつえい]禁止[きんし] (dilarang memotret/merekam) dalam percakapan dijelaskan dengan V-てはいけません (tidak boleh dilakukan)."
        },
        {
          id: "s2-c59-b",
          type: "audio-choice",
          instruction: "Dengarkan bunyi rambu peringatan di dekat pintu masuk ruang tatami.",
          scenario: "Kamu melihat tanda bergambar sepatu dicoret dengan tulisan di bawahnya.",
          prompt: "Apa arti peringatan tersebut?",
          audio: "どそくげんきん。くつをぬいで、すりっぱにはきかえてください。",
          options: [
            "Dilarang masuk memakai sepatu luar; lepas sepatu dan ganti sandal",
            "Wajib memakai sepatu lari yang tebal di dalam ruangan",
            "Harap menitipkan payung basah di rak sebelah kiri",
            "Dilarang berlari di sepanjang koridor lantai dua"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "土足[どそく]厳禁[げんきん] adalah rambu ketat yang melarang masuk menggunakan alas kaki luar (sepatu jalan)."
        },
        {
          id: "s2-c59-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan arti rambu 「飲食[いんしょく]禁止[きんし]」.",
          scenario: "Seorang teman baru hendak membuka roti dan botol minuman di ruang arsip yang bertanda 「飲食[いんしょく]禁止[きんし]」.",
          prompt: "Sampaikan: \"Di sini dilarang makan dan minum.\"",
          accepted: [
            "ここではたべたり、のんだりしてはいけません",
            "ここではたべたりのんだりしてはいけません",
            "ここでは食べたり飲んだりしてはいけません",
            "ここでは食べたり、飲んだりしてはいけません",
            "ここはいんしょくきんしです",
            "ここは飲食禁止です",
            "ここでは飲食禁止です",
            "ここでたべてはいけません",
            "ここではたべてはいけません",
            "ここはたべたり飲んだりしてはいけません"
          ],
          answer: "ここでは 食[た]べたり 飲[の]んだり してはいけません",
          answerRomaji: "Koko dewa tabetari nondari shite wa ikemasen",
          explain: "飲食[いんしょく]禁止[きんし] mencakup makan dan minum sekaligus. Pola 〜たり〜たりしてはいけません menyatakan kedua aktivitas tersebut dilarang."
        },
        {
          id: "s2-c59-d",
          type: "audio-choice",
          instruction: "Dengarkan bunyi tanda larangan di dekat area mesin atau ruang kerja khusus.",
          scenario: "Ada papan kuning bertuliskan larangan di depan pintu gudang alat.",
          prompt: "Papan mana yang cocok dengan pesan tersebut?",
          audio: "かんけいしゃいがいのたちいりをごえんりょください。",
          options: [
            "駐車[ちゅうしゃ] 禁止[きんし]",
            "禁煙[きんえん]",
            "撮影[さつえい] 禁止[きんし]",
            "立入[たちいり] 禁止[きんし]"
          ],
          optionRomajis: [
            "Chuusha kinshi",
            "Kin'en",
            "Satsuei kinshi",
            "Tachiiri kinshi"
          ],
          answer: 3,
          explain: "関係者[かんけいしゃ]以外[いがい]の立入[たちいり] berarti masuknya orang selain petugas/pihak berkepentingan, sehingga sepadan dengan rambu 立入[たちいり]禁止[きんし] (Dilarang Masuk)."
        },
        {
          id: "s2-c59-e",
          type: "audio-choice",
          instruction: "Dengarkan peringatan yang tertulis di dekat area koleksi buku antik museum.",
          scenario: "Pengunjung diminta menjaga jarak dari meja pajangan kaca.",
          prompt: "Tindakan apa yang dilarang menurut peringatan tersebut?",
          audio: "てんじひんには、てでふれないでください。みるだけにしてください。",
          options: [
            "Melihat koleksi dari belakang garis pembatas",
            "Menyentuh barang pameran dengan tangan",
            "Membaca papan keterangan dalam bahasa Inggris",
            "Berjalan pelan mengikuti arah panah di lantai"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "展示品[てんじひん]は手[て]で触[ふ]れないでください berarti jangan menyentuh benda pameran dengan tangan (rambu 手[て]を触[ふ]れないでください)."
        }
      ]
    },

    // ── Bab 14 (Can-do 60–63) ────────────────────────────────────────────────
    "60": {
      candoNo: "60",
      lesson: 14,
      items: [
        {
          id: "s2-c60-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk meminta bantuan memompa ban sepeda.",
          scenario: "Ban sepedamu kempes saat berangkat kerja dan kamu mampir ke toko sepeda dekat stasiun.",
          prompt: "Sampaikan: \"Saya ingin mengisi angin sepeda...\"",
          accepted: [
            "じてんしゃのくうきをいれたいんですが",
            "じてんしゃの くうきを いれたいんですが",
            "自転車の空気を入れたいんですが",
            "自転車の 空気を 入れたいんですが",
            "くうきをいれたいんですが",
            "空気を入れたいんですが",
            "じてんしゃのくうきをいれてもらえますか",
            "自転車の空気を入れてもらえますか"
          ],
          answer: "自転車[じてんしゃ]の 空気[くうき]を 入[い]れたいんですが",
          answerRomaji: "Jitensha no kuuki o iretai n desu ga",
          explain: "空気[くうき]を入[い]れる berarti mengisi angin ban. Bentuk 〜たいんですが dipakai untuk meminta layanan toko secara sopan."
        },
        {
          id: "s2-c60-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan petugas minimarket mengenai layanan kirim paket.",
          scenario: "Kamu ingin mengirim kardus oleh-oleh kepada teman di kota lain melalui layanan kurir.",
          prompt: "Bagaimana cara mengirim paket tanpa menulis formulir kertas secara manual?",
          audio: "すまほあぷりでおくるときのかーどをつくり、でるきゅーあーるこーどをれじのきかいにかざしてください。あてなをてでかくひつようはありません。",
          options: [
            "Menyerahkan alamat lewat pesan suara kepada sopir truk",
            "Menunggu di pintu belakang toko selama satu jam",
            "Membuat label di aplikasi ponsel lalu memindai kode QR di mesin kasir",
            "Menulis alamat di bagian luar kardus memakai spidol merah"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "宛名[あてな]を手[て]で書[か]く必要[ひつよう]はありません berarti tidak perlu menulis alamat dengan tangan karena sudah dibuat digital lewat コード QR di aplikasi."
        },
        {
          id: "s2-c60-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan kapan jas di laundry selesai dicuci.",
          scenario: "Kamu menyerahkan setelan jas di tempat dry cleaning (クリーニング) dan membutuhkannya akhir pekan nanti.",
          prompt: "Tanyakan: \"Kapan selesainya?\"",
          accepted: [
            "いつできますか",
            "いつ できますか",
            "いつしあがりますか",
            "いつ仕上がりますか",
            "いつごろできますか",
            "いつ頃できますか",
            "いつうけとれますか",
            "いつ受け取れますか"
          ],
          answer: "いつ できますか",
          answerRomaji: "Itsu dekimasu ka",
          explain: "Di laundry atau tempat servis, いつできますか (atau いつ仕上[しあ]がりますか / いつ受[う]け取[と]れますか) adalah pertanyaan paling singkat dan alami untuk menanyakan waktu selesai."
        },
        {
          id: "s2-c60-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan staf laundry tentang cara pengambilan pakaian.",
          scenario: "Kamu baru saja membayar biaya dry cleaning kemeja dan jaket.",
          prompt: "Apa yang harus dibawa saat mengambil pakaian nanti?",
          audio: "おわたしはあさってのゆうがたごじからになります。うけとりのときは、こちらのひきかえけんか、あぷりのばーこーどをおみせください。",
          options: [
            "Lembar bukti pengambilan atau barcode di aplikasi",
            "Kartu asuransi kesehatan asli dan buku bank",
            "Foto kemeja yang diambil sebelum dicuci",
            "Gantungan baju plastik dari rumah masing-masing"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "引換券[ひきかえけん] adalah kupon/struk bukti pengambilan. Banyak laundry modern di Jepang juga menerima アプリのバーコード (barcode aplikasi)."
        },
        {
          id: "s2-c60-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan tentang layanan sewa loker paket di stasiun.",
          scenario: "Seorang rekan menjelaskan cara menerima barang belanja daring lewat loker stasiun.",
          prompt: "Informasi apa yang dikirimkan ke ponsel setelah paket tiba di loker?",
          audio: "にもつがろっかーにとどくと、めーるできゅーあーるこーどとあんしょうばんごうがとどきます。みっかいないにとりだしてください。",
          options: [
            "Nama lengkap kurir dan nomor pelat mobil pengantar",
            "Diskon belanja untuk pemesanan tahun depan",
            "Daftar alamat semua cabang kantor pos di Jepang",
            "Kode QR/nomor pengambilan lewat email dan batas waktu 3 hari"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "3日[みっか]以内[いない]に取[と]り出[だ]してください berarti harap ambil barang dalam waktu tiga hari sejak kode pengambilan dikirim."
        }
      ]
    },
    "61": {
      candoNo: "61",
      lesson: 14,
      items: [
        {
          id: "s2-c61-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk meminta pengiriman ulang paket.",
          scenario: "Kamu menelepon kurir karena menemukan surat gagal antar (不在[ふざい]連絡票[れんらくひょう]) di kotak pos.",
          prompt: "Sampaikan: \"Saya ingin meminta pengiriman ulang paket.\"",
          accepted: [
            "さいはいたつをおねがいしたいんですが",
            "さいはいたつを おねがいしたいんですが",
            "再配達をお願いしたいんですが",
            "再配達を お願いしたいんですが",
            "さいはいたつをおねがいします",
            "再配達をお願いします",
            "さいはいたつのれんらくです",
            "再配達の連絡です"
          ],
          answer: "再配達[さいはいたつ]を お願[ねが]いしたいんですが",
          answerRomaji: "Saihaitatsu o onegai shitai n desu ga",
          explain: "再配達[さいはいたつ] berarti pengiriman ulang. Menggabungkannya dengan 〜をお願[ねが]いしたいんですが sangat sopan dan tepat saat menghubungi kurir."
        },
        {
          id: "s2-c61-b",
          type: "audio-choice",
          instruction: "Dengarkan panduan cara mengurus pengiriman ulang lewat kode QR di kertas gagal antar.",
          scenario: "Kamu membaca lembar 不在[ふざい]連絡票[れんらくひょう] yang ditinggalkan petugas pos.",
          prompt: "Apa langkah yang dijelaskan untuk mengatur jadwal baru?",
          audio: "ふざいれんらくひょうのきゅーあーるこーどをすまほでよみこんで、うけとりたいひとじかんたいをえらんでください。たくはいぼっくすやこんびにうけとりもえらべます。",
          options: [
            "Mengirim ulang lembar kertas itu dengan prangko ke kantor pos pusat",
            "Memindai kode QR untuk memilih tanggal/jam antar, atau memilih loker paket / minimarket",
            "Menghubungi polisi setempat untuk menjemput kurir",
            "Menunggu di luar gedung sepanjang malam tanpa mendaftar ulang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "宅配[たくはい]ボックス adalah loker paket pintar (seperti PUDO) dan コンビニ受[う]け取[と]り adalah opsi ambil paket di minimarket."
        },
        {
          id: "s2-c61-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memilih jam antar besok malam antara jam 7 sampai jam 9.",
          scenario: "Kamu ditanya jadwal penerimaan paket saat mengajukan pengiriman ulang.",
          prompt: "Sampaikan: \"Tolong besok jam tujuh sampai jam sembilan malam.\"",
          accepted: [
            "あしたのじゅうく時からにじゅういち時におねがいします",
            "あしたのじゅうくじからにじゅういちじにおねがいします",
            "あしたのよるしちじからくじにおねがいします",
            "明日の19時から21時にお願いします",
            "明日の十九時から二十一時にお願いします",
            "明日の19時から21時でお願いします",
            "明日の夜7時から9時にお願いします",
            "あしたの19時から21時にお願いします",
            "明日のじゅうくじからにじゅういちじにお願いします"
          ],
          answer: "明日[あした]の 19時[じゅうくじ]から 21時[にじゅういちじ]に お願[ねが]いします",
          answerRomaji: "Ashita no juuku-ji kara nijuuichi-ji ni onegai shimasu",
          explain: "Di layanan kurir Jepang (seperti Yamato/Japan Post), slot malam umumnya ditulis dalam format 24 jam seperti 19時[じゅうくじ]〜21時[にじゅういちじ]."
        },
        {
          id: "s2-c61-d",
          type: "audio-choice",
          instruction: "Dengarkan catatan penting tentang batas penyimpanan barang di kantor kurir.",
          scenario: "Kamu mengecek tenggat waktu pada surat pemberitahuan paket gagal antar.",
          prompt: "Apa yang terjadi jika tidak meminta pengiriman ulang sampai batas waktu?",
          audio: "ほかんきげんは、らいしゅうのすいようびまでです。それまでにれんらくがないと、おくったひとにかえされます。",
          options: [
            "Kurir akan menyimpan paket selama enam bulan tanpa biaya",
            "Paket langsung diberikan kepada tetangga sebelah pintu",
            "Paket akan dikembalikan kepada pengirimnya",
            "Paket akan dikirim setiap hari sampai ada yang membuka pintu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "保管[ほかん]期限[きげん] adalah batas masa simpan. 送[おく]った人[ひと]に返[かえ]されます berarti paket dikembalikan ke pengirim."
        },
        {
          id: "s2-c61-e",
          type: "audio-choice",
          instruction: "Dengarkan opsi lokasi penitipan paket di dalam formulir online.",
          scenario: "Kamu ingin memilih tempat aman karena besok seharian tidak ada di rumah.",
          prompt: "Istilah mana yang berarti \"ditaruh di depan pintu/lokasi tertentu\"?",
          audio: "いえにいなくても、げんかんのまえにおいてもらうさーびすもあります。",
          options: [
            "置[お]き配[はい]",
            "冷蔵[れいぞう]便[びん]",
            "着払[ちゃくばら]い",
            "国際[こくさい]郵便[ゆうびん]"
          ],
          optionRomajis: [
            "Okihai",
            "Reizoubin",
            "Chakubarai",
            "Kokusai yuubin"
          ],
          answer: 0,
          explain: "置[お]き配[はい] (drop-off delivery) sangat umum di Jepang modern untuk menaruh paket di depan pintu atau dalam tas paket meski penerima tidak di rumah."
        }
      ]
    },
    "62": {
      candoNo: "62",
      lesson: 14,
      items: [
        {
          id: "s2-c62-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk meminta poni dipotong sedikit lebih pendek.",
          scenario: "Kamu duduk di kursi salon dan penata rambut menanyakan seberapa panjang potongan yang kamu mau.",
          prompt: "Sampaikan: \"Tolong potong poninya sedikit lebih pendek.\"",
          accepted: [
            "まえがみはもうすこしみじかくきってもらえますか",
            "まえがみは もうすこし みじかく きってもらえますか",
            "前髪はもう少し短く切ってもらえますか",
            "前髪は もう少し 短く 切ってもらえますか",
            "前髪はもう少し短くしてください",
            "まえがみはもうすこしみじかくしてください",
            "前髪はもう少し短くお願いします",
            "まえがみはもうすこしみじかくおねがいします"
          ],
          answer: "前髪[まえがみ]は もう少[すこ]し 短[みじか]く 切[き]ってもらえますか",
          answerRomaji: "Maegami wa mou sukoshi mijikaku kitte moraemasu ka",
          explain: "Kata sifat い berubah menjadi 〜く sebelum kata kerja (短[みじか]く切[き]る). Pola 〜てもらえますか terdengar sopan saat menyampaikan keinginan di 美容院[びよういん]."
        },
        {
          id: "s2-c62-b",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan penata rambut kepada pelanggan.",
          scenario: "Staf salon sedang menyisir rambutmu sambil bertanya tentang potongan bagian belakang dan samping.",
          prompt: "Apa yang sebenarnya ingin dipastikan oleh penata rambut?",
          audio: "うしろはさんせんちぐらいきって、よこはみみがすこしでるようにしましょうか。",
          options: [
            "Apakah pelanggan ingin mewarnai seluruh rambut menjadi pirang",
            "Apakah pelanggan ingin membeli sampo ukuran besar untuk di rumah",
            "Apakah pelanggan setuju membeli tiket potong rambut bulanan",
            "Apakah bagian belakang dipotong 3 cm dan sampingnya memperlihatkan sedikit telinga"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "後[うし]ろは3センチ adalah belakang 3 cm, dan 横[よこ]は耳[みみ]が少[すこ]し出[で]るように berarti bagian samping agak pendek sehingga telinga sedikit terlihat."
        },
        {
          id: "s2-c62-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk meminta rambut dibuat sedikit lebih tipis (dikurangi volumenya).",
          scenario: "Rambutmu terasa berat dan panas menjelang musim panas, jadi kamu meminta volumenya dikurangi.",
          prompt: "Sampaikan: \"Tolong kurangi volumenya (ditipiskan) sedikit.\"",
          accepted: [
            "すこしすいてください",
            "少しすいてください",
            "すこしすいてもらえますか",
            "少しすいてもらえますか",
            "すこしかるくしてください",
            "少しかるくしてください",
            "少し軽くしてください",
            "すこしりょうをへらしてください",
            "少し量を減らしてください"
          ],
          answer: "少[すこ]し すいて もらえますか",
          answerRomaji: "Sukoshi suite moraemasu ka",
          explain: "Kata kerja すく (menipiskan volume rambut) sangat lazim dipakai di salon Jepang; alternatifnya adalah 軽[かる]くしてください (dibuat lebih ringan)."
        },
        {
          id: "s2-c62-d",
          type: "audio-choice",
          instruction: "Dengarkan permintaan seorang pelanggan yang menunjukkan foto di ponselnya.",
          scenario: "Kamu menyimak percakapan pelanggan di sebelahmu saat berkonsultasi model rambut.",
          prompt: "Potongan seperti apa yang diminta pelanggan tersebut?",
          audio: "このすまほのしゃしんみたいな、かたにつくくらいのながさにしてください。いろはそめないでください。",
          options: [
            "Dicukur habis sampai sangat tipis dan dicat cokelat terang",
            "Panjang sebahu seperti di foto ponsel, dan tidak perlu diwarnai",
            "Poni dikeriting panjang melebihi punggung",
            "Dipotong pendek sekali di atas telinga tanpa mencuci rambut"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "肩[かた]につくくらいの長[なが]さ berarti panjang kira-kira menyentuh bahu, dan 色[いろ]は染[そ]めないでください berarti jangan diwarnai."
        },
        {
          id: "s2-c62-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan staf salon setelah selesai menggunting rambut.",
          scenario: "Kamu diminta mengecek bagian belakang rambut menggunakan cermin kecil.",
          prompt: "Apa arti pertanyaan staf tersebut?",
          audio: "かがみでうしろをごらんください。もうすこしきるばしょや、きになるところはありませんか。",
          options: [
            "Staf meminta pelanggan segera membayar di mesin parkir",
            "Staf menyuruh pelanggan menunggu 30 menit lagi di luar",
            "Staf meminta dicek di cermin apakah ada bagian yang ingin dipotong lagi atau kurang pas",
            "Staf menanyakan apakah pelanggan ingin membawa pulang gunting salon"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ご覧[らん]ください adalah bentuk hormat dari 見[み]てください, dan 気[き]になるところはありませんか berarti apakah ada bagian yang terasa mengganjal/kurang sesuai."
        }
      ]
    },
    "63": {
      candoNo: "63",
      lesson: 14,
      items: [
        {
          id: "s2-c63-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan apakah ada layanan konsultasi dalam bahasa asing.",
          scenario: "Kamu mengunjungi pusat pertukaran internasional (国際[こくさい]交流[こうりゅう]協会[きょうかい]) dan butuh bantuan memahami surat pajak.",
          prompt: "Tanyakan: \"Apakah bisa berkonsultasi dalam bahasa Indonesia?\"",
          accepted: [
            "いんどねしあごでそうだんできますか",
            "インドネシアごでそうだんできますか",
            "インドネシア語で相談できますか",
            "インドネシア語で 相談できますか",
            "いんどねしあごのそうだんはありますか",
            "インドネシア語の相談はありますか"
          ],
          answer: "インドネシア語[ご]で 相談[そうだん]できますか",
          answerRomaji: "Indoneshiago de soudan dekimasu ka",
          explain: "Gunakan pola 「bahasa」で 相談[そうだん]できますか untuk menanyakan layanan konseling multibahasa bagi warga asing."
        },
        {
          id: "s2-c63-b",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman layanan dari asosiasi pertukaran internasional kota.",
          scenario: "Kamu mengikuti orientasi warga asing baru tentang dukungan bahasa Jepang dan layanan harian.",
          prompt: "Kapan layanan konsultasi daring (chat/video) dibuka untuk warga asing?",
          audio: "がいこくじんのためのそうだんまどぐちは、げつようびからきんようびのじゅうじからごじまでです。らいんやおんらいんで、えいごやいんどねしあごでもそうだんできます。",
          options: [
            "Senin sampai Jumat jam 10 pagi hingga 5 sore lewat LINE atau daring",
            "Hanya pada hari Minggu tengah malam melalui surat pos",
            "Setiap tanggal satu setiap bulan selama satu jam",
            "Hanya untuk pelajar yang mendaftar dengan biaya tinggi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "相談[そうだん]窓口[まどぐち] adalah loket layanan konsultasi. Saat ini banyak asosiasi juga menerima konsultasi multibahasa lewat LINE dan online."
        },
        {
          id: "s2-c63-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan apakah kelas bahasa Jepang tersedia gratis.",
          scenario: "Kamu melihat poster kelas bahasa Jepang bagi penduduk asing yang dikelola relawan kota.",
          prompt: "Tanyakan: \"Apakah kelas bahasa Jepangnya gratis?\"",
          accepted: [
            "にほんごきょうしつはむりょうですか",
            "にほんご きょうしつは むりょうですか",
            "日本語教室は無料ですか",
            "日本語教室は 無料ですか",
            "にほんごのクラスはむりょうですか",
            "日本語のクラスは無料ですか",
            "にほんごきょうしつはただですか"
          ],
          answer: "日本語[にほんご]教室[きょうしつ]は 無料[むりょう]ですか",
          answerRomaji: "Nihongo kyoushitsu wa muryou desu ka",
          explain: "無料[むりょう] berarti gratis (lawannya 有料[ゆうりょう] berbayar). Banyak 日本語[にほんご]教室[きょうしつ] di balai kota gratis atau hanya mengenakan biaya fotokopi kecil."
        },
        {
          id: "s2-c63-d",
          type: "audio-choice",
          instruction: "Dengarkan informasi layanan penerjemah relawan untuk rumah sakit.",
          scenario: "Staf menjelaskan bantuan ketika warga asing kesulitan berkomunikasi saat periksa kesehatan.",
          prompt: "Apa yang harus dilakukan jika membutuhkan penerjemah medis?",
          audio: "びょういんへいくとき、にほんごがふあんなかたは、いりょうつうやくぼらんてぃあをよぶことができます。みっかまえまでに、うぇぶからおもうしこみください。",
          options: [
            "Datang langsung ke rumah sakit tanpa perlu mendaftar lebih dulu",
            "Membayar tiket pesawat pulang-pergi bagi penerjemah",
            "Menunggu hingga pemeriksaan dokter selesai lalu baru melapor",
            "Mendaftar secara daring paling lambat tiga hari sebelumnya"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "医療[いりょう]通訳[つうやく]ボランティア adalah relawan penerjemah medis. 3日[みっか]前[まえ]まで berarti paling lambat tiga hari sebelum jadwal kunjungan."
        },
        {
          id: "s2-c63-e",
          type: "audio-choice",
          instruction: "Dengarkan isi brosur kegiatan pertukaran budaya bagi warga asing dan lokal.",
          scenario: "Kamu mencari acara untuk menambah teman di kota tempat tinggal barumu.",
          prompt: "Layanan apa yang sedang diperkenalkan dalam audio?",
          audio: "しのいべんとじょうほうや、ぼうさいのにゅーすをやさしいにほんごでまいしゅうおくります。きょうかいのうぇぶさいとからとうろくできます。",
          options: [
            "Jual beli mobil bekas antarkota tanpa pajak",
            "Pengiriman info acara kota dan berita bencana dalam bahasa Jepang sederhana",
            "Layanan peminjaman uang tunai tanpa jaminan",
            "Pendaftaran wajib kerja lembur di pabrik setempat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "やさしい日本語[にほんご] berarti bahasa Jepang sederhana yang mudah dipahami warga asing untuk info acara maupun 防災[ぼうさい] (kesiapsiagaan bencana)."
        }
      ]
    },

    // ── Bab 15 (Can-do 64–67) ────────────────────────────────────────────────
    "64": {
      candoNo: "64",
      lesson: 15,
      items: [
        {
          id: "s2-c64-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memberi tahu bahwa lampu ruang rapat dibiarkan menyala.",
          scenario: "Saat lewat di depan ruang rapat kosong, kamu melihat lampu dan AC masih hidup.",
          prompt: "Sampaikan: \"Lampu ruang rapat dibiarkan menyala.\"",
          accepted: [
            "かいぎしつのでんきがついたままでした",
            "かいぎしつの でんきが ついたままでした",
            "会議室の電気がついたままでした",
            "会議室の 電気が ついたままでした",
            "会議室の電気が点いたままでした",
            "かいぎしつのでんきがついたままです",
            "会議室の電気がついたままです"
          ],
          answer: "会議室[かいぎしつ]の 電気[でんき]が ついたままでした",
          answerRomaji: "Kaigishitsu no denki ga tsuita mama deshita",
          explain: "Pola V-たまま menyatakan suatu keadaan dibiarkan begitu saja tanpa diubah, seperti ついたまま (dibiarkan menyala)."
        },
        {
          id: "s2-c64-b",
          type: "audio-choice",
          instruction: "Dengarkan bunyi poster kampanye hemat energi di dekat printer kantor.",
          scenario: "Di dinding sebelah mesin fotokopi ada kertas peringatan eco office.",
          prompt: "Apa imbauan utama dari poster tersebut?",
          audio: "かみをへらすため、かいぎのしりょうはできるだけぷりんとしません。でじたるしりょうをつかうか、いんさつするときはりょうめんいんさつをしましょう。",
          options: [
            "Mencetak semua email pribadi dengan tinta warna setiap pagi",
            "Membeli mesin printer baru untuk setiap meja karyawan",
            "Menggunakan dokumen digital atau mencetak bolak-balik untuk mengurangi kertas",
            "Membuang kertas rapat ke tempat sampah biasa tanpa memilah"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "デジタル資料[しりょう] adalah dokumen digital, dan 両面[りょうめん]印刷[いんさつ] berarti mencetak bolak-balik pada kedua sisi kertas."
        },
        {
          id: "s2-c64-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengingatkan agar AC dimatikan saat pulang.",
          scenario: "Kamu membantu membuat catatan singkat untuk ditempel di dekat sakelar ruang istirahat kantor.",
          prompt: "Tulis: \"Tolong matikan AC ketika pulang.\"",
          accepted: [
            "かえるとき、えあこんをけしてください",
            "かえるときえあこんをけしてください",
            "帰るときエアコンを消してください",
            "帰るとき、エアコンを消してください",
            "帰る時エアコンを消してください",
            "かえるまえにえあこんをけしてください",
            "帰る前にエアコンを消してください"
          ],
          answer: "帰[かえ]るとき、エアコンを 消[け]してください",
          answerRomaji: "Kaeru toki, eakon o keshite kudasai",
          explain: "消[け]してください dipakai baik untuk mematikan lampu (電気[でんき]) maupun AC (エアコン). Ini kalimat standar pada 貼[は]り紙[がみ] (poster pengingat)."
        },
        {
          id: "s2-c64-d",
          type: "audio-choice",
          instruction: "Dengarkan peringatan dari poster hemat listrik di ruang istirahat.",
          scenario: "Ada tempelan stiker kecil di dekat keran air dan kulkas kantor.",
          prompt: "Tindakan apa yang diminta agar dilakukan setelah jam kerja?",
          audio: "しごとがおわったら、ぱそこんのぷらぐをぬいて、えあこんはにじゅうはちどぐらいにせっていしてください。",
          options: [
            "Mencabut steker komputer setelah selesai kerja dan mengatur AC di sekitar 28°C",
            "Menyalakan semua komputer sepanjang malam agar cepat dipakai besok",
            "Mengatur AC di suhu 16°C meski tidak ada orang di kantor",
            "Membiarkan pintu kulkas sedikit terbuka supaya ruangan dingin"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "プラグを抜[ぬ]く berarti mencabut colokan listrik (menghemat standby power), dan 28度[にじゅうはちど]設定[せってい] adalah anjuran suhu musim panas hemat energi (Cool Biz)."
        },
        {
          id: "s2-c64-e",
          type: "audio-choice",
          instruction: "Dengarkan pesan pada tempelan kecil di atas wastafel kantor.",
          scenario: "Poster tersebut memiliki ilustrasi tetesan air yang dicoret.",
          prompt: "Apa maksud kalimat peringatan pada poster tersebut?",
          audio: "てをあらうとき、みずをだしっぱなしにしないでください。",
          options: [
            "Dilarang mencuci tangan menggunakan sabun di wastafel ini",
            "Gunakan air panas sebanyak mungkin saat mencuci cangkir",
            "Segera tutup keran setiap kali air sudah berubah warna",
            "Jangan membiarkan air terus mengalir saat mencuci tangan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "出[だ]しっぱなし berarti membiarkan air terus keluar/mengalir tanpa dimatikan."
        }
      ]
    },
    "65": {
      candoNo: "65",
      lesson: 15,
      items: [
        {
          id: "s2-c65-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menceritakan kebiasaan membawa tas belanja sendiri.",
          scenario: "Rekan kerja bertanya hal apa yang kamu lakukan sehari-hari demi mengurangi sampah plastik.",
          prompt: "Sampaikan: \"Saya berusaha selalu membawa tas belanja sendiri.\"",
          accepted: [
            "えこばっぐをもっていくようにしています",
            "えこばっぐを もっていくように しています",
            "エコバッグを持っていくようにしています",
            "エコバッグを 持って行くようにしています",
            "マイバッグをもっていくようにしています",
            "マイバッグを持っていくようにしています",
            "エコバッグをもつようにしています",
            "エコバッグを持つようにしています"
          ],
          answer: "エコバッグを 持[も]っていくようにしています",
          answerRomaji: "Ekobaggu o motte iku you ni shite imasu",
          explain: "Pola V-るようにしています menyatakan usaha atau kebiasaan positif yang terus dijaga secara sadar, seperti membawa エコバッグ/マイバッグ."
        },
        {
          id: "s2-c65-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita rekan kerja tentang kebiasaannya menghemat air dan makanan.",
          scenario: "Saat makan siang, kalian mengobrol soal usaha menjaga lingkungan di rumah.",
          prompt: "Kebiasaan ramah lingkungan apa yang sedang dilakukan pembicara?",
          audio: "まいにちまいぼとるをもっていって、ぺっとぼとるののみものはかわないようにしています。あと、しょくひんろすをへらすために、れいぞうこのなかをちぇっくしてからかいものにいきます。",
          options: [
            "Selalu membeli lima botol minuman plastik setiap hari agar tidak kehausan",
            "Membawa botol minum sendiri dan mengecek isi kulkas sebelum belanja untuk mengurangi sisa makanan",
            "Membuang semua bahan makanan di kulkas setiap akhir minggu",
            "Memesan makanan lewat aplikasi dua kali lebih banyak dari porsi makan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "マイボトル adalah tumbler pribadi, dan 食品[しょくひん]ロスを減[へ]らす berarti mengurangi pemborosan/sisa makanan."
        },
        {
          id: "s2-c65-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengingatkan bahwa air yang mengalir itu mubazir.",
          scenario: "Kamu melihat teman menyalakan keran terus saat menyikat gigi.",
          prompt: "Sampaikan: \"Airnya mubazir (sayang sekali), lho.\"",
          accepted: [
            "みずがもったいないですよ",
            "みずが もったいないですよ",
            "水がもったいないですよ",
            "水が もったいないですよ",
            "みずがもったいないよ",
            "水がもったいないよ",
            "もったいないですよ"
          ],
          answer: "水[みず]が もったいないですよ",
          answerRomaji: "Mizu ga mottainai desu yo",
          explain: "もったいない adalah kata kunci budaya hemat di Jepang untuk menegur secara halus atau mengungkapkan rasa sayang terhadap sumber daya yang terbuang."
        },
        {
          id: "s2-c65-d",
          type: "audio-choice",
          instruction: "Dengarkan pendapat dua teman tentang transportasi ramah lingkungan.",
          scenario: "Mereka membahas cara berangkat ke tempat kerja saat cuaca cerah.",
          prompt: "Apa yang diusahakan pembicara saat jarak ke kantor dekat?",
          audio: "ちかいときは、くるまをつかわないで、じてんしゃでいくか、あるくようにしています。からだにもいいし、かんきょうにもやさしいですから。",
          options: [
            "Mengemudi mobil sendiri setiap hari meski hanya berjarak 500 meter",
            "Menyewa taksi agar cepat sampai dan lebih hemat tenaga",
            "Tidak memakai mobil; berusaha naik sepeda atau berjalan kaki karena baik untuk tubuh dan lingkungan",
            "Naik kereta memutar melewati tiga stasiun tambahan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "環境[かんきょう]にやさしい berarti ramah lingkungan, dan 体[からだ]にもいい berarti juga baik untuk kesehatan tubuh."
        },
        {
          id: "s2-c65-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan teman mengenai kebiasaanmu untuk lingkungan.",
          scenario: "Teman sekelas sedang melakukan survei kecil tentang gaya hidup hemat energi.",
          prompt: "Apa arti pertanyaan yang diajukan teman tersebut?",
          audio: "かんきょうのために、なにかきをつけていることはありますか。",
          options: [
            "Apakah kamu memiliki kebiasaan atau hal yang diperhatikan demi lingkungan?",
            "Di mana toko elektronik terdekat yang menjual kulkas murah?",
            "Kapan liburan musim panas di perusahaanmu akan dimulai?",
            "Berapa lama waktu yang dibutuhkan untuk naik bus ke bandara?"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "環境[かんきょう]のために気[き]をつけていること adalah hal-hal yang diperhatikan/dibiasakan demi menjaga lingkungan."
        }
      ]
    },
    "66": {
      candoNo: "66",
      lesson: 15,
      items: [
        {
          id: "s2-c66-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan jadwal membuang sampah yang bisa dibakar.",
          scenario: "Kamu mengecek aplikasi pemilah sampah kota untuk jadwal minggu ini.",
          prompt: "Sampaikan: \"Sampah yang bisa dibakar dibuang hari Selasa dan Jumat.\"",
          accepted: [
            "もえるごみはかようびときんようびです",
            "もえるごみは かようびと きんようびです",
            "燃えるごみは火曜日と金曜日です",
            "燃えるゴミは火曜日と金曜日です",
            "燃えるごみは 火曜日と 金曜日です",
            "もえるごみはかようびときんようびにだします",
            "燃えるごみは火曜日と金曜日に出します"
          ],
          answer: "燃[も]えるごみは 火曜日[かようび]と 金曜日[きんようび]です",
          answerRomaji: "Moeru gomi wa kayoubi to kinyoubi desu",
          explain: "燃[も]えるごみ (atau 可燃[かねん]ごみ) adalah sampah yang bisa dibakar. Di aplikasi pemilah sampah, tiap jenis sampah memiliki hari pengumpulan tertentu."
        },
        {
          id: "s2-c66-b",
          type: "audio-choice",
          instruction: "Dengarkan notifikasi suara/penjelasan tentang aplikasi pemilah sampah kota.",
          scenario: "Teman menjelaskan manfaat memasang aplikasi 「ごみ分別[ぶんべつ]アプリ」 milik pemerintah daerah.",
          prompt: "Fitur apa yang sangat membantu dari aplikasi pemilah sampah tersebut?",
          audio: "このあぷりをいれると、ごみをだすひのまえのばんに、すまほにつうちがきます。ぷらすちっくかびんかまよったときは、しゃしんやなまえでしらべることができます。",
          options: [
            "Petugas akan datang ke kamar untuk memilah sampah setiap malam",
            "Aplikasi menjual kembali kantong sampah bekas ke luar negeri",
            "Aplikasi menghapus kewajiban membayar iuran sampah tahunan",
            "Memberi notifikasi malam sebelum hari buang sampah dan bisa mencari kategori sampah lewat nama/foto"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "通知[つうち]が来[き]ます berarti ada notifikasi pengingat di ponsel, sehingga sangat praktis agar tidak lupa jadwal pemilahan."
        },
        {
          id: "s2-c66-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan langkah sebelum membuang botol plastik PET.",
          scenario: "Kamu membaca panduan pemilahan botol plastik di dinding ruang sampah apartemen.",
          prompt: "Sampaikan: \"Tolong lepas tutup dan labelnya, lalu cuci.\"",
          accepted: [
            "きゃっぷとらべるをとって、あらってください",
            "きゃっぷとらべるをとってあらってください",
            "キャップとラベルを取って洗ってください",
            "キャップとラベルを取って、洗ってください",
            "キャップとラベルをはがして、あらってください",
            "キャップとラベルをはがして洗ってください",
            "キャップとラベルをはずして洗ってください",
            "きゃっぷとらべるをはずしてあらってください"
          ],
          answer: "キャップと ラベルを 取[と]って、洗[あら]ってください",
          answerRomaji: "Kyappu to raberu o totte, aratte kudasai",
          explain: "Sebelum membuang ペットボトル, aturan standar di Jepang adalah melepas キャップ (tutup) dan ラベル (label), lalu membilas bagian dalamnya (洗[あら]う)."
        },
        {
          id: "s2-c66-d",
          type: "audio-choice",
          instruction: "Dengarkan isi pengumuman tentang jadwal membuang sampah berukuran besar.",
          scenario: "Kamu ingin membuang meja belajar lama dan membaca aturan 「粗大[そだい]ごみ」.",
          prompt: "Bagaimana prosedur membuang sampah besar (sodai gomi)?",
          audio: "そだいごみは、そのままごみのばしょにおくことはできません。いんたーねっとでよやくして、こんびにでしーるをかってはってください。",
          options: [
            "Bisa langsung diletakkan di sebelah tempat sampah biasa setiap pagi",
            "Harus reservasi online, membeli stiker di minimarket, dan menempelkannya di barang",
            "Dibuang ke tong sampah plastik berwarna biru setiap hari Rabu",
            "Dipotong menjadi dua lalu dimasukkan ke dalam kantong botol kaca"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "粗大[そだい]ごみ (sampah berukuran besar seperti furnitur/sepeda) wajib reservasi dulu, lalu menempelkan シール (stiker bayar) yang dibeli di minimarket."
        },
        {
          id: "s2-c66-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan jadwal pembuangan sampah kaleng, botol kaca, dan plastik.",
          scenario: "Penjaga apartemen menjelaskan aturan pagi hari di kompleks tempat tinggalmu.",
          prompt: "Paling lambat jam berapa sampah harus sudah dikeluarkan?",
          audio: "かんとびんともえるごみは、あさはちじまでに、とうめいのふくろにいれてだしてください。",
          options: [
            "Paling lambat jam 12 malam menggunakan kardus cokelat",
            "Antara jam 2 sampai jam 4 sore menggunakan tas kain",
            "Paling lambat jam 8 pagi menggunakan kantong plastik transparan",
            "Kapan saja sepanjang hari tanpa perlu memakai kantong"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "朝[あさ]8時[はちじ]までに berarti paling lambat jam 8 pagi, dan 透明[とうめい]の袋[ふくろ] berarti kantong transparan agar isinya terlihat petugas."
        }
      ]
    },
    "67": {
      candoNo: "67",
      lesson: 15,
      items: [
        {
          id: "s2-c67-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan cara membuang kaleng semprot.",
          scenario: "Kamu memegang kaleng hairspray kosong dan bingung harus memasukkannya ke kantong yang mana.",
          prompt: "Tanyakan: \"Bagaimana cara membuang ini (harus dibuang bagaimana)?\"",
          accepted: [
            "これはどうやってすてればいいですか",
            "これは どうやって すてればいいですか",
            "これはどうやって捨てればいいですか",
            "これは どうやって 捨てれば いいですか",
            "どうやってすてればいいですか",
            "どうやって捨てればいいですか",
            "これはどうやってすてたらいいですか",
            "これはどうやって捨てたらいいですか"
          ],
          answer: "これは どうやって 捨[す]てれば いいですか",
          answerRomaji: "Kore wa douyatte sutereba ii desu ka",
          explain: "Pola どうやって〜ばいいですか (atau 〜たらいいですか) adalah ungkapan kunci untuk menanyakan cara membuang jenis sampah tertentu."
        },
        {
          id: "s2-c67-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban tetangga saat kamu bertanya cara membuang baterai bekas.",
          scenario: "Kamu selesai mengganti baterai remote AC dan ingin membuangnya dengan aman.",
          prompt: "Di mana baterai bekas sebaiknya dibuang?",
          audio: "かんでんちは、ふつうのごみにださないでください。せろはんてーぷをまいて、すーぱーやかでんりょうはんてんのかいしゅうぼっくすにいれてください。",
          options: [
            "Dibalut selotip dan dimasukkan ke kotak daur ulang di supermarket/toko elektronik",
            "Dicampur ke kantong sampah dapur yang bisa dibakar",
            "Dicuci dengan sabun lalu dimasukkan ke tempat botol plastik",
            "Disimpan di bawah keset pintu masuk apartemen"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "回収[かいしゅう]ボックス adalah kotak pengumpulan khusus (baterai/elektronik kecil) untuk mencegah kebakaran di truk sampah."
        },
        {
          id: "s2-c67-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan apakah payung rusak termasuk sampah tidak bisa dibakar.",
          scenario: "Payungmu patah tertiup angin dan kamu bertanya kepada pengelola gedung tentang kategorinya.",
          prompt: "Tanyakan: \"Apakah payung termasuk sampah yang tidak bisa dibakar?\"",
          accepted: [
            "かさはもえないごみですか",
            "かさ は もえないごみ ですか",
            "傘は燃えないごみですか",
            "傘は 燃えないごみですか",
            "傘は燃えないゴミですか",
            "かさはもえないごみでいいですか",
            "傘は燃えないごみでいいですか"
          ],
          answer: "傘[かさ]は 燃[も]えないごみ ですか",
          answerRomaji: "Kasa wa moenai gomi desu ka",
          explain: "Untuk mengecek kategori sampah tertentu, cukup gunakan 「nama benda」は 「jenis sampah」ですか."
        },
        {
          id: "s2-c67-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan cara membuang pecahan kaca atau piring yang pecah.",
          scenario: "Gelas di dapurmu terjatuh dan pecah; kamu bertanya kepada teman serumah.",
          prompt: "Apa yang harus ditulis di luar pembungkus pecahan kaca?",
          audio: "われたがらすはあぶないですから、しんぶんしにつつんで、ふくろのそとに「きけん」とかいてだしてください。",
          options: [
            "Nama lengkap dan nomor telepon perusahaan",
            "Tanggal pembelian gelas di toko",
            "Tulisan \"Barang Bekas Gratis\"",
            "Tulisan \"Bahaya\" (Kiken) setelah dibungkus koran"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "割[わ]れたガラス adalah kaca pecah. Membungkus dengan koran (新聞紙[しんぶんし]) dan memberi tulisan 危険[きけん] (bahaya) melindungi petugas kebersihan."
        },
        {
          id: "s2-c67-e",
          type: "audio-choice",
          instruction: "Dengarkan petunjuk cara membuang kardus bekas belanja online.",
          scenario: "Tumpukan kardus paket sudah terlalu banyak di kamar dan akan dibuang besok.",
          prompt: "Bagaimana cara menyiapkan kardus sebelum diletakkan di titik pengumpulan?",
          audio: "だんぼーるは、ひらいてたたんで、ひもでじゅうじにしばってからだしてください。",
          options: [
            "Dimasukkan utuh ke dalam kantong plastik hitam besar",
            "Dibuka rata, dilipat rapi, lalu diikat dengan tali",
            "Direndam air supaya volumenya menjadi lebih kecil",
            "Dibakar terlebih dahulu di halaman belakang rumah"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "段[だん]ボールは開[ひら]いて畳[たた]んで、紐[ひも]で縛[しば]る berarti kardus harus diratakan, dilipat, dan diikat silang menggunakan tali."
        }
      ]
    },

    // ── Bab 16 (Can-do 68–72) ────────────────────────────────────────────────
    "68": {
      candoNo: "68",
      lesson: 16,
      items: [
        {
          id: "s2-c68-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memperingatkan agar tidak panik saat gempa.",
          scenario: "Ponselmu berbunyi peringatan gempa darurat saat sedang berada di ruang kerja bersama rekan.",
          prompt: "Sampaikan: \"Meskipun gempa datang, jangan bergerak dengan panik.\"",
          accepted: [
            "じしんがきても、あわててうごかないでください",
            "じしんがきてもあわててうごかないでください",
            "地震が来てもあわてて動かないでください",
            "地震が来ても、あわてて動かないでください",
            "地震がきても、あわてて動かないでください",
            "地震がきてもあわてて動かないでください"
          ],
          answer: "地震[じしん]が 来[き]ても、あわてて 動[うご]かないでください",
          answerRomaji: "Jishin ga kite mo, awatete ugokanaide kudasai",
          explain: "Pola V-ても menyatakan \"meskipun...\". あわてて動[うご]かないでください berarti jangan panik dan tergesa-gesa bergerak saat guncangan masih berlangsung."
        },
        {
          id: "s2-c68-b",
          type: "audio-choice",
          instruction: "Dengarkan bunyi peringatan gempa darurat di ponsel pintar.",
          scenario: "Layar smartphone tiba-tiba berbunyi nyaring disertai notifikasi 「緊急[きんきゅう]地震[じしん]速報[そくほう]」.",
          prompt: "Apa yang terjadi dan langkah apa yang diminta dalam peringatan tersebut?",
          audio: "きんきゅうじしんそくほうです。つよいゆれがきます。すまほのあぷりでしんどをかくにんして、あたまをまもってつくえのしたにはいってください。",
          options: [
            "Salju tebal akan turun sehingga diminta menyalakan pendingin ruangan",
            "Kereta akan datang lima menit lebih cepat dari jadwal normal",
            "Guncangan kuat akan datang; lindungi kepala dan berlindung di bawah meja",
            "Jaringan internet sedang dirawat sehingga harus keluar ke jalan raya"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "緊急[きんきゅう]地震[じしん]速報[そくほう] adalah peringatan dini gempa lewat TV/smartphone. 強[つよ]い揺[ゆ]れ berarti guncangan kuat, dan 頭[あたま]を守[まも]る berarti melindungi kepala."
        },
        {
          id: "s2-c68-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan bahwa kereta berhenti karena topan.",
          scenario: "Kamu mengecek berita cuaca pagi ini di ponsel dan memberi tahu rekan kerjamu.",
          prompt: "Sampaikan: \"Kereta berhenti karena topan.\"",
          accepted: [
            "たいふうででんしゃがとまりました",
            "たいふうで でんしゃが とまりました",
            "台風で電車が止まりました",
            "台風で 電車が 止まりました",
            "たいふうのためにでんしゃがとまりました",
            "台風のために電車が止まりました",
            "たいふうででんしゃがとまっています",
            "台風で電車が止まっています"
          ],
          answer: "台風[たいふう]で 電車[でんしゃ]が 止[と]まりました",
          answerRomaji: "Taifuu de densha ga tomarimashita",
          explain: "Partikel で menyatakan sebab bencana (台風[たいふう]で = karena topan). 電車[でんしゃ]が止[と]まる berarti operasional kereta dihentikan."
        },
        {
          id: "s2-c68-d",
          type: "audio-choice",
          instruction: "Dengarkan siaran peringatan tsunami setelah gempa terjadi.",
          scenario: "Pengeras suara kota menyiarkan pengumuman darurat di daerah pesisir.",
          prompt: "Apa instruksi utama yang disampaikan kepada warga dekat laut?",
          audio: "つなみけいほうがでました。うみのちかくにいるひとは、すぐにたかいところへにげてください。",
          options: [
            "Segera mengungsi ke tempat yang tinggi bagi yang berada dekat laut",
            "Menunggu di tepi pantai untuk melihat perubahan warna air",
            "Mengendarai mobil melewati jembatan pesisir menuju pelabuhan",
            "Mengambil foto ombak lalu menunggu pengumuman berikutnya di rumah"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "津波[つなみ]警報[けいほう] adalah peringatan tsunami. 高[たか]いところへ逃[に]げる berarti segera menyelamatkan diri ke dataran tinggi."
        },
        {
          id: "s2-c68-e",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman berita hujan deras melalui radio dan aplikasi bencana.",
          scenario: "Daerahmu menerima peringatan curah hujan tinggi pada malam hari.",
          prompt: "Bahaya apa yang diminta untuk diwaspadai?",
          audio: "おおあめのため、かわのみずがふえています。あぶないので、かわのそばにちかづかないでください。すまほのハザードマップでひなんばしょもかくにんしてください。",
          options: [
            "Kekeringan panjang dan kekurangan air minum kota",
            "Kenaikan harga tiket bus akibat perbaikan jalan",
            "Kebakaran hutan di daerah pegunungan jauh",
            "Air sungai meluap; jangan mendekati sungai dan cek peta bahaya di ponsel"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "川[かわ]の水[みず]が増[ふ]えている berarti air sungai sedang naik. ハザードマップ adalah peta daerah rawan bencana dan lokasi evakuasi."
        }
      ]
    },
    "69": {
      candoNo: "69",
      lesson: 16,
      items: [
        {
          id: "s2-c69-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memperingatkan agar tidak memakai lift saat evakuasi.",
          scenario: "Dalam latihan evakuasi kantor, kamu mengingatkan rekan baru menuju pintu darurat.",
          prompt: "Sampaikan: \"Jangan menggunakan lift.\"",
          accepted: [
            "えれべーたーをつかわないでください",
            "エレベーターをつかわないでください",
            "エレベーターを使わないでください",
            "エレベーターを 使わないでください",
            "えれべーたーはつかえません",
            "エレベーターは使えません",
            "えれべーたーにのらないでください",
            "エレベーターに乗らないでください"
          ],
          answer: "エレベーターを 使[つか]わないでください",
          answerRomaji: "Erebeetaa o tsukawanaide kudasai",
          explain: "Saat kebakaran atau gempa, menggunakan lift berbahaya karena bisa berhenti mendadak. Gunakan V-ないでください untuk larangan langsung saat 避難[ひなん]訓練[くんれん]."
        },
        {
          id: "s2-c69-b",
          type: "audio-choice",
          instruction: "Dengarkan instruksi pemimpin latihan evakuasi di gedung kantor.",
          scenario: "Simulasi kebakaran dimulai pukul sepuluh pagi di seluruh lantai.",
          prompt: "Apa rute dan tempat berkumpul yang diinstruksikan?",
          audio: "ひなんくんれんをはじめます。はんかちでくちをおさえて、ひじょうかいだんでいっかいのちゅうしゃじょうへあつまってください。はしらないでください。",
          options: [
            "Naik lift menuju atap gedung sambil berlari secepatnya",
            "Tutup mulut dengan sapu tangan, turun lewat tangga darurat ke parkir lantai satu tanpa berlari",
            "Tetap duduk di meja masing-masing sampai sore hari",
            "Membuka seluruh jendela kaca lalu menunggu di dalam kamar mandi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "非常[ひじょう]階段[かいだん] adalah tangga darurat, dan ハンカチで口[くち]を押[お]さえる berarti menutup mulut/hidung dengan sapu tangan agar tidak menghirup asap."
        },
        {
          id: "s2-c69-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk meminta semua orang berbaris dan keluar lewat tangga.",
          scenario: "Kamu membantu mengarahkan kelompok siswa dalam simulasi gempa di sekolah.",
          prompt: "Sampaikan: \"Tolong keluar dengan tenang menggunakan tangga.\"",
          accepted: [
            "おちついてかいだんをつかってでてください",
            "おちついて、かいだんででてください",
            "落ち着いて階段を使って出てください",
            "落ち着いて階段で出てください",
            "落ち着いて、階段で出てください",
            "かいだんをつかってでてください",
            "階段を使って出てください",
            "かいだんででてください",
            "階段で出てください"
          ],
          answer: "落[お]ち着[つ]いて、階段[かいだん]で 出[で]てください",
          answerRomaji: "Ochitsuite, kaidan de dete kudasai",
          explain: "落[お]ち着[つ]いて berarti tetap tenang (jangan panik). 階段[かいだん]で出[で]る berarti keluar melalui tangga."
        },
        {
          id: "s2-c69-d",
          type: "audio-choice",
          instruction: "Dengarkan urutan cara memakai alat pemadam api ringan selama pelatihan.",
          scenario: "Petugas pemadam kebakaran memeragakan cara menggunakan 消火器[しょうかき].",
          prompt: "Langkah mana yang dilakukan pertama kali menurut instruksi?",
          audio: "しょうかきをつかうときは、まずきいろいぴんをぬきます。それから、ほーすをひにむけて、ればーをつよくにぎってください。",
          options: [
            "Menyiramkan air ember langsung ke tubuh alat pemadam",
            "Menekan tuas sekuat tenaga sebelum melepaskan selang",
            "Mencabut pin berwarna kuning terlebih dahulu, lalu arahkan selang ke api dan tekan tuas",
            "Melempar tabung pemadam ke tengah api dari jarak jauh"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Urutan standar pemakaian 消火器[しょうかき]: ①ピンを抜[ぬ]く (cabut pin) → ②ホースを向[む]ける (arahkan selang) → ③レバーを握[にぎ]る (tekan tuas)."
        },
        {
          id: "s2-c69-e",
          type: "audio-choice",
          instruction: "Dengarkan tiga kata kunci peringatan saat evakuasi di sekolah atau kantor Jepang.",
          scenario: "Instruktur mengulang semboyan keselamatan sebelum simulasi dimulai.",
          prompt: "Apa makna utama dari semboyan yang disebutkan?",
          audio: "おさない、はしらない、しゃべらない、もどらない、このよっつをまもってください。",
          options: [
            "Jangan mendorong, jangan berlari, jangan mengobrol, dan jangan kembali ke dalam",
            "Harus mendorong pintu, berlari cepat, berteriak keras, dan kembali mengambil tas",
            "Simpan semua barang berharga di luar gedung sebelum latihan dimulai",
            "Catat nama teman lalu pulang ke rumah masing-masing sendiri"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Semboyan 「お・は・し・も」 (押[お]さない・走[はし]らない・しゃべらない・戻[もど]らない) adalah aturan klasik latihan evakuasi di Jepang."
        }
      ]
    },
    "70": {
      candoNo: "70",
      lesson: 16,
      items: [
        {
          id: "s2-c70-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyarankan berlindung di bawah meja saat gempa.",
          scenario: "Teman asingmu bertanya hal pertama yang harus dilakukan bila gempa kuat datang saat sedang di dalam ruangan.",
          prompt: "Sampaikan: \"Saat gempa terjadi, masuklah ke bawah meja.\"",
          accepted: [
            "じしんがおこったときは、つくえのしたにはいってください",
            "じしんがおこったときはつくえのしたにはいってください",
            "地震が起こったときは机の下に入ってください",
            "地震が起こったときは、机の下に入ってください",
            "地震がおこったときは、机の下に入ってください",
            "じしんがきたらつくえのしたにはいってください",
            "地震が来たら机の下に入ってください",
            "地震がきたら机の下に入ってください"
          ],
          answer: "地震[じしん]が 起[お]こった ときは、机[つくえ]の 下[した]に 入[はい]ってください",
          answerRomaji: "Jishin ga okotta toki wa, tsukue no shita ni haitte kudasai",
          explain: "Pola 〜たときは menyatakan saat suatu kejadian terjadi. 机[つくえ]の下[した]に入[はい]る adalah tindakan perlindungan diri paling dasar saat gempa."
        },
        {
          id: "s2-c70-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan cara memeriksa keamanan sebelum keluar rumah pascagempa.",
          scenario: "Seorang petugas menjelaskan tindakan setelah guncangan pertama mereda.",
          prompt: "Tindakan apa yang diminta dilakukan setelah guncangan berhenti?",
          audio: "ゆれがおさまったら、がすのひをけして、でぐちをかくほするためにどあをあけてください。われものがゆかにおちているかもしれないので、くつをはいてください。",
          options: [
            "Menyalakan kompor gas untuk memasak air dan melepas sepatu",
            "Mengunci semua pintu dari dalam agar angin tidak masuk",
            "Melompat dari jendela lantai dua tanpa melihat ke bawah",
            "Mematikan gas, membuka pintu untuk jalur keluar, dan memakai sepatu karena pecahan kaca"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "揺[ゆ]れがおさまったら berarti setelah guncangan mereda. 出口[でぐち]を確保[かくほ]する berarti mengamankan jalur keluar, dan sepatu melindungi kaki dari pecahan kaca."
        },
        {
          id: "s2-c70-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengingatkan agar segera mematikan kompor setelah guncangan reda.",
          scenario: "Kamu menjelaskan langkah pencegahan kebakaran saat terjadi gempa di dapur.",
          prompt: "Sampaikan: \"Setelah guncangan reda, matikan apinya.\"",
          accepted: [
            "ゆれがおさまったら、ひをけしてください",
            "ゆれがおさまったらひをけしてください",
            "揺れがおさまったら火を消してください",
            "揺れがおさまったら、火を消してください",
            "ゆれがとまったらひをけしてください",
            "揺れが止まったら火を消してください"
          ],
          answer: "揺[ゆ]れが おさまったら、火[ひ]を 消[け]してください",
          answerRomaji: "Yure ga osamattara, hi o keshite kudasai",
          explain: "Pola 〜たら menyatakan urutan waktu bersyarat \"kalau/setelah ...\". 火[ひ]を消[け]す berarti mematikan api/kompor setelah guncangan berhenti agar tidak tersiram air panas."
        },
        {
          id: "s2-c70-d",
          type: "audio-choice",
          instruction: "Dengarkan panduan keselamatan ketika gempa terjadi saat berada di luar ruangan.",
          scenario: "Kamu berjalan di jalan kota yang dipenuhi gedung tinggi dan kaca.",
          prompt: "Tempat mana yang harus dijauhi saat berada di luar?",
          audio: "そとにいるときにじしんがきたら、びるのそばやまどがらすのしたから、はなれてください。ひろいこうえんなどのあんぜんなばしょへいどうしてください。",
          options: [
            "Taman luas yang terbuka dan jauh dari bangunan",
            "Dekat dinding gedung tinggi dan di bawah jendela kaca",
            "Tengah lapangan olahraga tanpa tiang listrik",
            "Area berkumpul resmi yang tertera di peta bencana"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "離[はな]れてください berarti menjauhlah dari tempat berbahaya seperti sisi gedung (ビルのそば) dan bawah jendela kaca (窓[まど]ガラスの下[した])."
        },
        {
          id: "s2-c70-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan tentang cara memakai peta bahaya digital di ponsel.",
          scenario: "Staf balai kota menganjurkan warga asing memeriksa informasi sebelum bencana datang.",
          prompt: "Informasi apa yang bisa dicek lewat aplikasi hazard map di ponsel?",
          audio: "すまほでハザードマップをひらくと、つなみやこうずいのきけんがあるばしょや、いちばんちかいひなんじょがわかります。",
          options: [
            "Jadwal film terbaru di bioskop terdekat minggu ini",
            "Daftar restoran yang memberikan diskon saat hujan",
            "Area rawan tsunami/banjir serta lokasi tempat evakuasi terdekat",
            "Nilai tukar mata uang asing di bank setempat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ハザードマップ menunjukkan 危険[きけん]がある場所[ばしょ] (area rawan bencana seperti 津波[つなみ]/洪水[こうずい]) dan 一番[いちばん]近[ちか]い避難所[ひなんじょ] (shelter terdekat)."
        }
      ]
    },
    "71": {
      candoNo: "71",
      lesson: 16,
      items: [
        {
          id: "s2-c71-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan lokasi tempat pengungsian.",
          scenario: "Listrik padam setelah gempa besar dan kamu bertanya kepada warga sekitar di jalan.",
          prompt: "Tanyakan: \"Permisi, di mana tempat pengungsiannya?\"",
          accepted: [
            "すみません、ひなんじょはどこですか",
            "すみませんひなんじょはどこですか",
            "すみません、避難所はどこですか",
            "すみません避難所はどこですか",
            "ひなんじょはどこですか",
            "避難所はどこですか",
            "ひなんばしょはどこですか",
            "避難場所はどこですか"
          ],
          answer: "すみません、避難所[ひなんじょ]は どこですか",
          answerRomaji: "Sumimasen, hinanjo wa doko desu ka",
          explain: "避難所[ひなんじょ] adalah tempat pengungsian resmi (biasanya sekolah dasar/SMP atau balai warga). Ini kalimat paling penting saat darurat."
        },
        {
          id: "s2-c71-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban warga saat kamu bertanya di mana bisa mengisi daya ponsel dan mendapat air.",
          scenario: "Kamu baru tiba di sekitar gedung sekolah yang dijadikan posko darurat.",
          prompt: "Fasilitas apa yang tersedia di ruang olahraga (taiikukan) sekolah tersebut?",
          audio: "のみみずはしょうがっこうのこうていでくばっています。すまほのじゅうでんができるすぺーすは、たいいくかんのいりぐちにあります。",
          options: [
            "Air minum dibagikan di halaman sekolah dan tempat mengisi daya ponsel ada di pintu masuk gedung olahraga",
            "Air minum hanya dijual mahal di luar kota dan tidak ada listrik sama sekali",
            "Seluruh warga harus pulang ke rumah karena posko sedang direnovasi",
            "Ponsel harus diserahkan kepada polisi untuk disimpan sampai minggu depan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "飲[の]み水[みず]を配[くば]っている berarti membagikan air minum, dan 充電[じゅうでん]ができる berarti bisa mengecas ponsel."
        },
        {
          id: "s2-c71-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan apakah ada air minum.",
          scenario: "Kamu bertanya kepada petugas relawan di posko darurat mengenai persediaan kebutuhan dasar.",
          prompt: "Tanyakan: \"Apakah ada air minum?\"",
          accepted: [
            "のみみずはありますか",
            "のみみず ありますか",
            "飲み水はありますか",
            "飲み水は ありますか",
            "みずはありますか",
            "水はありますか",
            "のみものありますか",
            "飲み物はありますか"
          ],
          answer: "飲[の]み水[みず]は ありますか",
          answerRomaji: "Nomimizu wa arimasu ka",
          explain: "飲[の]み水[みず] secara spesifik berarti air bersih layak minum (berbeda dari air toilet/mencuci)."
        },
        {
          id: "s2-c71-d",
          type: "audio-choice",
          instruction: "Dengarkan jawaban petugas shelter saat kamu menanyakan kondisi jalan ke stasiun.",
          scenario: "Kamu ingin mengecek apakah aman untuk berjalan kaki ke stasiun terdekat.",
          prompt: "Mengapa jalan ke stasiun saat ini tidak boleh dilewati?",
          audio: "えきへいくみちは、かべがくずれていてあぶないので、いまはとおれません。ひろいおおどおりのほうをつかってください。",
          options: [
            "Jalan ditutup sementara untuk festival kembang api malam",
            "Ada pasar pagi yang baru dibuka di sepanjang jalan tersebut",
            "Bus gratis sedang parkir memanjang di depan stasiun",
            "Tembok runtuh dan berbahaya; gunakan jalan raya yang lebar sebagai gantinya"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "壁[かべ]が崩[くず]れている berarti tembok/dinding runtuh, dan 通[とお]れません berarti tidak bisa dilewati."
        },
        {
          id: "s2-c71-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan relawan kepada pengungsi di posko bencana.",
          scenario: "Seorang petugas berrompi kuning menghampirimu untuk memastikan kondisimu.",
          prompt: "Apa yang sedang ditanyakan petugas tersebut?",
          audio: "けがはありませんか。ぐあいがわるいところがあったら、すぐにおしえてください。",
          options: [
            "Di mana kamu membeli jaket musim dingin yang sedang dipakai",
            "Apakah kamu terluka atau merasa kurang sehat, jika ada segera beri tahu",
            "Berapa nomor rekening bank untuk membayar sewa tenda",
            "Kapan terakhir kali kamu berlibur ke luar negeri"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "けがはありませんか berarti apakah tidak ada luka, dan 具合[ぐあい]が悪[わる]い berarti kondisi badan tidak enak/sakit."
        }
      ]
    },
    "72": {
      candoNo: "72",
      lesson: 16,
      items: [
        {
          id: "s2-c72-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan perlunya menyiapkan tas siaga bencana.",
          scenario: "Kamu membaca brosur 防災[ぼうさい]パンフレット dan menyarankan teman serumah agar lebih siap.",
          prompt: "Sampaikan: \"Ayo siapkan air dan senter sebelumnya.\"",
          accepted: [
            "みずとかいちゅうでんとうをじゅんびしておきましょう",
            "みずと かいちゅうでんとうを じゅんびしておきましょう",
            "水と懐中電灯を準備しておきましょう",
            "水と 懐中電灯を 準備しておきましょう",
            "みずとかいちゅうでんとうをよういしておきましょう",
            "水と懐中電灯を用意しておきましょう"
          ],
          answer: "水[みず]と 懐中電灯[かいちゅうでんとう]を 準備[じゅんび]しておきましょう",
          answerRomaji: "Mizu to kaichuudentou o junbi shite okimashou",
          explain: "Pola V-ておきます menyatakan persiapan terlebih dahulu untuk keadaan di masa depan, seperti menyiapkan 水[みず] dan 懐中電灯[かいちゅうでんとう] (senter)."
        },
        {
          id: "s2-c72-b",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan isi brosur bencana mengenai stok makanan dan air di rumah.",
          scenario: "Brosur berbahasa Jepang sederhana menyarankan keluarga menyimpan cadangan darurat.",
          prompt: "Minimal berapa hari persediaan air dan makanan yang disarankan?",
          audio: "みずやたべものは、かぞくのぶんをすくなくともみっかぶん、できればいっしゅうかんぶんよういしておいてください。みずはひとりいちにちさんりっとるがめやすです。",
          options: [
            "Cukup setengah hari untuk seluruh anggota keluarga",
            "Hanya satu botol kecil per keluarga selama sebulan",
            "Minimal 3 hari, sebaiknya 1 minggu (patokan 3 liter air per orang per hari)",
            "Tidak perlu menyimpan apa pun karena semua toko selalu buka"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "少[すく]なくとも3日分[みっかぶん]、できれば1週間分[いっしゅうかんぶん] berarti minimal untuk 3 hari dan jika memungkinkan 1 minggu; patokan air 3 liter per orang per hari."
        },
        {
          id: "s2-c72-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyebut daftar isi penting tas darurat (paspor dan obat).",
          scenario: "Kamu mengecek ulang barang bawaan di tas siaga bencana bersama pasanganmu.",
          prompt: "Sampaikan: \"Jangan lupa membawa obat dan salinan paspor.\"",
          accepted: [
            "くすりとぱすぽーとのこぴーをわすれないでください",
            "くすりとぱすぽーとのコピーをわすれないでください",
            "薬とパスポートのコピーを忘れないでください",
            "薬と パスポートの コピーを 忘れないでください",
            "くすりとパスポートのコピーを忘れないでください"
          ],
          answer: "薬[くすり]と パスポートの コピーを 忘[わす]れないでください",
          answerRomaji: "Kusuri to pasupooto no kopii o wasurenaide kudasai",
          explain: "Untuk warga asing di Jepang, brosur 防災[ぼうさい] selalu mengingatkan membawa 薬[くすり] (obat pribadi) dan salinan パスポート serta 在留[ざいりゅう]カード."
        },
        {
          id: "s2-c72-d",
          type: "audio-choice",
          instruction: "Dengarkan informasi cara menghubungi keluarga saat jaringan telepon sibuk setelah bencana.",
          scenario: "Di halaman belakang brosur dijelaskan tentang layanan pesan darurat 171 dan web.",
          prompt: "Layanan apa yang dijelaskan dalam brosur tersebut?",
          audio: "でんわがつながりにくいときは、さいがいようでんごんだいやるいち・なな・いち、またはすまほのでんごんばんをつかって、かぞくにぶじをしらせてください。",
          options: [
            "Layanan pesan darurat 171 atau papan pesan ponsel untuk mengabari kondisi selamat",
            "Mengirim kartu pos biasa tanpa perangko ke luar negeri",
            "Memesan layanan taksi agar sopir mengantarkan surat ke keluarga",
            "Mematikan ponsel sepenuhnya selama tujuh hari berturut-turut"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "災害[さいがい]用[よう]伝言[でんごん]ダイヤル171 dan 伝言板[でんごんばん] adalah sistem nasional Jepang untuk meninggalkan pesan kondisi selamat (無事[ぶじ])."
        },
        {
          id: "s2-c72-e",
          type: "audio-choice",
          instruction: "Dengarkan aturan dasar yang ditulis di brosur untuk tinggal bersama di shelter.",
          scenario: "Ada bagian 「避難所[ひなんじょ]でのルール」 dalam brosur keselamatan.",
          prompt: "Etika mana yang diminta agar dipatuhi selama di tempat pengungsian?",
          audio: "よるはみんなでしずかにして、ごみをじぶんでもちかえったり、わけてすてたりしてください。",
          options: [
            "Memutar musik keras di malam hari supaya ruangan terasa ramai",
            "Meninggalkan seluruh sampah makanan di dekat pintu masuk",
            "Membawa masuk hewan peliharaan besar ke tengah area tidur tanpa izin",
            "Tenang pada malam hari dan membawa pulang atau memilah sampah masing-masing"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "静[しず]かにして (menjaga ketenangan malam hari) dan ごみを分[わ]けて捨[す]てる (memilah sampah) adalah tata tertib penting di 避難所[ひなんじょ]."
        }
      ]
    },

    // ── Bab 17 (Can-do 73–75) ────────────────────────────────────────────────
    "73": {
      candoNo: "73",
      lesson: 17,
      items: [
        {
          id: "s2-c73-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengatakan bahwa bahasa Jepangmu jadi lebih bisa diucapkan dibanding dulu.",
          scenario: "Teman lamamu bertanya perkembangan hidupmu setelah satu tahun tinggal di Jepang.",
          prompt: "Sampaikan: \"Bahasa Jepang saya menjadi lebih bisa diucapkan daripada dulu.\"",
          accepted: [
            "にほんごがまえよりはなせるようになりました",
            "にほんごが まえより はなせるように なりました",
            "日本語が前より話せるようになりました",
            "日本語が 前より 話せるようになりました",
            "まえよりにほんごがはなせるようになりました",
            "前より日本語が話せるようになりました"
          ],
          answer: "日本語[にほんご]が 前[まえ]より 話[はな]せるようになりました",
          answerRomaji: "Nihongo ga mae yori hanaseru you ni narimashita",
          explain: "Pola V(potensial)-ようになりました menyatakan perubahan kemampuan positif yang tercapai seiring waktu."
        },
        {
          id: "s2-c73-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita seorang pekerja asing tentang perubahan hidupnya di Jepang.",
          scenario: "Ia membandingkan kondisi bulan pertama tiba dengan sekarang.",
          prompt: "Perubahan apa yang dirasakannya sejak tinggal di Jepang?",
          audio: "にほんにきたばかりのころは、でんしゃののりかえもむずかしかったです。でもいまは、あぷりをつかわなくてもだいたいわかるし、にほんのともだちもできました。",
          options: [
            "Sekarang merasa semakin bingung naik kereta dan kehilangan semua teman",
            "Dulu sulit ganti kereta, tapi sekarang sudah paham tanpa aplikasi dan punya teman Jepang",
            "Sekarang memilih tidak pernah naik kereta dan hanya tinggal di dalam kamar",
            "Dulu sudah fasih segalanya sehingga tidak perlu belajar lagi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "来[き]たばかりのころ berarti ketika baru saja datang, dan 乗[の]り換[か]え berarti transit/ganti kereta."
        },
        {
          id: "s2-c73-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengatakan bahwa kamu sudah terbiasa dengan kehidupan di Jepang.",
          scenario: "Tetangga menyapamu ramah dan menanyakan apakah kamu sudah nyaman tinggal di lingkungan baru.",
          prompt: "Sampaikan: \"Saya sudah terbiasa dengan kehidupan di Jepang.\"",
          accepted: [
            "にほんのせいかつになれました",
            "にほんの せいかつに なれました",
            "日本の生活に慣れました",
            "日本の 生活に 慣れました",
            "せいかつになれました",
            "生活に慣れました",
            "もうなれました",
            "もう慣れました"
          ],
          answer: "日本[にほん]の 生活[せいかつ]に 慣[な]れました",
          answerRomaji: "Nihon no seikatsu ni naremashita",
          explain: "慣[な]れました (terbiasa) selalu berpasangan dengan partikel に: 「hal」に 慣[な]れました."
        },
        {
          id: "s2-c73-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita mahasiswa asing mengenai kebiasaan barunya sehari-hari.",
          scenario: "Ia sedang berbicara dengan guru kelas mengenai makanan dan pembayaran.",
          prompt: "Hal baru apa yang kini bisa ia lakukan dengan lancar?",
          audio: "さいしょはすーぱーのかいものがたいへんでしたが、いまはきゃっしゅれすけっさいにもなれて、じぶんでわしょくもつくれるようになりました。",
          options: [
            "Membayar tunai hanya dengan mata uang asing di toko tradisional",
            "Membuka restoran masakan Prancis di pusat kota Tokyo",
            "Sudah terbiasa pembayaran nontunai dan sekarang bisa memasak masakan Jepang sendiri",
            "Berhenti memasak sepenuhnya dan makan di luar setiap malam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "キャッシュレス決済[けっさい] berarti pembayaran nontunai (QR/IC/kartu), dan 和食[わしょく]を作[つく]れるようになりました berarti menjadi bisa memasak masakan Jepang."
        },
        {
          id: "s2-c73-e",
          type: "audio-choice",
          instruction: "Dengarkan kalimat yang menggambarkan perubahan pola makan seseorang.",
          scenario: "Seorang rekan bercerita tentang hal yang dulu tidak bisa dimakannya.",
          prompt: "Makanan apa yang dulu tidak ia makan tapi sekarang bisa dimakan?",
          audio: "まえはなっとうがたべられませんでしたが、さいきんはあさごはんによくたべるようになりました。",
          options: [
            "Sekarang ia sering sarapan natto meski dulu tidak bisa memakannya",
            "Dulu ia suka natto, tetapi sekarang alergi dan tidak boleh memakannya",
            "Ia hanya makan natto ketika kembali ke negara asalnya",
            "Ia tidak pernah mencoba makanan Jepang sejak tiba"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "前[まえ]は食[た]べられませんでしたが...食[た]べるようになりました menunjukkan perubahan kebiasaan dari tidak bisa menjadi terbiasa makan."
        }
      ]
    },
    "74": {
      candoNo: "74",
      lesson: 17,
      items: [
        {
          id: "s2-c74-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menceritakan bahwa awalnya banyak kata yang tidak kamu tahu.",
          scenario: "Atasanmu menanyakan bagaimana pengalaman bulan-bulan pertamamu bekerja di pabrik/kantor.",
          prompt: "Sampaikan: \"Karena banyak kata yang tidak saya tahu, dulu terasa berat.\"",
          accepted: [
            "しらないことばがおおくてたいへんでした",
            "しらない ことばが おおくて たいへんでした",
            "知らないことばが多くて大変でした",
            "知らない言葉が多くて大変でした",
            "知らない 言葉が 多くて 大変でした",
            "わからないことばがおおくてたいへんでした",
            "分からない言葉が多くて大変でした"
          ],
          answer: "知[し]らない ことばが 多[おお]くて 大変[たいへん]でした",
          answerRomaji: "Shiranai kotoba ga ookute taihen deshita",
          explain: "Bentuk て pada kata sifat い (多[おお]くて) menyatakan sebab/alasan ringan dalam cerita pengalaman kerja masa lalu."
        },
        {
          id: "s2-c74-b",
          type: "audio-choice",
          instruction: "Dengarkan laporan perkembangan kerja karyawan baru kepada seniornya.",
          scenario: "Mereka mengobrol singkat saat jeda kopi di ruang istirahat kantor.",
          prompt: "Bagian pekerjaan mana yang masih dirasa sulit bagi pembicara?",
          audio: "しごとのながれはずいぶんおぼえて、みすもすくなくなりました。でも、まだけいごやでんわたいおうはむずかしいです。",
          options: [
            "Mengingat alur kerja dasar dan mencatat jam masuk kerja",
            "Menghidupkan komputer dan membuka pesan email pagi",
            "Menemukan lokasi ruang istirahat dan mesin penjual minuman",
            "Menggunakan bahasa hormat (keigo) dan melayani panggilan telepon"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ミスも少[すく]なくなりました berarti kesalahan sudah berkurang, tetapi 敬語[けいご] (bahasa hormat) dan 電話[でんわ]対応[たいおう] (melayani telepon) masih sulit."
        },
        {
          id: "s2-c74-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengatakan bahwa kesalahan di tempat kerja sudah berkurang.",
          scenario: "Dalam evaluasi kerja singkat, kamu menyampaikan progres positifmu kepada rekan kantor.",
          prompt: "Sampaikan: \"Sekarang menjadi tidak banyak membuat kesalahan (sudah berkurang).\"",
          accepted: [
            "みすをしなくなりました",
            "ミスをしなくなりました",
            "みすがすくなくなりました",
            "ミスが少なくなりました",
            "まちがいがすくなくなりました",
            "間違いが少なくなりました",
            "あまりみすをしなくなりました",
            "あまりミスをしなくなりました"
          ],
          answer: "ミスが 少[すく]なくなりました",
          answerRomaji: "Misu ga sukunaku narimashita",
          explain: "Untuk melaporkan perkembangan kerja yang positif, gunakan ミスが少[すく]なくなりました atau ミスをしなくなりました (pola 〜なくなりました = jadi tidak lagi)."
        },
        {
          id: "s2-c74-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan tentang penggunaan alat kerja digital di tim.",
          scenario: "Rekan kerja menceritakan pengalamannya menggunakan aplikasi chat dan rapat daring kantor.",
          prompt: "Perubahan apa yang dirasakan pembicara terhadap rapat daring?",
          audio: "おんらいんかいぎやちゃっとでしつもんするのも、さいきんはやっとなれてきて、じぶんのいけんがすこしいえるようになりました。",
          options: [
            "Ia memutuskan berhenti mengikuti semua rapat tim secara daring",
            "Sudah mulai terbiasa bertanya lewat chat/rapat daring dan bisa sedikit menyampaikan pendapat",
            "Ia mengeluh karena rekan kerja tidak pernah membalas pesan chat",
            "Ia diminta kembali mengirim laporan menggunakan mesin faks kertas"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "自分[じぶん]の意見[いけん]が少[すこ]し言[い]えるようになりました berarti kini mulai bisa sedikit mengungkapkan pendapat pribadi dalam rapat."
        },
        {
          id: "s2-c74-e",
          type: "audio-choice",
          instruction: "Dengarkan evaluasi diri seorang pekerja setelah enam bulan bekerja.",
          scenario: "Ia bercerita kepada mentornya tentang kecepatan kerjanya sekarang.",
          prompt: "Apa perubahan kecepatan kerjanya dibanding enam bulan lalu?",
          audio: "はんとしまえはさぎょうにとてもじかんがかかりましたが、いまはまえよりずっとはやくできるようになりました。",
          options: [
            "Sekarang pekerjaannya membutuhkan waktu dua kali lebih lama",
            "Tidak ada perubahan apa pun sejak hari pertama masuk",
            "Sekarang jauh lebih cepat mengerjakan tugas dibanding setengah tahun lalu",
            "Sekarang ia memindahkan seluruh tugasnya kepada karyawan magang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "前[まえ]よりずっと早[はや]くできるようになりました berarti sudah bisa melakukannya jauh lebih cepat daripada sebelumnya."
        }
      ]
    },
    "75": {
      candoNo: "75",
      lesson: 17,
      items: [
        {
          id: "s2-c75-a",
          type: "type-answer",
          instruction: "Tulis kalimat pembuka pesan bahasa Jepang yang sopan untuk menyapa guru bahasa Jepang.",
          scenario: "Sudah beberapa bulan tidak bertemu, dan kamu ingin mengirim pesan kabar terbaru (近況[きんきょう]報告[ほうこく]) kepada gurumu.",
          prompt: "Tulis: \"Halo sensei, lama tidak berjumpa. Apakah sehat?\"",
          accepted: [
            "せんせい、おひさしぶりです。おげんきですか",
            "せんせいおひさしぶりですおげんきですか",
            "先生、お久しぶりです。お元気ですか",
            "先生お久しぶりですお元気ですか",
            "先生、お久しぶりです。お元気ですか？",
            "おひさしぶりです。おげんきですか",
            "お久しぶりです。お元気ですか"
          ],
          answer: "先生[せんせい]、お久[ひさ]しぶりです。お元気[げんき]ですか",
          answerRomaji: "Sensei, ohisashiburi desu. Ogenki desu ka",
          explain: "Pesan 近況[きんきょう]報告[ほうこく] kepada guru biasanya diawali sapaan sopan お久[ひさ]しぶりです dan menanyakan kabar お元気[げんき]ですか."
        },
        {
          id: "s2-c75-b",
          type: "audio-choice",
          instruction: "Dengarkan pesan suara/teks kabar terbaru dari seorang murid kepada gurunya.",
          scenario: "Murid tersebut pindah kerja ke kota lain setengah tahun yang lalu.",
          prompt: "Kabar apa yang disampaikan murid kepada gurunya?",
          audio: "せんせい、おひさしぶりです。おおさかのしごとにすこしずつなれてきました。いっしゅうかんににかい、ちかくのにほんごきょうしつにかよっています。",
          options: [
            "Mulai terbiasa bekerja di Osaka dan rutin datang ke kelas bahasa Jepang dua kali seminggu",
            "Berhenti bekerja di Osaka dan sedang mencari pekerjaan baru di Eropa",
            "Tidak pernah belajar bahasa Jepang lagi sejak pindah kota",
            "Mengajak guru pindah rumah ke sebelah apartemennya minggu depan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "少[すこ]しずつ慣[な]れてきました berarti perlahan mulai terbiasa, dan 週[しゅう]に2回[にかい]通[かよ]っています berarti rutin pergi dua kali seminggu."
        },
        {
          id: "s2-c75-c",
          type: "type-answer",
          instruction: "Tulis kalimat penutup pesan yang ramah untuk guru bahasa Jepangmu.",
          scenario: "Di akhir pesan kabar terbaru via email/LINE, kamu berharap bisa bertemu lagi lain kali.",
          prompt: "Tulis: \"Jaga kesehatan ya. Mari bertemu lagi nanti.\"",
          accepted: [
            "おからだにきをつけてください。またあいましょう",
            "お体に気をつけてください。また会いましょう",
            "お体に気をつけてください。またあいましょう",
            "からだにきをつけてください。またあいましょう",
            "体に気をつけてください。また会いましょう",
            "おげんきで。またあいましょう",
            "お元気で。また会いましょう"
          ],
          answer: "お体[からだ]に 気[き]をつけてください。また 会[あ]いましょう",
          answerRomaji: "O-karada ni ki o tsukete kudasai. Mata aimashou",
          explain: "Kalimat お体[からだ]に気[き]をつけてください adalah bentuk perhatian hangat yang sangat wajar untuk menutup pesan kepada guru atau senior."
        },
        {
          id: "s2-c75-d",
          type: "audio-choice",
          instruction: "Dengarkan isi pesan email singkat seorang lulusan kepada dosennya.",
          scenario: "Ia mengirim kabar setelah berhasil lulus ujian sertifikasi bahasa.",
          prompt: "Pencapaian apa yang sedang dikabarkan?",
          audio: "せんせいのおかげで、せんげつのにほんごのしけんにごうかくすることができました。ほんとうにありがとうございました。",
          options: [
            "Gagal menghadiri wawancara kerja karena bangun kesiangan",
            "Meminta izin tidak masuk kelas karena sedang demam",
            "Membatalkan rencana belajar di Jepang bulan depan",
            "Berhasil lulus ujian bahasa Jepang bulan lalu berkat bantuan guru"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "先生[せんせい]のおかげで berarti berkat jasa/dukungan guru, dan 合格[ごうかく]する berarti lulus ujian."
        },
        {
          id: "s2-c75-e",
          type: "audio-choice",
          instruction: "Dengarkan kalimat lanjutan pesan kabar via aplikasi chat.",
          scenario: "Murid ingin melampirkan foto kegiatan terbarunya kepada guru.",
          prompt: "Apa tujuan murid mengirim foto tersebut?",
          audio: "しゃしんをおくりますね。しゅうまつに、しょくばのひとたちとふじさんへいきました。とてもたのしかったです。",
          options: [
            "Meminta guru memperbaiki kualitas warna foto yang buram",
            "Berbagi foto kenangan saat pergi ke Gunung Fuji bersama rekan kerja akhir pekan lalu",
            "Mengirim bukti pembayaran biaya kursus bulan depan",
            "Melaporkan lokasi kehilangan dompet di sekitar stasiun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "Dalam pesan 近況[きんきょう]報告[ほうこく], melampirkan foto liburan singkat bersama rekan kerja merupakan cara akrab menjaga silaturahmi."
        }
      ]
    },

    // ── Bab 18 (Can-do 76–78) ────────────────────────────────────────────────
    "76": {
      candoNo: "76",
      lesson: 18,
      items: [
        {
          id: "s2-c76-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyatakan cita-cita mendirikan perusahaan sendiri di masa depan.",
          scenario: "Dalam diskusi kelas mengenai rencana masa depan, guru meminta semua orang menceritakan impiannya.",
          prompt: "Sampaikan: \"Di masa depan, saya berniat mendirikan perusahaan sendiri.\"",
          accepted: [
            "しょうらい、じぶんのかいしゃをつくろうとおもいます",
            "しょうらいじぶんのかいしゃをつくろうとおもいます",
            "将来、自分の会社を作ろうと思います",
            "将来自分の会社を作ろうと思います",
            "将来、自分の会社をつくろうと思います",
            "将来自分の会社をつくろうと思います",
            "しょうらい、じぶんのかいしゃをつくりたいです",
            "将来、自分の会社を作りたいです"
          ],
          answer: "将来[しょうらい]、自分[じぶん]の 会社[かいしゃ]を 作[つく]ろうと 思[おも]います",
          answerRomaji: "Shourai, jibun no kaisha o tsukurou to omoimasu",
          explain: "Bentuk ajakan (volitional) + と思[おも]います (作[つく]ろうと思[おも]います) dipakai untuk mengungkapkan tekad atau rencana masa depan yang sudah mulai dipikirkan."
        },
        {
          id: "s2-c76-b",
          type: "audio-choice",
          instruction: "Dengarkan seorang teman yang menceritakan impian pekerjaannya.",
          scenario: "Saat makan siang perpisahan, ia berbagi targetnya setelah pulang ke negara asal.",
          prompt: "Apa impian yang ingin diwujudkan oleh pembicara?",
          audio: "くににかえったら、にほんでならったぎじゅつをつかって、ちいさなすしのみせをひらこうとおもいます。りょこうにきたひともよべるようにしたいです。",
          options: [
            "Pensiun dini dan tidak pernah bekerja lagi di bidang makanan",
            "Bekerja sebagai pengemudi kereta peluru di Jepang selamanya",
            "Membuka kedai sushi kecil di negara asal memakai keahlian dari Jepang",
            "Menulis buku sejarah kuno tentang kerajaan Eropa"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "店[みせ]を開[ひら]こうと思[おも]います berarti berniat membuka toko/kedai memakai 技術[ぎじゅつ] (keahlian/teknik) yang dipelajari di Jepang."
        },
        {
          id: "s2-c76-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengatakan bahwa kamu ingin menjadi koki sushi.",
          scenario: "Kamu bercerita kepada rekan kerja tentang alasanmu belajar memasak dengan tekun di Jepang.",
          prompt: "Sampaikan: \"Saya ingin menjadi koki sushi.\"",
          accepted: [
            "すしのしょくにんになりたいです",
            "すしの しょくにんに なりたいです",
            "すしの職人になりたいです",
            "寿司の職人になりたいです",
            "すししょくにんになりたいです",
            "寿司職人になりたいです"
          ],
          answer: "すしの 職人[しょくにん]に なりたいです",
          answerRomaji: "Sushi no shokunin ni naritai desu",
          explain: "Pola 「profesi」になりたいです menyatakan cita-cita. 職人[しょくにん] berarti perajin/juru masak ahli (artisan)."
        },
        {
          id: "s2-c76-d",
          type: "audio-choice",
          instruction: "Dengarkan rencana studi dan karier seorang pemuda di Jepang.",
          scenario: "Ia menjelaskan langkah konkretnya untuk tahun depan.",
          prompt: "Target apa yang sedang ia kejar tahun depan?",
          audio: "らいねんはえぬさんのしけんにごうかくするために、まいにちおかねをためながら、おんらいんでべんきょうをつづけようとおもっています。",
          options: [
            "Lulus ujian N3 tahun depan sambil menabung dan belajar daring setiap hari",
            "Berhenti belajar bahasa Jepang mulai minggu depan",
            "Menjual semua bukunya dan langsung pulang besok pagi",
            "Berlibur keliling dunia sepanjang tahun tanpa menabung"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "合格[ごうかく]するために berarti demi lulus ujian, お金[かね]を貯[た]めながら berarti sambil menabung uang, dan 続[つづ]けようと思[おも]っています berarti berencana terus melanjutkan."
        },
        {
          id: "s2-c76-e",
          type: "audio-choice",
          instruction: "Dengarkan harapan seseorang mengenai hobinya di masa depan.",
          scenario: "Ia ingin menggabungkan kemampuan bahasa Jepang dan keterampilannya membuat konten.",
          prompt: "Proyek apa yang ingin ia buat?",
          audio: "じぶんのしゃしんやどうがで、にほんといんどねしあのみりょくをしょうかいするちゃんねるをつくりたいです。",
          options: [
            "Mendirikan pabrik pakaian olahraga di pegunungan",
            "Membuka klinik gigi khusus wisatawan asing",
            "Bekerja di gudang pelabuhan sepanjang malam",
            "Membuat kanal foto/video yang memperkenalkan daya tarik Jepang dan Indonesia"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "魅力[みりょく]を紹介[しょうかい]する berarti memperkenalkan daya tarik/keindahan. Ini impian modern yang sangat relevan bagi generasi muda."
        }
      ]
    },
    "77": {
      candoNo: "77",
      lesson: 18,
      items: [
        {
          id: "s2-c77-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengungkapkan bahwa awalnya kamu sangat bersusah payah.",
          scenario: "Kamu memberi semangat kepada adik tingkat yang baru tiba di Jepang dengan menceritakan pengalaman awalmu.",
          prompt: "Sampaikan: \"Awalnya saya benar-benar kesulitan, lho.\"",
          accepted: [
            "さいしょはすごくくろうしたよ",
            "さいしょはすごくくろうしました",
            "最初はすごく苦労したよ",
            "最初はすごく苦労しました",
            "最初は すごく 苦労したよ",
            "さいしょはとてもたいへんでした",
            "最初はとても大変でした"
          ],
          answer: "最初[さいしょ]は すごく 苦労[くろう]したよ",
          answerRomaji: "Saisho wa sugoku kurou shita yo",
          explain: "苦労[くろう]する berarti mengalami kesulitan/perjuangan keras. Bentuk santai 〜したよ dipakai saat berbagi pengalaman akrab kepada junior."
        },
        {
          id: "s2-c77-b",
          type: "audio-choice",
          instruction: "Dengarkan nasihat dari senior yang sudah 10 tahun tinggal di Jepang.",
          scenario: "Ia berbagi tips bagi pendatang baru agar tidak mudah stres.",
          prompt: "Nasihat utama apa yang diberikan senior tersebut?",
          audio: "まちがえてもいいから、どんどんにほんごをはなしたほうがいいよ。わからないことがあったら、ひとりでなやまないで、まわりのひとにきいてみて。",
          options: [
            "Jangan berbicara sebelum tata bahasa sempurna seratus persen",
            "Jangan takut salah dan teruslah berbicara; kalau bingung tanyakan ke orang sekitar",
            "Selesaikan seluruh masalah seorang diri tanpa bertanya kepada siapa pun",
            "Hindari berbicara dengan rekan kerja Jepang selama tiga tahun pertama"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "間違[まちが]えてもいいから berarti tidak apa-apa jika salah, dan 一人[ひとり]で悩[なや]まないで berarti jangan memendam/bingung sendirian."
        },
        {
          id: "s2-c77-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menasihati agar jangan memaksakan diri dan menjaga kesehatan.",
          scenario: "Teman barumu sering lembur di bulan pertamanya bekerja di Jepang.",
          prompt: "Sampaikan: \"Jangan terlalu memaksakan diri ya.\"",
          accepted: [
            "むりをしないでください",
            "むりをしないでね",
            "無理をしないでください",
            "無理をしないでね",
            "むりしないでください",
            "無理しないでください",
            "むりしないでね",
            "無理しないでね"
          ],
          answer: "無理[むり]を しないでください",
          answerRomaji: "Muri o shinaide kudasai",
          explain: "無理[むり]をする berarti memaksakan diri melampaui batas. Nasihat 無理[むり]をしないで(ください) sangat sering dipakai senior kepada pekerja baru."
        },
        {
          id: "s2-c77-d",
          type: "audio-choice",
          instruction: "Dengarkan saran senior tentang cara mengatur keuangan saat tinggal di Jepang.",
          scenario: "Ia menceritakan penyesalannya ketika pertama kali menerima gaji.",
          prompt: "Apa yang disarankan senior mengenai uang bulanan?",
          audio: "きゅうりょうをもらったら、ぜんぶつかわないで、まいにちのせいかつひとはべつに、きんきゅうようのおかねもすこしずつためておいたほうがいいよ。",
          options: [
            "Menghabiskan seluruh gaji di minggu pertama untuk berpesta",
            "Meminjam uang dari kartu kredit untuk setiap pembelian kecil",
            "Tidak menghabiskan semua gaji dan menyisihkan tabungan darurat sedikit demi sedikit",
            "Menyimpan seluruh uang tunai di bawah bantal tempat tidur"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "緊急[きんきゅう]用[よう]のお金[かね] adalah dana darurat. 貯[た]めておいたほうがいいよ adalah saran halus untuk menabung sedikit demi sedikit."
        },
        {
          id: "s2-c77-e",
          type: "audio-choice",
          instruction: "Dengarkan nasihat tentang cara memanfaatkan komunitas lokal dan aplikasi belajar.",
          scenario: "Senior menceritakan bagaimana ia cepat akrab dengan kehidupan kota.",
          prompt: "Cara apa yang disarankan untuk mempercepat adaptasi di Jepang?",
          audio: "ちいきのおまつりやしゅみのさーくるにさんかすると、にほんごもじょうずになるし、こまったときにたすけてくれるともだちもできるよ。",
          options: [
            "Ikut festival lokal atau komunitas hobi agar bahasa meningkat dan dapat teman penolong",
            "Menutup diri di kamar sepanjang akhir pekan agar tidak lelah",
            "Menolak semua undangan acara perusahaan maupun tetangga",
            "Berhenti menonton berita lokal dan hanya berbicara bahasa ibu setiap saat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "地域[ちいき]のお祭[まつ]り (festival lokal) dan 趣味[しゅみ]のサークル (komunitas hobi) membantu memperluas jaringan 助[たす]けてくれる友達[ともだち] (teman yang siap membantu)."
        }
      ]
    },
    "78": {
      candoNo: "78",
      lesson: 18,
      items: [
        {
          id: "s2-c78-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk berterima kasih atas kebaikan semua orang saat acara perpisahan.",
          scenario: "Kamu berdiri memberikan sambutan singkat di acara perpisahan (送別会[そうべつかい]) kantormu.",
          prompt: "Sampaikan: \"Semuanya telah sangat baik hati kepada saya.\"",
          accepted: [
            "みなさんにとてもしんせつにしてもらいました",
            "みなさんに とても しんせつに してもらいました",
            "みなさんにとても親切にしてもらいました",
            "皆さんにとても親切にしてもらいました",
            "皆さんに とても 親切にしてもらいました",
            "みなさんにはとてもしんせつにしてもらいました",
            "みなさんにほんとうにしんせつにしてもらいました"
          ],
          answer: "みなさんに とても 親切[しんせつ]に してもらいました",
          answerRomaji: "Mina-san ni totemo shinsetsu ni shite moraimashita",
          explain: "Pola 「orang」に V-てもらいました mengungkapkan rasa syukur atas kebaikan yang diterima dari orang lain, sangat khas untuk pidato 送別会[そうべつかい]."
        },
        {
          id: "s2-c78-b",
          type: "audio-choice",
          instruction: "Dengarkan cuplikan pidato perpisahan seorang rekan kerja asing.",
          scenario: "Ia mengenang satu pengalaman berkesan selama dua tahun bekerja di tim.",
          prompt: "Kenangan apa yang diceritakan dalam pidato tersebut?",
          audio: "はじめておきゃくさんのまえではなしたとき、きんちょうしてことばがでてきませんでした。そのとき、すずきさんがえがおでたすけてくれて、ほんとうにうれしかったです。",
          options: [
            "Ia sangat marah karena harus presentasi sendirian tanpa persiapan",
            "Ia memutuskan keluar kerja sejak hari pertama masuk kantor",
            "Ia tidak pernah berbicara dengan pelanggan selama dua tahun",
            "Ia gugup saat pertama bicara di depan pelanggan dan terharu saat Suzuki tersenyum membantu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "Menyelipkan エピソード (kenangan singkat) seperti saat dibantu rekan kerja (助[たす]けてくれて) membuat pidato terima kasih terasa tulus dan hangat."
        },
        {
          id: "s2-c78-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengucapkan terima kasih yang tulus dan doa kesehatan di akhir pidato.",
          scenario: "Kamu menutup sambutan perpisahan dengan mengharapkan kebaikan untuk seluruh rekan tim.",
          prompt: "Sampaikan: \"Terima kasih banyak selama ini. Tolong jaga kesehatan semuanya.\"",
          accepted: [
            "ほんとうにありがとうございました。みなさん、おげんきで",
            "本当にありがとうございました。皆さん、お元気で",
            "本当にありがとうございました。みなさん、お元気で",
            "いままでありがとうございました。おげんきで",
            "今までありがとうございました。お元気で",
            "ほんとうにありがとうございました。おげんきで",
            "本当にありがとうございました。お元気で"
          ],
          answer: "本当[ほんとう]に ありがとうございました。みなさん、お元気[げんき]で",
          answerRomaji: "Hontou ni arigatou gozaimashita. Mina-san, ogenki de",
          explain: "Ungkapan みなさん、お元気[げんき]で adalah kalimat penutup klasik penuh kehangatan dalam pidato perpisahan maupun pindah tugas."
        },
        {
          id: "s2-c78-d",
          type: "audio-choice",
          instruction: "Dengarkan penutup ucapan perpisahan seorang peserta magang.",
          scenario: "Setelah tiga tahun, ia akan pulang ke negaranya minggu depan.",
          prompt: "Bagaimana ia berencana tetap berhubungan dengan rekan kerjanya?",
          audio: "くににかえっても、えすえぬえすやらいんでときどきれんらくしたいです。またにほんへきたときは、ぜひあいにきます。",
          options: [
            "Ia akan menghapus semua nomor kontak dan tidak pernah kembali",
            "Tetap ingin menghubungi lewat SNS/LINE dan berjanji berkunjung lagi jika ke Jepang",
            "Hanya ingin berkomunikasi lewat surat tertulis setahun sekali",
            "Mengharapkan seluruh tim pindah ke negaranya bulan depan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "SNSやLINEで時々[ときどき]連絡[れんらく]したいです mencerminkan cara modern menjaga pertemanan lintas negara setelah acara perpisahan."
        },
        {
          id: "s2-c78-e",
          type: "audio-choice",
          instruction: "Dengarkan kalimat pembuka ucapan terima kasih saat menerima hadiah kenangan.",
          scenario: "Rekan-rekan kantor baru saja menyerahkan buket bunga dan kartu pesan bersama.",
          prompt: "Apa yang diucapkan pembicara kepada rekan-rekannya?",
          audio: "すてきなぷれぜんとをありがとうございます。にほんでのまいにちは、とてもいいおもいでになりました。",
          options: [
            "Ia menolak hadiah tersebut karena terlalu besar untuk dimasukkan koper",
            "Ia mengeluh bahwa waktu tinggalnya di Jepang terasa membosankan",
            "Berterima kasih atas hadiah indah dan mengatakan setiap harinya di Jepang menjadi kenangan berharga",
            "Ia meminta rekan-rekannya mengganti hadiah dengan uang tunai"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "とてもいい思[おも]い出[で]になりました berarti telah menjadi kenangan yang sangat indah. Kalimat ini sangat pas saat menerima hadiah perpisahan."
        }
      ]
    }
  };

  Object.assign(T, tests);
})(typeof window !== "undefined" ? window : globalThis);
