/* Irodori A2 Shokyuu 2 — Bank Uji Can-do Gelombang 1 (Bab 1–6 / 27 Can-do × 5 = 135 soal)
 * Aturan ketat:
 * - Seluruh field tampilan (instruction, scenario, prompt, answer, options, explain): 0 bare kanji (漢字[かな]).
 * - Field accepted: hanya kana murni & kanji polos TANPA kurung siku [].
 * - Field audio: 100% kana murni (tanpa kanji, tanpa [], tanpa ASCII/angka).
 */
(function (root) {
  "use strict";
  const T = ((root.MNN_IRODORI_A2_CANDO_TESTS = root.MNN_IRODORI_A2_CANDO_TESTS || { s1: {}, s2: {} }).s2 = root.MNN_IRODORI_A2_CANDO_TESTS.s2 || {});

  const tests = {
    // ── Bab 1 (Can-do 01–04) ─────────────────────────────────────────────────
    "01": {
      candoNo: "01",
      lesson: 1,
      items: [
        {
          id: "s2-c01-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan dalam bahasa Jepang untuk menanyakan peran staf.",
          scenario: "Di hari pertamamu bekerja, manajer memperkenalkan staf baru bernama Tanaka-san.",
          prompt: "Tanyakan: \"Pekerjaan seperti apa yang dilakukan Tanaka-san?\"",
          accepted: [
            "たなかさんはどんなしごとをしていますか",
            "田中さんはどんな仕事をしていますか",
            "たなかさんは どんな しごとを して いますか",
            "田中さんは どんな 仕事を して いますか",
            "たなかさんはどんなしごとですか",
            "田中さんはどんな仕事ですか"
          ],
          answer: "田中[たなか]さんは どんな 仕事[しごと]を して いますか",
          answerRomaji: "Tanaka-san wa donna shigoto o shite imasu ka",
          explain: "Gunakan pola どんな仕事[しごと]をしていますか untuk menanyakan peran atau tugas staf di tempat kerja baru."
        },
        {
          id: "s2-c01-b",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan staf berikut, lalu pilih informasi yang tepat.",
          scenario: "Manajer toko memperkenalkan rekan kerjamu pada pagi hari.",
          prompt: "Apa peran Sato-san menurut audio?",
          audio: "こちらはてんちょうのさとうさんです。まいにちあさからみせのしごとをみています。",
          options: [
            "Kurir pengiriman barang yang datang seminggu sekali",
            "Manajer toko yang mengawasi pekerjaan toko sejak pagi setiap hari",
            "Staf paruh waktu yang baru masuk minggu depan",
            "Pelanggan tetap yang sering memesan makan siang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "店長[てんちょう] berarti manajer toko, dan 毎日[まいにち]朝[あさ]から店[みせ]の仕事[しごと]を見[み]ています berarti mengawasi pekerjaan toko sejak pagi setiap hari."
        },
        {
          id: "s2-c01-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan untuk menanyakan siapa yang bertugas di bagian tertentu.",
          scenario: "Kamu kebingungan saat ada masalah di mesin pembayaran dan ingin bertanya kepada rekan kerja.",
          prompt: "Tanyakan: \"Siapa yang menjadi penanggung jawab kasir?\"",
          accepted: [
            "れじのたんとうはだれですか",
            "レジのたんとうはだれですか",
            "レジの担当はだれですか",
            "レジの担当は誰ですか",
            "レジの たんとうは だれですか",
            "レジの 担当は だれですか",
            "レジの担当はどなたですか"
          ],
          answer: "レジの 担当[たんとう]は だれですか",
          answerRomaji: "Reji no tantou wa dare desu ka",
          explain: "Kata 担当[たんとう] berarti penanggung jawab atau staf yang menangani tugas tertentu, misalnya レジの担当[たんとう] (penanggung jawab kasir)."
        },
        {
          id: "s2-c01-d",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan staf kantor berikut, lalu pilih informasi yang tepat.",
          scenario: "Saat orientasi hari pertama, HR memperkenalkan seorang staf senior.",
          prompt: "Apa tugas Kawamura-san menurut audio?",
          audio: "こちらはじんじぶのかわむらさんです。しんじんのかたのけいやくや、かいしゃのあぷりのとうろくをたんとうしています。",
          options: [
            "Mengatur pengiriman paket logistik dari gudang",
            "Memasak makan siang untuk karyawan di kantin",
            "Memperbaiki komputer rusak di lantai tiga",
            "Mengurus kontrak staf baru dan pendaftaran aplikasi perusahaan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "人事部[じんじぶ] adalah bagian SDM/HR. 契約[けいやく] berarti kontrak, dan 会社[かいしゃ]のアプリの登録[とうろく] berarti pendaftaran aplikasi perusahaan."
        },
        {
          id: "s2-c01-e",
          type: "audio-choice",
          instruction: "Dengarkan arahan staf berikut, lalu pilih orang yang tepat untuk ditemui.",
          scenario: "Kamu datang membawa kiriman barang ke sebuah toko pada siang hari.",
          prompt: "Kepada siapa kamu harus menyerahkan urusan barang kiriman sekarang?",
          audio: "すみません、てんちょうはいまきゅうけいちゅうです。にもつのことなら、ふくてんちょうのすずきさんにおねがいします。",
          options: [
            "副店長[ふくてんちょう]の 鈴木[すずき]さん",
            "店長[てんちょう]",
            "お客[きゃく]さん",
            "配達[はいたつ]の 人[ひと]"
          ],
          optionRomajis: [
            "Fukutenchou no Suzuki-san",
            "Tenchou",
            "Okyakusan",
            "Haitatsu no hito"
          ],
          answer: 0,
          explain: "休憩中[きゅうけいちゅう] berarti sedang istirahat. Karena manajer toko sedang istirahat, urusan barang (荷物[にもつ]) diarahkan ke 副店長[ふくてんちょう]の鈴木[すずき]さん (wakil manajer)."
        }
      ]
    },
    "02": {
      candoNo: "02",
      lesson: 1,
      items: [
        {
          id: "s2-c02-a",
          type: "type-answer",
          instruction: "Tulis kalimat perkenalan diri menggunakan pola ～た ばかりです.",
          scenario: "Kamu memperkenalkan diri di depan staf toko pada hari pertamamu.",
          prompt: "Sampaikan: \"Saya baru saja datang ke Jepang minggu lalu.\"",
          accepted: [
            "せんしゅう、にほんにきたばかりです",
            "せんしゅうにほんにきたばかりです",
            "先週、日本に来たばかりです",
            "先週日本に来たばかりです",
            "せんしゅう、にほんに きた ばかりです",
            "先週、日本に 来た ばかりです"
          ],
          answer: "先週[せんしゅう]、日本[にほん]に 来[き]た ばかりです",
          answerRomaji: "Senshuu, Nihon ni kita bakari desu",
          explain: "Pola bentuk lampau た + ばかりです dipakai untuk menyatakan suatu kejadian yang baru saja berlangsung menurut pembicara."
        },
        {
          id: "s2-c02-b",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan diri staf baru berikut, lalu pilih pernyataan yang benar.",
          scenario: "Seorang rekan baru sedang memperkenalkan pengalamannya.",
          prompt: "Apa isi perkenalan tersebut?",
          audio: "くにではほてるではたらいていました。まだにほんごがじょうずではありませんが、いっしょうけんめいがんばります。",
          options: [
            "Di negara asal bekerja di sekolah dan sudah fasih bahasa Jepang",
            "Pernah tinggal di Tokyo selama sepuluh tahun tanpa bekerja",
            "Di negara asal bekerja di hotel dan akan berusaha sekuat tenaga",
            "Akan kembali ke negara asal bulan depan untuk bekerja di hotel"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "ホテルで働[はたら]いていました berarti dulu bekerja di hotel, sedangkan 一生懸命[いっしょうけんめい]がんばります berarti akan berusaha sekuat tenaga."
        },
        {
          id: "s2-c02-c",
          type: "type-answer",
          instruction: "Tulis kalimat pengalaman kerja sebelum datang ke Jepang.",
          scenario: "Di rapat perkenalan tim, kamu menceritakan durasi pengalaman kerjamu.",
          prompt: "Sampaikan: \"Saya bekerja di kafe selama dua tahun.\"",
          accepted: [
            "にねんかん、かふぇではたらいていました",
            "にねんかんかふぇではたらいていました",
            "にねんかん、カフェではたらいていました",
            "二年間、カフェで働いていました",
            "二年間カフェで働いていました",
            "2年間、カフェで働いていました",
            "2年間カフェで働いていました",
            "二年間、カフェで 働いて いました",
            "2年間、カフェで 働いて いました"
          ],
          answer: "二年間[にねんかん]、カフェで 働[はたら]いて いました",
          answerRomaji: "Ninenkan, kafe de hataraite imashita",
          explain: "Gunakan 二年間[にねんかん] (selama dua tahun) dan bentuk lampau berkelanjutan 働[はたら]いていました untuk menjelaskan pengalaman kerja sebelumnya."
        },
        {
          id: "s2-c02-d",
          type: "audio-choice",
          instruction: "Dengarkan perkenalan diri staf baru tentang hobinya berikut.",
          scenario: "Rekan baru membagikan hobinya di akhir sesi perkenalan.",
          prompt: "Apa hobi yang disebutkan dalam audio?",
          audio: "しゅみはえすえぬえすでりょうりのどうがをとることです。しゅうまつは、あたらしいれしぴをためしています。",
          options: [
            "Berolahraga lari pagi dan menonton konser",
            "Merekam video memasak untuk SNS dan mencoba resep baru",
            "Mengumpulkan prangko dan bermain gim daring",
            "Melukis pemandangan alam di taman kota"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "料理[りょうり]の動画[どうが]を撮[と]ること berarti merekam video memasak, dan 新[あたら]しいレシピを試[ため]しています berarti mencoba resep baru."
        },
        {
          id: "s2-c02-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan rekan kerjamu, lalu pilih respons yang paling tepat.",
          scenario: "Di minggu keduamu bekerja di Jepang, seorang senior menyapa saat istirahat.",
          prompt: "Respons mana yang paling sesuai untuk menjawab pertanyaan tersebut?",
          audio: "にほんのせいかつには、もうなれましたか。",
          options: [
            "はい、わたしは 25歳[にじゅうごさい]です。",
            "いいえ、お 先[さき]に 失礼[しつれい]します。",
            "まだ 少[すこ]し 緊張[きんちょう]して いますが、だんだん 慣[な]れて きました。",
            "すみません、駅[えき]は どこですか。"
          ],
          optionRomajis: [
            "Hai, watashi wa nijuugosai desu.",
            "Iie, osaki ni shitsurei shimasu.",
            "Mada sukoshi kinchou shite imasu ga, dandan narete kimashita.",
            "Sumimasen, eki wa doko desu ka."
          ],
          answer: 2,
          explain: "Pertanyaan 慣[な]れましたか menanyakan apakah sudah terbiasa dengan kehidupan di Jepang. Jawaban naturalnya adalah だんだん慣[な]れてきました (lama-lama sudah mulai terbiasa)."
        }
      ]
    },
    "03": {
      candoNo: "03",
      lesson: 1,
      items: [
        {
          id: "s2-c03-a",
          type: "type-answer",
          instruction: "Tulis kalimat singkat untuk menggambarkan kota asalmu.",
          scenario: "Rekan kerja bertanya seperti apa kota asalmu.",
          prompt: "Sampaikan: \"Ini adalah kota yang sangat besar.\"",
          accepted: [
            "とてもおおきいまちです",
            "とても大きい町です",
            "とても おおきい まちです",
            "とても 大きい 町です",
            "おおきいまちです",
            "大きい町です"
          ],
          answer: "とても 大[おお]きい 町[まち]です",
          answerRomaji: "Totemo ookii machi desu",
          explain: "Kata 町[まち] berarti kota/wilayah tempat tinggal. Tambahkan kata sifat seperti 大[おお]きい untuk mendeskripsikannya secara singkat."
        },
        {
          id: "s2-c03-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita rekanmu tentang kampung halamannya.",
          scenario: "Saat istirahat makan siang, rekanmu menceritakan tempat asalnya.",
          prompt: "Seperti apa kampung halaman rekanmu?",
          audio: "わたしのしゅっしんちは、うみのちかくにあるしずかなまちです。",
          options: [
            "Kota yang tenang dan berada di dekat laut",
            "Kota besar yang ramai di tengah pegunungan",
            "Desa dingin yang selalu turun salju setiap musim",
            "Kota industri yang jauh dari pantai"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "出身地[しゅっしんち] artinya kampung halaman. 海[うみ]の近[ちか]くにある静[しず]かな町[まち] berarti kota tenang yang terletak di dekat laut."
        },
        {
          id: "s2-c03-c",
          type: "type-answer",
          instruction: "Tulis kalimat singkat tentang hal terkenal dari kampung halamanmu.",
          scenario: "Rekan kerja bertanya apa ciri khas atau produk terkenal dari kotamu.",
          prompt: "Sampaikan: \"Kota saya terkenal dengan kopinya.\"",
          accepted: [
            "わたしのまちはこーひーでゆうめいです",
            "わたしのまちはコーヒーでゆうめいです",
            "わたしの町はコーヒーで有名です",
            "私の町はコーヒーで有名です",
            "わたしの まちは コーヒーで ゆうめいです",
            "わたしの 町は コーヒーで 有名です",
            "私の町はコーヒーが有名です"
          ],
          answer: "わたしの 町[まち]は コーヒーで 有名[ゆうめい]です",
          answerRomaji: "Watashi no machi wa koohii de yuumei desu",
          explain: "Gunakan pola [tempat] は [hal/produk] で有名[ゆうめい]です untuk memperkenalkan hal yang membuat kampung halamanmu terkenal."
        },
        {
          id: "s2-c03-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan seorang teman mengenai iklim dan buah di negara asalnya.",
          scenario: "Saat makan siang, temanmu bercerita tentang tempat asalnya di luar Jepang.",
          prompt: "Apa informasi yang sesuai dengan audio?",
          audio: "わたしのくにはいちねんじゅうあたたかくて、くだものがとてもやすいです。とくにまんごーがにんきです。",
          options: [
            "Musim dingin berlangsung enam bulan dan buah sulit dicari",
            "Harga buah sangat mahal sehingga jarang dimakan warga",
            "Hanya buah apel yang populer sepanjang tahun",
            "Hangat sepanjang tahun, buah murah, dan mangga sangat populer"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "一年中[いちねんじゅう]暖[あたた]かくて berarti hangat sepanjang tahun, dan 果物[くだもの]がとても安[やす]いです berarti buah-buahan sangat murah."
        },
        {
          id: "s2-c03-e",
          type: "audio-choice",
          instruction: "Dengarkan cerita tentang perkembangan kampung halaman berikut.",
          scenario: "Seorang rekan menceritakan kabar terbaru dari daerah asalnya.",
          prompt: "Perubahan apa yang terjadi belakangan ini di kota tersebut?",
          audio: "ふるさとはおんせんやふるいまちなみがのこっていて、さいきんはがいこくのかんこうきゃくもふえています。",
          options: [
            "Wisatawan asing belakangan ini semakin bertambah",
            "Pemandian air panasnya sudah ditutup semua",
            "Bangunan tua diruntuhkan untuk membangun bandara",
            "Penduduknya sudah pindah seluruhnya ke Tokyo"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "古[ふる]い町並[まちな]み berarti deretan bangunan kota tua. 外国[がいこく]の観光客[かんこうきゃく]も増[ふ]えています berarti wisatawan asing juga semakin bertambah."
        }
      ]
    },
    "04": {
      candoNo: "04",
      lesson: 1,
      items: [
        {
          id: "s2-c04-a",
          type: "type-answer",
          instruction: "Tulis kalimat perkenalan singkat untuk komunitas SNS.",
          scenario: "Kamu baru bergabung ke grup komunitas hobi di media sosial.",
          prompt: "Sampaikan: \"Saya ingin berteman dengan berbagai macam orang.\"",
          accepted: [
            "いろいろなひととともだちになりたいです",
            "いろいろな人と友達になりたいです",
            "いろいろな ひとと ともだちに なりたいです",
            "いろいろな 人と 友達に なりたいです"
          ],
          answer: "いろいろな 人[ひと]と 友達[ともだち]に なりたいです",
          answerRomaji: "Iroiro na hito to tomodachi ni naritai desu",
          explain: "Pola ～になりたいです menyatakan keinginan menjadi sesuatu atau menjalin hubungan, sangat umum dipakai saat berkenalan di SNS."
        },
        {
          id: "s2-c04-b",
          type: "audio-choice",
          instruction: "Dengarkan isi postingan SNS berikut, lalu pilih informasi yang sesuai.",
          scenario: "Kamu membaca perkenalan anggota baru di grup komunitas daerah.",
          prompt: "Apa hobi yang disebutkan dalam postingan?",
          audio: "にほんにすんでさんかげつになります。りょうりとしゃしんがすきです。よろしくおねがいします。",
          options: [
            "Memasak dan fotografi",
            "Bermain tenis dan mendengarkan musik",
            "Membaca komik dan berkebun",
            "Berenang dan menonton film"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "料理[りょうり]と写真[しゃしん]が好[す]きです berarti menyukai memasak dan fotografi. 3か月[さんかげつ] menyatakan lama tinggal di Jepang."
        },
        {
          id: "s2-c04-c",
          type: "type-answer",
          instruction: "Tulis kalimat penutup sopan untuk perkenalan di grup SNS.",
          scenario: "Kamu selesai menulis profil singkatmu di komunitas hobi online.",
          prompt: "Tulis: \"Mohon bantuannya (salam kenal) semuanya.\"",
          accepted: [
            "みなさん、よろしくおねがいします",
            "みなさんよろしくおねがいします",
            "皆さん、よろしくお願いします",
            "皆さんよろしくお願いします",
            "みなさん、よろしく おねがいします",
            "みなさん、よろしくお願いします",
            "皆さん、よろしく お願いします"
          ],
          answer: "みなさん、よろしく お 願[ねが]いします",
          answerRomaji: "Mina-san, yoroshiku onegai shimasu",
          explain: "Ungkapan みなさん、よろしくお願[ねが]いします sangat umum menutup postingan perkenalan diri di grup komunitas SNS Jepang."
        },
        {
          id: "s2-c04-d",
          type: "audio-choice",
          instruction: "Dengarkan isi unggahan perkenalan di komunitas olahraga berikut.",
          scenario: "Kamu mengecek pesan dari anggota baru di grup komunitas daerah.",
          prompt: "Apa yang disampaikan oleh penulis unggahan?",
          audio: "しゅうまつにばどみんとんをするぐるーぷにさんかしました。しょしんしゃですが、いっしょにたのしみたいです。",
          options: [
            "Ia adalah pelatih profesional yang membuka les berbayar",
            "Ia ingin menjual raket bulu tangkis bekas miliknya",
            "Ia baru bergabung di grup bulu tangkis akhir pekan meski masih pemula",
            "Ia mencari teman untuk berenang setiap hari Selasa malam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "参加[さんか]しました berarti ikut bergabung, dan 初心者[しょしんしゃ] berarti pemula. いっしょに楽[たの]しみたいです berarti ingin menikmati/bersenang-senang bersama."
        },
        {
          id: "s2-c04-e",
          type: "audio-choice",
          instruction: "Dengarkan komentar seorang anggota di postingan SNS-mu, lalu pilih balasan yang tepat.",
          scenario: "Seseorang meninggalkan komentar ramah setelah membaca profil hobimu.",
          prompt: "Balasan mana yang paling alami untuk komentar tersebut?",
          audio: "プロフィールをみました！わたしもかふぇめぐりがすきです。",
          options: [
            "いいえ、かばんは 持[も]って いません。",
            "うれしいです！おすすめの 店[みせ]が あったら 教[おし]えて ください。",
            "すみません、今[いま]は 病院[びょういん]に います。",
            "電車[でんしゃ]が 10分[じゅっぷん] 遅[おく]れて います。"
          ],
          optionRomajis: [
            "Iie, kaban wa motte imasen.",
            "Ureshii desu! Osusume no mise ga attara oshiete kudasai.",
            "Sumimasen, ima wa byouin ni imasu.",
            "Densha ga juppun okurete imasu."
          ],
          answer: 1,
          explain: "カフェ巡[めぐ]り berarti berkeliling mengunjungi kafe. Membalas dengan うれしいです dan meminta rekomendasi toko (おすすめのお店[みせ]) sangat ramah dan alami di SNS."
        }
      ]
    },

    // ── Bab 2 (Can-do 05–08) ─────────────────────────────────────────────────
    "05": {
      candoNo: "05",
      lesson: 2,
      items: [
        {
          id: "s2-c05-a",
          type: "type-answer",
          instruction: "Tulis ciri fisik seseorang untuk membantu temanmu mengenalinya.",
          scenario: "Temanmu bertanya yang mana orang yang sedang kalian cari di lobi.",
          prompt: "Sampaikan: \"Orang yang memakai kacamata.\"",
          accepted: [
            "めがねをかけているひとです",
            "眼鏡をかけている人です",
            "メガネをかけているひとです",
            "メガネをかけている人です",
            "めがねを かけて いる ひとです",
            "眼鏡を かけて いる 人です"
          ],
          answer: "眼鏡[めがね]を かけて いる 人[ひと]です",
          answerRomaji: "Megane o kakete iru hito desu",
          explain: "Untuk kacamata gunakan kata kerja かける dalam bentuk sedang dipakai: 眼鏡[めがね]をかけています → 眼鏡[めがね]をかけている人[ひと]."
        },
        {
          id: "s2-c05-b",
          type: "audio-choice",
          instruction: "Dengarkan ciri orang yang sedang dicari, lalu pilih deskripsi yang cocok.",
          scenario: "Seseorang di ruang tunggu menjelaskan siapa petugas yang harus kamu temui.",
          prompt: "Yang mana orang yang dimaksud?",
          audio: "あそこでくろいしゃつをきて、おおきいかばんをもっているひとです。",
          options: [
            "Orang yang memakai kemeja putih dan membawa payung panjang",
            "Orang yang memakai jaket merah dan topi hitam",
            "Orang yang memakai kemeja hitam dan membawa tas besar",
            "Orang yang duduk di kursi sambil membaca koran"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "黒[くろ]いシャツを着[き]て berarti memakai kemeja hitam, dan 大[おお]きいかばんを持[も]っている berarti sedang membawa tas besar."
        },
        {
          id: "s2-c05-c",
          type: "type-answer",
          instruction: "Tulis ciri pakaian yang sedang kamu pakai agar mudah ditemukan.",
          scenario: "Kamu mengirim pesan singkat kepada teman yang sedang mencarimu di depan stasiun.",
          prompt: "Sampaikan: \"Saya sedang memakai topi putih.\"",
          accepted: [
            "しろいぼうしをかぶっています",
            "白い帽子をかぶっています",
            "しろい ぼうしを かぶって います",
            "白い 帽子を かぶって います",
            "しろいぼうしをかぶってます",
            "白い帽子をかぶってます"
          ],
          answer: "白[しろ]い 帽子[ぼうし]を かぶって います",
          answerRomaji: "Shiroi boushi o kabutte imasu",
          explain: "Untuk topi gunakan kata kerja かぶる (bukan 着[き]る atau はく): 帽子[ぼうし]をかぶっています berarti sedang memakai topi."
        },
        {
          id: "s2-c05-d",
          type: "audio-choice",
          instruction: "Dengarkan ciri anggota keluarga yang sedang dicari di keramaian.",
          scenario: "Temanmu menunjukkan arah di mana kakaknya sedang menunggu.",
          prompt: "Yang mana kakak laki-laki temanmu?",
          audio: "みどりいろのじゃけっとをきて、すまほをみながらたっているひとが、わたしのあにです。",
          options: [
            "Orang yang memakai jaket hijau dan berdiri sambil melihat ponsel pintar",
            "Orang yang memakai jaket biru dan duduk di bangku panjang",
            "Orang yang memakai jas hitam dan berbicara di telepon umum",
            "Orang yang membawa koper merah dan berlari ke pintu keluar"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "緑色[みどりいろ]のジャケットを着[き]て berarti memakai jaket warna hijau, dan スマホを見[み]ながら立[た]っている berarti berdiri sambil melihat ponsel pintar."
        },
        {
          id: "s2-c05-e",
          type: "audio-choice",
          instruction: "Dengarkan percakapan telepon untuk memastikan identitas orang di tempat janjian.",
          scenario: "Kamu bertanya apakah orang yang mengenakan mantel biru itu adalah kenalanmu.",
          prompt: "Ciri mana yang cocok dengan lawan bicaramu yang sebenarnya?",
          audio: "あおいこーとのひとですか。――いいえ、そのひとはわたしではありません。わたしはながいかみをむすんでいて、ちゃいろのばっぐをもっています。",
          options: [
            "青[あお]い コートを 着[き]ている 人[ひと]",
            "短[みじか]い 髪[かみ]の 人[ひと]",
            "赤[あか]い かばんを 持[も]っている 人[ひと]",
            "長[なが]い 髪[かみ]を 結[むす]んでいて、茶色[ちゃいろ]の バッグを 持[も]っている 人[ひと]"
          ],
          optionRomajis: [
            "Aoi kooto o kite iru hito",
            "Mijikai kami no hito",
            "Akai kaban o motte iru hito",
            "Nagai kami o musunde ite, chairo no baggu o motte iru hito"
          ],
          answer: 3,
          explain: "長[なが]い髪[かみ]を結[むす]んでいて berarti mengikat rambut panjang, dan 茶色[ちゃいろ]のバッグを持[も]っています berarti membawa tas warna cokelat."
        }
      ]
    },
    "06": {
      candoNo: "06",
      lesson: 2,
      items: [
        {
          id: "s2-c06-a",
          type: "type-answer",
          instruction: "Tulis komentar mengenai kesan sifat seseorang menggunakan ～そう.",
          scenario: "Kamu melihat foto rekan kerja baru dan menceritakan kesanmu kepada teman.",
          prompt: "Sampaikan: \"Tampak seperti orang yang rajin/serius, ya.\"",
          accepted: [
            "まじめそうなひとですね",
            "まじめそうな人ですね",
            "まじめそうなひとです",
            "まじめそうな人です",
            "まじめそうな ひとですね",
            "まじめそうな 人ですね"
          ],
          answer: "まじめそうな 人[ひと]ですね",
          answerRomaji: "Majimesou na hito desu ne",
          explain: "Tempelkan ～そうな pada batang kata sifat な untuk menyatakan kesan 'tampak seperti...'. Contoh: まじめ → まじめそうな人[ひと]."
        },
        {
          id: "s2-c06-b",
          type: "audio-choice",
          instruction: "Dengarkan deskripsi tentang atasan baru berikut.",
          scenario: "Rekanmu menceritakan kesan tentang kepala bagian yang sedang tidak ada di tempat.",
          prompt: "Bagaimana kesan terhadap kepala bagian baru itu?",
          audio: "あたらしいぶちょうは、いつもにこにこしていて、とてもやさしそうなひとです。",
          options: [
            "Terlihat tegas dan jarang tersenyum",
            "Selalu tersenyum dan tampak sangat baik hati",
            "Terlihat sibuk dan sering datang terlambat",
            "Pendiam dan sulit diajak berbicara"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "にこにこして berarti tersenyum ramah, dan やさしそうな人[ひと] berarti orang yang tampak baik hati."
        },
        {
          id: "s2-c06-c",
          type: "type-answer",
          instruction: "Tulis informasi tentang sifat seseorang berdasarkan cerita orang lain.",
          scenario: "Rekanmu bertanya seperti apa staf baru yang belum pernah kamu temui secara langsung.",
          prompt: "Sampaikan: \"Katanya dia orang yang ceria.\"",
          accepted: [
            "あかるいひとだそうです",
            "明るい人だそうです",
            "あかるい ひとだ そうです",
            "明るい 人だ そうです",
            "あかるいひとらしいです",
            "明るい人らしいです"
          ],
          answer: "明[あか]るい 人[ひと]だ そうです",
          answerRomaji: "Akarui hito da sou desu",
          explain: "Gunakan pola bentuk biasa + そうです untuk menyampaikan kabar atau sifat yang kamu dengar dari orang lain (berbeda dari ～そう yang berarti kesan visual)."
        },
        {
          id: "s2-c06-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita tentang rekan kerja di departemen sebelah.",
          scenario: "Seorang senior membagikan pengalamannya bekerja bersama Yamada-san.",
          prompt: "Bagaimana sifat sebenarnya Yamada-san?",
          audio: "となりのぶしょのやまださんは、いつもきびしそうにみえますが、ほんとうはとてもしんせつです。",
          options: [
            "Selalu marah dan menolak membantu rekan baru",
            "Pendiam dan sering lupa janji rapat",
            "Tampak tegas dari luar, tetapi sebenarnya sangat ramah",
            "Sering bercanda sehingga sulit diandalkan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "厳[きび]しそうに見[み]えますが berarti kelihatannya tegas, tetapi 本当[ほんとう]はとても親切[しんせつ]です berarti sebenarnya sangat baik hati/ramah."
        },
        {
          id: "s2-c06-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan rekanmu, lalu pilih jawaban yang menggambarkan sifat seseorang.",
          scenario: "Seorang rekan baru menanyakan tentang Takahashi-san yang sedang cuti hari ini.",
          prompt: "Jawaban mana yang paling tepat untuk menjelaskan Takahashi-san?",
          audio: "たかはしさんって、どんなひとですか。",
          options: [
            "あした、駅[えき]の 前[まえ]で 会[あ]います。",
            "とても 静[しず]かで、仕事[しごと]が 早[はや]い 人[ひと]ですよ。",
            "はい、コーヒーを ひとつ お 願[ねが]いします。",
            "すみません、よく 買[か]い 物[もの]を します。"
          ],
          optionRomajis: [
            "Ashita, eki no mae de aimasu.",
            "Totemo shizuka de, shigoto ga hayai hito desu yo.",
            "Hai, koohii o hitotsu onegai shimasu.",
            "Sumimasen, yoku kaimono o shimasu."
          ],
          answer: 1,
          explain: "Pertanyaan どんな人[ひと]ですか menanyakan kepribadian atau karakter seseorang. Menjawab 静[しず]かで仕事[しごと]が早[はや]い人[ひと] menjelaskan sifat dan cara kerjanya."
        }
      ]
    },
    "07": {
      candoNo: "07",
      lesson: 2,
      items: [
        {
          id: "s2-c07-a",
          type: "type-answer",
          instruction: "Tulis alasan sederhana mengapa kamu menyukai seorang tokoh terkenal.",
          scenario: "Temanmu bertanya mengapa kamu menyukai penyanyi favoritmu.",
          prompt: "Sampaikan: \"Karena suaranya bagus, saya suka.\"",
          accepted: [
            "こえがいいので、すきです",
            "こえがいいのですきです",
            "声がいいので、好きです",
            "声がいいので好きです",
            "こえが いいので、すきです",
            "声が いいので、好きです"
          ],
          answer: "声[こえ]が いいので、好[す]きです",
          answerRomaji: "Koe ga ii node, suki desu",
          explain: "Pola ～ので menyatakan alasan dengan nuansa halus. 声[こえ]がいいので berarti 'karena suaranya bagus'."
        },
        {
          id: "s2-c07-b",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut tentang awal mula menyukai seorang aktor.",
          scenario: "Seorang teman menceritakan siapa aktor favoritnya dan awal mula menyukainya.",
          prompt: "Apa awal mula pembicara menyukai aktor tersebut?",
          audio: "ともだちにえいがをしょうかいしてもらって、それからずっとこのはいゆうがすきです。",
          options: [
            "Pernah bertemu langsung di bandara",
            "Melihat iklannya di stasiun setiap pagi",
            "Menonton dramanya bersama keluarga saat kecil",
            "Diperkenalkan sebuah film oleh teman"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "紹介[しょうかい]してもらって berarti diperkenalkan oleh teman (menerima kebaikan dari teman). それからずっと berarti sejak saat itu terus-menerus."
        },
        {
          id: "s2-c07-c",
          type: "type-answer",
          instruction: "Tulis alasan kamu mengagumi seorang tokoh favorit.",
          scenario: "Temanmu bertanya mengapa kamu selalu mendukung atlet tersebut.",
          prompt: "Sampaikan: \"Karena selalu berusaha sekuat tenaga, saya menyukainya.\"",
          accepted: [
            "いつもいっしょうけんめいがんばるので、すきです",
            "いつもいっしょうけんめいがんばるのですきです",
            "いつも一生懸命がんばるので、好きです",
            "いつも一生懸命がんばるので好きです",
            "いつも いっしょうけんめい がんばるので、すきです",
            "いつも 一生懸命 がんばるので、好きです",
            "いつも一生懸命頑張るので、好きです"
          ],
          answer: "いつも 一生懸命[いっしょうけんめい] がんばるので、好[す]きです",
          answerRomaji: "Itsumo isshoukenmei ganbaru node, suki desu",
          explain: "Pola bentuk kamus + ので menyatakan alasan secara halus dan natural: 一生懸命[いっしょうけんめい]がんばるので berarti karena selalu berusaha sekuat tenaga."
        },
        {
          id: "s2-c07-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita berikut tentang awal mula menggemari seorang musisi.",
          scenario: "Rekanmu bercerita tentang pianis yang sering ia dengarkan.",
          prompt: "Bagaimana awal mula pembicara menyukai pianis tersebut?",
          audio: "えすえぬえすでみじかいどうがをみて、このぴあにすとのことがすきになりました。えんそうがとてもうつくしいです。",
          options: [
            "Diajak menonton konser gratis di balai kota",
            "Membeli CD bekas di toko buku dekat rumah",
            "Satu kelas dengan pianis tersebut saat sekolah",
            "Menonton video pendeknya di SNS dan terpukau oleh permainannya"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "短[みじか]い動画[どうが]を見[み]て berarti menonton video pendek, dan 演奏[えんそう]がとても美[うつく]しい berarti permainan musiknya sangat indah."
        },
        {
          id: "s2-c07-e",
          type: "audio-choice",
          instruction: "Dengarkan tanya jawab mengenai komikus favorit berikut.",
          scenario: "Dua orang teman sedang membicarakan buku komik yang mereka suka.",
          prompt: "Apa dua alasan pembicara menyukai komikus tersebut?",
          audio: "どうしてそのまんがかがすきなんですか。――はなしがおもしろいし、えもとてもやさしいからです。",
          options: [
            "Ceritanya menarik dan gambarnya sangat lembut",
            "Bukunya murah dan selalu tersedia di minimarket",
            "Pengarangnya berasal dari kota yang sama dengannya",
            "Adaptasi filmnya tayang setiap akhir pekan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "Pola ～し、～からです digunakan untuk menyebutkan lebih dari satu alasan: 話[はなし]がおもしろい (ceritanya menarik) dan 絵[え]もとてもやさしい (gambarnya juga sangat lembut)."
        }
      ]
    },
    "08": {
      candoNo: "08",
      lesson: 2,
      items: [
        {
          id: "s2-c08-a",
          type: "type-answer",
          instruction: "Baca kutipan artikel wawancara singkat, lalu jawab sesuai teks.",
          scenario: "Wawancara Yamada-san — Q: 休[やす]みの 日[ひ]は 何[なに]を して いますか。 A: 山[やま]に 登[のぼ]ったり、写真[しゃしん]を 撮[と]ったり して います。",
          prompt: "Tulis kegiatan \"memotret foto\" persis seperti bentuk kamus di dalam kutipan.",
          accepted: [
            "しゃしんをとる",
            "写真を撮る",
            "しゃしんを とる",
            "写真を 撮る",
            "しゃしんをとります",
            "写真を撮ります"
          ],
          answer: "写真[しゃしん]を 撮[と]る",
          answerRomaji: "Shashin o toru",
          explain: "Dari pola ～たり ～たりしています, kita dapat mengambil kegiatan intinya: 山[やま]に登[のぼ]る (mendaki gunung) dan 写真[しゃしん]を撮[と]る (memotret foto)."
        },
        {
          id: "s2-c08-b",
          type: "audio-choice",
          instruction: "Dengarkan cuplikan wawancara berikut, lalu pilih pernyataan yang benar.",
          scenario: "Sebuah artikel audio memperkenalkan seorang perajin roti muda.",
          prompt: "Apa yang dilakukan orang tersebut setelah selesai bekerja?",
          audio: "いまはまちのぱんやではたらいています。しごとがおわったあと、いつもぱんづくりをべんきょうしています。",
          options: [
            "Berjalan-jalan di taman dekat stasiun",
            "Selalu belajar membuat roti",
            "Mengajar kelas bahasa di sekolah malam",
            "Menonton televisi sampai larut malam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "仕事[しごと]が終[お]わったあと berarti setelah pekerjaan selesai, dan パン作[づく]りを勉強[べんきょう]しています berarti belajar membuat roti."
        },
        {
          id: "s2-c08-c",
          type: "type-answer",
          instruction: "Baca kutipan wawancara singkat berikut, lalu salin frasa kunci yang diminta.",
          scenario: "Wawancara desainer aplikasi — Q: 毎日[まいにち] 大切[たいせつ]に して いる ことは 何[なに]ですか。 A: だれでも 簡単[かんたん]に 使[つか]える デザインを 考[かんが]える ことです。",
          prompt: "Tulis frasa bahasa Jepang yang berarti \"desain yang mudah digunakan siapa saja\" sesuai kutipan.",
          accepted: [
            "だれでもかんたんにつかえるでざいん",
            "だれでもかんたんにつかえるデザイン",
            "だれでも簡単に使えるデザイン",
            "誰でも簡単に使えるデザイン",
            "だれでも かんたんに つかえる デザイン",
            "だれでも 簡単に 使える デザイン"
          ],
          answer: "だれでも 簡単[かんたん]に 使[つか]える デザイン",
          answerRomaji: "Dare demo kantan ni tsukaeru dezain",
          explain: "Frasa だれでも簡単[かんたん]に使[つか]えるデザイン menunjukkan fokus desain aplikasi yang ramah pengguna bagi siapa pun."
        },
        {
          id: "s2-c08-d",
          type: "audio-choice",
          instruction: "Dengarkan cuplikan wawancara dengan pemilik kafe berikut.",
          scenario: "Sebuah siniar lokal mewawancarai pemilik kafe modern di Tokyo.",
          prompt: "Perubahan apa yang dilakukan pemilik kafe karena pelanggan asing bertambah?",
          audio: "かふぇのおーなーにききました。がいこくのおきゃくさまがふえたので、きゅーあーるこーどでたげんごめにゅーをじゅんびしました。",
          options: [
            "Menutup kafe pada hari Sabtu dan Minggu",
            "Menyiapkan menu multibahasa melalui kode QR",
            "Menghapus seluruh menu makanan manis",
            "Mewajibkan pelanggan memesan lewat telepon"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "多言語[たげんご]メニュー berarti menu multibahasa. QRコードで準備[じゅんび]しました berarti menyiapkannya dalam bentuk kode QR."
        },
        {
          id: "s2-c08-e",
          type: "audio-choice",
          instruction: "Dengarkan bagian akhir wawancara seorang ilustrator berikut.",
          scenario: "Pembawa acara bertanya tentang impian sang narasumber.",
          prompt: "Apa impian masa depan tokoh dalam wawancara tersebut?",
          audio: "しょうらいのゆめは、ちいさいこどもたちに、えほんのつくりかたをおしえることだそうです。",
          options: [
            "自分[じぶん]の パン屋[や]を 開[ひら]く こと",
            "海外[かいがい]で 映画[えいが]を 撮[と]る こと",
            "小[ちい]さい 子[こ]どもたちに 絵本[えほん]の 作[つく]り方[かた]を 教[おし]える こと",
            "駅[えき]の 近[ちか]くで ホテルを 始[はじ]める こと"
          ],
          optionRomajis: [
            "Jibun no panya o hiraku koto",
            "Kaigai de eiga o toru koto",
            "Chiisai kodomotachi ni ehon no tsukurikata o oshieru koto",
            "Eki no chikaku de hoteru o hajimeru koto"
          ],
          answer: 2,
          explain: "将来[しょうらい]の夢[ゆめ] berarti impian masa depan, dan 絵本[えほん]の作[つく]り方[かた]を教[おし]えること berarti mengajari cara membuat buku bergambar."
        }
      ]
    },

    // ── Bab 3 (Can-do 09–13) ─────────────────────────────────────────────────
    "09": {
      candoNo: "09",
      lesson: 3,
      items: [
        {
          id: "s2-c09-a",
          type: "type-answer",
          instruction: "Baca catatan menu berikut, lalu tulis layanan gratis yang tersedia.",
          scenario: "Menu: お刺身[さしみ] 定食[ていしょく] 980円[きゅうひゃくはちじゅうえん]（ごはん おかわり 無料[むりょう]）",
          prompt: "Tulis dalam bahasa Jepang keterangan layanan \"tambah nasi gratis\" dari menu.",
          accepted: [
            "ごはんおかわりむりょう",
            "ごはんおかわり無料",
            "ごはん おかわり むりょう",
            "ごはん おかわり 無料",
            "ご飯おかわり無料",
            "おかわりむりょう",
            "おかわり無料"
          ],
          answer: "ごはん おかわり 無料[むりょう]",
          answerRomaji: "Gohan okawari muryou",
          explain: "おかわり berarti tambah porsi, dan 無料[むりょう] berarti gratis (tidak dipungut biaya tambahan)."
        },
        {
          id: "s2-c09-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan menu dari staf restoran berikut.",
          scenario: "Staf menjelaskan paket makan siang populer.",
          prompt: "Berapa harga karaage teishoku dan layanan apa yang sudah termasuk?",
          audio: "からあげていしょくははっぴゃくごじゅうえんで、どりんくばーがついています。",
          options: [
            "850 yen dan sudah termasuk drink bar",
            "580 yen dan sudah termasuk es krim",
            "950 yen dan belum termasuk nasi",
            "750 yen dan sudah termasuk sup miso gratis"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "850円[はっぴゃくごじゅうえん] adalah 850 yen, dan ドリンクバーがついています berarti sudah termasuk fasilitas drink bar."
        },
        {
          id: "s2-c09-c",
          type: "type-answer",
          instruction: "Baca catatan menu digital berikut, lalu tulis istilah yang diminta.",
          scenario: "Menu: 日替[ひが]わり パスタ セット 1,200円[せんにひゃくえん]（税込[ぜいこみ]・サラダ 付[つ]き）",
          prompt: "Tulis istilah bahasa Jepang pada menu yang berarti \"sudah termasuk pajak\".",
          accepted: [
            "ぜいこみ",
            "税込",
            "税込み",
            "ぜいこみです",
            "税込です"
          ],
          answer: "税込[ぜいこみ]",
          answerRomaji: "Zeikomi",
          explain: "税込[ぜいこみ] berarti harga sudah termasuk pajak konsumsi, sedangkan 税抜[ぜいぬき] berarti harga belum termasuk pajak."
        },
        {
          id: "s2-c09-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan cara memesan dan harga menu berikut.",
          scenario: "Staf restoran menjelaskan sistem pemesanan baru di meja makan.",
          prompt: "Apa informasi yang tepat sesuai audio?",
          audio: "このめにゅーは、すまほできゅーあーるこーどをよみこんでちゅうもんできます。ごはんのおおもりはぷらすひゃくえんです。",
          options: [
            "Hanya bisa memesan lewat kertas formulir dan nasi besar gratis",
            "Tidak menerima pesanan nasi porsi besar pada jam makan siang",
            "Harus memesan langsung di dapur dan membayar 100 yen untuk air putih",
            "Bisa memesan lewat kode QR di ponsel dan nasi porsi besar tambah 100 yen"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "QRコードを読[よ]み込[こ]んで注文[ちゅうもん] berarti memindai kode QR untuk memesan, dan 大盛[おおも]りはプラス100円[ひゃくえん] berarti porsi besar dikenai tambahan 100 yen."
        },
        {
          id: "s2-c09-e",
          type: "audio-choice",
          instruction: "Dengarkan informasi layanan tambahan pada menu berikut.",
          scenario: "Seorang rekan membacakan keterangan kecil di bagian atas menu.",
          prompt: "Kapan layanan soup bar gratis berlaku?",
          audio: "らんちたいむは、すーぷばーがむりょうですが、でぃなーのじかんはべつりょうきんになります。",
          options: [
            "ディナーの 時間[じかん]",
            "ランチタイム",
            "朝[あさ]の 時間[じかん]",
            "一日中[いちにちじゅう]"
          ],
          optionRomajis: [
            "Dinaa no jikan",
            "Ranchitaimu",
            "Asa no jikan",
            "Ichinichijuu"
          ],
          answer: 1,
          explain: "無料[むりょう] artinya gratis dan 別料金[べつりょうきん] artinya dikenai biaya terpisah. Jadi soup bar gratis hanya saat ランチタイム (jam makan siang)."
        }
      ]
    },
    "10": {
      candoNo: "10",
      lesson: 3,
      items: [
        {
          id: "s2-c10-a",
          type: "type-answer",
          instruction: "Tulis kalimat untuk menjelaskan pantangan makanan dan alasannya.",
          scenario: "Rekan makan menawarkan udang kepadamu, tetapi kamu alergi.",
          prompt: "Sampaikan: \"Karena ada alergi, saya tidak bisa memakannya.\"",
          accepted: [
            "あれるぎーがあるので、たべられないんです",
            "アレルギーがあるので、たべられないんです",
            "アレルギーがあるので、食べられないんです",
            "アレルギーがあるので食べられないんです",
            "アレルギーが あるので、食べられないんです"
          ],
          answer: "アレルギーが あるので、食[た]べられないんです",
          answerRomaji: "Arerugii ga aru node, taberarenai n desu",
          explain: "Pola ～ので、～んです dipakai untuk menyampaikan alasan pantangan makan secara sopan dan jelas kepada rekan atau staf restoran."
        },
        {
          id: "s2-c10-b",
          type: "audio-choice",
          instruction: "Dengarkan permintaan pelanggan di restoran berikut.",
          scenario: "Seorang pelanggan memesan sushi di restoran.",
          prompt: "Apa permintaan dan alasannya?",
          audio: "すみません、わたしはからいものがにがてなので、わさびぬきでおねがいします。",
          options: [
            "Meminta tambahan kecap asin karena kurang asin",
            "Meminta tanpa wasabi karena tidak tahan makanan pedas",
            "Meminta porsi kecil karena sedang kenyang",
            "Meminta tanpa telur karena sedang diet"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "辛[から]いものが苦手[にがて] berarti kurang suka/tidak tahan makanan pedas. わさび抜[ぬ]き berarti tanpa wasabi."
        },
        {
          id: "s2-c10-c",
          type: "type-answer",
          instruction: "Tulis kalimat untuk menjelaskan pantangan makanan karena alasan agama.",
          scenario: "Rekan kerja mengajak makan siang bersama di sebuah kedai ramen.",
          prompt: "Sampaikan: \"Karena alasan agama, saya tidak makan daging babi.\"",
          accepted: [
            "しゅうきょうのりゆうで、ぶたにくをたべません",
            "しゅうきょうのりゆうでぶたにくをたべません",
            "宗教の理由で、豚肉を食べません",
            "宗教の理由で豚肉を食べません",
            "しゅうきょうのりゆうでぶたにくはたべません",
            "宗教の理由で豚肉は食べません",
            "宗教の 理由で、豚肉を 食べません"
          ],
          answer: "宗教[しゅうきょう]の 理由[りゆう]で、豚肉[ぶたにく]を 食[た]べません",
          answerRomaji: "Shuukyou no riyuu de, butaniku o tabemasen",
          explain: "Gunakan frasa 宗教[しゅうきょう]の理由[りゆう]で (karena alasan agama) diikuti pantangan makanan agar staf restoran mudah memahami kebutuhanmu."
        },
        {
          id: "s2-c10-d",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan pelanggan di toko kue berikut.",
          scenario: "Seorang tamu memeriksa daftar alergen pada kode QR sebelum membeli.",
          prompt: "Bahan apa yang ditanyakan oleh pelanggan tersebut?",
          audio: "きゅーあーるこーどのあれるげんひょうをみましたが、このけーきにたまごとぎゅうにゅうははいっていますか。",
          options: [
            "Kacang tanah dan cokelat",
            "Gula merah dan buah persik",
            "Telur dan susu sapi",
            "Udang dan kepiting"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "アレルゲン表[ひょう] berarti tabel/daftar alergen. 卵[たまご] adalah telur, dan 牛乳[ぎゅうにゅう] adalah susu sapi."
        },
        {
          id: "s2-c10-e",
          type: "audio-choice",
          instruction: "Dengarkan jawaban staf restoran mengenai bahan kuah berikut.",
          scenario: "Kamu menanyakan apakah semangkuk sup mengandung daging sapi.",
          prompt: "Apa maksud penjelasan staf tersebut?",
          audio: "おにくははいっていませんが、すーぷにぎゅうにくのえきすをつかっています。",
          options: [
            "Tidak ada potongan daging, tetapi kuahnya memakai ekstrak daging sapi",
            "Hidangan tersebut sepenuhnya memakai bahan nabati tanpa unsur hewani",
            "Daging sapi hanya ditambahkan jika pelanggan membayar biaya ekstra",
            "Supnya hanya berisi sayuran rebus, garam, dan lada"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "牛肉[ぎゅうにく]のエキス berarti ekstrak daging sapi. Meski tidak terlihat potongan daging, kuahnya tetap mengandung kaldu/ekstrak sapi."
        }
      ]
    },
    "11": {
      candoNo: "11",
      lesson: 3,
      items: [
        {
          id: "s2-c11-a",
          type: "type-answer",
          instruction: "Tulis permintaan tempat duduk kepada staf restoran.",
          scenario: "Staf restoran bertanya tempat duduk seperti apa yang kamu inginkan.",
          prompt: "Minta: \"Tolong meja bebas asap rokok (kursi dilarang merokok).\"",
          accepted: [
            "きんえんのせきをおねがいします",
            "禁煙の席をお願いします",
            "きんえんせきをおねがいします",
            "禁煙席をお願いします",
            "きんえんの せきを おねがいします",
            "禁煙の 席を お願いします",
            "禁煙席でお願いします"
          ],
          answer: "禁煙[きんえん]の 席[せき]を お 願[ねが]いします",
          answerRomaji: "Kinen no seki o onegai shimasu",
          explain: "禁煙[きんえん] berarti bebas asap rokok (lawan dari 喫煙[きつえん] area merokok). 席[せき] berarti kursi atau meja."
        },
        {
          id: "s2-c11-b",
          type: "audio-choice",
          instruction: "Dengarkan percakapan antara staf dan tamu berikut.",
          scenario: "Tamu baru tiba di pintu masuk sebuah restoran.",
          prompt: "Tempat duduk mana yang dipilih tamu?",
          audio: "おきゃくさま、たばこはおすいになりますか。――いいえ、すわないので、きんえんのせきがいいです。",
          options: [
            "禁煙[きんえん]の 席[せき]",
            "喫煙[きつえん]の 席[せき]",
            "カウンターの 席[せき]",
            "外[そと]の 席[せき]"
          ],
          optionRomajis: [
            "Kinen no seki",
            "Kitsuen no seki",
            "Kauntaa no seki",
            "Soto no seki"
          ],
          answer: 0,
          explain: "Tamu menjawab いいえ、吸[す]わないので (tidak merokok), jadi ia memilih 禁煙[きんえん]の席[せき] (kursi bebas asap rokok)."
        },
        {
          id: "s2-c11-c",
          type: "type-answer",
          instruction: "Tulis permintaan lokasi tempat duduk kepada staf kafe.",
          scenario: "Kamu masuk ke kafe bersama teman dan ingin duduk di dekat jendela.",
          prompt: "Minta dengan sopan: \"Tolong meja di dekat jendela.\"",
          accepted: [
            "まどのちかくのせきをおねがいします",
            "窓の近くの席をお願いします",
            "まどの ちかくの せきを おねがいします",
            "窓の 近くの 席を お願いします",
            "まどぎわのせきをおねがいします",
            "窓際の席をお願いします"
          ],
          answer: "窓[まど]の 近[ちか]くの 席[せき]を お 願[ねが]いします",
          answerRomaji: "Mado no chikaku no seki o onegai shimasu",
          explain: "Frasa 窓[まど]の近[ちか]くの席[せき] (atau 窓際[まどぎわ]の席[せき]) berarti meja/kursi di dekat jendela."
        },
        {
          id: "s2-c11-d",
          type: "audio-choice",
          instruction: "Dengarkan pesanan tambahan pelanggan berikut.",
          scenario: "Seorang tamu memanggil staf di tengah makan siang.",
          prompt: "Apa yang diminta pelanggan tersebut?",
          audio: "すみません、おみずをもうひとつと、りょうりのあとにほっとこーひーをおねがいできますか。",
          options: [
            "Es teh hijau dan tambahan nasi ukuran besar",
            "Tambahan satu gelas air dan kopi panas setelah makan",
            "Bon pembayaran dan kotak makanan sisa",
            "Dua gelas jus jeruk yang disajikan sekarang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "お水[みず]をもうひとつ berarti tambahan satu gelas air, dan 料理[りょうり]のあと berarti setelah hidangan utama selesai."
        },
        {
          id: "s2-c11-e",
          type: "audio-choice",
          instruction: "Dengarkan percakapan singkat di kasir kafe berikut.",
          scenario: "Kasir memastikan apakah pesanan akan dinikmati di tempat atau dibawa pulang.",
          prompt: "Apa keputusan pelanggan?",
          audio: "こちらでおめしあがりですか、それともおもちかえりですか。――えきでのみたいので、おもちかえりでおねがいします。",
          options: [
            "店[みせ]の 中[なか]で 食[た]べる",
            "注文[ちゅうもん]を キャンセルする",
            "デリバリーを 頼[たの]む",
            "お 持[も]ち 帰[かえ]り（テイクアウト）に する"
          ],
          optionRomajis: [
            "Mise no naka de taberu",
            "Chuumon o kyanseru suru",
            "Deribarii o tanomu",
            "Omochikaeri (teikuauto) ni suru"
          ],
          answer: 3,
          explain: "お持[も]ち帰[かえ]り berarti dibawa pulang (takeout). Pelanggan memilih ini karena ingin meminumnya di stasiun."
        }
      ]
    },
    "12": {
      candoNo: "12",
      lesson: 3,
      items: [
        {
          id: "s2-c12-a",
          type: "type-answer",
          instruction: "Tulis kalimat pembuka saat menelepon restoran untuk memesan meja.",
          scenario: "Staf restoran baru saja mengangkat teleponmu.",
          prompt: "Ucapkan dengan sopan: \"Saya ingin membuat reservasi...\" (gunakan ～んですけど).",
          accepted: [
            "よやくをしたいんですけど",
            "予約をしたいんですけど",
            "よやくしたいんですけど",
            "予約したいんですけど",
            "よやくを したいんですけど",
            "予約を したいんですけど",
            "予約をしたいんですが"
          ],
          answer: "予約[よやく]を したいんですけど",
          answerRomaji: "Yoyaku o shitai n desu kedo",
          explain: "Akhiran ～んですけど dipakai untuk membuka permintaan dengan lembut, terutama saat menelepon toko atau restoran."
        },
        {
          id: "s2-c12-b",
          type: "audio-choice",
          instruction: "Dengarkan detail reservasi telepon berikut, lalu pilih yang sesuai.",
          scenario: "Seorang rekan sedang menelepon restoran untuk acara makan malam tim.",
          prompt: "Kapan dan untuk berapa orang reservasi dibuat?",
          audio: "らいしゅうのきんようび、ろくじはんからよにんでよやくをおねがいします。",
          options: [
            "Hari Sabtu depan pukul 18.00 untuk 2 orang",
            "Hari Jumat depan pukul 19.30 untuk 4 orang",
            "Hari Jumat depan pukul 18.30 untuk 4 orang",
            "Hari Senin depan pukul 18.30 untuk 5 orang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "来週[らいしゅう]の金曜日[きんようび] adalah Jumat depan, 6時半[ろくじはん] adalah pukul 18.30 (6.30 malam), dan 4人[よにん] adalah 4 orang."
        },
        {
          id: "s2-c12-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan telepon untuk menanyakan ketersediaan ruang pribadi.",
          scenario: "Kamu menelepon restoran untuk memesan acara makan malam bersama lima rekan kerjamu.",
          prompt: "Tanyakan: \"Apakah ada ruang pribadi untuk enam orang?\"",
          accepted: [
            "ろくにんのこしつはありますか",
            "六人の個室はありますか",
            "6人の個室はありますか",
            "ろくにんの こしつは ありますか",
            "六人の 個室は ありますか",
            "6人の 個室は ありますか"
          ],
          answer: "六人[ろくにん]の 個室[こしつ]は ありますか",
          answerRomaji: "Rokunin no koshitsu wa arimasu ka",
          explain: "個室[こしつ] berarti ruang makan pribadi/terpisah, sangat sering ditanyakan saat mereservasi restoran untuk rombongan."
        },
        {
          id: "s2-c12-d",
          type: "audio-choice",
          instruction: "Dengarkan percakapan reservasi telepon berikut, lalu pilih waktu yang tersedia.",
          scenario: "Seseorang mencoba memesan meja untuk besok malam pukul 19.00.",
          prompt: "Jam berapa meja tersedia menurut jawaban staf?",
          audio: "もしもし、あしたのよるしちじから、さんにんでよやくをおねがいできますか。――もうしわけございません、しちじはまんせきです。しちじはんならあいていますが、いかがですか。",
          options: [
            "Besok malam pukul 19.30",
            "Besok malam pukul 19.00",
            "Besok malam pukul 20.30",
            "Lusa malam pukul 19.30"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "満席[まんせき] artinya penuh. Staf menawarkan 7時半[しちじはん]なら空[あ]いています (kalau pukul 19.30 tersedia)."
        },
        {
          id: "s2-c12-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan staf restoran di telepon, lalu pilih jawaban yang tepat.",
          scenario: "Setelah jam dan jumlah orang disepakati, staf menanyakan satu informasi terakhir.",
          prompt: "Respons mana yang paling tepat untuk menjawab pertanyaan staf?",
          audio: "ごよやくのおなまえをおききしてもよろしいですか。",
          options: [
            "いいえ、禁煙[きんえん]の 席[せき]が いいです。",
            "駅[えき]から 歩[ある]いて 5分[ごふん]です。",
            "あべ ともこ と 申[もう]します。",
            "お 会計[かいけい]を お 願[ねが]いします。"
          ],
          optionRomajis: [
            "Iie, kinen no seki ga ii desu.",
            "Eki kara aruite gofun desu.",
            "Abe Tomoko to moushimasu.",
            "Okaikei o onegai shimasu."
          ],
          answer: 2,
          explain: "お名前[なまえ]をお聞[き]きしてもよろしいですか adalah cara sopan menanyakan nama pemesan. Jawablah dengan [nama] と申[もう]します."
        }
      ]
    },
    "13": {
      candoNo: "13",
      lesson: 3,
      items: [
        {
          id: "s2-c13-a",
          type: "type-answer",
          instruction: "Baca syarat pada kupon restoran berikut, lalu jawab pertanyaannya.",
          scenario: "Kupon: ドリンク 1杯[いっぱい] 無料[むりょう]（会計[かいけい]の 時[とき]に 見[み]せて ください）",
          prompt: "Kapan kupon harus ditunjukkan? Tulis dalam bahasa Jepang (\"saat membayar\").",
          accepted: [
            "かいけいのとき",
            "会計の時",
            "かいけいの とき",
            "会計の 時",
            "おかいけいのとき",
            "お会計の時"
          ],
          answer: "会計[かいけい]の 時[とき]",
          answerRomaji: "Kaikei no toki",
          explain: "会計[かいけい] berarti pembayaran/kasir. 会計[かいけい]の時[とき]に見[み]せてください berarti silakan tunjukkan saat membayar."
        },
        {
          id: "s2-c13-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan syarat kupon berikut.",
          scenario: "Temanmu membacakan aturan kecil di bagian bawah kupon restoran.",
          prompt: "Apa syarat pemakaian kupon tersebut?",
          audio: "このくーぽんは、よるごじからつかえます。ほかのさーびすといっしょにはつかえません。",
          options: [
            "Berlaku mulai pukul 17.00 dan tidak bisa digabung dengan promo lain",
            "Hanya berlaku pagi hari dan bebas digabung dengan kupon lain",
            "Berlaku sepanjang hari khusus untuk pesan antar",
            "Hanya berlaku bagi rombongan minimal lima orang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "夜[よる]5時[ごじ]から使[つか]えます berarti bisa dipakai mulai pukul 5 sore. ほかのサービスといっしょには使[つか]えません berarti tidak dapat digabung dengan layanan/promo lain."
        },
        {
          id: "s2-c13-c",
          type: "type-answer",
          instruction: "Baca keterangan kupon digital berikut, lalu tulis istilah yang diminta.",
          scenario: "Kupon aplikasi: 会員[かいいん] 限定[げんてい] 10% 引[び]き（有効[ゆうこう] 期限[きげん]：今月[こんげつ] 末[まつ]まで）",
          prompt: "Tulis istilah bahasa Jepang untuk \"masa berlaku\" sesuai teks kupon.",
          accepted: [
            "ゆうこうきげん",
            "有効期限",
            "ゆうこう きげん",
            "有効 期限"
          ],
          answer: "有効[ゆうこう] 期限[きげん]",
          answerRomaji: "Yuukou kigen",
          explain: "有効[ゆうこう]期限[きげん] berarti masa berlaku atau tanggal kedaluwarsa kupon. 会員[かいいん]限定[げんてい] berarti khusus anggota aplikasi."
        },
        {
          id: "s2-c13-d",
          type: "audio-choice",
          instruction: "Dengarkan syarat pemakaian kupon digital berikut.",
          scenario: "Temanmu mengecek aturan promo di aplikasi restoran.",
          prompt: "Apa syarat untuk mendapatkan potongan 500 yen?",
          audio: "このでじたるくーぽんは、すまほのがめんをみせるとごひゃくえんびきになります。ただし、さんにんいじょうのごりようにかぎります。",
          options: [
            "Mencetak kupon di kertas dan membayar secara tunai",
            "Datang sendirian pada hari ulang tahun",
            "Membeli paket makan siang minimal lima kali",
            "Menunjukkan layar ponsel dan datang minimal tiga orang"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "3人以上[さんにんいじょう]のご利用[りよう]に限[かぎ]ります berarti hanya berlaku untuk pemakaian oleh rombongan minimal tiga orang."
        },
        {
          id: "s2-c13-e",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan jadwal pemakaian kupon berikut.",
          scenario: "Kamu ingin tahu apakah kupon bisa dipakai untuk makan akhir pekan.",
          prompt: "Pada hari apa saja kupon tersebut TIDAK dapat digunakan?",
          audio: "このくーぽんは、へいじつのみつかえます。どようびとにちようび、しゅくじつはつかえませんのでごちゅういください。",
          options: [
            "月曜日[げつようび]の 昼[ひる]",
            "土曜日[どようび]・日曜日[にちようび]・祝日[しゅくじつ]",
            "水曜日[すいようび]の 夜[よる]",
            "平日[へいじつ]の ランチ"
          ],
          optionRomajis: [
            "Getsuyoubi no hiru",
            "Doyoubi / Nichiyoubi / Shukujitsu",
            "Suiyoubi no yoru",
            "Heijitsu no ranchi"
          ],
          answer: 1,
          explain: "平日[へいじつ]のみ berarti hanya hari kerja. 土曜日[どようび]・日曜日[にちようび]・祝日[しゅくじつ] (Sabtu, Minggu, hari libur nasional) tidak dapat menggunakannya."
        }
      ]
    },

    // ── Bab 4 (Can-do 14–18) ─────────────────────────────────────────────────
    "14": {
      candoNo: "14",
      lesson: 4,
      items: [
        {
          id: "s2-c14-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan untuk meminta rekomendasi restoran kepada rekan kerja.",
          scenario: "Kamu ingin makan di luar sepulang kerja dan meminta saran dari rekan yang akrab dengan daerah itu.",
          prompt: "Tanyakan: \"Apakah ada restoran yang bagus di suatu tempat?\"",
          accepted: [
            "どこかいいみせ、ありませんか",
            "どこかいいみせありませんか",
            "どこかいい店、ありませんか",
            "どこかいい店ありませんか",
            "どこか いい みせ、ありませんか",
            "どこか いい 店、ありませんか"
          ],
          answer: "どこか いい 店[みせ]、ありませんか",
          answerRomaji: "Doko ka ii mise, arimasen ka",
          explain: "どこか berarti 'di suatu tempat'. Frasa どこかいい店[みせ]、ありませんか adalah cara alami meminta rekomendasi tempat makan."
        },
        {
          id: "s2-c14-b",
          type: "audio-choice",
          instruction: "Dengarkan rekomendasi restoran dari temanmu berikut.",
          scenario: "Temanmu menceritakan ciri khas kedai ramen favoritnya.",
          prompt: "Apa ciri kedai ramen yang direkomendasikan?",
          audio: "えきのまえにあるらーめんやは、やすいのにとてもおいしくて、いつもこんでいます。",
          options: [
            "Jauh dari stasiun dan selalu sepi pengunjung",
            "Harganya mahal tetapi porsinya sangat besar",
            "Di depan stasiun, murah tetapi sangat enak dan selalu ramai",
            "Di dalam mal dan hanya buka pada akhir pekan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "安[やす]いのにとてもおいしくて berarti murah tetapi sangat enak (のに menunjukkan kontras). いつも混[こ]んでいます berarti selalu ramai."
        },
        {
          id: "s2-c14-c",
          type: "type-answer",
          instruction: "Tulis kalimat singkat untuk menggambarkan suasana restoran rekomendasi.",
          scenario: "Rekan kerjamu bertanya seperti apa suasana restoran yang sering kamu kunjungi.",
          prompt: "Sampaikan: \"Restoran itu tenang.\"",
          accepted: [
            "あのみせはしずかです",
            "あの店は静かです",
            "あの みせは しずかです",
            "あの 店は 静かです",
            "そのみせはしずかです",
            "その店は静かです"
          ],
          answer: "あの 店[みせ]は 静[しず]かです",
          answerRomaji: "Ano mise wa shizuka desu",
          explain: "Kata sifat な 静[しず]か berarti tenang/tidak berisik, cocok untuk merekomendasikan restoran yang nyaman untuk mengobrol."
        },
        {
          id: "s2-c14-d",
          type: "audio-choice",
          instruction: "Dengarkan rekomendasi kedai yakiniku dari temanmu berikut.",
          scenario: "Temanmu yang sering menjamu tamu asing merekomendasikan tempat makan malam.",
          prompt: "Apa keunggulan kedai yakiniku tersebut menurut audio?",
          audio: "ゆうがたからあいているやきにくやは、にほんごのめにゅーだけでなく、えいごのたぶれっとちゅうもんもあってあんしんだよ。",
          options: [
            "Tersedia pemesanan tablet berbahasa Inggris selain menu bahasa Jepang",
            "Buka sejak subuh dan gratis bagi wisatawan asing",
            "Dagingnya dibakar sendiri oleh robot otomatis",
            "Semua menu berharga di bawah lima ratus yen"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "～だけでなく～もあって berarti 'tidak hanya ~ tetapi juga ada ~'. 英語[えいご]のタブレット注文[ちゅうもん] berarti pemesanan lewat tablet berbahasa Inggris."
        },
        {
          id: "s2-c14-e",
          type: "audio-choice",
          instruction: "Dengarkan tanya jawab rekomendasi kafe berikut.",
          scenario: "Seorang pekerja lepas mencari kafe untuk bekerja dengan laptop.",
          prompt: "Fasilitas apa yang dimiliki kafe di tepi sungai tersebut?",
          audio: "このあたりでひとりでもはいりやすいかふぇはありませんか。――かわぞいのかふぇがいいですよ。でんげんもわいふぁいもあります。",
          options: [
            "Taman bermain anak dan parkir bus besar",
            "Ruang karaoke pribadi dan pemandian air panas",
            "Stopkontak listrik dan Wi-Fi",
            "Layanan pijat refleksi gratis di setiap meja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "電源[でんげん] berarti stopkontak/colokan listrik, dan ワイファイ adalah Wi-Fi. 川沿[かわぞ]い berarti di sepanjang tepi sungai."
        }
      ]
    },
    "15": {
      candoNo: "15",
      lesson: 4,
      items: [
        {
          id: "s2-c15-a",
          type: "type-answer",
          instruction: "Tulis instruksi cara makan menggunakan pola larangan lembut ～ないで.",
          scenario: "Kamu menjelaskan bahwa sebuah hidangan lebih enak dimakan langsung tanpa kecap asin.",
          prompt: "Sampaikan: \"Tolong makan tanpa mencelupkan kecap asin (shouyu).\"",
          accepted: [
            "しょうゆをつけないでたべてください",
            "しょうゆをつけないで食べてください",
            "醤油をつけないで食べてください",
            "しょうゆを つけないで たべて ください",
            "しょうゆを つけないで 食べて ください"
          ],
          answer: "しょうゆを つけないで 食[た]べて ください",
          answerRomaji: "Shouyu o tsukenaide tabete kudasai",
          explain: "Pola bentuk ない + で + kata kerja (～ないでください) digunakan untuk meminta melakukan sesuatu tanpa melakukan tindakan lain."
        },
        {
          id: "s2-c15-b",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan cara makan suatu hidangan berikut.",
          scenario: "Pelayan restoran menjelaskan cara menikmati semangkuk hidangan panas.",
          prompt: "Bagaimana cara memakan hidangan tersebut?",
          audio: "これは、うえにたまごをのせて、よくまぜてたべてください。",
          options: [
            "Dimakan dingin setelah dimasukkan ke kulkas",
            "Dihabiskan dulu telurnya sebelum dicampur dengan kuah",
            "Dicelupkan ke dalam cuka tanpa diaduk",
            "Ditaruh telur di atasnya, lalu diaduk rata sebelum dimakan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "卵[たまご]をのせて berarti menaruh telur di atasnya, dan よく混[ま]ぜて berarti diaduk rata."
        },
        {
          id: "s2-c15-c",
          type: "type-answer",
          instruction: "Tulis anjuran cara makan menggunakan pola ～うちに.",
          scenario: "Semangkuk ramen panas baru saja disajikan di hadapan temanmu.",
          prompt: "Sampaikan: \"Silakan makan selagi hangat.\"",
          accepted: [
            "あたたかいうちにたべてください",
            "温かいうちに食べてください",
            "あたたかい うちに たべて ください",
            "温かい うちに 食べて ください",
            "あついうちにたべてください",
            "熱いうちに食べてください"
          ],
          answer: "温[あたた]かいうちに 食[た]べて ください",
          answerRomaji: "Atatakai uchi ni tabete kudasai",
          explain: "Pola ～うちに berarti 'selagi masih dalam keadaan ~'. 温[あたた]かいうちに berarti selagi masih hangat."
        },
        {
          id: "s2-c15-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan cara menikmati tonkatsu berikut.",
          scenario: "Pelayan menjelaskan cara meracik saus wijen di meja makan.",
          prompt: "Urutan mana yang benar sesuai penjelasan audio?",
          audio: "はじめに、ごまをすってから、たれをいれてください。そのあとに、とんかつをつけてたべるのがおすすめです。",
          options: [
            "Tuangkan saus dulu, baru makan tonkatsu tanpa wijen",
            "Taburkan wijen utuh langsung ke atas nasi putih",
            "Celupkan tonkatsu ke dalam air panas sebelum digoreng",
            "Haluskan wijen dulu, masukkan saus, lalu celupkan tonkatsu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "ごまをすってから berarti setelah menghaluskan/menggerus wijen. たれを入[い]れて berarti memasukkan saus, lalu とんかつをつけて食[た]べる."
        },
        {
          id: "s2-c15-e",
          type: "audio-choice",
          instruction: "Dengarkan instruksi singkat cara memakan hidangan ikan berikut.",
          scenario: "Staf membawa teko kecil bersama hidangan mangkuk.",
          prompt: "Langkah apa yang harus dilakukan sebelum memakan hidangan tersebut?",
          audio: "このりょうりは、すこしずつおゆをかけてから、さかなといっしょにたべてください。",
          options: [
            "冷[つめ]たい 水[みず]を 入[い]れる",
            "少[すこ]しずつ お湯[ゆ]を かける",
            "魚[さかな]を 先[さき]に 外[はず]す",
            "電子[でんし]レンジで 10分[じゅっぷん] 温[あたた]める"
          ],
          optionRomajis: [
            "Tsumetai mizu o ireru",
            "Sukoshizutsu oyu o kakeru",
            "Sakana o saki ni hazusu",
            "Denshirenji de juppun atatameru"
          ],
          answer: 1,
          explain: "少[すこ]しずつお湯[ゆ]をかける berarti menuangkan air panas sedikit demi sedikit sebelum menyantapnya bersama ikan."
        }
      ]
    },
    "16": {
      candoNo: "16",
      lesson: 4,
      items: [
        {
          id: "s2-c16-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan mengenai cara memakan hidangan yang belum pernah kamu coba.",
          scenario: "Di meja makan terhidang makanan khas Jepang yang tidak kamu kenal cara makannya.",
          prompt: "Tanyakan: \"Bagaimana cara memakannya?\"",
          accepted: [
            "どうやってたべるんですか",
            "どうやって食べるんですか",
            "どうやって たべるんですか",
            "どうやって 食べるんですか",
            "どうやってたべますか",
            "どうやって食べますか"
          ],
          answer: "どうやって 食[た]べるんですか",
          answerRomaji: "Dou yatte taberu n desu ka",
          explain: "どうやって berarti 'dengan cara bagaimana'. Akhiran ～んですか membuat pertanyaan terasa lebih alami dan ingin tahu."
        },
        {
          id: "s2-c16-b",
          type: "audio-choice",
          instruction: "Dengarkan tanya jawab mengenai cara makan buah berikut.",
          scenario: "Kamu mendengar rekanmu bertanya apakah kulit buah tersebut harus dikupas.",
          prompt: "Apa jawaban atas pertanyaan tentang cara makannya?",
          audio: "これはかわをむいてたべるんですか。――いいえ、かわごとそのままたべられますよ。",
          options: [
            "Bisa langsung dimakan bersama kulitnya",
            "Harus dikupas dan direbus terlebih dahulu",
            "Kulitnya saja yang boleh dimakan",
            "Harus dipotong kecil dan diberi garam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "皮[かわ]をむいて berarti mengupas kulit. 皮[かわ]ごとそのまま berarti utuh bersama kulitnya tanpa dikupas."
        },
        {
          id: "s2-c16-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan untuk memastikan cara makan dengan mencelupkan ke kuah.",
          scenario: "Kamu memesan hidangan mi Jepang yang kuah dan mi-nya dipisah.",
          prompt: "Tanyakan: \"Apakah ini dimakan dengan mencelupkannya ke kuah (tsuyu)?\"",
          accepted: [
            "これはつゆにつけてたべますか",
            "これはつゆにつけて食べますか",
            "これは つゆに つけて たべますか",
            "これは つゆに つけて 食べますか",
            "これはつゆにつけてたべるんですか",
            "これはつゆにつけて食べるんですか"
          ],
          answer: "これは つゆに つけて 食[た]べますか",
          answerRomaji: "Kore wa tsuyu ni tsukete tabemasu ka",
          explain: "つゆ berarti kuah celup (seperti untuk soba atau tsukemen), dan つけて食[た]べます berarti dimakan dengan cara mencelupkan."
        },
        {
          id: "s2-c16-d",
          type: "audio-choice",
          instruction: "Dengarkan tanya jawab mengenai alat makan yang dipakai berikut.",
          scenario: "Seorang tamu bingung harus memakai sumpit atau sendok.",
          prompt: "Alat makan apa yang dianjurkan oleh staf?",
          audio: "これははしでたべますか。それともすぷーんでたべますか。――すぷーんですくってたべてください。",
          options: [
            "Sendok (supuun)",
            "Sumpit panjang",
            "Garpu dan pisau",
            "Langsung dengan tangan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "スプーンですくって berarti menyendoknya menggunakan sendok (すくう = menyendok/menciduk)."
        },
        {
          id: "s2-c16-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan tamu di restoran sushi, lalu pilih jawaban yang tepat.",
          scenario: "Tamu bertanya apakah sushi yang dihidangkan perlu diberi kecap asin lagi.",
          prompt: "Jawaban mana yang paling alami dan sesuai konteks?",
          audio: "このすしは、しょうゆをつけたほうがいいですか。",
          options: [
            "いいえ、駅[えき]の 近[ちか]くです。",
            "はい、予約[よやく]は 3人[さんにん]です。",
            "すみません、禁煙[きんえん]の 席[せき]は 満席[まんせき]です。",
            "味[あじ]が ついて いるので、その まま 食[た]べて ください。"
          ],
          optionRomajis: [
            "Iie, eki no chikaku desu.",
            "Hai, yoyaku wa sannin desu.",
            "Sumimasen, kinen no seki wa manseki desu.",
            "Aji ga tsuite iru node, sono mama tabete kudasai."
          ],
          answer: 3,
          explain: "味[あじ]がついているので berarti karena sudah dibumbui, dan そのまま食[た]べてください berarti silakan dimakan langsung begitu saja."
        }
      ]
    },
    "17": {
      candoNo: "17",
      lesson: 4,
      items: [
        {
          id: "s2-c17-a",
          type: "type-answer",
          instruction: "Tulis perbandingan sederhana saat mengenalkan masakan negara asal.",
          scenario: "Rekanmu di Jepang bertanya seperti apa makanan khas dari negaramu.",
          prompt: "Sampaikan: \"Mirip dengan gyoza.\"",
          accepted: [
            "ぎょうざににています",
            "餃子に似ています",
            "ぎょうざに にて います",
            "餃子に 似て います",
            "ギョウザににています"
          ],
          answer: "餃子[ぎょうざ]に 似[に]て います",
          answerRomaji: "Gyouza ni nite imasu",
          explain: "Pola A に似[に]ています berarti 'mirip dengan A'. Ini sangat berguna saat menjelaskan makanan negara asal kepada orang Jepang."
        },
        {
          id: "s2-c17-b",
          type: "audio-choice",
          instruction: "Dengarkan pengenalan singkat masakan negara asal berikut.",
          scenario: "Teman sekelasmu menjelaskan hidangan favorit dari negaranya.",
          prompt: "Bahan dan rasa apa yang disebutkan?",
          audio: "これはぶたにくとやさいをいれて、からいすーぷでにた、わたしのくにのりょうりです。",
          options: [
            "Sup manis berisi ikan dan buah-buahan segar",
            "Masakan rebus berkuah pedas berisi daging babi dan sayuran",
            "Nasi goreng tanpa bumbu dengan telur rebus",
            "Roti panggang berisi keju dan selai stroberi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "豚肉[ぶたにく]と野菜[やさい] adalah daging babi dan sayuran, dan 辛[から]いスープで煮[に]た berarti direbus dalam sup pedas."
        },
        {
          id: "s2-c17-c",
          type: "type-answer",
          instruction: "Tulis penjelasan singkat cara makan hidangan khas negaramu.",
          scenario: "Teman Jepangmu melihat foto lauk khas negaramu dan bertanya cara menyantapnya.",
          prompt: "Sampaikan: \"Dimakan dengan diletakkan di atas nasi.\"",
          accepted: [
            "ごはんのうえにのせてたべます",
            "ごはんの上にのせて食べます",
            "ご飯の上にのせて食べます",
            "ごはんの 上に のせて 食べます",
            "ご飯の 上に のせて 食べます"
          ],
          answer: "ごはんの 上[うえ]に のせて 食[た]べます",
          answerRomaji: "Gohan no ue ni nosete tabemasu",
          explain: "Kata kerja のせる berarti meletakkan di atas permukaan (misalnya di atas nasi): ごはんの上[うえ]にのせて食[た]べます."
        },
        {
          id: "s2-c17-d",
          type: "audio-choice",
          instruction: "Dengarkan penjelasan masakan khas negara asal berikut.",
          scenario: "Seorang mahasiswa asing bercerita tentang menu makan malam kesukaannya.",
          prompt: "Bagaimana rasa dan bahan utama hidangan tersebut?",
          audio: "これはとりにくとここなっつみるくをつかった、ちょっとあまくてからいりょうりです。ぱんにもごはんにもあいます。",
          options: [
            "Ikan mentah asam manis yang hanya cocok dengan mi dingin",
            "Sup daging sapi asin yang selalu dimakan tanpa nasi",
            "Ayam dan santan, rasanya agak manis dan pedas, cocok dengan roti atau nasi",
            "Hidangan panggang keju yang terlalu pahit untuk anak-anak"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "鶏肉[とりにく] adalah ayam, dan ちょっと甘[あま]くて辛[から]い berarti sedikit manis dan pedas. パンにもごはんにも合[あ]います berarti cocok baik dengan roti maupun nasi."
        },
        {
          id: "s2-c17-e",
          type: "audio-choice",
          instruction: "Dengarkan ciri camilan tradisional yang diperkenalkan berikut.",
          scenario: "Rekanmu membawa camilan goreng sebagai oleh-oleh dari kampung halamannya.",
          prompt: "Apa isi bagian dalam camilan tersebut?",
          audio: "あぶらであげたおかしで、そとはさくさくしていますが、なかはあまいばなながはいっています。",
          options: [
            "Pasta kacang merah asin",
            "Pisang manis",
            "Daging ayam cincang pedas",
            "Keju mozzarella leleh"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "油[あぶら]で揚[あ]げたお菓子[かし] berarti camilan yang digoreng minyak. 外[そと]はさくさく berarti luarnya renyah, dan 中[なか]は甘[あま]いバナナ berarti dalamnya berisi pisang manis."
        }
      ]
    },
    "18": {
      candoNo: "18",
      lesson: 4,
      items: [
        {
          id: "s2-c18-a",
          type: "type-answer",
          instruction: "Baca ulasan online restoran berikut, lalu jawab pertanyaannya.",
          scenario: "Ulasan: 味[あじ]は とても おいしいですが、値段[ねだん]は 少[すこ]し 高[たか]いです。",
          prompt: "Menurut ulasan, bagaimana rasa makanannya? Tulis dalam bahasa Jepang (\"sangat enak\").",
          accepted: [
            "とてもおいしいです",
            "とてもおいしい",
            "とても おいしいです",
            "とても おいしい",
            "おいしいです",
            "おいしい"
          ],
          answer: "とても おいしいです",
          answerRomaji: "Totemo oishii desu",
          explain: "味[あじ] berarti rasa, dan とてもおいしい berarti sangat enak. Kata 値段[ねだん]は少[すこ]し高[たか]い menyatakan bahwa harganya agak mahal."
        },
        {
          id: "s2-c18-b",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan ulasan restoran berikut, lalu pilih kesimpulan yang tepat.",
          scenario: "Temanmu membacakan ulasan pelanggan tentang sebuah kedai makan.",
          prompt: "Apa kekurangan yang disebutkan dalam ulasan?",
          audio: "りょうがおおくてやすかったですが、すこしみせのなかがうるさかったです。",
          options: [
            "Porsinya terlalu sedikit untuk harga mahal",
            "Makanannya datang sangat lambat",
            "Suasana di dalam toko agak berisik",
            "Lokasinya sangat jauh dari jalan utama"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "量[りょう]が多[おお]くて安[やす]かった adalah porsi banyak dan murah (poin positif). うるさかった berarti berisik (poin negatif)."
        },
        {
          id: "s2-c18-c",
          type: "type-answer",
          instruction: "Baca catatan fasilitas pembayaran pada ulasan online berikut.",
          scenario: "Info ulasan: 予算[よさん]：1,000円[せんえん]〜1,500円[せんごひゃくえん]／カード・スマホ 決済[けっさい] 可[か]",
          prompt: "Tulis istilah bahasa Jepang yang berarti \"pembayaran ponsel\" sesuai teks ulasan.",
          accepted: [
            "すまほけっさい",
            "スマホけっさい",
            "スマホ決済",
            "すまほ けっさい",
            "スマホ 決済"
          ],
          answer: "スマホ 決済[けっさい]",
          answerRomaji: "Sumaho kessai",
          explain: "決済[けっさい] berarti penyelesaian pembayaran. スマホ決済[けっさい]可[か] berarti menerima pembayaran melalui aplikasi ponsel pintar (seperti QR payment)."
        },
        {
          id: "s2-c18-d",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan ulasan online sebuah kedai makan berikut.",
          scenario: "Kamu mengecek ulasan sebelum makan siang hari Sabtu.",
          prompt: "Apa informasi penting dari ulasan tersebut?",
          audio: "くちこみをよみました。りょうりはおいしいですが、どようびのひるはじゅっぷんいじょうならぶそうです。もばいるおーだーができます。",
          options: [
            "Makanan enak, antre lebih dari 10 menit saat Sabtu siang, tersedia mobile order",
            "Hanya melayani makan di tempat tanpa antrean pada akhir pekan",
            "Makanannya kurang enak sehingga pengunjungnya selalu sepi",
            "Tidak menerima pemesanan online dan tutup setiap hari Sabtu"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "口[くち]コミ adalah ulasan pelanggan. 10分以上[じゅっぷんいじょう]並[なら]ぶ berarti antre lebih dari 10 menit, dan モバイルオーダー berarti pemesanan melalui ponsel."
        },
        {
          id: "s2-c18-e",
          type: "audio-choice",
          instruction: "Dengarkan data penilaian restoran di aplikasi ulasan berikut.",
          scenario: "Temanmu membacakan skor rating dan perkiraan biaya dari aplikasi.",
          prompt: "Berapa skor rating dan perkiraan anggarannya menurut audio?",
          audio: "あぷりのひょうかはよんてんごで、ひとりでもりようしやすいとたかくひょうかされています。よさんはせんえんいじょうです。",
          options: [
            "Skor 3,5 dengan anggaran di bawah 500 yen",
            "Skor 4,0 dan wajib datang minimal empat orang",
            "Skor 5,0 dengan menu gratis di malam hari",
            "Skor 4,5 dengan anggaran mulai dari 1.000 yen ke atas"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "評価[ひょうか]は4.5（よんてんご） berarti skor penilaian 4,5. 予算[よさん]は1,000円以上[せんえんいじょう] berarti perkiraan biaya 1.000 yen ke atas."
        }
      ]
    },

    // ── Bab 5 (Can-do 19–22) ─────────────────────────────────────────────────
    "19": {
      candoNo: "19",
      lesson: 5,
      items: [
        {
          id: "s2-c19-a",
          type: "type-answer",
          instruction: "Tulis ungkapan ketertarikan pada suatu tempat wisata Jepang.",
          scenario: "Kamu baru saja mendengar cerita tentang tempat wisata indah di Hokkaido.",
          prompt: "Sampaikan: \"Suatu saat saya ingin mencoba pergi ke sana.\"",
          accepted: [
            "いつかいってみたいです",
            "いつか行ってみたいです",
            "いつか いって みたいです",
            "いつか 行って みたいです"
          ],
          answer: "いつか 行[い]って みたいです",
          answerRomaji: "Itsuka itte mitai desu",
          explain: "いつか berarti suatu saat/suatu hari nanti. Pola ～てみたいです menyatakan keinginan untuk mencoba melakukan sesuatu."
        },
        {
          id: "s2-c19-b",
          type: "audio-choice",
          instruction: "Dengarkan pengenalan singkat tempat wisata berikut.",
          scenario: "Rekanmu menjelaskan tempat wisata terkenal di Jepang.",
          prompt: "Apa yang menarik dari Kyoto menurut audio?",
          audio: "きょうとはふるいおてらがたくさんあって、あきはもみじがとてもきれいです。",
          options: [
            "Banyak kuil kuno dan daun musim gugurnya sangat indah",
            "Terkenal dengan pantai pasir putih dan selancar",
            "Memiliki banyak gedung pencakar langit modern",
            "Cocok untuk bermain ski di musim panas"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "古[ふる]いお寺[てら] berarti kuil Buddha kuno, dan 秋[あき]はもみじがとてもきれい berarti pada musim gugur daun momiji sangat indah."
        },
        {
          id: "s2-c19-c",
          type: "type-answer",
          instruction: "Tulis kalimat singkat untuk menjelaskan hal yang bisa dinikmati di suatu tempat wisata.",
          scenario: "Temanmu bertanya apa yang menarik di pasar tradisional Kanazawa.",
          prompt: "Sampaikan: \"Di sana bisa makan ikan segar.\"",
          accepted: [
            "そこでしんせんなさかながたべられます",
            "そこで新鮮な魚が食べられます",
            "そこで しんせんな さかなが たべられます",
            "そこで 新鮮な 魚が 食べられます",
            "しんせんなさかながたべられます",
            "新鮮な魚が食べられます",
            "そこで新鮮な魚を食べることができます"
          ],
          answer: "そこで 新鮮[しんせん]な 魚[さかな]が 食[た]べられます",
          answerRomaji: "Soko de shinsen na sakana ga taberaremasu",
          explain: "Bentuk potensial 食[た]べられます (dapat dimakan) dipakai untuk menjelaskan kuliner atau pengalaman yang bisa dicoba di suatu tempat wisata."
        },
        {
          id: "s2-c19-d",
          type: "audio-choice",
          instruction: "Dengarkan informasi wisata Okinawa berikut, lalu pilih pernyataan yang benar.",
          scenario: "Sebuah brosur audio memperkenalkan aktivitas wisata di Okinawa.",
          prompt: "Apa yang dapat dilakukan wisatawan di Okinawa menurut audio?",
          audio: "おきなわでは、きれいなうみでおよいだり、でんとうてきなりょうりをたのしんだりすることができます。",
          options: [
            "Bermain ski salju dan mendaki gunung berapi",
            "Berenang di laut indah dan menikmati masakan tradisional",
            "Berkunjung ke pabrik mobil dan menara besi tua",
            "Melihat daun musim gugur di tengah hutan pinus"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "泳[およ]いだり berarti berenang, dan 伝統的[でんとうてき]な料理[りょうり]を楽[たの]しんだり berarti menikmati hidangan tradisional."
        },
        {
          id: "s2-c19-e",
          type: "audio-choice",
          instruction: "Dengarkan informasi musim terbaik di Kastel Nagoya berikut.",
          scenario: "Rekanmu menceritakan waktu kunjungan terbaik ke Nagoya.",
          prompt: "Pada musim apa bunga sakura bermekaran di sekitar Kastel Nagoya?",
          audio: "なごやじょうのまわりには、はるになるとさくらがたくさんさきます。よるのらいとあっぷもにんきです。",
          options: [
            "冬[ふゆ]の 朝[あさ]",
            "夏[なつ]の 昼[ひる]",
            "春[はる]",
            "秋[あき]の 夕方[ゆうがた]"
          ],
          optionRomajis: [
            "Fuyu no asa",
            "Natsu no hiru",
            "Haru",
            "Aki no yuugata"
          ],
          answer: 2,
          explain: "春[はる]になると桜[さくら]がたくさん咲[さ]きます berarti saat musim semi tiba, banyak bunga sakura bermekaran. ライトアップ berarti pencahayaan malam."
        }
      ]
    },
    "20": {
      candoNo: "20",
      lesson: 5,
      items: [
        {
          id: "s2-c20-a",
          type: "type-answer",
          instruction: "Tulis preferensi tempat saat berdiskusi rencana perjalanan dengan teman.",
          scenario: "Kamu dan temanmu sedang menentukan destinasi liburan bersama.",
          prompt: "Sampaikan: \"Saya memilih tempat yang pemandangannya indah.\"",
          accepted: [
            "けしきがきれいなところがいいです",
            "景色がきれいなところがいいです",
            "けしきが きれいな ところが いいです",
            "景色が きれいな ところが いいです"
          ],
          answer: "景色[けしき]が きれいな ところが いいです",
          answerRomaji: "Keshiki ga kirei na tokoro ga ii desu",
          explain: "Pola ～ところがいいです sangat praktis saat bernegosiasi atau memilih tempat dalam diskusi rencana perjalanan."
        },
        {
          id: "s2-c20-b",
          type: "audio-choice",
          instruction: "Dengarkan ajakan teman berikut, lalu pilih jenis tempat yang diinginkan.",
          scenario: "Temanmu mengajak liburan akhir pekan.",
          prompt: "Tempat seperti apa yang diinginkan temanmu?",
          audio: "こんしゅうまつ、おんせんにいきませんか。ゆっくりやすめるところがいいです。",
          options: [
            "にぎやかな 遊園地[ゆうえんち]",
            "ゆっくり 休[やす]める ところ",
            "買[か]い 物[もの]が できる 大[おお]きい 駅[えき]",
            "朝[あさ] 早[はや]く 登[のぼ]れる 高[たか]い 山[やま]"
          ],
          optionRomajis: [
            "Nigiyaka na yuuenchi",
            "Yukkuri yasumeru tokoro",
            "Kaimono ga dekiru ookii eki",
            "Asa hayaku noboreru takai yama"
          ],
          answer: 1,
          explain: "ゆっくり休[やす]める berarti bisa beristirahat dengan santai/tenang. Ini cocok dengan ajakan pergi ke 温泉[おんせん] (pemandian air panas)."
        },
        {
          id: "s2-c20-c",
          type: "type-answer",
          instruction: "Tulis usulan jadwal keberangkatan saat berdiskusi rencana perjalanan.",
          scenario: "Kamu dan temanmu mengatur jam berkumpul di grup pesan sebelum liburan.",
          prompt: "Tanyakan: \"Bagaimana kalau berangkat pukul delapan pagi?\"",
          accepted: [
            "あさはちじにしゅっぱつするのはどうですか",
            "朝八時に出発するのはどうですか",
            "朝8時に出発するのはどうですか",
            "あさ はちじに しゅっぱつするのは どうですか",
            "朝 八時に 出発するのは どうですか",
            "朝 8時に 出発するのは どうですか"
          ],
          answer: "朝[あさ] 八時[はちじ]に 出発[しゅっぱつ]するのは どうですか",
          answerRomaji: "Asa hachiji ni shuppatsu suru no wa dou desu ka",
          explain: "Pola kata kerja + のはどうですか digunakan untuk mengajukan usulan yang sopan saat mendiskusikan rencana bersama."
        },
        {
          id: "s2-c20-d",
          type: "audio-choice",
          instruction: "Dengarkan diskusi pilihan transportasi wisata berikut.",
          scenario: "Dua orang teman membandingkan kereta cepat dan bus malam.",
          prompt: "Transportasi apa yang dipilih dan apa alasannya?",
          audio: "しんかんせんとやこうばす、どちらがいいですか。――じかんがみじかいので、しんかんせんのほうがいいですね。",
          options: [
            "Shinkansen karena waktu tempuhnya lebih singkat",
            "Bus malam karena jauh lebih cepat dari shinkansen",
            "Pesawat karena tidak perlu membeli tiket lebih awal",
            "Mobil sewaan karena tidak ingin melewati stasiun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "夜行[やこう]バス berarti bus malam. 時間[じかん]が短[みじか]いので berarti karena waktunya singkat, sehingga memilih 新幹線[しんかんせん]."
        },
        {
          id: "s2-c20-e",
          type: "audio-choice",
          instruction: "Dengarkan kekhawatiran temanmu tentang cuaca besok, lalu pilih usulan yang tepat.",
          scenario: "Prakiraan cuaca menunjukkan hujan untuk rencana jalan-jalan besok.",
          prompt: "Usulan mana yang paling masuk akal saat hujan diperkirakan turun?",
          audio: "あしたはあめらしいですが、どうしましょうか。",
          options: [
            "そうですね、山[やま]に 登[のぼ]りましょう。",
            "はい、駅[えき]の 改札[かいさつ]は あそこです。",
            "いいえ、お名前[なまえ]を お 願[ねが]いします。",
            "それなら、美術館[びじゅつかん]や カフェに 行[い]きませんか。"
          ],
          optionRomajis: [
            "Sou desu ne, yama ni noborimashou.",
            "Hai, eki no kaisatsu wa asoko desu.",
            "Iie, onamae o onegai shimasu.",
            "Sore nara, bijutsukan ya kafe ni ikimasen ka."
          ],
          answer: 3,
          explain: "それなら berarti 'kalau begitu'. Mengajak ke 美術館[びじゅつかん] (museum seni) atau kafe dalam ruangan adalah solusi tepat ketika besok diperkirakan hujan."
        }
      ]
    },
    "21": {
      candoNo: "21",
      lesson: 5,
      items: [
        {
          id: "s2-c21-a",
          type: "type-answer",
          instruction: "Tulis saran perjalanan menggunakan pola ～た ほうが いいですよ.",
          scenario: "Temanmu berencana liburan saat musim ramai tetapi belum memesan penginapan.",
          prompt: "Sarankan: \"Sebaiknya kamu memesan lebih awal.\"",
          accepted: [
            "はやくよやくしたほうがいいですよ",
            "早く予約したほうがいいですよ",
            "はやく よやく した ほうが いいですよ",
            "早く 予約 した ほうが いいですよ",
            "はやくよやくしたほうがいいです",
            "早く予約したほうがいいです"
          ],
          answer: "早[はや]く 予約[よやく] した ほうが いいですよ",
          answerRomaji: "Hayaku yoyaku shita hou ga ii desu yo",
          explain: "Pola bentuk lampau た + ほうがいいですよ dipakai untuk memberikan saran yang ramah kepada teman atau kenalan."
        },
        {
          id: "s2-c21-b",
          type: "audio-choice",
          instruction: "Dengarkan saran perjalanan berikut, lalu pilih hal yang disarankan.",
          scenario: "Seorang rekan memberi tips sebelum kamu pergi berwisata ke daerah pegunungan.",
          prompt: "Selain memesan hotel lebih awal, apa saran lainnya?",
          audio: "ほてるははやめによやくしたほうがいいですよ。よるはさむいので、あたたかいふくをもっていってください。",
          options: [
            "Membawa payung besar karena selalu badai",
            "Membawa baju renang untuk berenang di laut",
            "Membawa uang tunai dalam jumlah kecil saja",
            "Membawa pakaian hangat karena malam hari dingin"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "夜[よる]は寒[さむ]いので berarti karena malamnya dingin, dan 暖[あたた]かい服[ふく]を持[も]っていってください berarti silakan bawa pakaian hangat."
        },
        {
          id: "s2-c21-c",
          type: "type-answer",
          instruction: "Tulis saran praktis untuk menggunakan kereta di Jepang modern.",
          scenario: "Temanmu baru pertama kali berwisata ke Tokyo dan kebingungan membeli tiket kertas.",
          prompt: "Sarankan: \"Sebaiknya menggunakan kartu IC.\"",
          accepted: [
            "あいしーかーどをつかったほうがいいですよ",
            "icかーどをつかったほうがいいですよ",
            "ICカードをつかったほうがいいですよ",
            "ICカードを使ったほうがいいですよ",
            "ICカードを つかった ほうが いいですよ",
            "ICカードを 使った ほうが いいですよ",
            "ICカードを使ったほうがいいです",
            "ICカードをつかったほうがいいです"
          ],
          answer: "ICカードを 使[つか]った ほうが いいですよ",
          answerRomaji: "Ai-shii kaado o tsukatta hou ga ii desu yo",
          explain: "Penggunaan kartu IC (termasuk kartu IC di ponsel) sangat disarankan di Jepang agar tidak perlu repot membeli tiket kertas setiap kali transit."
        },
        {
          id: "s2-c21-d",
          type: "audio-choice",
          instruction: "Dengarkan tips membawa barang saat berwisata berikut.",
          scenario: "Rekanmu memberi saran bagi wisatawan yang membawa koper besar.",
          prompt: "Apa saran yang diberikan dalam audio?",
          audio: "おおきいすーつけーすがあるなら、えきのこいんろっかーにあずけるより、ほてるにはいそうしてもらったほうがらくですよ。",
          options: [
            "Membawa koper besar sambil berlari menaiki tangga stasiun",
            "Meninggalkan koper tanpa kunci di dekat pintu keluar stasiun",
            "Mengirimkannya langsung ke hotel daripada menitipkan di loker koin",
            "Membeli koper baru di setiap kota yang dikunjungi"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "預[あず]けるより berarti daripada menitipkan. 配送[はいそう]してもらったほうが楽[らく]ですよ berarti lebih nyaman meminta dikirim langsung ke hotel."
        },
        {
          id: "s2-c21-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan teman yang meminta saran wisata, lalu pilih jawaban yang sesuai.",
          scenario: "Temanmu pertama kali akan mengunjungi Kyoto dan meminta rekomendasimu.",
          prompt: "Jawaban mana yang merupakan saran perjalanan yang tepat?",
          audio: "はじめてきょうとにいくんですが、どこをみたらいいですか。",
          options: [
            "先週[せんしゅう]、東京[とうきょう]で 買[か]いました。",
            "朝[あさ] 早[はや]く 清水寺[きよみずでら]に 行[い]くと、すいて いて おすすめですよ。",
            "すみません、禁煙[きんえん]の 席[せき]で お 願[ねが]いします。",
            "いいえ、クレジットカードは 使[つか]えません。"
          ],
          optionRomajis: [
            "Senshuu, Toukyou de kaimashita.",
            "Asa hayaku Kiyomizudera ni iku to, suite ite osusume desu yo.",
            "Sumimasen, kinen no seki de onegai shimasu.",
            "Iie, kurejittokaado wa tsukaemasen."
          ],
          answer: 1,
          explain: "すいていて berarti tidak ramai/sepi pengunjung. Pergi pagi-pagi ke tempat wisata populer adalah saran yang sangat membantu."
        }
      ]
    },
    "22": {
      candoNo: "22",
      lesson: 5,
      items: [
        {
          id: "s2-c22-a",
          type: "type-answer",
          instruction: "Baca ulasan hotel di situs perjalanan, lalu tulis kata sifat yang sesuai.",
          scenario: "Ulasan: 部屋[へや]は 広[ひろ]くて きれいでした。駅[えき]から 歩[ある]いて 5分[ごふん]なので 便利[べんり]です。",
          prompt: "Menurut ulasan, bagaimana akses hotel dari stasiun? Tulis dalam bahasa Jepang (\"praktis/nyaman\").",
          accepted: [
            "べんりです",
            "便利です",
            "べんり",
            "便利"
          ],
          answer: "便利[べんり]です",
          answerRomaji: "Benri desu",
          explain: "便利[べんり] berarti praktis atau mudah diakses. Karena hanya 5 menit berjalan kaki dari stasiun, penulis menilai lokasinya 便利[べんり]です."
        },
        {
          id: "s2-c22-b",
          type: "audio-choice",
          instruction: "Dengarkan ulasan penginapan berikut, lalu pilih pernyataan yang benar.",
          scenario: "Kamu menyimak ringkasan komentar wisatawan mengenai sebuah ryokan.",
          prompt: "Apa yang kurang nyaman dari penginapan tersebut?",
          audio: "おんせんはきもちよかったですが、えきからとおくて、ばすもすくなくてふべんでした。",
          options: [
            "Pemandian air panasnya terlalu dingin dan kotor",
            "Jauh dari stasiun dan busnya jarang sehingga kurang praktis",
            "Kamarnya sempit dan tidak memiliki jendela",
            "Stafnya kurang ramah saat proses check-in"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "遠[とお]くて adalah jauh, バスも少[すく]なくて adalah busnya juga sedikit, dan 不便[ふべん] adalah tidak praktis (lawan kata dari 便利[べんり])."
        },
        {
          id: "s2-c22-c",
          type: "type-answer",
          instruction: "Baca ulasan penginapan di situs perjalanan berikut, lalu jawab pertanyaannya.",
          scenario: "Ulasan: スタッフの 対応[たいおう]が とても 親切[しんせつ]でした。朝[あさ]ごはんも 種類[しゅるい]が 多[おお]くて おいしかったです。",
          prompt: "Menurut ulasan, bagaimana pelayanan stafnya? Tulis dalam bahasa Jepang (\"sangat ramah/baik hati\").",
          accepted: [
            "とてもしんせつでした",
            "とても親切でした",
            "しんせつでした",
            "親切でした",
            "とてもしんせつ",
            "とても親切"
          ],
          answer: "とても 親切[しんせつ]でした",
          answerRomaji: "Totemo shinsetsu deshita",
          explain: "対応[たいおう] berarti pelayanan/sikap menanggapi tamu. とても親切[しんせつ]でした berarti sangat ramah dan baik hati."
        },
        {
          id: "s2-c22-d",
          type: "audio-choice",
          instruction: "Dengarkan ulasan penginapan ryokan modern berikut.",
          scenario: "Temanmu membacakan poin positif sebuah ryokan dari situs ulasan.",
          prompt: "Apa kelebihan ryokan tersebut menurut audio?",
          audio: "りょかんのくちこみによると、ちぇっくいんはきゅーあーるこーどでかんたんにできて、まちなみのかんこうにもちかいそうです。",
          options: [
            "Tersedia pemesanan makanan gratis selama 24 jam penuh",
            "Berada jauh di pegunungan tanpa akses sinyal ponsel",
            "Hanya menerima check-in menggunakan surat pos",
            "Check-in mudah lewat kode QR dan dekat dengan kawasan wisata kota tua"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "QRコードで簡単[かんたん]にできて berarti mudah dilakukan dengan kode QR, dan 町並[まちな]みの観光[かんこう]にも近[ちか]い berarti dekat dengan area wisata kota tua."
        },
        {
          id: "s2-c22-e",
          type: "audio-choice",
          instruction: "Dengarkan rangkuman ulasan negatif wisatawan berikut.",
          scenario: "Kamu mengecek catatan kekurangan sebelum memesan hotel.",
          prompt: "Keluhan apa yang sering ditulis oleh para tamu?",
          audio: "へやはせいけつでしたが、となりのへやのおとがすこしうるさかったというかきこみがおおかったです。",
          options: [
            "Suara dari kamar sebelah agak terdengar bising",
            "Kamar mandinya rusak dan tidak ada air bersih",
            "Layanan Wi-Fi tidak bisa dipakai di lobi",
            "Sarapannya selalu datang terlambat dua jam"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "清潔[せいけつ] berarti bersih (nilai positif), sedangkan 隣[となり]の部屋[へや]の音[おと]が少[すこ]しうるさかった berarti suara dari kamar sebelah agak berisik."
        }
      ]
    },

    // ── Bab 6 (Can-do 23–27) ─────────────────────────────────────────────────
    "23": {
      candoNo: "23",
      lesson: 6,
      items: [
        {
          id: "s2-c23-a",
          type: "type-answer",
          instruction: "Baca papan informasi kereta berikut, lalu jawab pertanyaannya.",
          scenario: "Papan: 自由席[じゆうせき]：1号車[いちごうしゃ]〜3号車[さんごうしゃ]／指定席[していせき]：4号車[よんごうしゃ]〜8号車[はちごうしゃ]",
          prompt: "Apa istilah bahasa Jepang untuk \"kursi bebas (tanpa nomor reservasi)\" pada papan tersebut?",
          accepted: [
            "じゆうせき",
            "自由席"
          ],
          answer: "自由席[じゆうせき]",
          answerRomaji: "Jiyuuseki",
          explain: "自由席[じゆうせき] berarti kursi bebas (tanpa reservasi nomor), sedangkan 指定席[していせき] berarti kursi reservasi."
        },
        {
          id: "s2-c23-b",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman di peron stasiun berikut.",
          scenario: "Kamu sedang menunggu kereta ekspres menuju Stasiun Sakura.",
          prompt: "Apa peringatan penting pada pengumuman?",
          audio: "つぎのでんしゃはきゅうこうです。さくらえきにはとまりませんので、ごちゅういください。",
          options: [
            "Kereta berikutnya berhenti di semua stasiun termasuk Sakura",
            "Kereta berikutnya tidak berhenti di Stasiun Sakura",
            "Kereta berikutnya hanya khusus wanita",
            "Kereta berikutnya berangkat dari peron nomor dua"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "急行[きゅうこう] berarti kereta ekspres. 止[と]まりませんので berarti 'karena tidak berhenti (di Stasiun Sakura)'."
        },
        {
          id: "s2-c23-c",
          type: "type-answer",
          instruction: "Baca layar keberangkatan kereta berikut, lalu jawab sesuai tampilan.",
          scenario: "Layar peron: 次[つぎ]の 列車[れっしゃ]：14:25 発[はつ] 特急[とっきゅう]（3番線[さんばんせん]）",
          prompt: "Apa istilah bahasa Jepang pada layar untuk \"kereta ekspres terbatas (limited express)\"?",
          accepted: [
            "とっきゅう",
            "特急"
          ],
          answer: "特急[とっきゅう]",
          answerRomaji: "Tokkyuu",
          explain: "特急[とっきゅう] (singkatan dari 特別[とくべつ]急行[きゅうこう]) adalah kereta ekspres terbatas yang hanya berhenti di stasiun-stasiun utama."
        },
        {
          id: "s2-c23-d",
          type: "audio-choice",
          instruction: "Dengarkan informasi dari papan elektronik peron berikut.",
          scenario: "Seorang teman membacakan jadwal kereta menuju bandara.",
          prompt: "Dari peron mana dan jam berapa kereta bandara berangkat?",
          audio: "でんこうけいじばんをみると、つぎのくうこうゆきはにばんせんから、じゅうよじじゅっぷんにはっしゃします。",
          options: [
            "Peron 1 pukul 14.20",
            "Peron 3 pukul 13.10",
            "Peron 2 pukul 14.10",
            "Peron 2 pukul 15.10"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "空港行[くうこうゆ]き adalah tujuan bandara. 2番線[にばんせん] adalah peron nomor 2, dan 14時[じゅうよじ]10分[じゅっぷん] adalah pukul 14.10."
        },
        {
          id: "s2-c23-e",
          type: "audio-choice",
          instruction: "Dengarkan informasi rute dari aplikasi stasiun berikut.",
          scenario: "Kamu memeriksa rute perjalanan ke stasiun akhir lewat aplikasi ponsel.",
          prompt: "Apa arti informasi yang disampaikan audio?",
          audio: "すまほのえきあぷりでかくにんしたら、このでんしゃはしゅうてんまでかえずにつきます。のりかえはひつようありません。",
          options: [
            "Tidak perlu pindah kereta (transit) sampai stasiun akhir",
            "Wajib berganti jalur tiga kali di perjalanan",
            "Tiket kertas harus dicetak ulang di mesin kasir",
            "Kereta hanya berhenti di satu stasiun saja"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "終点[しゅうてん] adalah stasiun akhir. 乗[の]り換[か]えは必要[ひつよう]ありません berarti tidak perlu transit atau berpindah kereta."
        }
      ]
    },
    "24": {
      candoNo: "24",
      lesson: 6,
      items: [
        {
          id: "s2-c24-a",
          type: "type-answer",
          instruction: "Tulis rencana perjalananmu menggunakan pola ～つもりです.",
          scenario: "Di hotel, seorang tamu ramah bertanya ke mana rencanamu besok.",
          prompt: "Sampaikan: \"Besok saya berencana pergi ke Kyoto.\"",
          accepted: [
            "あした、きょうとにいくつもりです",
            "あしたきょうとにいくつもりです",
            "明日、京都に行くつもりです",
            "明日京都に行くつもりです",
            "あした、きょうとに いく つもりです",
            "明日、京都に 行く つもりです"
          ],
          answer: "明日[あした]、京都[きょうと]に 行[い]く つもりです",
          answerRomaji: "Ashita, Kyouto ni iku tsumori desu",
          explain: "Pola bentuk kamus + つもりです digunakan untuk menyampaikan niat atau rencana perjalanan yang sudah kamu siapkan."
        },
        {
          id: "s2-c24-b",
          type: "audio-choice",
          instruction: "Dengarkan rencana wisata seorang pelancong berikut.",
          scenario: "Seseorang yang kamu temui di stasiun menceritakan jadwal wisatanya.",
          prompt: "Di mana ia akan menginap besok?",
          audio: "きょうはおてらをみて、あしたはふじさんのちかくのほてるにとまるよていです。",
          options: [
            "Di rumah temannya di pusat kota",
            "Di dalam kereta malam menuju Osaka",
            "Di hotel dekat Gunung Fuji",
            "Di perkemahan di pinggir pantai"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "富士山[ふじさん]の近[ちか]くのホテルに泊[と]まる予定[よてい]です berarti berencana menginap di hotel dekat Gunung Fuji."
        },
        {
          id: "s2-c24-c",
          type: "type-answer",
          instruction: "Tulis rencana kepulanganmu menggunakan pola ～予定[よてい]です.",
          scenario: "Teman perjalanan yang kamu temui di hotel menanyakan kapan jadwal pulangmu.",
          prompt: "Sampaikan: \"Saya berencana pulang dengan pesawat besok malam.\"",
          accepted: [
            "あしたのよる、ひこうきでかえるよていです",
            "あしたのよるひこうきでかえるよていです",
            "明日の夜、飛行機で帰る予定です",
            "明日の夜飛行機で帰る予定です",
            "あしたの よる、ひこうきで かえる よていです",
            "明日の 夜、飛行機で 帰る 予定です",
            "あしたのよる、ひこうきでかえるつもりです",
            "明日の夜、飛行機で帰るつもりです"
          ],
          answer: "明日[あした]の 夜[よる]、飛行機[ひこうき]で 帰[かえ]る 予定[よてい]です",
          answerRomaji: "Ashita no yoru, hikouki de kaeru yotei desu",
          explain: "Pola bentuk kamus + 予定[よてい]です cocok untuk menyampaikan jadwal perjalanan yang sudah pasti, seperti jadwal penerbangan pulang."
        },
        {
          id: "s2-c24-d",
          type: "audio-choice",
          instruction: "Dengarkan cerita wisatawan lain tentang jadwalnya hari ini.",
          scenario: "Di meja sarapan penginapan, seorang tamu membagikan rencana liburannya.",
          prompt: "Apa yang akan ia lakukan mulai sore hari?",
          audio: "ごぜんちゅうはびじゅつかんをみて、ごごからふぇりーでちいさなしまにあそびにいくつもりです。",
          options: [
            "Kembali ke bandara dengan kereta ekspres",
            "Pergi jalan-jalan ke pulau kecil naik feri",
            "Berbelanja oleh-oleh di dalam museum seni",
            "Mengikuti tur bus keliling kota di malam hari"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "午後[ごご]から berarti mulai siang/sore hari. フェリーで小[ちい]さな島[しま]に遊[あそ]びに行[い]く berarti pergi bermain/berwisata ke pulau kecil naik feri."
        },
        {
          id: "s2-c24-e",
          type: "audio-choice",
          instruction: "Dengarkan pertanyaan dari orang yang kamu temui saat berwisata, lalu pilih jawaban yang tepat.",
          scenario: "Seorang warga lokal yang ramah mengajakmu mengobrol di dekat stasiun.",
          prompt: "Jawaban mana yang paling sesuai untuk pertanyaan tersebut?",
          audio: "これからどちらへいかれるんですか。",
          options: [
            "はい、とても おいしかったです。",
            "いいえ、駅[えき]の 中[なか]に あります。",
            "昨日[きのう]の 夜[よる]、帰[かえ]りました。",
            "これから 城[しろ]を 見[み]に 行[い]く つもりです。"
          ],
          optionRomajis: [
            "Hai, totemo oishikatta desu.",
            "Iie, eki no naka ni arimasu.",
            "Kinou no yoru, kaerimashita.",
            "Korekara shiro o mini iku tsumori desu."
          ],
          answer: 3,
          explain: "どちらへ行[い]かれるんですか adalah pertanyaan sopan untuk 'mau pergi ke mana?'. Menjawab これから城[しろ]を見[み]に行[い]くつもりです menyatakan rencana kunjungan berikutnya."
        }
      ]
    },
    "25": {
      candoNo: "25",
      lesson: 6,
      items: [
        {
          id: "s2-c25-a",
          type: "type-answer",
          instruction: "Tulis pertanyaan sopan kepada penumpang sekitar di peron.",
          scenario: "Kamu ragu apakah kereta di depanmu berhenti di Stasiun Shinjuku.",
          prompt: "Tanyakan: \"Apakah kereta ini berhenti di Shinjuku?\"",
          accepted: [
            "このでんしゃはしんじゅくにとまりますか",
            "この電車は新宿に止まりますか",
            "この でんしゃは しんじゅくに とまりますか",
            "この 電車は 新宿に 止まりますか"
          ],
          answer: "この 電車[でんしゃ]は 新宿[しんじゅく]に 止[と]まりますか",
          answerRomaji: "Kono densha wa Shinjuku ni tomarimasu ka",
          explain: "Gunakan partikel に dengan kata kerja 止[と]まる (berhenti): [nama stasiun] に止[と]まりますか."
        },
        {
          id: "s2-c25-b",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman di dalam kereta berikut.",
          scenario: "Kereta tiba-tiba melambat dan terdengar suara kondektur.",
          prompt: "Apa yang disampaikan dalam pengumuman?",
          audio: "おきゃくさまにごあんないいたします。このでんしゃはじこにより、じゅっぷんほどおくれております。",
          options: [
            "Kereta tiba sepuluh menit lebih awal dari jadwal",
            "Kereta berhenti beroperasi karena hujan lebat",
            "Semua penumpang diminta pindah ke gerbong depan",
            "Kereta terlambat sekitar sepuluh menit karena kecelakaan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "事故[じこ]により berarti akibat kecelakaan, dan 10分[じゅっぷん]ほど遅[おく]れております adalah bentuk sopan dari 'terlambat sekitar 10 menit'."
        },
        {
          id: "s2-c25-c",
          type: "type-answer",
          instruction: "Tulis pertanyaan singkat kepada penumpang sekitar mengenai lokasi transit.",
          scenario: "Kamu ingin menuju bandara tetapi tidak yakin di stasiun mana harus berpindah jalur.",
          prompt: "Tanyakan: \"Di mana saya harus pindah kereta (transit)?\"",
          accepted: [
            "どこでのりかえますか",
            "どこで乗り換えますか",
            "どこで乗換えますか",
            "どこで のりかえますか",
            "どこで 乗り換えますか",
            "どこでのりかえたらいいですか",
            "どこで乗り換えたらいいですか"
          ],
          answer: "どこで 乗[の]り 換[か]えますか",
          answerRomaji: "Doko de norikaemasu ka",
          explain: "Kata kerja 乗[の]り換[か]えます berarti berpindah/transit kereta atau bus. Tambahkan partikel で setelah どこ untuk menanyakan tempatnya."
        },
        {
          id: "s2-c25-d",
          type: "audio-choice",
          instruction: "Dengarkan pengumuman di dalam kereta saat mendekati stasiun tujuan.",
          scenario: "Kereta mulai melambat menjelang Stasiun Minato.",
          prompt: "Peringatan apa yang disampaikan dalam pengumuman?",
          audio: "まもなく、みなと、みなとです。おおりのさいは、おわすれもののないよう、あしもとにごちゅういください。",
          options: [
            "Pintu sisi kanan tidak akan dibuka sama sekali",
            "Kereta akan langsung kembali ke stasiun keberangkatan",
            "Jangan sampai ada barang tertinggal dan perhatikan langkah kaki saat turun",
            "Penumpang diminta membeli tiket baru sebelum turun"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "お忘[わす]れ物[もの]のないよう berarti agar tidak ada barang tertinggal, dan 足元[あしもと]にご注意[ちゅうい]ください berarti berhati-hatilah dengan langkah kaki/celah peron."
        },
        {
          id: "s2-c25-e",
          type: "audio-choice",
          instruction: "Dengarkan percakapan singkat di gerbang tiket stasiun berikut.",
          scenario: "Kartu IC di ponselmu tidak terbaca saat ditempelkan ke mesin gerbang.",
          prompt: "Apa saran yang diberikan oleh orang di dekatmu?",
          audio: "もばいるあいしーかーどがかいさつではんのうしません。――えきいんさんのいるまどぐちできいてみてください。",
          options: [
            "駅員[えきいん]さんの いる 窓口[まどぐち]で 聞[き]いて みる",
            "ホームで 新[あたら]しい 電車[でんしゃ]を 待[ま]つ",
            "そのまま 改札[かいさつ]を 通[とお]り 抜[ぬ]ける",
            "電車[でんしゃ]の 中[なか]で 寝[ね]て 待[ま]つ"
          ],
          optionRomajis: [
            "Ekiin-san no iru madoguchi de kiite miru",
            "Hoomu de atarashii densha o matsu",
            "Sono mama kaisatsu o toorinukeru",
            "Densha no naka de nete matsu"
          ],
          answer: 0,
          explain: "反応[はんのう]しません berarti tidak merespons/tidak terbaca. Saran yang tepat adalah bertanya di 駅員[えきいん]さんのいる窓口[まどぐち] (loket yang ada petugas stasiunnya)."
        }
      ]
    },
    "26": {
      candoNo: "26",
      lesson: 6,
      items: [
        {
          id: "s2-c26-a",
          type: "type-answer",
          instruction: "Tulis kesan positif tentang perjalananmu menggunakan ～て、よかったです.",
          scenario: "Sepulang liburan, rekan kerjamu bertanya bagaimana perjalananmu.",
          prompt: "Sampaikan: \"Saya senang karena bisa pergi ke berbagai tempat.\"",
          accepted: [
            "いろいろなところにいけて、よかったです",
            "いろいろなところにいけてよかったです",
            "いろいろなところに行けて、よかったです",
            "いろいろなところに行けてよかったです",
            "いろいろな ところに いけて、よかったです",
            "いろいろな ところに 行けて、よかったです"
          ],
          answer: "いろいろな ところに 行[い]けて、よかったです",
          answerRomaji: "Iroiro na tokoro ni ikete, yokatta desu",
          explain: "Bentuk potensial 行[い]ける diubah ke bentuk て (行[い]けて) lalu diikuti よかったです untuk menyatakan rasa senang karena berhasil melakukan sesuatu."
        },
        {
          id: "s2-c26-b",
          type: "audio-choice",
          instruction: "Dengarkan kesan perjalanan temanmu berikut.",
          scenario: "Temanmu bercerita tentang pengalamannya saat berkunjung ke taman hiburan.",
          prompt: "Hal apa yang disayangkan oleh temanmu?",
          audio: "あめがつよくて、しょーがみられなくてざんねんでした。でも、りょうりはおいしかったです。",
          options: [
            "Makanannya tidak enak dan mahal",
            "Tidak bisa menonton pertunjukan karena hujan deras",
            "Ketinggalan kereta terakhir saat pulang",
            "Kehilangan dompet di dekat pintu masuk"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "ショーが見[み]られなくて残念[ざんねん]でした berarti 'sangat disayangkan karena tidak bisa menonton pertunjukan'. でも menandai hal positif setelahnya."
        },
        {
          id: "s2-c26-c",
          type: "type-answer",
          instruction: "Tulis dua kesan positif tentang perjalananmu menggunakan pola ～し、～でした.",
          scenario: "Sepulang liburan, kamu menceritakan makanan dan warga setempat kepada rekanmu.",
          prompt: "Sampaikan: \"Makanannya juga enak dan orang-orangnya juga ramah.\"",
          accepted: [
            "りょうりもおいしかったし、ひともしんせつでした",
            "料理もおいしかったし、人も親切でした",
            "りょうりも おいしかったし、ひとも しんせつでした",
            "料理も おいしかったし、人も 親切でした",
            "りょうりはおいしいし、ひともしんせつでした",
            "料理はおいしいし、人も親切でした"
          ],
          answer: "料理[りょうり]も おいしかったし、人[ひと]も 親切[しんせつ]でした",
          answerRomaji: "Ryouri mo oishikatta shi, hito mo shinsetsu deshita",
          explain: "Pola ～し、～でした dipakai untuk menggabungkan beberapa kesan positif mengenai suatu perjalanan secara alami."
        },
        {
          id: "s2-c26-d",
          type: "audio-choice",
          instruction: "Dengarkan kesan terbaik seorang teman setelah berlibur berikut.",
          scenario: "Temanmu bercerita tentang momen favoritnya saat mengunjungi pasar pagi.",
          prompt: "Pengalaman apa yang paling berkesan bagi temanmu?",
          audio: "いちばんたのしかったのは、あさいちばでできたてのかいせんどんをたべたことです。ねだんもおてごろでした。",
          options: [
            "Membeli jaket musim dingin dengan harga sangat mahal",
            "Menyantap kaisendon segar di pasar pagi dengan harga terjangkau",
            "Menonton konser musik sampai larut malam di hotel",
            "Mengendarai sepeda mengelilingi gunung saat hujan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 1,
          explain: "できたて berarti baru saja jadi/masih segar. お手頃[てごろ] berarti harganya terjangkau atau pas di kantong."
        },
        {
          id: "s2-c26-e",
          type: "audio-choice",
          instruction: "Dengarkan cerita kendala perjalanan pulang berikut.",
          scenario: "Rekanmu menceritakan kontras antara pemandangan dan perjalanan pulang.",
          prompt: "Apa kendala yang dialami saat pulang menurut audio?",
          audio: "けしきはさいこうでしたが、かえりのばすがじゅうたいしていて、よていよりいちじかんもおそくつきました。",
          options: [
            "Dompetnya hilang di terminal bus",
            "Harga tiket bus naik dua kali lipat",
            "Jalanan ditutup total karena salju tebal",
            "Bus pulang terkena macet sehingga tiba satu jam lebih lambat"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 3,
          explain: "渋滞[じゅうたい]していて berarti terjebak kemacetan. 予定[よてい]より1時間[いちじかん]も遅[おそ]く着[つ]きました berarti tiba satu jam lebih lambat dari jadwal."
        }
      ]
    },
    "27": {
      candoNo: "27",
      lesson: 6,
      items: [
        {
          id: "s2-c27-a",
          type: "type-answer",
          instruction: "Tulis kalimat penutup singkat untuk unggahan foto liburan di SNS.",
          scenario: "Kamu mengunggah foto terbaik liburanmu ke media sosial.",
          prompt: "Tulis: \"Itu adalah perjalanan yang sangat menyenangkan.\"",
          accepted: [
            "とてもたのしいりょこうでした",
            "とても楽しい旅行でした",
            "とても たのしい りょこうでした",
            "とても 楽しい 旅行でした",
            "すごくたのしいりょこうでした",
            "すごく楽しい旅行でした",
            "たのしいりょこうでした",
            "楽しい旅行でした"
          ],
          answer: "とても 楽[たの]しい 旅行[りょこう]でした",
          answerRomaji: "Totemo tanoshii ryokou deshita",
          explain: "Bentuk lampau untuk kata benda tetap pakai でした: とても楽[たの]しい旅行[りょこう]でした (bukan 楽[たの]しかった旅行[りょこう]です yang kurang natural di akhir postingan)."
        },
        {
          id: "s2-c27-b",
          type: "audio-choice",
          instruction: "Dengarkan isi postingan SNS wisata berikut, lalu pilih pernyataan yang benar.",
          scenario: "Seorang teman menulis pengalamannya berlibur ke Hakone akhir pekan lalu.",
          prompt: "Apa kesan penulis tentang perjalanan ke Hakone?",
          audio: "しゅうまつにはこねにいきました。ふじさんがきれいにはれていて、おんせんもさいこうでした。またいきたいです。",
          options: [
            "Cuacanya mendung dan Gunung Fuji tidak terlihat sama sekali",
            "Pemandian air panasnya sedang tutup selama akhir pekan",
            "Gunung Fuji terlihat cerah, air panasnya luar biasa, dan ingin pergi lagi",
            "Perjalanannya terlalu melelahkan sehingga tidak ingin kembali"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "きれいにはれていて berarti langit cerah sehingga Gunung Fuji terlihat jelas. 最高[さいこう]でした berarti luar biasa/terbaik, dan また行[い]きたいです berarti ingin pergi lagi."
        },
        {
          id: "s2-c27-c",
          type: "type-answer",
          instruction: "Tulis kalimat rekomendasi singkat untuk menutup unggahan liburan di SNS.",
          scenario: "Kamu selesai bercerita tentang tempat wisata indah di akun media sosialmu.",
          prompt: "Tulis: \"Semuanya juga silakan coba pergi ke sana!\"",
          accepted: [
            "みなさんもぜひいってみてください",
            "皆さんもぜひ行ってみてください",
            "みなさんもぜひ行ってみてください",
            "みなさんも ぜひ いって みて ください",
            "皆さんも ぜひ 行って みて ください"
          ],
          answer: "みなさんも ぜひ 行[い]って みて ください",
          answerRomaji: "Mina-san mo zehi itte mite kudasai",
          explain: "Kata ぜひ berarti 'sangat/pastikan (coba lakukan)' dan sering dipasangkan dengan ～てみてください untuk mengajak pengikut SNS mencoba tempat wisata."
        },
        {
          id: "s2-c27-d",
          type: "audio-choice",
          instruction: "Dengarkan ringkasan unggahan SNS wisata Kanazawa berikut.",
          scenario: "Seorang teman membagikan pengalamannya liburan singkat selama dua hari satu malam.",
          prompt: "Apa yang dilakukan penulis di Kanazawa?",
          audio: "かなざわにいっぱくふつかでいきました。ふるいまちなみでしゃしんをたくさんとって、えすえぬえすにとうこうしました。またいきたいです。",
          options: [
            "Mengambil banyak foto di kawasan kota tua lalu mengunggahnya ke SNS",
            "Menghadiri rapat bisnis selama lima hari penuh",
            "Menginap di rumah sakit karena demam tinggi",
            "Mengikuti lomba lari maraton di tepi pantai"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 0,
          explain: "一泊二日[いっぱくふつか] berarti dua hari satu malam. 投稿[とうこう]しました berarti mengunggah (posting) ke media sosial."
        },
        {
          id: "s2-c27-e",
          type: "audio-choice",
          instruction: "Dengarkan alasan penulis merekomendasikan sebuah kafe wisata di SNS.",
          scenario: "Kamu membaca ulasan singkat kafe di caption unggahan foto liburan.",
          prompt: "Mengapa kafe tersebut cocok untuk kenang-kenangan perjalanan?",
          audio: "このかふぇは、えきからちかいし、でざーともかわいいので、りょこうのおもいでづくりにぴったりです。",
          options: [
            "Karena buka 24 jam penuh tanpa hari libur",
            "Karena semua menu diberikan gratis bagi wisatawan asing",
            "Karena dekat dari stasiun dan makanan penutupnya lucu/menarik",
            "Karena terletak jauh di dalam hutan pegunungan"
          ],
          optionRomajis: ["", "", "", ""],
          answer: 2,
          explain: "駅[えき]から近[ちか]いし berarti dekat dari stasiun, dan デザートもかわいい berarti makanan penutupnya juga lucu. 思[おも]い出[で]づくり berarti membuat kenangan."
        }
      ]
    }
  };

  Object.assign(T, tests);
})(typeof window !== "undefined" ? window : globalThis);
