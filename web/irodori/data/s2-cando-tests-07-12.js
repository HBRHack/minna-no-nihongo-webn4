/* Irodori A2 Shokyuu 2 — Bank Uji Can-do Gelombang 2 (Bab 7–12 / 27 Can-do × 5 = 135 soal)
 * Aturan ketat:
 * - Seluruh field tampilan (instruction, scenario, prompt, answer, options, explain): 0 bare kanji (漢字[かな]).
 * - Field accepted: hanya kana murni & kanji polos TANPA kurung siku [].
 * - Field audio: 100% kana murni (tanpa kanji, tanpa [], tanpa ASCII/angka).
 */
(function (root) {
  "use strict";
  const T = ((root.MNN_IRODORI_A2_CANDO_TESTS = root.MNN_IRODORI_A2_CANDO_TESTS || { s1: {}, s2: {} }).s2 = root.MNN_IRODORI_A2_CANDO_TESTS.s2 || {});

  const tests = {
    // ── Bab 7 (Can-do 28–31) ─────────────────────────────────────────────────
    "28": {
      candoNo: "28",
      lesson: 7,
      items: [
        {
          id: "s2-c28-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan jadwal pemadaman air dari pengumuman di papan warga.",
          scenario: "Kamu membaca selebaran di papan pengumuman apartemen bahwa air akan mati besok pagi.",
          prompt: "Sampaikan kepada teman sekamarmu: \"Besok dari jam sembilan pagi, air tidak keluar.\"",
          accepted: [
            "あしたごぜんくじからみずがでません",
            "あした ごぜん くじから みずが でません",
            "明日午前九時から水が出ません",
            "明日午前9時から水が出ません",
            "明日 午前9時から 水が 出ません",
            "明日、午前9時から水が出ません",
            "あした、ごぜんくじからみずがでません",
            "あしたのあさくじからみずがでません",
            "明日の朝9時から水が出ません",
            "明日午前九時からは水が出ません",
            "あしたの午前9時から水が出ません"
          ],
          answer: "明日[あした] 午前[ごぜん]9時[くじ]から 水[みず]が 出[で]ません",
          answerRomaji: "Ashita gozen ku-ji kara mizu ga demasen",
          explain: "Pada pengumuman 断水[だんすい] (pemadaman air), ungkapan paling praktis untuk percakapan adalah 水[みず]が出[で]ません (air tidak keluar)."
        },
        {
          id: "s2-c28-b",
          type: "audio-choice",
          instruction: "Dengarkan isi selebaran yang ditemukan di kotak pos, lalu pilih informasi yang benar.",
          scenario: "Kamu mengambil surat pemberitahuan dari kotak pos apartemen.",
          prompt: "Apa yang harus dilakukan penghuni berdasarkan selebaran tersebut?",
          audio: "らいしゅうのもくようび、えれべーたーのてんけんがあります。ごごいちじからさんじまでつかえませんので、かいだんをつかってください。",
          options: [
            "Mengosongkan tempat parkir sepeda pada hari Kamis malam",
            "Menggunakan tangga saat lift diperiksa Kamis jam 1–3 siang",
            "Menghubungi petugas listrik sebelum hari Senin pagi",
            "Membayar biaya perawatan lift di kantor pengelola"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "点検[てんけん] berarti pemeriksaan/inspeksi, dan 階段[かいだん]を使[つか]ってください berarti silakan gunakan tangga."
        },
        {
          id: "s2-c28-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memberi tahu isi pengumuman bersih-bersih lingkungan.",
          scenario: "Kamu melihat poster kegiatan gotong royong di papan warga dekat taman.",
          prompt: "Sampaikan: \"Hari Minggu jam delapan ada kerja bakti bersih-bersih di taman.\"",
          accepted: [
            "にちようびのはちじにこうえんでそうじがあります",
            "にちようび はちじに こうえんで そうじが あります",
            "日曜日の8時に公園で掃除があります",
            "日曜日の八時に公園で掃除があります",
            "日曜日 8時に 公園で 掃除が あります",
            "日曜日の8時から公園で掃除があります",
            "にちようびのはちじからこうえんでそうじがあります"
          ],
          answer: "日曜日[にちようび]の 8時[はちじ]に 公園[こうえん]で 掃除[そうじ]が あります",
          answerRomaji: "Nichiyoubi no hachi-ji ni kouen de souji ga arimasu",
          explain: "Pola 「waktu」に「tempat」で「acara」があります dipakai untuk menyampaikan jadwal kegiatan warga dari 掲示板[けいじばん] (papan pengumuman)."
        },
        {
          id: "s2-c28-d",
          type: "audio-choice",
          instruction: "Dengarkan isi pengumuman tentang jadwal pengumpulan sampah daur ulang.",
          scenario: "Ada tempelan baru di dekat tempat pembuangan sampah apartemen.",
          prompt: "Kapan dan di mana barang daur ulang itu dikumpulkan?",
          audio: "だいにかようびとだいよんかようびのあさはちじまでに、ふるいしんぶんやざっしをだしてください。ばしょはいつものごみおきばです。",
          options: [
            "Setiap hari Jumat sore di depan pintu masuk stasiun",
            "Hari Rabu pertama setiap bulan di aula balai warga",
            "Setiap hari Minggu malam di halaman parkir mobil",
            "Selasa ke-2 dan ke-4 sebelum jam 8 pagi di tempat sampah biasa"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "第二[だいに]・第四[だいよん]火曜日[かようび] berarti hari Selasa minggu kedua dan keempat. 朝[あさ]8時[はちじ]までに berarti paling lambat jam delapan pagi."
        },
        {
          id: "s2-c28-e",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan surat pemberitahuan dari pengelola gedung.",
          scenario: "Kamu mengecek pesan di kotak pos sebelum berangkat kerja.",
          prompt: "Pemberitahuan apakah yang dimaksud dalam audio?",
          audio: "あさって、がすのてんけんがあります。かかりいんがへやにはいりますので、ごぜんなかはおうちにいてください。",
          options: [
            "点検[てんけん]の お知[し]らせ",
            "お祭[まつ]りの 案内[あんない]",
            "引[ひ]っ越[こ]しの あいさつ",
            "電気料金[でんきりょうきん]の 値上[ねあ]げ"
          ],
          optionRomajis: [
            "Tenken no oshirase",
            "Omatsuri no annai",
            "Hikkoshi no aisatsu",
            "Denki ryoukin no neage"
          ],
          answer: 0,
          explain: "ガスの点検[てんけん]は berarti pemeriksaan gas, dan 午前中[ごぜんちゅう]はおうちにいてください berarti mohon berada di rumah selama pagi hari."
        }
      ]
    },
    "29": {
      candoNo: "29",
      lesson: 7,
      items: [
        {
          id: "s2-c29-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada petugas tentang durasi pemeriksaan.",
          scenario: "Kamu membaca surat pemberitahuan pemeriksaan gas dan ingin tahu berapa lama prosesnya.",
          prompt: "Tanyakan: \"Kira-kira butuh waktu berapa lama?\"",
          accepted: [
            "どのくらいじかんがかかりますか",
            "どのくらい じかんが かかりますか",
            "どのくらい時間がかかりますか",
            "どのくらい 時間が かかりますか",
            "どのぐらいじかんがかかりますか",
            "どのぐらい時間がかかりますか",
            "どれくらいじかんがかかりますか",
            "どれくらい時間がかかりますか"
          ],
          answer: "どのくらい 時間[じかん]が かかりますか",
          answerRomaji: "Donokurai jikan ga kakarimasu ka",
          explain: "Ungkapan どのくらい時間[じかん]がかかりますか dipakai untuk menanyakan perkiraan durasi suatu pemeriksaan atau kegiatan warga."
        },
        {
          id: "s2-c29-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban tetangga atas pertanyaanmu mengenai pengumuman kerja bakti.",
          scenario: "Kamu bertanya apakah kerja bakti tetap dilakukan jika cuaca buruk.",
          prompt: "Apa yang terjadi jika hari itu hujan?",
          audio: "あめのときはちゅうしになります。よくしゅうのにちようびにえんきされますから、あさ、けいじばんをみてね。",
          options: [
            "Tetap dilaksanakan di dalam gedung sekolah dengan payung",
            "Dimajukan satu jam lebih awal agar cepat selesai",
            "Dibatalkan dan diundur ke hari Minggu minggu berikutnya",
            "Diganti dengan acara makan siang bersama di balai warga"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "中止[ちゅうし]になります berarti dibatalkan, dan 翌週[よくしゅう]の日曜日[にちようび]に延期[えんき]されます berarti ditunda ke hari Minggu minggu depan."
        },
        {
          id: "s2-c29-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan untuk memastikan apakah ada biaya yang harus dibayar.",
          scenario: "Kamu tertarik dengan kelas memasak yang diumumkan di papan warga.",
          prompt: "Tanyakan: \"Apakah ini gratis?\"",
          accepted: [
            "これはむりょうですか",
            "これは むりょうですか",
            "これは無料ですか",
            "これは 無料ですか",
            "むりょうですか",
            "無料ですか",
            "さんかひはむりょうですか",
            "参加費は無料ですか"
          ],
          answer: "これは 無料[むりょう]ですか",
          answerRomaji: "Kore wa muryou desu ka",
          explain: "Kata 無料[むりょう] berarti gratis (tidak dipungut biaya). Lawannya adalah 有料[ゆうりょう] (berbayar)."
        },
        {
          id: "s2-c29-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan pengelola apartemen tentang jadwal pemeriksaan alarm kebakaran.",
          scenario: "Kamu bertanya apakah harus berada di rumah saat pemeriksaan dilakukan.",
          prompt: "Apakah penghuni wajib hadir di rumah?",
          audio: "ええ、ほあんてんけんでへやのなかにはいるひつようがあります。もしごつごうがわるければ、べつのひにかえることもできますよ。",
          options: [
            "Ya, karena petugas perlu masuk ke dalam kamar, namun tanggal bisa diganti",
            "Tidak perlu, karena pemeriksaan hanya dilakukan dari luar gedung",
            "Harus hadir bersama pemilik gedung pada malam hari saja",
            "Tidak bisa diganti hari dan akan dikenai denda jika keluar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "ご都合[つごう]が悪[わる]ければ berarti jika waktu Anda tidak cocok, dan 別[べつ]の日[ひ]に変[か]えることができます berarti bisa mengganti ke hari lain."
        },
        {
          id: "s2-c29-e",
          type: "audio-choice",
          instruction: "Dengarkan jawaban panitia soal perlengkapan untuk acara bersih-bersih sungai.",
          scenario: "Kamu bertanya apa saja yang perlu dibawa untuk acara warga.",
          prompt: "Apa yang diminta panitia untuk dibawa sendiri?",
          audio: "ほうきやごみぶくろは、こちらでじゅんびします。ぬれてもいいくつと、のみものだけもってきてください。",
          options: [
            "Sapu lidi dan kantong plastik besar",
            "Uang tunai seribu yen dan handuk kecil",
            "Sarung tangan tebal dan ember air",
            "Sepatu yang boleh basah dan minuman"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "こちらで準備[じゅんび]します berarti panitia yang menyiapkan (sapu dan kantong sampah). Yang perlu dibawa adalah 濡[ぬ]れてもいい靴[くつ] (sepatu yang tidak masalah basah) dan 飲[の]み物[もの] (minuman)."
        }
      ]
    },
    "30": {
      candoNo: "30",
      lesson: 7,
      items: [
        {
          id: "s2-c30-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada tetangga saat tidak jelas mendengar siaran pengeras suara warga.",
          scenario: "Baru saja terdengar siaran radio lingkungan, tetapi suaranya terpotong angin.",
          prompt: "Tanyakan: \"Maaf, barusan ada pengumuman apa?\"",
          accepted: [
            "すみません、さっきどんなほうそうがありましたか",
            "すみませんさっきどんなほうそうがありましたか",
            "すみません、さっき どんな ほうそうが ありましたか",
            "すみません、さっきどんな放送がありましたか",
            "すみません、さっき どんな 放送が ありましたか",
            "すみません、いまどんなおしらせがありましたか",
            "すみません、今どんなお知らせがありましたか",
            "すみません、いまなんのほうそうでしたか",
            "すみません、今何の放送でしたか"
          ],
          answer: "すみません、さっき どんな 放送[ほうそう]が ありましたか",
          answerRomaji: "Sumimasen, sakki donna housou ga arimashita ka",
          explain: "Kata 放送[ほうそう] berarti siaran atau pengumuman pengeras suara. さっき berarti baru saja."
        },
        {
          id: "s2-c30-b",
          type: "audio-choice",
          instruction: "Dengarkan siaran pengeras suara dari balai warga berikut.",
          scenario: "Saat berada di rumah sore hari, terdengar pengumuman dari luar.",
          prompt: "Apa isi utama pengumuman tersebut?",
          audio: "さくらしみんせんたーからおしらせします。きょうごごよじから、ちいきのぼうさいくんれんをおこないます。みなさん、ちかくのしょうがっこうのこうていにあつまってください。",
          options: [
            "Pemadaman listrik mendadak di seluruh kecamatan malam ini",
            "Latihan penanggulangan bencana sore ini jam 4 di lapangan SD",
            "Pendaftaran les bahasa Jepang gratis di balai warga besok",
            "Penutupan jalan raya utama karena parade musik"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "防災訓練[ぼうさいくんれん] berarti latihan penanggulangan bencana, dan 小学校[しょうがっこう]の校庭[こうてい] berarti lapangan sekolah dasar."
        },
        {
          id: "s2-c30-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan ulang isi siaran cuaca buruk.",
          scenario: "Pengeras suara warga baru saja mengumumkan peringatan angin kencang malam ini.",
          prompt: "Sampaikan: \"Katanya malam ini ada angin kencang.\"",
          accepted: [
            "こんやはかぜがつよいそうです",
            "こんやは かぜが つよいそうです",
            "今夜は風が強いそうです",
            "今夜は 風が 強いそうです",
            "きょうのよるはかぜがつよいそうです",
            "今日の夜は風が強いそうです",
            "こんや、かぜがつよいそうです",
            "今夜、風が強いそうです"
          ],
          answer: "今夜[こんや]は 風[かぜ]が 強[つよ]いそうです",
          answerRomaji: "Konya wa kaze ga tsuyoi sou desu",
          explain: "Bentuk biasa + そうです dipakai untuk menyampaikan informasi yang baru didengar dari siaran atau orang lain (kabar/katanya)."
        },
        {
          id: "s2-c30-d",
          type: "audio-choice",
          instruction: "Dengarkan siaran layanan publik lingkungan berikut.",
          scenario: "Siaran pagi dari pengeras suara kota terdengar di depan apartemenmu.",
          prompt: "Kapan dan di mana pasar pagi warga digelar?",
          audio: "みなみまちからのおしらせです。こんしゅうのどようび、ごぜんくじからしみんひろばであさいちをひらきます。しんせんなやさいやくだものがやすくなりますので、ぜひおこしください。",
          options: [
            "Minggu sore di lantai dua supermarket",
            "Jumat malam di halaman kuil dekat stasiun",
            "Sabtu pagi mulai jam 9 di alun-alun warga",
            "Rabu siang di lobi kantor kelurahan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "朝市[あさいち] berarti pasar pagi, 市民広場[しみんひろば] berarti alun-alun warga, dan ぜひお越[こ]しください adalah ajakan sopan \"silakan datang\"."
        },
        {
          id: "s2-c30-e",
          type: "audio-choice",
          instruction: "Dengarkan siaran darurat ringan berikut.",
          scenario: "Terdengar pengumuman peringatan di kawasan perumahan pada sore hari.",
          prompt: "Peringatan apa yang disampaikan dalam siaran tersebut?",
          audio: "おしらせします。ただいま、みなみぐちのこうさてんでこうじをおこなっています。くるまがとおれませんので、ちかくのほどうをごりようください。",
          options: [
            "Pencarian kucing peliharaan yang hilang",
            "Pembukaan restoran ramen baru di dekat simpang",
            "Jadwal vaksinasi flu tahunan untuk anak-anak",
            "Perbaikan jalan di persimpangan pintu selatan, mobil tidak bisa lewat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "工事[こうじ] berarti pekerjaan konstruksi/perbaikan jalan. 交差点[こうさてん] berarti persimpangan, dan 歩道[ほどう] berarti trotoar."
        }
      ]
    },
    "31": {
      candoNo: "31",
      lesson: 7,
      items: [
        {
          id: "s2-c31-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan ramah dalam bahasa Jepang untuk menanyakan arti suatu acara lokal.",
          scenario: "Tetanggamu mengajak ikut acara \"もちつき\" akhir pekan ini, tetapi kamu belum tahu itu apa.",
          prompt: "Tanyakan: \"Mochitsuki itu acara seperti apa?\"",
          accepted: [
            "もちつきってなんですか",
            "もちつきって なんですか",
            "もちつきって何ですか",
            "もちつきってどんなイベントですか",
            "もちつきはなんですか",
            "もちつきは何ですか",
            "もちつきはどんなぎょうじですか",
            "もちつきはどんな行事ですか"
          ],
          answer: "もちつきって 何[なん]ですか",
          answerRomaji: "Mochitsuki tte nan desu ka",
          explain: "Partikel kasual ～って adalah pengganti ～は/～というのは yang sangat alami saat bertanya kepada tetangga atau teman."
        },
        {
          id: "s2-c31-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan tetangga mengenai acara musim panas lokal.",
          scenario: "Kamu diajak pergi ke 盆踊[ぼんおど]り dan bertanya apa yang dilakukan di sana.",
          prompt: "Apa yang dilakukan orang-orang di acara tersebut menurut audio?",
          audio: "たいこのおとにあわせて、みんなでわになっておどるんだよ。ゆかたをきてくるひともおおいし、やたいもたくさんでるからたのしいよ。",
          options: [
            "Menari melingkar bersama mengikuti suara taiko dan ada banyak stan makanan",
            "Berenang bersama di kolam renang umum sampai tengah malam",
            "Duduk diam mendengarkan ceramah sejarah di dalam aula",
            "Berlomba lari maraton mengelilingi stasiun sambil membawa bendera"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "輪[わ]になって踊[おど]る berarti menari membentuk lingkaran, dan 屋台[やたい] berarti stan makanan kaki lima khas festival Jepang."
        },
        {
          id: "s2-c31-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan tentang pakaian yang cocok untuk sebuah acara warga.",
          scenario: "Rekan kerja mengajakmu ikut festival musim gugur di daerahnya.",
          prompt: "Tanyakan: \"Lebih baik memakai baju seperti apa?\"",
          accepted: [
            "どんなふくをきたらいいですか",
            "どんな ふくを きたら いいですか",
            "どんな服を着たらいいですか",
            "どんな 服を 着たら いいですか",
            "なにをきたらいいですか",
            "何を着たらいいですか",
            "どんなふくそうがいいですか",
            "どんな服装がいいですか"
          ],
          answer: "どんな 服[ふく]を 着[き]たら いいですか",
          answerRomaji: "Donna fuku o kitara ii desu ka",
          explain: "Pola 「kata tanya」＋たらいいですか sangat berguna untuk meminta saran, seperti menanyakan pakaian atau barang yang perlu disiapkan."
        },
        {
          id: "s2-c31-d",
          type: "audio-choice",
          instruction: "Dengarkan ajakan tetangga ke acara tahunan lingkungan.",
          scenario: "Tetanggamu mengundangmu ke festival musim dingin di kuil dekat rumah.",
          prompt: "Apa yang bisa dinikmati di acara tersebut?",
          audio: "こんしゅうのどようび、じんじゃのあきまつりがあるんだけど、いっしょにいかない？あたたかいあまざけがのめるし、こどもたちのたいこもみられるよ。",
          options: [
            "Diskon besar pakaian musim panas di mal",
            "Minum amazake hangat dan menonton tabuhan taiko anak-anak",
            "Menonton pertunjukan kembang api di atas kapal laut",
            "Membuat tembikar tradisional secara gratis"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "甘酒[あまざけ] adalah minuman manis tradisional hangat, dan 子[こ]どもたちの太鼓[たいこ] berarti pertunjukan gendang Jepang oleh anak-anak."
        },
        {
          id: "s2-c31-e",
          type: "audio-choice",
          instruction: "Dengarkan tanggapan yang tepat saat diajak ikut acara lokal dan kamu bersedia datang.",
          scenario: "Teman lingkungan mengajak: \"Mau ikut festival bunga sakura hari Minggu?\"",
          prompt: "Respon mana yang paling natural untuk menerima ajakan dan bertanya jam berkumpul?",
          audio: "わあ、たのしそうですね。ぜひいきたいです。なんじにどこであつまりますか。",
          options: [
            "Menolak dengan sopan karena ada lembur di kantor",
            "Mengatakan tidak suka bunga sakura sama sekali",
            "Menyatakan tertarik dan menanyakan jam serta tempat berkumpul",
            "Meminta teman itu membelikan tiket pesawat terlebih dahulu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ぜひ行[い]きたいです mengekspresikan antusiasme tinggi untuk ikut, lalu diikuti 何時[なんじ]にどこで集[あつ]まりますか untuk memastikan detail pertemuan."
        }
      ]
    },

    // ── Bab 8 (Can-do 32–37) ─────────────────────────────────────────────────
    "32": {
      candoNo: "32",
      lesson: 8,
      items: [
        {
          id: "s2-c32-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan dalam bahasa Jepang tentang waktu mulainya suatu pertunjukan.",
          scenario: "Kamu membaca pamflet festival budaya internasional dan tidak melihat jadwal tarian tradisional.",
          prompt: "Tanyakan: \"Pertunjukan tari dimulai jam berapa?\"",
          accepted: [
            "だんすはなんじからはじまりますか",
            "だんすは なんじから はじまりますか",
            "ダンスは何時から始まりますか",
            "ダンスは 何時から 始まりますか",
            "おどりはなんじからはじまりますか",
            "踊りは何時から始まりますか",
            "ダンスショーは何時から始まりますか"
          ],
          answer: "ダンスは 何時[なんじ]から 始[はじ]まりますか",
          answerRomaji: "Dansu wa nan-ji kara hajimarimasu ka",
          explain: "Kata kerja 始[はじ]まります (dimulai) bersifat intransitif, sehingga dipasangkan dengan partikel から untuk menanyakan jam mulai suatu acara."
        },
        {
          id: "s2-c32-b",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan jadwal panggung pada pamflet festival internasional.",
          scenario: "Temanmu membacakan jadwal pertunjukan dari brosur acara.",
          prompt: "Pertunjukan apa yang dimulai pukul 13.00?",
          audio: "すてーじのぷろぐらむをよむね。じゅういちじからすぴーちこんてすと、じゅうにじからおひるやすみ、そしていちじからべとなむのおどりがあるよ。",
          options: [
            "Lomba pidato bahasa Jepang",
            "Istirahat makan siang bersama panitia",
            "Pertunjukan sulap untuk anak-anak",
            "Tarian tradisional Vietnam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "11時[じゅういちじ] = lomba pidato, 12時[じゅうにじ] = istirahat siang, dan 1時[いちじ] (13.00) = ベトナムの踊[おど]り (tarian Vietnam)."
        },
        {
          id: "s2-c32-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan jadwal berakhirnya sebuah acara.",
          scenario: "Kamu melihat keterangan waktu pada brosur: 「10:00 〜 16:00」.",
          prompt: "Sampaikan: \"Festivalnya selesai jam empat sore.\"",
          accepted: [
            "ふぇすてぃばるはごごよじにおわります",
            "フェスティバルはごごよじにおわります",
            "フェスティバルは午後四時に終わります",
            "フェスティバルは午後4時に終わります",
            "フェスティバルは 午後4時に 終わります",
            "おまつりはごごよじにおわります",
            "お祭りは午後4時に終わります",
            "まつりはごごよじにおわります",
            "祭りは午後4時に終わります"
          ],
          answer: "フェスティバルは 午後[ごご]4時[よじ]に 終[お]わります",
          answerRomaji: "Fesutibaru wa gogo yo-ji ni owarimasu",
          explain: "終[お]わります memakai partikel に untuk titik waktu berakhir. Ingat pembacaan khusus jam empat adalah 4時[よじ] (bukan yon-ji)."
        },
        {
          id: "s2-c32-d",
          type: "audio-choice",
          instruction: "Dengarkan informasi stan budaya yang tertera pada pamflet acara.",
          scenario: "Kamu mencari kegiatan yang bisa diikuti langsung bersama teman.",
          prompt: "Kegiatan apakah yang diadakan di ruang lantai dua?",
          audio: "にかいのるーむでは、おりがみのたいけんこーなーがあります。ざいりょうひはいりませんので、どなたでもさんかできます。",
          options: [
            "Pojok mencoba melipat origami tanpa biaya bahan",
            "Pameran foto bersejarah kota yang berbayar",
            "Kelas memasak takoyaki khusus pelajar SMA",
            "Bazar penjualan buku bekas dalam bahasa Inggris"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "体験[たいけん]コーナー berarti pojok pengalaman/coba langsung, dan 材料費[ざいりょうひ]はいりません berarti tidak perlu biaya bahan."
        },
        {
          id: "s2-c32-e",
          type: "audio-choice",
          instruction: "Dengarkan informasi panggung penutup dari pamflet festival.",
          scenario: "Kamu memeriksa acara terakhir sebelum pulang dari festival.",
          prompt: "Kapan dan apa acara penutupnya?",
          audio: "さいごのだしものは、さんじはんからのだいがくせいばんどのえんそうです。みんなでおどれるうたもあります。",
          options: [
            "Pemutaran film dokumenter jam 2 siang",
            "Penampilan band mahasiswa mulai jam 3.30 sore",
            "Pidato penutupan dari wali kota jam 5 sore",
            "Pembagian hadiah undian jam 12 siang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "出[だ]し物[もの] berarti sajian/acara pertunjukan, 3時半[さんじはん] berarti pukul setengah empat, dan 演奏[えんそう] berarti penampilan musik."
        }
      ]
    },
    "33": {
      candoNo: "33",
      lesson: 8,
      items: [
        {
          id: "s2-c33-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada petugas acara untuk menanyakan apakah suatu acara sudah dimulai.",
          scenario: "Kamu baru tiba di lokasi festival dan ingin tahu status lomba pidato.",
          prompt: "Tanyakan: \"Apakah lomba pidatonya sudah dimulai?\"",
          accepted: [
            "すぴーちこんてすとはもうはじまりましたか",
            "スピーチコンテストはもうはじまりましたか",
            "スピーチコンテストはもう始まりましたか",
            "スピーチコンテストは もう 始まりましたか",
            "スピーチコンテストは、もう始まりましたか",
            "スピーチコンテストは、もう 始まりましたか"
          ],
          answer: "スピーチコンテストは もう 始[はじ]まりましたか",
          answerRomaji: "Supiichi kontesuto wa mou hajimarimashita ka",
          explain: "Kata もう + bentuk lampau ～ましたか dipakai untuk memastikan apakah suatu jadwal acara sudah dimulai atau belum."
        },
        {
          id: "s2-c33-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban petugas acara mengenai lokasi pojok kuliner.",
          scenario: "Kamu bertanya di mana bisa membeli makanan khas negara lain.",
          prompt: "Di mana letak stan makanan menurut petugas?",
          audio: "りょうりのぶーすは、このたてもののそとのでぐちをでて、みぎがわのひろばにならんでいます。",
          options: [
            "Di lantai tiga sebelah ruang informasi utama",
            "Di dalam ruang perpustakaan tepat di belakang panggung",
            "Di lapangan sebelah kanan setelah keluar pintu gedung ini",
            "Di parkiran bawah tanah dekat loket tiket"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "出口[でぐち]を出[で]て berarti keluar dari pintu keluar, dan 右側[みぎがわ]の広場[ひろば]に並[なら]んでいます berarti berjejer di lapangan sebelah kanan."
        },
        {
          id: "s2-c33-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada petugas untuk mencari lokasi toilet.",
          scenario: "Kamu sedang berada di gedung acara yang luas dan ingin ke kamar kecil.",
          prompt: "Tanyakan: \"Permisi, toilet ada di sebelah mana?\"",
          accepted: [
            "すみません、といれはどこですか",
            "すみません、トイレはどこですか",
            "すみません、トイレは どこですか",
            "すみません、おてあらいはどこですか",
            "すみません、お手洗いはどこですか",
            "すみません、トイレはどちらですか",
            "すみません、お手洗いはどちらですか"
          ],
          answer: "すみません、トイレは どこですか",
          answerRomaji: "Sumimasen, toire wa doko desu ka",
          explain: "Untuk bentuk yang lebih sopan kepada petugas, kamu juga dapat memakai お手洗[てあら]いはどちらですか."
        },
        {
          id: "s2-c33-d",
          type: "audio-choice",
          instruction: "Dengarkan informasi petugas soal jadwal pertunjukan berikutnya.",
          scenario: "Pertunjukan pertama baru selesai dan kamu bertanya kapan acara berikutnya dimulai.",
          prompt: "Kapan acara berikutnya akan dimulai?",
          audio: "つぎのだしものは、あとじゅうごふんくらいではじまります。いまじゅんびちゅうですので、まえのせきにすわっておまちください。",
          options: [
            "Sekitar 1 jam lagi setelah istirahat panitia",
            "Besok pagi karena panggung sedang rusak",
            "Sudah dimulai 15 menit yang lalu di aula samping",
            "Sekitar 15 menit lagi, silakan duduk menunggu di kursi depan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "あと15分[じゅうごふん]くらいで berarti dalam sekitar 15 menit lagi, dan 準備中[じゅんびちゅう] berarti sedang dalam persiapan."
        },
        {
          id: "s2-c33-e",
          type: "audio-choice",
          instruction: "Dengarkan arahan petugas saat kamu menanyakan lokasi ruang lokakarya kaligrafi.",
          scenario: "Kamu bingung mencari ruang 研修室[けんしゅうしつ]B.",
          prompt: "Di lantai dan sisi mana ruangan itu berada?",
          audio: "けんしゅうしつびーは、あちらのえれべーたーでさんかいへあがってください。おりてすぐのところにあります。",
          options: [
            "Lantai 3, naik lift di sana lalu langsung ada setelah keluar lift",
            "Lantai 2, turun tangga darurat di ujung lorong kiri",
            "Lantai 1, di samping meja pendaftaran utama",
            "Lantai 4, harus berjalan jauh melewati kafetaria"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "3階[さんがい]へ上[あ]がってください berarti naik ke lantai 3, dan 降[お]りてすぐのところ berarti tempat yang langsung terlihat begitu keluar lift."
        }
      ]
    },
    "34": {
      candoNo: "34",
      lesson: 8,
      items: [
        {
          id: "s2-c34-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada panitia mengenai syarat keikutsertaan acara.",
          scenario: "Kamu melihat meja pendaftaran kelas membuat kerajinan tangan di lokasi acara.",
          prompt: "Tanyakan: \"Apakah siapa saja boleh ikut?\"",
          accepted: [
            "だれでもさんかできますか",
            "だれでも さんか できますか",
            "だれでも参加できますか",
            "誰でも参加できますか",
            "誰でも 参加 できますか",
            "どなたでもさんかできますか"
          ],
          answer: "だれでも 参加[さんか] できますか",
          answerRomaji: "Dare demo sanka dekimasu ka",
          explain: "Ungkapan だれでも (siapa saja) + 参加[さんか]できますか dipakai untuk menanyakan apakah acara terbuka untuk umum tanpa syarat khusus."
        },
        {
          id: "s2-c34-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban panitia tentang cara mendaftar kelas memasak.",
          scenario: "Kamu bertanya apakah bisa mendaftar langsung di tempat pada hari H.",
          prompt: "Bagaimana cara mendaftar kegiatan tersebut?",
          audio: "もうしこみはじぜんにうぇぶさいとからひつようです。でも、きょうあきがあれば、うけつけでもさんかできます。",
          options: [
            "Hanya bisa mendaftar melalui surat pos ke kantor wali kota",
            "Idealnya daftar online sebelumnya, tapi jika masih kosong bisa di resepsi hari ini",
            "Pendaftaran sudah ditutup sejak dua bulan lalu tanpa pengecualian",
            "Harus menelepon stasiun radio lokal pada malam hari"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "事前[じぜん]に berarti sebelumnya, dan 空[あ]きがあれば berarti jika masih ada tempat kosong/kuota."
        },
        {
          id: "s2-c34-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada panitia tentang batas waktu pendaftaran.",
          scenario: "Kamu berencana mengajak temanmu ikut tur budaya minggu depan.",
          prompt: "Tanyakan: \"Pendaftarannya sampai kapan?\"",
          accepted: [
            "もうしこみはいつまでですか",
            "もうしこみは いつまでですか",
            "申し込みはいつまでですか",
            "申し込みは いつまでですか",
            "しめきりはいつですか",
            "締め切りはいつですか",
            "いつまでにもうしこめばいいですか",
            "いつまでに申し込めばいいですか"
          ],
          answer: "申[もう]し込[こ]みは いつまでですか",
          answerRomaji: "Moushikomi wa itsu made desu ka",
          explain: "申[もう]し込[こ]み berarti pendaftaran. Kamu juga dapat memakai kata 締[し]め切[き]り (tenggat waktu/deadline)."
        },
        {
          id: "s2-c34-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan panitia soal syarat usia dan bahasa untuk lomba kecil.",
          scenario: "Kamu menanyakan apakah pemula bahasa Jepang boleh mendaftar.",
          prompt: "Apa syarat mengikuti acara tersebut?",
          audio: "にほんごのれべるはとわいません。ただし、じゅうはっさいいじょうのかたがたいしょうです。",
          options: [
            "Wajib memiliki sertifikat JLPT N1",
            "Khusus siswa sekolah dasar dan SMP",
            "Level bahasa bebas, namun khusus usia 18 tahun ke atas",
            "Harus warga asli Jepang yang lahir di kota tersebut"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "レベルは問[と]いません berarti tidak mempermasalahkan level bahasa, dan 18歳以上[じゅうはっさいいじょう] berarti usia 18 tahun ke atas."
        },
        {
          id: "s2-c34-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan panitia mengenai biaya dan syarat pembatalan.",
          scenario: "Kamu ingin tahu apakah ada biaya pendaftaran dan bagaimana jika berhalangan.",
          prompt: "Apa ketentuan pembatalan yang disebutkan?",
          audio: "さんかひはせんえんですが、みっかまえまでにれんらくすれば、きゃんせるりょうはかかりません。",
          options: [
            "Gratis penuh dan tidak perlu melapor jika tidak datang",
            "Biaya 1.000 yen, tidak bisa dibatalkan dalam kondisi apa pun",
            "Biaya 5.000 yen, harus bayar denda dua kali lipat jika terlambat",
            "Biaya 1.000 yen, tanpa biaya pembatalan jika menghubungi paling lambat 3 hari sebelumnya"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "参加費[さんかひ] berarti biaya partisipasi, dan キャンセル料[りょう]はかかりません berarti tidak dikenai biaya pembatalan."
        }
      ]
    },
    "35": {
      candoNo: "35",
      lesson: 8,
      items: [
        {
          id: "s2-c35-a",
          type: "type-answer",
          instruction: "Tulis ungkapan sopan untuk memastikan apakah boleh mengambil foto di dalam aula acara.",
          scenario: "Kamu ingin memotret panggung festival tetapi tidak yakin dengan aturannya.",
          prompt: "Tanyakan: \"Bolehkah mengambil foto di sini?\"",
          accepted: [
            "ここでしゃしんをとってもいいですか",
            "ここで しゃしんを とっても いいですか",
            "ここで写真を撮ってもいいですか",
            "ここで 写真を 撮っても いいですか",
            "しゃしんをとってもいいですか",
            "写真を撮ってもいいですか",
            "さつえいしてもいいですか",
            "撮影してもいいですか"
          ],
          answer: "ここで 写真[しゃしん]を 撮[と]っても いいですか",
          answerRomaji: "Koko de shashin o tottemo ii desu ka",
          explain: "Pola bentuk て + もいいですか dipakai untuk meminta izin secara sopan sebelum melakukan sesuatu di lokasi acara."
        },
        {
          id: "s2-c35-b",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman aturan keselamatan di dalam ruang pertunjukan.",
          scenario: "Sebelum pertunjukan dimulai, panitia mengumumkan aturan melalui pengeras suara.",
          prompt: "Larangan apakah yang disebutkan dalam pengumuman?",
          audio: "みなさまにおねがいいたします。かいじょうないでは、ふらっしゅをつかったさつえいはごえんりょください。また、けいたいでんわはまなーもーどにおねがいします。",
          options: [
            "Dilarang memotret dengan lampu kilat dan diminta menyetel ponsel ke mode senyap",
            "Dilarang membawa dompet dan kunci ke dalam ruangan",
            "Semua penonton diminta menyalakan senter ponsel saat lagu dimulai",
            "Dilarang bertepuk tangan selama pertunjukan berlangsung"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "ご遠慮[えんりょ]ください adalah bentuk sopan dari larangan (mohon tidak dilakukan). フラッシュ berarti lampu kilat/flash."
        },
        {
          id: "s2-c35-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk mengingatkan teman tentang aturan membuang sampah.",
          scenario: "Temanmu mencari tempat sampah di samping panggung, padahal ada aturan membawa pulang sampah.",
          prompt: "Sampaikan: \"Di sini harus membawa pulang sampah sendiri.\"",
          accepted: [
            "ここではごみはもちかえらなければなりません",
            "ここではごみはもってかえらなければなりません",
            "ここではゴミは持ち帰らなければなりません",
            "ここではごみは持ち帰らなければなりません",
            "ごみはもちかえらなくてはいけません",
            "ごみはもってかえらないといけません",
            "ごみは持ち帰らないといけません",
            "ゴミは持ち帰らないといけません",
            "ごみはじぶんのでもちかえってください"
          ],
          answer: "ここでは ごみは 持[も]ち帰[かえ]らなければなりません",
          answerRomaji: "Koko dewa gomi wa mochikaeranakereba narimasen",
          explain: "Kata kerja 持[も]ち帰[かえ]る (membawa pulang) sangat sering muncul pada aturan festival dan taman di Jepang."
        },
        {
          id: "s2-c35-d",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman barang tertinggal di lokasi festival.",
          scenario: "Terdengar pengumuman dari meja panitia di tengah acara.",
          prompt: "Barang apakah yang ditemukan oleh panitia?",
          audio: "おとしもののおしらせです。くろいかばんと、あおいおりたたみがさがあずかられています。おこころあたりのあるかたは、ほんぶまでおこしください。",
          options: [
            "Dompet kulit cokelat dan jam tangan perak",
            "Tas hitam dan payung lipat berwarna biru",
            "Kamera digital merah dan topi putih",
            "Kunci motor dan kacamata hitam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "折[お]りたたみ傘[がさ] berarti payung lipat, dan お心当[こころあ]たりのある方[かた] adalah ungkapan baku bagi pemilik yang merasa kehilangan barang tersebut."
        },
        {
          id: "s2-c35-e",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman di area stan makanan festival.",
          scenario: "Di area makan yang ramai, petugas mengumumkan peraturan makan dan minum.",
          prompt: "Apa yang diminta kepada pengunjung?",
          audio: "いんしょくは、こちらのおしょくじえりあでおねがいいたします。あるきながらたべるのはあぶないですので、おやめください。",
          options: [
            "Membeli makanan lalu langsung berjalan keluar gedung",
            "Makan di depan panggung utama sambil berdiri",
            "Makan dan minum di area makan serta tidak makan sambil berjalan",
            "Mengembalikan nampan makanan ke rumah masing-masing"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "飲食[いんしょく] berarti makan dan minum. 歩[ある]きながら食[た]べる (makan sambil berjalan) diminta untuk dihentikan karena berbahaya."
        }
      ]
    },
    "36": {
      candoNo: "36",
      lesson: 8,
      items: [
        {
          id: "s2-c36-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan ramah untuk menanyakan kesan teman yang baru menghadiri festival.",
          scenario: "Kamu melihat foto temanmu di media sosial yang baru pulang dari festival musik daerah.",
          prompt: "Tanyakan: \"Festival kemarin bagaimana?\"",
          accepted: [
            "きのうのふぇすてぃばるはどうでしたか",
            "きのうのフェスティバルはどうでしたか",
            "昨日のフェスティバルはどうでしたか",
            "昨日の フェスティバルは どうでしたか",
            "きのうのまつりはどうでしたか",
            "きのうのおまつりはどうでしたか",
            "昨日の祭りはどうでしたか",
            "昨日のお祭りはどうでしたか",
            "きのうのいべんとはどうでしたか",
            "昨日のイベントはどうでしたか"
          ],
          answer: "昨日[きのう]の フェスティバルは どうでしたか",
          answerRomaji: "Kinou no fesutibaru wa dou deshita ka",
          explain: "Untuk menanyakan kesan acara yang sudah selesai, selalu gunakan bentuk lampau どうでしたか (bukan どうですか)."
        },
        {
          id: "s2-c36-b",
          type: "audio-choice",
          instruction: "Dengarkan isi unggahan media sosial teman setelah menghadiri festival internasional.",
          scenario: "Seorang teman menulis ulasan singkat di akun SNS-nya.",
          prompt: "Apa kesan utama temanmu terhadap festival itu?",
          audio: "はじめてこくさいこうりゅうまつりにいきました。ひとがとてもおおくてすこしつかれましたが、いろんなぐにのたべものがたべられてさいこうでした。",
          options: [
            "Sepi sekali dan makanan yang dijual sudah habis sejak pagi",
            "Hujan deras membuat seluruh stan makanan ditutup lebih awal",
            "Sangat membosankan karena tidak ada teman yang ikut pergi",
            "Sangat ramai dan agak melelahkan, tetapi luar biasa karena bisa makan berbagai kuliner dunia"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "最高[さいこう]でした berarti \"luar biasa / paling mantap\". Pola ～ましたが dipakai untuk menghubungkan sisi kurang nyaman dan kesan positif."
        },
        {
          id: "s2-c36-c",
          type: "type-answer",
          instruction: "Tulis komentar pujian singkat di unggahan foto festival teman.",
          scenario: "Temanmu mengunggah foto makanan lezat dan keramaian festival di media sosial.",
          prompt: "Tulis komentar: \"Kelihatannya sangat menyenangkan, ya!\"",
          accepted: [
            "とてもたのしそうですね",
            "とても たのしそうですね",
            "とても楽しそうですね",
            "とても 楽しそうですね",
            "たのしそうですね",
            "楽しそうですね",
            "すごくたのしそうですね",
            "すごく楽しそうですね"
          ],
          answer: "とても 楽[たの]しそうですね",
          answerRomaji: "Totemo tanoshisou desu ne",
          explain: "Kata sifat い (楽[たの]しい) diubah menjadi 楽[たの]しそう (kelihatannya menyenangkan) untuk memberi komentar dari foto yang dilihat."
        },
        {
          id: "s2-c36-d",
          type: "audio-choice",
          instruction: "Dengarkan bagian kedua postingan teman tentang pengalamannya di panggung acara.",
          scenario: "Temanmu melanjutkan cerita tentang hal favoritnya di festival.",
          prompt: "Hal apakah yang paling membuatnya terkesan?",
          audio: "とくに、ねぱーるのばんどのえんそうがかっこよかったです。らいねんは、かぞくもつれてきたいとおもいます。",
          options: [
            "Penampilan band Nepal yang keren, sehingga tahun depan ingin mengajak keluarga",
            "Harga tiket masuk yang sangat mahal dibanding tahun lalu",
            "Antrean panjang di toilet dekat gerbang utama",
            "Kesempatan membeli komputer bekas dengan diskon besar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "特[とく]に berarti terutama, dan 連[つ]れて来[き]たい berarti ingin membawa/mengajak ikut serta."
        },
        {
          id: "s2-c36-e",
          type: "audio-choice",
          instruction: "Dengarkan isi postingan teman yang menyesal terlambat datang ke acara.",
          scenario: "Temanmu membagikan saran untuk orang yang ingin datang tahun depan.",
          prompt: "Saran apa yang ditulis temanmu?",
          audio: "ゆうめいなかれーのすたんは、ひるまえにうりきれてしまいました。たべたいひとは、あさはやくいったほうがいいですよ。",
          options: [
            "Datanglah menjelang penutupan agar tidak perlu mengantre",
            "Pergilah lebih pagi karena stan kari terkenal habis terjual sebelum siang",
            "Bawalah bekal sendiri karena tidak ada stan makanan sama sekali",
            "Pesanlah kari lewat telepon seminggu sebelum acara"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "売[う]り切[き]れてしまいました berarti sudah keburu habis terjual. ～たほうがいいですよ memberi saran berdasarkan pengalaman pribadi."
        }
      ]
    },
    "37": {
      candoNo: "37",
      lesson: 8,
      items: [
        {
          id: "s2-c37-a",
          type: "type-answer",
          instruction: "Tulis satu kalimat kesan singkat untuk diunggah ke SNS setelah ikut festival.",
          scenario: "Kamu baru saja pulang dari acara budaya dan ingin menulis caption singkat.",
          prompt: "Tulis: \"Hari ini saya pergi ke festival, sangat menyenangkan.\"",
          accepted: [
            "きょうはおまつりにいきました。とてもたのしかったです",
            "きょうはまつりにいきました。とてもたのしかったです",
            "今日はお祭りに行きました。とても楽しかったです",
            "今日は祭りに行きました。とても楽しかったです",
            "きょうはおまつりにいって、とてもたのしかったです",
            "今日はお祭りに行って、とても楽しかったです",
            "今日は お祭りに 行きました。とても 楽しかったです",
            "きょうはフェスティバルに行きました。とても楽しかったです",
            "今日はフェスティバルに行きました。とても楽しかったです"
          ],
          answer: "今日[きょう]は お祭[まつ]りに 行[い]きました。とても 楽[たの]しかったです",
          answerRomaji: "Kyou wa omatsuri ni ikimashita. Totemo tanoshikatta desu",
          explain: "Kalimat singkat SNS biasanya memadukan fakta (行[い]きました) dan kesan bentuk lampau (楽[たの]しかったです)."
        },
        {
          id: "s2-c37-b",
          type: "audio-choice",
          instruction: "Dengarkan draf postingan SNS singkat berikut.",
          scenario: "Seorang siswa meminta pendapatmu tentang caption yang akan diunggahnya.",
          prompt: "Apa yang paling dinikmati penulis di acara kemarin?",
          audio: "きのう、こうえんのいべんとにさんかしました。あたらしいともだちができたし、たこやきもおいしかったです。またさんかしたいです。",
          options: [
            "Mendapatkan hadiah sepeda baru dari undian utama",
            "Menang lomba menyanyi lagu klasik Jepang",
            "Mendapat teman baru dan makan takoyaki yang enak",
            "Menemukan pekerjaan paruh waktu di sebuah restoran"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Pola ～し、～ digunakan untuk menyebutkan dua hal positif secara bersamaan: mendapat teman baru (新[あたら]しい友達[ともだち]ができた) dan takoyaki enak."
        },
        {
          id: "s2-c37-c",
          type: "type-answer",
          instruction: "Tulis kalimat penutup unggahan SNS untuk menyatakan keinginan ikut lagi tahun depan.",
          scenario: "Kamu selesai bercerita tentang keseruan acara lokal di postinganmu.",
          prompt: "Tulis: \"Tahun depan juga saya ingin datang lagi.\"",
          accepted: [
            "らいねんもまたきたいです",
            "らいねんも また きたいです",
            "来年もまた来たいです",
            "来年も また 来たいです",
            "らいねんもいきたいです",
            "来年も行きたいです",
            "らいねんもまたいきたいです",
            "来年もまた行きたいです"
          ],
          answer: "来年[らいねん]も また 来[き]たいです",
          answerRomaji: "Rainen mo mata kitai desu",
          explain: "Ungkapan 来年[らいねん]もまた来[き]たいです (tahun depan juga ingin datang lagi) sangat lazim menutup tulisan pengalaman acara di SNS."
        },
        {
          id: "s2-c37-d",
          type: "audio-choice",
          instruction: "Dengarkan kalimat unggahan SNS yang menjelaskan rasa terima kasih kepada panitia.",
          scenario: "Kamu membaca ucapan terima kasih di akhir sebuah postingan acara.",
          prompt: "Kalimat mana yang sesuai dengan isi audio?",
          audio: "すたっふのみなさん、たのしいいちにちをありがとうございました。しゃしんもたくさんとれて、いいおもいでになりました。",
          options: [
            "「スタッフの 皆[みな]さん、明日[あした]も 仕事[しごと]を 頑張[がんば]ってください」",
            "「会場[かいじょう]が 暗[くら]くて 写真[しゃしん]が 撮[と]れませんでした」",
            "「雨[あめ]が 降[ふ]って とても 残念[ざんねん]な 一日[いちにち]でした」",
            "「スタッフの 皆[みな]さん、楽[たの]しい 一日[いちにち]を ありがとうございました」"
          ],
          optionRomajis: [
            "Sutaffu no minasan, ashita mo shigoto o ganbatte kudasai",
            "Kaijou ga kurakute shashin ga toremasen deshita",
            "Ame ga futte totemo zannen na ichinichi deshita",
            "Sutaffu no minasan, tanoshii ichinichi o arigatou gozaimashita"
          ],
          answer: 3,
          explain: "いい思[おも]い出[で]になりました berarti menjadi kenangan yang indah, dan cocok dipasangkan dengan ucapan terima kasih kepada staf."
        },
        {
          id: "s2-c37-e",
          type: "audio-choice",
          instruction: "Dengarkan perbandingan pengalaman sebelum dan sesudah ikut acara di SNS.",
          scenario: "Seorang peserta menulis perasaannya tentang bahasa Jepang setelah ikut acara pertukaran budaya.",
          prompt: "Perubahan apa yang dirasakan penulis?",
          audio: "いくまえはすこしきんちょうしていましたが、みんなやさしかったので、にほんごをはなすのがもっとすきになりました。",
          options: [
            "Awalnya gugup, namun karena semua ramah jadi makin suka berbicara bahasa Jepang",
            "Awalnya percaya diri, namun setelah acara jadi takut berbicara",
            "Merasa acara hanya cocok untuk orang yang tidak pernah belajar bahasa",
            "Menganggap tidak ada yang ramah di lokasi acara"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "緊張[きんちょう]していました berarti merasa gugup, dan もっと好[す]きになりました berarti menjadi lebih menyukai."
        }
      ]
    },

    // ── Bab 9 (Can-do 38–42) ─────────────────────────────────────────────────
    "38": {
      candoNo: "38",
      lesson: 9,
      items: [
        {
          id: "s2-c38-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan dalam bahasa Jepang untuk menanyakan tradisi pada suatu perayaan tahunan.",
          scenario: "Rekan kerjamu menyebut acara 節分[せつぶん] bulan Februari, dan kamu penasaran apa yang dilakukan orang Jepang.",
          prompt: "Tanyakan: \"Saat Setsubun, biasanya melakukan apa?\"",
          accepted: [
            "せつぶんはなにをしますか",
            "せつぶんは なにを しますか",
            "節分は何をしますか",
            "節分は 何を しますか",
            "せつぶんのときなにをしますか",
            "節分のとき何をしますか",
            "せつぶんにはなにをしますか",
            "節分には何をしますか"
          ],
          answer: "節分[せつぶん]は 何[なに]を しますか",
          answerRomaji: "Setsubun wa nani o shimasu ka",
          explain: "Pola 「nama acara」は 何[なに]を しますか / 何[なに]を 食[た]べますか adalah cara paling sederhana menanyakan isi 年中行事[ねんちゅうぎょうじ] (acara tahunan)."
        },
        {
          id: "s2-c38-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan rekan kerja tentang acara tahunan Jepang.",
          scenario: "Kamu bertanya tentang 成人[せいじん]の 日[ひ] pada bulan Januari.",
          prompt: "Apa yang dirayakan pada hari tersebut?",
          audio: "いちがつのせいじんのひは、はたちになったひとをおいわいするひです。きものやすーつをきて、みんなでしゃしんをとります。",
          options: [
            "Merayakan musim panen padi bersama petani desa",
            "Merayakan orang-orang yang berusia 20 tahun dengan memakai kimono atau jas dan berfoto",
            "Merayakan hari libur nasional untuk membersihkan sungai kota",
            "Merayakan kelahiran bayi baru di rumah sakit setempat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "20歳[はたち] berarti usia 20 tahun, dan お祝[いわ]いする berarti merayakan."
        },
        {
          id: "s2-c38-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan untuk menanyakan makanan khas Tahun Baru Jepang.",
          scenario: "Kamu ingin tahu hidangan tradisional apa yang dimakan saat お正月[しょうがつ].",
          prompt: "Tanyakan: \"Saat Tahun Baru, makan apa?\"",
          accepted: [
            "おしょうがつはなにをたべますか",
            "おしょうがつは なにを たべますか",
            "お正月は何を食べますか",
            "お正月は 何を 食べますか",
            "しょうがつはなにをたべますか",
            "正月は何を食べますか",
            "おしょうがつになにをたべますか",
            "お正月に何を食べますか"
          ],
          answer: "お正月[しょうがつ]は 何[なに]を 食[た]べますか",
          answerRomaji: "Oshougatsu wa nani o tabemasu ka",
          explain: "Makanan khas お正月[しょうがつ] antara lain おせち料理[りょうり] dan お雑煮[ぞうに] (sup kue beras mochi)."
        },
        {
          id: "s2-c38-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan teman mengenai tradisi Tahun Baru di rumahnya.",
          scenario: "Temanmu menceritakan kegiatan dan makanan khas pada malam pergantian tahun.",
          prompt: "Apa yang dimakan pada malam 31 Desember dan alasannya?",
          audio: "おおみそかのよるには、としこしそばをたべます。そばのようにながいあいだ、げんきにくらせるようにといういみがあります。",
          options: [
            "Makan sushi ikan salmon supaya cepat kaya",
            "Makan ramen pedas untuk mengusir hawa dingin",
            "Makan toshikoshi soba agar bisa hidup sehat berumur panjang seperti mi soba",
            "Makan kue cokelat bersama teman kantor"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "大晦日[おおみそか] adalah malam 31 Desember, dan 年越[としこ]しそば adalah mi soba penutup tahun."
        },
        {
          id: "s2-c38-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan mengenai tradisi melempar kacang di bulan Februari.",
          scenario: "Rekan kerja menceritakan kebiasaan saat 節分[せつぶん].",
          prompt: "Apa yang dikatakan orang sambil melempar kacang?",
          audio: "せつぶんには、おにはそと、ふくはうち、といいながらまめをまきます。それから、えほうまきというふといすしをだまってたべます。",
          options: [
            "Meminta maaf kepada tetangga lalu membagikan kue beras",
            "Menyanyikan lagu ulang tahun sambil meniup lilin",
            "Mengucapkan selamat Tahun Baru sambil memberi amplop uang",
            "Mengatakan \"oni wa soto, fuku wa uchi\" sambil menebar kacang lalu makan ehomaki dalam diam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "鬼[おに]は外[そと]、福[ふく]は内[うち] berarti keburukan keluar, keberuntungan masuk. 黙[だま]って食[た]べます berarti makan tanpa berbicara."
        }
      ]
    },
    "39": {
      candoNo: "39",
      lesson: 9,
      items: [
        {
          id: "s2-c39-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menceritakan kegiatan selama libur akhir dan awal tahun.",
          scenario: "Di hari pertama kerja bulan Januari, rekan kerjamu bertanya apa yang kamu lakukan saat liburan.",
          prompt: "Sampaikan: \"Selama libur akhir dan awal tahun, saya pergi ke kuil.\"",
          accepted: [
            "ねんまつねんしはじんじゃにいきました",
            "ねんまつねんしは じんじゃに いきました",
            "年末年始は神社に行きました",
            "年末年始は 神社に 行きました",
            "ねんまつねんしのやすみはじんじゃにいきました",
            "年末年始の休みは神社に行きました",
            "おしょうがつはじんじゃにいきました",
            "お正月は神社に行きました"
          ],
          answer: "年末年始[ねんまつねんし]は 神社[じんじゃ]に 行[い]きました",
          answerRomaji: "Nenmatsu nenshi wa jinja ni ikimashita",
          explain: "Kunjungan pertama ke kuil pada awal tahun disebut 初詣[はつもうで]. 年末年始[ねんまつねんし] berarti periode akhir dan awal tahun."
        },
        {
          id: "s2-c39-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita rekan kerja mengenai liburan awal tahunnya.",
          scenario: "Rekanmu menceritakan bagaimana ia menghabiskan waktu bersama keluarga.",
          prompt: "Apa yang dilakukan rekanmu saat liburan tersebut?",
          audio: "わたしはくににはかえらず、ともだちのいえでおせちをたべたり、いっしょにえいがをみたりして、ゆっくりすごしました。",
          options: [
            "Tidak pulang ke negara asal, tetapi bersantai di rumah teman makan osechi dan menonton film",
            "Pulang ke negara asal selama tiga minggu penuh untuk menikah",
            "Bekerja lembur setiap hari tanpa libur di kantor",
            "Mendaki Gunung Fuji sendirian di tengah badai salju"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "帰[かえ]らず berarti tidak pulang. Pola ～たり、～たりして berarti melakukan beberapa kegiatan seperti (A) dan (B). ゆっくり過[す]ごしました berarti menghabiskan waktu dengan santai."
        },
        {
          id: "s2-c39-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyampaikan kesan tentang liburanmu.",
          scenario: "Rekan kerjamu bertanya bagaimana rasanya bisa beristirahat selama libur Tahun Baru.",
          prompt: "Sampaikan: \"Saya bisa bersantai, jadi sangat bagus.\"",
          accepted: [
            "ゆっくりできて、よかったです",
            "ゆっくりできてよかったです",
            "ゆっくりできて、良かったです",
            "ゆっくりできて良かったです",
            "のんびりできて、よかったです",
            "のんびりできてよかったです",
            "ゆっくりやすめて、よかったです",
            "ゆっくり休めてよかったです"
          ],
          answer: "ゆっくりできて、よかったです",
          answerRomaji: "Yukkuri dekite, yokatta desu",
          explain: "Bentuk potensial できる yang diubah menjadi できて + よかったです dipakai untuk mengungkapkan rasa lega atau puas karena berhasil melakukan sesuatu."
        },
        {
          id: "s2-c39-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita seorang rekan yang pulang kampung saat liburan Tahun Baru.",
          scenario: "Di ruang istirahat kantor, ia bercerita tentang pengalamannya di jalan.",
          prompt: "Kesulitan apa yang dialaminya saat liburan?",
          audio: "いなかのかぞくにあえてうれしかったです。ただ、しんかんせんがとてもこんでいて、かえるのにごじかんもかかりました。",
          options: [
            "Tidak bertemu siapa pun karena keluarga sedang berlibur",
            "Shinkansen sangat penuh dan perjalanan pulang memakan waktu lima jam",
            "Tiket kereta hilang sehingga harus tidur di stasiun",
            "Semua toko di kampung halaman tutup selama sebulan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "込[こ]んでいて berarti penuh sesak. 5時間[ごじかん]もかかりました menggunakan partikel も untuk menekankan bahwa durasi lima jam terasa lama."
        },
        {
          id: "s2-c39-e",
          type: "audio-choice",
          instruction: "Dengarkan ucapan salam awal tahun di kantor yang benar.",
          scenario: "Kamu bertemu atasan untuk pertama kalinya setelah libur Tahun Baru.",
          prompt: "Apa arti salam yang diucapkan dalam audio?",
          audio: "あけましておめでとうございます。ことしもよろしくおねがいいたします。",
          options: [
            "Terima kasih atas kerja kerasnya hari ini, hati-hati di jalan",
            "Maaf saya datang terlambat karena kereta mengalami gangguan",
            "Selamat Tahun Baru, mohon bimbingan dan kerja samanya tahun ini",
            "Selamat ulang tahun, semoga sehat selalu sepanjang tahun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "Salam resmi awal tahun di Jepang menggabungkan 明[あ]けましておめでとうございます dan 今年[ことし]もよろしくお願[ねが]いいたします."
        }
      ]
    },
    "40": {
      candoNo: "40",
      lesson: 9,
      items: [
        {
          id: "s2-c40-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memperkenalkan perayaan besar di negaramu.",
          scenario: "Rekan kerja Jepang bertanya bagaimana kamu merayakan hari besar di negara asalmu.",
          prompt: "Sampaikan: \"Saya pulang ke kampung halaman dan merayakannya bersama keluarga.\"",
          accepted: [
            "いなかにかえってかぞくでおいわいします",
            "いなかへかえってかぞくでおいわいします",
            "田舎に帰って家族でお祝いします",
            "田舎に帰って家族でお祝いします",
            "田舎に 帰って 家族で お祝いします",
            "くににかえってかぞくでおいわいします",
            "国に帰って家族でお祝いします",
            "じっかにかえってかぞくでおいわいします",
            "実家に帰って家族でお祝いします"
          ],
          answer: "田舎[いなか]に 帰[かえ]って 家族[かぞく]で お祝[いわ]いします",
          answerRomaji: "Inaka ni kaette kazoku de oiwai shimasu",
          explain: "Ungkapan 田舎[いなか]に帰[かえ]って (pulang ke kampung halaman) dan 家族[かぞく]でお祝[いわ]いします (merayakan bersama keluarga) umum dipakai untuk menjelaskan Lebaran, Imlek, atau Natal."
        },
        {
          id: "s2-c40-b",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan singkat mengenai perayaan tradisional di luar negeri.",
          scenario: "Seorang rekan asing menceritakan perayaan di negaranya saat jam istirahat.",
          prompt: "Apa yang biasa dilakukan orang-orang dalam perayaan tersebut?",
          audio: "わたしのくにのおおきなおまつりでは、みんなあたらしいふくをきて、しんせきのいえをまわってあいさつをします。おかしもたくさんたべます。",
          options: [
            "Memakai baju hitam dan berpuasa penuh selama seminggu",
            "Pergi ke gunung sendirian untuk membaca buku sejarah",
            "Menjual semua perabot rumah lama di pasar malam",
            "Memakai baju baru, mengunjungi rumah kerabat untuk bersalam, dan makan banyak kue"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "親戚[しんせき]の家[いえ]を回[まわ]って berarti berkeliling mengunjungi rumah kerabat/sanak saudara."
        },
        {
          id: "s2-c40-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menjelaskan makanan khusus saat perayaan di negaramu.",
          scenario: "Teman Jepangmu penasaran hidangan apa yang disajikan saat perayaan keluargamu.",
          prompt: "Sampaikan: \"Kami makan masakan spesial bersama keluarga besar.\"",
          accepted: [
            "かぞくみんなでとくべつなりょうりをたべます",
            "家族みんなで特別な料理を食べます",
            "家族みんなで 特別な 料理を 食べます",
            "おおぜいのかぞくでとくべつなりょうりをたべます",
            "大勢の家族で特別な料理を食べます",
            "しんせきみんなでとくべつなりょうりをたべます",
            "親戚みんなで特別な料理を食べます",
            "とくべつなりょうりをかぞくみんなでたべます",
            "特別な料理を家族みんなで食べます"
          ],
          answer: "家族[かぞく] みんなで 特別[とくべつ]な 料理[りょうり]を 食[た]べます",
          answerRomaji: "Kazoku minna de tokubetsu na ryouri o tabemasu",
          explain: "Kata sifat な 特別[とくべつ]な料理[りょうり] berarti masakan spesial/istimewa yang biasanya hanya dibuat pada hari raya."
        },
        {
          id: "s2-c40-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan rekan asal Thailand mengenai festival musim panas.",
          scenario: "Temanmu bercerita tentang perayaan Tahun Baru tradisional di negaranya.",
          prompt: "Apa kebiasaan unik dari festival tersebut menurut audio?",
          audio: "しがつにあるそんくらんというおまつりでは、まちのひとやかんこうきゃくが、おたがいにみずをかけあっていわいます。あついひにぴったりです。",
          options: [
            "Saling menyiramkan air di jalanan untuk merayakan di hari yang panas",
            "Membuat patung salju raksasa di taman kota",
            "Melepaskan ribuan burung merpati di depan istana",
            "Mematikan semua lampu kota selama satu jam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "お互[たが]いに水[みず]をかけ合[あ]う berarti saling menyiramkan air satu sama lain, cocok pada hari panas (暑[あつ]い日[ひ]にぴったり)."
        },
        {
          id: "s2-c40-e",
          type: "audio-choice",
          instruction: "Dengarkan cerita mengenai tradisi memberi uang kepada anak-anak saat hari raya.",
          scenario: "Seorang rekan membandingkan tradisi negaranya dengan お年玉[としだま] di Jepang.",
          prompt: "Bagaimana kesamaan tradisi yang disebutkan?",
          audio: "にほんのおとしだまとおなじように、わたしのくにでも、おとながこどもにおかねをわたすしゅうかんがあります。",
          options: [
            "Anak-anak wajib membelikan sepatu baru untuk orang tua",
            "Sama seperti otoshidama di Jepang, orang dewasa memberikan uang kepada anak-anak",
            "Semua orang dewasa tidak diperbolehkan keluar rumah selama tiga hari",
            "Orang tua dan anak-anak bertukar buku pelajaran sekolah"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "～と同[おな]じように berarti sama seperti..., dan 渡[わた]す習慣[しゅうかん] berarti kebiasaan menyerahkan/memberikan."
        }
      ]
    },
    "41": {
      candoNo: "41",
      lesson: 9,
      items: [
        {
          id: "s2-c41-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memberi tahu teman bahwa fotonya dimuat di artikel koran lokal.",
          scenario: "Kamu membaca artikel acara daerah dan melihat foto temanmu di sana.",
          prompt: "Sampaikan: \"Foto kita dimuat di koran.\"",
          accepted: [
            "わたしたちのしゃしんがしんぶんにのりました",
            "わたしたちの しゃしんが しんぶんに のりました",
            "私たちの写真が新聞に載りました",
            "私たちの 写真が 新聞に 載りました",
            "しゃしんがしんぶんにのりました",
            "写真が新聞に載りました",
            "ぼくたちのしゃしんがしんぶんにのりました",
            "僕たちの写真が新聞に載りました"
          ],
          answer: "私[わたし]たちの 写真[しゃしん]が 新聞[しんぶん]に 載[の]りました",
          answerRomaji: "Watashitachi no shashin ga shinbun ni norimashita",
          explain: "Kata kerja 載[の]る berarti tercantum atau dimuat (di koran, majalah, atau berita daring)."
        },
        {
          id: "s2-c41-b",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan artikel berita lokal tentang festival lentera warga.",
          scenario: "Kamu membaca halaman berita kota tentang acara minggu lalu.",
          prompt: "Berapa banyak peserta yang hadir dan apa isi kegiatannya?",
          audio: "せんしゅうまつ、さくらこうえんであかりまつりがひらかれ、やくさんぜんにんがさんかしました。しゅみでつくったてづくりのらんたんが、よるのかわをうつくしくてらしました。",
          options: [
            "Hanya 30 peserta yang hadir karena panggung roboh",
            "Acara ditunda ke bulan depan akibat badai salju",
            "Sekitar 3.000 orang hadir menikmati lentera buatan tangan yang menerangi sungai di malam hari",
            "Panitia membuka lelang mobil antik di tepi sungai"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "約[やく]3000人[さんぜんにん] berarti sekitar 3.000 orang. 手作[てづ]くり berarti buatan tangan, dan 照[て]らしました berarti menerangi."
        },
        {
          id: "s2-c41-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan untuk menanyakan apakah teman sudah membaca artikel acara daerah.",
          scenario: "Buletin kota bulan ini membahas festival yang kamu dan temanmu ikuti.",
          prompt: "Tanyakan: \"Apakah sudah membaca artikel acara itu?\"",
          accepted: [
            "あのいべんとのきじをもうよみましたか",
            "あのいべんとのきじをよみましたか",
            "あのイベントの記事をもう読みましたか",
            "あのイベントの記事を読みましたか",
            "いべんとのきじをよみましたか",
            "イベントの記事を読みましたか",
            "きじをもうよみましたか",
            "記事をもう読みましたか"
          ],
          answer: "あの イベントの 記事[きじ]を もう 読[よ]みましたか",
          answerRomaji: "Ano ibento no kiji o mou yomimashita ka",
          explain: "Kata 記事[きじ] berarti artikel berita di koran, majalah, atau situs web."
        },
        {
          id: "s2-c41-d",
          type: "audio-choice",
          instruction: "Dengarkan kutipan komentar peserta dalam sebuah artikel acara internasional.",
          scenario: "Sebuah majalah komunitas mengutip kesan salah satu pengunjung asing.",
          prompt: "Apa harapan penyelenggara berdasarkan akhir artikel tersebut?",
          audio: "しゅさいしゃのみなさんは、がいこくじんもにほんじんもいっしょにたのしめた。これからも、たがいにしりあえるばをつくっていきたい、とはなしました。",
          options: [
            "Ingin menghentikan acara ini mulai tahun depan",
            "Ingin membatasi peserta hanya untuk warga asli saja",
            "Ingin menaikkan harga tiket masuk hingga sepuluh kali lipat",
            "Ingin terus membuat ruang agar warga Jepang dan asing dapat saling mengenal"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "知[し]り合[あ]える場[ば] berarti wadah atau ruang untuk saling mengenal satu sama lain."
        },
        {
          id: "s2-c41-e",
          type: "audio-choice",
          instruction: "Dengarkan isi singkat artikel tentang kelas kuliner daerah.",
          scenario: "Kamu membaca laporan kegiatan dapur bersama di buletin kelurahan.",
          prompt: "Masakan apa yang dibuat bersama dalam kegiatan tersebut?",
          audio: "きょうしつでは、ちいきののうかがそだてたこめをつかって、おにぎりやみそしるをつくりました。さんかしたこどもたちは、じぶんでにぎったおにぎりをおいしそうにたべていました。",
          options: [
            "Onigiri dan sup miso dari beras hasil petani lokal",
            "Piza dan pasta dengan keju impor dari Italia",
            "Kari pedas dan roti naan di oven tanah liat",
            "Kue tar ulang tahun dengan krim stroberi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "農家[のうか] berarti petani, 育[そだ]てた米[こめ] berarti beras yang ditanam, dan 握[にぎ]ったおにぎり berarti onigiri yang dikepal sendiri."
        }
      ]
    },
    "42": {
      candoNo: "42",
      lesson: 9,
      items: [
        {
          id: "s2-c42-a",
          type: "type-answer",
          instruction: "Tulis ucapan selamat Tahun Baru yang sopan dalam pesan singkat.",
          scenario: "Pada tanggal 1 Januari pagi, kamu mengirim pesan kepada atasan atau senior di Jepang.",
          prompt: "Tulis: \"Selamat Tahun Baru.\"",
          accepted: [
            "あけましておめでとうございます",
            "あけまして おめでとうございます",
            "明けましておめでとうございます",
            "明けまして おめでとうございます",
            "あけましておめでとう"
          ],
          answer: "明[あ]けまして おめでとうございます",
          answerRomaji: "Akemashite omedetou gozaimasu",
          explain: "明[あ]けましておめでとうございます adalah ucapan baku setelah tanggal 1 Januari tiba. Sebelum tahun berganti, gunakan よいお年[とし]を."
        },
        {
          id: "s2-c42-b",
          type: "audio-choice",
          instruction: "Dengarkan pesan kartu Tahun Baru (nengajou) yang dikirim oleh seorang teman.",
          scenario: "Kamu membuka kartu ucapan digital di ponselmu pada awal Januari.",
          prompt: "Apa harapan yang ditulis temanmu untuk tahun ini?",
          audio: "きょねんはいろいろおせわになりました。ことしもからだにきをつけて、たのしくすごしましょう。またあそびにきてね。",
          options: [
            "Mengingatkanmu untuk membayar hutang sewa rumah tahun lalu",
            "Mengucapkan terima kasih atas tahun lalu dan mendoakan agar menjaga kesehatan tahun ini",
            "Memberitahukan bahwa ia akan pindah ke luar negeri selamanya",
            "Meminta bantuan untuk menjaga kucing selama sebulan penuh"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "昨年[さくねん]/去年[きょねん]はいろいろお世話[せわ]になりました berarti terima kasih atas bantuan selama tahun lalu. 体[からだ]に気[き]をつけて berarti jaga kesehatan."
        },
        {
          id: "s2-c42-c",
          type: "type-answer",
          instruction: "Tulis kalimat ucapan akhir tahun saat berpisah sebelum libur panjang.",
          scenario: "Pada akhir Desember, kamu berpisah dengan rekan kerja sebelum libur Tahun Baru.",
          prompt: "Ucapkan: \"Selamat menyambut tahun yang baik!\" (salam akhir Desember)",
          accepted: [
            "よいおとしをおむかえください",
            "よいおとしを",
            "よい おとしを",
            "良いお年をお迎えください",
            "良いお年を",
            "よいお年をお迎えください",
            "よいお年を"
          ],
          answer: "よい お年[とし]を お迎[むか]えください",
          answerRomaji: "Yoi otoshi o omukae kudasai",
          explain: "よいお年[とし]をお迎[むか]えください (atau singkat: よいお年[とし]を) hanya diucapkan sebelum pergantian tahun, yakni di akhir Desember."
        },
        {
          id: "s2-c42-d",
          type: "audio-choice",
          instruction: "Dengarkan pesan ucapan Tahun Baru dari guru bahasa Jepangmu.",
          scenario: "Kamu menerima pesan singkat LINE dari sensei pada 1 Januari.",
          prompt: "Harapan apa yang disampaikan guru untukmu?",
          audio: "あけましておめでとうございます。ことしはにほんごのべんきょうがもっとたのしくなり、もくひょうがたっせいできるいいいちねんになりますように。",
          options: [
            "Berharap kamu berhenti belajar bahasa Jepang tahun ini",
            "Meminta kamu mengumpulkan sepuluh tugas sebelum besok siang",
            "Berharap belajar bahasa Jepang makin menyenangkan dan targetmu tercapai tahun ini",
            "Mengumumkan bahwa kelas bahasa Jepang ditutup permanen"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "目標[もくひょう]が達成[たっせい]できる berarti dapat mencapai target/tujuan. ～ますように adalah pola doa atau harapan tulus."
        },
        {
          id: "s2-c42-e",
          type: "audio-choice",
          instruction: "Dengarkan kalimat lanjutan yang tepat setelah mengucapkan selamat Tahun Baru kepada rekan kerja.",
          scenario: "Kamu baru saja mengetik 明[あ]けましておめでとうございます.",
          prompt: "Ungkapan mana yang paling sopan dan alami untuk melanjutkannya?",
          audio: "ことしもどうぞよろしくおねがいします。げんきにがんばりましょう。",
          options: [
            "「さようなら、もう会[あ]いません」",
            "「お先[さき]に失礼[しつれい]しました」",
            "「ごちそうさまでした、おいしかったです」",
            "「今年[ことし]も どうぞ よろしく お願[ねが]いします。元気[げんき]に 頑張[がんば]りましょう」"
          ],
          optionRomajis: [
            "Sayounara, mou aimasen",
            "Osaki ni shitsurei shimashita",
            "Gochisousama deshita, oishikatta desu",
            "Kotoshi mo douzo yoroshiku onegai shimasu. Genki ni ganbarimashou"
          ],
          answer: 3,
          explain: "今年[ことし]もどうぞよろしくお願[ねが]いします adalah pasangan wajib ucapan Tahun Baru di lingkungan kerja maupun pertemanan."
        }
      ]
    },

    // ── Bab 10 (Can-do 43–46) ────────────────────────────────────────────────
    "43": {
      candoNo: "43",
      lesson: 10,
      items: [
        {
          id: "s2-c43-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan tentang etika pakaian saat menghadiri pernikahan di Jepang.",
          scenario: "Kamu diundang ke pesta pernikahan rekan kerja dan bingung soal aturan busana.",
          prompt: "Tanyakan: \"Saat pernikahan, sebaiknya tidak memakai baju seperti apa?\"",
          accepted: [
            "けっこんしきはどんなふくをきてはいけませんか",
            "けっこんしきはどんなふくをきたらいけませんか",
            "結婚式はどんな服を着てはいけませんか",
            "結婚式はどんな服を着たらいけませんか",
            "けっこんしきでどんなふくはだめですか",
            "結婚式でどんな服はだめですか",
            "どんなふくをきてはいけませんか",
            "どんな服を着てはいけませんか"
          ],
          answer: "結婚式[けっこんしき]は どんな 服[ふく]を 着[き]ては いけませんか",
          answerRomaji: "Kekkonshiki wa donna fuku o kite wa ikemasen ka",
          explain: "Pola ～ては いけませんか dipakai untuk menanyakan pantangan atau etika yang dilarang (seperti memakai gaun serba putih di pernikahan)."
        },
        {
          id: "s2-c43-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan rekan kerja tentang etika menghadiri pernikahan di Jepang.",
          scenario: "Kamu bertanya tentang jumlah uang kado (ご祝儀[しゅうぎ]) yang wajar.",
          prompt: "Nominal dan aturan apa yang disarankan?",
          audio: "ともだちのけっこんしきなら、さんまんえんをつつむのがいっぱんてきです。しんさつをよういして、ごしゅうぎぶくろにいれてくださいね。",
          options: [
            "Menyiapkan 30.000 yen dalam bentuk uang baru dan memasukkannya ke amplop khusus",
            "Memberikan uang koin bekas senilai 5.000 yen tanpa amplop",
            "Mengirim uang tunai lewat pos dua bulan setelah pesta selesai",
            "Membawa makanan ringan buatan sendiri sebagai pengganti kado"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "一般的[いっぱんてき] berarti umum/lazim, dan 新札[しんさつ] berarti uang kertas baru yang tidak terlipat."
        },
        {
          id: "s2-c43-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada rekan kerja mengenai etika menjenguk orang sakit.",
          scenario: "Rekanmu hendak menjenguk teman kantor yang dirawat di rumah sakit, dan kamu ingin tahu aturan oleh-olehnya.",
          prompt: "Tanyakan: \"Saat menjenguk orang sakit, ada barang yang tidak boleh dibawa?\"",
          accepted: [
            "おみまいにもっていってはいけないものはありますか",
            "おみまいにもっていったらいけないものはありますか",
            "お見舞いに持って行ってはいけないものはありますか",
            "お見舞いに持って行ったらいけないものはありますか",
            "おみまいになにをもっていってはだめですか",
            "お見舞いに何を持って行ってはだめですか",
            "おみまいにもっていってはいけないものがありますか",
            "お見舞いに持って行ってはいけないものがありますか"
          ],
          answer: "お見舞[みま]いに 持[も]って 行[い]っては いけない ものは ありますか",
          answerRomaji: "Omimai ni motte itte wa ikenai mono wa arimasu ka",
          explain: "お見舞[みま]い berarti menjenguk orang sakit. Di Jepang, tanaman dalam pot (鉢植[はちう]え) biasanya dihindari karena melambangkan \"akar/menetap lama\" di rumah sakit."
        },
        {
          id: "s2-c43-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan rekan tentang etika menghadiri upacara pemakaman (お葬式[そうしき]).",
          scenario: "Kamu menanyakan pakaian yang tepat untuk menghadiri pemakaman keluarga rekan.",
          prompt: "Pakaian seperti apa yang harus dipakai?",
          audio: "おそうしきにいくときは、くろいすーつやくろいふくをきます。ねくたいやくつもくろにして、はでなあくせさりーははずしてください。",
          options: [
            "Kemeja warna merah cerah agar terlihat bersemangat",
            "Setelan atau pakaian hitam termasuk dasi dan sepatu, serta melepas aksesori mencolok",
            "Pakaian olahraga santai dan sandal jepit",
            "Gaun putih panjang dengan perhiasan emas besar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "派手[はで]なアクセサリー berarti aksesori mencolok, dan 外[はず]してください berarti silakan dilepas."
        },
        {
          id: "s2-c43-e",
          type: "audio-choice",
          instruction: "Dengarkan etika dasar saat berkunjung ke rumah orang Jepang.",
          scenario: "Senior kantor memberimu tips sebelum berkunjung ke rumah manajer.",
          prompt: "Kebiasaan apa yang diingatkan oleh senior tersebut?",
          audio: "げんかんでくつをぬいだら、つまさきをそとにむけてそろえてくださいね。それから、てみやげをもってくるとよろこばれますよ。",
          options: [
            "Tetap memakai sepatu di ruang tamu selama satu jam pertama",
            "Meletakkan sepatu di atas meja makan di dekat pintu",
            "Menata sepatu menghadap ke luar di pintu masuk dan membawa buah tangan kecil",
            "Langsung membuka kulkas tuan rumah begitu tiba"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "つま先[さき]を外[そと]に向[む]けて揃[そろ]える berarti merapikan ujung sepatu menghadap ke luar. 手土産[てみやげ] adalah oleh-oleh kecil saat bertamu."
        }
      ]
    },
    "44": {
      candoNo: "44",
      lesson: 10,
      items: [
        {
          id: "s2-c44-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk membandingkan kebiasaan makan di restoran cepat saji.",
          scenario: "Kamu bercerita bahwa di Jepang pengunjung harus membereskan sendiri nampan makannya.",
          prompt: "Sampaikan: \"Di negara saya, tidak perlu membereskan alat makan sendiri.\"",
          accepted: [
            "わたしのくにでは、しょっきはじぶんでかたづけなくてもいいです",
            "わたしのくにではしょっきはじぶんでかたづけなくてもいいです",
            "私の国では、食器は自分で片付けなくてもいいです",
            "私の国では食器は自分で片付けなくてもいいです",
            "くにではしょっきをかたづけなくてもいいです",
            "国では食器を片付けなくてもいいです",
            "わたしのくにではじぶんでかたづけなくてもいいです",
            "私の国では自分で片付けなくてもいいです"
          ],
          answer: "私[わたし]の 国[くに]では、食器[しょっき]は 自分[じぶん]で 片付[かたづ]けなくても いいです",
          answerRomaji: "Watashi no kuni dewa, shokki wa jibun de katazukenakutemo ii desu",
          explain: "Pola ～なくても いいです menyatakan tidak perlu melakukan suatu kewajiban, sangat berguna untuk membandingkan aturan Jepang dan negara asal."
        },
        {
          id: "s2-c44-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan tentang perbedaan kebiasaan memberi tip di restoran.",
          scenario: "Teman Jepang dan teman asing sedang membandingkan budaya makan di luar.",
          prompt: "Perbedaan apakah yang dibahas dalam audio?",
          audio: "にほんのれすとらんでは、ちっぷをわたすしゅうかんはありませんよね。わたしのくにでは、さーびすがよかったらちっぷをおくのがふつうです。",
          options: [
            "Di Jepang pelanggan wajib memberi tip 50 persen dari harga makanan",
            "Di kedua negara sama-sama dilarang membayar makanan di kasir",
            "Di negara pembicara semua restoran gratis untuk pelajar",
            "Di Jepang tidak ada kebiasaan memberi tip, sedangkan di negara pembicara lazim memberi tip jika layanan bagus"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "チップ berarti uang tip, dan サービスがよかったら berarti jika pelayanannya bagus."
        },
        {
          id: "s2-c44-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang tentang perbedaan kebiasaan mandi atau melepas sepatu.",
          scenario: "Kamu menjelaskan kepada teman bahwa di Jepang ada aturan penting soal sepatu di dalam rumah.",
          prompt: "Sampaikan: \"Di Jepang, sebelum masuk rumah harus melepas sepatu.\"",
          accepted: [
            "にほんでは、いえにはいるまえにくつをぬがなければなりません",
            "にほんではいえにはいるまえにくつをぬがなければなりません",
            "日本では、家に入る前に靴を脱がなければなりません",
            "日本では家に入る前に靴を脱がなければなりません",
            "にほんではくつをぬがないといけません",
            "日本では靴を脱がないといけません",
            "いえにはいるまえにくつをぬがなくてはいけません",
            "家に入る前に靴を脱がなくてはいけません"
          ],
          answer: "日本[にほん]では、家[いえ]に 入[はい]る 前[まえ]に 靴[くつ]を 脱[ぬ]がなければなりません",
          answerRomaji: "Nihon dewa, ie ni hairu mae ni kutsu o nuganakereba narimasen",
          explain: "Gunakan pola 「kata kerja kamus」＋前[まえ]に untuk menyatakan \"sebelum melakukan...\", lalu pasangkan dengan bentuk kewajiban ～なければなりません."
        },
        {
          id: "s2-c44-d",
          type: "audio-choice",
          instruction: "Dengarkan perbandingan kebiasaan di dalam kereta api.",
          scenario: "Rekan kerja membicarakan aturan telepon di dalam kereta.",
          prompt: "Hal apa yang membedakan Jepang dari negara asal pembicara?",
          audio: "にほんのでんしゃのなかはとてもしずかで、でんわでしゃべってはいけませんよね。わたしのくにでは、みんなふつうにでんわではなします。",
          options: [
            "Di kereta Jepang tenang dan dilarang menelepon, sedangkan di negara asal pembicara orang biasa berbicara lewat telepon",
            "Di Jepang semua penumpang bernyanyi bersama di dalam kereta",
            "Di negara asal pembicara tidak ada kereta listrik sama sekali",
            "Di Jepang wajib berbicara keras saat naik kereta pagi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "静[しず]か berarti tenang/hening, dan 電話[でんわ]でしゃべってはいけません berarti tidak boleh berbicara di telepon."
        },
        {
          id: "s2-c44-e",
          type: "audio-choice",
          instruction: "Dengarkan opini tentang kebiasaan menyeruput mi di Jepang.",
          scenario: "Dua orang teman sedang makan ramen bersama di restoran.",
          prompt: "Apa kesan pembicara terhadap kebiasaan menyeruput mi?",
          audio: "はじめは、おとをたててらーめんをたべるのをみてびっくりしました。でも、にほんではそのほうがおいしいとかんじるそうですね。",
          options: [
            "Di Jepang menyeruput mi dianggap sangat tidak sopan dan dilarang",
            "Awalnya kaget, namun akhirnya tahu bahwa di Jepang hal itu terasa lebih nikmat",
            "Pembicara marah karena restoran terlalu bising oleh musik",
            "Di Jepang semua mi harus dimakan dengan garpu tanpa suara"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "音[おと]を立[た]てて食[た]べる berarti makan sambil mengeluarkan suara (menyeruput), dan そのほうが berarti cara itu lebih..."
        }
      ]
    },
    "45": {
      candoNo: "45",
      lesson: 10,
      items: [
        {
          id: "s2-c45-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menceritakan reaksi pertamamu saat melihat perbedaan budaya.",
          scenario: "Kamu bercerita saat pertama kali melihat toko tutup sangat pagi atau mesin penjual otomatis di mana-mana.",
          prompt: "Sampaikan: \"Pertama kali melihatnya, saya kaget.\"",
          accepted: [
            "はじめてみたとき、びっくりしました",
            "はじめてみたときびっくりしました",
            "初めて見たとき、びっくりしました",
            "初めて見たときびっくりしました",
            "はじめてみたとき、おどろきました",
            "初めて見たとき、驚きました",
            "はじめてみたときおどろきました"
          ],
          answer: "初[はじ]めて 見[み]た とき、びっくりしました",
          answerRomaji: "Hajimete mita toki, bikkuri shimashita",
          explain: "Bentuk lampau ～た とき dipakai untuk menceritakan momen saat pertama kali mengalami atau melihat sesuatu (びっくりしました / 驚[おどろ]きました)."
        },
        {
          id: "s2-c45-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita pengalaman lintas budaya seorang siswa asing di Jepang.",
          scenario: "Ia bercerita tentang pengalamannya saat memesan makanan di sebuah kedai kecil.",
          prompt: "Pengalaman apa yang membuatnya sempat kebingungan?",
          audio: "このまえ、しょくけんきのあるみせにいきました。すべてにほんごだけでかいてあったので、どれをおせばいいかわからずこまりました。でも、うしろのおきゃくさんがてつだってくれました。",
          options: [
            "Restorannya hanya menerima pembayaran dengan cek bank luar negeri",
            "Karyawannya menolak melayani pengunjung asing sama sekali",
            "Bingung memakai mesin tiket makanan karena semuanya berbahasa Jepang, tetapi dibantu pelanggan di belakangnya",
            "Makanannya jatuh ke lantai sebelum sampai di meja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "食券機[しょっけんき] berarti mesin tiket makanan (vending machine tiket). 手伝[てつだ]ってくれました berarti berbaik hati membantu."
        },
        {
          id: "s2-c45-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menyimpulkan bahwa kebiasaan berbeda di tiap negara.",
          scenario: "Setelah mendengar cerita teman dari negara lain, kamu merasa kagum dengan keragaman budaya.",
          prompt: "Sampaikan: \"Ternyata berbeda tergantung negaranya, ya.\"",
          accepted: [
            "くにによってちがうんですね",
            "くにによって ちがうんですね",
            "国によって違うんですね",
            "国によって 違うんですね",
            "くにによってちがいますね",
            "国によって違いますね"
          ],
          answer: "国[くに]によって 違[ちが]うんですね",
          answerRomaji: "Kuni ni yotte chigau n desu ne",
          explain: "Pola ～によって berarti \"tergantung pada...\". Tambahan ～んですね memberi nuansa pemahaman baru atau rasa terkejut kecil."
        },
        {
          id: "s2-c45-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita pengalaman pertama pergi ke pemandian umum (onsen).",
          scenario: "Temanmu menceritakan kesan pertamanya berendam di onsen di Jepang.",
          prompt: "Apa kesalahan kecil yang hampir ia lakukan sebelum masuk ke kolam air panas?",
          audio: "おんせんにはいったとき、みずぎをきてはいりそうになりましたが、ともだちがだめだよとおしえてくれました。いまはおんせんがだいすきです。",
          options: [
            "Hampir membawa telepon genggam ke dalam air panas",
            "Hampir meminum air belerang dari pancuran utama",
            "Hampir lupa membayar tiket masuk di meja depan",
            "Hampir masuk ke kolam memakai baju renang, lalu diingatkan temannya"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "水着[みずぎ] berarti baju renang, dan 入[はい]りそうになりました berarti hampir saja masuk."
        },
        {
          id: "s2-c45-e",
          type: "audio-choice",
          instruction: "Dengarkan cerita kesalahpahaman bahasa di tempat kerja.",
          scenario: "Seorang pekerja asing menceritakan pengalaman lucunya saat baru bekerja.",
          prompt: "Apa yang terjadi saat atasannya mengatakan 「お疲[つか]れ様[さま]です」 sebelum ia selesai shift?",
          audio: "しごとのあとで、おつかれさまですといわれたのを、きみはもうかえっていいよといわれたとまちがえて、かばんをもっていたことがあります。いまはいいわらいばなしです。",
          options: [
            "Salah mengira disuruh pulang sehingga sudah memegang tas, dan sekarang jadi cerita lucu",
            "Dimarahi keras sampai langsung mengundurkan diri hari itu juga",
            "Salah naik kereta menuju kota lain yang jauh dari tempat tinggalnya",
            "Lupa membawa kunci kantor sehingga menginap di lobi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "間違[まちが]えて berarti salah paham/keliru, dan いい笑[わら]い話[ばなし] berarti cerita lucu/kenangan yang menghibur."
        }
      ]
    },
    "46": {
      candoNo: "46",
      lesson: 10,
      items: [
        {
          id: "s2-c46-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan untuk menanyakan arti suatu istilah kebiasaan di internet.",
          scenario: "Kamu membaca komentar di internet tentang 「お通[とお]し」 di izakaya, dan ingin tahu maksudnya.",
          prompt: "Tanyakan: \"Otoshi itu artinya apa?\"",
          accepted: [
            "おとおしってどういういみですか",
            "おとおしって どういう いみですか",
            "お通しってどういう意味ですか",
            "お通しって どういう 意味ですか",
            "おとおしはどういういみですか",
            "お通しはどういう意味ですか",
            "おとおしはなんですか",
            "お通しは何ですか"
          ],
          answer: "お通[とお]しって どういう 意味[いみ]ですか",
          answerRomaji: "Otooshi tte dou iu imi desu ka",
          explain: "Ungkapan 「istilah」って どういう 意味[いみ]ですか adalah cara alami untuk menanyakan makna kata budaya atau kebiasaan yang ditemukan secara daring."
        },
        {
          id: "s2-c46-b",
          type: "audio-choice",
          instruction: "Dengarkan unggahan forum daring tentang etika memakai eskalator di Jepang.",
          scenario: "Kamu membaca thread tips tinggal di Jepang bagi pendatang baru.",
          prompt: "Perbedaan apa yang dijelaskan oleh penulis unggahan tersebut?",
          audio: "とうきょうでは、えすかれーたーのひだりがわにたつひとがおおいですが、おおさかではみぎがわにたちます。さいきんは、あるかずにりょうがわにたちましょうというあんないもふえています。",
          options: [
            "Di Tokyo semua orang berjalan lari di sisi kiri dan dilarang berdiri diam",
            "Di Tokyo lazim berdiri di kiri, di Osaka di kanan, namun belakangan makin banyak imbauan berdiri di kedua sisi tanpa berjalan",
            "Di Osaka eskalator hanya boleh dipakai oleh turis asing",
            "Di seluruh Jepang dilarang memakai eskalator saat jam sibuk pagi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "両側[りょうがわ]に立[た]つ berarti berdiri di kedua sisi (kiri dan kanan). 増[ふ]えています berarti sedang bertambah banyak."
        },
        {
          id: "s2-c46-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanggapi unggahan internet yang bermanfaat.",
          scenario: "Kamu selesai membaca artikel opini online tentang sopan santun di meja makan Jepang.",
          prompt: "Tulis: \"Artikel ini sangat membantu (menjadi referensi).\"",
          accepted: [
            "このきじはとてもさんこうになりました",
            "このきじはとても さんこうに なりました",
            "この記事はとても参考になりました",
            "この記事は とても 参考に なりました",
            "とてもさんこうになりました",
            "とても参考になりました",
            "すごくさんこうになりました",
            "すごく参考になりました"
          ],
          answer: "この 記事[きじ]は とても 参考[さんこう]に なりました",
          answerRomaji: "Kono kiji wa totemo sankou ni narimashita",
          explain: "参考[さんこう]になりました berarti \"sangat bermanfaat / menjadi referensi yang bagus\" — komentar sopan yang sangat lazim di forum daring Jepang."
        },
        {
          id: "s2-c46-d",
          type: "audio-choice",
          instruction: "Dengarkan isi tulisan blog tentang budaya tepat waktu di Jepang.",
          scenario: "Seorang pekerja asing menulis pengalaman tentang waktu tiba untuk janji temu.",
          prompt: "Kebiasaan apa yang disarankan penulis dalam blognya?",
          audio: "しごとでもぷらいべーとでも、やくそくのじかんのじゅっぷんからごふんまえにつくようにするとあんしんです。おくれるときは、かならずまえにれんらくしましょう。",
          options: [
            "Sebaiknya selalu datang terlambat sepuluh menit agar terlihat santai",
            "Tidak perlu menghubungi jika terlambat kurang dari satu jam",
            "Datanglah 5–10 menit sebelum waktu janji dan wajib menghubungi sebelumnya jika akan terlambat",
            "Membatalkan janji secara sepihak tanpa pesan saat hujan turun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "約束[やくそく]の時間[じかん] berarti waktu janji temu, dan 必[かなら]ず前[まえ]に連絡[れんらく]しましょう berarti wajib menghubungi terlebih dahulu."
        },
        {
          id: "s2-c46-e",
          type: "audio-choice",
          instruction: "Dengarkan kutipan komentar netizen soal penggunaan kalimat penolakan halus di Jepang.",
          scenario: "Di kolom komentar forum budaya, seorang netizen menjelaskan ungkapan 「ちょっと難[むずか]しいです」.",
          prompt: "Apa maksud sebenarnya ketika orang Jepang berkata 「ちょっと難[むずか]しいですね」?",
          audio: "にほんのひとが、ちょっとむずかしいですね、というときは、たいがいできません、またはおことわりします、といういみなのでちゅういしてください。",
          options: [
            "Pasti akan segera disetujui pada esok hari",
            "Meminta kamu mengulangi pertanyaan dengan suara lebih keras",
            "Menunjukkan rasa sangat senang atas ajakan tersebut",
            "Biasanya berarti penolakan halus atau tidak bisa dilakukan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "お断[ことわ]りします berarti menolak secara halus. ちょっと難[むずか]しいですね adalah contoh eufemisme penolakan yang umum di Jepang."
        }
      ]
    },

    // ── Bab 11 (Can-do 47–50) ────────────────────────────────────────────────
    "47": {
      candoNo: "47",
      lesson: 11,
      items: [
        {
          id: "s2-c47-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada staf toko pakaian untuk meminta izin mencoba baju.",
          scenario: "Kamu menemukan jaket yang bagus di toko pakaian dan ingin mencobanya di ruang pas.",
          prompt: "Tanyakan: \"Bolehkah saya mencoba memakai ini?\"",
          accepted: [
            "これをきてみてもいいですか",
            "これを きて みても いいですか",
            "これを着てみてもいいですか",
            "これを 着て みても いいですか",
            "きてもいいですか",
            "着てみてもいいですか",
            "しちゃくしてもいいですか",
            "試着してもいいですか"
          ],
          answer: "これを 着[き]て みても いいですか",
          answerRomaji: "Kore o kite mitemo ii desu ka",
          explain: "Pola ～て みても いいですか dipakai untuk meminta izin mencoba suatu barang (着[き]る untuk atasan/gaun, はく untuk celana/sepatu)."
        },
        {
          id: "s2-c47-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan dengan staf toko pakaian mengenai stok warna dan ukuran.",
          scenario: "Kamu menanyakan apakah tersedia ukuran yang lebih besar dan warna lain.",
          prompt: "Warna dan ukuran apa yang masih tersedia di gudang?",
          audio: "おさがしのしゃつですね。しろのえるさいずはうりきれですが、くろのえるさいずでしたら、おくにひとつございます。おもちしましょうか。",
          options: [
            "Ukuran L warna hitam masih tersisa satu di gudang belakang",
            "Ukuran L warna putih masih tersedia sepuluh potong di rak depan",
            "Semua warna dan ukuran sudah habis terjual secara nasional",
            "Hanya ukuran S warna merah muda yang bisa dibeli"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "売[う]り切[き]れ berarti habis terjual, dan 奥[おく]にひとつございます berarti masih ada satu di bagian dalam/gudang."
        },
        {
          id: "s2-c47-c",
          type: "type-answer",
          instruction: "Tulis kalimat sopan saat membayar di kasir mandiri (セルフレジ) dengan pembayaran QR/PayPay.",
          scenario: "Di toko pakaian modern tahun 2025, kamu ingin memastikan apakah bisa membayar dengan kode QR atau PayPay.",
          prompt: "Tanyakan: \"Apakah bisa membayar pakai PayPay?\"",
          accepted: [
            "ぺいぺいではらえますか",
            "ペイペイではらえますか",
            "ペイペイで払えますか",
            "ぺいぺいでしはらえますか",
            "ペイペイで支払えますか",
            "paypayではらえますか",
            "PayPayではらえますか",
            "PayPayで払えますか",
            "PayPayで支払えますか",
            "PayPayはつかえますか",
            "PayPayは使えますか"
          ],
          answer: "PayPayで 払[はら]えますか",
          answerRomaji: "Peipei de haraemasu ka",
          explain: "Di Jepang 2025–2026, hampir semua toko pakaian menyediakan pembayaran nontunai (キャッシュレス) dengan kode QR seperti PayPay dan セルフレジ (kasir mandiri)."
        },
        {
          id: "s2-c47-d",
          type: "audio-choice",
          instruction: "Dengarkan arahan staf di kasir mandiri (セルフレジ) toko pakaian modern.",
          scenario: "Kamu selesai mencoba baju dan hendak membayar sendiri di mesin kasir otomatis.",
          prompt: "Apa yang diminta staf kepada pembeli sebelum membayar?",
          audio: "おかいけいは、あちらのせるふれじでおねがいします。ぽいんとかーどあぷりをおもちでしたら、さきにばーこーどをすきゃんしてくださいね。",
          options: [
            "Membayar tunai hanya dengan uang koin di meja ruang pas",
            "Pergi ke kasir mandiri di sana, dan memindai barcode aplikasi kartu poin terlebih dahulu",
            "Mengirim bukti transfer bank lewat email toko",
            "Meninggalkan label harga di pintu keluar sebelum membayar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "セルフレジ berarti kasir mandiri (self-checkout), dan ポイントカードアプリ berarti aplikasi kartu poin digital yang barcode-nya dipindai lebih dulu."
        },
        {
          id: "s2-c47-e",
          type: "audio-choice",
          instruction: "Dengarkan jawaban staf ketika kamu menanyakan layanan potong panjang celana.",
          scenario: "Kamu mencoba celana panjang di toko, tetapi bagian bawahnya terlalu panjang.",
          prompt: "Berapa lama dan berapa biaya penyesuaian panjang celana tersebut?",
          audio: "すそあげですね。こちらのしょうひんはむりょうでおなおしできます。だいたいさんじゅっぷんほどでおわたしできます。",
          options: [
            "Dikenai biaya 5.000 yen dan selesai bulan depan",
            "Tidak menerima penyesuaian panjang celana untuk produk ini",
            "Gratis dan bisa diambil dalam waktu sekitar 30 menit",
            "Harus dibawa sendiri ke penjahit di luar kota"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "裾上[すそあ]げ berarti memotong/menyesuaikan panjang ujung celana. 無料[むりょう]でお直[なお]しできます berarti bisa diperbaiki tanpa biaya."
        }
      ]
    },
    "48": {
      candoNo: "48",
      lesson: 11,
      items: [
        {
          id: "s2-c48-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk melaporkan bahwa sepedamu dicuri saat berbelanja.",
          scenario: "Kamu keluar dari supermarket dan mendapati sepedamu sudah tidak ada di tempat parkir.",
          prompt: "Sampaikan kepada petugas: \"Sepeda saya dicuri.\"",
          accepted: [
            "じてんしゃをぬすまれました",
            "じてんしゃを ぬすまれました",
            "自転車を盗まれました",
            "自転車を 盗まれました",
            "じてんしゃがぬすまれました",
            "自転車が盗まれました"
          ],
          answer: "自転車[じてんしゃ]を 盗[ぬす]まれました",
          answerRomaji: "Jitensha o nusumaremashita",
          explain: "Bentuk pasif 盗[ぬす]まれました (dicuri) menekankan bahwa pembicara mengalami kerugian/musibah (受身[うけみ])."
        },
        {
          id: "s2-c48-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan pelanggan yang mengalami masalah saat memakai kasir mandiri.",
          scenario: "Mesin セルフレジ berhenti dan menampilkan pesan error saat kamu memindai barang.",
          prompt: "Masalah apa yang sedang dihadapi pelanggan tersebut?",
          audio: "すみません、せるふれじできゅーあーるこーどけっさいをしようとしたんですが、がめんがとまってしまいました。みてもらえますか。",
          options: [
            "Salah mengambil ukuran sepatu di lantai empat",
            "Kehilangan kartu kredit di luar mal dua jam lalu",
            "Barang yang dibeli rusak di rumah minggu kemarin",
            "Layar kasir mandiri berhenti saat mencoba melakukan pembayaran kode QR"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "QRコード決済[けっさい] berarti pembayaran kode QR, dan 画面[がめん]が止[と]まってしまいました berarti layarnya macet/berhenti."
        },
        {
          id: "s2-c48-c",
          type: "type-answer",
          instruction: "Tulis kalimat sopan untuk melapor kepada staf jika barang yang baru dibeli ternyata rusak.",
          scenario: "Setelah membayar di toko, kamu melihat cangkir yang baru dibeli retak saat diperiksa.",
          prompt: "Sampaikan: \"Ada bagian yang rusak (tergores/retak), boleh ditukar?\"",
          accepted: [
            "ここがこわれていますが、こうかんしてもらえますか",
            "ここがこわれているんですが、こうかんできますか",
            "ここが壊れていますが、交換してもらえますか",
            "ここが壊れているんですが、交換できますか",
            "こわれているので、こうかんしていただけますか",
            "壊れているので、交換していただけますか",
            "これをこうかんしてもらえますか",
            "これを交換してもらえますか"
          ],
          answer: "ここが 壊[こわ]れていますが、交換[こうかん]してもらえますか",
          answerRomaji: "Koko ga kowarete imasu ga, koukan shite moraemasu ka",
          explain: "交換[こうかん] berarti menukar barang (dengan yang baru/tidak rusak). Untuk meminta pengembalian uang, gunakan 返品[へんぴん] (retur)."
        },
        {
          id: "s2-c48-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan pelanggan tentang masalah saat memakai aplikasi pembayaran di supermarket.",
          scenario: "Sinyal ponsel di dalam gedung melemah saat berada di depan kasir.",
          prompt: "Apa yang diminta pelanggan kepada kasir?",
          audio: "でんぱがわるくて、ぺいぺいのあぷりがひらけません。げんきんではらってもいいですか。または、おみせのわいふぁいはありますか。",
          options: [
            "Menanyakan apakah boleh bayar tunai atau apakah ada Wi-Fi toko karena aplikasi tidak bisa dibuka",
            "Meminta semua belanjaannya diberikan secara gratis hari ini",
            "Meminta kasir menelepon teknisi telekomunikasi ke rumahnya",
            "Mengeluhkan bahwa buah di rak sudah busuk semua"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "電波[でんぱ]が悪[わる]くて berarti sinyal jelek, dan 現金[げんきん]で払[はら]ってもいいですか berarti apakah boleh membayar tunai."
        },
        {
          id: "s2-c48-e",
          type: "audio-choice",
          instruction: "Dengarkan tanggapan polisi di pos polisi (交番[こうばん]) saat ada laporan barang dicuri.",
          scenario: "Kamu baru melaporkan sepeda yang hilang kepada petugas polisi.",
          prompt: "Dokumen atau informasi apa yang ditanyakan polisi?",
          audio: "かしこまりました。まず、ひがいとどけをかきましょう。じてんしゃのいろと、ぼうはんとうろくのばんごうはわかりますか。",
          options: [
            "Resep dokter dan kartu asuransi kesehatan",
            "Warna sepeda dan nomor registrasi anti-maling (bouhan touroku)",
            "Paspor lama dan tiket pesawat pulang",
            "Daftar nilai sekolah dan surat izin kerja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "被害届[ひがいとどけ] adalah surat laporan kehilangan/pencurian. 防犯登録[ぼうはんとうろく] adalah nomor registrasi sepeda wajib di Jepang."
        }
      ]
    },
    "49": {
      candoNo: "49",
      lesson: 11,
      items: [
        {
          id: "s2-c49-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memberi tahu petugas perkiraan tempat barangmu tertinggal.",
          scenario: "Kamu baru sadar payung atau ponselmu tidak ada di tas setelah keluar dari toilet mal.",
          prompt: "Sampaikan: \"Saya rasa saya melupakannya di toilet.\"",
          accepted: [
            "といれにわすれたとおもいます",
            "といれに わすれたと おもいます",
            "トイレに忘れたと思います",
            "トイレに 忘れたと 思います",
            "おてあらいにわすれたとおもいます",
            "お手洗いに忘れたと思います"
          ],
          answer: "トイレに 忘[わす]れたと 思[おも]います",
          answerRomaji: "Toire ni wasureta to omoimasu",
          explain: "Gunakan partikel に untuk tempat tertinggalnya barang, lalu diikuti bentuk biasa lampau 忘[わす]れた + と思[おも]います."
        },
        {
          id: "s2-c49-b",
          type: "audio-choice",
          instruction: "Dengarkan deskripsi barang hilang yang disampaikan seorang pengunjung di meja informasi.",
          scenario: "Seorang pelanggan melapor kehilangan dompetnya di pusat perbelanjaan.",
          prompt: "Barang apakah yang sedang dicari pelanggan tersebut?",
          audio: "すみません、にっかいのふーどこーとで、ちいさいあかいさいふをおとしました。なかにすいかかーどとみぶんしょうがはいっています。",
          options: [
            "Tas ransel besar berwarna biru tua berisi laptop",
            "Kacamata baca berbingkai emas di dalam kotak hitam",
            "Dompet kecil merah berisi kartu Suica dan identitas",
            "Payung panjang transparan bertuliskan nama toko"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "財布[さいふ] berarti dompet, dan 身分証[みぶんしょう] berarti kartu identitas (KTP/kartu residen 在留[ざいりゅう]カード)."
        },
        {
          id: "s2-c49-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan di pusat informasi untuk menanyakan apakah barang hilang sudah ditemukan.",
          scenario: "Kamu kembali ke meja informasi mal untuk mengecek ponselmu yang hilang.",
          prompt: "Tanyakan: \"Apakah ada ponsel hitam yang diantar (ditemukan) ke sini?\"",
          accepted: [
            "くろいすまほがとどいていませんか",
            "くろいすまほはとどいていませんか",
            "黒いスマホが届いていませんか",
            "黒いスマホは届いていませんか",
            "くろいけいたいがとどいていませんか",
            "黒い携帯が届いていませんか",
            "くろいけいたいはとどいていませんか",
            "黒い携帯は届いていませんか",
            "くろいすまほはありますか",
            "黒いスマホはありますか"
          ],
          answer: "黒[くろ]い スマホが 届[とど]いて いませんか",
          answerRomaji: "Kuroi sumaho ga todoite imasen ka",
          explain: "Bentuk negatif tanya 届[とど]いていませんか sangat sopan dan lazim dipakai saat menanyakan apakah barang hilang sudah diserahkan ke petugas."
        },
        {
          id: "s2-c49-d",
          type: "audio-choice",
          instruction: "Dengarkan ciri-ciri barang yang dilaporkan oleh pelanggan.",
          scenario: "Petugas mencatat detail barang yang hilang di ruang coba toko pakaian.",
          prompt: "Ciri apakah yang melekat pada earbud nirkabel (wireless earphone) tersebut?",
          audio: "わいやれすいやほんのけーすです。しろくて、ねこのすてっかーがいちまいはってあります。ぶるーとぅーすでさがしてもみつかりません。",
          options: [
            "Berwarna hitam polos tanpa stiker dengan kabel panjang",
            "Berbentuk persegi berwarna kuning dengan gantungan kunci logam",
            "Masih tersegel di dalam kotak plastik baru",
            "Casing putih yang ditempeli satu stiker kucing"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ステッカーが一枚[いちまい]貼[は]ってあります berarti ditempeli satu lembar stiker."
        },
        {
          id: "s2-c49-e",
          type: "audio-choice",
          instruction: "Dengarkan jawaban petugas informasi ketika barang yang hilang belum diserahkan.",
          scenario: "Setelah mengecek lemari barang temuan, petugas berbicara kembali kepadamu.",
          prompt: "Apa yang diminta petugas untuk kamu lakukan sekarang?",
          audio: "いまのところ、そちらのものはとどいておりません。もしみつかりましたらおでんわしますので、こちらにおなまえとでんわばんごうをごきにゅうください。",
          options: [
            "Menuliskan nama dan nomor telepon agar bisa dihubungi jika barang ditemukan",
            "Menunggu di luar gedung selama tiga jam tanpa bergerak",
            "Membeli barang baru di toko sebelah dengan diskon 50 persen",
            "Mencari sendiri ke dalam gudang penyimpanan staf"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "今[いま]のところ berarti sampai saat ini. ご記入[きにゅう]ください adalah ungkapan sopan untuk \"silakan isi/tulis\"."
        }
      ]
    },
    "50": {
      candoNo: "50",
      lesson: 11,
      items: [
        {
          id: "s2-c50-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk memberi tahu teman isi pengumuman penutupan toko.",
          scenario: "Di mal terdengar pengumuman bahwa waktu belanja hampir habis.",
          prompt: "Sampaikan: \"Katanya toko akan tutup dalam sepuluh menit lagi.\"",
          accepted: [
            "あとじゅっぷんでみせがしまるそうです",
            "あとじゅっぷんでへいてんするそうです",
            "あと10分で店が閉まるそうです",
            "あと十分で店が閉まるそうです",
            "あと10分で閉店するそうです",
            "あと10分でしまるそうです",
            "もうすぐへいてんだそうです",
            "もうすぐ閉店だそうです"
          ],
          answer: "あと 10分[じゅっぷん]で 店[みせ]が 閉[し]まるそうです",
          answerRomaji: "Ato juppun de mise ga shimaru sou desu",
          explain: "Pengumuman di mal sering memakai kata 閉店[へいてん] (tutup toko). Dalam percakapan sehari-hari bisa disampaikan ulang dengan 店[みせ]が閉[し]まるそうです."
        },
        {
          id: "s2-c50-b",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman pengeras suara di pusat perbelanjaan berikut.",
          scenario: "Kamu sedang berjalan di lorong mal saat terdengar panggilan pelanggan.",
          prompt: "Apa maksud pengumuman tersebut?",
          audio: "おきゃくさまのおよびだしをもうしあげます。すずきけんたさま、おつれのたなかさまが、いっかいのいんふぉめーしょんでおまちです。",
          options: [
            "Mengumumkan diskon besar sepatu kulit di lantai tiga",
            "Memberi tahu bahwa Suzuki-san sedang dicari oleh rekan/pendampingnya di meja informasi lantai 1",
            "Meminta semua pengunjung segera keluar lewat pintu darurat",
            "Mencari pemilik mobil berwarna merah di parkiran atas"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "お呼[よ]び出[だ]しを申[もう]し上[あ]げます adalah pembukaan baku panggilan pelanggan. お連[つ]れの～様[さま] berarti rekan/keluarga yang datang bersama."
        },
        {
          id: "s2-c50-c",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk menanyakan isi pengumuman mal kepada rekanmu.",
          scenario: "Terdengar pengumuman dari pengeras suara tetapi suara di dekatmu terlalu bising.",
          prompt: "Tanyakan: \"Barusan pengumuman di dalam toko bilang apa?\"",
          accepted: [
            "さっきのてんないほうそうはなんといっていましたか",
            "さっきのてんないほうそうはなんていっていましたか",
            "さっきの店内放送は何と言っていましたか",
            "さっきの店内放送は何て言っていましたか",
            "いまのほうそうはなんですか",
            "今の放送は何ですか",
            "てんないほうそうでなんていっていましたか",
            "店内放送で何て言っていましたか"
          ],
          answer: "さっきの 店内[てんない]放送[ほうそう]は 何[なん]と 言[い]っていましたか",
          answerRomaji: "Sakki no tennai housou wa nan to itte imashita ka",
          explain: "店内放送[てんないほうそう] berarti pengumuman di dalam toko/mal. Pola 何[なん]と言[い]っていましたか menanyakan isi pesan yang baru saja terdengar."
        },
        {
          id: "s2-c50-d",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman promosi kilat (time sale) di dalam supermarket.",
          scenario: "Saat berbelanja bahan makanan sore hari, terdengar pengumuman spesial.",
          prompt: "Promo apakah yang sedang diumumkan?",
          audio: "ただいま、しょくひんうりばでは、たいむせーるをかいさいしております。おそうざいとおべんとうが、ぜんひんはんがくになっております。ぜひごりようください。",
          options: [
            "Diskon 10 persen khusus pembelian kartu poin digital",
            "Pembagian kupon parkir gratis di lantai lima",
            "Obral waktu terbatas: semua lauk siap saji dan bento diskon setengah harga (50%)",
            "Pembukaan toko roti baru di pintu barat minggu depan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "お惣菜[そうざい] berarti lauk siap saji, dan 全品半額[ぜんぴんはんがく] berarti semua produk diskon setengah harga (50%)."
        },
        {
          id: "s2-c50-e",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman parkir di sebuah mal besar.",
          scenario: "Seorang pengunjung lupa mematikan sesuatu di mobilnya.",
          prompt: "Permintaan apa yang disampaikan kepada pemilik mobil dalam audio?",
          audio: "おくるまのおよびだしです。いっかいのちゅうしゃじょうにとまっている、しろいくるま、ばんごう、いち、に、さん、よんのおきゃくさま。らいとがついたままになっております。",
          options: [
            "Segera memindahkan mobil karena menghalangi truk pemadam",
            "Membayar tiket parkir ganda di gerbang utama",
            "Mengambil kunci mobil yang jatuh di toilet pria",
            "Segera memeriksa mobil putih bernomor 1234 karena lampunya masih menyala"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ライトがついたままになっております berarti lampu mobilnya masih dalam keadaan menyala (lupa dimatikan)."
        }
      ]
    },

    // ── Bab 12 (Can-do 51–54) ────────────────────────────────────────────────
    "51": {
      candoNo: "51",
      lesson: 12,
      items: [
        {
          id: "s2-c51-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada teman untuk meminta saran tempat membeli barang elektronik.",
          scenario: "Kamu ingin membeli penanak nasi (炊飯器[すいはんき]) baru dengan harga terjangkau.",
          prompt: "Tanyakan: \"Menurutmu sebaiknya beli di mana?\"",
          accepted: [
            "どこでかったらいいですか",
            "どこで かったら いいですか",
            "どこで買ったらいいですか",
            "どこで 買ったら いいですか",
            "どこでかえばいいですか",
            "どこで買えばいいですか",
            "どこでかうのがいいですか",
            "どこで買うのがいいですか"
          ],
          answer: "どこで 買[か]ったら いいですか",
          answerRomaji: "Doko de kattara ii desu ka",
          explain: "Pola 「kata tanya」＋たらいいですか dipakai untuk berkonsultasi dan meminta rekomendasi konkret dari teman atau rekan kerja."
        },
        {
          id: "s2-c51-b",
          type: "audio-choice",
          instruction: "Dengarkan saran rekan kerja mengenai pilihan membeli barang elektronik baru atau bekas.",
          scenario: "Kamu berkonsultasi apakah sebaiknya membeli microwave di toko besar atau lewat internet.",
          prompt: "Apa saran rekan kerjamu untuk menghemat biaya?",
          audio: "しんぴんだとたかいけど、ねっとのつうはんか、りさいくるしょっぷならけっこうやすくかえるよ。まずかかくをくらべてみるといいね。",
          options: [
            "Cek toko daring atau toko barang bekas karena lebih murah dari barang baru, lalu bandingkan harganya dulu",
            "Jangan pernah membeli barang elektronik secara daring karena pasti palsu",
            "Selalu beli model paling mahal agar tidak pernah rusak",
            "Sewa microwave setiap hari dari minimarket terdekat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "新品[しんぴん] berarti barang baru, 通販[つうはん] berarti belanja daring/pos, dan 比[くら]べてみる berarti mencoba membandingkan."
        },
        {
          id: "s2-c51-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan untuk meminta rekomendasi model atau merek kepada teman.",
          scenario: "Kamu bingung memilih headphone atau laptop mana yang cocok untuk kebutuhan harian.",
          prompt: "Tanyakan: \"Barang seperti apa yang bagus/direkomendasikan?\"",
          accepted: [
            "どんなものがおすすめですか",
            "どんな ものが おすすめですか",
            "どんなものがいいですか",
            "どんな ものが いいですか",
            "どれがおすすめですか",
            "おすすめはどれですか",
            "おすすめはなんですか",
            "おすすめは何ですか"
          ],
          answer: "どんな ものが おすすめですか",
          answerRomaji: "Donna mono ga osusume desu ka",
          explain: "Kata おすすめ berarti rekomendasi. Pola ini sangat praktis saat berkonsultasi memilih produk bersama teman atau staf toko."
        },
        {
          id: "s2-c51-d",
          type: "audio-choice",
          instruction: "Dengarkan pendapat teman soal belanja di toko elektronik langsung dibanding toko daring.",
          scenario: "Temanmu membandingkan kelebihan membeli laptop di toko fisik.",
          prompt: "Apa kelebihan membeli langsung di toko elektronik menurut temanmu?",
          audio: "ねっとのほうがやすいこともあるけど、かでんりょうはんてんなら、じっさいにおもさやきーぼーどをたしかめられるし、ぽいんともたまるよ。",
          options: [
            "Barang selalu diantar dalam waktu sepuluh menit dengan helikopter",
            "Tidak perlu membayar pajak konsumsi sama sekali",
            "Bisa mencoba langsung berat dan keyboard-nya, serta mengumpulkan poin toko",
            "Mendapatkan gratis langganan internet selama sepuluh tahun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "家電量販店[かでんりょうはんてん] adalah toko elektronik besar. 確[たし]かめられる berarti bisa memastikan/mencoba langsung, dan ポイントもたまる berarti poin juga terkumpul."
        },
        {
          id: "s2-c51-e",
          type: "audio-choice",
          instruction: "Dengarkan saran memilih ukuran kulkas untuk satu orang tinggal sendiri.",
          scenario: "Kamu baru pindah ke apartemen kecil dan berkonsultasi dengan senior.",
          prompt: "Tipe kulkas seperti apa yang disarankan jika sering memasak sendiri?",
          audio: "ひとりぐらしでじすいをするなら、れいとうこがすこしおおきめのたいぷをえらぶと、まとめがいできてべんりだよ。",
          options: [
            "Kulkas mini tanpa ruang pembeku agar tidak memakan listrik",
            "Kulkas industri ukuran restoran besar",
            "Tidak perlu membeli kulkas sama sekali di musim panas",
            "Kulkas dengan freezer agak besar agar praktis menyimpan belanjaan sekaligus"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "自炊[じすい] berarti memasak sendiri di rumah, 冷凍庫[れいとうこ] berarti freezer, dan まとめ買[が]い berarti belanja dalam jumlah banyak sekaligus."
        }
      ]
    },
    "52": {
      candoNo: "52",
      lesson: 12,
      items: [
        {
          id: "s2-c52-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan di kolom komentar aplikasi pasar barang bekas (flea market app).",
          scenario: "Kamu tertarik membeli pengering rambut bekas di aplikasi flea market, tetapi ingin memastikan kondisinya.",
          prompt: "Tanyakan: \"Apakah masih bisa dipakai dengan baik?\"",
          accepted: [
            "まだちゃんとうごきますか",
            "まだちゃんとうごきますか？",
            "まだちゃんと動きますか",
            "まだちゃんとつかえますか",
            "まだちゃんと使えますか",
            "ちゃんとうごきますか",
            "ちゃんと動きますか",
            "もんだいなくつかえますか",
            "問題なく使えますか"
          ],
          answer: "まだ ちゃんと 動[うご]きますか",
          answerRomaji: "Mada chanto ugokimasu ka",
          explain: "Sebelum membeli elektronik bekas di フリマアプリ, pastikan fungsi normalnya dengan menanyakan ちゃんと動[うご]きますか / 問題[もんだい]なく使[つか]えますか."
        },
        {
          id: "s2-c52-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan deskripsi barang pada aplikasi flea market (フリマアプリ).",
          scenario: "Kamu memeriksa daftar tablet bekas yang diunggah penjual di aplikasi.",
          prompt: "Bagaimana kondisi barang dan aturan ongkos kirimnya?",
          audio: "いちねんまえにかいましたが、あまりつかっていないのできれいです。はこもせつめいしょもそろっています。そうりょうはしゅっぴんしゃふたんになります。",
          options: [
            "Sudah rusak parah tanpa kotak dan pembeli wajib bayar ongkos kirim mahal",
            "Dibeli setahun lalu tapi jarang dipakai sehingga mulus, lengkap kotak/manual, dan ongkir ditanggung penjual",
            "Barang baru segel pabrik yang hanya boleh diambil langsung di luar negeri",
            "Tidak memiliki kabel pengisi daya dan tidak menerima pengiriman paket"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "説明書[せつめいしょ] berarti buku manual. 送料[そうりょう]は出品者負担[しゅっぴんしゃふたん] berarti ongkos kirim ditanggung oleh penjual."
        },
        {
          id: "s2-c52-c",
          type: "type-answer",
          instruction: "Tulis permintaan negosiasi harga yang sopan di komentar aplikasi flea market.",
          scenario: "Kamu ingin membeli keyboard bekas seharga 5.000 yen di aplikasi flea market dan mencoba menawar sedikit.",
          prompt: "Tanyakan: \"Apakah boleh turun harga sedikit lagi?\"",
          accepted: [
            "もうすこしやすくしてもらえますか",
            "もうすこしやすくできますか",
            "もう少し安くしてもらえますか",
            "もう少し安くできますか",
            "もうすこしおねさげできますか",
            "もう少しお値下げできますか",
            "すこしやすくしてもらえますか",
            "少し安くしてもらえますか"
          ],
          answer: "もう 少[すこ]し 安[やす]く してもらえますか",
          answerRomaji: "Mou sukoshi yasuku shite moraemasu ka",
          explain: "Di aplikasi flea market Jepang (seperti Mercari), istilah sopan untuk menawar harga adalah お値下[ねさ]げできますか atau 安[やす]くしてもらえますか."
        },
        {
          id: "s2-c52-d",
          type: "audio-choice",
          instruction: "Dengarkan ulasan penilaian (評価[ひょうか]) pembeli lain terhadap seorang penjual di aplikasi.",
          scenario: "Sebelum menekan tombol beli, kamu mengecek reputasi penjual tersebut.",
          prompt: "Mengapa penjual tersebut mendapat penilaian yang bagus?",
          audio: "へんじもはやく、はっそうもていねいでした。とどいたしょうひんも、しゃしんのとおりきれいでまんぞくしています。またおとりひきしたいです。",
          options: [
            "Karena menjual barang palsu dengan harga sangat murah",
            "Karena menolak membalas pesan selama dua minggu",
            "Karena tidak membungkus paket sama sekali saat pengiriman",
            "Karena responsnya cepat, pengirimannya rapi, dan kondisi barang sesuai foto"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "発送[はっそう] berarti pengiriman paket, 丁寧[ていねい] berarti rapi/teliti, dan 写真[しゃしん]の通[とお]り berarti persis seperti di foto."
        },
        {
          id: "s2-c52-e",
          type: "audio-choice",
          instruction: "Dengarkan tips aman bertransaksi di aplikasi pasar barang bekas.",
          scenario: "Teman Jepangmu menjelaskan aturan pembayaran otomatis di aplikasi modern.",
          prompt: "Kapan uang pembayaran diteruskan kepada penjual?",
          audio: "ふりまあぷりでは、しょうひんがとどいて、なかみをかくにんしてからうけとりひょうかをすると、しゅっぴんしゃにおかねがはいります。だからあんしんですよ。",
          options: [
            "Setelah barang tiba, isinya dicek, dan pembeli memberi penilaian penerimaan barang",
            "Langsung lima menit sebelum pembeli menekan tombol beli",
            "Satu tahun setelah transaksi selesai melalui surat pos",
            "Ketika pembeli membatalkan pesanan karena berubah pikiran"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "受取評価[うけとりひょうか] berarti penilaian/konfirmasi penerimaan barang. Sistem escrow ini membuat transaksi 安心[あんしん] (aman/tenang)."
        }
      ]
    },
    "53": {
      candoNo: "53",
      lesson: 12,
      items: [
        {
          id: "s2-c53-a",
          type: "type-answer",
          instruction: "Tulis kalimat bahasa Jepang untuk membandingkan spesifikasi dua produk dari tabel perbandingan.",
          scenario: "Kamu melihat tabel perbandingan (比較表[ひかくひょう]) dua model penyedot debu: Model A (1,2 kg) dan Model B (2,5 kg).",
          prompt: "Sampaikan: \"Model A lebih ringan daripada Model B.\"",
          accepted: [
            "AはBよりかるいです",
            "AはBより軽いです",
            "AのほうがBよりかるいです",
            "AのほうがBより軽いです",
            "えーはびーよりかるいです",
            "Aは Bより 軽いです",
            "BよりAのほうがかるいです",
            "BよりAのほうが軽いです"
          ],
          answer: "Aは Bより 軽[かる]いです",
          answerRomaji: "A wa B yori karui desu",
          explain: "Pola perbandingan 「X」は「Y」より「kata sifat」です dipakai langsung saat membaca 比較表[ひかくひょう] (tabel perbandingan spesifikasi)."
        },
        {
          id: "s2-c53-b",
          type: "audio-choice",
          instruction: "Dengarkan pembacaan label harga (値札[ねふだ]) dan tabel spesifikasi dua tablet di toko elektronik.",
          scenario: "Seorang teman membantumu membandingkan baterai dan harga dua produk.",
          prompt: "Apa perbedaan utama antara Model A dan Model B?",
          audio: "えーは、ごまんえんでばってりーはじゅうじかんもちます。びーは、ろくまんえんしますが、えーよりすこしおもいですが、がめんがおおきくてじゅうごじかんもちます。",
          options: [
            "Model A lebih mahal dan baterainya lebih boros",
            "Model A dan B memiliki harga serta berat yang persis sama",
            "Model B lebih mahal dan agak berat, tetapi layarnya lebih besar dan baterainya tahan 15 jam",
            "Model B hanya bisa menyala jika terus tersambung ke stopkontak"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "バッテリーが持[も]つ berarti daya tahan baterai awet/tahan lama. 画面[がめん]が大[おお]きい berarti layar besar."
        },
        {
          id: "s2-c53-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada staf tentang apakah harga pada label sudah termasuk pajak.",
          scenario: "Di label harga elektronik tertulis dua angka berbeda dan kamu ingin memastikannya.",
          prompt: "Tanyakan: \"Apakah harga ini sudah termasuk pajak?\"",
          accepted: [
            "これはぜいこみですか",
            "これは ぜいこみですか",
            "これは税込ですか",
            "これは税込みですか",
            "これは 税込ですか",
            "ぜいこみのねだんですか",
            "税込みの値段ですか",
            "ぜいこみかかくですか",
            "ぜいこみですか",
            "税込ですか"
          ],
          answer: "これは 税込[ぜいこ]みですか",
          answerRomaji: "Kore wa zeikomi desu ka",
          explain: "税込[ぜいこ]み berarti sudah termasuk pajak konsumsi (10%). Lawannya adalah 税抜[ぜいぬ]き (belum termasuk pajak)."
        },
        {
          id: "s2-c53-d",
          type: "audio-choice",
          instruction: "Dengarkan perbandingan tingkat kebisingan dan pengembalian poin pada dua pengering rambut.",
          scenario: "Kamu mengecek keterangan kecil di bagian bawah label harga di toko.",
          prompt: "Keuntungan apa yang tertera untuk pengering rambut Model X?",
          audio: "えっくすのもでるは、おとがしずかで、しかもあぷりかいいんのかたには、じゅっぱーせんとのぽいんとかんげんがあります。",
          options: [
            "Suaranya sangat keras tetapi gratis biaya servis selamanya",
            "Suaranya tenang dan anggota aplikasi mendapat cashback poin 10%",
            "Tidak memiliki mode udara panas sama sekali",
            "Harus dibayar dengan mata uang asing saja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "ポイント還元[かんげん] berarti pengembalian/cashback poin. アプリ会員[かいいん] berarti anggota aplikasi toko."
        },
        {
          id: "s2-c53-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan masa garansi pada label spesifikasi mesin cuci.",
          scenario: "Kamu membandingkan layanan purnajual sebelum memutuskan membeli.",
          prompt: "Berapa lama garansi yang diberikan untuk pembelian barang tersebut?",
          audio: "めーかーのほしょうはいちねんかんです。ただし、ぽいんとはいりませんが、ぷらすごせんえんでごねんかんのえんちょうほしょうをつけられます。",
          options: [
            "Garansi pabrik 1 tahun, dan bisa diperpanjang menjadi 5 tahun dengan biaya tambahan 5.000 yen",
            "Garansi otomatis seumur hidup tanpa biaya tambahan apa pun",
            "Tidak ada garansi sama sekali setelah keluar dari kasir",
            "Garansi hanya berlaku selama tujuh hari sejak pembelian"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "メーカー保証[ほしょう] berarti garansi pabrik, dan 延長保証[えんちょうほしょう] berarti perpanjangan masa garansi."
        }
      ]
    },
    "54": {
      candoNo: "54",
      lesson: 12,
      items: [
        {
          id: "s2-c54-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada staf toko elektronik untuk meminta potongan harga.",
          scenario: "Kamu sudah memutuskan membeli kulkas di toko elektronik besar dan ingin mencoba menawar.",
          prompt: "Tanyakan: \"Apakah ini bisa menjadi lebih murah?\"",
          accepted: [
            "これ、やすくなりますか",
            "これはやすくなりますか",
            "これ、安くなりますか",
            "これは安くなりますか",
            "これ、安くなりますか？",
            "もうすこしやすくなりますか",
            "もう少し安くなりますか",
            "ねびきできますか",
            "値引きできますか"
          ],
          answer: "これ、安[やす]く なりますか",
          answerRomaji: "Kore, yasuku narimasu ka",
          explain: "Ungkapan 安[やす]くなりますか atau 値引[ねび]きできますか umum dipakai secara sopan di 家電量販店[かでんりょうはんてん] Jepang untuk menanyakan kemungkinan diskon."
        },
        {
          id: "s2-c54-b",
          type: "audio-choice",
          instruction: "Dengarkan jawaban staf toko elektronik saat kamu meminta diskon.",
          scenario: "Kamu menunjukkan harga yang lebih murah dari toko daring kompetitor di layar ponselmu.",
          prompt: "Apa penawaran balik yang diberikan staf toko?",
          audio: "ごていじありがとうございます。てんちょうにそうだんして、ねっととおなじねだんまでねびきできませんが、にせんえんびきとぽいんとかんげんじゅっぱーせんとでしたらできます。",
          options: [
            "Menolak keras dan menyuruhmu langsung keluar dari toko",
            "Tidak bisa menyamai persis, tapi bisa memberi diskon 2.000 yen plus cashback poin 10%",
            "Memberikan barang tersebut secara gratis tanpa syarat",
            "Menaikkan harga menjadi dua kali lipat karena stok sedikit"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "相談[そうだん]して berarti berkonsultasi (dengan manajer), dan 2000円引[にせんえんび]き berarti potongan harga sebesar 2.000 yen."
        },
        {
          id: "s2-c54-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada staf mengenai apakah ada biaya tambahan untuk pengiriman.",
          scenario: "Kamu membeli mesin cuci dan ingin tahu apakah ongkos kirim ke apartemenmu gratis.",
          prompt: "Tanyakan: \"Apakah ongkos kirimnya gratis?\"",
          accepted: [
            "そうりょうはむりょうですか",
            "そうりょうは むりょうですか",
            "送料は無料ですか",
            "送料は 無料ですか",
            "はいそうりょうはむりょうですか",
            "配送料は無料ですか",
            "はいたつはむりょうですか",
            "配達は無料ですか"
          ],
          answer: "送料[そうりょう]は 無料[むりょう]ですか",
          answerRomaji: "Souryou wa muryou desu ka",
          explain: "送料[そうりょう] atau 配送料[はいそうりょう] berarti ongkos kirim/pengantaran barang ke rumah."
        },
        {
          id: "s2-c54-d",
          type: "audio-choice",
          instruction: "Dengarkan penawaran staf ketika kamu membeli dua produk sekaligus (set pembelian).",
          scenario: "Kamu berencana membeli kulkas dan mesin cuci bersamaan untuk pindahan.",
          prompt: "Apa keuntungan membeli dua barang sekaligus menurut staf?",
          audio: "れいぞうことせんたくきをセットでごこうにゅういただくと、ごうけいからさらにいちまんえんのねびきができます。はいそうもいっしょにできますよ。",
          options: [
            "Hanya mendapatkan satu kotak kardus kosong tanpa isi",
            "Harus membayar biaya pengiriman dua kali lipat",
            "Mendapat potongan tambahan 10.000 yen dari total harga dan pengirimannya bisa digabung",
            "Pembayaran hanya bisa dilakukan dengan koin 100 yen"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "セットでご購入[こうにゅう]いただく berarti membeli dalam satu paket/set, dan 合計[ごうけい]から berarti dari total keseluruhan."
        },
        {
          id: "s2-c54-e",
          type: "audio-choice",
          instruction: "Dengarkan konfirmasi terakhir staf sebelum pembayaran dilakukan di kasir modern.",
          scenario: "Kamu setuju membeli barang elektronik dan memilih metode pembayaran cashless.",
          prompt: "Pernyataan apa yang dikonfirmasi staf mengenai pengiriman dan struk?",
          audio: "それでは、きゅーあーるこーどけっさいでおねがいいたします。れしーとはあぷりのでじたるれしーとにできますが、かみのれしーともおだししましょうか。はいそうはらいしゅうのどようびごぜんです。",
          options: [
            "Pembayaran gagal dan pesanan langsung dibatalkan oleh sistem",
            "Barang baru dikirim tiga bulan lagi tanpa pemberitahuan",
            "Hanya bisa mengambil barang sendiri di gudang pelabuhan",
            "Pembayaran dengan QR, menawarkan struk digital aplikasi atau cetak, dan pengiriman Sabtu pagi minggu depan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "デジタルレシート berarti struk digital di aplikasi toko, sebuah kebiasaan modern di Jepang 2025–2026 untuk menghemat kertas."
        }
      ]
    }
  };

  Object.assign(T, tests);
})(typeof window !== "undefined" ? window : globalThis);
