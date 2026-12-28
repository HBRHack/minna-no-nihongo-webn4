/* FONDASI LANJUTAN JLPT N4 (PENGGANTI BAB 0 PEMULA KHUSUS MINNA NO NIHONGO II)
 * Peta ringkas 6 konjugasi inti, Sonkeigo vs Kenjougo, Otomatis vs Sengaja, serta Aspek & Dugaan.
 * Seluruh kanji pada field teks memakai format furigana ketat 漢字[かな]; field audio bersih untuk TTS.
 */
window.MNN_N4_FONDASI = {
  title: "Fondasi Lanjutan JLPT N4 — 13 Pilar Kelas Kata Plain, Partikel, Konjugasi, Keigo, Pengandaian, Konektor & Trik MCQ",
  subtitle: "Rangkuman visual terstruktur Bab 26–50: panduan sambungan Bentuk Biasa/Plain (Kata Kerja · Kata Benda + の/な/だ · Kata Sifat-い · Kata Sifat-な · Kata Keterangan), partikel lanjutan, 6 konjugasi inti + matriks 4 waktu, 尊敬語[そんけいご] vs 謙譲語[けんじょうご], memberi-menerima 3 level, 自動詞[じどうし] vs 他動詞[たどうし], 4 pengandaian, tujuan/perubahan (ために・ように), nominalisasi/tanya sisipan/kutipan, aspek/dugaan, adverbia/penghubung, & 5 trik cepat MCQ N4.",
  categories: [
    { id: "konjugasi", label: "⚙️ Konjugasi, Waktu & Partikel", desc: "6 konjugasi inti N4, matriks 4 waktu, kelas kata plain, & peta partikel lanjutan N4." },
    { id: "pasangan_keigo", label: "🤝 自動詞[じどうし]・他動詞[たどうし] & Keigo", desc: "Pasangan otomatis vs sengaja, Keigo 4 lapis, dan memberi-menerima 3 level sosial." },
    { id: "pola_kembar", label: "⚖️ Pola Kembar & Pengandaian", desc: "Pembeda aspek waktu, 4 dugaan, 4 bentuk pengandaian (と・ば・たら・なら), serta tujuan & perubahan (ために・ように)." },
    { id: "konektor_n4", label: "🔗 Adverbia, Penghubung & Kutipan", desc: "Penghubung alasan/kontras (のに・ために・ので・し・ながら), nominalisasi (のは・のが・のを), tanya sisipan, & kutipan instruksi." },
    { id: "trik_n4", label: "⚡ Trik Cepat MCQ N4", desc: "5 jurus eliminasi & kunci jebakan khas ujian JLPT N4 (Pasif/Kausatif, Dugaan, Keigo, Pengandaian, & Sambungan)." }
  ],
  cards: [
    {
      id: "konjugasi6",
      category: "konjugasi",
      badge: "Pilar 1 · 6 Konjugasi Inti",
      title: "Peta 6 Konjugasi Lanjutan N4 (Bab 27–48)",
      summary: "Kuasai rumus pembentukan Golongan I, Golongan II, dan Golongan III (する・来[く]る) untuk keenam bentuk kerja utama JLPT N4 beserta jebakan vokal dan partikelnya.",
      why: "Di level N5 kamu baru bisa menyatakan fakta dasar (makan, pergi, sudah, tidak). Begitu masuk Bab 26–50 dan dunia kerja Jepang, kamu langsung dituntut mengungkapkan kemampuan, rencana pribadi, perintah keselamatan pabrik, syarat logis, kejadian yang menimpamu, hingga disuruh atasan—semuanya bergantung pada 6 perubahan kata kerja ini.",
      analogy: "Bayangkan 3 golongan kata kerja sebagai 3 merek mesin dengan 1 tombol penyetel vokal. Pada Golongan I, ujung bunyi -i sebelum ます bertindak seperti tombol geser vokal: geser ke -e untuk Potensial & Perintah, geser ke -o untuk Maksud/Ajakan, dan geser ke -a untuk Pasif & Kausatif. Golongan II cukup ganti akhiran る, sedangkan Golongan III hanya dua kata spesial (する dan 来[く]る).",
      formula: "Golongan I: geser vokal akhir -i → (-e / -o / -a) ＋ akhiran baru ｜ Golongan II: akar kata kerja ＋ (られる / よう / ろ / れば / させる)",
      formulaRomaji: "Golongan I: geser vokal akhir -i -> (-e / -o / -a) + akhiran baru | Golongan II: akar kata kerja + (rareru / you / ro / reba / saseru)",
      formulaId: "Kunci 6 konjugasi N4: kenali golongan dari bunyi sebelum ます (atau akhiran bentuk kamus), lalu geser vokal / tempel akhiran sesuai tujuannya.",
      subFormulas: [
        {
          label: "Potensial & Syarat ば (baris -e)",
          jp: "[Kata Kerja Golongan I baris -e] ＋ る / ば ｜ [Akar Golongan II] ＋ られる / れば",
          romaji: "[Kata Kerja Golongan I baris -e] + ru / ba | [Akar Golongan II] + rareru / reba",
          id: "Bisa melakukan / jika syarat terpenuhi (する→できる・すれば, 来[く]る→来[こ]られる・来[く]れば)."
        },
        {
          label: "Maksud / Ajakan (baris -o)",
          jp: "[Kata Kerja Golongan I baris -o] ＋ う ｜ [Akar Golongan II] ＋ よう",
          romaji: "[Kata Kerja Golongan I baris -o] + u | [Akar Golongan II] + you",
          id: "Ayo melakukan / niat pribadi (する→しよう, 来[く]る→来[こ]よう)."
        },
        {
          label: "Pasif & Kausatif (baris -a)",
          jp: "[Kata Kerja Golongan I baris -a] ＋ れる / せる ｜ [Akar Golongan II] ＋ られる / させる",
          romaji: "[Kata Kerja Golongan I baris -a] + reru / seru | [Akar Golongan II] + rareru / saseru",
          id: "Dikenai aksi (pasif) atau menyuruh/mengizinkan (kausatif). Akhir い wajib geser ke わ!"
        }
      ],
      points: [
        {
          label: "1. Bentuk Potensial (可能形[かのうけい] · Bab 27) — Bisa / Mampu",
          jp: "Golongan I: -i → -e ＋ る (書[か]ける) ｜ Golongan II: ＋ られる (食[た]べられる) ｜ Golongan III: する → できる・来[く]る → 来[こ]られる",
          romaji: "Golongan I: -i -> -e + ru (kakeru) | Golongan II: + rareru (taberareru) | Golongan III: suru -> dekiru, kuru -> korareru",
          id: "Menyatakan kemampuan atau kemungkinan. Semua kata kerja potensial berubah menjadi Golongan II dan objeknya umumnya memakai partikel が.",
          note: "Jebakan: 見[み]えます / 聞[き]こえます (terlihat/terdengar alami tanpa usaha) berbeda dengan 見[み]られます / 聞[き]けます (bisa melihat/mendengar karena kesempatan atau izin).",
          audio: "かける。たべられる。できる。こられる。"
        },
        {
          label: "2. Bentuk Maksud / Volisional (意向形[いこうけい] · Bab 31) — Ayo / Niat",
          jp: "Golongan I: -i → -o ＋ う (行[い]こう) ｜ Golongan II: ＋ よう (食[た]べよう) ｜ Golongan III: する → しよう・来[く]る → 来[こ]よう",
          romaji: "Golongan I: -i -> -o + u (ikou) | Golongan II: + you (tabeyou) | Golongan III: suru -> shiyou, kuru -> koyou",
          id: "Bentuk ajakan kasual ('ayo...') sekaligus inti pola niat [Kata Kerja Bentuk Maksud] ＋ と ＋ 思[おも]っています ('saya berniat...').",
          note: "Pada Golongan I, vokal -i berubah ke baris -o (い→お, き→こ, し→そ, ち→と, に→の, び→ぼ, み→も, り→ろ) lalu ditambah う.",
          audio: "いこう。たべよう。しよう。こよう。"
        },
        {
          label: "3. Bentuk Perintah & Larangan (命令形[めいれいけい]・禁止形[きんしけい] · Bab 33)",
          jp: "命令形[めいれいけい]: Golongan I (-e: 書[か]け)・Golongan II (＋ ろ: 見[み]ろ)・Golongan III (しろ・来[こ]い) ｜ 禁止形[きんしけい]: [Kata Kerja Bentuk Kamus] ＋ な (書[か]くな・するな・来[く]るな)",
          romaji: "Meireikei: Golongan I (-e: kake), Golongan II (+ ro: miro), Golongan III (shiro, koi) | Kinshikei: [Kata Kerja Bentuk Kamus] + na (kaku na, suru na, kuru na)",
          id: "Dipakai pada kondisi darurat, rambu keselamatan, sorakan, atau perintah tegas. Bentuk larangan langsung menempelkan な pada Bentuk Kamus.",
          note: "Jebakan: Untuk larangan, JANGAN ubah 来[く]る menjadi 来[こ]るな atau 来[こ]な — wajib Bentuk Kamus utuh 来[く]るな (kuru na).",
          audio: "かけ。みろ。しろ。こい。かくな。するな。くるな。"
        },
        {
          label: "4. Bentuk Syarat (条件形[じょうけんけい] ～ば & ～たら・～と・～なら · Bab 35)",
          jp: "～ば: Golongan I (-e ＋ ば: 押[お]せば)・Golongan II (＋ れば: 見[み]れば)・Golongan III (すれば・来[く]れば) ｜ いい → よければ ｜ ～たら / ～と / [Kata Benda] ＋ なら",
          romaji: "-ba: Golongan I (-e + ba: oseba), Golongan II (+ reba: mireba), Golongan III (sureba, kureba) | ii -> yokereba | -tara / -to / [Kata Benda] + nara",
          id: "～ば untuk syarat logis & pola ～ば～ほど; ～たら untuk syarat setelah kejadian/lampau; ～と untuk akibat pasti/mekanis/petunjuk jalan; [Kata Benda] ＋ なら untuk menanggapi topik atau saran.",
          note: "Pengecualian wajib: Kata sifat いい menjadi よければ (BUKAN いければ). Klausa belakang ～と dan ～ば (aksi sengaja) tidak boleh berisi perintah atau keinginan.",
          audio: "おせば。みれば。すれば。くれば。よければ。"
        },
        {
          label: "5. Bentuk Pasif (受身形[うけみけい] · Bab 37) — Dikenai / Dirugikan",
          jp: "Golongan I: -i → -a ＋ れる (書[か]かれる・買[か]われる) ｜ Golongan II: ＋ られる (褒[ほ]められる) ｜ Golongan III: する → される・来[く]る → 来[こ]られる",
          romaji: "Golongan I: -i -> -a + reru (kakareru, kawareru) | Golongan II: + rareru (homerareru) | Golongan III: suru -> sareru, kuru -> korareru",
          id: "Dipakai untuk pasif langsung, pasif dirugikan (迷惑[めいわく]の 受身[うけみ]: 雨[あめ]に 降[ふ]られる), dan pasif karya/benda (～によって 作[つく]られる).",
          note: "Jebakan Golongan I berakhiran い (買[か]います・言[い]います): wajib berubah menjadi わ (買[か]われる・言[い]われる), BUKAN あ.",
          audio: "かかれる。かわれる。ほめられる。される。こられる。"
        },
        {
          label: "6. Bentuk Kausatif & Kausatif-Pasif (使役形[しえきけい]・使役受身形[しえきうけみけい] · Bab 48)",
          jp: "使役形[しえきけい]: Golongan I (-a ＋ せる: 書[か]かせる・買[か]わせる)・Golongan II (＋ させる)・Golongan III (させる・来[こ]させる) ｜ 使役受身形[しえきうけみけい]: ＋ られる / Golongan I singkat ～される",
          romaji: "Shiekikei: Golongan I (-a + seru: kakaseru, kawaseru), Golongan II (+ saseru), Golongan III (saseru, kosaseru) | Shieki-ukemikei: + rareru / Golongan I singkat -sareru",
          id: "使役形[しえきけい] menyatakan menyuruh atau mengizinkan (intransitif pakai を, transitif pakai に). 使役受身形[しえきうけみけい] menyatakan terpaksa/disuruh melakukan oleh atasan (例[れい]: 待[ま]たされました / 書[か]かされました).",
          note: "Pola izin paling sopan di kantor: [Kata Kerja Kausatif Bentuk て] ＋ いただけませんか (Bolehkah saya diizinkan...). Untuk akhir す (話[はな]す), kausatif-pasif tidak disingkat: 話[はな]させられる.",
          audio: "かかせる。かわせる。させる。こさせる。またされました。"
        }
      ],
      examples: [
        {
          jp: "毎日[まいにち] 練習[れんしゅう]すれば、漢字[かんじ]が 書[か]けるように なります。",
          romaji: "Mainichi renshuu sureba, kanji ga kakeru you ni narimasu.",
          id: "Kalau berlatih setiap hari, Anda akan menjadi bisa menulis kanji.",
          audio: "まいにち れんしゅうすれば、かんじが かけるように なります。"
        },
        {
          jp: "来年[らいねん] 日本[にほん]で 働[はたら]こうと 思[おも]って います。",
          romaji: "Rainen Nihon de hatarakou to omotte imasu.",
          id: "Saya berniat bekerja di Jepang tahun depan.",
          audio: "らいねん にほんで はたらこうと おもっています。"
        },
        {
          jp: "危[あぶ]ないですから、動[うご]いている 機械[きかい]に 触[さわ]るな。",
          romaji: "Abunai desu kara, ugoite iru kikai ni sawaru na.",
          id: "Karena berbahaya, jangan menyentuh mesin yang sedang bergerak!",
          audio: "あぶないですから、うごいている きかいに さわるな。"
        },
        {
          jp: "社長[しゃちょう]に 仕事[しごと]を 褒[ほ]められて、とても うれしかったです。",
          romaji: "Shachou ni shigoto o homerarete, totemo ureshikatta desu.",
          id: "Saya sangat senang karena pekerjaan saya dipuji oleh Direktur.",
          audio: "しゃちょうに しごとを ほめられて、とても うれしかったです。"
        },
        {
          jp: "工場長[こうじょうちょう]は 新人[しんじん]に 安全[あんぜん]ルールを 覚[おぼ]えさせました。",
          romaji: "Koujouchou wa shinjin ni anzen ruuru o oboesasemashita.",
          id: "Kepala pabrik menyuruh karyawan baru menghafal aturan keselamatan.",
          audio: "こうじょうちょうは しんじんに あんぜんルールを おぼえさせました。"
        }
      ],
      nonExamples: [
        {
          rightJp: "危[あぶ]ない！ その ボタンに 触[さわ]るな。",
          rightRomaji: "Abunai! Sono botan ni sawaru na.",
          rightId: "Bahaya! Jangan sentuh tombol itu! (Bentuk Kamus ＋ な)",
          wrongJp: "危[あぶ]ない！ その ボタンに 触[さわ]れな。",
          wrongRomaji: "Abunai! Sono botan ni sawarena.",
          why: "禁止形[きんしけい] (bentuk larangan) selalu memakai Bentuk Kamus utuh ＋ な (触[さわ]るな・来[く]るな), bukan baris -e atau bentuk -ない."
        },
        {
          rightJp: "雨[あめ]に 降[ふ]られて、服[ふく]が ぬれました。",
          rightRomaji: "Ame ni furarete, fuku ga nuremashita.",
          rightId: "Kehujanan (dirugikan oleh hujan), sehingga baju saya basah.",
          wrongJp: "雨[あめ]を 降[ふ]られて、服[ふく]が ぬれました。",
          wrongRomaji: "Ame o furarete, fuku ga nuremashita.",
          why: "Pada kalimat pasif (受身形[うけみけい]), pihak/hal yang menjadi sumber aksi (seperti 雨[あめ] atau 先生[せんせい]) selalu ditandai partikel に, bukan を."
        },
        {
          rightJp: "会社[かいしゃ]へ 行[い]く前[まえ]に、よく 考[かんが]えてから 返事[へんじ]しよう。",
          rightRomaji: "Kaisha e iku mae ni, yoku kangaete kara henji shiyou.",
          rightId: "Sebelum pergi ke perusahaan, ayo balas setelah memikirkannya baik-baik.",
          wrongJp: "会社[かいしゃ]へ 行[い]く前[まえ]に、よく 考[かんが]えてから 返事[へんじ]すろう。",
          wrongRomaji: "Kaisha e iku mae ni, yoku kangaete kara henji surou.",
          why: "Kata kerja Golongan III する bentuk maksudnya adalah しよう (bukan すろう), dan 来[く]る menjadi 来[こ]よう (bukan 来[く]ろう)."
        }
      ],
      miniCheck: [
        {
          id: "mc_f1_1",
          prompt: "Pilih bentuk Pasif (受身形[うけみけい]) yang tepat untuk kalimat 'Saya ditanya jalan oleh turis asing':",
          promptJp: "外国[がいこく]の 人[ひと]に 道[みち]を （　　　）。",
          promptRomaji: "Gaikoku no hito ni michi o (      ).",
          options: [
            { jp: "聞[き]かれました", romaji: "kikaremashita" },
            { jp: "聞[き]けました", romaji: "kikemashita" },
            { jp: "聞[き]かせました", romaji: "kikasemashita" }
          ],
          answer: 0,
          feedbackRight: "Tepat! 聞[き]く (Golongan I) digeser ke baris -a menjadi 聞[き]かれる → 聞[き]かれました (ditanya).",
          feedbackWrong: "聞[き]けます itu Potensial (bisa mendengar), sedangkan 聞[き]かせます itu Kausatif (menyuruh/memperdengarkan). Untuk pasif pakai baris -a ＋ れる → 聞[き]かれました."
        },
        {
          id: "mc_f1_2",
          prompt: "Rambu larangan di pabrik melarang pekerja masuk ke area mesin. Mana penulisan Bentuk Larangan (禁止形[きんしけい]) yang benar untuk 来[く]る (datang)?",
          promptJp: "ここへ （　　　）！",
          promptRomaji: "Koko e (      )!",
          options: [
            { jp: "来[こ]るな", romaji: "koru na" },
            { jp: "来[く]るな", romaji: "kuru na" },
            { jp: "来[こ]いな", romaji: "koi na" }
          ],
          answer: 1,
          feedbackRight: "Benar! Bentuk larangan selalu menempelkan な pada Bentuk Kamus utuh: 来[く]る ＋ な → 来[く]るな.",
          feedbackWrong: "Jangan ubah vokal 来[く]る saat membuat larangan! Tempelkan な langsung ke Bentuk Kamus utuh → 来[く]るな."
        }
      ]
    },
    {
      id: "keigo",
      category: "pasangan_keigo",
      badge: "Pilar 2 · Keigo (Bab 49–50)",
      title: "Peta 尊敬語[そんけいご] vs 謙譲語[けんじょうご] (Sopan Meninggikan vs Merendahkan Diri)",
      summary: "Jangan pernah tertukar arah kesopanan: 尊敬語[そんけいご] meninggikan tindakan lawan bicara/atasan (Bab 49), sedangkan 謙譲語[けんじょうご] merendahkan tindakan diri sendiri saat berinteraksi dengan atasan/klien (Bab 50).",
      why: "Di wawancara kerja (面接[めんせつ]), kantor, atau pabrik Jepang, memakai bentuk sopan biasa (～ます) saja sering dianggap kurang menghormati tamu, atasan, atau klien. Kesalahan paling umum pemula bukan lupa kata kerjanya, melainkan terbalik memakai kata meninggikan untuk diri sendiri (misal mengaku diri sendiri 召[め]し上[あ]がります).",
      analogy: "Bayangkan dua lift di gedung perusahaan: Lift Naik (尊敬語[そんけいご]) hanya dipakai untuk tindakan ATASAN, TAMU, atau KLIEN agar posisi mereka terhormat di atas. Lift Turun (謙譲語[けんじょうご]) hanya dipakai untuk tindakan DIRI SENDIRI (atau keluarga/tim internal terhadap orang luar) sebagai tanda hormat.",
      formula: "尊敬語[そんけいご] (Aksi Atasan): お ＋ [Kata Kerja Akar ます] ＋ に ＋ なります ｜ 謙譲語[けんじょうご] (Aksi Saya): お ＋ [Kata Kerja Akar ます] ＋ します ／ ご ＋ [Kata Benda Serapan China] ＋ します",
      formulaRomaji: "Sonkeigo (Aksi Atasan): o + [Kata Kerja Akar masu] + ni + narimasu | Kenjougo (Aksi Saya): o + [Kata Kerja Akar masu] + shimasu / go + [Kata Benda Serapan China] + shimasu",
      formulaId: "Selalu cek siapa subjek pelakunya sebelum memilih kata: Pelaku Atasan/Tamu = Lift Naik (尊敬語[そんけいご]); Pelaku Saya = Lift Turun (謙譲語[けんじょうご]).",
      subFormulas: [
        {
          label: "Rumus Umum 尊敬語[そんけいご] (Bab 49)",
          jp: "お ＋ [Kata Kerja Akar ます] ＋ に ＋ なります ｜ [Kata Kerja Pasif] (dipakai sebagai hormat ringan) ｜ ご ＋ [Kata Benda] ＋ なさいます",
          romaji: "o + [Kata Kerja Akar masu] + ni + narimasu | [Kata Kerja Pasif] | go + [Kata Benda] + nasaimasu",
          id: "Untuk tindakan atasan/tamu selain kelompok kata kerja spesial (いらっしゃる・おっしゃる・なさる, dll.)."
        },
        {
          label: "Rumus Umum 謙譲語[けんじょうご] (Bab 50)",
          jp: "お ＋ [Kata Kerja Akar ます] ＋ します ｜ ご ＋ [Kata Benda] ＋ します ｜ ～て ＋ いただきます",
          romaji: "o + [Kata Kerja Akar masu] + shimasu | go + [Kata Benda] + shimasu | -te + itadakimasu",
          id: "Untuk tindakan diri sendiri yang ditujukan kepada atasan/tamu (contoh: お持[も]ちします, ご案内[あんない]します)."
        },
        {
          label: "丁重語[ていちょうご] (Formal Netral ke Pendengar)",
          jp: "[Kata Benda] ＋ と ＋ 申[もう]します ｜ [Kata Benda] ＋ で ＋ ございます ｜ 参[まい]ります・おります・いたします",
          romaji: "[Kata Benda] + to + moushimasu | [Kata Benda] + de + gozaimasu | mairimasu, orimasu, itashimasu",
          id: "Menjaga nada bicara sangat sopan kepada lawan bicara meskipun tidak langsung melibatkan aksi untuk mereka."
        }
      ],
      points: [
        {
          label: "1. Rumus Umum: お ＋ [Kata Kerja Akar ます] ＋ に ＋ なる vs お ＋ [Kata Kerja Akar ます] ＋ する / ご ＋ [Kata Benda] ＋ する",
          jp: "尊敬語[そんけいご]: お ＋ [Kata Kerja Akar ます] ＋ に ＋ なります ／ 謙譲語[けんじょうご]: お ＋ [Kata Kerja Akar ます] ＋ します ・ ご ＋ [Kata Benda] ＋ します",
          romaji: "Sonkeigo: o + [Kata Kerja Akar masu] + ni + narimasu / Kenjougo: o + [Kata Kerja Akar masu] + shimasu / go + [Kata Benda] + shimasu",
          id: "Atasan pulang → お帰[かえ]りに なります. Kita membawakan barang atasan → お持[も]ちします; memandu tamu → ご案内[あんない]します.",
          note: "Kata kerja 1 suku kata (見[み]ます・寝[ね]ます・います) dan kelompok [Kata Benda] ＋ します tidak memakai お～になります; gunakan bentuk spesial atau ご ＋ [Kata Benda] ＋ なさいます.",
          audio: "おかえりに なります。おもちします。ごあんないします。"
        },
        {
          label: "2. Ada / Pergi / Datang: いらっしゃる vs 参[まい]る・おる・伺[うかが]う",
          jp: "尊敬語[そんけいご]: いらっしゃいます ｜ 謙譲語[けんじょうご]: おります (ada) ・ 参[まい]ります (pergi/datang) ・ 伺[うかが]います (berkunjung)",
          romaji: "Sonkeigo: irasshaimasu | Kenjougo: orimasu (ada), mairimasu (pergi/datang), ukagaimasu (berkunjung)",
          id: "Untuk atasan: いらっしゃいます. Untuk diri sendiri: おります (berada), 参[まい]ります (pergi/datang secara formal), dan 伺[うかが]います (datang ke tempat atasan/perusahaan klien).",
          note: "Dalam wawancara kerja, pakai 御社[おんしゃ]へ 伺[うかが]います dan インドネシアから 参[まい]りました.",
          audio: "いらっしゃいます。おります。まいります。うかがいます。"
        },
        {
          label: "3. Makan & Minum: 召[め]し上[あ]がる vs いただく",
          jp: "尊敬語[そんけいご]: 召[め]し上[あ]がります ｜ 謙譲語[けんじょうご]: いただきます",
          romaji: "Sonkeigo: meshiagarimasu | Kenjougo: itadakimasu",
          id: "Atasan/tamu makan atau minum memakai 召[め]し上[あ]がります. Diri sendiri makan, minum, atau menerima pemberian dari atasan memakai いただきます.",
          note: "Jebakan fatal: JANGAN pernah berkata わたしが 召[め]し上[あ]がります untuk diri sendiri.",
          audio: "めしあがります。いただきます。"
        },
        {
          label: "4. Berkata & Melakukan: おっしゃる vs 申[もう]す ／ なさる vs いたす",
          jp: "言[い]う: おっしゃいます ↔ 申[もう]します ｜ する: なさいます ↔ いたします",
          romaji: "iu: osshaimasu <-> moushimasu | suru: nasaimasu <-> itashimasu",
          id: "Atasan berkata = おっしゃいます; diri sendiri berkata/bernama = 申[もう]します. Atasan melakukan = なさいます; diri sendiri melakukan = いたします.",
          note: "Ungkapan pembuka wajib wawancara: ～と 申[もう]します。よろしく お願[ねが]いいたします。",
          audio: "おっしゃいます。もうします。なさいます。いたします。"
        },
        {
          label: "5. Melihat & Mengetahui: ご覧[らん]に なる vs 拝見[はいけん]する ／ ご存[ぞん]じ vs 存[ぞん]じる",
          jp: "見[み]る: ご覧[らん]に なります ↔ 拝見[はいけん]します ｜ 知[し]る: ご存[ぞん]じです ↔ 存[ぞん]じて おります (否定[ひてい]: 存[ぞん]じません)",
          romaji: "miru: goran ni narimasu <-> haiken shimasu | shiru: gozonji desu <-> zonjite orimasu (negatif: zonjimasen)",
          id: "Atasan melihat = ご覧[らん]に なります; saya melihat/membaca milik atasan = 拝見[はいけん]します. Atasan tahu = ご存[ぞん]じです; saya tahu/tidak tahu = 存[ぞん]じて おります / 存[ぞん]じません.",
          note: "Negatif 尊敬語[そんけいご] dari ご存[ぞん]じです adalah ご存[ぞん]じでは ありません (bukan ご存[ぞん]じません).",
          audio: "ごらんに なります。はいけんします。ごぞんじです。ぞんじて おります。ぞんじません。"
        },
        {
          label: "6. Memberi, Bertemu, & Bertanya: くださる・お目[め]に かかる・伺[うかが]う",
          jp: "くれる: くださいます ｜ 会[あ]う: お目[め]に かかります ｜ 聞[き]く: 伺[うかが]います ｜ です: ～で ございます",
          romaji: "kureru: kudasaimasu | au: o-me ni kakarimasu | kiku: ukagaimasu | desu: -de gozaimasu",
          id: "Atasan memberi kepada saya = くださいます. Saya bertemu atasan = お目[め]に かかります. Saya bertanya kepada atasan = 伺[うかが]います. Bentuk formal sangat sopan = ～で ございます / ございます.",
          note: "Arah bantuan: 部長[ぶちょう]が 教[おし]えて くださいました (subjek atasan) vs 部長[ぶちょう]に 教[おし]えて いただきました (subjek saya).",
          audio: "くださいます。おめに かかります。うかがいます。でございます。"
        }
      ],
      examples: [
        {
          jp: "田中[たなか]と 申[もう]します。本日[ほんじつ]は よろしく お願[ねが]いいたします。",
          romaji: "Tanaka to moushimasu. Honjitsu wa yoroshiku onegai itashimasu.",
          id: "Nama saya Tanaka. Hari ini mohon kerja sama dan bimbingannya.",
          audio: "たなかと もうします。ほんじつは よろしく おねがいいたします。"
        },
        {
          jp: "部長[ぶちょう]は もう お帰[かえ]りに なりましたか。",
          romaji: "Buchou wa mou o-kaeri ni narimashita ka.",
          id: "Apakah Bapak Kepala Bagian sudah pulang?",
          audio: "ぶちょうは もう おかえりに なりましたか。"
        },
        {
          jp: "お送[おく]りくださった 資料[しりょう]は すでに 拝見[はいけん]いたしました。",
          romaji: "O-okuri kudasatta shiryou wa sude ni haiken itashimashita.",
          id: "Dokumen yang Bapak/Ibu kirimkan sudah saya baca.",
          audio: "おおくりくださった しりょうは すでに はいけんいたしました。"
        },
        {
          jp: "重[おも]そうですね。わたしが お持[も]ちしましょうか。",
          romaji: "Omo sou desu ne. Watashi ga o-mochi shimashou ka.",
          id: "Kelihatannya berat ya. Bolehkah saya bantu membawakannya?",
          audio: "おもそうですね。わたしが おもちしましょうか。"
        }
      ],
      nonExamples: [
        {
          rightJp: "社長[しゃちょう]、どうぞ ケーキを 召[め]し上[あ]がって ください。",
          rightRomaji: "Shachou, douzo keeki o meshiagatte kudasai.",
          rightId: "Pak Direktur, silakan menikmati kuenya (subjeknya Pak Direktur → 尊敬語[そんけいご]).",
          wrongJp: "わたしも さっき ケーキを 召[め]し上[あ]がりました。",
          wrongRomaji: "Watashi mo sakki keeki o meshiagarimashita.",
          why: "召[め]し上[あ]がる adalah 尊敬語[そんけいご] untuk meninggikan atasan/tamu. Jika pelakunya diri sendiri (わたし), wajib memakai 謙譲語[けんじょうご] yaitu いただきました."
        },
        {
          rightJp: "部長[ぶちょう]が 書[か]かれた 資料[しりょう]を 拝見[はいけん]しました。",
          rightRomaji: "Buchou ga kakareta shiryou o haiken shimashita.",
          rightId: "Saya membaca dokumen yang ditulis oleh Pak Kepala Bagian.",
          wrongJp: "わたしが 部長[ぶちょう]に 資料[しりょう]を ご覧[らん]に なりました。",
          wrongRomaji: "Watashi ga buchou ni shiryou o goran ni narimashita.",
          why: "ご覧[らん]に なる adalah 尊敬語[そんけいご] (atasan yang melihat). Saat saya yang melihat/membaca dokumen atasan, gunakan 謙譲語[けんじょうご] 拝見[はいけん]しました."
        }
      ],
      miniCheck: [
        {
          id: "mc_f2_1",
          prompt: "Kamu ingin menawarkan diri membawakan koper tamu yang terlihat berat. Mana kalimat 謙譲語[けんじょうご] yang tepat?",
          promptJp: "重[おも]そうですね。わたしが （　　　）。",
          promptRomaji: "Omo sou desu ne. Watashi ga (      ).",
          options: [
            { jp: "お持[も]ちに なりますか", romaji: "o-mochi ni narimasu ka" },
            { jp: "お持[も]ちしましょうか", romaji: "o-mochi shimashou ka" },
            { jp: "お持[も]ちください", romaji: "o-mochi kudasai" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Subjeknya adalah わたし (saya) yang membantu tamu → gunakan rumus 謙譲語[けんじょうご] お ＋ [Kata Kerja Akar ます] ＋ します → お持[も]ちしましょうか.",
          feedbackWrong: "お持[も]ちに なります dan お持[も]ちください adalah 尊敬語[そんけいご] (menyuruh/meninggikan lawan bicara). Untuk tawaran bantuan dari diri sendiri, pakai お持[も]ちしましょうか."
        },
        {
          id: "mc_f2_2",
          prompt: "Saat resepsionis bertanya apakah Pak Sato ada di ruang rapat, mana kalimat 尊敬語[そんけいご] yang tepat untuk Pak Sato?",
          promptJp: "佐藤[さとう]部長[ぶちょう]は 会議室[かいぎしつ]に （　　　）。",
          promptRomaji: "Satou buchou wa kaigishitsu ni (      ).",
          options: [
            { jp: "おりますか", romaji: "orimasu ka" },
            { jp: "まいりますか", romaji: "mairimasu ka" },
            { jp: "いらっしゃいますか", romaji: "irasshaimasu ka" }
          ],
          answer: 2,
          feedbackRight: "Benar! Untuk menanyakan keberadaan atasan/tamu, gunakan 尊敬語[そんけいご] いらっしゃいますか.",
          feedbackWrong: "おります dan まいります adalah 謙譲語[けんじょうご]/丁重語[ていちょうご] untuk diri sendiri atau pihak internal. Untuk atasan/tamu gunakan いらっしゃいますか."
        }
      ]
    },
    {
      id: "jidoshi",
      category: "pasangan_keigo",
      badge: "Pilar 3 · Otomatis vs Sengaja",
      title: "Peta 自動詞[じどうし] ＋ ています vs 他動詞[たどうし] ＋ てあります vs ～ておきます (Bab 29–30)",
      summary: "Membedakan kondisi benda apa adanya yang terlihat mata (Bab 29), hasil perbuatan yang sengaja disiapkan orang lain (Bab 30), serta tindakan persiapan sekarang demi nanti (Bab 30).",
      why: "Saat melapor di pabrik atau kantor—'lampunya mati', 'ac-nya sudah dinyalakan sebelum rapat', atau 'peralatannya saya siapkan dulu ya'—bahasa Indonesia sama-sama terdengar seperti 'sudah/ter-'. Dalam bahasa Jepang, salah memilih kata kerja atau akhiran ～ています / ～てあります langsung mengubah apakah kejadian itu tampak alami atau sengaja dilakukan orang.",
      analogy: "Bayangkan 3 foto di meja kerja: (1) Foto kondisi benda apa adanya tanpa menuduh siapa pun pelakunya = [Kata Benda] ＋ が ＋ [Kata Kerja Intransitif] ＋ ています (lampu mati, kaca pecah). (2) Foto hasil kerja rapi yang sengaja disiapkan orang demi tujuan tertentu = [Kata Benda] ＋ が ＋ [Kata Kerja Transitif] ＋ てあります (kursi sudah ditata rapi). (3) Video orang sedang menyiapkan sesuatu sekarang agar nanti beres = [Kata Kerja Bentuk て] ＋ おきます.",
      formula: "Alami: [Kata Benda] ＋ が ＋ [Kata Kerja Intransitif Bentuk て] ＋ います ｜ Disengaja: [Tempat] ＋ に ＋ [Kata Benda] ＋ が ＋ [Kata Kerja Transitif Bentuk て] ＋ あります",
      formulaRomaji: "Alami: [Kata Benda] + ga + [Kata Kerja Intransitif Bentuk te] + imasu | Disengaja: [Tempat] + ni + [Kata Benda] + ga + [Kata Kerja Transitif Bentuk te] + arimasu",
      formulaId: "Kunci cepat: ada niat/persiapan orang di hasil benda → 他動詞[たどうし] ＋ てあります; sekadar melihat kondisi benda → 自動詞[じどうし] ＋ ています.",
      subFormulas: [
        {
          label: "Kondisi Tampak Alami (Bab 29)",
          jp: "[Kata Benda] ＋ が ＋ [Kata Kerja Intransitif Bentuk て] ＋ います",
          romaji: "[Kata Benda] + ga + [Kata Kerja Intransitif Bentuk te] + imasu",
          id: "Menyebutkan kondisi saat ini apa adanya (terbuka, menyala, mati, rusak, terkunci) tanpa fokus pada pelaku."
        },
        {
          label: "Hasil Perbuatan Disengaja (Bab 30)",
          jp: "[Tempat] ＋ に ＋ [Kata Benda] ＋ が ＋ [Kata Kerja Transitif Bentuk て] ＋ あります",
          romaji: "[Tempat] + ni + [Kata Benda] + ga + [Kata Kerja Transitif Bentuk te] + arimasu",
          id: "Objek yang tadinya pakai を berubah jadi が, lalu menempel pada 他動詞[たどうし] ＋ てあります."
        },
        {
          label: "Aksi Persiapan / Rapikan / Biarkan (Bab 30)",
          jp: "[Kata Benda] ＋ を ＋ [Kata Kerja Bentuk て] ＋ おきます",
          romaji: "[Kata Benda] + o + [Kata Kerja Bentuk te] + okimasu",
          id: "Aksi aktif sekarang demi kondisi setelahnya (siapkan sebelum rapat, bereskan setelah pakai, biarkan tetap begitu)."
        }
      ],
      points: [
        {
          label: "1. Keadaan Alami Tanpa Pelaku: [Kata Benda] ＋ が ＋ [Kata Kerja Intransitif Bentuk て] ＋ います (Bab 29)",
          jp: "窓[まど]が 開[あ]いています ／ 電気[でんき]が ついています ／ 機械[きかい]が 壊[こわ]れています",
          romaji: "Mado ga aite imasu / Denki ga tsuite imasu / Kikai ga kowarete imasu",
          id: "Menggambarkan kondisi benda yang tampak langsung saat ini (terbuka, menyala, pecah, rusak, terkunci) tanpa menyinggung siapa pelakunya. Wajib pakai kata kerja intransitif (自動詞[じどうし]) ＋ ています.",
          note: "Kerusakan atau kejadian yang tampak mendadak (電灯[でんとう]が 消[き]えています, コップが 割[わ]れています) selalu memakai pola ini dengan partikel が.",
          audio: "まどが あいています。でんきが ついています。きかいが こわれています。"
        },
        {
          label: "2. Keadaan Hasil Disengaja: [Tempat] ＋ に ＋ [Kata Benda] ＋ が ＋ [Kata Kerja Transitif Bentuk て] ＋ あります (Bab 30)",
          jp: "壁[かべ]に ポスターが 貼[は]ってあります ／ 窓[まど]が 開[あ]けてあります",
          romaji: "Kabe ni posutaa ga hatte arimasu / Mado ga akete arimasu",
          id: "Menyatakan benda dalam kondisi hasil perbuatan yang SENGAJA dilakukan seseorang demi tujuan tertentu. Wajib memakai kata kerja transitif (他動詞[たどうし]) ＋ てあります, dan partikel objek を berubah menjadi が (atau は).",
          note: "Jebakan: Jangan menggabungkan 自動詞[じどうし] dengan てあります (× 開[あ]いてあります salah → ✓ 開[あ]けてあります atau 開[あ]いています).",
          audio: "かべに ポスターが はってあります。まどが あけてあります。"
        },
        {
          label: "3. Tindakan Persiapan / Rapikan / Biarkan: [Kata Kerja Bentuk て] ＋ おきます (Bab 30)",
          jp: "事前[じぜん]に 確認[かくにん]しておきます ／ 使[つか]った あと しまっておきます ／ そのままに しておきます",
          romaji: "Jizen ni kakunin shite okimasu / Tsukatta ato shimatte okimasu / Sonomama ni shite okimasu",
          id: "Tiga makna [Kata Kerja Bentuk て] ＋ おきます: (1) melakukan persiapan sebelum kegiatan, (2) membereskan kembali setelah dipakai, (3) membiarkan kondisi tetap seperti adanya.",
          note: "Pembeda: ～てあります menggambarkan KEADAAN hasil yang sudah jadi; ～ておきます menggambarkan AKSI aktif menyiapkan sesuatu.",
          audio: "じぜんに かくにんしておきます。つかった あと しまっておきます。そのままに しておきます。"
        },
        {
          label: "4. Pasangan Kunci 自動詞[じどうし] vs 他動詞[たどうし] yang Sering Keluar",
          jp: "開[あ]く ↔ 開[あ]ける ・ 閉[し]まる ↔ 閉[し]める ・ つく ↔ つける ・ 消[き]える ↔ 消[け]す ・ 並[なら]ぶ ↔ 並[なら]べる",
          romaji: "aku <-> akeru | shimaru <-> shimeru | tsuku <-> tsukeru | kieru <-> kesu | narabu <-> naraberu",
          id: "Pola bantu: akhiran -aru cenderung 自動詞[じどうし] (閉[し]まる, 止[と]まる, 集[あつ]まる), sedangkan akhiran -su (消[け]す, 壊[こわ]す, 出[だ]す) hampir pasti 他動詞[たどうし].",
          note: "Kenali pasangan yang mirip namun berlawanan arah: 掛[か]かる (自動詞[じどうし]) ↔ 掛[か]ける (他動詞[たどうし]), 割[わ]れる (自動詞[じどうし]) ↔ 割[わ]る (他動詞[たどうし]).",
          audio: "あく、あける。しまる、しめる。つく、つける。きえる、けす。ならぶ、ならべる。"
        }
      ],
      examples: [
        {
          jp: "廊下[ろうか]の 電気[でんき]が 消[き]えています。電球[でんきゅう]が 切[き]れたのかも しれません。",
          romaji: "Rouka no denki ga kiete imasu. Denkyuu ga kireta no kamo shiremasen.",
          id: "Lampu koridornya mati. Mungkin bohlamnya putus.",
          audio: "ろうかの でんきが きえています。でんきゅうが きれたのかも しれません。"
        },
        {
          jp: "テーブルの 上[うえ]に 書類[しょるい]が 並[なら]べてあります。",
          romaji: "Teeburu no ue ni shorui ga narabete arimasu.",
          id: "Di atas meja dokumen-dokumen sudah disusun (oleh seseorang).",
          audio: "テーブルの うえに しょるいが ならべてあります。"
        },
        {
          jp: "明日[あした] 会議[かいぎ]が あるので、資料[しりょう]を コピーしておきます。",
          romaji: "Ashita kaigi ga aru node, shiryou o kopii shite okimasu.",
          id: "Karena besok ada rapat, saya fotokopi bahannya terlebih dahulu.",
          audio: "あした かいぎが あるので、しりょうを コピーしておきます。"
        },
        {
          jp: "まだ 使[つか]いますから、道具[どうぐ]は ここに 置[お]いておいて ください。",
          romaji: "Mada tsukaimasu kara, dougu wa koko ni oite oite kudasai.",
          id: "Karena masih akan dipakai, tolong biarkan peralatannya ditaruh di sini saja.",
          audio: "まだ つかいますから、どうぐは ここに おいておいて ください。"
        }
      ],
      nonExamples: [
        {
          rightJp: "壁[かべ]に カレンダーが 掛[か]けてあります。",
          rightRomaji: "Kabe ni karendaa ga kakete arimasu.",
          rightId: "Di dinding sudah dipasang kalender (sengaja oleh seseorang).",
          wrongJp: "壁[かべ]に カレンダーが 掛[か]かってあります。",
          wrongRomaji: "Kabe ni karendaa ga kakatte arimasu.",
          why: "Akhiran ～てあります HANYA boleh menempel pada 他動詞[たどうし] (掛[か]ける → 掛[か]けてあります). Bentuk 自動詞[じどうし] 掛[か]かる hanya boleh memakai 掛[か]かっています."
        },
        {
          rightJp: "あれ、ドアの 鍵[かぎ]が 閉[し]まっていますよ。",
          rightRomaji: "Are, doa no kagi ga shimatte imasu yo.",
          rightId: "Lho, kunci pintunya dalam keadaan terkunci nih (kondisi tampak).",
          wrongJp: "あれ、ドアの 鍵[かぎ]を 閉[し]まっていますよ。",
          wrongRomaji: "Are, doa no kagi o shimatte imasu yo.",
          why: "自動詞[じどうし] 閉[し]まる tidak mengambil objek を, melainkan subjek kondisi dengan partikel が (鍵[かぎ]が 閉[し]まっています)."
        }
      ],
      miniCheck: [
        {
          id: "mc_f3_1",
          prompt: "Saat kamu masuk kelas dan melihat kursi sudah ditata rapi oleh panitia demi acara seminar, kalimat mana yang benar?",
          promptJp: "教室[きょうしつ]に いすが （　　　）。",
          promptRomaji: "Kyoushitsu ni isu ga (      ).",
          options: [
            { jp: "並[なら]んであります", romaji: "narande arimasu" },
            { jp: "並[なら]べてあります", romaji: "narabete arimasu" },
            { jp: "並[なら]べています", romaji: "narabete imasu" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Karena panitia sengaja menata kursi sebelumnya, pakai 他動詞[たどうし] 並[なら]べる ＋ てあります → 並[なら]べてあります.",
          feedbackWrong: "並[なら]ぶ itu 自動詞[じどうし] sehingga tidak bisa digabung dengan てあります. Untuk hasil sengaja pakai 他動詞[たどうし] 並[なら]べてあります."
        },
        {
          id: "mc_f3_2",
          prompt: "Kamu melihat gelas di meja retak tanpa tahu siapa yang melakukannya. Mana kalimat yang alami?",
          promptJp: "コップが （　　　）いますよ。",
          promptRomaji: "Koppu ga (      ) imasu yo.",
          options: [
            { jp: "割[わ]れて", romaji: "warete" },
            { jp: "割[わ]って", romaji: "watte" },
            { jp: "割[わ]られて", romaji: "wararete" }
          ],
          answer: 0,
          feedbackRight: "Benar! 割[わ]れる adalah 自動詞[じどうし] (pecah/retak sendiri sebagai kondisi) → コップが 割[わ]れています.",
          feedbackWrong: "割[わ]る (memecahkan) adalah 他動詞[たどうし] dengan objek を. Untuk kondisi yang langsung tampak pada benda pakai 自動詞[じどうし] 割[わ]れています."
        }
      ]
    },
    {
      id: "aspect_dugaan",
      category: "pola_kembar",
      badge: "Pilar 4 · Aspek & Dugaan",
      title: "Peta Aspek (～てみる・～ておく・～てしまう・～ばかり・～ところ) & Dugaan (Bab 40–47)",
      summary: "Pahami 5 nuansa aspek waktu dan penyelesaian aksi serta bedakan 4 pola dugaan N4 (～そうだ visual vs kabar, ～ようだ, ～らしい, ～はずだ) tanpa tertukar sambungan kata benda dan kata sifatnya.",
      why: "Dalam berita kerja, laporan masalah, dan obrolan sehari-hari, kita sering harus membedakan 'kelihatannya mau jatuh' (melihat langsung) vs 'katanya akan turun hujan' (mendengar berita), atau 'baru detik ini selesai' vs 'baru bulan lalu datang'. Satu huruf penyambung seperti だ, の, atau pemangkasan ます langsung membalik maknanya.",
      analogy: "Anggap 4 pola dugaan sebagai 4 sumber bukti: (1) Mata langsung melihat tanda fisik = ～そうだ (pangkas ます/い/な); (2) Telinga mendengar kabar orang/berita = ～そうだ (lengkap ＋ だ untuk kata benda/sifat な); (3) Semua panca indera merasakan gejala = ～ようだ (pakai の); (4) Otak menghitung jadwal/logika pasti = ～はずだ (pakai の).",
      formula: "Dugaan Visual: [Kata Kerja Akar ます / Kata Sifat pangkas い・な] ＋ そうです ｜ Dugaan Kabar: [Bentuk Biasa lengkap] ＋ そうです ｜ Indera & Logika: [Kata Benda] ＋ の ＋ ようです / はずです",
      formulaRomaji: "Dugaan Visual: [Kata Kerja Akar masu / Kata Sifat pangkas i-na] + sou desu | Dugaan Kabar: [Bentuk Biasa lengkap] + sou desu | Indera & Logika: [Kata Benda] + no + you desu / hazu desu",
      formulaId: "Bedakan selalu 2 hal: apakah akhiran katanya dipangkas (visual) atau utuh (kabar), serta apakah Kata Benda memakai の (ようです/はずです) atau tidak (だそうです/らしいです).",
      subFormulas: [
        {
          label: "Visual (Bab 43) vs Kabar (Bab 47)",
          jp: "Visual: [Kata Kerja Akar ます / Pangkas い・な] ＋ そうです (落[お]ちそう・よさそう) ｜ Kabar: [Bentuk Biasa lengkap] ＋ そうです (降[ふ]るそう・便利[べんり]だそう)",
          romaji: "Visual: [Kata Kerja Akar masu / Pangkas i-na] + sou desu (ochisou, yosasou) | Kabar: [Bentuk Biasa lengkap] + sou desu (furu sou, benri da sou)",
          id: "Visual memangkas ます/い/な (いい → よさそう); kabar memakai Bentuk Biasa utuh termasuk だ pada Kata Benda & Kata Sifat な."
        },
        {
          label: "Titik Waktu ～ところ vs Perasaan Baru ～ばかり (Bab 46)",
          jp: "[Kata Kerja Kamus / ている / た] ＋ ところです ｜ [Kata Kerja Bentuk た] ＋ ばかりです",
          romaji: "[Kata Kerja Kamus / te iru / ta] + tokoro desu | [Kata Kerja Bentuk ta] + bakari desu",
          id: "～ところです untuk detik/menit ini persis; ～たばかりです untuk perasaan 'baru saja' meski sudah lewat minggu atau bulan lalu."
        },
        {
          label: "Sambungan Kata Benda pada ようです・らしいです・はずです",
          jp: "[Kata Benda] ＋ の ＋ ようです / はずです ｜ [Kata Benda] ＋ らしいです",
          romaji: "[Kata Benda] + no + you desu / hazu desu | [Kata Benda] + rashii desu",
          id: "ようです dan はずです butuh の setelah Kata Benda; らしいです langsung menempel ke Kata Benda tanpa だ maupun の."
        }
      ],
      points: [
        {
          label: "1. Aspek Aksi: ～てみる vs ～ておく vs ～てしまう (Bab 29, 30, 40)",
          jp: "やってみる (mencoba) ｜ 準備[じゅんび]しておく (siapkan dulu) ｜ 間違[まちが]えてしまう (terlanjur salah / tuntas)",
          romaji: "yatte miru | junbi shite oku | machigaete shimau",
          id: "～てみます (Bab 40) = mencoba melakukan untuk tahu rasanya/hasilnya. ～ておきます (Bab 30) = melakukan persiapan sebelumnya. ～てしまいます (Bab 29) = tuntas 100% atau penyesalan tak sengaja.",
          note: "Versi lisan kasual: ～ておく → ～とく (書[か]いとく), ～てしまう → ～ちゃう (忘[わす]れちゃう).",
          audio: "やってみる。じゅんびしておく。まちがえてしまう。"
        },
        {
          label: "2. Titik Waktu Persis (～ところ) vs Baru Saja Terasa (～ばかり) (Bab 46)",
          jp: "これから 始[はじ]めるところ ｜ 今[いま] 確認[かくにん]しているところ ｜ たった 今[いま] 終[お]わったところ ｜ 先月[せんげつ] 来[き]たばかり",
          romaji: "korekara hajimeru tokoro | ima kakunin shite iru tokoro | tatta ima owatta tokoro | sengetsu kita bakari",
          id: "～ところです menandai titik waktu persis sekarang (baru akan / sedang / baru detik-menit selesai). ～たばかりです menandai perasaan baru saja terjadi meski sudah lewat minggu lalu atau bulan lalu.",
          note: "Jebakan: Bersama keterangan minggu/bulan lalu (先週[せんしゅう]・先月[せんげつ]), wajib pakai ～たばかりです, bukan ～たところです.",
          audio: "これから はじめるところ。いま かくにんしているところ。たった いま おわったところ。せんげつ きたばかり。"
        },
        {
          label: "3. Dugaan Visual (Bab 43) vs Kabar Berita (Bab 47): ～そうです",
          jp: "Visual (Bab 43): 落[お]ちそう・おいしそう・よさそう ｜ Kabar (Bab 47): 降[ふ]るそう・おいしいそう・便利[べんり]だそう",
          romaji: "Visual: ochisou, oishisou, yosasou | Kabar: furu sou, oishii sou, benri da sou",
          id: "Visual ('kelihatannya') memangkas ます/い/な lalu ＋ そうです (いい → よさそうです). Kabar berita ('katanya', sering dengan ～によると) memakai Bentuk Biasa lengkap ＋ そうです (wajib だ untuk Kata Benda & Kata Sifat な!).",
          note: "Bandingkan: 忙[いそが]しそうです (kelihatannya sibuk saat dilihat) vs 忙[いそが]しいそうです (katanya sibuk menurut informasi orang lain).",
          audio: "おちそう。おいしそう。よさそう。ふるそうです。おいしいそうです。べんりだそうです。"
        },
        {
          label: "4. Dugaan Indera (～ようです), Kabar/Ciri (～らしい), & Logika (～はずです)",
          jp: "風邪[かぜ]の ようです (indera) ｜ 明日[あした]は 休[やす]みらしい (info luar) ｜ もう 届[とど]いた はずです (logika/jadwal)",
          romaji: "Kaze no you desu | Ashita wa yasumi rashii | Mou todoita hazu desu",
          id: "～ようです (Bab 47) = dugaan pribadi berdasar tanda/indera ([Kata Benda] ＋ の / [Kata Sifat な] ＋ な). ～らしい = dugaan dari info luar atau sifat khas ([Kata Benda] / [Kata Sifat な] langsung ＋ らしい tanpa だ). ～はずです (Bab 46) = keyakinan logis berdasar jadwal/fakta ([Kata Benda] ＋ の / [Kata Sifat な] ＋ な).",
          note: "Jebakan partikel Kata Benda: 休[やす]みの ようです dan 休[やす]みの はずです wajib pakai の, sedangkan 休[やす]みだそうです dan 休[やす]みらしいです tidak memakai の.",
          audio: "かぜの ようです。あしたは やすみらしいです。もう とどいた はずです。"
        }
      ],
      examples: [
        {
          jp: "新[あたら]しい ヘルメットを かぶってみても いいですか。",
          romaji: "Atarashii herumetto o kabutte mite mo ii desu ka.",
          id: "Bolehkah saya mencoba memakai helm baru ini?",
          audio: "あたらしい ヘルメットを かぶってみても いいですか。"
        },
        {
          jp: "すみません、大切[たいせつ]な メモを 失[な]くしてしまいました。",
          romaji: "Sumimasen, taisetsu na memo o nakushite shimaimashita.",
          id: "Maaf, saya tidak sengaja menghilangkan catatan pentingnya.",
          audio: "すみません、たいせつな メモを なくしてしまいました。"
        },
        {
          jp: "たった 今[いま]、工場[こうじょう]に 着[つ]いた ところです。",
          romaji: "Tatta ima, koujou ni tsuita tokoro desu.",
          id: "Saya baru saja barusan tiba di pabrik.",
          audio: "たった いま、こうじょうに ついた ところです。"
        },
        {
          jp: "棚[たな]の 上[うえ]の 箱[はこ]が 今[いま]にも 落[お]ちそうですよ。",
          romaji: "Tana no ue no hako ga ima ni mo ochisou desu yo.",
          id: "Kotak di atas rak itu kelihatannya sebentar lagi mau jatuh lho.",
          audio: "たなの うえの はこが いまにも おちそうですよ。"
        },
        {
          jp: "ニュースによると、今夜[こんや]は 台風[たいふう]が 来[く]るそうです。",
          romaji: "Nyuusu ni yoru to, kon'ya wa taifuu ga kuru sou desu.",
          id: "Menurut berita, katanya malam ini akan datang angin topan.",
          audio: "ニュースによると、こんやは たいふうが くるそうです。"
        },
        {
          jp: "メールを 送[おく]りましたから、部長[ぶちょう]は もう 読[よ]んでいる はずです。",
          romaji: "Meeru o okurimashita kara, buchou wa mou yonde iru hazu desu.",
          id: "Karena sudah saya kirim emailnya, Bapak Kepala Bagian seharusnya sudah membacanya.",
          audio: "メールを おくりましたから、ぶちょうは もう よんでいる はずです。"
        }
      ],
      nonExamples: [
        {
          rightJp: "わたしは 先月[せんげつ] 日本[にほん]へ 来[き]た ばかりです。",
          rightRomaji: "Watashi wa sengetsu Nihon e kita bakari desu.",
          rightId: "Saya baru datang ke Jepang bulan lalu (masih terasa baru).",
          wrongJp: "わたしは 先月[せんげつ] 日本[にほん]へ 来[き]た ところです。",
          wrongRomaji: "Watashi wa sengetsu Nihon e kita tokoro desu.",
          why: "～たところです hanya untuk kejadian yang baru detik/menit lalu selesai. Bersama waktu yang sudah lewat seperti 先月[せんげつ] (bulan lalu), wajib memakai ～たばかりです."
        },
        {
          rightJp: "田中[たなか]さんは 今日[きょう]、休[やす]みの はずです。",
          rightRomaji: "Tanaka-san wa kyou, yasumi no hazu desu.",
          rightId: "Pak Tanaka hari ini seharusnya libur (berdasar jadwal).",
          wrongJp: "田中[たなか]さんは 今日[きょう]、休[やす]み はずです。",
          wrongRomaji: "Tanaka-san wa kyou, yasumi hazu desu.",
          why: "はず merupakan kata benda formal; saat didahului Kata Benda seperti 休[やす]み, wajib disambung dengan partikel の (休[やす]みの はずです)."
        }
      ],
      miniCheck: [
        {
          id: "mc_f4_1",
          prompt: "Kamu membaca ramalan cuaca di berita (～によると) bahwa besok cuacanya akan cerah bagus (いい). Mana kalimat kabar yang benar?",
          promptJp: "天気予報[てんきよほう]によると、明日[あした]は 天気[てんき]が （　　　）。",
          promptRomaji: "Tenkiyohou ni yoru to, ashita wa tenki ga (      ).",
          options: [
            { jp: "よさそうです", romaji: "yosasou desu" },
            { jp: "いいそうです", romaji: "ii sou desu" },
            { jp: "いいのようです", romaji: "ii no you desu" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Kabar berita (～によると) memakai Bentuk Biasa utuh ＋ そうです → いいそうです. (よさそうです itu dugaan visual saat melihat langsung).",
          feedbackWrong: "よさそうです dipakai untuk dugaan visual dengan mata sendiri. Untuk kabar dari berita (～によると), jangan pangkas いい — pakai いいそうです."
        },
        {
          id: "mc_f4_2",
          prompt: "Temanmu pucat, batuk, dan bersin. Kamu menduga berdasarkan tanda yang kamu rasakan langsung bahwa dia sakit flu (風邪[かぜ]). Mana yang tepat?",
          promptJp: "鈴木[すずき]さんは （　　　）。",
          promptRomaji: "Suzuki-san wa (      ).",
          options: [
            { jp: "風邪[かぜ]の ようです", romaji: "kaze no you desu" },
            { jp: "風邪[かぜ]の らしいです", romaji: "kaze no rashii desu" },
            { jp: "風邪[かぜ]そうです", romaji: "kaze sou desu" }
          ],
          answer: 0,
          feedbackRight: "Benar! Dugaan dari tanda/gejala langsung memakai [Kata Benda] ＋ の ＋ ようです → 風邪[かぜ]の ようです.",
          feedbackWrong: "らしい tidak boleh memakai の (harusnya 風邪[かぜ]らしい), dan ～そう (visual) tidak bisa menempel langsung ke Kata Benda. Pakai 風邪[かぜ]の ようです."
        }
      ]
    },
    {
      id: "matriks_waktu_n4",
      category: "konjugasi",
      badge: "Pilar 5 · Matriks 4 Waktu N4",
      title: "Matriks 4 Waktu: Positif, Negatif, Lampau, & Negatif Lampau (Sopan & Kasual)",
      summary: "Banyak pelajar hafal bentuk dasar N4 (potensial, pasif, kausatif, ～てしまう, ～ておく, ～つもり, ～はず), tapi bingung saat diminta mengubahnya ke bentuk negatif lampau (～ませんでした / ～なかった).",
      why: "Di soal Dokkai dan Choukai N4, hampir separuh kalimat menguji perubahan waktu & penyangkalan ('tadi belum sempat saya siapkan', 'kemarin tidak jadi datang', 'tidak bolehnya dulu...'). Tanpa matriks 4 waktu yang jelas, telinga akan terkecoh oleh akhiran negatif lampau.",
      analogy: "Anggap setiap pola N4 memiliki 1 'buntut pengendali waktu'. Begitu bentuk N4 sudah terbentuk (seperti 書[か]ける atau 書[か]かれる), ia berubah persis seperti Kata Kerja Golongan II (る→ます/ません/ました/ませんでした). Untuk ～つもり dan ～はず, buntutnya adalah です/ではありません/でした/ではありませんでした.",
      formula: "Kata Kerja N4 (～る): ～ます / ～ません / ～ました / ～ませんでした ｜ Kata Benda/Pola (～つもり・～はず): です / ではありません / でした / ではありませんでした",
      formulaRomaji: "Kata Kerja N4 (-ru): -masu / -masen / -mashita / -masen deshita | Kata Benda/Pola (-tsumori/-hazu): desu / dewa arimasen / deshita / dewa arimasen deshita",
      formulaId: "Kunci semua bentuk N4: ubah ke bentuk baru dulu, lalu kendalikan 4 waktu (kini/negatif/lampau/negatif lampau) dari buntut terakhirnya.",
      subFormulas: [
        {
          label: "Sopan 4 Waktu (Bentuk ます)",
          jp: "書[か]けます (+) ｜ 書[か]けません (−) ｜ 書[か]けました (Lampau +) ｜ 書[か]けませんでした (Lampau −)",
          romaji: "kakemasu (+) | kakemasen (-) | kakemashita (Lampau +) | kakemasen deshita (Lampau -)",
          id: "Berlaku seragam untuk Potensial, Pasif, Kausatif, ～てしまう, dan ～ておく."
        },
        {
          label: "Kasual 4 Waktu (Bentuk Biasa)",
          jp: "書[か]ける (+) ｜ 書[か]けない (−) ｜ 書[か]けた (Lampau +) ｜ 書[か]けなかった (Lampau −)",
          romaji: "kakeru (+) | kakenai (-) | kaketa (Lampau +) | kakenakatta (Lampau -)",
          id: "Buntut -なかった adalah penanda negatif lampau paling sering keluar di percakapan akrab."
        }
      ],
      points: [
        {
          label: "1. Potensial (書[か]ける — Bisa Menulis)",
          jp: "書[か]けます / 書[か]けません / 書[か]けました / 書[か]けませんでした ｜ Kasual: 書[か]ける / 書[か]けない / 書[か]けた / 書[か]けなかった",
          romaji: "kakemasu / kakemasen / kakemashita / kakemasen deshita | kakeru / kakenai / kaketa / kakenakatta",
          id: "Bisa → Tidak bisa → Dulu bisa → Dulu tidak bisa.",
          note: "Semua bentuk potensial masuk Golongan II, jadi tinggal ganti る.",
          audio: "かけます。かけません。かけました。かけませんでした。"
        },
        {
          label: "2. Pasif (褒[ほ]められる — Dipuji)",
          jp: "褒[ほ]められます / 褒[ほ]められません / 褒[ほ]められました / 褒[ほ]められませんでした ｜ Kasual: 褒[ほ]められる / 褒[ほ]められない / 褒[ほ]められた / 褒[ほ]められなかった",
          romaji: "homeraremasu / homeraremasen / homeraremashita / homeraremasen deshita",
          id: "Dipuji → Tidak dipuji → Pernah dipuji → Tidak dipuji (lampau).",
          note: "Pola yang sama berlaku untuk Kausatif (させられる / させられなかった).",
          audio: "ほめられます。ほめられません。ほめられました。ほめられませんでした。"
        },
        {
          label: "3. Aspek ～てしまう & ～ておく (Selesai & Persiapan)",
          jp: "忘[わす]れてしまいます / 忘[わす]れません / 忘[わす]れてしまいました / 忘[わす]れませんでした ｜ 準備[じゅんび]しておきます / 準備[じゅんび]しておきませんでした",
          romaji: "wasurete shimaimasu / wasurete shimaimashita | junbi shite okimasu / junbi shite okimasen deshita",
          id: "Untuk menyangkal penyesalan lampau ('tidak sampai lupa'), cukup pakai ～ませんでした.",
          note: "Dalam kasual: ～てしまう → ～ちゃう (Lampau: ～ちゃった), ～ておく → ～とく (Lampau: ～といた).",
          audio: "わすれてしまいました。じゅんびしておきませんでした。"
        },
        {
          label: "4. Niat & Kepastian (～つもり & ～はず)",
          jp: "行[い]くつもりです / 行[い]くつもりはありません / 行[い]くつもりでした / 行[い]くつもりはありませんでした ｜ 来[く]るはずです / 来[く]るはずはありませんでした",
          romaji: "iku tsumori desu / iku tsumori wa arimasen / iku tsumori deshita / iku tsumori wa arimasen deshita",
          id: "Bedakan 'berniat tidak pergi' (行[い]かないつもりです) vs 'tidak punya niat pergi' (行[い]くつもりはありません).",
          note: "Bentuk negatif lampau kasual: ～つもりじゃなかった / ～はずじゃなかった.",
          audio: "いくつもりでした。いくつもりはありませんでした。"
        }
      ],
      examples: [
        {
          jp: "昨日[きのう]は 忙[いそが]しくて、資料[しりょう]を 準備[じゅんび]して おきませんでした。",
          romaji: "Kinou wa isogashikute, shiryou o junbi shite okimasen deshita.",
          id: "Kemarin karena sibuk, saya tidak sempat menyiapkan dokumennya terlebih dahulu.",
          audio: "きのうは いそがしくて、しりょうを じゅんびして おきませんでした。"
        },
        {
          jp: "最初[さいしょ]は 漢字[かんじ]が 全然[ぜんぜん] 読[よ]めなかったけれど、今[いま]は 読[よ]めます。",
          romaji: "Saisho wa kanji ga zenzen yomenakatta keredo, ima wa yomemasu.",
          id: "Awalnya sama sekali tidak bisa membaca kanji, tetapi sekarang sudah bisa.",
          audio: "さいしょは かんじが ぜんぜん よめなかったけれど、いまは よめます。"
        },
        {
          jp: "会議[かいぎ]に 遅[おく]れる つもりは ありませんでした。すみません。",
          romaji: "Kaigi ni okureru tsumori wa arimasen deshita. Sumimasen.",
          id: "Saya sama sekali tidak bermaksud terlambat ke rapat. Mohon maaf.",
          audio: "かいぎに おくれる つもりは ありませんでした。すみません。"
        }
      ],
      nonExamples: [
        {
          rightJp: "昨日[きのう]は 具合[ぐあい]が 悪[わる]くて、食[た]べられませんでした。",
          rightRomaji: "Kinou wa guai ga warukute, taberaremasen deshita.",
          rightId: "Kemarin karena kurang enak badan, saya tidak bisa makan.",
          wrongJp: "昨日[きのう]は 具合[ぐあい]が 悪[わる]くて、食[た]べられますでした。",
          wrongRomaji: "Kinou wa guai ga warukute, taberaremasu deshita.",
          why: "Negatif lampau sopan kata kerja wajib memakai ～ませんでした (BUKAN ～ますでした)."
        },
        {
          rightJp: "ここには 来[こ]ない はずです。",
          rightRomaji: "Koko ni wa konai hazu desu.",
          rightId: "Seharusnya dia tidak datang ke sini.",
          wrongJp: "ここには 来[く]る はずじゃありませんでした（jika bicara soal sekarang/nanti）",
          wrongRomaji: "Koko ni wa kuru hazu ja arimasen deshita",
          why: "Sesuaikan waktu di です/でした dengan keterangan waktu (昨日[きのう] vs 今[いま]/明日[あした])."
        }
      ],
      miniCheck: [
        {
          id: "mc_f5_1",
          prompt: "Ubah kalimat 'kemarin tidak bisa datang karena demam' ke bentuk sopan negatif lampau yang benar:",
          promptJp: "熱[ねつ]が あったので、昨日[きのう]は （　　　）。",
          promptRomaji: "Netsu ga atta node, kinou wa (      ).",
          options: [
            { jp: "来[こ]られませんでした", romaji: "koraremasen deshita" },
            { jp: "来[こ]られません", romaji: "koraremasen" },
            { jp: "来[く]れませんでした", romaji: "kuremasen deshita" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Potensial 来[く]る adalah 来[こ]られる, negatif lampaunya 来[こ]られませんでした.",
          feedbackWrong: "Perhatikan bentuk lampau (昨日[きのう]) dan perubahan Golongan III 来[く]る → 来[こ]られる."
        },
        {
          id: "mc_f5_2",
          prompt: "Pilih padanan kasual negatif lampau dari 準備[じゅんび]しておきませんでした (belum sempat disiapkan):",
          promptJp: "ごめん、まだ 準備[じゅんび]して （　　　）。",
          promptRomaji: "Gomen, mada junbi shite (      ).",
          options: [
            { jp: "おかない", romaji: "okanai" },
            { jp: "おかなかった", romaji: "okanakatta" },
            { jp: "おけなかった", romaji: "okenakatta" }
          ],
          answer: 1,
          feedbackRight: "Benar! おく (Golongan I) bentuk negatif lampau kasualnya adalah おかなかった.",
          feedbackWrong: "おかない itu masa kini negatif; おけなかった itu bentuk potensial (tidak bisa menaruh)."
        }
      ]
    },
    {
      id: "memberi_menerima_3level",
      category: "pasangan_keigo",
      badge: "Pilar 6 · Memberi & Menerima 3 Level",
      title: "Peta Memberi-Menerima 3 Level Sosial & Jasa ([Kata Kerja Bentuk て]〜 · Bab 41)",
      summary: "Pengembangan dari N5 Bab 7 & 24 menuju 3 tingkat sosial (bawah / setara / atas) dan penerapannya untuk jasa (～て 差[さ]し上[あ]げます・～て いただきます・～て くださいます).",
      why: "Orang Jepang sangat sensitif pada arah pemberian dan status sosial. Mengatakan 「部長[ぶちょう]に あげました」 terdengar kurang sopan, sedangkan memakai くれる untuk aksi diri sendiri membuat kalimat jadi terbalik total.",
      analogy: "Bayangkan panah 3 warna: Panah KELUAR dari 'saya' (saya memberi → やる/あげる/差[さ]し上[あ]げる), Panah MASUK dari luar ke 'saya' (orang lain memberi → くれる/くださる), dan Panah TERIMA dengan 'saya' sebagai subjek yang mendapat untung (もらう/いただく).",
      formula: "Keluar (saya→orang): やる/あげる/差[さ]し上[あ]げる ｜ Masuk (orang→saya): くれる/くださる ｜ Terima (saya←orang): もらう/いただく",
      formulaRomaji: "Keluar: yaru/ageru/sashiageru | Masuk: kureru/kudasaru | Terima: morau/itadaku",
      formulaId: "Cek selalu 2 hal: (1) siapa yang jadi subjek は/が dan arah panahnya, (2) status sosial penerima/pemberi.",
      subFormulas: [
        {
          label: "Rumus Jasa 3 Arah (Bab 41)",
          jp: "[Saya] は [Orang] に [Kata Kerja Bentuk て] ＋ あげます / 差[さ]し上[あ]げます ｜ [Orang] が [Saya] に [Kata Kerja Bentuk て] ＋ くれます / くださいます ｜ [Saya] は [Orang] に [Kata Kerja Bentuk て] ＋ もらいます / いただきます",
          romaji: "[Saya] wa [Orang] ni [Kata Kerja Bentuk te] + agemasu/sashiagemasu | [Orang] ga [Saya] ni [Kata Kerja Bentuk te] + kuremasu/kudasaimasu | [Saya] wa [Orang] ni [Kata Kerja Bentuk te] + moraimasu/itadakimasu",
          id: "Saat jasa dilakukan oleh atasan/guru/pelanggan, wajib naik level ke くださいます / いただきます."
        }
      ],
      points: [
        {
          label: "1. やる → あげる → 差[さ]し上[あ]げる (Saya Memberi)",
          jp: "花[はな]に 水[みず]を やります ｜ 友達[ともだち]に あげます ｜ 先生[せんせい]に 差[さ]し上[あ]げます",
          romaji: "Hana ni mizu o yarimasu | Tomodachi ni agemasu | Sensei ni sashiagemasu",
          id: "やる (tanaman/hewan/adik), あげる (teman/setara), 差[さ]し上[あ]げる (atasan/sangat sopan).",
          note: "Hindari menawarkan jasa langsung ke atasan dengan ～てさしあげましょうか; lebih sopan pakai お～しましょうか.",
          audio: "はなに みずをやります。ともだちにあげます。せんせいに さしあげます。"
        },
        {
          label: "2. くれる → くださる (Orang Lain Memberi ke Saya)",
          jp: "友達[ともだち]が 本[ほん]を くれました ｜ 部長[ぶちょう]が お土産[みやげ]を くださいました",
          romaji: "Tomodachi ga hon o kuremashita | Buchou ga omiyage o kudasaimashita",
          id: "Subjek adalah orang yang memberi kepada saya atau kelompok dalam (keluarga/tim sendiri).",
          note: "Bentuk perintah sopan ～てください berasal dari kata kerja くださる!",
          audio: "ともだちが ほんを くれました。ぶちょうが おみやげを くださいました。"
        },
        {
          label: "3. もらう → いただく (Saya Menerima dari Orang Lain)",
          jp: "同僚[どうりょう]に 手伝[てつだ]って もらいました ｜ 先生[せんせい]に 作文[さくぶん]を 直[なお]して いただきました",
          romaji: "Douryou ni tetsudatte moraimashita | Sensei ni sakubun o naoshite itadakimashita",
          id: "Subjek adalah penerima (saya); pemberi ditandai partikel に (atau から).",
          note: "Untuk permintaan paling halus di kantor: ～て いただけませんか (Bolehkah saya menerima kebaikan Anda untuk...).",
          audio: "どうりょうに てつだってもらいました。せんせいに さくぶんを なおしていただきました。"
        }
      ],
      examples: [
        {
          jp: "課長[かちょう]が 丁寧[ていねい]に 説明[せつめい]して くださいました。",
          romaji: "Kachou ga teinei ni setsumei shite kudasaimashita.",
          id: "Kepala seksi telah menjelaskan dengan sangat ramah kepada saya.",
          audio: "かちょうが ていねいに せつめいして くださいました。"
        },
        {
          jp: "先輩[せんぱい]に 駅[えき]まで 送[おく]って いただきました。",
          romaji: "Senpai ni eki made okutte itadakimashita.",
          id: "Saya diantar sampai stasiun oleh senior.",
          audio: "せんぱいに えきまで おくって いただきました。"
        },
        {
          jp: "弟[おとうと]の 宿題[しゅくだい]を 手伝[てつだ]って やりました。",
          romaji: "Otouto no shukudai o tetsudatte yarimashita.",
          id: "Saya membantu mengerjakan PR adik laki-laki saya.",
          audio: "おとうとの しゅくだいを てつだって やりました。"
        }
      ],
      nonExamples: [
        {
          rightJp: "社長[しゃちょう]が ペンを くださいました。",
          rightRomaji: "Shachou ga pen o kudasaimashita.",
          rightId: "Direktur memberi saya sebuah pulpen.",
          wrongJp: "社長[しゃちょう]が ペンを いただきました。",
          wrongRomaji: "Shachou ga pen o itadakimashita.",
          why: "いただく berarti 'saya menerima' (subjek = penerima). Jika subjeknya Direktur (pemberi), gunakan くださいました."
        },
        {
          rightJp: "課長[かちょう]に 地図[ちず]を 描[か]いて いただきました。",
          rightRomaji: "Kachou ni chizu o kaite itadakimashita.",
          rightId: "Saya dibuatkan peta oleh kepala seksi.",
          wrongJp: "課長[かちょう]が 地図[ちず]を 描[か]いて いただきました。",
          wrongRomaji: "Kachou ga chizu o kaite itadakimashita.",
          why: "Bila memakai いただきました (saya menerima), orang yang membantu wajib ditandai partikel に (BUKAN が)."
        }
      ],
      miniCheck: [
        {
          id: "mc_f6_1",
          prompt: "Kalimat: 'Saya diajari bahasa Jepang oleh guru.' (Guru sebagai pelaku dengan partikel に). Mana yang tepat?",
          promptJp: "先生[せんせい]に 日本語[にほんご]を 教[おし]えて （　　　）。",
          promptRomaji: "Sensei ni nihongo o oshiete (      ).",
          options: [
            { jp: "くださいました", romaji: "kudasaimashita" },
            { jp: "いただきました", romaji: "itadakimashita" },
            { jp: "差[さ]し上[あ]げました", romaji: "sashiagemashita" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Karena ada 先生[せんせい]に (subjek tersembunyi = saya menerima), pakai いただきました.",
          feedbackWrong: "くださいました membutuhkan 先生[せんせい]が (subjek = guru), bukan 先生[せんせい]に."
        },
        {
          id: "mc_f6_2",
          prompt: "Untuk menyatakan 'Saya memberi makan kucing', kata kerja mana yang paling alami?",
          promptJp: "毎日[まいにち] 猫[ねこ]に えさを （　　　）。",
          promptRomaji: "Mainichi neko ni esa o (      ).",
          options: [
            { jp: "やります", romaji: "yarimasu" },
            { jp: "差[さ]し上[あ]げます", romaji: "sashiagemasu" },
            { jp: "くださいます", romaji: "kudasaimasu" }
          ],
          answer: 0,
          feedbackRight: "Benar! Untuk hewan peliharaan/tanaman, gunakan やります (bukan 差[さ]し上[あ]げます yang khusus untuk atasan).",
          feedbackWrong: "差[さ]し上[あ]げます hanya untuk orang yang dihormati, sedangkan くださいます berarti pihak lain yang memberi ke saya."
        }
      ]
    },
    {
      id: "pengandaian_4bentuk",
      category: "pola_kembar",
      badge: "Pilar 7 · 4 Pengandaian (と・ば・たら・なら)",
      title: "Komparasi Tegas 4 Bentuk Pengandaian N4: と vs ば vs たら vs なら",
      summary: "Keempat pola ini sama-sama bisa diterjemahkan 'kalau/jika', tetapi memiliki aturan ketat soal apakah klausa belakang boleh berupa perintah, ajakan, atau kejadian sekali terjadi.",
      why: "Ini salah satu jebakan paling legendaris di JLPT N4: memilih 押[お]すと vs 押[お]せば vs 押[お]したら vs 押[お]すなら. Salah pilih partikel pengandaian membuat kalimat terdengar janggal atau langsung gugur di soal tata bahasa.",
      analogy: "Bayangkan 4 tombol: (1) と = tombol mesin otomatis (pasti 100% tanpa kehendak), (2) ば = rumus logika 'asalkan A terpenuhi, maka B', (3) たら = urutan 'setelah A terjadi dulu, baru B' (paling fleksibel!), (4) なら = tanggapan/saran 'kalau memang topiknya A, sebaiknya B'.",
      formula: "と (otomatis/pasti) ｜ ば (syarat logis) ｜ たら (setelah terjadi / serbaguna) ｜ なら (saran atas topik lawan)",
      formulaRomaji: "to (otomatis/pasti) | ba (syarat logis) | tara (setelah terjadi / serbaguna) | nara (saran atas topik)",
      formulaId: "Aturan emas: bila klausa belakang berisi perintah (～てください), ajakan (～ましょう), atau keinginan (～たい), UTAMAKAN ～たら atau ～なら (hindari ～と).",
      subFormulas: [
        {
          label: "Boleh diikuti Perintah / Ajakan / Keinginan?",
          jp: "と: ❌ Dilarang ｜ ば: ⚠️ Terbatas (syarat tetap/keadaan) ｜ たら: ✅ Bebas ｜ なら: ✅ Sangat cocok",
          romaji: "to: Dilarang | ba: Terbatas | tara: Bebas | nara: Sangat cocok",
          id: "Gunakan tes cepat ini saat mengerjakan soal pilihan ganda JLPT N4."
        }
      ],
      points: [
        {
          label: "1. ～と (Akibat Pasti / Mekanis / Rute Jalan)",
          jp: "[Bentuk Kamus / ない] ＋ と、〜 ｜ 例[れい]: この ボタンを 押[お]すと、切符[きっぷ]が 出[で]ます。",
          romaji: "[Kamus / -nai] + to, ~ | Rei: Kono botan o osu to, kippu ga demasu.",
          id: "Dipakai untuk hukum alam, mesin otomatis, petunjuk jalan, dan kejadian otomatis.",
          note: "❌ Dilarang diikuti ～てください, ～ましょう, ～たい, atau ～つもり!",
          audio: "この ボタンを おすと、きっぷが でます。"
        },
        {
          label: "2. ～ば (Syarat Logis Umum & Pola ～ば～ほど)",
          jp: "Gol. I (-e＋ば) / Gol. II (＋れば) / Kata Sifat-い (ければ) / いい→よければ ｜ 例[れい]: 安[やす]ければ 買[か]います。",
          romaji: "Gol. I (-e+ba) / Gol. II (+reba) / Kata Sifat-i (kereba) / ii->yokereba | Rei: Yasukereba kaimasu.",
          id: "Menekankan syarat yang harus dipenuhi agar hasil tercapai; juga dipakai untuk ～ば ～ほど ('makin... makin...').",
          note: "Bila subjek depan & belakang sama dan depan kata kerja aksi, belakang umumnya tidak boleh ajakan/perintah.",
          audio: "やすければ かいます。"
        },
        {
          label: "3. ～たら (Serbaguna · Setelah Kejadian · Penemuan Lampau)",
          jp: "[Bentuk た] ＋ ら、〜 ｜ 例[れい]: 家[いえ]に 着[つ]いたら、連絡[れんらく]して ください。",
          romaji: "[Bentuk -ta] + ra, ~ | Rei: Ie ni tsuitara, renraku shite kudasai.",
          id: "Paling aman untuk percakapan harian: bisa urutan waktu, perintah, ajakan, maupun kejadian yang sudah lewat.",
          note: "Bentuk lampau penemuan: 「窓[まど]を 開[あ]けたら、雪[ゆき]が 降[ふ]って いました」.",
          audio: "いえに ついたら、れんらくして ください。"
        },
        {
          label: "4. ～なら (Saran / Rekomendasi atas Topik Lawan Bicara)",
          jp: "[Kata Benda / Bentuk Biasa] ＋ なら ｜ 例[れい]: 温泉[おんせん]に 行[い]くなら、箱根[はこね]が いいですよ。",
          romaji: "[Kata Benda / Bentuk Biasa] + nara | Rei: Onsen ni iku nara, Hakone ga ii desu yo.",
          id: "Dipakai saat merespons kata/rencana yang baru disebut lawan bicara untuk memberi saran.",
          note: "Bentuk urutan waktu A→B lebih wajar dengan ～たら, bukan ～なら.",
          audio: "おんせんに いくなら、はこねが いいですよ。"
        }
      ],
      examples: [
        {
          jp: "春[はる]に なると、桜[さくら]が 咲[さ]きます。",
          romaji: "Haru ni naru to, sakura ga sakimasu.",
          id: "Begitu musim semi tiba, bunga sakura mekar (hukum alam → と).",
          audio: "はるに なると、さくらが さきます。"
        },
        {
          jp: "日本[にほん]へ 行[い]くなら、京都[きょうと]を 見学[けんがく]したら どうですか。",
          romaji: "Nihon e iku nara, Kyouto o kengaku shitara dou desu ka.",
          id: "Kalau memang berencana ke Jepang, bagaimana kalau berkunjung ke Kyoto? (saran topik → なら).",
          audio: "にほんへ いくなら、きょうとを けんがくしたら どうですか。"
        },
        {
          jp: "練習[れんしゅう]すれば するほど、日本語[にほんご]が 上手[じょうず]に なります。",
          romaji: "Renshuu sureba suru hodo, nihongo ga jouzu ni narimasu.",
          id: "Makin sering berlatih, bahasa Jepang akan makin mahir (～ば～ほど).",
          audio: "れんしゅうすれば するほど、にほんごが じょうずに なります。"
        }
      ],
      nonExamples: [
        {
          rightJp: "駅[えき]に 着[つ]いたら、電話[でんわ]して ください。",
          rightRomaji: "Eki ni tsuitara, denwa shite kudasai.",
          rightId: "Kalau sudah sampai di stasiun, tolong telepon saya.",
          wrongJp: "駅[えき]に 着[つ]くと、電話[でんわ]して ください。",
          wrongRomaji: "Eki ni tsuku to, denwa shite kudasai.",
          why: "Klausa belakang berupa permintaan (～てください), jadi TIDAK boleh memakai ～と; gunakan ～たら."
        },
        {
          rightJp: "天気[てんき]が よければ、出[で]かけましょう。",
          rightRomaji: "Tenki ga yokereba, dekakemashou.",
          rightId: "Kalau cuacanya bagus, ayo kita keluar jalan-jalan.",
          wrongJp: "天気[てんき]が いければ、出[で]かけましょう。",
          wrongRomaji: "Tenki ga ikereba, dekakemashou.",
          why: "Pengecualian wajib kata sifat いい: bentuk syarat ば-nya adalah よければ (BUKAN いければ)."
        }
      ],
      miniCheck: [
        {
          id: "mc_f7_1",
          prompt: "Kalimat: 'Kalau belok kanan di sudut itu, ada bank di sebelah kiri.' (Petunjuk jalan otomatis). Pilih partikel yang tepat:",
          promptJp: "あの 角[かど]を 右[みぎ]へ 曲[ま]がる（　　　）、左[ひだり]に 銀行[ぎんこう]が あります。",
          promptRomaji: "Ano kado o migi e magaru (      ), hidari ni ginkou ga arimasu.",
          options: [
            { jp: "と", romaji: "to" },
            { jp: "なら", romaji: "nara" },
            { jp: "のに", romaji: "noni" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Petunjuk jalan & akibat pasti memakai [Bentuk Kamus] ＋ と.",
          feedbackWrong: "なら dipakai untuk menanggapi saran/topik; のに artinya 'padahal'."
        },
        {
          id: "mc_f7_2",
          prompt: "Pilih kalimat yang BENAR untuk 'Kalau sudah selesai makan, silakan minum obat ini':",
          promptJp: "ご飯[はん]を 食[た]べ（　　　）、この 薬[くすり]を 飲[の]んで ください。",
          promptRomaji: "Gohan o tabe(      ), kono kusuri o nonde kudasai.",
          options: [
            { jp: "ると", romaji: "ru to" },
            { jp: "たら", romaji: "tara" },
            { jp: "れば", romaji: "reba" }
          ],
          answer: 1,
          feedbackRight: "Benar! Karena di belakang ada perintah halus (～てください) dan urutan selesai dulu, wajib pakai ～たら.",
          feedbackWrong: "～と tidak boleh diikuti ～てください, dan ～れば janggal untuk urutan aksi subjek yang sama."
        }
      ]
    },
    {
      id: "adverbia_penghubung_n4",
      category: "konektor_n4",
      badge: "Pilar 8 · Adverbia & Penghubung Logika",
      title: "Peta Adverbia Wajib & Penghubung Kalimat N4 (Bab 26–50)",
      summary: "Membedakan penghubung sebab (ので vs から vs て/で), tujuan vs kontras (ために vs のに), daftar alasan vs bersamaan (し vs ながら), serta pasangan wajib adverbia JLPT N4.",
      why: "Di level N4, kalimat tidak lagi pendek satu klausa. Soal bacaan (Dokkai) dan isi rumpang selalu menguji apakah penghubung logikanya cocok (searah, berlawanan, tujuan, atau alasan sopan).",
      analogy: "Bayangkan penghubung kalimat seperti rambu lalu lintas antar-kalimat: ので/から/それで = panah sebab-akibat, し/それに = tanda tambah (+), ところが/のに/しかし = putar balik (U-turn), dan ために = target sasaran panah.",
      formula: "Sebab sopan: ので ｜ Tujuan: ために ｜ Kontras kecewa: のに ｜ Alasan jamak: し ｜ Aksi bareng: ながら",
      formulaRomaji: "Sebab sopan: node | Tujuan: tame ni | Kontras kecewa: noni | Alasan jamak: shi | Aksi bareng: nagara",
      formulaId: "Perhatikan nuansa: のに (padahal!) selalu berlawanan dengan harapan, sedangkan ために (demi/untuk) membutuhkan kata kerja yang disengaja.",
      subFormulas: [
        {
          label: "Aturan Sambung な / の pada ために vs のに",
          jp: "ために: [Kata Kerja Bentuk Kamus] / [Kata Benda ＋ の] ＋ ために ｜ のに: [Kata Kerja Bentuk Biasa] / [Kata Sifat-な ＋ な] / [Kata Benda ＋ な] ＋ のに",
          romaji: "tame ni: [Kata Kerja Kamus] / [Kata Benda + no] + tame ni | noni: [Kata Kerja Biasa] / [Kata Sifat-na + na] / [Kata Benda + na] + noni",
          id: "Jebakan wajib: Kata Benda & Kata Sifat-な memakai な sebelum のに (例[れい]: 雨[あめ]なのに, 静[しず]かなのに)."
        }
      ],
      points: [
        {
          label: "1. ので vs から vs て/で (Tiga Cara Bilang 'Karena')",
          jp: "道[みち]が 混[こ]んでいた ので、遅[おく]れました ｜ 仕事[しごと]ですから ｜ 病気[びょうき]で 休[やす]みました",
          romaji: "Michi ga konde ita node, okuremashita | Shigoto desu kara | Byouki de yasumimashita",
          id: "ので lebih objektif & sopan (cocok minta izin/alasan di kantor); から lebih subjektif; て/で untuk sebab langsung/perasaan.",
          note: "Sebelum ので, Kata Benda & Kata Sifat-な wajib memakai な (例[れい]: 休[やす]みなので・静[しず]かなので).",
          audio: "みちが こんでいたので、おくれました。"
        },
        {
          label: "2. ために (Tujuan) vs のに (Padahal / Kegunaan)",
          jp: "健康[けんこう]の ために 走[はし]ります ｜ 薬[くすり]を 飲[の]んだ のに、治[なお]りません ｜ 切[き]る のに 便利[べんり]です",
          romaji: "Kenkou no tame ni hashirimasu | Kusuri o nonda noni, naorimasen | Kiru noni benri desu",
          id: "ために = demi/untuk tujuan; のに (kontras) = padahal/walaupun sudah; のに (kegunaan Bab 42) = berguna/dipakai untuk.",
          note: "Bedakan arti のに dari predikat belakang: kalau sifat alat (便利[べんり]・使[つか]う・かかる) berarti 'untuk'.",
          audio: "けんこうの ために はしります。くすりを のんだのに、なおりません。"
        },
        {
          label: "3. ～し (Alasan Jamak) vs ～ながら (Sambil Bareng)",
          jp: "近[ちか]いし、安[やす]いし、よく 行[い]きます ｜ 音楽[おんがく]を 聞[き]きながら 勉強[べんきょう]します",
          romaji: "Chikai shi, yasui shi, yoku ikimasu | Ongaku o kikinagara benkyou shimasu",
          id: "～し = mendaftar 2+ alasan/kelebihan; ～ながら = melakukan 2 aksi sekaligus oleh 1 subjek yang sama (aksi utama di belakang).",
          note: "Rumus ～ながら selalu pakai akar ます (聞[き]きます → 聞[き]きながら).",
          audio: "ちかいし、やすいし、よくいきます。おんがくを ききながら べんきょうします。"
        },
        {
          label: "4. Pasangan Adverbia Wajib N4",
          jp: "ぜひ ＋ ～たい/～てください ｜ やっと (akhirnya lega) ｜ 絶対[ぜったい]に ＋ ～ない ｜ ずいぶん (cukup banyak)",
          romaji: "zehi + -tai/-te kudasai | yatto | zettai ni + -nai | zuibun",
          id: "Hafalkan pasangan belakangnya agar tidak tertukar saat mengerjakan soal isi rumpang.",
          note: "Jangan pasangkan ぜひ dengan kalimat lampau biasa; gunakan ぜひ untuk harapan/ajakan.",
          audio: "ぜひ。やっと。ぜったいに。ずいぶん。"
        }
      ],
      examples: [
        {
          jp: "日本[にほん]で 働[はたら]く ために、毎日[まいにち] 日本語[にほんご]を 勉強[べんきょう]しています。",
          romaji: "Nihon de hataraku tame ni, mainichi nihongo o benkyou shite imasu.",
          id: "Demi bekerja di Jepang, saya belajar bahasa Jepang setiap hari.",
          audio: "にほんで はたらく ために、まいにち にほんごを べんきょうしています。"
        },
        {
          jp: "日曜日[にちようび]なのに、仕事[しごと]が あります。",
          romaji: "Nichiyoubi na noni, shigoto ga arimasu.",
          id: "Padahal hari Minggu, saya tetap ada pekerjaan.",
          audio: "にちようびなのに、しごとが あります。"
        },
        {
          jp: "3時間[じかん] 探[さが]して、やっと 鍵[かぎ]が 見[み]つかりました。",
          romaji: "San-jikan sagashite, yatto kagi ga mitsukarimashita.",
          id: "Setelah mencari selama 3 jam, akhirnya kuncinya ketemu juga.",
          audio: "さんじかん さがして、やっと かぎが みつかりました。"
        }
      ],
      nonExamples: [
        {
          rightJp: "今日[きょう]は 休[やす]み なので、ゆっくり 寝[ね]ます。",
          rightRomaji: "Kyou wa yasumi na node, yukkuri nemasu.",
          rightId: "Karena hari ini libur, saya akan tidur santai.",
          wrongJp: "今日[きょう]は 休[やす]み ので、ゆっくり 寝[ね]ます。",
          wrongRomaji: "Kyou wa yasumi node, yukkuri nemasu.",
          why: "Kata Benda & Kata Sifat-な wajib menambahkan な sebelum ので dan のに (BUKAN menempel langsung)."
        },
        {
          rightJp: "今度[こんど] ぜひ 遊[あそ]びに 来[き]て ください。",
          rightRomaji: "Kondo zehi asobi ni kite kudasai.",
          rightId: "Lain kali pastikan datang main ke sini ya.",
          wrongJp: "昨日[きのう] ぜひ 遊[あそ]びに 来[き]ました。",
          wrongRomaji: "Kinou zehi asobi ni kimashita.",
          why: "ぜひ hanya berpasangan dengan keinginan (～たい), ajakan (～ましょう), atau permintaan (～てください), bukan fakta lampau."
        }
      ],
      miniCheck: [
        {
          id: "mc_f8_1",
          prompt: "Kalimat: 'Padahal harganya mahal, rasanya tidak begitu enak.' Pilih penghubung yang paling tepat:",
          promptJp: "高[たか]い（　　　）、あまり おいしく ありませんでした。",
          promptRomaji: "Takai (      ), amari oishiku arimasen deshita.",
          options: [
            { jp: "ために", romaji: "tame ni" },
            { jp: "ので", romaji: "node" },
            { jp: "のに", romaji: "noni" }
          ],
          answer: 2,
          feedbackRight: "Tepat! Hubungan berlawanan dengan rasa kecewa memakai ～のに ('padahal').",
          feedbackWrong: "ために artinya 'demi/untuk tujuan', sedangkan ので artinya 'karena'."
        },
        {
          id: "mc_f8_2",
          prompt: "Pilih kata keterangan yang tepat untuk 'Saya (sangat ingin) sekali lagi pergi ke Hokkaido':",
          promptJp: "いつか （　　　） 北海道[ほっかいどう]へ 行[い]きたいです。",
          promptRomaji: "Itsuka (      ) Hokkaidou e ikitai desu.",
          options: [
            { jp: "やっと", romaji: "yatto" },
            { jp: "ぜひ", romaji: "zehi" },
            { jp: "ほとんど", romaji: "hotondo" }
          ],
          answer: 1,
          feedbackRight: "Benar! ぜひ berpasangan kuat dengan bentuk keinginan ～たいです.",
          feedbackWrong: "やっと artinya 'akhirnya' (setelah usaha/menunggu); ほとんど artinya 'hampir semua/tidak'."
        }
      ]
    },
    {
      id: "kelas_kata_plain_n4",
      category: "konjugasi",
      badge: "Pilar 0 · Kelas Kata & Plain (Wajib Paham)",
      title: "Panduan Jelas Kelas Kata & Bentuk Biasa (Plain): Kata Kerja · Kata Benda (+ の/な/だ) · Kata Sifat-い · Kata Sifat-な · Kata Keterangan",
      summary: "Kalau rumus di bab 26–50 terasa terlalu singkat atau membingungkan, cek tabel ini dulu: kapan harus pakai Bentuk Biasa (plain), kapan wajib menempel の / な / だ, dan kapan akhiran い / ます / な harus dipangkas.",
      why: "Di N4, hampir semua jebakan ujian bukan pada arti kata, melainkan pada huruf sambung kecil seperti の, な, だ, atau pemangkasan い/ます (例[れい]: 休[やす]みの ようです vs 休[やす]みだそうです vs 休[やす]みなので).",
      analogy: "Bayangkan 5 jenis kata sebagai 5 jenis colokan listrik: Kata Kerja & Kata Sifat-い umumnya bisa langsung menempel; Kata Benda kadang butuh adaptor の (untuk benda/tujuan/よう/はず) atau な (untuk ので/のに/んです); Kata Sifat-な memakai adaptor な; dan Kata Keterangan langsung menjelaskan kata kerja/sifat tanpa adaptor.",
      formula: "Kata Kerja: Bentuk Biasa / Akar ます / Bentuk て ｜ Kata Benda: ＋ の / ＋ な / ＋ だ ｜ Kata Sifat-い: utuh atau pangkas い ｜ Kata Sifat-な: ＋ な / ＋ だ / pangkas な ｜ Kata Keterangan: langsung ＋ Kata Kerja/Sifat",
      formulaRomaji: "Kata Kerja: Bentuk Biasa / Akar masu / Bentuk te | Kata Benda: + no / + na / + da | Kata Sifat-i: utuh atau pangkas i | Kata Sifat-na: + na / + da / pangkas na | Kata Keterangan: langsung + Kata Kerja/Sifat",
      formulaId: "Selalu tanya 2 hal sebelum menyambung rumus N4: (1) Ini kelas kata apa? (2) Pola di belakangnya butuh bentuk utuh, pangkas, の, な, atau だ?",
      subFormulas: [
        {
          label: "Kata Benda (名詞[めいし]) — Kapan の, な, だ, atau Tanpa Apa Pun?",
          jp: "＋ の: ために・ようです・はずです・とおりに ｜ ＋ な: んです・ので・のに ｜ ＋ だ: そうです (kabar) ｜ Langsung: らしいです・なら",
          romaji: "+ no: tame ni / you desu / hazu desu / toori ni | + na: n desu / node / noni | + da: sou desu (kabar) | Langsung: rashii desu / nara",
          id: "Cukup hafalkan 4 kotak ini agar tidak pernah salah partikel setelah Kata Benda."
        },
        {
          label: "Kata Sifat-い vs Kata Sifat-な",
          jp: "Sifat-い: 高[たか]い (utuh) / 高[たか]そう (pangkas い) / 高[たか]く ＋ Kata Kerja ｜ Sifat-な: 静[しず]かな ＋ Benda / 静[しず]かだそう (kabar) / 静[しず]かそう (visual) / 静[しず]かに ＋ Kata Kerja",
          romaji: "Sifat-i: takai / takasou / takaku + Kata Kerja | Sifat-na: shizuka na / shizuka da sou / shizuka sou / shizuka ni + Kata Kerja",
          id: "Sifat-い berubah jadi く untuk menjelaskan Kata Kerja; Sifat-な berubah jadi に."
        }
      ],
      points: [
        {
          label: "1. Kata Kerja (動詞[どうし]) — Bentuk Biasa (Plain), Akar ます, & Bentuk て",
          jp: "Plain: 書[か]く / 書[か]かない / 書[か]いた / 書[か]かなかった ｜ Akar ます: 書[か]き(ます) ｜ Bentuk て: 書[か]いて",
          romaji: "Plain: kaku / kakanai / kaita / kakanakatta | Akar masu: kaki(masu) | Bentuk te: kaite",
          id: "Plain dipakai sebelum んです・ので・のに・と・らしい・そう(kabar)・よう・はず. Akar ます dipakai untuk ～ながら・～やすい・～そう(visual)・お～になる/する. Bentuk て untuk ～てみる・～ておく・～てしまう・～てあげる.",
          note: "Khusus ために (tujuan) hanya memakai Bentuk Kamus (Plain positif), bukan lampau atau negatif.",
          audio: "かく。かかない。かいた。かかなかった。"
        },
        {
          label: "2. Kata Benda (名詞[めいし]) — Sambungan の, な, だ, & Tanpa Partikel",
          jp: "休[やす]みの ために / 休[やす]みの ようです / 休[やす]みの はずです ｜ 休[やす]みなので / 休[やす]みなのに / 休[やす]みなんです ｜ 休[やす]みだそうです ｜ 休[やす]みらしいです",
          romaji: "yasumi no tame ni / yasumi no you desu / yasumi no hazu desu | yasumi na node / yasumi na noni / yasumi nan desu | yasumi da sou desu | yasumi rashii desu",
          id: "Gunakan の untuk tujuan/indera/logika, な untuk ので/のに/んです, だ untuk kabar そうです, dan langsung (tanpa apa pun) untuk らしいです & なら.",
          note: "Jebakan klasik: jangan tulis 休[やす]みので atau 休[やす]みようです.",
          audio: "やすみの ようです。やすみなので。やすみだそうです。やすみらしいです。"
        },
        {
          label: "3. Kata Sifat-い (い形容詞[けいようし]) & Kata Sifat-な (な形容詞[けいようし])",
          jp: "Sifat-い: 高[たか]い / 高[たか]くない / 高[たか]かった / 高[たか]くなかった ｜ Sifat-な: 便利[べんり]だ / 便利[べんり]じゃない / 便利[べんり]だった / 便利[べんり]じゃなかった",
          romaji: "Sifat-i: takai / takakunai / takakatta / takakunakatta | Sifat-na: benri da / benri ja nai / benri datta / benri ja nakatta",
          id: "Pada Sifat-い, jangan pernah tambah だ (salah: 高[たか]いだ). Pada Sifat-な, pangkas な hanya saat ditambah ～そう (visual) atau らしい.",
          note: "Pengecualian wajib: いい → よくない / よかった / よさそう / よければ (tapi tetap いいそうです untuk kabar).",
          audio: "たかい。たかくない。べんりだ。べんりじゃない。"
        },
        {
          label: "4. Kata Keterangan (副詞[ふくし]) & Cara Mengubah Kata Sifat → Keterangan",
          jp: "早[はや]く 起[お]きます (Sifat-い→く) ｜ 静[しず]かに 歩[ある]きます (Sifat-な→に) ｜ ぜひ / やっと / ほとんど / ずいぶん",
          romaji: "hayaku okimasu | shizuka ni arukimasu | zehi / yatto / hotondo / zuibun",
          id: "Kata Keterangan tidak memakai partikel の/な/だ. Untuk menjelaskan cara melakukan Kata Kerja, ubah Kata Sifat-い menjadi く dan Kata Sifat-な menjadi に.",
          note: "Pasangkan あまり・ぜんぜん・ほとんど dengan bentuk negatif, dan ぜひ dengan keinginan/ajakan/permintaan.",
          audio: "はやく おきます。しずかに あるきます。"
        }
      ],
      examples: [
        {
          jp: "健康[けんこう]の ために、毎朝[まいあさ] 早[はや]く 起[お]きて 走[はし]っています。",
          romaji: "Kenkou no tame ni, maiasa hayaku okite hashitte imasu.",
          id: "Demi kesehatan (Kata Benda＋の), setiap pagi saya bangun cepat (Kata Sifat-い→く) dan berlari.",
          audio: "けんこうの ために、まいあさ はやく おきて はしっています。"
        },
        {
          jp: "この 部屋[へや]は 静[しず]かなのに、駅[えき]に 近[ちか]くて 便利[べんり]そうです。",
          romaji: "Kono heya wa shizuka na noni, eki ni chikakute benri sou desu.",
          id: "Padahal kamar ini tenang (Kata Sifat-な＋な), dekat stasiun dan kelihatannya praktis (pangkas な＋そう).",
          audio: "この へやは しずかなのに、えきに ちかくて べんりそうです。"
        },
        {
          jp: "ニュースによると、明日[あした]は 休[やす]みだそうです。",
          romaji: "Nyuusu ni yoru to, ashita wa yasumi da sou desu.",
          id: "Menurut berita, katanya besok libur (Kata Benda＋だ＋そう kabar).",
          audio: "ニュースによると、あしたは やすみだそうです。"
        }
      ],
      nonExamples: [
        {
          rightJp: "明日[あした]は 休[やす]みなので、ゆっくり 休[やす]みます。",
          rightRomaji: "Ashita wa yasumi na node, yukkuri yasumimasu.",
          rightId: "Karena besok libur, saya akan beristirahat santai.",
          wrongJp: "明日[あした]は 休[やす]みので、ゆっくり 休[やす]みます。",
          wrongRomaji: "Ashita wa yasumi node, yukkuri yasumimasu.",
          why: "Kata Benda & Kata Sifat-な wajib memakai な sebelum ので / のに / んです."
        },
        {
          rightJp: "この テストは 簡単[かんたん]そうです。",
          rightRomaji: "Kono tesuto wa kantan sou desu.",
          rightId: "Ujian ini kelihatannya mudah (dugaan visual).",
          wrongJp: "この テストは 簡単[かんたん]なそうです。",
          wrongRomaji: "Kono tesuto wa kantan na sou desu.",
          why: "Untuk dugaan visual ～そう, Kata Sifat-な wajib membuang な (bukan 簡単[かんたん]なそう). Untuk kabar baru ditambah だ (簡単[かんたん]だそう)."
        }
      ],
      miniCheck: [
        {
          id: "mc_f0_1",
          prompt: "Kalimat: 'Seharusnya hari ini Pak Tanaka sedang libur (休[やす]み).' Sambungan mana yang benar sebelum はずです?",
          promptJp: "田中[たなか]さんは 今日[きょう]、休[やす]み（　　　）はずです。",
          promptRomaji: "Tanaka-san wa kyou, yasumi (      ) hazu desu.",
          options: [
            { jp: "の", romaji: "no" },
            { jp: "な", romaji: "na" },
            { jp: "だ", romaji: "da" }
          ],
          answer: 0,
          feedbackRight: "Tepat! Sebelum はずです dan ようです, Kata Benda wajib memakai partikel の.",
          feedbackWrong: "な dipakai sebelum ので/のに/んです, sedangkan だ dipakai sebelum そう (kabar). Sebelum はずです pakai の."
        },
        {
          id: "mc_f0_2",
          prompt: "Ubah Kata Sifat-な 丁寧[ていねい] (sopan/teliti) agar bisa menjelaskan Kata Kerja 書[か]きます (menulis dengan teliti):",
          promptJp: "名前[なまえ]を （　　　） 書[か]いて ください。",
          promptRomaji: "Namae o (      ) kaite kudasai.",
          options: [
            { jp: "丁寧[ていねい]く", romaji: "teineiku" },
            { jp: "丁寧[ていねい]に", romaji: "teinei ni" },
            { jp: "丁寧[ていねい]な", romaji: "teinei na" }
          ],
          answer: 1,
          feedbackRight: "Benar! Kata Sifat-な menjadi Kata Keterangan cara dengan menambahkan に → 丁寧[ていねい]に.",
          feedbackWrong: "Akhiran く hanya untuk Kata Sifat-い, sedangkan な dipakai untuk menjelaskan Kata Benda."
        }
      ]
    },
    {
      id: "partikel_lanjutan_n4",
      category: "konjugasi",
      badge: "Pilar 10 · Partikel Lanjutan N4",
      title: "Peta Partikel Lanjutan N4 (Sambungan 8 Partikel Kunci N5)",
      summary: "Di N4, partikel dasar N5 (が・を・に・で・の) berganti peran saat masuk ke kalimat Potensial, Pasif, Kausatif, kepemilikan berdiri sendiri, & anak kalimat alasan.",
      why: "Banyak siswa sudah hafal fungsi dasar partikel di Bab 1–25, tetapi langsung kebingungan saat melihat 日本語[にほんご]が 話[はな]せる (kenapa pakai が?) atau 先生[せんせい]に 褒[ほ]められた (kenapa pelaku pakai に?). Memahami pergeseran peran partikel mencegah salah pilih opsi di hampir semua soal tata bahasa N4.",
      analogy: "Bayangkan partikel sebagai label peran aktor di panggung. Saat bentuk kalimat berubah dari 'saya melakukan' menjadi 'saya bisa', 'saya dipuji', atau 'saya menyuruh', label aktornya ikut bertukar posisi—bukan maknanya yang acak, melainkan sudut pandang kameranya yang bergeser.",
      formula: "Potensial / 自動詞[じどうし] → が ｜ Pasif (pelaku) / Kausatif (target) → に ｜ Sebab bencana → で ｜ Kepemilikan & Nominalisasi → の",
      formulaRomaji: "Potensial / Jidoushi -> ga | Pasif (pelaku) / Kausatif (target) -> ni | Sebab bencana -> de | Kepemilikan & Nominalisasi -> no",
      formulaId: "Kunci partikel N4: cek jenis kata kerja (Potensial, Pasif, Kausatif, Otomatis, atau Sengaja) sebelum menentukan が, を, に, atau で.",
      subFormulas: [
        {
          label: "Pergeseran が vs を (Potensial & Otomatis)",
          jp: "[Objek] ＋ が ＋ [Kata Kerja Potensial / 自動詞[じどうし]] ｜ [Objek] ＋ を ＋ [他動詞[たどうし]]",
          romaji: "[Objek] + ga + [Potensial / Jidoushi] | [Objek] + o + [Tadoushi]",
          id: "Objek kemampuan dan kata kerja otomatis memakai が; kata kerja sengaja tetap memakai を."
        },
        {
          label: "Tiga Peran Baru Partikel に di N4",
          jp: "[Pelaku] ＋ に ＋ [Pasif] ｜ [Orang Disuruh] ＋ に ＋ [Objek] ＋ を ＋ [Kausatif] ｜ [Pemberi Jasa] ＋ に ＋ ～ていただく",
          romaji: "[Pelaku] + ni + [Pasif] | [Orang Disuruh] + ni + [Objek] + o + [Kausatif] | [Pemberi Jasa] + ni + -te itadaku",
          id: "に selalu menunjuk sumber/target aksi pada kalimat pasif, kausatif transitif, dan menerima jasa."
        }
      ],
      points: [
        {
          label: "1. Partikel が (Potensial & 自動詞[じどうし]) vs を (他動詞[たどうし])",
          jp: "日本語[にほんご]が 話[はな]せる ・ ドアが 開[あ]いている ｜ ドアを 開[あ]ける",
          romaji: "Nihongo ga hanaseru · Doa ga aite iru | Doa o akeru",
          id: "Pada bentuk Potensial (bisa berbicara) dan 自動詞[じどうし] (keadaan pintu terbuka), benda target ditandai が. Pada 他動詞[たどうし] (sengaja membuka pintu), objek tetap memakai を.",
          note: "Dalam percakapan modern, を kadang terdengar pada bentuk Potensial, tetapi dalam ujian JLPT N4 pilihan baku utamanya adalah が.",
          audio: "にほんごが はなせる。ドアが あいている。ドアを あける。"
        },
        {
          label: "2. Partikel に: Pelaku Pasif, Target Kausatif, & Sumber Jasa",
          jp: "先生[せんせい]に 褒[ほ]められた ・ 子[こ]どもに 野菜[やさい]を 食[た]べさせる ・ 部長[ぶちょう]に 教[おし]えていただいた",
          romaji: "Sensei ni homerareta · Kodomo ni yasai o tabesaseru · Buchou ni oshiete itadaita",
          id: "Pelaku pada kalimat Pasif, orang yang disuruh/diizinkan pada Kausatif transitif, dan atasan pemberi jasa semuanya ditandai に.",
          note: "Untuk Kausatif intransitif (tidak punya objek を), orang yang disuruh memakai を: 子[こ]どもを 公園[こうえん]へ 行[い]かせる.",
          audio: "せんせいに ほめられた。こどもに やさいを たべさせる。ぶちょうに おしえていただいた。"
        },
        {
          label: "3. Partikel で: Sebab Kejadian/Bencana, Bahan & Batas Waktu",
          jp: "台風[たいふう]で 電車[でんしゃ]が 止[と]まった ・ 木[き]で 作[つく]る ・ 3日[みっか]で 終[お]わる",
          romaji: "Taifuu de densha ga tomatta · Ki de tsukuru · Mikka de owaru",
          id: "Selain 'tempat aksi' dan 'alat', di N4 partikel で menandai penyebab alami/kecelakaan (tanpa keinginan pribadi), bahan baku dasar, dan durasi penyelesaian.",
          note: "Jika kalimat belakang berupa perintah/ajakan/keinginan pribadi, jangan pakai で sebagai alasan—gunakan から atau ので.",
          audio: "たいふうで でんしゃが とまった。きで つくる。みっかで おわる。"
        },
        {
          label: "4. Partikel の: Kepemilikan (my / mine) & Nominalisasi",
          jp: "私[わたし]の 傘[かさ] (my umbrella) ・ 私[わたし]のです (mine) ・ 泳[およ]ぐのは 楽[たの]しい (berenang itu menyenangkan)",
          romaji: "Watashi no kasa · Watashi no desu · Oyogu no wa tanoshii",
          id: "Di depan Kata Benda berarti 'milik saya' (my); berdiri sendiri di belakang berarti 'milik saya' (mine); di belakang Kata Kerja bentuk biasa mengubah aksi menjadi kata benda.",
          note: "Saat mengganti kata benda yang sudah disebut, の juga berarti 'yang': 赤[あか]いのが 欲[ほ]しいです (mau yang merah).",
          audio: "わたしのかさ。わたしのです。およぐのは たのしい。"
        },
        {
          label: "5. Penghubung Klausa Kunci: ので vs のに vs ても vs ～か／～かどうか",
          jp: "雨[あめ]なので 行[い]かない ・ 雨[あめ]なのに 出[で]かける ・ 雨[あめ]でも 行[い]く ・ 来[く]るかどうか 知[し]らない",
          romaji: "Ame na node ikanai · Ame na noni dekakeru · Ame demo iku · Kuru ka dou ka shiranai",
          id: "ので = sebab objektif sopan; のに = padahal/kecewa (berlawanan dengan harapan); ても/でも = meskipun; ～か／～かどうか = pertanyaan yang disisipkan ke dalam kalimat.",
          note: "Ingat Kata Benda & Kata Sifat-な wajib memakai な sebelum ので dan のに (雨[あめ]なので, bukan 雨[あめ]ので).",
          audio: "あめなので いかない。あめなのに でかける。あめでも いく。くるかどうか しらない。"
        }
      ],
      examples: [
        {
          jp: "地震[じしん]で エレベーターが 止[と]まって、階段[かいだん]で 降[お]りました。",
          romaji: "Jishin de erebeetaa ga tomatte, kaidan de orimashita.",
          id: "Karena gempa bumi lift berhenti, jadi saya turun lewat tangga.",
          audio: "じしんで エレベーターが とまって、かいだんで おりました。"
        },
        {
          jp: "その かばんは 私[わたし]のですから、ここへ 置[お]いて ください。",
          romaji: "Sono kaban wa watashi no desu kara, koko e oite kudasai.",
          id: "Tas itu milik saya, jadi tolong taruh di sini.",
          audio: "その かばんは わたしのですから、ここへ おいて ください。"
        },
        {
          jp: "部長[ぶちょう]に 資料[しりょう]を もう 一度[いちど] 確認[かくにん]して いただきました。",
          romaji: "Buchou ni shiryou o mou ichido kakunin shite itadakimashita.",
          id: "Saya meminta bantuan kepala bagian untuk memeriksa dokumennya sekali lagi.",
          audio: "ぶちょうに しりょうを もう いちど かくにんして いただきました。"
        }
      ],
      nonExamples: [
        {
          rightJp: "日本語[にほんご]が 話[はな]せるように なりました。",
          rightRomaji: "Nihongo ga hanaseru you ni narimashita.",
          rightId: "Saya sudah menjadi bisa berbahasa Jepang.",
          wrongJp: "日本語[にほんご]を 話[はな]すことが ができます。",
          wrongRomaji: "Nihongo o hanasu koto ga ga dekimasu.",
          why: "Pada kalimat kemampuan/potensial N4, objek baku menggunakan が tunggal (日本語[にほんご]が 話[はな]せる atau 話[はな]すことが できる), jangan menumpuk partikel."
        },
        {
          rightJp: "渋滞[じゅうたい]で 会議[かいぎ]に 遅[おく]れました。",
          rightRomaji: "Juutai de kaigi ni okuremashita.",
          rightId: "Karena macet, saya terlambat ke rapat.",
          wrongJp: "渋滞[じゅうたい]で 急[いそ]ぎましょう。",
          wrongRomaji: "Juutai de isogimashou.",
          why: "Partikel で sebagai sebab tidak boleh diikuti kalimat ajakan/perintah/niat (～ましょう / ～てください). Gunakan から atau ので."
        }
      ],
      miniCheck: [
        {
          id: "mc_f10_1",
          prompt: "Pilih partikel yang tepat untuk pelaku pada kalimat Pasif berikut ('Saya dipuji oleh guru'):",
          promptJp: "私[わたし]は 先生[せんせい]（　　　） 褒[ほ]められました。",
          promptRomaji: "Watashi wa sensei (      ) homeraremashita.",
          options: [
            { jp: "を", romaji: "o" },
            { jp: "に", romaji: "ni" },
            { jp: "で", romaji: "de" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Pelaku aksi pada kalimat Pasif (受身形[うけみけい]) ditandai partikel に.",
          feedbackWrong: "Untuk kalimat Pasif, pihak yang melakukan aksi kepada subjek selalu memakai に (bukan を atau で)."
        },
        {
          id: "mc_f10_2",
          prompt: "Pilih partikel sebab yang tepat untuk menyatakan kejadian tak disengaja akibat angin topan:",
          promptJp: "台風[たいふう]（　　　） 木[き]が 倒[たお]れました。",
          promptRomaji: "Taifuu (      ) ki ga taoremashita.",
          options: [
            { jp: "で", romaji: "de" },
            { jp: "を", romaji: "o" },
            { jp: "のに", romaji: "noni" }
          ],
          answer: 0,
          feedbackRight: "Benar! Bencana atau penyebab objektif sebuah kejadian otomatis memakai で.",
          feedbackWrong: "Bukan objek aksi (を) dan bukan makna 'padahal' (のに). Sebab alami memakai で."
        }
      ]
    },
    {
      id: "tujuan_perubahan_n4",
      category: "pola_kembar",
      badge: "Pilar 11 · Tujuan & Perubahan",
      title: "Kit Merakit Kalimat: Tujuan, Perubahan & Kebiasaan (ために vs ように · ようになる vs ようにする · Bab 36 & 42)",
      summary: "Empat pola kembar paling sering menjebak di JLPT N4: bedakan tujuan yang bisa dikendalikan (ために) vs harapan/kemampuan (ように), serta perubahan kondisi vs usaha kebiasaan.",
      why: "Dalam bahasa Indonesia keduanya sama-sama diterjemahkan 'supaya / agar / untuk'. Namun di bahasa Jepang, salah memasangkan kata kerja Potensial atau Negatif dengan ために langsung dianggap salah secara tata bahasa.",
      analogy: "Anggap ために seperti 'anak panah niat' yang diarahkan langsung ke target tindakanmu sendiri (bisa dikendalikan 100%). Anggap ように seperti 'pagar harapan' agar sesuatu yang tidak sepenuhnya kamu kendalikan (kemampuan, tidak lupa, tidak kena hujan, atau doa) terwujud.",
      formula: "Aksi terkontrol / [Kata Benda] ＋ の → ために ｜ Potensial / Negatif / Keadaan → ように ｜ Berubah jadi → ようになる ｜ Membiasakan → ようにする",
      formulaRomaji: "Aksi terkontrol / [Kata Benda] + no -> tame ni | Potensial / Negatif / Keadaan -> you ni | Berubah jadi -> you ni naru | Membiasakan -> you ni suru",
      formulaId: "Pilih ために saat subjek sama dan aksi bisa dikontrol penuh; pilih ように untuk bentuk Potensial, Negatif (ない), atau 自動詞[じどうし] yang terjadi di luar kontrol penuh.",
      subFormulas: [
        {
          label: "Tujuan (ために vs ように)",
          jp: "[Kata Kerja Kamus Intensional] ＋ ために ｜ [Kata Kerja Potensial / ない / 自動詞[じどうし]] ＋ ように",
          romaji: "[Kamus Intensional] + tame ni | [Potensial / nai / Jidoushi] + you ni",
          id: "Juga pakai [Kata Benda] ＋ の ＋ ために (例[れい]: 健康[けんこう]の ために)."
        },
        {
          label: "Perubahan vs Usaha Kebiasaan",
          jp: "[Kata Kerja Kamus / Potensial / ない] ＋ ようになる (berubah jadi...) vs ようにする (berusaha membiasakan...)",
          romaji: "[Kamus / Potensial / nai] + you ni naru vs you ni suru",
          id: "なる = hasil perubahan yang sudah/mulai terjadi; する = usaha aktif rutin yang sedang dijalani."
        }
      ],
      points: [
        {
          label: "1. ～ために (Tujuan Terkontrol & Untuk Kata Benda · Bab 42)",
          jp: "車[くるま]を 買[か]うために 貯金[ちょきん]して います ・ 健康[けんこう]の ために 走[はし]ります",
          romaji: "Kuruma o kau tame ni chokin shite imasu · Kenkou no tame ni hashirimasu",
          id: "Dipakai dengan kata kerja yang sepenuhnya berada di bawah kendali subjek (beli, pergi, lulus) dan [Kata Benda] ＋ の ＋ ために.",
          note: "Jika klausa depan dan belakang punya subjek sama dan berupa aksi disengaja, pakai ために (jangan pakai ように dengan kata kerja kamus sengaja).",
          audio: "くるまを かうために ちょきんしています。けんこうの ために はしります。"
        },
        {
          label: "2. ～ように (Tujuan Tidak Terkontrol / Potensial / Negatif · Bab 36)",
          jp: "日本語[にほんご]が 話[はな]せるように 勉強[べんきょう]します ・ 忘[わす]れないように メモを します",
          romaji: "Nihongo ga hanaseru you ni benkyou shimasu · Wasurenai you ni memo o shimasu",
          id: "Wajib dipilih bila klausa depan berupa bentuk Potensial (話[はな]せる), bentuk Negatif (忘[わす]れない), atau 自動詞[じどうし] (聞[き]こえる・治[なお]る・届[とど]く).",
          note: "Sangat sering keluar di JLPT N4: 遅[おく]れないように (bukan 遅[おく]れないために)!",
          audio: "にほんごが はなせるように べんきょうします。わすれないように メモを します。"
        },
        {
          label: "3. ～ようになる (Perubahan Kemampuan atau Kebiasaan Baru · Bab 36)",
          jp: "漢字[かんじ]が 読[よ]めるように なりました ・ 納豆[なっとう]が 食[た]べられるように なりました",
          romaji: "Kanji ga yomeru you ni narimashita · Nattou ga taberareru you ni narimashita",
          id: "Menunjukkan perubahan dari 'tadinya tidak bisa/tidak biasa' menjadi 'sekarang bisa/terbiasa' setelah waktu berlalu.",
          note: "Bentuk negatifnya ～ないようになる (menjadi tidak... lagi, contoh: あまり 飲[の]まないように なった).",
          audio: "かんじが よめるように なりました。なっとうが たべられるように なりました。"
        },
        {
          label: "4. ～ようにする (Usaha Aktif Membiasakan Diri · Bab 36)",
          jp: "毎日[まいにち] 野菜[やさい]を 食[た]べるように して います ・ 夜[よる] 遅[おそ]く 食[た]べないように して います",
          romaji: "Mainichi yasai o taberu you ni shite imasu · Yoru osoku tabenai you ni shite imasu",
          id: "Menyatakan usaha sadar dan konsisten untuk membangun kebiasaan baik atau menghindari kebiasaan buruk.",
          note: "Biasanya memakai して います untuk kebiasaan rutin yang masih terus dijaga sampai sekarang.",
          audio: "まいにち やさいを たべるように しています。よる おそく たべないように しています。"
        }
      ],
      examples: [
        {
          jp: "日本[にほん]へ 留学[りゅうがく]するために お金[かね]を ためて います。",
          romaji: "Nihon e ryuugaku suru tame ni okane o tamete imasu.",
          id: "Saya sedang menabung untuk belajar ke luar negeri di Jepang.",
          audio: "にほんへ りゅうがくするために おかねを ためています。"
        },
        {
          jp: "後[うし]ろの 席[せき]の 人[ひと]にも 聞[き]こえるように 大[おお]きい 声[こえ]で 話[はな]して ください。",
          romaji: "Ushiro no seki no hito ni mo kikoeru you ni ookii koe de hanashite kudasai.",
          id: "Tolong bicara dengan suara keras agar terdengar juga oleh orang di kursi belakang.",
          audio: "うしろの せきの ひとにも きこえるように おおきい こえで はなしてください。"
        },
        {
          jp: "最近[さいきん]、毎日[まいにち] 7時間[しちじかん]は 寝[ね]るように して います。",
          romaji: "Saikin, mainichi shichijikan wa neru you ni shite imasu.",
          id: "Akhir-akhir ini saya berusaha selalu tidur minimal 7 jam setiap hari.",
          audio: "さいきん、まいにち しちじかんは ねるように しています。"
        }
      ],
      nonExamples: [
        {
          rightJp: "約束[やくそく]を 忘[わす]れないように カレンダーに 書[か]きました。",
          rightRomaji: "Yakusoku o wasurenai you ni karendaa ni kakimashita.",
          rightId: "Saya menulis di kalender agar tidak melupakan janji.",
          wrongJp: "約束[やくそく]を 忘[わす]れないために カレンダーに 書[か]きました。",
          wrongRomaji: "Yakusoku o wasurenai tame ni karendaa ni kakimashita.",
          why: "Bentuk negatif ない (tidak lupa) di luar kendali penuh — wajib pakai ように, bukan ために."
        },
        {
          rightJp: "会社[かいしゃ]を 作[つく]るために 貯金[ちょきん]して います。",
          rightRomaji: "Kaisha o tsukuru tame ni chokin shite imasu.",
          rightId: "Saya menabung untuk mendirikan perusahaan.",
          wrongJp: "会社[かいしゃ]を 作[つく]るように 貯金[ちょきん]して います。",
          wrongRomaji: "Kaisha o tsukuru you ni chokin shite imasu.",
          why: "Mendirikan perusahaan adalah aksi sengaja yang sama subjeknya dengan menabung — wajib pakai ために."
        }
      ],
      miniCheck: [
        {
          id: "mc_f11_1",
          prompt: "Kalimat: 'Saya menulis dengan pelan agar tidak salah.' Sambungan mana yang tepat?",
          promptJp: "間違[まちが]えない（　　　） ゆっくり 書[か]きます。",
          promptRomaji: "Machigaenai (      ) yukkuri kakimasu.",
          options: [
            { jp: "ために", romaji: "tame ni" },
            { jp: "ように", romaji: "you ni" },
            { jp: "ので", romaji: "node" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Setelah bentuk negatif ない (間違[まちが]えない), wajib memakai ように.",
          feedbackWrong: "ために tidak dipakai untuk bentuk negatif ない pada kalimat tujuan. Pilihan yang benar adalah ように."
        },
        {
          id: "mc_f11_2",
          prompt: "Kalimat: 'Berkat latihan, saya sekarang sudah menjadi bisa naik sepeda.' Pilih akhiran yang benar:",
          promptJp: "自転車[じてんしゃ]に 乗[の]れる（　　　）。",
          promptRomaji: "Jitensha ni noreru (      ).",
          options: [
            { jp: "ように なりました", romaji: "you ni narimashita" },
            { jp: "ように しました", romaji: "you ni shimashita" },
            { jp: "ために なりました", romaji: "tame ni narimashita" }
          ],
          answer: 0,
          feedbackRight: "Benar! Perubahan kemampuan dari tidak bisa menjadi bisa memakai ように なりました.",
          feedbackWrong: "ように します dipakai untuk usaha membiasakan diri, bukan hasil perubahan kemampuan. Gunakan ように なりました."
        }
      ]
    },
    {
      id: "nominalisasi_kutipan_n4",
      category: "konektor_n4",
      badge: "Pilar 12 · Nominalisasi & Kutipan",
      title: "Kit Merakit Kalimat: Nominalisasi (のは・のが・のを), Tanya Sisipan (～か・～かどうか) & Kutipan Instruksi (Bab 33, 38, 40, 45)",
      summary: "Tiga alat baca wajib untuk memahami Dokkai & pengumuman kerja Jepang: membendakan kata kerja (の), menyelipkan pertanyaan (～か / ～かどうか), dan mengutip rambu/instruksi.",
      why: "Kalimat N4 dan soal Dokkai tidak lagi pendek satu klausa. Kamu akan terus bertemu kalimat panjang yang memuat satu aksi sebagai subjek ('memasak itu...'), pertanyaan di tengah kalimat ('saya tidak tahu apakah...'), atau laporan rambu ('tertulis dilarang masuk').",
      analogy: "Anggap の seperti 'kotak pembungkus' yang mengubah kalimat kerja menjadi 1 Kata Benda utuh. Setelah dibungkus kotak の, tinggal tempel partikel sesuai fungsinya di kalimat besar: は (topik), が (suka/mahir), atau を (lupa/menunggu).",
      formula: "[Kata Kerja Bentuk Biasa] ＋ (のは / のが / を) ｜ [Kata Tanya] ＋ か / [Biasa] ＋ かどうか ｜ [Pesan] ＋ と 書[か]いてあります",
      formulaRomaji: "[Kata Kerja Bentuk Biasa] + (no wa / no ga / no o) | [Kata Tanya] + ka / [Biasa] + ka dou ka | [Pesan] + to kaite arimasu",
      formulaId: "Kunci Dokkai: pecah kalimat panjang dengan mencari bungkus の, ～か／～かどうか, dan tanda kutip と.",
      subFormulas: [
        {
          label: "Bungkus Nominalisasi の (Bab 38)",
          jp: "のは (menilai sifat) · のが (好[す]き/嫌[きら]い/上手[じょうず]/下手[へた]/早[はや]い/遅[おそ]い) · のを (忘[わす]れる/知[し]っている/待[ま]つ)",
          romaji: "no wa (sifat) · no ga (suka/mahir/cepat) · no o (lupa/tahu/tunggu)",
          id: "Pastikan bagian depan の selalu memakai Bentuk Biasa (Plain)."
        },
        {
          label: "Tanya Sisipan (Bab 40)",
          jp: "[Kata Tanya] ＋ [Bentuk Biasa] ＋ か ｜ [Bentuk Biasa tanpa だ] ＋ かどうか",
          romaji: "[Kata Tanya] + [Plain] + ka | [Plain tanpa da] + ka dou ka",
          id: "Untuk Kata Benda / Kata Sifat-な, BUANG だ sebelum か dan かどうか."
        }
      ],
      points: [
        {
          label: "1. Nominalisasi のは・のが・のを (Bab 38)",
          jp: "漢字[かんじ]を 書[か]くのは 難[むずか]しい ・ 料理[りょうり]を 作[つく]るのが 好[す]き ・ 電気[でんき]を 消[け]すのを 忘[わす]れた",
          romaji: "Kanji o kaku no wa muzukashii · Ryouri o tsukuru no ga suki · Denki o kesu no o wasureta",
          id: "のは saat aksi jadi topik untuk dinilai sifatnya; のが sebelum kata suka/mahir/cepat; のを sebelum lupa/ingat/menunggu/membantu.",
          note: "Ingat: setelah の tetap memakai partikel normal (が untuk 好[す]き, を untuk 忘[わす]れる). Untuk pola 'bisa'/'pernah' tetap pakai こと (ことが できる).",
          audio: "かんじを かくのは むずかしい。りょうりを つくるのが すき。でんきを けすのを わすれた。"
        },
        {
          label: "2. Tanya Sisipan dengan Kata Tanya (～か · Bab 40)",
          jp: "会議[かいぎ]が 何時[なんじ]に 終[お]わるか 分[わ]かりません ・ 誰[だれ]の 傘[かさ]か 知[し]って いますか",
          romaji: "Kaigi ga nanji ni owaru ka wakarimasen · Dare no kasa ka shitte imasu ka",
          id: "Menyelipkan pertanyaan 5W+1H (kapan, siapa, di mana, berapa) sebagai bagian objek dari kalimat utama.",
          note: "Jebakan wajib: Kata Benda & Kata Sifat-な TIDAK memakai だ sebelum か (誰[だれ]の 傘[かさ]か, bukan 傘[かさ]だか).",
          audio: "かいぎが なんじに おわるか わかりません。だれの かさか しっていますか。"
        },
        {
          label: "3. Tanya Sisipan Ya/Tidak (～かどうか · Bab 40)",
          jp: "明日[あした] 晴[は]れるかどうか まだ 分[わ]かりません ・ 安[やす]いかどうか 調[しら]べます",
          romaji: "Ashita hareru ka dou ka mada wakarimasen · Yasui ka dou ka shirabemasu",
          id: "Dipakai untuk pertanyaan 'apakah ... atau tidak' (tanpa kata tanya 5W+1H).",
          note: "Sama seperti ～か: untuk Kata Benda/Kata Sifat-な, buang だ (安全[あんぜん]かどうか, bukan 安全[あんぜん]だかどうか).",
          audio: "あした はれるかどうか まだ わかりません。やすいかどうか しらべます。"
        },
        {
          label: "4. Kutipan Rambu, Bacaan & Instruksi (～と 書[か]いてあります · ～ように 言[い]う · Bab 33)",
          jp: "ここに 「立入禁止[たちいりきんし]」と 書[か]いてあります ・ 部長[ぶちょう]に すぐ 来[く]るように 伝[つた]えてください",
          romaji: "Koko ni 'Tachiiri kinshi' to kaite arimasu · Buchou ni sugu kuru you ni tsutaete kudasai",
          id: "～と 書[か]いてあります mengutip tulisan/rambu apa adanya; ～ように 言[い]う／伝[つた]える menyampaikan pesan perintah/permintaan secara tidak langsung.",
          note: "Untuk larangan tidak langsung pakai ～ないように 言[い]う (contoh: 忘[わす]れないように 伝[つた]えてください).",
          audio: "ここに たちいりきんしと かいてあります。ぶちょうに すぐ くるように つたえてください。"
        }
      ],
      examples: [
        {
          jp: "日本[にほん]の 電車[でんしゃ]に 乗[の]るのは 最初[さいしょ] 少[すこ]し 難[むずか]しかったです。",
          romaji: "Nihon no densha ni noru no wa saisho sukoshi muzukashikatta desu.",
          id: "Awalnya naik kereta di Jepang terasa sedikit sulit.",
          audio: "にほんの でんしゃに のるのは さいしょ すこし むずかしかったです。"
        },
        {
          jp: "この 機械[きかい]が 正常[せいじょう]かどうか 確認[かくにん]して ください。",
          romaji: "Kono kikai ga seijou ka dou ka kakunin shite kudasai.",
          id: "Tolong periksa apakah mesin ini normal atau tidak.",
          audio: "この きかいが せいじょうかどうか かくにんしてください。"
        },
        {
          jp: "医者[いしゃ]に 毎日[まいにち] 薬[くすり]を 飲[の]むように 言[い]われました。",
          romaji: "Isha ni mainichi kusuri o nomu you ni iwaremashita.",
          id: "Saya diminta oleh dokter untuk minum obat setiap hari.",
          audio: "いしゃに まいにち くすりを のむように いわれました。"
        }
      ],
      nonExamples: [
        {
          rightJp: "鍵[かぎ]を 閉[し]めるのを 忘[わす]れました。",
          rightRomaji: "Kagi o shimeru no o wasuremashita.",
          rightId: "Saya lupa mengunci pintu.",
          wrongJp: "鍵[かぎ]を 閉[し]めるを 忘[わす]れました。",
          wrongRomaji: "Kagi o shimeru o wasuremashita.",
          why: "Kata kerja tidak boleh langsung diikuti を; wajib dibungkus の lebih dulu (閉[し]めるのを)."
        },
        {
          rightJp: "あそこが 静[しず]かかどうか 見[み]に 行[い]きましょう。",
          rightRomaji: "Asoko ga shizuka ka dou ka mi ni ikimashou.",
          rightId: "Ayo pergi melihat apakah tempat itu tenang atau tidak.",
          wrongJp: "あそこが 静[しず]かだかどうか 見[み]に 行[い]きましょう。",
          wrongRomaji: "Asoko ga shizuka da ka dou ka mi ni ikimashou.",
          why: "Kata Sifat-な dan Kata Benda wajib membuang だ sebelum か dan かどうか."
        }
      ],
      miniCheck: [
        {
          id: "mc_f12_1",
          prompt: "Pilih partikel yang tepat untuk melengkapi kalimat 'Saya suka mendengarkan musik':",
          promptJp: "私[わたし]は 音楽[おんがく]を 聞[き]く（　　　） 好[す]きです。",
          promptRomaji: "Watashi wa ongaku o kiku (      ) suki desu.",
          options: [
            { jp: "のは", romaji: "no wa" },
            { jp: "のが", romaji: "no ga" },
            { jp: "のを", romaji: "no o" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Sebelum kata sifat 好[す]き・嫌[きら]い・上手[じょうず]・下手[へた], bungkus nominalisasi memakai のが.",
          feedbackWrong: "Untuk 好[す]き pakailah のが (bukan のは atau のを)."
        },
        {
          id: "mc_f12_2",
          prompt: "Kalimat: 'Saya tidak tahu apakah dia datang besok atau tidak.' Bentuk mana yang benar?",
          promptJp: "明日[あした] 彼[かれ]が （　　　） 知[し]りません。",
          promptRomaji: "Ashita kare ga (      ) shirimasen.",
          options: [
            { jp: "来[く]るかどうか", romaji: "kuru ka dou ka" },
            { jp: "来[く]るだかどうか", romaji: "kuru da ka dou ka" },
            { jp: "来[く]ますかどうか", romaji: "kumasu ka dou ka" }
          ],
          answer: 0,
          feedbackRight: "Benar! Tanya sisipan ya/tidak memakai [Bentuk Biasa] ＋ かどうか → 来[く]るかどうか.",
          feedbackWrong: "Bentuk sopan ます dan だ tidak dipakai sebelum かどうか. Gunakan Bentuk Biasa 来[く]る."
        }
      ]
    },
    {
      id: "trik_cepat_mcq_n4",
      category: "trik_n4",
      badge: "Pilar 13 · 5 Jurus Eliminasi N4",
      title: "5 Trik Cepat MCQ & Jurus Anti-Jebakan Ujian JLPT N4",
      summary: "Strategi eliminasi cepat saat mengerjakan soal pilihan ganda (Bunpou & Dokkai) JLPT N4 — langsung kunci petunjuk di partikel, sumber bukti, arah sosial, dan ekor kalimat.",
      why: "Di ujian JLPT N4, waktu per soal sangat singkat dan keempat opsi hampir selalu terlihat mirip (misalnya sama-sama bentuk Pasif/Kausatif atau sama-sama artinya 'kelihatannya'). Membaca membabi buta dari depan menghabiskan waktu; memindai 5 sinyal kunci membuatmu bisa membuang 2 opsi salah dalam 3 detik.",
      analogy: "Seperti mekanik berpengalaman yang tidak membongkar seluruh mesin untuk mencari kerusakan—ia cukup mendengar bunyi tertentu, mengecek indikator warna, dan memeriksa kabel utama. Lima jurus ini adalah alat diagnosa cepatmu di ruang ujian.",
      formula: "1. Cek に/が/を ｜ 2. Cek Sumber Bukti ｜ 3. Cek Arah Sosial ｜ 4. Cek Ekor Pengandaian ｜ 5. Cek Sambungan Plain",
      formulaRomaji: "1. Cek ni/ga/o | 2. Cek Sumber Bukti | 3. Cek Arah Sosial | 4. Cek Ekor Pengandaian | 5. Cek Sambungan Plain",
      formulaId: "Saat ragu di soal N4, jalankan 5 pemeriksaan ini secara berurutan untuk mengeliminasi pengecoh paling cepat.",
      subFormulas: [
        {
          label: "Checklist 3 Detik Sebelum Klik Jawaban",
          jp: "① Partikel (に/が/を) → ② Ekor Kalimat → ③ Kelas Kata (Kata Kerja / Kata Sifat / Kata Benda)",
          romaji: "1. Partikel (ni/ga/o) -> 2. Ekor Kalimat -> 3. Kelas Kata",
          id: "Tiga dari empat opsi pengecoh biasanya langsung gugur hanya dari salah satu titik ini."
        }
      ],
      points: [
        {
          label: "Jurus 1 — Pindai Partikel に / が / を (Pasif · Kausatif · Kausatif-Pasif · Potensial)",
          jp: "部長[ぶちょう]に [?] → Pasif / Kausatif-Pasif / いただく ｜ 日本語[にほんご]が [?] → Potensial / 自動詞[じどうし]",
          romaji: "Buchou ni [?] -> Pasif / Kausatif-Pasif / itadaku | Nihongo ga [?] -> Potensial / Jidoushi",
          id: "Kalau di depan kata kerja ada [Orang] ＋ に dan konteksnya 'kena aksi / disuruh / diberi jasa', coret opsi aktif biasa. Kalau di depannya ada [Objek] ＋ が tanpa pelaku lain, utamakan Potensial atau 自動詞[じどうし].",
          note: "Bandingkan kata kerja ujung: ～られる (Pasif/Potensial), ～させる (Kausatif), ～させられる／～される (Kausatif-Pasif 'terpaksa').",
          audio: "ぶちょうに ほめられた。ぶちょうに いかされた。にほんごが はなせる。"
        },
        {
          label: "Jurus 2 — Cek Sumber Bukti untuk 4 Dugaan (そうだ · ようだ · らしい · はずだ)",
          jp: "Lihat langsung → ～そうだ (Akar) ｜ Kabar berita → ～そうだ (Plain) ｜ Panca indra/analogi → ～ようだ ｜ Info luar/rumor → ～らしい ｜ Logika pasti → はずだ",
          romaji: "Visual -> sou da (stem) | Berita -> sou da (plain) | Indra -> you da | Rumor -> rashii | Logika -> hazu da",
          id: "Cari kata kunci di kalimat soal! Ada 天気予報[てんきよほう]によると / 聞[き]いた → ～そうだ (kabar) atau ～らしい. Ada においがする / 音[おと]がする → ～ようだ. Ada jadwal/bukti kuat → はずだ.",
          note: "Pengecoh klasik: いい → よさそう (bukan いそう), な-sifat visual membuang な (簡単[かんたん]そう).",
          audio: "あめが ふりそうです。あめが ふるそうです。あめが ふるようです。あめが ふるらしいです。"
        },
        {
          label: "Jurus 3 — Cek Siapa yang Bergerak untuk Keigo & Memberi-Menerima",
          jp: "Atasan beraksi → 尊敬語[そんけいご] (お〜になる / いらっしゃる) ｜ Saya beraksi → 謙譲語[けんじょうご] (お〜する / 伺[うかが]う) ｜ Saya terima → いただく / くださる",
          romaji: "Atasan -> Sonkeigo | Saya -> Kenjougo | Saya terima -> itadaku / kudasaru",
          id: "Jangan hanya menerjemahkan arti kamus! Tentukan dulu SIAPA subjek kalimatnya. Kalau subjeknya 'saya/kami', otomatis coret semua opsi 尊敬語[そんけいご]!",
          note: "Kunci cepat: さしあげる (saya beri), くださる (beliau beri ke saya), いただく (saya menerima dari beliau).",
          audio: "いらっしゃいます。うかがいます。さしあげます。くださいます。いただきます。"
        },
        {
          label: "Jurus 4 — Cek Pantangan Ekor Kalimat pada 4 Pengandaian (と · ば · たら · なら)",
          jp: "Ada ～てください / ～ましょう / ～たい di belakang? → Coret と! ｜ Menanggapi topik lawan bicara? → Pilih なら!",
          romaji: "Ada -te kudasai / -mashou / -tai? -> Coret to! | Tanggapi topik lawan -> nara!",
          id: "～と melarang keras kalimat keinginan, ajakan, atau perintah di klausa belakang. Kalau ada saran/rekomendasi berdasarkan ucapan orang lain ('kalau mau beli kamera...'), kunci なら.",
          note: "Untuk urutan waktu satu kali di masa lalu ('ketika saya sampai, sudah tidak ada'), hanya ～たら yang tepat.",
          audio: "おすと でます。いくなら いまです。きたら おしえてください。"
        },
        {
          label: "Jurus 5 — Cek Sambungan Kelas Kata Plain Sebelum Mengartikan",
          jp: "Kata Benda ＋ の → はず / よう / ため ｜ Kata Benda ＋ な → ので / のに / んです ｜ Kata Benda ＋ だ → そう (kabar) ｜ Kata Kerja ない → ように",
          romaji: "Benda + no -> hazu / you / tame | Benda + na -> node / noni / ndesu | Benda + da -> sou | Kerja nai -> you ni",
          id: "Banyak soal N4 bisa dijawab benar hanya dengan memeriksa satu huruf tepat sebelum titik-titik (の vs な vs だ vs kamus vs akar).",
          note: "Kalau 2 opsi artinya sama persis, pemenangnya hampir pasti yang tata bahasa sambungannya sesuai kelas kata di depannya.",
          audio: "やすみの はずです。やすみなので いきます。やすみだそうです。"
        }
      ],
      examples: [
        {
          jp: "天気予報[てんきよほう]によると、明日[あした]は 寒[さむ]くなるそうです。",
          romaji: "Tenki yohou ni yoru to, ashita wa samuku naru sou desu.",
          id: "Menurut prakiraan cuaca, katanya besok akan menjadi dingin.",
          audio: "てんきよほうに よると、あしたは さむくなるそうです。"
        },
        {
          jp: "私[わたし]が 明日[あした] お宅[たく]へ 伺[うかが]います。",
          romaji: "Watashi ga ashita otaku e ukagaimasu.",
          id: "Besok saya yang akan berkunjung ke rumah Anda (subjek saya → 謙譲語[けんじょうご]).",
          audio: "わたしが あした おたくへ うかがいます。"
        },
        {
          jp: "安[やす]い パソコンを 買[か]うなら、秋葉原[あきはばら]が いいですよ。",
          romaji: "Yasui pasokon o kau nara, Akihabara ga ii desu yo.",
          id: "Kalau mau membeli komputer murah, Akihabara bagus lho (tanggapan saran → なら).",
          audio: "やすい パソコンを かうなら、あきはばらが いいですよ。"
        }
      ],
      nonExamples: [
        {
          rightJp: "駅[えき]に 着[つ]いたら、電話[でんわ]して ください。",
          rightRomaji: "Eki ni tsuitara, denwa shite kudasai.",
          rightId: "Kalau sudah sampai di stasiun, tolong telepon saya.",
          wrongJp: "駅[えき]に 着[つ]くと、電話[でんわ]して ください。",
          wrongRomaji: "Eki ni tsuku to, denwa shite kudasai.",
          why: "Ekor kalimat berupa perintah/permintaan (～てください), maka opsi ～と wajib langsung dicoret."
        },
        {
          rightJp: "私[わたし]が 資料[しりょう]を お持[も]ちします。",
          rightRomaji: "Watashi ga shiryou o omochi shimasu.",
          rightId: "Saya yang akan membawakan dokumennya.",
          wrongJp: "私[わたし]が 資料[しりょう]を お持[も]ちに なります。",
          wrongRomaji: "Watashi ga shiryou o omochi ni narimasu.",
          why: "Subjek adalah 'saya' (私[わたし]) — pola お〜になる adalah 尊敬語[そんけいご] untuk atasan, jadi langsung gugur."
        }
      ],
      miniCheck: [
        {
          id: "mc_f13_1",
          prompt: "Ada kata kunci 「天気予報[てんきよほう]によると」 ('Menurut prakiraan cuaca'). Opsi mana yang langsung benar?",
          promptJp: "天気予報[てんきよほう]によると、今日[きょう]は 雨[あめ]が （　　　）。",
          promptRomaji: "Tenki yohou ni yoru to, kyou wa ame ga (      ).",
          options: [
            { jp: "降[ふ]りそうです", romaji: "furisou desu" },
            { jp: "降[ふ]るそうです", romaji: "furu sou desu" },
            { jp: "降[ふ]るはずです", romaji: "furu hazu desu" }
          ],
          answer: 1,
          feedbackRight: "Tepat! Ada sumber berita eksternal (〜によると), jadi pilih ～そうだ kabar berita (Bentuk Biasa ＋ そうです → 降[ふ]るそうです).",
          feedbackWrong: "降[ふ]りそうです hanya untuk pandangan mata langsung tanpa sumber berita, bukan 〜によると."
        },
        {
          id: "mc_f13_2",
          prompt: "Ekor kalimat berupa ajakan 「～ましょう」. Pengandaian mana yang WAJIB langsung dicoret?",
          promptJp: "時間[じかん]が あ（　　　）、映画[えいが]を 見[み]ましょう。",
          promptRomaji: "Jikan ga a(      ), eiga o mimashou.",
          options: [
            { jp: "ったら", romaji: "ttara" },
            { jp: "るなら", romaji: "ru nara" },
            { jp: "ると", romaji: "ru to" }
          ],
          answer: 2,
          feedbackRight: "Benar! ～と DILARANG diikuti kalimat ajakan (～ましょう), perintah, atau permintaan — jadi ると wajib dicoret!",
          feedbackWrong: "Yang wajib dicoret adalah ～ると karena melarang ekor ajakan/perintah."
        }
      ]
    }
  ]
};
