/* FONDASI LANJUTAN JLPT N4 (PENGGANTI BAB 0 PEMULA KHUSUS MINNA NO NIHONGO II)
 * Peta ringkas 6 konjugasi inti, Sonkeigo vs Kenjougo, Otomatis vs Sengaja, serta Aspek & Dugaan.
 * Seluruh kanji pada field teks memakai format furigana ketat 漢字[かな]; field audio bersih untuk TTS.
 */
window.MNN_N4_FONDASI = {
  title: "Fondasi Lanjutan JLPT N4 — Peta Konjugasi, Keigo & Jebakan Inti",
  subtitle: "Rangkuman visual wajib sebelum masuk Bab 26–50: 6 konjugasi kata kerja N4, pasangan 尊敬語[そんけいご] vs 謙譲語[けんじょうご], 自動詞[じどうし] vs 他動詞[たどうし], serta aspek waktu dan 4 pola dugaan.",
  cards: [
    {
      id: "konjugasi6",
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
    }
  ]
};
