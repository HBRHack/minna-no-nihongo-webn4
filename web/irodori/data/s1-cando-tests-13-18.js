/* Irodori A2 Shokyuu 1 — Bank Uji Can-do Gelombang 3 (Bab 13–18 / Can-do 43–69: 27 Can-do × 5 = 135 soal)
 * Aturan ketat:
 * - Seluruh field tampilan (instruction, scenario, prompt, answer, options, explain): 0 bare kanji (漢字[かな]).
 * - Field accepted: hanya kana murni & kanji polos TANPA kurung siku [].
 * - Field audio: 100% kana murni (tanpa kanji, tanpa [], tanpa huruf Latin, tanpa angka).
 */
(function (root) {
  "use strict";

  const T = ((root.MNN_IRODORI_A2_CANDO_TESTS = root.MNN_IRODORI_A2_CANDO_TESTS || { s1: {}, s2: {} }).s1 =
    root.MNN_IRODORI_A2_CANDO_TESTS.s1 || {});

  /* =========================================================================
   * BAB 13 (Can-do 43–47): あと 10分[ぷん]ぐらいで 終[お]わりそうです
   * ========================================================================= */
  T["43"] = {
    candoNo: "43",
    lesson: 13,
    items: [
      {
        id: "s1-c43-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk melaporkan kendala alat kerja kepada atasan.",
        scenario: "Saat mulai bekerja pagi ini, komputer di mejamu tiba-tiba tidak bisa dinyalakan atau dijalankan.",
        prompt: "Ucapkan dengan sopan: 'Komputernya tidak berjalan/berfungsi, (mohon bantuannya)…'",
        accepted: [
          "ぱそこんがうごかないんですが",
          "パソコンがうごかないんですが",
          "パソコンが動かないんですが",
          "ぱそこんがうごかないんです",
          "パソコンが動かないんです"
        ],
        answer: "パソコンが 動[うご]かないんですが",
        answerRomaji: "Pasokon ga ugokanai n desu ga",
        explain: "Bentuk 〜ないんですが dipakai untuk menyampaikan masalah secara halus sambil membuka ruang meminta saran atau bantuan atasan."
      },
      {
        id: "s1-c43-b",
        type: "audio-choice",
        instruction: "Dengarkan laporan karyawan berikut, lalu pilih masalah yang sedang terjadi.",
        scenario: "Seorang rekan kerja menelepon bagian fasilitas kantor.",
        prompt: "Apa kendala yang dilaporkan pembicara?",
        audio: "すみません、にっかいのぷりんたーのかみがつまってしまいました。",
        options: [
          "AC di ruang rapat lantai dua mati.",
          "Kertas pada printer di lantai dua tersangkut.",
          "Tinta printer di lantai satu sudah habis.",
          "Jaringan internet di lantai dua sangat lambat."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Audio menyebut にっかいのぷりんたー (printer lantai dua) dan かみがつまってしまいました (kertasnya tersangkut)."
      },
      {
        id: "s1-c43-c",
        type: "type-answer",
        instruction: "Tulis laporan singkat dalam bahasa Jepang tentang gangguan koneksi di kantor.",
        scenario: "Kamu tidak bisa mengakses sistem internal karena lampu indikator router terus berkedip merah.",
        prompt: "Laporkan dengan sopan: 'Internetnya tidak tersambung.'",
        accepted: [
          "いんたーねっとがつながりません",
          "インターネットがつながりません",
          "いんたーねっとがつながらないんです",
          "インターネットがつながらないんです",
          "インターネットが繋がりません"
        ],
        answer: "インターネットが つながりません",
        answerRomaji: "Intaanetto ga tsunagarimasen",
        explain: "つながらない / つながりません adalah ungkapan standar untuk koneksi internet atau telepon yang tidak tersambung."
      },
      {
        id: "s1-c43-d",
        type: "audio-choice",
        instruction: "Dengarkan keluhan rekan kerjamu, lalu pilih tanggapan bahasa Jepang yang paling tepat.",
        scenario: "Teman satu tim melaporkan lampu di gudang terus berkedip dan belum menyala normal.",
        prompt: "Pilih respons yang paling wajar sebagai atasan atau rekan senior.",
        audio: "せんぱい、そうこのでんきがつかないんですが、どうしたらいいですか。",
        options: [
          "きのうのひるごはんは、とてもおいしかったです。",
          "はやくかえってもいいですが、あしたはやすみです。",
          "そうですね、でんわばんごうをかいてください。",
          "ほんとうですか。ちょっと見[み]に 行[い]きましょう。"
        ],
        optionRomajis: [
          "Kinou no hirugohan wa, totemo oishikatta desu.",
          "Hayaku kaette mo ii desu ga, ashita wa yasumi desu.",
          "Sou desu ne, denwa bangou o kaite kudasai.",
          "Hontou desu ka. Chotto mi ni ikimashou."
        ],
        answer: 3,
        explain: "Audio menanyakan langkah apa yang harus dilakukan karena lampu gudang mati. Respons tepat adalah mengajak mengeceknya bersama (ちょっと見[み]に行[い]きましょう)."
      },
      {
        id: "s1-c43-e",
        type: "audio-choice",
        instruction: "Dengarkan laporan masalah berikut, lalu pilih tindakan pertama yang diminta pembicara.",
        scenario: "Di area produksi, sebuah alat berhenti mengeluarkan label.",
        prompt: "Apa yang sebenarnya rusak menurut audio?",
        audio: "えあこんのリモコンのボタンをおしても、おんどがかわりません。でんちがきれたかもしれません。",
        options: [
          "Tombol remote AC tidak mengubah suhu, mungkin baterainya habis.",
          "Kaca jendela ruang rapat pecah terkena angin kencang.",
          "Mesin fotokopi mengeluarkan bunyi keras saat mencetak.",
          "Kartu akses pintu depan tidak terbaca oleh sensor."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Audio menyebut おんどがかわりません (suhu tidak berubah) dan でんちがきれたかもしれません (mungkin baterainya habis)."
      }
    ]
  };

  T["44"] = {
    candoNo: "44",
    lesson: 13,
    items: [
      {
        id: "s1-c44-a",
        type: "type-answer",
        instruction: "Tulis jawaban singkat dalam bahasa Jepang mengenai perkiraan waktu selesai tugas.",
        scenario: "Atasanmu menanyakan kapan laporan bulanan yang sedang kamu kerjakan akan selesai.",
        prompt: "Jawab dengan sopan: 'Kira-kira akan selesai dalam 10 menit lagi.'",
        accepted: [
          "あとじゅっぷんぐらいでおわりそうです",
          "あと10分ぐらいでおわりそうです",
          "あと10分ぐらいで終わりそうです",
          "あとじっぷんぐらいでおわりそうです",
          "あと十分ぐらいで終わりそうです"
        ],
        answer: "あと10分[じゅっぷん]ぐらいで 終[お]わりそうです",
        answerRomaji: "Ato juppun gurai de owarisou desu",
        explain: "Pola あと + waktu + ぐらいで + bentuk-masu そうです dipakai untuk memperkirakan kapan suatu pekerjaan hampir rampung."
      },
      {
        id: "s1-c44-b",
        type: "audio-choice",
        instruction: "Dengarkan jawaban staf tentang progres kerjanya, lalu pilih pernyataan yang benar.",
        scenario: "Manajer sedang memeriksa kesiapan materi rapat.",
        prompt: "Bagaimana status pekerjaan staf menurut audio?",
        audio: "いま、はんぶんぐらいできました。ごごさんじまでにはおわります。",
        options: [
          "Belum mulai sama sekali karena menunggu data.",
          "Sudah selesai seluruhnya sejak pagi tadi.",
          "Baru selesai sekitar setengah, akan kelar sebelum jam 3 sore.",
          "Ditunda hingga besok pagi karena printer rusak."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "Audio menyebut はんぶんぐらいできました (sudah jadi sekitar separuh) dan ごごさんじまでにはおわります (paling lambat selesai pukul 15.00)."
      },
      {
        id: "s1-c44-c",
        type: "type-answer",
        instruction: "Tulis jawaban sopan dalam bahasa Jepang bahwa pekerjaan sudah selesai.",
        scenario: "Rekanmu bertanya apakah kamu sudah menyelesaikan penyusunan kotak barang di gudang.",
        prompt: "Jawab dengan sopan: 'Ya, sudah selesai semuanya.'",
        accepted: [
          "はい、ぜんぶおわりました",
          "はい、全部終わりました",
          "はいぜんぶおわりました",
          "はい全部終わりました",
          "はい、もうおわりました",
          "はい、もう終わりました"
        ],
        answer: "はい、全部[ぜんぶ] 終[お]わりました",
        answerRomaji: "Hai, zenbu owarimashita",
        explain: "全部[ぜんぶ] 終[お]わりました menyatakan dengan lugas bahwa seluruh bagian tugas telah tuntas."
      },
      {
        id: "s1-c44-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan atasan berikut, lalu pilih jawaban progres yang paling sesuai.",
        scenario: "Atasan menanyakan estimasi waktu yang tersisa untuk tugas pengecekan data.",
        prompt: "Pilih balasan yang tepat dalam bahasa Jepang.",
        audio: "このしりょうのチェック、どのぐらいかかりそうですか。",
        options: [
          "あと 1時間[いちじかん]ぐらい かかりそうです。",
          "はい、チェックは きのう 買[か]いました。",
          "いいえ、ここは しりょうの へやでは ありません。",
          "おなまえと じゅうしょを 書[か]いて ください。"
        ],
        optionRomajis: [
          "Ato ichijikan gurai kakarisou desu.",
          "Hai, chekku wa kinou kaimashita.",
          "Iie, koko wa shiryou no heya dewa arimasen.",
          "Onamae to juusho o kaite kudasai."
        ],
        answer: 0,
        explain: "Pertanyaan どのぐらいかかりそうですか (kira-kira butuh berapa lama?) dijawab dengan perkiraan durasi menggunakan あと〜ぐらいかかりそうです."
      },
      {
        id: "s1-c44-e",
        type: "audio-choice",
        instruction: "Dengarkan percakapan singkat berikut, lalu pilih informasi yang tepat.",
        scenario: "Karyawan dapur sedang mengecek progres persiapan makan siang.",
        prompt: "Bagian mana yang belum selesai?",
        audio: "おべんとうのふたはぜんぶしめましたが、わりばしをいれるのはまだです。",
        options: [
          "Memasak nasi putih untuk kotak makan.",
          "Menutup rapat penutup kotak makan.",
          "Menyimpan kotak makan di dalam lemari pendingin.",
          "Memasukkan sumpit sekali pakai ke paket makan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "Audio menyebut penutup sudah selesai semua (ふたはぜんぶしめました), sedangkan memasukkan sumpit belum (わりばしをいれるのはまだです)."
      }
    ]
  };

  T["45"] = {
    candoNo: "45",
    lesson: 13,
    items: [
      {
        id: "s1-c45-a",
        type: "type-answer",
        instruction: "Tulis permintaan sopan dalam bahasa Jepang untuk menanyakan cara pakai mesin kantor.",
        scenario: "Kamu baru pertama kali memakai mesin fotokopi di kantor baru dan tidak tahu tombol mana yang harus ditekan.",
        prompt: "Minta tolong dengan sopan: 'Boleh tolong ajari cara menggunakan mesin fotokopi?'",
        accepted: [
          "こぴーきのつかいかたをおしえてもらえませんか",
          "コピーきのつかいかたをおしえてもらえませんか",
          "コピー機の使い方をおしえてもらえませんか",
          "コピー機の使い方を教えてもらえませんか",
          "コピーきの使い方を教えてもらえませんか"
        ],
        answer: "コピー機[き]の 使[つか]い方[かた]を 教[おし]えて もらえませんか",
        answerRomaji: "Kopiiki no tsukaikata o oshiete moraemasen ka",
        explain: "Pola 〜方[かた] (cara melakukan) digabung dengan 〜て もらえませんか adalah cara halus untuk meminta bimbingan penggunaan alat."
      },
      {
        id: "s1-c45-b",
        type: "audio-choice",
        instruction: "Dengarkan instruksi penggunaan mesin berikut, lalu pilih tombol atau langkah yang benar.",
        scenario: "Senior di kantor menjelaskan cara memindai dokumen.",
        prompt: "Tombol apa yang harus ditekan menurut audio?",
        audio: "まずここにカードをタッチして、つぎにみどりいろのスタートボタンをおしてください。",
        options: [
          "Tekan tombol merah terlebih dahulu, lalu masukkan uang koin.",
          "Tempelkan kartu dulu, lalu tekan tombol mulai berwarna hijau.",
          "Buka penutup atas mesin, lalu cabut kabel daya.",
          "Pilih ukuran kertas kecil, lalu matikan layar sentuh."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Audio mengurutkan langkah: まずカードをタッチして (tempel kartu dulu), つぎにみどりいろのスタートボタンをおしてください (lalu tekan tombol mulai hijau)."
      },
      {
        id: "s1-c45-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan singkat dalam bahasa Jepang untuk memastikan fungsi tombol pada alat.",
        scenario: "Saat dijelaskan cara memakai mesin absensi, kamu ingin memastikan apakah menekan tombol tertentu untuk mencetak dua sisi.",
        prompt: "Tanyakan: 'Kalau cetak bolak-balik, tombol yang mana?'",
        accepted: [
          "りょうめんこぴーはどのぼたんですか",
          "両面コピーはどのボタンですか",
          "りょうめんコピーはどのボタンですか",
          "両面こぴーはどのぼたんですか"
        ],
        answer: "両面[りょうめん]コピーは どの ボタンですか",
        answerRomaji: "Ryoumen kopii wa dono botan desu ka",
        explain: "両面[りょうめん] berarti dua sisi/bolak-balik. Pertanyaan どの ボタンですか membantu memastikan pilihan pada panel mesin."
      },
      {
        id: "s1-c45-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan karyawan baru berikut, lalu pilih jawaban instruksi yang sesuai.",
        scenario: "Karyawan baru kebingungan memasukkan kertas ke dalam mesin.",
        prompt: "Pilih penjelasan cara yang benar dalam bahasa Jepang.",
        audio: "このかみは、おもてとうら、どちらをうえにしていれますか。",
        options: [
          "はい、あしたの あさ きます。",
          "いいえ、ここは つかわないで ください。",
          "字[じ]が 書[か]いて ある ほうを 上[うえ]に して ください。",
          "ペンは わたしの つくえに あります。"
        ],
        optionRomajis: [
          "Hai, ashita no asa kimasu.",
          "Iie, koko wa tsukawanaide kudasai.",
          "Ji ga kaite aru hou o ue ni shite kudasai.",
          "Pen wa watashi no tsukue ni arimasu."
        ],
        answer: 2,
        explain: "Audio menanyakan sisi mana yang menghadap atas (どちらをうえにしていれますか). Jawaban yang relevan adalah 字[じ]が書[か]いてあるほうを上[うえ]にしてください (sisi bertulisan di atas)."
      },
      {
        id: "s1-c45-e",
        type: "audio-choice",
        instruction: "Dengarkan peringatan penggunaan mesin berikut, lalu pilih larangan yang disebut.",
        scenario: "Rekan kerja menjelaskan cara memakai mesin penghancur kertas (shredder).",
        prompt: "Apa yang tidak boleh dilakukan menurut audio?",
        audio: "かみはいちどにごまいまでいれてください。ホッチキスのはりはとってからいれてください。",
        options: [
          "Jangan memasukkan kertas yang masih berstaples, dan maksimal lima lembar sekali masuk.",
          "Jangan menyalakan mesin lebih dari lima menit terus-menerus.",
          "Jangan menaruh mesin di dekat jendela atau tempat basah.",
          "Jangan memakai kertas warna selain putih untuk dihancurkan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Audio membatasi ごまいまで (sampai 5 lembar sekali masuk) dan mengingatkan untuk melepas staples dulu (ホッチキスのはりはとってから)."
      }
    ]
  };

  T["46"] = {
    candoNo: "46",
    lesson: 13,
    items: [
      {
        id: "s1-c46-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan sopan dalam bahasa Jepang untuk menanyakan prosedur persiapan kerja.",
        scenario: "Kamu ditugaskan menyiapkan ruang rapat siang ini dan ingin menanyakan rinciannya kepada atasan.",
        prompt: "Tanyakan: 'Persiapan rapatnya harus dilakukan bagaimana?'",
        accepted: [
          "かいぎのじゅんびはどうしますか",
          "会議の準備はどうしますか",
          "かいぎのじゅんびはどうすればいいですか",
          "会議の準備はどうすればいいですか",
          "かいぎのじゅんびは、どうしますか",
          "会議の準備は、どうしますか"
        ],
        answer: "会議[かいぎ]の 準備[じゅんび]は どうしますか",
        answerRomaji: "Kaigi no junbi wa dou shimasu ka",
        explain: "どうしますか adalah cara ringkas dan sopan untuk meminta arahan mengenai pelaksanaan suatu tugas di tempat kerja."
      },
      {
        id: "s1-c46-b",
        type: "audio-choice",
        instruction: "Dengarkan arahan atasan tentang persiapan rapat berikut, lalu pilih hal yang harus dilakukan.",
        scenario: "Atasan memberikan tugas sebelum rapat dimulai pukul 10.",
        prompt: "Apa instruksi utama dalam audio?",
        audio: "しりょうをじゅうごぶこぴーして、いすをじゅうごきゃくならべてください。おちゃはまだいいです。",
        options: [
          "Beli teh botol 15 buah lalu taruh di dapur kantor.",
          "Batalkan rapat karena ruangannya belum dibersihkan.",
          "Kirim file materi lewat pos ke semua peserta rapat.",
          "Fotokopi materi 15 rangkap dan susun 15 kursi; teh belum perlu disiapkan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "じゅうごぶ (15 rangkap), じゅうごきゃく (15 kursi), dan おちゃはまだいいです berarti teh belum perlu disiapkan sekarang."
      },
      {
        id: "s1-c46-c",
        type: "type-answer",
        instruction: "Tulis kalimat konfirmasi sopan dalam bahasa Jepang setelah menerima instruksi.",
        scenario: "Atasan selesai menjelaskan urutan pekerjaan merapikan dokumen lalu mengepel ruang kerja.",
        prompt: "Konfirmasikan: 'Baik, saya mengerti. Saya akan melakukannya sekarang.'",
        accepted: [
          "わかりました。いまからやります",
          "分かりました。今からやります",
          "わかりましたいまからやります",
          "分かりました今からやります",
          "かしこまりました。いまからやります"
        ],
        answer: "分[わ]かりました。今[いま]から やります",
        answerRomaji: "Wakarimashita. Ima kara yarimasu",
        explain: "Setelah menerima instruksi, menjawab 分[わ]かりました lalu menyebutkan tindakan yang akan dilakukan menunjukkan respons kerja yang sigap."
      },
      {
        id: "s1-c46-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan staf berikut, lalu pilih jawaban yang sesuai instruksi kerja.",
        scenario: "Staf menanyakan letak penyimpanan kardus barang yang baru datang.",
        prompt: "Pilih balasan yang tepat dalam bahasa Jepang.",
        audio: "このはこは、どこにおいておけばいいですか。",
        options: [
          "いいえ、わたしは はこを もっていません。",
          "うしろの たなの いちばん したに 置[お]いて ください。",
          "あさから ずっと あめが ふっていますね。",
          "すみません、なんじに おわりますか。"
        ],
        optionRomajis: [
          "Iie, watashi wa hako o motte imasen.",
          "Ushiro no tana no ichiban shita ni oite kudasai.",
          "Asa kara zutto ame ga futte imasu ne.",
          "Sumimasen, nanji ni owarimasu ka."
        ],
        answer: 1,
        explain: "Pertanyaan どこに置[お]いておけばいいですか (sebaiknya ditaruh di mana?) dijawab dengan lokasi spesifik: rak belakang bagian paling bawah."
      },
      {
        id: "s1-c46-e",
        type: "audio-choice",
        instruction: "Dengarkan arahan urutan kerja berikut, lalu pilih urutan yang benar.",
        scenario: "Supervisor menjelaskan prosedur penutupan toko malam ini.",
        prompt: "Langkah mana yang dilakukan paling awal?",
        audio: "まずゴミをまとめてそとへだして、それからゆかをそうじして、さいごにまどのカギをしめてください。",
        options: [
          "Mengunci jendela terlebih dahulu.",
          "Menyapu dan mengepel lantai terlebih dahulu.",
          "Mengumpulkan dan membuang sampah ke luar terlebih dahulu.",
          "Mematikan lampu gudang lalu langsung pulang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "Penanda urutan まず (pertama) diikuti oleh ゴミをまとめてそとへだして (kumpulkan dan keluarkan sampah)."
      }
    ]
  };

  T["47"] = {
    candoNo: "47",
    lesson: 13,
    items: [
      {
        id: "s1-c47-a",
        type: "type-answer",
        instruction: "Tulis kalimat penutup sopan dalam email konfirmasi kerja bahasa Jepang.",
        scenario: "Kamu baru saja membaca email pemberitahuan jadwal rapat dari bagian administrasi dan ingin membalas bahwa kamu sudah membacanya.",
        prompt: "Tulis: 'Emailnya sudah saya baca/periksa.'",
        accepted: [
          "めーるをかくにんしました",
          "メールをかくにんしました",
          "メールを確認しました",
          "めーるをよみました",
          "メールを読みました",
          "メールをよみました"
        ],
        answer: "メールを 確認[かくにん]しました",
        answerRomaji: "Meeru o kakunin shimashita",
        explain: "確認[かくにん]しました (sudah memeriksa/mengonfirmasi) terdengar lebih profesional dalam korespondensi email kerja daripada sekadar 読[よ]みました."
      },
      {
        id: "s1-c47-b",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan isi email pemberitahuan kantor berikut, lalu pilih inti informasinya.",
        scenario: "Divisi umum mengirimkan pengumuman kepada seluruh staf.",
        prompt: "Apa perubahan yang diumumkan dalam email tersebut?",
        audio: "おしらせ。らいしゅうのかようびのミーティングは、さんじではなく、ごごよじからにかわりました。ばしょはだいさんかいぎしつです。",
        options: [
          "Rapat hari Selasa depan berubah menjadi pukul 16.00 di ruang rapat 3.",
          "Rapat hari Kamis depan dibatalkan karena hari libur nasional.",
          "Rapat hari Selasa ini dipindahkan ke kantor cabang Osaka.",
          "Ruang rapat 3 sedang direnovasi mulai pukul 16.00 besok."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Audio menyebut らいしゅうのかようび (Selasa depan), ごごよじからにかわりました (berubah jadi pukul 16.00), dan だいさんかいぎしつ (ruang rapat 3)."
      },
      {
        id: "s1-c47-c",
        type: "type-answer",
        instruction: "Tulis balasan singkat dalam bahasa Jepang bahwa kamu akan hadir sesuai email.",
        scenario: "Email kerja mengundang seluruh anggota tim untuk menghadiri sesi sosialisasi sistem baru hari Jumat.",
        prompt: "Tulis dengan sopan: 'Saya akan berpartisipasi/ikut serta.'",
        accepted: [
          "さんかします",
          "参加します",
          "しゅっせきします",
          "出席します",
          "さんかいたします",
          "参加いたします"
        ],
        answer: "参加[さんか]します",
        answerRomaji: "Sanka shimasu",
        explain: "参加[さんか]します digunakan dalam email balasan untuk menyatakan kesediaan hadir atau berpartisipasi pada acara/rapat kantor."
      },
      {
        id: "s1-c47-d",
        type: "audio-choice",
        instruction: "Dengarkan isi email singkat tentang perawatan sistem berikut, lalu pilih hal yang harus diperhatikan staf.",
        scenario: "Tim TI mengirim peringatan pemeliharaan server malam ini.",
        prompt: "Kapan karyawan tidak bisa menggunakan email kantor?",
        audio: "こんやのじゅうじからあさのろくじまで、システムのメンテナンスをおこないます。そのあいだはめーるがつかえません。",
        options: [
          "Sepanjang hari Sabtu dari pagi hingga tengah malam.",
          "Besok siang pukul 12.00 sampai pukul 13.00.",
          "Malam ini pukul 22.00 hingga besok pagi pukul 06.00.",
          "Setiap hari kerja pukul 18.00 selama lima menit."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "こんやのじゅうじからあさのろくじまで berarti mulai malam ini jam 22.00 sampai jam 06.00 pagi, dan email tidak bisa dipakai selama itu."
      },
      {
        id: "s1-c47-e",
        type: "audio-choice",
        instruction: "Dengarkan kutipan email permintaan dokumen berikut, lalu pilih tenggat waktunya.",
        scenario: "Bagian SDM mengirim email pengingat pengumpulan data tahunan.",
        prompt: "Apa yang diminta dalam email dan kapan batas waktunya?",
        audio: "じゅうしょがかわったひとは、こんしゅうのきんようびまでに、じんじぶへメールをおくってください。",
        options: [
          "Seluruh staf harus datang ke bagian SDM hari Senin depan.",
          "Staf baru harus menyerahkan pasfoto paling lambat besok pagi.",
          "Karyawan diminta mengisi survei makan siang sebelum hari Rabu.",
          "Bagi yang pindah alamat, kirim email ke SDM paling lambat Jumat minggu ini."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "じゅうしょがかわったひと (orang yang alamatnya berubah) diminta mengirim email ke じんじぶ (bagian SDM) paling lambat こんしゅうのきんようび (Jumat minggu ini)."
      }
    ]
  };

  /* =========================================================================
   * BAB 14 (Can-do 48–51): 休[やす]みを 取[と]っても いいでしょうか
   * ========================================================================= */
  T["48"] = {
    candoNo: "48",
    lesson: 14,
    items: [
      {
        id: "s1-c48-a",
        type: "type-answer",
        instruction: "Tulis laporan telepon dalam bahasa Jepang saat kamu akan terlambat datang ke kantor.",
        scenario: "Kereta menuju kantor tertahan di jalan sehingga kamu akan tiba sekitar 15 menit lebih lambat dari jam masuk.",
        prompt: "Sampaikan dengan sopan: 'Hari ini saya akan sedikit terlambat.'",
        accepted: [
          "きょうはすこしおそくなります",
          "今日は少し遅くなります",
          "きょうはすこしおくれます",
          "今日は少し遅れます",
          "すこしおそくなります",
          "少し遅くなります"
        ],
        answer: "今日[きょう]は 少[すこ]し 遅[おそ]くなります",
        answerRomaji: "Kyou wa sukoshi osoku narimasu",
        explain: "遅[おそ]くなります atau 遅[おく]れます sama-sama umum saat menelepon kantor untuk memberi tahu keterlambatan kedatangan."
      },
      {
        id: "s1-c48-b",
        type: "audio-choice",
        instruction: "Dengarkan panggilan telepon absensi berikut, lalu pilih alasan ketidakhadiran staf.",
        scenario: "Seorang pekerja menelepon tokonya di pagi hari.",
        prompt: "Mengapa ia tidak bisa masuk kerja hari ini?",
        audio: "おはようございます。あさからねつがあって、のどもいたいので、きょうはおやすみさせてください。",
        options: [
          "Karena kereta jalur utama mogok sejak subuh.",
          "Karena demam sejak pagi dan tenggorokannya juga sakit.",
          "Karena harus mengantar anaknya ke acara kelulusan sekolah.",
          "Karena kunci rumah hilang sehingga tidak bisa keluar."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Audio menyebut ねつがあって (demam) dan のどもいたい (tenggorokan juga sakit) sebagai alasan izin tidak masuk (きょうはおやすみさせてください)."
      },
      {
        id: "s1-c48-c",
        type: "type-answer",
        instruction: "Tulis kalimat telepon bahasa Jepang untuk mengajukan izin tidak masuk hari ini.",
        scenario: "Kamu merasa pusing dan demam sejak semalam sehingga ingin meminta izin istirahat melalui aplikasi absensi dan telepon kantor.",
        prompt: "Ucapkan dengan sopan: 'Mohon maaf, hari ini saya izin tidak masuk kerja.'",
        accepted: [
          "すみません、きょうはおやすみさせてください",
          "すみません、今日はお休みさせてください",
          "すみませんきょうはやすませてください",
          "すみません、今日は休ませてください",
          "きょうはやすませてください",
          "今日は休ませてください"
        ],
        answer: "すみません、今日[きょう]は お休[やす]みさせて ください",
        answerRomaji: "Sumimasen, kyou wa oyasumi sasete kudasai",
        explain: "Bentuk kausatif sopan 〜させて ください dipakai saat meminta izin absen dengan nada rendah hati kepada atasan atau pengelola shift."
      },
      {
        id: "s1-c48-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan pengelola shift lewat telepon, lalu pilih jawaban yang sesuai.",
        scenario: "Manajer menanyakan kapan kira-kira kamu tiba di kantor karena kereta terlambat.",
        prompt: "Pilih balasan yang tepat dalam bahasa Jepang.",
        audio: "そうですか。なんじごろにつきそうですか。",
        options: [
          "はい、でんしゃは あかかったです。",
          "きのうの よる、びょういんへ いきました。",
          "9時[くじ] 20分[にじゅっぷん]ごろに 着[つ]く と 思[おも]います。",
          "ありがとう ございます。おだいじに。"
        ],
        optionRomajis: [
          "Hai, densha wa akakatta desu.",
          "Kinou no yoru, byouin e ikimashita.",
          "Kuji nijuppun goro ni tsuku to omoimasu.",
          "Arigatou gozaimasu. Odaiji ni."
        ],
        answer: 2,
        explain: "Pertanyaan 何時[なんじ]ごろに着[つ]きそうですか (kira-kira jam berapa sampai?) dijawab dengan estimasi jam tiba menggunakan 〜ごろに着[つ]くと思[おも]います."
      },
      {
        id: "s1-c48-e",
        type: "audio-choice",
        instruction: "Dengarkan pesan suara tentang pencatatan absensi modern berikut, lalu pilih maksudnya.",
        scenario: "Atasan mengingatkan prosedur baru saat lapor terlambat atau sakit.",
        prompt: "Apa yang diminta atasan selain menelepon kantor?",
        audio: "れんらくありがとうございます。おやすみのしんせいは、きんたいアプリにもにゅうりょくしておいてくださいね。おだいじに。",
        options: [
          "Datang langsung ke kantor siang ini untuk tanda tangan.",
          "Mengirim surat dokter melalui faksimili sebelum jam 9.",
          "Menghubungi pelanggan satu per satu dari rumah.",
          "Memasukkan pengajuan izin ke aplikasi absensi juga."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "きんたいアプリにもにゅうりょくしておいてください berarti diminta juga menginput pengajuan absen ke aplikasi presensi/kehadiran."
      }
    ]
  };

  T["49"] = {
    candoNo: "49",
    lesson: 14,
    items: [
      {
        id: "s1-c49-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk meminta izin meninggalkan meja kerja sebentar.",
        scenario: "Kamu bertugas di konter kasir dan perlu pergi ke toilet sebentar saat antrean sedang sepi.",
        prompt: "Tanyakan dengan sopan: 'Boleh saya pergi ke toilet sebentar?'",
        accepted: [
          "といれにいってきてもいいですか",
          "トイレにいってきてもいいですか",
          "トイレに行ってきてもいいですか",
          "ちょっとといれにいってきてもいいですか",
          "ちょっとトイレに行ってきてもいいですか"
        ],
        answer: "トイレに 行[い]って 来[き]ても いいですか",
        answerRomaji: "Toire ni itte kite mo ii desu ka",
        explain: "Pola 〜て 来[き]ても いいですか dipakai ketika akan pergi sebentar lalu segera kembali ke posisi semula."
      },
      {
        id: "s1-c49-b",
        type: "audio-choice",
        instruction: "Dengarkan izin meninggalkan tempat kerja berikut, lalu pilih keperluan pembicara.",
        scenario: "Seorang pekerja dapur berbicara kepada rekan di sebelahnya.",
        prompt: "Ke mana pembicara izin pergi?",
        audio: "すみません、にっかいのそうこからこむぎこをとってきてもいいですか。すぐもどります。",
        options: [
          "Pergi ke gudang lantai dua untuk mengambil tepung terigu.",
          "Pergi ke minimarket di luar toko untuk membeli minuman.",
          "Pergi ke bank untuk menukarkan uang kembalian.",
          "Pulang ke rumah lebih awal karena tidak enak badan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "にっかいのそうこからこむぎこをとってきてもいいですか artinya izin mengambil tepung terigu dari gudang lantai dua."
      },
      {
        id: "s1-c49-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan sopan dalam bahasa Jepang untuk izin menelepon sebentar di luar ruangan.",
        scenario: "Telepon penting masuk ke ponselmu di tengah pekerjaan, jadi kamu meminta izin keluar sejenak.",
        prompt: "Minta izin: 'Maaf, boleh saya mengangkat telepon sebentar?'",
        accepted: [
          "すみません、ちょっとでんわにでてもいいですか",
          "すみません、ちょっと電話に出てもいいですか",
          "ちょっとでんわにでてもいいですか",
          "ちょっと電話に出てもいいですか",
          "でんわにでてもいいですか",
          "電話に出てもいいですか"
        ],
        answer: "ちょっと 電話[でんわ]に 出[で]ても いいですか",
        answerRomaji: "Chotto denwa ni dete mo ii desu ka",
        explain: "電話[でんわ]に 出[で]る artinya mengangkat telepon. Kata ちょっと membuat permintaan terdengar lebih ringan dan sopan."
      },
      {
        id: "s1-c49-d",
        type: "audio-choice",
        instruction: "Dengarkan permintaan rekan kerjamu berikut, lalu pilih respons positif yang alami.",
        scenario: "Rekan satu meja meminta izin istirahat siang lebih awal.",
        prompt: "Pilih balasan yang tepat untuk mengizinkan.",
        audio: "ちょっとおひるごはんをかってきてもいいですか。",
        options: [
          "いいえ、おひるごはんは きのう たべました。",
          "はい、いいですよ。いってらっしゃい。",
          "すみません、トイレは あちらです。",
          "ごめんください、おじゃまします。"
        ],
        optionRomajis: [
          "Iie, ohirugohan wa kinou tabemashita.",
          "Hai, ii desu yo. Itterasshai.",
          "Sumimasen, toire wa achira desu.",
          "Gomen kudasai, ojamashimasu."
        ],
        answer: 1,
        explain: "はい、いいですよ diikuti いってらっしゃい adalah ungkapan ramah di tempat kerja Jepang saat rekan pergi sebentar."
      },
      {
        id: "s1-c49-e",
        type: "audio-choice",
        instruction: "Dengarkan percakapan izin di meja resepsionis berikut, lalu pilih pernyataan yang sesuai.",
        scenario: "Staf resepsionis ingin mengambil air minum di dapur belakang.",
        prompt: "Apa syarat yang diminta rekannya?",
        audio: "のどがかわいたので、みずをのみにいってもいいですか。／いいけど、いまおきゃくさまがきているので、ごふんだけまってください。",
        options: [
          "Ia sama sekali tidak boleh meninggalkan meja sampai sore.",
          "Ia diminta membeli air untuk seluruh tamu di ruang tunggu.",
          "Boleh, tetapi diminta menunggu 5 menit karena ada tamu.",
          "Ia diminta menelepon atasan dulu sebelum ke dapur."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "Jawaban いまおきゃくさまがきているので、ごふんだけまってください menandakan izin diberikan setelah menunggu 5 menit."
      }
    ]
  };

  T["50"] = {
    candoNo: "50",
    lesson: 14,
    items: [
      {
        id: "s1-c50-a",
        type: "type-answer",
        instruction: "Tulis permintaan izin lebih awal dalam bahasa Jepang untuk pulang cepat besok.",
        scenario: "Besok sore kamu ada jadwal periksa ke rumah sakit sehingga perlu meninggalkan kantor lebih awal.",
        prompt: "Tanyakan dengan sopan kepada atasan: 'Besok sore, bolehkah saya pulang cepat?'",
        accepted: [
          "あしたのごご、そうたいしてもいいでしょうか",
          "明日の午後、早退してもいいでしょうか",
          "あしたのごごそうたいしてもいいでしょうか",
          "明日の午後早退してもいいでしょうか",
          "あしたのごご、はやくかえってもいいでしょうか",
          "明日の午後、早く帰ってもいいでしょうか"
        ],
        answer: "明日[あした]の 午後[ごご]、早退[そうたい]しても いいでしょうか",
        answerRomaji: "Ashita no gogo, soutai shite mo ii deshou ka",
        explain: "Bentuk 〜ても いいでしょうか lebih halus daripada 〜ても いいですか sehingga tepat dipakai saat meminta izin cuti atau pulang cepat kepada atasan."
      },
      {
        id: "s1-c50-b",
        type: "audio-choice",
        instruction: "Dengarkan permintaan cuti karyawan berikut, lalu pilih tanggal dan alasannya.",
        scenario: "Seorang staf berbicara dengan kepala bagian di kantor.",
        prompt: "Kapan dan mengapa ia ingin mengambil cuti?",
        audio: "かちょう、らいしゅうのすいようび、くやくしょへいくので、やすみをとってもいいでしょうか。",
        options: [
          "Hari Senin depan karena ingin berlibur ke luar kota.",
          "Hari Jumat ini karena menghadiri pernikahan temannya.",
          "Hari Rabu ini karena sakit perut sejak semalam.",
          "Hari Rabu depan karena ada urusan ke kantor kelurahan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "らいしゅうのすいようび (Rabu depan) dan くやくしょへいくので (karena akan pergi ke kantor kelurahan/distrik)."
      },
      {
        id: "s1-c50-c",
        type: "type-answer",
        instruction: "Tulis kalimat izin sopan dalam bahasa Jepang untuk mengambil cuti sehari.",
        scenario: "Orang tuamu akan datang berkunjung minggu depan sehingga kamu ingin mengajukan satu hari cuti.",
        prompt: "Tanyakan dengan sopan: 'Bolehkah saya mengambil cuti pada hari Jumat depan?'",
        accepted: [
          "らいしゅうのきんようび、やすみをとってもいいでしょうか",
          "来週の金曜日、休みを取ってもいいでしょうか",
          "らいしゅうのきんようびやすみをとってもいいでしょうか",
          "来週の金曜日休みを取ってもいいでしょうか",
          "らいしゅうのきんようび、おやすみをいただいてもいいでしょうか",
          "来週の金曜日、お休みをいただいてもいいでしょうか"
        ],
        answer: "来週[らいしゅう]の 金曜日[きんようび]、休[やす]みを 取[と]っても いいでしょうか",
        answerRomaji: "Raishuu no kinyoubi, yasumi o totte mo ii deshou ka",
        explain: "休[やす]みを 取[と]る adalah kolokasi alami untuk mengambil jatah libur atau cuti kerja."
      },
      {
        id: "s1-c50-d",
        type: "audio-choice",
        instruction: "Dengarkan permintaan izin cuti berikut, lalu pilih jawaban atasan yang sesuai.",
        scenario: "Kamu menanyakan apakah boleh datang siang besok karena ada jadwal di bank.",
        prompt: "Pilih balasan yang tepat dari atasan dalam bahasa Jepang.",
        audio: "あしたのあさ、ぎんこうへいくので、じゅうじにきてもいいでしょうか。",
        options: [
          "はい、大丈夫[だいじょうぶ]です。アプリで 申請[しんせい]して おいて ください。",
          "はい、ぎんこうは とても 広[ひろ]いですね。",
          "いいえ、あしたは テストが ありません。",
          "すみません、コピー機[き]の 使[つか]い方[かた]が 分[わ]かりません。"
        ],
        optionRomajis: [
          "Hai, daijoubu desu. Apuri de shinsei shite oite kudasai.",
          "Hai, ginkou wa totemo hiroi desu ne.",
          "Iie, ashita wa tesuto ga arimasen.",
          "Sumimasen, kopiiki no tsukaikata ga wakarimasen."
        ],
        answer: 0,
        explain: "Respons alami atasan yang menyetujui izin modern adalah mengiyakan lalu mengingatkan untuk mengajukan lewat aplikasi absensi/cuti (アプリで申請[しんせい]しておいてください)."
      },
      {
        id: "s1-c50-e",
        type: "audio-choice",
        instruction: "Dengarkan percakapan pengajuan cuti berikut, lalu pilih kesimpulannya.",
        scenario: "Karyawan berdiskusi dengan manajer soal libur akhir bulan.",
        prompt: "Apa hasil akhir dari permintaan cuti tersebut?",
        audio: "らいげつのいつか、やすんでもいいですか。／そのひはだいじなかいぎがあるので、むずかしいです。むいかはどうですか。",
        options: [
          "Cuti tanggal 5 langsung disetujui tanpa syarat apa pun.",
          "Tanggal 5 sulit karena ada rapat penting, lalu ditawarkan tanggal 6.",
          "Seluruh karyawan dilarang mengambil cuti bulan depan.",
          "Rapat penting dipindahkan ke tanggal 6 agar ia bisa libur tanggal 5."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Manajer menolak halus tanggal 5 (いつか) karena rapat penting (だいじなかいぎがあるので) dan menawarkan alternatif tanggal 6 (むいかはどうですか)."
      }
    ]
  };

  T["51"] = {
    candoNo: "51",
    lesson: 14,
    items: [
      {
        id: "s1-c51-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan sopan dalam bahasa Jepang mengenai cara mengisi formulir cuti.",
        scenario: "Kamu membuka formulir kertas maupun menu pengajuan cuti di aplikasi dan bingung apa yang harus ditulis di kolom alasan.",
        prompt: "Tanyakan: 'Di kolom ini, apa yang harus saya tulis?'",
        accepted: [
          "このらんにはなにをかきますか",
          "このらんには何をかきますか",
          "この欄には何を書きますか",
          "ここにはなにをかきますか",
          "ここには何を書きますか",
          "ここはなにをかきますか"
        ],
        answer: "この 欄[らん]には 何[なに]を 書[か]きますか",
        answerRomaji: "Kono ran ni wa nani o kakimasu ka",
        explain: "欄[らん] berarti kolom isian pada formulir. Ungkapan この欄[らん]には何[なに]を書[か]きますか sangat berguna saat mengisi dokumen kantor."
      },
      {
        id: "s1-c51-b",
        type: "audio-choice",
        instruction: "Dengarkan petunjuk pengisian formulir cuti berikut, lalu pilih maksudnya.",
        scenario: "Staf administrasi menjelaskan bagian yang wajib diisi pada surat izin.",
        prompt: "Apa yang harus dilakukan dengan kolom tanda tangan atau stempel atasan?",
        audio: "このかみには、じぶんのなまえとりゆうをかいて、うえのほうにぶちょうのはんこをもらってください。",
        options: [
          "Kosongkan nama dan serahkan langsung ke bagian keuangan.",
          "Tulis alamat rumah baru lalu tempelkan perangko di pojok kanan.",
          "Tulis nama sendiri dan alasan, lalu minta stempel manajer di bagian atas.",
          "Kirim formulir tanpa tanda tangan melalui kotak surat luar gedung."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "Audio meminta menulis じぶんのなまえ (nama sendiri) dan りゆう (alasan), lalu meminta ぶちょうのはんこ (stempel manajer) di bagian atas."
      },
      {
        id: "s1-c51-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk menanyakan batas waktu pengumpulan surat cuti.",
        scenario: "Kamu ingin tahu kapan formulir atau pengajuan cuti di aplikasi harus sudah dikirim.",
        prompt: "Tanyakan: 'Surat cuti ini dikumpulkan sampai kapan?'",
        accepted: [
          "きゅうかとどけはいつまでにだしますか",
          "休暇届はいつまでに出しますか",
          "これはいつまでにだしますか",
          "これはいつまでに出しますか",
          "いつまでにだしますか",
          "いつまでに出しますか"
        ],
        answer: "休暇届[きゅうかとどけ]は いつまでに 出[だ]しますか",
        answerRomaji: "Kyuukatodoke wa itsu made ni dashimasu ka",
        explain: "いつまでに menanyakan batas akhir (tenggat). 休暇届[きゅうかとどけ] adalah dokumen resmi pemberitahuan/pengajuan cuti."
      },
      {
        id: "s1-c51-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan pegawai baru berikut, lalu pilih penjelasan pengisian yang sesuai.",
        scenario: "Pegawai baru sedang mengisi pengajuan cuti digital di aplikasi HR kantor.",
        prompt: "Pilih jawaban yang paling tepat dalam bahasa Jepang.",
        audio: "このしんせい、かぞくのようじのときは、どこをえらびますか。",
        options: [
          "いいえ、かぞくは いま うちに います。",
          "はい、あしたの ひるに たべます。",
          "すみません、ばすていは えきの まえです。",
          "「しよう」という ところを タップして ください。"
        ],
        optionRomajis: [
          "Iie, kazoku wa ima uchi ni imasu.",
          "Hai, ashita no hiru ni tabemasu.",
          "Sumimasen, basutei wa eki no mae desu.",
          "\"Shiyou\" to iu tokoro o tappu shite kudasai."
        ],
        answer: 3,
        explain: "Urusan keluarga/pribadi dalam formulir atau aplikasi cuti Jepang biasanya dipilih di kategori 私用[しよう] (keperluan pribadi)."
      },
      {
        id: "s1-c51-e",
        type: "audio-choice",
        instruction: "Dengarkan koreksi dari staf HR berikut, lalu pilih bagian yang perlu diperbaiki.",
        scenario: "Staf administrasi memeriksa pengajuan cuti yang baru kamu serahkan.",
        prompt: "Apa kesalahan atau kekurangan pada dokumen tersebut?",
        audio: "ありがとうございます。あのう、ひづけはあっていますが、ゆうきゅうきゅうかかそうたいか、まるをつけるのをわすれていますよ。",
        options: [
          "Belum melingkari pilihan antara cuti berbayar atau pulang cepat.",
          "Tanggal yang ditulis salah bulan dan salah tahun.",
          "Menulis formulir dengan pensil alih-alih pulpen hitam.",
          "Nama atasan di kolom kanan tertulis terbalik."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "Audio menyatakan tanggal benar (ひづけはあっていますが), namun lupa melingkari jenis izin: ゆうきゅうきゅうか (cuti berbayar) atau そうたい (pulang cepat)."
      }
    ]
  };

  /* =========================================================================
   * BAB 15 (Can-do 52–56): 熱[ねつ]が あって のどが 痛[いた]いんです
   * ========================================================================= */
  T["52"] = {
    candoNo: "52",
    lesson: 15,
    items: [
      {
        id: "s1-c52-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan gejala sakit kepada dokter.",
        scenario: "Kamu datang ke klinik karena badan terasa panas dan tenggorokan nyeri sejak kemarin.",
        prompt: "Sampaikan: 'Saya demam dan tenggorokan saya sakit.'",
        accepted: [
          "ねつがあってのどがいたいんです",
          "熱があってのどが痛いんです",
          "ねつがあって、のどがいたいんです",
          "熱があって、のどが痛いんです",
          "ねつがあってのどがいたいです",
          "熱があってのどが痛いです"
        ],
        answer: "熱[ねつ]が あって のどが 痛[いた]いんです",
        answerRomaji: "Netsu ga atte nodo ga itai n desu",
        explain: "Pola gejala A 〜て gejala B 〜んです adalah cara paling alami untuk melaporkan dua keluhan sekaligus di ruang periksa."
      },
      {
        id: "s1-c52-b",
        type: "audio-choice",
        instruction: "Dengarkan keluhan pasien berikut, lalu pilih gejala yang ia alami.",
        scenario: "Seorang pasien sedang berbicara dengan dokter di klinik umum.",
        prompt: "Gejala apa yang dirasakan pasien sejak tadi malam?",
        audio: "ゆうべからおなかがいたくて、なんどもといれにいきました。はきけもすこしあります。",
        options: [
          "Mata gatal dan hidung tersumbat sejak pagi.",
          "Sakit perut sejak semalam, sering ke toilet, dan sedikit mual.",
          "Batuk kering berkepanjangan dan telinga berdenging.",
          "Punggung terkilir saat mengangkat barang berat di kantor."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "おなかがいたくて (sakit perut), なんどもといれにいきました (sering ke toilet/diare), dan はきけもすこしあります (sedikit mual)."
      },
      {
        id: "s1-c52-c",
        type: "type-answer",
        instruction: "Tulis jawaban singkat bahasa Jepang untuk menyatakan sejak kapan gejala dirasakan.",
        scenario: "Dokter menanyakan kapan batuk dan pilekmu mulai muncul.",
        prompt: "Jawab: 'Mulai sakit sejak kemarin malam.'",
        accepted: [
          "きのうのよるからいたいです",
          "昨日の夜から痛いです",
          "きのうのよるからです",
          "昨日の夜からです",
          "ゆうべからいたいです",
          "ゆうべからです"
        ],
        answer: "昨日[きのう]の 夜[よる]から 痛[いた]いです",
        answerRomaji: "Kinou no yoru kara itai desu",
        explain: "Gunakan penanda waktu + から untuk menjawab pertanyaan いつから (sejak kapan) di klinik."
      },
      {
        id: "s1-c52-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan dokter berikut, lalu pilih jawaban gejala yang tepat.",
        scenario: "Saat baru duduk di ruang periksa, dokter menanyakan keluhan utamamu.",
        prompt: "Pilih balasan yang paling sesuai dalam bahasa Jepang.",
        audio: "きょうはどうしましたか。",
        options: [
          "はい、マイナ保険[ほけん]証[しょう]は あちらに あります。",
          "あしたは はやく おきなければ なりません。",
          "えきの まえで ともだちに あいました。",
          "きのうから 頭[あたま]が 痛[いた]くて、せきも 出[で]ます。"
        ],
        optionRomajis: [
          "Hai, maina hokenshou wa achira ni arimasu.",
          "Ashita wa hayaku okinakereba narimasen.",
          "Eki no mae de tomodachi ni aimashita.",
          "Kinou kara atama ga itakute, seki mo demasu."
        ],
        answer: 3,
        explain: "Pertanyaan 今日[きょう]はどうしましたか (hari ini ada keluhan apa?) dijawab dengan gejala yang dirasakan, seperti sakit kepala dan batuk."
      },
      {
        id: "s1-c52-e",
        type: "audio-choice",
        instruction: "Dengarkan deskripsi keluhan berikut, lalu pilih bagian tubuh yang bermasalah.",
        scenario: "Pasien menjelaskan gejalanya kepada perawat sebelum diperiksa.",
        prompt: "Apa keluhan utama pasien menurut audio?",
        audio: "けさ、かいだんからおりるときに、みぎのあしをひねってしまいました。あるくととてもいたいです。",
        options: [
          "Tangan kiri terkena air panas saat memasak di dapur.",
          "Leher kaku dan sulit menoleh ke kiri sejak bangun tidur.",
          "Kaki kanan terkilir saat turun tangga dan sangat sakit saat berjalan.",
          "Gigi geraham terasa ngilu setiap minum air dingin."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "みぎのあしをひねってしまいました berarti kaki kanan terkilir, dan あるくととてもいたいです berarti sangat sakit saat berjalan."
      }
    ]
  };

  T["53"] = {
    candoNo: "53",
    lesson: 15,
    items: [
      {
        id: "s1-c53-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan sopan dalam bahasa Jepang untuk memastikan pantangan saat sakit.",
        scenario: "Setelah didiagnosis demam tinggi, kamu ingin bertanya apakah boleh mandi berendam malam ini.",
        prompt: "Tanyakan kepada dokter: 'Boleh saya mandi berendam?'",
        accepted: [
          "おふろにはいってもいいですか",
          "お風呂に入ってもいいですか",
          "おふろにはいってもだいじょうぶですか",
          "お風呂に入っても大丈夫ですか",
          "おふろに入ってもいいですか"
        ],
        answer: "お風[ふ]呂[ろ]に 入[はい]っても いいですか",
        answerRomaji: "Ofuro ni haitte mo ii desu ka",
        explain: "Di Jepang, dokter sering memberi arahan terkait boleh tidaknya berendam (お風呂[ふろ]に入[はい]る) saat demam atau flu."
      },
      {
        id: "s1-c53-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan dan arahan dokter berikut, lalu pilih instruksi yang benar.",
        scenario: "Dokter selesai membaca hasil tes usap hidung pasien.",
        prompt: "Apa diagnosis dan saran dokter menurut audio?",
        audio: "けんさのけっか、インフルエンザですね。おうちでゆっくりやすんでください。それから、みずをたくさんのんでください。",
        options: [
          "Terkena influenza; istirahat tenang di rumah dan banyak minum air.",
          "Hanya masuk angin ringan; besok sudah boleh bekerja seperti biasa.",
          "Alergi debu; harus minum kopi hangat dua kali sehari.",
          "Perlu dirawat inap selama satu minggu penuh di rumah sakit."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "インフルエンザ (influenza), ゆっくりやすんでください (istirahat dengan tenang), dan みずをたくさんのんでください (banyak minum air)."
      },
      {
        id: "s1-c53-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan sopan dalam bahasa Jepang tentang jadwal kontrol ulang.",
        scenario: "Dokter menyuruhmu istirahat di rumah, dan kamu ingin memastikan apakah harus kembali ke klinik.",
        prompt: "Tanyakan: 'Apakah saya harus datang lagi?'",
        accepted: [
          "またきたほうがいいですか",
          "また来たほうがいいですか",
          "またこなければなりませんか",
          "また来なければなりませんか",
          "もう一度来たほうがいいですか",
          "もういちどきたほうがいいですか"
        ],
        answer: "また 来[き]た ほうが いいですか",
        answerRomaji: "Mata kita hou ga ii desu ka",
        explain: "〜た ほうが いいですか dipakai untuk meminta saran medis apakah sebaiknya melakukan pemeriksaan lanjutan."
      },
      {
        id: "s1-c53-d",
        type: "audio-choice",
        instruction: "Dengarkan pernyataan dokter mengenai waktu sembuh, lalu pilih larangan yang disebut.",
        scenario: "Dokter memberikan catatan bagi pasien yang mengalami gangguan lambung.",
        prompt: "Makanan atau kebiasaan apa yang harus dihindari?",
        audio: "いがあれているので、あぶらっこいものやからいものはたべないでください。おさけもだめです。",
        options: [
          "Tidak boleh minum air putih hangat sebelum tidur.",
          "Tidak boleh makan bubur beras atau sup bening.",
          "Jangan makan makanan berminyak, pedas, dan dilarang minum alkohol.",
          "Harus berolahraga lari pagi selama 30 menit setiap hari."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "あぶらっこいもの (makanan berminyak), からいもの (makanan pedas), dan おさけもだめ (alkohol juga dilarang)."
      },
      {
        id: "s1-c53-e",
        type: "audio-choice",
        instruction: "Dengarkan instruksi dokter tentang kontrol ulang berikut, lalu pilih maksudnya.",
        scenario: "Sebelum meninggalkan ruang periksa, dokter memberi tahu kapan harus kembali.",
        prompt: "Dalam kondisi apa pasien diminta datang kembali?",
        audio: "おだいじに。もしみっかかんねつがさがらなかったら、もういちどきてください。",
        options: [
          "Wajib datang lagi setiap pagi selama satu bulan.",
          "Kalau demam tidak turun selama tiga hari, datang kembali.",
          "Kalau rasa sakit sudah hilang malam ini, tetap harus datang besok.",
          "Segera panggil ambulans bila merasa mengantuk siang hari."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "もしみっかかんねつがさがらなかったら artinya 'jika dalam tiga hari demam tidak turun', lalu もういちどきてください berarti 'silakan datang sekali lagi'."
      }
    ]
  };

  T["54"] = {
    candoNo: "54",
    lesson: 15,
    items: [
      {
        id: "s1-c54-a",
        type: "type-answer",
        instruction: "Tulis ucapan sopan dalam bahasa Jepang di resepsionis klinik saat menyerahkan kartu asuransi modern.",
        scenario: "Kamu baru tiba di klinik dan diminta melakukan verifikasi identitas di mesin pembaca kartu dengan マイナ保険[ほけん]証[しょう].",
        prompt: "Sampaikan: 'Ini kartu asuransi MyNa saya.'",
        accepted: [
          "まいなほけんしょうです",
          "マイナほけんしょうです",
          "マイナ保険証です",
          "まいなほけんしょうをおねがいします",
          "マイナ保険証をお願いします",
          "こちらがマイナ保険証です"
        ],
        answer: "マイナ保険[ほけん]証[しょう]です",
        answerRomaji: "Maina hokenshou desu",
        explain: "Di klinik Jepang saat ini, kartu asuransi kesehatan terintegrasi dengan My Number dan disebut マイナ保険[ほけん]証[しょう]."
      },
      {
        id: "s1-c54-b",
        type: "audio-choice",
        instruction: "Dengarkan arahan petugas resepsionis klinik berikut, lalu pilih tindakan yang harus dilakukan.",
        scenario: "Ini kunjungan pertamamu ke klinik dekat rumah.",
        prompt: "Apa yang diminta petugas resepsionis?",
        audio: "はじめてのかたですね。まずマイナほけんしょうをきかいにおいて、もんしんひょうにごきにゅうください。",
        options: [
          "Langsung masuk ke ruang periksa dokter tanpa mendaftar.",
          "Bayar biaya pemeriksaan terlebih dahulu di mesin parkir luar.",
          "Tunggu di apotek sebelah sampai nama dipanggil lewat telepon.",
          "Tempelkan kartu asuransi MyNa di mesin, lalu isi kuesioner medis."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "マイナほけんしょうをきかいにおいて (letakkan/tempelkan kartu MyNa di mesin pembaca) dan もんしんひょうにごきにゅうください (isi formulir kuesioner medis)."
      },
      {
        id: "s1-c54-c",
        type: "type-answer",
        instruction: "Tulis jawaban singkat bahasa Jepang saat mengisi kolom alergi di formulir medis.",
        scenario: "Pada formulir 問診票[もんしんひょう] tertulis pertanyaan apakah kamu memiliki alergi obat atau makanan, dan kamu tidak punya alergi.",
        prompt: "Jawab/tulis: 'Tidak ada (alergi).'",
        accepted: [
          "ありません",
          "ないです",
          "なし",
          "いいえ、ありません",
          "あれるぎーはありません",
          "アレルギーはありません"
        ],
        answer: "ありません",
        answerRomaji: "Arimasen",
        explain: "Pada kolom riwayat penyakit atau alergi di formulir medis, kata ありません atau なし dipakai bila tidak ada riwayat alergi."
      },
      {
        id: "s1-c54-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan petugas tentang formulir medis berikut, lalu pilih informasi yang sesuai.",
        scenario: "Petugas memeriksa kolom obat yang sedang rutin kamu konsumsi.",
        prompt: "Pilih balasan yang tepat dalam bahasa Jepang.",
        audio: "いま、ほかのびょういんでのんでいるくすりはありますか。",
        options: [
          "いいえ、今[いま]は 何[なに]も 飲[の]んで いません。",
          "はい、くすりは あそこで 買[か]いました。",
          "あしたの ごご、帰[かえ]る 予定[よてい]です。",
          "すみません、トイレの 場所[ばしょ]が 分[わ]かりません。"
        ],
        optionRomajis: [
          "Iie, ima wa nani mo nonde imasen.",
          "Hai, kusuri wa asoko de kaimashita.",
          "Ashita no gogo, kaeru yotei desu.",
          "Sumimasen, toire no basho ga wakarimasen."
        ],
        answer: 0,
        explain: "Pertanyaan のんでいるくすりはありますか (apakah ada obat yang sedang diminum?) dijawab secara jelas dengan いいえ、今[いま]は何[なに]も飲[の]んでいません."
      },
      {
        id: "s1-c54-e",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan bagian kuesioner medis digital berikut, lalu pilih arti istilah yang disebut.",
        scenario: "Perawat membantumu mengisi formulir kunjungan di tablet klinik.",
        prompt: "Apa arti data yang diminta perawat pada bagian terakhir?",
        audio: "さいごに、せいねんがっぴときんきゅうれんらくさきのでんわばんごうをにゅうりょくしてください。",
        options: [
          "Nama sekolah dasar dan alamat email kantor.",
          "Tanggal lahir dan nomor telepon kontak darurat.",
          "Tinggi badan dan ukuran sepatu sehari-hari.",
          "Nomor rekening bank dan kata sandi kartu kredit."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "せいねんがっぴ berarti tanggal lahir (生年月日[せいねんがっぴ]), sedangkan きんきゅうれんらくさきのでんわばんごう berarti nomor telepon kontak darurat."
      }
    ]
  };

  T["55"] = {
    candoNo: "55",
    lesson: 15,
    items: [
      {
        id: "s1-c55-a",
        type: "type-answer",
        instruction: "Tulis pertanyaan sopan dalam bahasa Jepang kepada apoteker mengenai cara minum obat.",
        scenario: "Kamu menerima beberapa bungkus obat dan ingin memastikan harus diminum berapa kali dalam sehari.",
        prompt: "Tanyakan: 'Obat ini diminum berapa kali sehari?'",
        accepted: [
          "このくすりはいちにちになんかいのますか",
          "このくすりはいちにちになんかいのますか",
          "この薬は一日に何回飲みますか",
          "この薬は1日に何回飲みますか",
          "いちにちになんかいのますか",
          "一日に何回飲みますか",
          "1日に何回飲みますか"
        ],
        answer: "この 薬[くすり]は 1日[いちにち]に 何回[なんかい] 飲[の]みますか",
        answerRomaji: "Kono kusuri wa ichinichi ni nankai nomimasu ka",
        explain: "1日[いちにち]に 何回[なんかい] adalah pertanyaan standar untuk memastikan frekuensi konsumsi obat harian."
      },
      {
        id: "s1-c55-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan apoteker berikut, lalu pilih fungsi obat dan aturan minumnya.",
        scenario: "Di apotek, apoteker menyerahkan obat penurun panas.",
        prompt: "Kapan obat dalam audio harus diminum?",
        audio: "こちらはねつをさげるおくすりです。ねつがさんじゅうはちどごぶいじょうのときに、いちじょうのんでください。",
        options: [
          "Setiap pagi sebelum sarapan walaupun tidak demam.",
          "Tiga kali sehari sesudah makan malam dan makan siang.",
          "Satu tablet saat demam mencapai 38,5 derajat atau lebih.",
          "Dua tablet sebelum tidur agar cepat mengantuk."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "ねつをさげるおくすり (obat penurun panas) diminum いちじょう (1 tablet) ketika suhu tubuh 38,5 derajat ke atas (さんじゅうはちどごぶいじょうのとき)."
      },
      {
        id: "s1-c55-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan sopan bahasa Jepang tentang efek samping obat.",
        scenario: "Besok kamu harus mengemudi ke luar kota sehingga ingin bertanya apakah obat pilek ini membuat mengantuk.",
        prompt: "Tanyakan: 'Apakah obat ini membuat mengantuk?'",
        accepted: [
          "このくすりはねむくなりますか",
          "この薬は眠くなりますか",
          "この薬はねむくなりますか",
          "ねむくなりますか",
          "眠くなりますか"
        ],
        answer: "この 薬[くすり]は 眠[ねむ]くなりますか",
        answerRomaji: "Kono kusuri wa nemuku narimasu ka",
        explain: "眠[ねむ]くなりますか adalah pertanyaan penting di apotek Jepang sebelum berkendara atau mengoperasikan mesin."
      },
      {
        id: "s1-c55-d",
        type: "audio-choice",
        instruction: "Dengarkan peringatan apoteker mengenai obat flu berikut, lalu pilih hal yang dilarang.",
        scenario: "Apoteker menjelaskan perhatian khusus sebelum kamu pulang.",
        prompt: "Apa peringatan utama apoteker menurut audio?",
        audio: "このくすりはのむとねむくなることがあります。くるまのうんてんはしないでください。",
        options: [
          "Jangan meminum obat ini bersama air putih hangat.",
          "Jangan menyetir mobil karena obat ini bisa membuat mengantuk.",
          "Jangan menyimpan obat ini di dalam kamar bersuhu sejuk.",
          "Jangan berjalan kaki di luar rumah selama tiga hari penuh."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "ねむくなることがあります (bisa menyebabkan kantuk) diikuti larangan くるまのうんてんはしないでください (jangan mengemudikan mobil)."
      },
      {
        id: "s1-c55-e",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan apoteker tentang obat kumur atau salep berikut, lalu pilih instruksi penyimpanan yang benar.",
        scenario: "Kamu menerima obat tetes mata di apotek.",
        prompt: "Apa aturan pemakaian yang dijelaskan?",
        audio: "めぐすりは、いちにちによんかい、りょうめにいってきずつさしてください。つかったられいぞうこにいれてください。",
        options: [
          "Diminum satu sendok setiap makan siang dan simpan di tas.",
          "Oleskan di sekitar pelipis sebelum tidur malam saja.",
          "Gunakan hanya bila mata berair dan simpan di dekat kompor.",
          "Teteskan satu tetes di kedua mata 4 kali sehari, lalu simpan di kulkas."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "いちにちによんかい (4 kali sehari), りょうめにいってきずつ (masing-masing 1 tetes di kedua mata), dan れいぞうこにいれてください (simpan di kulkas)."
      }
    ]
  };

  T["56"] = {
    candoNo: "56",
    lesson: 15,
    items: [
      {
        id: "s1-c56-a",
        type: "type-answer",
        instruction: "Tulis arti istilah aturan minum obat pada kemasan dalam bahasa Jepang.",
        scenario: "Pada kantong obat dari apotek tertulis keterangan untuk meminum obat sesudah makan.",
        prompt: "Tulis istilah bahasa Jepang untuk 'sesudah makan' (aturan minum obat):",
        accepted: [
          "しょくご",
          "食後",
          "しょくごにのむ",
          "食後に飲む"
        ],
        answer: "食後[しょくご]",
        answerRomaji: "Shokugo",
        explain: "Istilah medis pada bungkus obat Jepang: 食前[しょくぜん] (sebelum makan), 食後[しょくご] (sesudah makan), dan 就寝前[しゅうしんまえ] (sebelum tidur)."
      },
      {
        id: "s1-c56-b",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan label aturan pakai pada bungkus obat berikut, lalu pilih dosis yang benar.",
        scenario: "Kamu mengecek keterangan dosis di kotak obat sakit kepala yang dibeli di toko obat.",
        prompt: "Berapa dosis untuk orang dewasa sekali minum?",
        audio: "ようほうようりょう。おとな、じゅうごさいいじょう、いちかいにじょう、いちにちさんかいまで、しょくごにのんでください。",
        options: [
          "Usia 15 tahun ke atas: 2 tablet sekali minum, maksimal 3 kali sehari sesudah makan.",
          "Usia 15 tahun ke atas: 3 tablet sekali minum, 2 kali sehari sebelum tidur.",
          "Usia di bawah 15 tahun: 2 tablet setiap satu jam saat perut kosong.",
          "Seluruh usia: 1 tablet sehari sekali di pagi hari sebelum makan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "おとな、じゅうごさいいじょう (dewasa 15 tahun ke atas), いちかいにじょう (2 tablet per minum), いちにちさんかいまで (maks 3 kali sehari), しょくご (sesudah makan)."
      },
      {
        id: "s1-c56-c",
        type: "type-answer",
        instruction: "Tulis istilah bahasa Jepang untuk aturan minum obat 'sebelum makan'.",
        scenario: "Obat maag yang kamu beli harus diminum sekitar 30 menit sebelum makan.",
        prompt: "Tulis istilah bahasa Jepang untuk 'sebelum makan' (aturan minum obat):",
        accepted: [
          "しょくぜん",
          "食前",
          "しょくぜんにのむ",
          "食前に飲む"
        ],
        answer: "食前[しょくぜん]",
        answerRomaji: "Shokuzen",
        explain: "食前[しょくぜん] berarti sebelum makan (umumnya sekitar 30 menit sebelum menyantap makanan)."
      },
      {
        id: "s1-c56-d",
        type: "audio-choice",
        instruction: "Dengarkan keterangan peringatan pada kemasan obat berikut, lalu pilih siapa yang tidak boleh meminumnya.",
        scenario: "Kamu membaca bagian catatan penting pada belakang kotak obat.",
        prompt: "Apa larangan usia yang tertulis menurut audio?",
        audio: "ちゅうい。ななさいみまんのこどもは、このくすりをのまないでください。また、のみすぎにきをつけてください。",
        options: [
          "Orang berusia di atas 70 tahun dilarang meminum obat ini.",
          "Hanya boleh diminum oleh balita sebelum tidur malam.",
          "Anak-anak usia 7 sampai 15 tahun harus meminum tiga tablet sekaligus.",
          "Anak berusia di bawah 7 tahun tidak boleh meminum obat ini."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ななさいみまん berarti kurang dari/di bawah 7 tahun (未満[みまん]). Kalimat のまないでください melarang penggunaannya."
      },
      {
        id: "s1-c56-e",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan instruksi kapsul berikut, lalu pilih aturan waktu minum yang tepat.",
        scenario: "Kamu memeriksa kertas informasi obat yang diberikan apotek.",
        prompt: "Berapa hari obat tersebut harus dihabiskan dan kapan diminum?",
        audio: "もらったおなかのくすりは、しゅうしんまえに、いちじょう、みずでかんでのまないで、そのままのみこんでください。ごにちぶんあります。",
        options: [
          "Diminum setiap pagi sambil dikunyah untuk jatah 3 hari.",
          "Diminum 2 tablet saat sarapan dengan susu hangat untuk 7 hari.",
          "Diminum 1 tablet sebelum tidur tanpa dikunyah, tersedia untuk 5 hari.",
          "Dilarutkan ke dalam air dingin lalu dipakai berkumur setiap jam."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "しゅうしんまえ (sebelum tidur), いちじょう (1 tablet), かんでのまないで (jangan dikunyah), dan ごにちぶん (jatah 5 hari)."
      }
    ]
  };

  /* =========================================================================
   * BAB 16 (Can-do 57–60): 食[た]べすぎないように して います
   * ========================================================================= */
  T["57"] = {
    candoNo: "57",
    lesson: 16,
    items: [
      {
        id: "s1-c57-a",
        type: "type-answer",
        instruction: "Tulis saran kesehatan dalam bahasa Jepang kepada rekan yang tampak tidak enak badan.",
        scenario: "Teman sekantormu terlihat pucat dan mengeluh pusing sejak pagi.",
        prompt: "Berikan saran dengan ramah: 'Sebaiknya pulang lebih awal hari ini.'",
        accepted: [
          "きょうははやくかえったほうがいいですよ",
          "今日は早く帰ったほうがいいですよ",
          "きょうははやくかえったほうがいいです",
          "今日は早く帰ったほうがいいです",
          "はやくかえったほうがいいですよ",
          "早く帰ったほうがいいですよ"
        ],
        answer: "今日[きょう]は 早[はや]く 帰[かえ]った ほうが いいですよ",
        answerRomaji: "Kyou wa hayaku kaetta hou ga ii desu yo",
        explain: "Pola 〜た ほうが いいですよ digunakan untuk memberikan saran atau anjuran positif secara halus kepada orang yang kurang sehat."
      },
      {
        id: "s1-c57-b",
        type: "audio-choice",
        instruction: "Dengarkan saran rekan kerja berikut, lalu pilih nasihat yang disampaikan.",
        scenario: "Temanmu tahu kamu sedang pilek dan suara serak.",
        prompt: "Apa yang disarankan oleh pembicara?",
        audio: "ぐあいがわるそうですね。あたたかいしょうがゆをのんで、ゆっくりねたほうがいいですよ。",
        options: [
          "Makan es krim dingin agar tenggorokan terasa segar.",
          "Minum wedang jahe hangat lalu tidur beristirahat dengan tenang.",
          "Lembur sampai malam agar pekerjaan cepat selesai.",
          "Berlari keliling taman supaya keringat cepat keluar."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "あたたかいしょうがゆ (minuman jahe hangat) dan ゆっくりねたほうがいいですよ (sebaiknya tidur nyenyak/istirahat)."
      },
      {
        id: "s1-c57-c",
        type: "type-answer",
        instruction: "Tulis saran larangan ringan dalam bahasa Jepang kepada teman yang sedang sakit perut.",
        scenario: "Rekanmu mengeluh sakit perut tetapi tetap hendak memesan kopi dingin.",
        prompt: "Sarankan: 'Sebaiknya tidak minum minuman dingin.'",
        accepted: [
          "つめたいのみものはのまないほうがいいですよ",
          "冷たい飲み物は飲まないほうがいいですよ",
          "つめたいのみものはのまないほうがいいです",
          "冷たい飲み物は飲まないほうがいいです",
          "つめたいものをのまないほうがいいですよ",
          "冷たいものを飲まないほうがいいですよ"
        ],
        answer: "冷[つめ]たい 飲[の]み物[もの]は 飲[の]まない ほうが いいですよ",
        answerRomaji: "Tsumetai nomimono wa nomanai hou ga ii desu yo",
        explain: "Untuk menyarankan agar seseorang menghindari sesuatu, gunakan bentuk-nai + ほうが いいですよ."
      },
      {
        id: "s1-c57-d",
        type: "audio-choice",
        instruction: "Dengarkan keluhan rekan kerjamu berikut, lalu pilih saran bahasa Jepang yang paling sesuai.",
        scenario: "Temanmu terus mengusap matanya dan berkata lehernya kaku karena terlalu lama menatap layar.",
        prompt: "Pilih balasan saran yang paling alami.",
        audio: "パソコンをみすぎて、めがつかれてしまいました。",
        options: [
          "ときどき 休[やす]んで、遠[とお]くを 見[み]た ほうが いいですよ。",
          "もっと おそくまで 仕事[しごと]を した ほうが いいですよ。",
          "いいえ、パソコンは わたしの では ありません。",
          "きのうの えいがは とても おもしろかったです。"
        ],
        optionRomajis: [
          "Tokidoki yasunde, tooku o mita hou ga ii desu yo.",
          "Motto osoku made shigoto o shita hou ga ii desu yo.",
          "Iie, pasokon wa watashi no dewa arimasen.",
          "Kinou no eiga wa totemo omoshirokatta desu."
        ],
        answer: 0,
        explain: "Jika mata lelah menatap komputer, saran yang logis adalah sesekali istirahat dan memandang ke kejauhan (遠[とお]くを見[み]たほうがいいですよ)."
      },
      {
        id: "s1-c57-e",
        type: "audio-choice",
        instruction: "Dengarkan nasihat kesehatan berikut, lalu pilih hal yang dianjurkan saat bahu kaku.",
        scenario: "Senior kantor melihatmu sering memijat pundak sendiri.",
        prompt: "Apa cara meredakan keluhan menurut audio?",
        audio: "かたがこっているときは、あついタオルでちょっとあたためて、かるくストレッチするといいですよ。",
        options: [
          "Menempelkan es batu dingin di bahu selama satu jam penuh.",
          "Duduk diam tanpa menggerakkan tangan sepanjang hari.",
          "Menghindari mandi air hangat selama satu minggu.",
          "Mengompres sebentar dengan handuk panas dan melakukan peregangan ringan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "あついタオルでちょっとあたためて (hangatkan sebentar dengan handuk panas) dan かるくストレッチするといいですよ (baik jika melakukan peregangan ringan)."
      }
    ]
  };

  T["58"] = {
    candoNo: "58",
    lesson: 16,
    items: [
      {
        id: "s1-c58-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang kebiasaan menjaga kesehatan yang kamu lakukan.",
        scenario: "Temanmu memuji kamu terlihat bugar dan bertanya apa rahasia kesehatanmu.",
        prompt: "Ceritakan: 'Saya berusaha untuk tidur cepat di malam hari.'",
        accepted: [
          "よるははやくねるようにしています",
          "夜は早く寝るようにしています",
          "はやくねるようにしています",
          "早く寝るようにしています",
          "よるは、はやくねるようにしています",
          "夜は、早く寝るようにしています"
        ],
        answer: "夜[よる]は 早[はや]く 寝[ね]るように して います",
        answerRomaji: "Yoru wa hayaku neru you ni shite imasu",
        explain: "Pola 〜ように して います menyatakan kebiasaan atau usaha yang terus dijaga secara sadar."
      },
      {
        id: "s1-c58-b",
        type: "audio-choice",
        instruction: "Dengarkan cerita kebiasaan sehat seseorang berikut, lalu pilih upaya yang ia lakukan.",
        scenario: "Rekan kerja menceritakan pola makan barunya.",
        prompt: "Apa kebiasaan yang sedang ia jalani?",
        audio: "まいにちやさいをたくさんたべて、あまいものはなるべくたべないようにしています。",
        options: [
          "Makan makanan manis setiap malam agar cepat tidur.",
          "Hanya minum jus kaleng dan berhenti makan sayur hijau.",
          "Banyak makan sayur setiap hari dan berusaha sebisa mungkin menghindari makanan manis.",
          "Berpuasa penuh setiap akhir pekan tanpa minum air."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "やさいをたくさんたべて (banyak makan sayur) dan あまいものはなるべくたべないようにしています (berusaha sebisa mungkin tidak makan yang manis)."
      },
      {
        id: "s1-c58-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang tentang pantangan makan yang kamu jaga demi kesehatan.",
        scenario: "Kamu sedang menjaga berat badan dan kesehatan lambung setiap kali makan di luar.",
        prompt: "Sampaikan: 'Saya berusaha untuk tidak makan berlebihan.'",
        accepted: [
          "たべすぎないようにしています",
          "食べすぎないようにしています",
          "食べ過ぎないようにしています",
          "たべすぎないようにしています。"
        ],
        answer: "食[た]べすぎないように して います",
        answerRomaji: "Tabesuginai you ni shite imasu",
        explain: "Bentuk-masu + すぎない (tidak berlebihan) + ように して います menyatakan upaya menahan kebiasaan kurang sehat."
      },
      {
        id: "s1-c58-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan teman berikut, lalu pilih jawaban kebiasaan sehat yang paling tepat.",
        scenario: "Saat makan siang, temanmu bertanya bagaimana caramu menjaga kebugaran.",
        prompt: "Pilih balasan yang tepat dalam bahasa Jepang.",
        audio: "けんこうのために、なにかきをつけていることはありますか。",
        options: [
          "はい、きのう びょういんへ 行[い]きました。",
          "エレベーターを 使[つか]わないで、かいだんを 使[つか]うように して います。",
          "いいえ、でんしゃの ほうが はやいですね。",
          "あしたは だいじな かいぎが あります。"
        ],
        optionRomajis: [
          "Hai, kinou byouin e ikimashita.",
          "Erebeetaa o tsukawanaide, kaidan o tsukau you ni shite imasu.",
          "Iie, densha no hou ga hayai desu ne.",
          "Ashita wa daiji na kaigi ga arimasu."
        ],
        answer: 1,
        explain: "かいだんを使[つか]うようにしています (berusaha memakai tangga daripada lift) adalah jawaban langsung untuk pertanyaan kebiasaan sehat."
      },
      {
        id: "s1-c58-e",
        type: "audio-choice",
        instruction: "Dengarkan kebiasaan olahraga ringan berikut, lalu pilih rutinitas pembicara.",
        scenario: "Seorang pekerja kantoran berbagi rutinitas perjalanannya setiap hari.",
        prompt: "Apa yang biasa ia lakukan saat pulang kerja?",
        audio: "かえりはいちえきまえでおりて、いえまでさんじゅっぷんぐらいあるくようにしています。",
        options: [
          "Turun satu stasiun lebih awal lalu berjalan kaki sekitar 30 menit ke rumah.",
          "Naik taksi setiap sore agar tidak lelah di perjalanan.",
          "Berlari maraton setiap pagi sejauh sepuluh kilometer.",
          "Berenang di kolam kantor selama satu jam sebelum pulang."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "いちえきまえでおりて (turun satu stasiun sebelumnya) dan さんじゅっぷんぐらいあるくようにしています (berusaha jalan kaki sekitar 30 menit)."
      }
    ]
  };

  T["59"] = {
    candoNo: "59",
    lesson: 16,
    items: [
      {
        id: "s1-c59-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan informasi berita wabah secara sederhana.",
        scenario: "Saat menonton berita musim panas, kamu melihat laporan kasus keracunan makanan sedang meningkat.",
        prompt: "Sampaikan: 'Keracunan makanan sedang meningkat.'",
        accepted: [
          "しょくちゅうどくがふえています",
          "食中毒が増えています",
          "しょくちゅうどくがふえてます",
          "食中毒が増えてます"
        ],
        answer: "食中毒[しょくちゅうどく]が 増[ふ]えています",
        answerRomaji: "Shokuchuudoku ga fuete imasu",
        explain: "増[ふ]えています menyatakan tren peningkatan jumlah kasus penyakit atau kejadian dalam berita."
      },
      {
        id: "s1-c59-b",
        type: "audio-choice",
        instruction: "Dengarkan cuplikan berita kesehatan berikut, lalu pilih gejala dan pencegahannya.",
        scenario: "Penyiar berita TV melaporkan penyakit yang banyak muncul saat musim panas.",
        prompt: "Apa penyakit dan anjuran pencegahan utama dalam berita?",
        audio: "ニュースです。きおんがたかく、ねっちゅうしょうでびょういんにはこばれるひとがふえています。のどがかわくまえに、こまめにすいぶんをとってください。",
        options: [
          "Influenza; disarankan tidur dengan jendela terbuka lebar.",
          "Alergi serbuk bunga; disarankan menjemur baju di halaman rumah.",
          "Keracunan makanan; disarankan menyimpan semua makanan di meja dapur.",
          "Heatstroke (sengatan panas); minum air secara berkala sebelum merasa haus."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ねっちゅうしょう (heatstroke), きおんがたかく (suhu tinggi), dan のどがかわくまえにこまめにすいぶんをとってください (minum cairan berkala sebelum haus)."
      },
      {
        id: "s1-c59-c",
        type: "type-answer",
        instruction: "Tulis kalimat anjuran pencegahan penyakit sederhana dalam bahasa Jepang.",
        scenario: "Kamu melihat berita flu mulai menyebar dan mengingatkan anggota keluargamu untuk rajin mencuci tangan.",
        prompt: "Ucapkan: 'Mari kita mencuci tangan dengan baik.'",
        accepted: [
          "てをよくあらいましょう",
          "手をよく洗いましょう",
          "てをきれいにあらいましょう",
          "手をきれいに洗いましょう"
        ],
        answer: "手[て]を よく 洗[あら]いましょう",
        answerRomaji: "Te o yoku araimashou",
        explain: "手[て]を よく 洗[あら]う (mencuci tangan dengan bersih) adalah langkah pencegahan paling dasar dalam berita kesehatan Jepang."
      },
      {
        id: "s1-c59-d",
        type: "audio-choice",
        instruction: "Dengarkan berita musim semi berikut, lalu pilih pokok bahasannya.",
        scenario: "Radio pagi memberikan informasi kesehatan bagi para komuter.",
        prompt: "Penyakit/gangguan apa yang dibahas dan gejala yang muncul?",
        audio: "ことしはかふんがおおいため、めのかゆみやくしゃみ、はなみずがでるひとがおおいです。そとにでるときはマスクをつけましょう。",
        options: [
          "Demam berdarah dengan gejala ruam merah di tangan dan kaki.",
          "Infeksi lambung karena makan makanan mentah di restoran.",
          "Alergi serbuk bunga (kafun) dengan gejala mata gatal, bersin, dan pilek.",
          "Pneumonia berat akibat cuaca salju lebat di pegunungan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "かふん (serbuk bunga/kafun), めのかゆみ (mata gatal), くしゃみ (bersin), はなみず (ingus), dan anjuran memakai masker saat keluar rumah."
      },
      {
        id: "s1-c59-e",
        type: "audio-choice",
        instruction: "Dengarkan berita peringatan keracunan makanan berikut, lalu pilih cara pencegahan yang disebut.",
        scenario: "Reporter menjelaskan langkah aman mengolah makanan saat cuaca lembap.",
        prompt: "Apa yang diminta dalam berita?",
        audio: "つゆのじきは、しょくちゅうどくにきをつけてください。たべものはながくおかないで、にくやたまごはよくひをとおしてたべてください。",
        options: [
          "Makan daging setengah matang agar nutrisinya tidak hilang.",
          "Jangan membiarkan makanan terlalu lama, serta masak daging dan telur hingga matang.",
          "Cuci telur dengan sabun cuci piring lalu simpan di luar kulkas.",
          "Boleh mengonsumsi makanan sisa kemarin tanpa perlu dipanaskan."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "ながくおかないで (jangan dibiarkan lama) dan にくやたまごはよくひをとおして (masak daging dan telur sampai matang sempurna)."
      }
    ]
  };

  T["60"] = {
    candoNo: "60",
    lesson: 16,
    items: [
      {
        id: "s1-c60-a",
        type: "type-answer",
        instruction: "Tulis tindakan pencegahan penularan penyakit dalam bahasa Jepang sesuai poster klinik.",
        scenario: "Di ruang tunggu klinik terpasang poster pencegahan flu yang menyarankan pasien memakai masker.",
        prompt: "Tulis: 'Tolong kenakan masker.'",
        accepted: [
          "ますくをつけてください",
          "マスクをつけてください",
          "マスクをしてください",
          "ますくをしてください",
          "マスクを着用してください"
        ],
        answer: "マスクを つけて ください",
        answerRomaji: "Masuku o tsukete kudasai",
        explain: "Untuk kata マスク (masker), verba yang paling umum digunakan sehari-hari adalah つける atau する."
      },
      {
        id: "s1-c60-b",
        type: "audio-choice",
        instruction: "Dengarkan isi poster pencegahan infeksi berikut, lalu pilih tiga langkah utamanya.",
        scenario: "Kamu membaca poster berwarna biru di pintu masuk sekolah bahasa.",
        prompt: "Langkah pencegahan apa yang tercantum di poster?",
        audio: "かぜよぼう。そとからかえったら、てあらいとうがいをしましょう。そして、へやのくうきをいれかえてください。",
        options: [
          "Mencuci tangan, berkumur setelah pulang, serta mengganti sirkulasi udara ruangan.",
          "Tidur di lantai dingin, mematikan lampu kamar, dan berpuasa air.",
          "Makan makanan pedas, minum soda dingin, dan menutup rapat semua jendela.",
          "Memakai kacamata hitam dan selalu berada di ruangan tanpa ventilasi."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "てあらい (cuci tangan), うがい (berkumur), dan へやのくうきをいれかえる (mengganti udara/ventilasi ruangan)."
      },
      {
        id: "s1-c60-c",
        type: "type-answer",
        instruction: "Tulis kalimat sederhana bahasa Jepang yang menganjurkan untuk berkumur setelah pulang.",
        scenario: "Poster kesehatan musim dingin menganjurkan agar selalu berkumur sesampainya di rumah.",
        prompt: "Tulis: 'Silakan berkumur (tenggorokan).'",
        accepted: [
          "うがいをしてください",
          "うがいをしましょう",
          "うがいしてください"
        ],
        answer: "うがいを して ください",
        answerRomaji: "Ugai o shite kudasai",
        explain: "うがい adalah kebiasaan berkumur tenggorokan yang sangat ditekankan pada poster kesehatan di Jepang."
      },
      {
        id: "s1-c60-d",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan poster etika batuk berikut, lalu pilih maksud yang tepat.",
        scenario: "Di stasiun dan klinik ada poster bertema せきエチケット.",
        prompt: "Apa yang harus dilakukan jika bersin atau batuk saat tidak memakai masker?",
        audio: "せきエチケット。マスクがないときは、ティッシュやそででくちとはなをおおってください。",
        options: [
          "Tahan napas selama lima menit sambil berdiri di dekat pintu.",
          "Langsung keluar dari kereta dengan berlari sekencang mungkin.",
          "Tutup mulut dan hidung menggunakan telapak tangan lalu jabat tangan.",
          "Tutup mulut dan hidung menggunakan tisu atau lengan baju."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ティッシュやそででくちとはなをおおってください berarti tutuplah mulut dan hidung dengan tisu atau lengan baju (そで)."
      },
      {
        id: "s1-c60-e",
        type: "audio-choice",
        instruction: "Dengarkan pengumuman poster ruang tunggu tentang suhu dan alkohol berikut, lalu pilih tindakan yang diminta.",
        scenario: "Poster di lobi kantor menampilkan langkah sebelum masuk ruangan.",
        prompt: "Apa yang diminta poster kepada pengunjung yang mengalami demam?",
        audio: "はいるまえに、アルコールでゆびをしょうどくしてください。さんじゅうななどごぶいじょうのねつがあるかたは、うけつけまでおしらせください。",
        options: [
          "Langsung masuk ke ruang rapat dan menyalakan pendingin ruangan.",
          "Tidak perlu melapor asalkan memakai jaket tebal selama di dalam.",
          "Sterilkan jari dengan alkohol; bila demam 37,5°C ke atas, beri tahu resepsionis.",
          "Tunggu di luar gedung selama tiga jam sebelum diperbolehkan masuk."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "アルコールでゆびをしょうどく (desinfeksi jari dengan alkohol) dan bila demam 37,5°C ke atas (さんじゅうななどごぶいじょう), lapor ke resepsionis (うけつけまでおしらせください)."
      }
    ]
  };

  /* =========================================================================
   * BAB 17 (Can-do 61–64): 兄[あに]が くれた お 守[まも]りです
   * ========================================================================= */
  T["61"] = {
    candoNo: "61",
    lesson: 17,
    items: [
      {
        id: "s1-c61-a",
        type: "type-answer",
        instruction: "Tulis salam dasar bahasa Jepang saat baru tiba di pintu rumah seseorang.",
        scenario: "Kamu mengunjungi rumah teman Jepang untuk pertama kalinya dan menekan bel pintu masuk.",
        prompt: "Ucapkan salam permisi saat bertamu ke rumah orang lain:",
        accepted: [
          "ごめんください",
          "ごめんください。"
        ],
        answer: "ごめんください",
        answerRomaji: "Gomen kudasai",
        explain: "ごめんください adalah salam sopan klasik saat datang ke pintu depan (genkan) rumah seseorang."
      },
      {
        id: "s1-c61-b",
        type: "audio-choice",
        instruction: "Dengarkan salam saat tamu masuk ke rumah berikut, lalu pilih respons tuan rumah yang tepat.",
        scenario: "Temanmu baru melepas sepatu di depan pintu dan hendak melangkah masuk.",
        prompt: "Apa maksud ungkapan yang diucapkan tamu?",
        audio: "こんにちは。きょうはおまねきありがとうございます。おじゃまします。",
        options: [
          "Meminta maaf karena akan segera pulang ke rumahnya.",
          "Berterima kasih telah diundang dan meminta izin masuk ke rumah.",
          "Mengeluh karena jalanan menuju rumah sangat macet.",
          "Bertanya apakah ia boleh meminjam payung untuk besok."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "おまねきありがとうございます (terima kasih atas undangannya) dan おじゃまします (permisi saya masuk/mengganggu)."
      },
      {
        id: "s1-c61-c",
        type: "type-answer",
        instruction: "Tulis salam perpisahan sopan dalam bahasa Jepang saat pamit pulang dari rumah teman.",
        scenario: "Setelah makan malam dan mengobrol hangat, kamu sudah berdiri di pintu depan untuk pamit pulang.",
        prompt: "Ucapkan: 'Permisi, terima kasih atas jamuannya (saya sudah mengganggu).'",
        accepted: [
          "おじゃましました",
          "おじゃましました。",
          "お邪魔しました",
          "お邪魔しました。"
        ],
        answer: "おじゃましました",
        answerRomaji: "Ojamashimashita",
        explain: "Saat melangkah masuk digunakan bentuk kini おじゃまします, sedangkan saat berpamitan pulang digunakan bentuk lampau おじゃましました."
      },
      {
        id: "s1-c61-d",
        type: "audio-choice",
        instruction: "Dengarkan ucapan tuan rumah saat menyambutmu di depan pintu, lalu pilih balasan bahasa Jepang yang paling alami.",
        scenario: "Tuan rumah membuka pintu sambil tersenyum dan mempersilakanmu masuk.",
        prompt: "Pilih balasan yang tepat saat kamu masuk rumah.",
        audio: "よくいらっしゃいました。どうぞおあがりください。",
        options: [
          "いいえ、あしたは やすみでは ありません。",
          "ごちそうさまでした。また あした。",
          "お元気[げんき]で。いってらっしゃい。",
          "ありがとう ございます。おじゃまします。"
        ],
        optionRomajis: [
          "Iie, ashita wa yasumi dewa arimasen.",
          "Gochisousama deshita. Mata ashita.",
          "Ogenki de. Itterasshai.",
          "Arigatou gozaimasu. Ojamashimasu."
        ],
        answer: 3,
        explain: "Ketika dipersilakan masuk (どうぞおあがりください), balasan standarnya adalah mengucapkan terima kasih diikuti おじゃまします."
      },
      {
        id: "s1-c61-e",
        type: "audio-choice",
        instruction: "Dengarkan percakapan di ruang tamu berikut, lalu pilih maksud tuan rumah.",
        scenario: "Kamu baru duduk di ruang tamu rumah rekan kerjamu.",
        prompt: "Apa yang diminta tuan rumah kepada tamu?",
        audio: "どうぞらくにしてください。つめたいおちゃとあたたかいコーヒー、どちらがいいですか。",
        options: [
          "Mempersilakan tamu bersantai dan memilih antara teh dingin atau kopi hangat.",
          "Meminta tamu membantu mencuci gelas di dapur belakang.",
          "Memberi tahu bahwa tidak ada minuman tersedia di rumah.",
          "Mengajak tamu segera pindah ke restoran di dekat stasiun."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "どうぞらくにしてください (silakan santai/nyaman) lalu menawarkan pilihan minuman teh dingin atau kopi hangat."
      }
    ]
  };

  T["62"] = {
    candoNo: "62",
    lesson: 17,
    items: [
      {
        id: "s1-c62-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang saat menyerahkan oleh-oleh kepada tuan rumah.",
        scenario: "Baru pulang dari perjalanan ke Kyoto, kamu membawa sekotak kue manis untuk keluarga temanmu.",
        prompt: "Ucapkan secara ringkas: 'Ini oleh-oleh (untuk Anda).'",
        accepted: [
          "これ、おみやげです",
          "これ、お土産です",
          "これおみやげです",
          "これお土産です",
          "これはおみやげです",
          "これはお土産です"
        ],
        answer: "これ、お土産[みやげ]です",
        answerRomaji: "Kore, omiyage desu",
        explain: "Ungkapan singkat これ、お土産[みやげ]です lazim diikuti penjelasan asal atau jenis barangnya."
      },
      {
        id: "s1-c62-b",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan oleh-oleh berikut, lalu pilih barang dan rasanya.",
        scenario: "Rekan kerja membawa oleh-oleh dari kampung halamannya di Indonesia.",
        prompt: "Apa oleh-oleh yang dijelaskan dalam audio?",
        audio: "これ、くにのおみやげです。ばりとうのコーヒーで、すこしにがいですが、かおりがとてもいいですよ。",
        options: [
          "Teh hijau dari Shizuoka yang sangat manis dan dingin.",
          "Kue kering rasa keju yang dibeli di toko depan stasiun.",
          "Kopi dari Pulau Bali yang sedikit pahit tetapi harum sekali.",
          "Cokelat susu yang harus disimpan di dalam kulkas."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "ばりとうのコーヒー (kopi Pulau Bali), すこしにがい (sedikit pahit), dan かおりがとてもいい (aromanya sangat harum)."
      },
      {
        id: "s1-c62-c",
        type: "type-answer",
        instruction: "Tulis penjelasan singkat dalam bahasa Jepang tentang rasa kue oleh-oleh.",
        scenario: "Kamu menyerahkan jajanan tradisional daerahmu kepada tetangga Jepang dan menjelaskan rasanya manis dan lezat.",
        prompt: "Jelaskan: 'Ini kue yang manis dan enak.'",
        accepted: [
          "あまくておいしいおかしです",
          "甘くておいしいお菓子です",
          "あまくておいしいかしです",
          "あまくておいしいおかしですよ",
          "甘くておいしいお菓子ですよ"
        ],
        answer: "甘[あま]くて おいしい お菓子[かし]です",
        answerRomaji: "Amakute oishii okashi desu",
        explain: "Untuk menggabungkan dua kata sifat-i dalam satu penjelasan, ubah akhiran -i menjadi -kute seperti 甘[あま]くて おいしい."
      },
      {
        id: "s1-c62-d",
        type: "audio-choice",
        instruction: "Dengarkan ucapan terima kasih dari temanmu atas oleh-oleh yang kamu bawa, lalu pilih jawaban lanjutan yang sesuai.",
        scenario: "Temanmu terkejut senang melihat bungkus oleh-oleh yang kamu serahkan.",
        prompt: "Pilih penjelasan oleh-oleh yang tepat dalam bahasa Jepang.",
        audio: "わあ、ありがとうございます。これはなんですか。",
        options: [
          "北海道[ほっかいどう]の チーズケーキです。冷[ひ]やして 食[た]べて ください。",
          "いいえ、ここは わたしの うちでは ありません。",
          "きのうの ばん、あめが たくさん ふりました。",
          "すみません、なんじの でんしゃに のりますか。"
        ],
        optionRomajis: [
          "Hokkaidou no chiizukeeki desu. Hiyashite tabete kudasai.",
          "Iie, koko wa watashi no uchi dewa arimasen.",
          "Kinou no ban, ame ga takusan furimashita.",
          "Sumimasen, nanji no densha ni norimasu ka."
        ],
        answer: 0,
        explain: "Pertanyaan これはなんですか (ini apa?) dijawab dengan asal dan jenis barang serta saran penyajian: 冷[ひ]やして食[た]べてください (silakan makan dalam keadaan dingin)."
      },
      {
        id: "s1-c62-e",
        type: "audio-choice",
        instruction: "Dengarkan penjelasan cara menikmati oleh-oleh berikut, lalu pilih instruksi yang benar.",
        scenario: "Tamu menyerahkan satu bungkus makanan khas Osaka.",
        prompt: "Bagaimana cara menyantap atau menyimpan oleh-oleh itu?",
        audio: "これ、おさかのおかしです。しゅうまつまでにたべないと、かたくなってしまいます。レンジですこしあたためてもおいしいですよ。",
        options: [
          "Harus direndam di dalam air dingin selama satu malam.",
          "Tidak boleh dihangatkan dengan microwave sama sekali.",
          "Harus disimpan di lemari pembeku hingga tahun depan.",
          "Sebaiknya dimakan sebelum akhir pekan, dan enak juga dihangatkan sebentar di microwave."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "しゅうまつまでに (sebelum akhir pekan) dan レンジですこしあたためてもおいしい (enak juga jika dihangatkan sebentar di microwave)."
      }
    ]
  };

  T["63"] = {
    candoNo: "63",
    lesson: 17,
    items: [
      {
        id: "s1-c63-a",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan asal sebuah hadiah ulang tahun yang kamu pakai.",
        scenario: "Temanmu memuji jam tanganmu yang bagus, padahal jam itu adalah pemberian teman saat ulang tahun.",
        prompt: "Jelaskan: 'Saya menerimanya dari teman saat ulang tahun.'",
        accepted: [
          "たんじょうびにともだちにもらったんです",
          "誕生日に友達にもらったんです",
          "たんじょうびに、ともだちにもらったんです",
          "誕生日に、友達にもらったんです",
          "たんじょうびにともだちにもらいました",
          "誕生日に友達にもらいました"
        ],
        answer: "誕生日[たんじょうび]に 友[とも]だちに もらったんです",
        answerRomaji: "Tanjoubi ni tomodachi ni moratta n desu",
        explain: "Pola pemberi + に もらったんです digunakan untuk bercerita tentang barang pribadi yang diterima dari seseorang."
      },
      {
        id: "s1-c63-b",
        type: "audio-choice",
        instruction: "Dengarkan cerita tentang jimat atau barang kesayangan berikut, lalu pilih pemberinya.",
        scenario: "Temanmu menunjukkan gantungan kunci berbentuk jimat di tasnya.",
        prompt: "Dari siapa ia menerima jimat tersebut?",
        audio: "このおまもりは、きょねんにほんへくるときに、あにがくれたんです。とてもだいじにしています。",
        options: [
          "Dari kakak laki-lakinya saat akan datang ke Jepang tahun lalu.",
          "Dari guru bahasa Jepang ketika lulus ujian tahun ini.",
          "Ia membelinya sendiri di kuil Kyoto akhir pekan lalu.",
          "Dari teman sekelasnya sebagai hadiah pindah rumah."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "あにがくれたんです berarti kakak laki-lakiku yang memberikannya kepadaku (menggunakan くれた karena subjeknya pemberi)."
      },
      {
        id: "s1-c63-c",
        type: "type-answer",
        instruction: "Tulis kalimat bahasa Jepang untuk bercerita tentang barang yang dibeli saat bepergian.",
        scenario: "Seseorang bertanya tentang cangkir keramik unik yang kamu pajang di meja ruang tamu.",
        prompt: "Ceritakan: 'Saya membelinya di Kyoto.'",
        accepted: [
          "きょうとでかったんです",
          "京都で買ったんです",
          "きょうとでかいました",
          "京都で買いました"
        ],
        answer: "京都[きょうと]で 買[か]ったんです",
        answerRomaji: "Kyouto de katta n desu",
        explain: "Gunakan partikel で untuk tempat membeli barang, lalu 〜んです untuk menjelaskan latar belakang cerita secara akrab."
      },
      {
        id: "s1-c63-d",
        type: "audio-choice",
        instruction: "Dengarkan pertanyaan teman mengenai dompet barumu, lalu pilih jawaban bahasa Jepang yang paling tepat.",
        scenario: "Temanmu tertarik dengan tas kulit berwarna cokelat yang sedang kamu bawa.",
        prompt: "Pilih balasan yang alami tentang asal barang tersebut.",
        audio: "すてきなかばんですね。どこでかったんですか。",
        options: [
          "はい、きのう かいものを しました。",
          "これ、しぶやの おみせで 買[か]ったんです。",
          "いいえ、かばんは とても かるいです。",
          "すみません、いま じかんが ありません。"
        ],
        optionRomajis: [
          "Hai, kinou kaimono o shimashita.",
          "Kore, Shibuya no omise de katta n desu.",
          "Iie, kaban wa totemo karui desu.",
          "Sumimasen, ima jikan ga arimasen."
        ],
        answer: 1,
        explain: "Pertanyaan どこでかったんですか (belinya di mana?) dijawab dengan lokasi toko/tempat seperti しぶやのおみせで買[か]ったんです."
      },
      {
        id: "s1-c63-e",
        type: "audio-choice",
        instruction: "Dengarkan kisah tentang barang milik teman berikut, lalu pilih pernyataan yang benar.",
        scenario: "Seorang rekan kerja menunjukkan syal biru yang ia kenakan.",
        prompt: "Bagaimana cerita asal syal tersebut?",
        audio: "このマフラー、ははがつくってくれたんです。さむいひにいつもつかっています。",
        options: [
          "Ia membelinya secara daring dengan potongan harga besar.",
          "Ia menemukannya tertinggal di dalam lemari kantor.",
          "Ibunya yang membuatkannya, dan ia selalu memakainya saat hari dingin.",
          "Temannya meminjamkannya hanya untuk minggu ini."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "ははがつくってくれたんです berarti 'ibu yang membuatkannya untuk saya' menggunakan pola 〜てくれた."
      }
    ]
  };

  T["64"] = {
    candoNo: "64",
    lesson: 17,
    items: [
      {
        id: "s1-c64-a",
        type: "type-answer",
        instruction: "Tulis kalimat ucapan terima kasih dalam email bahasa Jepang setelah diundang ke rumah teman.",
        scenario: "Malam setelah pulang dari makan malam di rumah rekan kerjamu, kamu mengirim pesan ucapan terima kasih.",
        prompt: "Tulis dengan sopan: 'Terima kasih banyak untuk kemarin.'",
        accepted: [
          "きのうはありがとうございました",
          "昨日はありがとうございました",
          "きのうはほんとうにありがとうございました",
          "昨日は本当にありがとうございました",
          "きのうは、ありがとうございました",
          "昨日は、ありがとうございました"
        ],
        answer: "昨日[きのう]は ありがとう ございました",
        answerRomaji: "Kinou wa arigatou gozaimashita",
        explain: "Email atau pesan terima kasih keesokan hari lazim dibuka dengan 昨日[きのう]はありがとう ございました."
      },
      {
        id: "s1-c64-b",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan email terima kasih singkat berikut, lalu pilih maksud pengirimnya.",
        scenario: "Teman yang baru berkunjung ke rumahmu mengirimkan email keesokan paginya.",
        prompt: "Apa kesan utama pengirim email?",
        audio: "たなかさん、きのうはごしょうたいありがとうございました。てづくりのかれー、とてもおいしかったです。またあそびましょう。",
        options: [
          "Ia mengeluh karena tidak cocok dengan rasa makanan pedas.",
          "Ia membatalkan rencana makan siang karena sedang sakit.",
          "Ia meminta resep masakan untuk dikirimkan lewat pos besok.",
          "Ia berterima kasih atas undangannya dan memuji kari buatan sendiri yang lezat."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "ごしょうたいありがとうございました (terima kasih atas undangannya) dan てづくりのかれー、とてもおいしかったです (kari buatan sendiri sangat enak)."
      },
      {
        id: "s1-c64-c",
        type: "type-answer",
        instruction: "Tulis kalimat pujian dan terima kasih atas jamuan makan di dalam email bahasa Jepang.",
        scenario: "Kamu ingin mengungkapkan bahwa masakan rumah yang disajikan tuan rumah semalam sangat lezat.",
        prompt: "Tulis: 'Masakannya sangat enak.'",
        accepted: [
          "おりょうりはとてもおいしかったです",
          "お料理はとてもおいしかったです",
          "りょうりはとてもおいしかったです",
          "料理はとてもおいしかったです",
          "りょうりがとてもおいしかったです",
          "料理がとてもおいしかったです"
        ],
        answer: "お料理[りょうり]は とても おいしかったです",
        answerRomaji: "Oryouri wa totemo oishikatta desu",
        explain: "Gunakan bentuk lampau おいしかったです untuk memuji jamuan makan yang telah selesai dinikmati."
      },
      {
        id: "s1-c64-d",
        type: "audio-choice",
        instruction: "Dengarkan kalimat penutup email terima kasih berikut, lalu pilih lanjutan bahasa Jepang yang paling sopan.",
        scenario: "Kamu sudah berterima kasih atas acara kemarin dan ingin menutup pesan dengan harapan bisa bertemu lagi.",
        prompt: "Pilih kalimat penutup email yang tepat.",
        audio: "きょうはすてきなじかんをありがとうございました。",
        options: [
          "ごめんください。いますか。",
          "また ぜひ あそびに いきたいです。よろしく お願[ねが]いします。",
          "はやく かえった ほうが いいですよ。",
          "この 薬[くすり]は 食後[しょくご]に 飲[の]んで ください。"
        ],
        optionRomajis: [
          "Gomen kudasai. Imasu ka.",
          "Mata zehi asobi ni ikitai desu. Yoroshiku onegai shimasu.",
          "Hayaku kaetta hou ga ii desu yo.",
          "Kono kusuri wa shokugo ni nonde kudasai."
        ],
        answer: 1,
        explain: "またぜひあそびにいきたいです (lain kali saya sangat ingin main lagi) adalah penutup hangat dan sopan untuk email terima kasih."
      },
      {
        id: "s1-c64-e",
        type: "audio-choice",
        instruction: "Dengarkan pesan terima kasih dari rekan kantor berikut, lalu pilih alasan ia menulis email.",
        scenario: "Rekan baru yang kamu ajak makan siang dan antar keliling kota mengirim pesan.",
        prompt: "Selain berterima kasih atas bantuanmu, apa yang ia lampirkan?",
        audio: "きのうはまちをあんないしてくれてありがとうございました。おれいに、みんなでとったしゃしんをおくりますね。またごはんにいきましょう。",
        options: [
          "Jadwal lembur untuk minggu depan.",
          "Tagihan biaya makan siang di restoran.",
          "Foto yang diambil bersama kemarin sebagai ucapan terima kasih.",
          "Dokumen cuti tahunan untuk ditandatangani."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "みんなでとったしゃしんをおくりますね artinya 'saya kirimkan foto yang diambil bersama ya'."
      }
    ]
  };

  /* =========================================================================
   * BAB 18 (Can-do 65–69): 何[なに]か プレゼントを あげませんか
   * ========================================================================= */
  T["65"] = {
    candoNo: "65",
    lesson: 18,
    items: [
      {
        id: "s1-c65-a",
        type: "type-answer",
        instruction: "Tulis ucapan selamat ulang tahun yang sopan dalam bahasa Jepang.",
        scenario: "Hari ini adalah hari ulang tahun atasan atau rekan kerjamu yang lebih senior.",
        prompt: "Ucapkan dengan sopan: 'Selamat ulang tahun!'",
        accepted: [
          "おたんじょうびおめでとうございます",
          "お誕生日おめでとうございます",
          "たんじょうびおめでとうございます",
          "誕生日おめでとうございます",
          "おたんじょうびおめでとうございます。"
        ],
        answer: "お誕生日[たんじょうび] おめでとう ございます",
        answerRomaji: "Otanjoubi omedetou gozaimasu",
        explain: "Menambahkan お di depan 誕生日[たんじょうび] dan akhiran ございます membuat ucapan terdengar lebih sopan untuk rekan atau atasan."
      },
      {
        id: "s1-c65-b",
        type: "audio-choice",
        instruction: "Dengarkan ucapan selamat berikut, lalu pilih acara bahagia yang sedang dirayakan.",
        scenario: "Di meja makan kantor, semua rekan bertepuk tangan memberi selamat kepada Sato.",
        prompt: "Apa kabar bahagia yang sedang dirayakan?",
        audio: "さとうさん、ごけっこんおめでとうございます。これからもおしあわせに。",
        options: [
          "Ucapan selamat atas pernikahan dan doa semoga bahagia selalu.",
          "Ucapan selamat karena baru lulus ujian masuk universitas.",
          "Ucapan selamat pindah ke apartemen baru di pinggir kota.",
          "Ucapan selamat ulang tahun ke-25 tahun ini."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "ごけっこんおめでとうございます adalah ucapan selamat pernikahan, diikuti おしあわせに (semoga berbahagia)."
      },
      {
        id: "s1-c65-c",
        type: "type-answer",
        instruction: "Tulis ucapan selamat pernikahan yang umum dalam bahasa Jepang.",
        scenario: "Teman sekelasmu mengumumkan bahwa ia akan menikah bulan depan.",
        prompt: "Ucapkan dengan sopan: 'Selamat atas pernikahannya!'",
        accepted: [
          "ごけっこんおめでとうございます",
          "ご結婚おめでとうございます",
          "けっこんおめでとうございます",
          "結婚おめでとうございます"
        ],
        answer: "ご結婚[けっこん] おめでとう ございます",
        answerRomaji: "Gokekkon omedetou gozaimasu",
        explain: "Awalan honorifik ご pada ご結婚[けっこん] membuat ucapan selamat pernikahan terdengar hangat dan beradab."
      },
      {
        id: "s1-c65-d",
        type: "audio-choice",
        instruction: "Dengarkan kabar gembira dari temanmu berikut, lalu pilih ucapan selamat bahasa Jepang yang paling tepat.",
        scenario: "Rekanmu baru saja menerima pengumuman lulus ujian sertifikasi JLPT.",
        prompt: "Pilih ucapan yang paling sesuai.",
        audio: "やりました。にほんごのしけんにごうかくしました。",
        options: [
          "おだいじに なさって ください。",
          "ごめんください、おじゃまします。",
          "すごいですね。ごうかく おめでとう ございます。",
          "いいえ、まだ わかりません。"
        ],
        optionRomajis: [
          "Odaiji ni nasatte kudasai.",
          "Gomen kudasai, ojamashimasu.",
          "Sugoi desu ne. Goukaku omedetou gozaimasu.",
          "Iie, mada wakarimasen."
        ],
        answer: 2,
        explain: "Untuk kabar kelulusan ujian (ごうかくしました), balasan terbaik adalah memuji dan mengucapkan ごうかくおめでとうございます."
      },
      {
        id: "s1-c65-e",
        type: "audio-choice",
        instruction: "Dengarkan ucapan selamat atas kelahiran bayi berikut, lalu pilih doa yang disampaikan.",
        scenario: "Karyawan kantor mengucapkan selamat kepada rekan yang baru menjadi ayah.",
        prompt: "Peristiwa apa yang diucapkan selamat dalam audio?",
        audio: "あかちゃんのごたんじょう、おめでとうございます。げんきにそだちますように。",
        options: [
          "Kelulusan sekolah menengah pertama.",
          "Kelahiran bayi, dengan doa semoga tumbuh sehat.",
          "Promosi jabatan menjadi kepala cabang.",
          "Pembukaan toko roti baru di dekat stasiun."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "あかちゃんのごたんじょう berarti kelahiran bayi, dan げんきにそだちますように berarti semoga tumbuh sehat."
      }
    ]
  };

  T["66"] = {
    candoNo: "66",
    lesson: 18,
    items: [
      {
        id: "s1-c66-a",
        type: "type-answer",
        instruction: "Tulis kalimat ajakan bahasa Jepang untuk berdiskusi memberikan hadiah.",
        scenario: "Rekan senior satu tim akan pindah tugas bulan depan dan kamu ingin mengajak teman lain menyiapkan hadiah.",
        prompt: "Ajak dengan sopan: 'Bagaimana kalau kita memberikan sebuah hadiah?'",
        accepted: [
          "なにかぷれぜんとをあげませんか",
          "何かプレゼントをあげませんか",
          "なにかプレゼントをあげませんか",
          "なにかおくりものをあげませんか",
          "何か贈り物をあげませんか"
        ],
        answer: "何[なに]か プレゼントを あげませんか",
        answerRomaji: "Nanika purezento o agemasen ka",
        explain: "Bentuk 〜ませんか adalah ajakan yang sopan saat mengusulkan rencana patungan hadiah atau pesta perpisahan."
      },
      {
        id: "s1-c66-b",
        type: "audio-choice",
        instruction: "Dengarkan diskusi rekan kerja memilih hadiah perpisahan berikut, lalu pilih kesepakatan mereka.",
        scenario: "Dua staf sedang berunding mencari kado yang praktis untuk teman yang pindah kerja ke luar kota.",
        prompt: "Hadiah apa yang akhirnya dipertimbangkan?",
        audio: "ぶちょうへのプレゼント、なにがいいでしょうか。／おもいものはおくるときたいへんだから、スマホでおくれるいーぎふとカードはどうですか。",
        options: [
          "Sepasang pot keramik besar yang sangat berat.",
          "Tiket parkir bulanan di depan kantor lama.",
          "Peralatan memasak lengkap dalam kardus besar.",
          "Kartu e-gift digital yang bisa dikirim lewat ponsel."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "おもいものはたいへんだから (barang berat merepotkan saat dikirim/dibawa), jadi diusulkan いーぎふとカード (kartu e-gift) lewat ponsel."
      },
      {
        id: "s1-c66-c",
        type: "type-answer",
        instruction: "Tulis pertanyaan bahasa Jepang untuk meminta pendapat soal hadiah yang tepat.",
        scenario: "Kamu bingung memilih kado untuk ulang tahun teman satu apartemen dan bertanya kepada temanmu.",
        prompt: "Tanyakan: 'Sebaiknya (kita beri) apa ya?'",
        accepted: [
          "なにがいいでしょうか",
          "何がいいでしょうか",
          "なにがいいですか",
          "何がいいですか",
          "なににしましょうか",
          "何にしましょうか"
        ],
        answer: "何[なに]が いいでしょうか",
        answerRomaji: "Nani ga ii deshou ka",
        explain: "何[なに]が いいでしょうか terdengar lembut saat mengajak rekan bertukar ide menentukan hadiah."
      },
      {
        id: "s1-c66-d",
        type: "audio-choice",
        instruction: "Dengarkan usulan hadiah berikut, lalu pilih tanggapan persetujuan yang paling alami dalam bahasa Jepang.",
        scenario: "Rekanmu mengusulkan memberi teh kesukaan bos serta kartu QR berisi pesan video tim.",
        prompt: "Pilih respons yang setuju dan mendukung ide tersebut.",
        audio: "おちゃのセットと、きゅーあーるこーどつきのめっせーじカードにするのはどうですか。",
        options: [
          "わあ、いいですね。それに しましょう。",
          "いいえ、ねつが ありますから やすみます。",
          "すみません、ここには すめません。",
          "ごめんください。もう いきます。"
        ],
        optionRomajis: [
          "Waa, ii desu ne. Sore ni shimashou.",
          "Iie, netsu ga arimasu kara yasumimasu.",
          "Sumimasen, koko ni wa sumemasen.",
          "Gomen kudasai. Mou ikimasu."
        ],
        answer: 0,
        explain: "いいですね diikuti それにしましょう (mari kita pilih itu) adalah ungkapan keputusan yang ramah saat memilih hadiah."
      },
      {
        id: "s1-c66-e",
        type: "audio-choice",
        instruction: "Dengarkan diskusi anggaran hadiah berikut, lalu pilih kesepakatan biayanya.",
        scenario: "Tiga rekan kerja menghitung patungan untuk membeli kado pernikahan.",
        prompt: "Berapa jumlah patungan per orang menurut audio?",
        audio: "ぜんぶでろくせんえんぐらいのがいいとおもいます。よんにんでわるから、ひとりせんごひゃくえんずつですね。",
        options: [
          "6.000 yen per orang.",
          "1.500 yen per orang (dibagi empat orang).",
          "4.000 yen per orang karena hanya dua orang yang ikut.",
          "1.000 yen per orang dengan tambahan biaya pengiriman."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "Total sekitar 6.000 yen (ろくせんえん), dibagi 4 orang (よんにんでわる) sehingga masing-masing 1.500 yen (せんごひゃくえんずつ)."
      }
    ]
  };

  T["67"] = {
    candoNo: "67",
    lesson: 18,
    items: [
      {
        id: "s1-c67-a",
        type: "type-answer",
        instruction: "Tulis ungkapan perpisahan dan terima kasih sopan dalam bahasa Jepang saat menerima hadiah perpisahan.",
        scenario: "Di pesta perpisahan kantormu, rekan-rekan kerja memberikan buket bunga dan kado.",
        prompt: "Ucapkan ungkapan klasik: 'Terima kasih banyak atas segala bantuan Anda selama ini.'",
        accepted: [
          "いろいろおせわになりました",
          "いろいろお世話になりました",
          "色々お世話になりました",
          "おせわになりました",
          "お世話になりました"
        ],
        answer: "いろいろ お世話[せわ]に なりました",
        answerRomaji: "Iroiro osewa ni narimashita",
        explain: "いろいろ お世話[せわ]に なりました adalah ungkapan perpisahan standar yang sangat tulus di tempat kerja atau komunitas Jepang."
      },
      {
        id: "s1-c67-b",
        type: "audio-choice",
        instruction: "Dengarkan reaksi seseorang saat menerima hadiah berikut, lalu pilih kesannya.",
        scenario: "Seorang teman baru membuka e-gift kopi dan kartu ucapan dari rekan kantornya.",
        prompt: "Apa kesan dan janjinya terhadap hadiah tersebut?",
        audio: "わあ、すてきないーぎふとをありがとうございます。コーヒーがだいすきなので、とてもうれしいです。らいしゅうさっそくつかいますね。",
        options: [
          "Ia kecewa karena lebih menyukai teh hijau dibandingkan kopi.",
          "Ia berniat mengembalikan e-gift itu kepada pengirimnya.",
          "Ia sangat senang karena suka kopi dan akan langsung memakainya minggu depan.",
          "Ia lupa cara membuka tautan hadiah pada ponselnya."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "コーヒーがだいすきなので、とてもうれしいです (senang sekali karena sangat suka kopi) dan さっそくつかいますね (akan segera saya pakai)."
      },
      {
        id: "s1-c67-c",
        type: "type-answer",
        instruction: "Tulis ungkapan perasaan senang saat menerima kado ulang tahun dalam bahasa Jepang.",
        scenario: "Teman dekatmu memberimu syal rajutan hangat sebagai kado ulang tahun.",
        prompt: "Sampaikan dengan sopan: 'Terima kasih. Saya sangat senang.'",
        accepted: [
          "ありがとうございます。とてもうれしいです",
          "ありがとうございますとてもうれしいです",
          "ありがとうございます。すごくうれしいです",
          "ありがとう。とてもうれしいです"
        ],
        answer: "ありがとう ございます。とても うれしいです",
        answerRomaji: "Arigatou gozaimasu. Totemo ureshii desu",
        explain: "Saat menerima hadiah, gabungkan terima kasih dengan kesan singkat seperti とても うれしいです (sangat senang)."
      },
      {
        id: "s1-c67-d",
        type: "audio-choice",
        instruction: "Dengarkan ucapan rekan yang menyerahkan hadiah perpisahan berikut, lalu pilih balasan bahasa Jepang yang paling sesuai.",
        scenario: "Rekan satu tim menyerahkan kotak kado berwarna biru saat pesta perpisahanmu.",
        prompt: "Pilih ucapan terima kasih dan kesan yang paling tepat.",
        audio: "いままでありがとうございました。これ、みんなからのプレゼントです。",
        options: [
          "いいえ、ここは わたしの せきでは ありません。",
          "ごめんください。どなたですか。",
          "はやく びょういんへ 行[い]った ほうが いいですよ。",
          "ありがとう ございます。大切[たいせつ]に 使[つか]います。"
        ],
        optionRomajis: [
          "Iie, koko wa watashi no seki dewa arimasen.",
          "Gomen kudasai. Donata desu ka.",
          "Hayaku byouin e itta hou ga ii desu yo.",
          "Arigatou gozaimasu. Taisetsu ni tsukaimasu."
        ],
        answer: 3,
        explain: "大切[たいせつ]に 使[つか]います (akan saya pakai dengan penuh kehati-hatian/menghargai) adalah respons yang sangat hangat saat menerima kado."
      },
      {
        id: "s1-c67-e",
        type: "audio-choice",
        instruction: "Dengarkan tanggapan seseorang saat membuka hadiah mug keramik berikut, lalu pilih alasannya menyukai hadiah itu.",
        scenario: "Sato membuka kotak hadiah di ruang istirahat.",
        prompt: "Mengapa ia menyukai hadiah yang diberikan?",
        audio: "わあ、きれいなマグカップですね。わたしのすきなあおいろで、しかもかるいです。まいあさこれでコーヒーをのみます。",
        options: [
          "Warnanya biru kesukaannya, ringan, dan akan dipakai minum kopi tiap pagi.",
          "Ukurannya sangat besar sehingga cocok untuk menyimpan bunga.",
          "Terbuat dari logam berat yang sangat tahan banting.",
          "Berwarna merah terang yang sama dengan seragam kantor."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "すきなあおいろ (warna biru favorit) dan かるい (ringan), lalu ia berjanji memakainya setiap pagi untuk minum kopi."
      }
    ]
  };

  T["68"] = {
    candoNo: "68",
    lesson: 18,
    items: [
      {
        id: "s1-c68-a",
        type: "type-answer",
        instruction: "Tulis komentar singkat bahasa Jepang di postingan ulang tahun teman di media sosial.",
        scenario: "Teman akrabmu mengunggah foto kue ulang tahunnya di media sosial dan kamu ingin mendoakannya.",
        prompt: "Tulis doa sederhana: 'Semoga menjadi satu tahun yang menyenangkan.'",
        accepted: [
          "すてきないちねんになりますように",
          "すてきな1年になりますように",
          "素敵な一年になりますように",
          "よい一年になりますように",
          "よいいちねんになりますように",
          "たのしいいちねんになりますように"
        ],
        answer: "すてきな 1年[いちねん]に なりますように",
        answerRomaji: "Suteki na ichinen ni narimasu you ni",
        explain: "Pola 〜ますように adalah format doa harapan yang paling sering ditulis pada komentar ulang tahun di SNS Jepang."
      },
      {
        id: "s1-c68-b",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan postingan ulang tahun di media sosial berikut, lalu pilih isinya.",
        scenario: "Temanmu mengunggah foto dirinya bersama keluarga dan kue stroberi.",
        prompt: "Apa yang diceritakan temanmu dalam unggahan tersebut?",
        audio: "きょうで、にじゅうごさいになりました。かぞくがケーキをかってくれて、とてもたのしいよるでした。メッセージをくれたみなさん、ありがとうございます。",
        options: [
          "Ia lupa hari ulang tahunnya sendiri karena sibuk lembur.",
          "Hari ini ia genap 25 tahun, keluarganya membelikan kue, dan ia berterima kasih atas semua pesan.",
          "Ia merayakan ulang tahun ke-20 sendirian di dalam kereta malam.",
          "Ia meminta teman-temannya mengirim kado fisik ke alamat kantor."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 1,
        explain: "にじゅうごさいになりました (berusia 25 tahun), かぞくがケーキをかってくれて (keluarga membelikan kue), dan berterima kasih atas pesan yang masuk."
      },
      {
        id: "s1-c68-c",
        type: "type-answer",
        instruction: "Tulis balasan singkat bahasa Jepang dari pemilik postingan ulang tahun di SNS.",
        scenario: "Banyak teman menulis komentar selamat ulang tahun di unggahanmu.",
        prompt: "Tulis ucapan balasan santun: 'Semuanya, terima kasih atas pesannya.'",
        accepted: [
          "みなさん、めっせーじありがとうございます",
          "みなさん、メッセージありがとうございます",
          "皆さん、メッセージありがとうございます",
          "めっせーじありがとうございます",
          "メッセージありがとうございます"
        ],
        answer: "みなさん、メッセージ ありがとう ございます",
        answerRomaji: "Minasan, messeeji arigatou gozaimasu",
        explain: "Ungkapan ini umum dipakai untuk membalas seluruh komentar ucapan selamat secara serempak di media sosial."
      },
      {
        id: "s1-c68-d",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan komentar SNS berikut, lalu pilih makna tagar/kalimatnya.",
        scenario: "Seorang rekan menulis komentar pada foto ulang tahunmu.",
        prompt: "Apa yang diharapkan rekanmu untuk tahun barumu?",
        audio: "おたんじょうびおめでとう。ことしはいっしょにおおさかへりょこうにいけるといいですね。これからもなかよくしてください。",
        options: [
          "Ia berharap tahun ini bisa berwisata ke Osaka bersama dan tetap berteman akrab.",
          "Ia memberi tahu bahwa ia akan pindah kerja ke luar negeri besok.",
          "Ia mengajakmu belajar untuk ujian lisensi mengemudi minggu depan.",
          "Ia meminta maaf karena tidak jadi hadir di acara pernikahanmu."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "いっしょにおおさかへりょこうにいけるといいですね (semoga bisa pergi jalan-jalan ke Osaka bersama) dan これからもなかよくしてください (mohon tetap berteman baik)."
      },
      {
        id: "s1-c68-e",
        type: "audio-choice",
        instruction: "Dengarkan unggahan teman yang menerima kado digital berikut, lalu pilih hal yang ia syukuri.",
        scenario: "Teman lamamu mengunggah tangkapan layar kartu ucapan digital.",
        prompt: "Apa yang membuatnya merasa sangat terharu?",
        audio: "とおくにすんでいるともだちから、いーぎふとときゅーあーるこーどつきのビデオメッセージがとどきました。なんどみてもうれしいです。",
        options: [
          "Ia menerima paket berisi sayur segar dari kebun keluarganya.",
          "Ia mendapatkan diskon besar di restoran cepat saji dekat rumah.",
          "Atasannya memberikannya libur tambahan selama dua minggu penuh.",
          "Teman yang tinggal jauh mengirim e-gift dan pesan video lewat kode QR."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 3,
        explain: "とおくにすんでいるともだち (teman yang tinggal jauh) mengirim いーぎふと (e-gift) dan きゅーあーるこーどつきのビデオメッセージ (pesan video dengan kode QR)."
      }
    ]
  };

  T["69"] = {
    candoNo: "69",
    lesson: 18,
    items: [
      {
        id: "s1-c69-a",
        type: "type-answer",
        instruction: "Tulis pesan perpisahan singkat di kartu atau papan pesan (色紙[しきし]) dalam bahasa Jepang.",
        scenario: "Rekan kerja yang sudah lama membantumu akan pindah ke kantor cabang kota lain.",
        prompt: "Tulis doa kesehatan untuknya: 'Jaga kesehatan selalu (ya)!'",
        accepted: [
          "おげんきで",
          "お元気で",
          "おげんきでいてください",
          "お元気でいてください",
          "おからだにきをつけてください",
          "お体に気をつけてください"
        ],
        answer: "お元気[げんき]で",
        answerRomaji: "Ogenki de",
        explain: "お元気[げんき]で adalah ungkapan pendek namun menyentuh yang paling sering ditulis di kartu perpisahan atau papan pesan (色紙[しきし])."
      },
      {
        id: "s1-c69-b",
        type: "audio-choice",
        instruction: "Dengarkan pembacaan isi kartu perpisahan berikut, lalu pilih pesan yang terkandung di dalamnya.",
        scenario: "Papan pesan tim diberikan kepada seorang rekan yang akan kembali ke negaranya.",
        prompt: "Apa harapan yang ditulis rekan kerja tersebut?",
        audio: "やまださん、いっしょにしごとができてたのしかったです。あたらしいところでも、おからだにきをつけてがんばってください。またあえるひをたのしみにしています。",
        options: [
          "Ia berharap tidak perlu bekerja sama lagi di proyek berikutnya.",
          "Ia meminta Yamada mengirimkan dokumen pajak sebelum akhir bulan.",
          "Ia senang pernah bekerja bersama, mendoakan sehat dan semangat, serta menantikan hari bertemu lagi.",
          "Ia mengingatkan agar Yamada mengembalikan kunci loker di resepsionis."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 2,
        explain: "あたらしいところでも (di tempat baru pun), おからだにきをつけてがんばってください (jaga kesehatan dan semangat), またあえるひをたのしみにしています (menantikan hari bertemu lagi)."
      },
      {
        id: "s1-c69-c",
        type: "type-answer",
        instruction: "Tulis kalimat penutup penyemangat di kartu ucapan untuk rekan yang akan memulai pekerjaan baru.",
        scenario: "Kamu menulis pesan pada kartu ucapan digital ber-QR yang dibagikan kepada rekan yang lulus pelatihan.",
        prompt: "Tulis: 'Di tempat kerja baru pun, semoga sukses/semangat ya.'",
        accepted: [
          "あたらしいしょくばでもがんばってください",
          "新しい職場でも頑張ってください",
          "あたらしいしょくばでも、がんばってください",
          "新しい職場でも、がんばってください",
          "あたらしいところでもがんばってください",
          "新しい所でも頑張ってください"
        ],
        answer: "新[あたら]しい 職場[しょくば]でも 頑張[がんば]って ください",
        answerRomaji: "Atarashii shokuba de mo ganbatte kudasai",
        explain: "Menulis 〜でも頑張[がんば]ってください di kartu perpisahan memberi semangat positif bagi langkah karier rekan."
      },
      {
        id: "s1-c69-d",
        type: "audio-choice",
        instruction: "Dengarkan situasi pemberian kartu ucapan berikut, lalu pilih pesan bahasa Jepang yang paling tepat.",
        scenario: "Kamu menulis kartu pendek untuk rekan yang akan segera menikah akhir pekan ini.",
        prompt: "Pilih pesan kartu ucapan selamat pernikahan yang sesuai.",
        audio: "けっこんするともだちへのカードに、なにをかきますか。",
        options: [
          "たいへんでしたが、また らいしゅう おねがいします。",
          "ご結婚[けっこん] おめでとう ございます。末永[すえなが]く お幸[しあわ]せに。",
          "おやすみを 取[と]っても いいでしょうか。",
          "ねつが さがらなかったら、また きて ください。"
        ],
        optionRomajis: [
          "Taihen deshita ga, mata raishuu onegai shimasu.",
          "Gokekkon omedetou gozaimasu. Suenagaku oshiawase ni.",
          "Oyasumi o totte mo ii deshou ka.",
          "Netsu ga sagaranakattara, mata kite kudasai."
        ],
        answer: 1,
        explain: "末永[すえなが]くお幸[しあわ]せに (semoga berbahagia selamanya) adalah kalimat klasik untuk kartu ucapan pernikahan."
      },
      {
        id: "s1-c69-e",
        type: "audio-choice",
        instruction: "Dengarkan isi kartu e-gift ulang tahun berikut, lalu pilih makna yang paling tepat.",
        scenario: "Kamu membaca pesan kecil pada kartu QR yang terhubung ke voucher kue.",
        prompt: "Apa ajakan atau pesan pengirim pada kartu tersebut?",
        audio: "おたんじょうびおめでとうございます。きゅーあーるこーどから、すきなケーキをえらんでくださいね。いつもありがとう。",
        options: [
          "Mengucapkan selamat ulang tahun dan meminta penerima memilih kue kesukaannya lewat kode QR.",
          "Memberitahukan lokasi rapat ulang tahun perusahaan besok malam.",
          "Meminta penerima mentransfer uang untuk membeli hadiah bersama.",
          "Mengingatkan masa berlaku kartu asuransi kesehatan yang hampir habis."
        ],
        optionRomajis: ["", "", "", ""],
        answer: 0,
        explain: "きゅーあーるこーどから、すきなケーキをえらんでください berarti 'silakan pilih kue kesukaanmu dari kode QR ini'."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
