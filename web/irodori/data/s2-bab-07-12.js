(function (root) {
  "use strict";
  const L = ((root.MNN_IRODORI_A2_LESSONS = root.MNN_IRODORI_A2_LESSONS || { s1: {}, s2: {} }).s2 = root.MNN_IRODORI_A2_LESSONS.s2 || {});

  /* ========================================================================
   * BAB 7: 雨[あめ]が 降[ふ]ったら、ホールで やります
   * Topik: Pengumuman Warga & Siaran · Can-do 28–31
   * ======================================================================== */
  L[7] = {
    dialogs: [
      {
        title: "掲示板[けいじばん]の お 知[し]らせを 読[よ]む",
        context: "Raka melihat pengumuman kerja bakti dan acara musim panas di papan pengumuman dekat pintu apartemen bersama tetangganya, Tanaka.",
        note: "Pola `〜たら` sangat sering dipakai dalam pengumuman warga Jepang untuk menyatakan rencana cadangan, misalnya `雨[あめ]が 降[ふ]ったら、中止[ちゅうし]です` (jika hujan, dibatalkan) atau pindah ke dalam gedung.",
        lines: [
          {
            speaker: "ラカ",
            gender: "male",
            jp: "田中[たなか]さん、掲示板[けいじばん]に 新[あたら]しい お 知[し]らせが 貼[は]って ありますね。何[なに]が 書[か]いて ありますか。",
            romaji: "Tanaka-san, keijiban ni atarashii oshirase ga hatte arimasu ne. Nani ga kaite arimasu ka.",
            id: "Pak Tanaka, ada pengumuman baru ditempel di papan ya. Tertulis apa ya?",
            audio: "たなかさん、けいじばんにあたらしいおしらせがはってありますね。なにがかいてありますか。"
          },
          {
            speaker: "田中[たなか]",
            gender: "female",
            jp: "ああ、来週[らいしゅう]の 日曜日[にちようび]の 地域[ちいき] 掃除[そうじ]と 交流会[こうりゅうかい]の 案内[あんない]ですよ。",
            romaji: "Aa, raishuu no nichiyoubi no chiiki souji to kouryuu-kai no annai desu yo.",
            id: "Oh, itu pemberitahuan kerja bakti warga dan acara kumpul hari Minggu minggu depan.",
            audio: "ああ、らいしゅうのにちようびのちいきそうじとこうりゅうかいのあんないですよ。"
          },
          {
            speaker: "ラカ",
            gender: "male",
            jp: "何時[なんじ]に どこへ 行[い]けば いいですか。",
            romaji: "Nanji ni doko e ikeba ii desu ka.",
            id: "Jam berapa dan ke mana saya harus pergi?",
            audio: "なんじにどこへいけばいいですか。"
          },
          {
            speaker: "田中[たなか]",
            gender: "female",
            jp: "朝[あさ] 9時[くじ]に 桜[さくら] 公園[こうえん]に 集合[しゅうごう]です。軍手[ぐんて]と 飲[の]み 物[もの]を 持[も]って 来[き]て ください。",
            romaji: "Asa kuji ni Sakura Kouen ni shuugou desu. Gunte to nomimono o motte kite kudasai.",
            id: "Kumpul pukul 09.00 pagi di Taman Sakura. Tolong bawa sarung tangan kerja dan minuman.",
            audio: "あさくじにさくらこうえんにしゅうごうです。ぐんてとのみものをもってきてください。"
          },
          {
            speaker: "ラカ",
            gender: "male",
            jp: "もし 雨[あめ]が 降[ふ]ったら、中止[ちゅうし]ですか。",
            romaji: "Moshi ame ga futtara, chuushi desu ka.",
            id: "Kalau seandainya turun hujan, apakah dibatalkan?",
            audio: "もしあめがふったら、ちゅうしですか。"
          },
          {
            speaker: "田中[たなか]",
            gender: "female",
            jp: "掃除[そうじ]は 中止[ちゅうし]ですが、交流会[こうりゅうかい]は 雨[あめ]が 降[ふ]ったら、公民館[こうみんかん]の ホールで やりますよ。",
            romaji: "Souji wa chuushi desu ga, kouryuukai wa ame ga futtara, kouminkan no hooru de yarimasu yo.",
            id: "Kerja baktinya batal, tapi kalau hujan, acara kumpulnya tetap diadakan di aula balai warga.",
            audio: "そうじはちゅうしですが、こうりゅうかいはあめがふったら、こうみんかんのほーるでやりますよ。"
          }
        ]
      },
      {
        title: "ガス 点検[てんけん]の お 知[し]らせですね",
        context: "Dina menemukan selebaran pemeriksaan gas berkala di kotak pos apartemennya dan menanyakannya kepada tetangga sebelah, Sato.",
        note: "Pemeriksaan gas (`ガス 点検[てんけん]`) biasanya diwajibkan setiap beberapa tahun di Jepang. Jika tidak bisa hadir sesuai jadwal, kita bisa mengubah tanggal lewat QR code atau telepon.",
        lines: [
          {
            speaker: "ディナ",
            gender: "female",
            jp: "すみません、佐藤[さとう]さん。郵便[ゆうびん]受[う]けに この 紙[かみ]が 入[はい]って いたんですが、何[なに]ですか。",
            romaji: "Sumimasen, Satou-san. Yuubin-uke ni kono kami ga haitte ita n desu ga, nan desu ka.",
            id: "Permisi, Bu Sato. Ada kertas ini di kotak pos saya, ini apa ya?",
            audio: "すみません、さとうさん。ゆうびんうけにこのかみがはいっていたんですが、なんですか。"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "male",
            jp: "見[み]せて ください。ああ、これは ガス 点検[てんけん]の お 知[し]らせですね。",
            romaji: "Misete kudasai. Aa, kore wa gasu tenken no oshirase desu ne.",
            id: "Coba saya lihat. Oh, ini pemberitahuan pemeriksaan gas.",
            audio: "みせてください。ああ、これはがすてんけんのおしらせですね。"
          },
          {
            speaker: "ディナ",
            gender: "female",
            jp: "家[いえ]の 中[なか]に 入[はい]りますか。その 日[ひ]、仕事[しごと]が あるんですが……。",
            romaji: "Ie no naka ni hairimasu ka. Sono hi, shigoto ga aru n desu ga...",
            id: "Apakah petugasnya masuk ke dalam rumah? Hari itu saya ada kerja...",
            audio: "いえのなかにはいりますか。そのひ、しごとがあるんですが……。"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "male",
            jp: "はい、コンロと 給湯器[きゅうとうき]を 確認[かくにん] するので、立[た]ち 会[あ]いが 必要[ひつよう]です。15分[ぷん]ぐらいで 終[お]わりますよ。",
            romaji: "Hai, konro to kyuutouki o kakunin suru node, tachiai ga hitsuyou desu. Juugofun gurai de owarimasu yo.",
            id: "Iya, karena mereka mengecek kompor dan pemanas air, penghuni perlu mendampingi. Selesai sekitar 15 menit kok.",
            audio: "はい、こんろときゅうとうきをかくにんするので、たちあいがひつようです。じゅうごふんぐらいでおわりますよ。"
          },
          {
            speaker: "ディナ",
            gender: "female",
            jp: "都合[つごう]が 悪[わる]かったら、日[ひ]を 変[か]えられますか。",
            romaji: "Tsugou ga warukattara, hi o kaeraremasu ka.",
            id: "Kalau jadwalnya tidak cocok, bisakah ganti hari?",
            audio: "つごうがわるかったら、ひをかえられますか。"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "male",
            jp: "ええ、下[した]の QR コードから オンラインで 簡単[かんたん]に 変更[へんこう] できますよ。",
            romaji: "Ee, shita no QR koodo kara onrain de kantan ni henkou dekimasu yo.",
            id: "Ya, lewat QR code di bagian bawah, bisa diubah dengan mudah secara online.",
            audio: "ええ、したのきゅーあーるこーどからおんらいんでかんたんにへんこうできますよ。"
          }
        ]
      },
      {
        title: "さくら 市民[しみん] センターから お 知[し]らせします",
        context: "Saat berjalan pulang bersama rekan kerja, Sari mendengar siaran pengeras suara kota (無線[むせん] 放送[ほうそう]) tentang acara dan layanan vaksinasi.",
        note: "Siaran luar ruang (`防災[ぼうさい] 行政[ぎょうせい] 無線[むせん]`) di Jepang kadang terdengar bergema. Saat ini banyak kota juga mengirim teks siaran tersebut ke aplikasi resmi kota atau LINE.",
        lines: [
          {
            speaker: "サリ",
            gender: "female",
            jp: "あ、外[そと]から 放送[ほうそう]が 聞[き]こえますね。今[いま]、何[なに]を 言[い]って いましたか。",
            romaji: "A, soto kara housou ga kikoemasu ne. Ima, nani o itte imashita ka.",
            id: "Eh, terdengar siaran dari luar ya. Tadi dibilang apa ya?",
            audio: "あ、そとからほうそうがきこえますね。いま、なにをいっていましたか。"
          },
          {
            speaker: "山本[やまもと]",
            gender: "male",
            jp: "さくら 市民[しみん] センターからの お 知[し]らせですよ。今週末[こんしゅうまつ]に フリマと 映画[えいが] 上映会[じょうえいかい]が あるそうです。",
            romaji: "Sakura Shimin Sentaa kara no oshirase desu yo. Konshuumatsu ni furima to eiga jouei-kai ga aru sou desu.",
            id: "Itu pengumuman dari Pusat Warga Sakura. Katanya akhir pekan ini ada pasar loak dan pemutaran film.",
            audio: "さくらしみんせんたーからのおしらせですよ。こんしゅうまつにふりまとえいがじょうえいかいがあるそうです。"
          },
          {
            speaker: "サリ",
            gender: "female",
            jp: "へえ、おもしろそうですね！参加費[さんかひ]は かかりますか。",
            romaji: "Hee, omoshirosou desu ne! Sankahi wa kakarimasu ka.",
            id: "Wah, kelihatannya menarik ya! Apakah ada biaya masuknya?",
            audio: "へえ、おもしろそうですね！さんかひはかかりますか。"
          },
          {
            speaker: "山本[やまもと]",
            gender: "male",
            jp: "入場[にゅうじょう] 無料[むりょう]ですが、映画[えいが]は 先着[せんちゃく] 80名[めい]と 言[い]って いました。早[はや]めに 行[い]った ほうが いいですよ。",
            romaji: "Nyuujou muryou desu ga, eiga wa senchaku hachijuu-mei to itte imashita. Hayame ni itta hou ga ii desu yo.",
            id: "Masuknya gratis, tapi untuk film katanya untuk 80 pendaftar pertama. Sebaiknya datang agak awal.",
            audio: "にゅうじょうむりょうですが、えいがはせんちゃくはちじゅうめいといっていました。はやめにいったほうがいいですよ。"
          },
          {
            speaker: "サリ",
            gender: "female",
            jp: "聞[き]き取[と]れない ときは、どこで 確認[かくにん] できますか。",
            romaji: "Kikitorenai toki wa, doko de kakunin dekimasu ka.",
            id: "Kalau tidak tertangkap suaranya, di mana kita bisa mengeceknya?",
            audio: "ききとれないときは、どこでかくにんできますか。"
          },
          {
            speaker: "山本[やまもと]",
            gender: "male",
            jp: "市[し]の 公式[こうしき] LINEに 登録[とうろく] したら、同[おな]じ お 知[し]らせが 文字[もじ]で 届[とど]くので 便利[べんり]ですよ。",
            romaji: "Shi no koushiki LINE ni touroku shitara, onaji oshirase ga moji de todoku node benri desu yo.",
            id: "Kalau daftar ke LINE resmi kota, pengumuman yang sama masuk dalam bentuk teks jadi praktis banget.",
            audio: "しのこうしきらいんにとうろくしたら、おなじおしらせがもじでとどくのでべんりですよ。"
          }
        ]
      },
      {
        title: "盆踊[ぼんおど]り、何[なん]ですか",
        context: "Di ruang istirahat kantor, senior Fujimoto mengajak Bayu ikut festival Bon Odori di halaman kuil dekat tempat kerja.",
        note: "Banyak warga lokal dengan senang hati mengundang pendatang asing ke acara `盆踊[ぼんおど]り`. Tidak perlu mahir menari—cukup ikut berputar mengikuti peserta di depan sambil mengenakan pakaian santai atau yukata.",
        lines: [
          {
            speaker: "藤本[ふじもと]",
            gender: "female",
            jp: "バユさん、今度[こんど]の 土曜日[どようび]、ひまですか。近[ちか]くの 神社[じんじゃ]で 盆踊[ぼんおど]りが ありますよ。",
            romaji: "Bayu-san, kondo no doyoubi, hima desu ka. Chikaku no jinja de bon-odori ga arimasu yo.",
            id: "Bayu, Sabtu depan senggang? Ada Bon Odori di kuil dekat sini lho.",
            audio: "ばゆさん、こんどのどようび、ひまですか。ちかくのじんじゃでぼんおどりがありますよ。"
          },
          {
            speaker: "バユ",
            gender: "male",
            jp: "盆踊[ぼんおど]り……何[なん]ですか。はじめて 聞[き]きました。",
            romaji: "Bon-odori... nan desu ka. Hajimete kikimashita.",
            id: "Bon Odori... itu apa ya? Saya baru pertama kali dengar.",
            audio: "ぼんおどり……なんですか。はじめてききました。"
          },
          {
            speaker: "藤本[ふじもと]",
            gender: "female",
            jp: "日本[にほん]の 夏[なつ]の 伝統的[でんとうてき]な お 祭[まつ]りです。音楽[おんがく]に 合[あ]わせて、みんなで 輪[わ]に なって 踊[おど]るんです。",
            romaji: "Nihon no natsu no dentouteki na o-matsuri desu. Ongaku ni awasete, minna de wa ni natte odoru n desu.",
            id: "Itu festival tradisional musim panas Jepang. Semua orang membentuk lingkaran dan menari mengikuti irama musik.",
            audio: "にほんのなつのでんとうてきなおまつりです。おんがくにあわせて、みんなでわになっておどるんです。"
          },
          {
            speaker: "バユ",
            gender: "male",
            jp: "踊[おど]りが できなくても、参加[さんか] できますか。",
            romaji: "Odori ga dekinakute mo, sanka dekimasu ka.",
            id: "Walaupun tidak bisa menari, boleh ikut?",
            audio: "おどりができなくても、さんかできますか。"
          },
          {
            speaker: "藤本[ふじもと]",
            gender: "female",
            jp: "もちろんです！簡単[かんたん]な 動[うご]きなので、前[まえ]の 人[ひと]を まねすれば 大丈夫[だいじょうぶ]ですよ。屋台[やたい]も たくさん 出[で]ます。",
            romaji: "Mochiron desu! Kantan na ugoki nanode, mae no hito o manesureba daijoubu desu yo. Yatai mo takusan demasu.",
            id: "Tentu saja! Gerakannya sederhana, tinggal meniru orang di depan saja sudah aman. Kedai jajanan juga banyak yang buka.",
            audio: "もちろんです！かんたんなうごきなので、まえのひとをまねすればだいじょうぶですよ。やたいもたくさんでます。"
          },
          {
            speaker: "バユ",
            gender: "male",
            jp: "たのしそうですね！ぜひ 行[い]って みたいです。",
            romaji: "Tanoshisou desu ne! Zehi itte mitai desu.",
            id: "Kelihatannya seru ya! Saya pasti mau coba datang.",
            audio: "たのしそうですね！ぜひいってみたいです。"
          }
        ]
      },
      {
        title: "断水[だんすい]と エレベーター 点検[てんけん]の 確認[かくにん]",
        context: "Putri bertanya ke pengelola gedung (管理人[かんりにん]) soal jadwal pemadaman air sementara yang tertera di aplikasi penghuni apartemen.",
        note: "Apartemen modern Jepang sering mengirim pemberitahuan `断水[だんすい]` (air mati) atau `停電[ていでん]` (listrik padam) melalui aplikasi pengelola gedung agar penghuni sempat menampung air sebelumnya.",
        lines: [
          {
            speaker: "プトリ",
            gender: "female",
            jp: "すみません、管理人[かんりにん]さん。アプリで 見[み]たんですが、来週[らいしゅう]の 火曜日[かようび]に 水[みず]が 止[と]まるんですか。",
            romaji: "Sumimasen, kanrinin-san. Apuri de mita n desu ga, raishuu no kayoubi ni mizu ga tomaru n desu ka.",
            id: "Permisi, Pak Pengelola. Saya lihat di aplikasi, apa betul Selasa minggu depan airnya dimatikan?",
            audio: "すみません、かんりにんさん。あぷりでみたんですが、らいしゅうのかようびにみずがとまるんですか。"
          },
          {
            speaker: "管理人[かんりにん]",
            gender: "male",
            jp: "はい、貯水[ちょすい] タンクの 清掃[せいそう]の ため、午後[ごご] 1時[いちじ]から 3時[さんじ]まで 断水[だんすい]に なります。",
            romaji: "Hai, chosui tanku no seisou no tame, gogo ichiji kara sanji made dansui ni narimasu.",
            id: "Betul, karena pembersihan tangki air, air akan diputus dari pukul 13.00 sampai 15.00.",
            audio: "はい、ちょすいたんくのせいそうのため、ごごいちじからさんじまでだんすいになります。"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "トイレや 洗濯機[せんたくき]も 使[つか]えませんか。",
            romaji: "Toire ya sentakuki mo tsukaemasen ka.",
            id: "Toilet dan mesin cuci juga tidak bisa dipakai?",
            audio: "といれやせんたくきもつかえませんか。"
          },
          {
            speaker: "管理人[かんりにん]",
            gender: "male",
            jp: "ええ、その 時間[じかん]は 使[つか]えないので、前[まえ]に お 風呂[ふろ]や ペットボトルに 水[みず]を ためて おいて ください。",
            romaji: "Ee, sono jikan wa tsukaenai node, mae ni o-furo ya pettobotoru ni mizu o tamete oite kudasai.",
            id: "Ya, selama jam itu tidak bisa dipakai, jadi mohon tampung air di bak mandi atau botol sebelumnya.",
            audio: "ええ、そのじかんはつかえないので、まえにおふろやぺっとぼとるにみずをためておいてください。"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "エレベーターは 大丈夫[だいじょうぶ]ですか。",
            romaji: "Erebeetaa wa daijoubu desu ka.",
            id: "Kalau liftnya aman?",
            audio: "えれべーたーはだいじょうぶですか。"
          },
          {
            speaker: "管理人[かんりにん]",
            gender: "male",
            jp: "エレベーターは 通常[つうじょう]どおり 動[うご]きますよ。作業[さぎょう]が 早[はや]く 終[お]わったら、アプリで お 知[し]らせ します。",
            romaji: "Erebeetaa wa tsuujou doori ugokimasu yo. Sagyou ga hayaku owattara, apuri de oshirase shimasu.",
            id: "Lift tetap beroperasi normal kok. Kalau pekerjaan selesai lebih cepat, akan kami kabari lewat aplikasi.",
            audio: "えれべーたーはつうじょうどおりうごきますよ。さぎょうがはやくおわったら、あぷりでおしらせします。"
          }
        ]
      },
      {
        title: "ボランティアの お 誘[さそ]い",
        context: "Watanabe mengajak Arif menjadi sukarelawan pembantu stan minum di acara piknik dan olahraga kelurahan.",
        note: "Saat bertanya isi acara setelah diajak, frasa singkat seperti `どんな ことを するんですか` atau `何[なに]を 持[も]って 行[い]けば いいですか` sangat natural dan sopan.",
        lines: [
          {
            speaker: "渡辺[わたなべ]",
            gender: "male",
            jp: "アリフさん、今月[こんげつ]の 25日[にち]に 町内会[ちょうないかい]の 運動会[うんどうかい]が あるんですが、一緒[いっしょ]に 手伝[てつだ]いませんか。",
            romaji: "Arifu-san, kongetsu no nijuugo-nichi ni chounaikai no undoukai ga aru n desu ga, issho ni tetsudaimasen ka.",
            id: "Arif, tanggal 25 bulan ini ada pesta olahraga warga, mau ikut membantu bersama?",
            audio: "ありふさん、こんげつのにじゅうごにちにちょうないかいのうんどうかいがあるんですが、いっしょにてつだいませんか。"
          },
          {
            speaker: "アリフ",
            gender: "male",
            jp: "運動会[うんどうかい]ですか。ボランティアは どんな ことを するんですか。",
            romaji: "Undoukai desu ka. Borantia wa donna koto o suru n desu ka.",
            id: "Pesta olahraga ya. Relawannya mengerjakan apa saja ya?",
            audio: "うんどうかいですか。ぼらんてぃあはどんなことをするんですか。"
          },
          {
            speaker: "渡辺[わたなべ]",
            gender: "male",
            jp: "受付[うけつけ]や 飲[の]み 物[もの]を 配[くば]る 仕事[しごと]です。お 昼[ひる]に お 弁当[べんとう]も 出[で]ますよ。",
            romaji: "Uketsuke ya nomimono o kubaru shigoto desu. Ohiru ni o-bentou mo demasu yo.",
            id: "Tugasnya di resepsionis dan membagikan minuman. Saat siang juga disediakan bento lho.",
            audio: "うけつけやのみものをくばるしごとです。おひるにおべんとうもでますよ。"
          },
          {
            speaker: "アリフ",
            gender: "male",
            jp: "いいですね！何時[なんじ]から 何時[なんじ]までですか。",
            romaji: "Ii desu ne! Nanji kara nanji made desu ka.",
            id: "Boleh juga! Dari jam berapa sampai jam berapa?",
            audio: "いいですね！なんじからなんじまでですか。"
          },
          {
            speaker: "渡辺[わたなべ]",
            gender: "male",
            jp: "朝[あさ] 8時半[はちじはん]から 昼[ひる]の 1時[いちじ]までです。動[うご]きやすい 靴[くつ]で 来[き]て ください。",
            romaji: "Asa hachiji-han kara hiru no ichiji made desu. Ugokiyasui kutsu de kite kudasai.",
            id: "Dari pukul 08.30 pagi sampai 13.00 siang. Tolong pakai sepatu yang nyaman untuk bergerak.",
            audio: "あさはちじはんからひるのいちじまでです。うごきやすいくつできてください。"
          },
          {
            speaker: "アリフ",
            gender: "male",
            jp: "分[わ]かりました。もし 強[つよ]い 雨[あめ]が 降[ふ]ったら、どう なりますか。",
            romaji: "Wakarimashita. Moshi tsuyoi ame ga futtara, dou narimasu ka.",
            id: "Mengerti. Kalau turun hujan deras, bagaimana jadinya?",
            audio: "わかりました。もしつよいあめがふったら、どうなりますか。"
          }
        ]
      }
    ],
    cards: [
      {
        title: "掲示板[けいじばん]：夏[なつ]の 交流会[こうりゅうかい]",
        jp: "【地域[ちいき] 交流会[こうりゅうかい]の お 知[し]らせ】日時[にちじ]：8月[はちがつ] 16日[にち]（土[ど]）16時[じ]〜20時[じ]／場所[ばしょ]：桜[さくら] 公園[こうえん]（雨[あめ]の 場合[ばあい]は 市民[しみん] センター ホール）／内容[ないよう]：盆踊[ぼんおど]り・屋台[やたい]・花火[はなび]／参加費[さんかひ]：無料[むりょう]。ぜひ ご 家族[かぞく]で お 越[こ]し ください。",
        romaji: "[Chiiki kouryuukai no oshirase] Nichiji: Hachigatsu juurokunichi (do) juurokuji–nijuuji / Basho: Sakura Kouen (ame no baai wa Shimin Sentaa Hooru) / Naiyou: Bon-odori, yatai, hanabi / Sankahi: Muryou. Zehi go-kazoku de okoshi kudasai.",
        id: "[Pengumuman Acara Kumpul Warga] Waktu: Sabtu, 16 Agustus pukul 16.00–20.00 / Tempat: Taman Sakura (jika hujan pindah ke Aula Pusat Warga) / Acara: Bon Odori, stan makanan, kembang api / Biaya: Gratis. Silakan datang bersama keluarga.",
        audio: "ちいきこうりゅうかいのおしらせ。にちじ、はちがつじゅうろくにちどようび、じゅうろくじからにじゅうじ。ばしょ、さくらこうえん。あめのばあいはしみんせんたーほーる。ないよう、ぼんおどり、やたい、はなび。さんかひ、むりょう。ぜひごかぞくでおこしください。"
      },
      {
        title: "郵便[ゆうびん]受[う]け：ガス 点検[てんけん]の 案内[あんない]",
        jp: "【重要[じゅうよう]：ガス 設備[せつび] 定期[ていき] 点検[てんけん]】日時[にちじ]：10月[じゅうがつ] 12日[にち]（日[にち]）10時[じ]〜12時[じ]／所要[しょよう] 時間[じかん]：約[やく] 15分[ぷん]／ご 在宅[ざいたく]を お 願[ねが]い します。日[ひ]の 変更[へんこう]は 右下[みぎした]の QR コードから お 手続[てつづ]き ください。",
        romaji: "[Juuyou: Gasu setsubi teiki tenken] Nichiji: Juugatsu juuninichi (nichi) juuji–juuniji / Shoyou jikan: Yaku juugofun / Go-zaitaku o onegai shimasu. Hi no henkou wa migishita no QR koodo kara o-tetsuzuki kudasai.",
        id: "[Penting: Pemeriksaan Rutin Gas] Waktu: Minggu, 12 Oktober pukul 10.00–12.00 / Durasi: sekitar 15 menit / Mohon berada di rumah. Perubahan jadwal dapat dilakukan lewat QR code di kanan bawah.",
        audio: "じゅうよう、がすせつびていきてんけん。にちじ、じゅうがつじゅうににちにちようび、じゅうじからじゅうにじ。しょようじかん、やくじゅうごふん。ございたくをおねがいします。ひのへんこうはみぎしたのきゅーあーるこーどからおてつづきください。"
      },
      {
        title: "防災[ぼうさい] 無線[むせん]・公式[こうしき] LINE 通知[つうち]",
        jp: "こちらは さくら 市民[しみん] センターです。明日[あした] 午前[ごぜん] 10時[じ]から 駅前[えきまえ] 広場[ひろば]で 地元[じもと] 野菜[やさい]の 朝市[あさいち]を 開[ひら]きます。エコバッグを 持参[じさん] して ください。雨[あめ]が 降[ふ]ったら、翌週[よくしゅう]に 延期[えんき] します。",
        romaji: "Kochira wa Sakura Shimin Sentaa desu. Ashita gozen juuji kara ekimae hiroba de jimoto yasai no asaichi o hirakimasu. Ekobaggu o jisan shite kudasai. Ame ga futtara, yokushuu ni enki shimasu.",
        id: "Ini Pusat Warga Sakura. Besok mulai pukul 10.00 pagi di plaza depan stasiun akan diadakan pasar pagi sayuran lokal. Mohon bawa tas belanja sendiri. Jika turun hujan, ditunda ke minggu berikutnya.",
        audio: "こちらはさくらしみんせんたーです。あしたごぜんじゅうじからえきまえひろばでじもとやさいのあさいちをひらきます。えこばっぐをじさんしてください。あめがふったら、よくしゅうにえんきします。"
      },
      {
        title: "マンション 管理[かんり] アプリ 通知[つうち]",
        jp: "【断水[だんすい]の お 知[し]らせ】貯水[ちょすい] タンク 清掃[せいそう]のため、11月[じゅういちがつ] 4日[よっか]（火[か]）13時[じ]〜15時[じ]は 断水[だんすい] します。作業[さぎょう] 後[ご]、最初[さいしょ]に 出[で]る 水[みず]は 少[すこ]し 濁[にご]る ことが あります。",
        romaji: "[Dansui no oshirase] Chosui tanku seisou no tame, juuichigatsu yokka (ka) juusanji–juugoji wa dansui shimasu. Sagyougo, saisho ni deru mizu wa sukoshi nigoru koto ga arimasu.",
        id: "[Pemberitahuan Pemutusan Air] Karena pembersihan tangki air, air mati pada Selasa, 4 November pukul 13.00–15.00. Setelah pekerjaan selesai, air yang pertama keluar mungkin sedikit keruh.",
        audio: "だんすいのおしらせ。ちょすいたんくせいそうのため、じゅういちがつよっかかようび、じゅうさんじからじゅうごじはだんすいします。さぎょうご、さいしょにでるみずはすこしにごることがあります。"
      }
    ],
    grammar: [
      {
        title: "〜たら（pengandaian rencana & perubahan jadwal）",
        pattern: "動詞[どうし]・形容詞[けいようし] た形[けい] + ら",
        explain: "Dipakai sangat luas dalam pengumuman warga dan percakapan sehari-hari untuk menyatakan syarat atau rencana cadangan ('kalau..., maka...').",
        examples: [
          {
            jp: "雨[あめ]が 降[ふ]ったら、公民館[こうみんかん]の ホールで やります。",
            romaji: "Ame ga futtara, kouminkan no hooru de yarimasu.",
            id: "Kalau turun hujan, akan diadakan di aula balai warga."
          },
          {
            jp: "都合[つごう]が 悪[わる]かったら、オンラインで 変更[へんこう] できます。",
            romaji: "Tsugou ga warukattara, onrain de henkou dekimasu.",
            id: "Kalau waktunya tidak cocok, bisa diubah secara online."
          },
          {
            jp: "作業[さぎょう]が 早[はや]く 終[お]わったら、アプリで お 知[し]らせ します。",
            romaji: "Sagyou ga hayaku owattara, apuri de oshirase shimasu.",
            id: "Kalau pekerjaan selesai lebih cepat, akan dikabari lewat aplikasi."
          }
        ]
      },
      {
        title: "〜て あります（keadaan hasil pengumuman/persiapan）",
        pattern: "他動詞[たどうし] て形[けい] + あります",
        explain: "Menunjukkan bahwa seseorang sengaja melakukan suatu tindakan sebelumnya dan hasilnya masih terlihat sekarang, misalnya pengumuman yang ditempel di papan.",
        examples: [
          {
            jp: "掲示板[けいじばん]に お 知[し]らせが 貼[は]って あります。",
            romaji: "Keijiban ni oshirase ga hatte arimasu.",
            id: "Pengumuman tertempel di papan warga."
          },
          {
            jp: "入口[いりぐち]に チラシが 置[お]いて あります。",
            romaji: "Iriguchi ni chirashi ga oite arimasu.",
            id: "Pamflet diletakkan di pintu masuk."
          }
        ]
      },
      {
        title: "〜そうです（kabar dari siaran/pengumuman）",
        pattern: "普通形[ふつうけい] + そうです",
        explain: "Menyampaikan ulang informasi yang baru didengar dari siaran kota, tetangga, atau dibaca dari surat pengumuman.",
        examples: [
          {
            jp: "今週末[こんしゅうまつ]に 朝市[あさいち]が あるそうです。",
            romaji: "Konshuumatsu ni asaichi ga aru sou desu.",
            id: "Katanya akhir pekan ini ada pasar pagi."
          },
          {
            jp: "掃除[そうじ]の 日[ひ]は、軍手[ぐんて]が いらないそうです。",
            romaji: "Souji no hi wa, gunte ga iranai sou desu.",
            id: "Katanya pada hari kerja bakti tidak perlu sarung tangan kerja."
          }
        ]
      },
      {
        title: "〜て おきます（persiapan sebelumnya）",
        pattern: "動詞[どうし] て形[けい] + おきます",
        explain: "Dipakai saat mengingatkan agar menyiapkan sesuatu terlebih dahulu sebelum kejadian tertentu, seperti menampung air sebelum jadwal pemutusan air.",
        examples: [
          {
            jp: "断水[だんすい]の 前[まえ]に 水[みず]を ためて おいて ください。",
            romaji: "Dansui no mae ni mizu o tamete oite kudasai.",
            id: "Mohon tampung air sebelum pemutusan air."
          },
          {
            jp: "市[し]の 公式[こうしき] LINEを 登録[とうろく] して おきます。",
            romaji: "Shi no koushiki LINE o touroku shite okimasu.",
            id: "Saya akan mendaftarkan diri ke LINE resmi kota dulu."
          }
        ]
      }
    ],
    tips: [
      {
        title: "Daftar ke LINE Resmi Kota & Aplikasi Warga",
        body: "Di Jepang tahun 2025–2026, hampir setiap kota memiliki akun `公式[こうしき] LINE` atau aplikasi kota multibahasa. Setelah mendaftar, isi siaran `防災[ぼうさい] 無線[むせん]` yang sulit terdengar dari luar ruangan akan otomatis terkirim sebagai teks."
      },
      {
        title: "Waspada Surat Resmi vs Iklan di Kotak Pos",
        body: "Jangan langsung membuang kertas di kotak pos (`郵便[ゆうびん]受[う]け`). Surat bertuliskan `重要[じゅうよう]`, `ガス 点検[てんけん]`, `断水[だんすい]`, atau `市役所[しやくしょ]` wajib dibaca; jika ragu, foto dan terjemahkan atau tanyakan ke `管理人[かんりにん]`."
      },
      {
        title: "Etika `回覧板[かいらんばん]` & `町内会[ちょうないかい]`",
        body: "Di area perumahan tapak, kadang masih ada papan edaran bergilir (`回覧板[かいらんばん]`) yang perlu dibubuhi tanda tangan/cap kecil lalu dioper ke tetangga sebelah. Untuk apartemen modern, info biasanya dipasang di `掲示板[けいじばん]` lobi atau dikirim via aplikasi."
      }
    ],
    quiz: [
      {
        prompt: "もし 雨[あめ]が（　）、公民館[こうみんかん]の ホールで やります。",
        audio: "もしあめが、なに、こうみんかんのほーるでやります。",
        options: ["降[ふ]ったら", "降[ふ]って", "降[ふ]りながら", "降[ふ]るため"],
        optionRomajis: ["futtara", "futte", "furinagara", "furu tame"],
        answer: 0,
        explain: "Bentuk syarat `降[ふ]ったら` (`た形[けい] + ら`) dipakai untuk menyatakan rencana cadangan bila turun hujan."
      },
      {
        prompt: "音声[おんせい]を 聞[き]いて、断水[だんすい]の 時間[じかん]を 選[えら]びましょう。",
        audio: "ちょすいたんくのせいそうのため、ごごいちじからさんじまでだんすいになります。",
        options: [
          "午後[ごご] 1時[いちじ]〜3時[さんじ]",
          "午前[ごぜん] 9時[くじ]〜11時[じゅういちじ]",
          "午後[ごご] 3時[さんじ]〜5時[ごじ]",
          "夜[よる] 8時[はちじ]〜10時[じゅうじ]"
        ],
        optionRomajis: [
          "Gogo ichiji–sanji",
          "Gozen kuji–juuichiji",
          "Gogo sanji–goji",
          "Yoru hachiji–juuji"
        ],
        answer: 0,
        explain: "Audio menyebut `午後[ごご] 1時[いちじ]から 3時[さんじ]まで` (pukul 13.00–15.00)."
      },
      {
        prompt: "ガス 点検[てんけん]の 日[ひ]に 仕事[しごと]が ある とき、どう したら いいですか。",
        audio: "がすてんけんのひにしごとがあるとき、どうしたらいいですか。",
        options: [
          "QR コードや 電話[でんわ]で 日[ひ]を 変更[へんこう] する",
          "お 知[し]らせの 紙[かみ]を そのまま 捨[す]てる",
          "勝手[かって]に コンロを 外[はず]す",
          "何[なに]も 連絡[れんらく] しないで 休[やす]む"
        ],
        optionRomajis: [
          "QR koodo ya denwa de hi o henkou suru",
          "Oshirase no kami o sonomama suteru",
          "Katte ni konro o hazusu",
          "Nani mo renraku shinaide yasumu"
        ],
        answer: 0,
        explain: "Jika tidak bisa mendampingi pemeriksaan gas (`立[た]ち 会[あ]い`), ubahlah tanggal lewat QR code atau telepon."
      },
      {
        prompt: "断水[だんすい]の 前[まえ]に、お 風呂[ふろ]や ボトルに 水[みず]を（　）ください。",
        audio: "だんすいのまえに、おふろやぼとるにみずを、なに、ください。",
        options: ["ためて おいて", "ためて しまって", "ためて みせて", "ためて いながら"],
        optionRomajis: ["tamete oite", "tamete shimatte", "tamete misete", "tamete inagara"],
        answer: 0,
        explain: "Pola `て おく` menunjukkan persiapan yang dilakukan sebelumnya agar aman saat air mati."
      },
      {
        prompt: "外[そと]の 防災[ぼうさい] 無線[むせん]が 聞[き]き取[と]れない とき、一番[いちばん] 便利[べんり]な 方法[ほうほう]は どれですか。",
        audio: "そとのぼうさいむせんがききとれないとき、いちばんべんりなほうほうはどれですか。",
        options: [
          "市[し]の 公式[こうしき] LINEで 文字[もじ] 情報[じょうほう]を 確認[かくにん] する",
          "雨[あめ]が やむまで ずっと 外[そと]で 待[ま]つ",
          "近所[きんじょ]の コンビニで 切手[きって]を 買[か]う",
          "エレベーターに 乗[の]って 上下[じょうげ] する"
        ],
        optionRomajis: [
          "Shi no koushiki LINE de moji jouhou o kakunin suru",
          "Ame ga yamu made zutto soto de matsu",
          "Kinjo no konbini de kitte o kau",
          "Erebeetaa ni notte jouge suru"
        ],
        answer: 0,
        explain: "Akun LINE resmi kota mengirimkan teks pengumuman yang sama sehingga lebih mudah dibaca dan diterjemahkan."
      },
      {
        prompt: "盆踊[ぼんおど]りの 説明[せつめい]として 正[ただ]しい ものは どれですか。",
        audio: "ぼんおどりのせつめいとしてただしいものはどれですか。",
        options: [
          "音楽[おんがく]に 合[あ]わせて 輪[わ]に なって 踊[おど]る 夏[なつ]の 行事[ぎょうじ]",
          "お 正月[しょうがつ]に 郵便局[ゆうびんきょく]へ 行[い]く 行事[ぎょうじ]",
          "マンションの 貯水[ちょすい] タンクを 掃除[そうじ] する 日[ひ]",
          "ガス コンロを 交換[こうかん] する 点検[てんけん]"
        ],
        optionRomajis: [
          "Ongaku ni awasete wa ni natte odoru natsu no gyouji",
          "Oshougatsu ni yuubinkyoku e iku gyouji",
          "Manshon no chosui tanku o souji suru hi",
          "Gasu konro o koukan suru tenken"
        ],
        answer: 0,
        explain: "`盆踊[ぼんおど]り` adalah acara musim panas tradisional Jepang di mana warga menari melingkar mengikuti musik."
      }
    ]
  };

  /* ========================================================================
   * BAB 8: 屋台[やたい]は どこ か 分[わ]かりますか
   * Topik: Festival & Syarat Daftar · Can-do 32–37
   * ======================================================================== */
  L[8] = {
    dialogs: [
      {
        title: "国際[こくさい] 交流[こうりゅう] フェスティバルの チラシを 見[み]る",
        context: "Nadia dan Kenji melihat pamflet digital Festival Pertukaran Internasional untuk memilih jadwal pertunjukan dan stan makanan.",
        note: "Untuk menanyakan bagian tertentu di dalam brosur atau lokasi festival, gunakan kalimat tanya sisipan seperti `何時[なんじ]から か 分[わ]かりますか` (tahukah mulai jam berapa?).",
        lines: [
          {
            speaker: "ナディア",
            gender: "female",
            jp: "けんじさん、今週末[こんしゅうまつ]の 国際[こくさい] 交流[こうりゅう] フェスティバル、行[い]きませんか。チラシを ダウンロード しましたよ。",
            romaji: "Kenji-san, konshuumatsu no kokusai kouryuu fesutibaru, ikimasen ka. Chirashi o daunroodo shimashita yo.",
            id: "Kenji, akhir pekan ini mau pergi ke Festival Pertukaran Internasional? Saya sudah mengunduh pamfletnya lho.",
            audio: "けんじさん、こんしゅうまつのこくさいこうりゅうふぇすてぃばる、いきませんか。ちらしをだうんろーどしましたよ。"
          },
          {
            speaker: "けんじ",
            gender: "male",
            jp: "いいですね！どんな プログラムが ある か 分[わ]かりますか。",
            romaji: "Ii desu ne! Donna puroguramu ga aru ka wakarimasu ka.",
            id: "Boleh juga! Tahu ada program apa saja?",
            audio: "いいですね！どんなぷろぐらむがあるかわかりますか。"
          },
          {
            speaker: "ナディア",
            gender: "female",
            jp: "11時[じゅういちじ]から 民族[みんぞく] ダンス、1時[いちじ]から スピーチ コンテストが あります。その あとに 音楽[おんがく] ライブも あるそうです。",
            romaji: "Juuichiji kara minzoku dansu, ichiji kara supiichi kontesuto ga arimasu. Sono ato ni ongaku raibu mo aru sou desu.",
            id: "Mulai jam 11.00 ada tarian tradisional, jam 13.00 ada lomba pidato. Katanya setelah itu ada konser musik juga.",
            audio: "じゅういちじからみんぞくだんす、いちじからすぴーちこんてすとがあります。そのあとにおんがくらいぶもあるそうです。"
          },
          {
            speaker: "けんじ",
            gender: "male",
            jp: "世界[せかい]の 料理[りょうり]の 屋台[やたい]も 出[で]ますか。",
            romaji: "Sekai no ryouri no yatai mo demasu ka.",
            id: "Ada stan makanan dari berbagai negara juga?",
            audio: "せかいのりょうりのやたいもでますか。"
          },
          {
            speaker: "ナディア",
            gender: "female",
            jp: "はい！15か国[こく]ぐらい 出[で]ます。インドネシアの ナシゴレンも ありますよ。キャッシュレス 決済[けっさい]も 使[つか]える みたいです。",
            romaji: "Hai! Juugokakoku gurai demasu. Indoneshia no nashigoren mo arimasu yo. Kyasshuresu kessai mo tsukaeru mitai desu.",
            id: "Ya! Sekitar 15 negara buka stan. Ada nasi goreng Indonesia juga lho. Sepertinya pembayaran non-tunai juga bisa dipakai.",
            audio: "はい！じゅうごかこくぐらいでます。いんどねしあのなしごれんもありますよ。きゃっしゅれすけっさいもつかえるみたいです。"
          },
          {
            speaker: "けんじ",
            gender: "male",
            jp: "じゃあ、11時[じゅういちじ] 前[まえ]に 駅[えき]の 改札[かいさつ]で 待[ま]ち 合[あ]わせ しましょう。",
            romaji: "Jaa, juuichiji mae ni eki no kaisatsu de machiawase shimashou.",
            id: "Kalau begitu, kita ketemuan di pintu tiket stasiun sebelum jam 11.00 ya.",
            audio: "じゃあ、じゅういちじまえにえきのかいさつでまちあわせしましょう。"
          }
        ]
      },
      {
        title: "会場[かいじょう]で 屋台[やたい]と ステージを 聞[き]く",
        context: "Saat tiba di lokasi festival yang ramai, Gilang menanyakan lokasi stan makanan dan apakah lomba pidato sudah dimulai kepada petugas berseragam.",
        note: "Saat bertanya lokasi atau status acara di keramaian, gunakan `〜は どこ か 分[わ]かりますか` atau `〜は もう 始[はじ]まりましたか`.",
        lines: [
          {
            speaker: "ギラン",
            gender: "male",
            jp: "すみません、係員[かかりいん]さん。屋台[やたい]は どこ か 分[わ]かりますか。",
            romaji: "Sumimasen, kakariin-san. Yatai wa doko ka wakarimasu ka.",
            id: "Permisi, petugas. Apakah tahu di mana letak stan makanan?",
            audio: "すみません、かかりいんさん。やたいはどこかわかりますか。"
          },
          {
            speaker: "係員[かかりいん]",
            gender: "female",
            jp: "屋台[やたい]は この 建物[たてもの]を 出[で]て、右[みぎ]の 芝生[しばふ] 広場[ひろば]に 並[なら]んで いますよ。",
            romaji: "Yatai wa kono tatemono o dete, migi no shibafu hiroba ni narande imasu yo.",
            id: "Stan makanannya ada setelah keluar gedung ini, berderet di lapangan rumput sebelah kanan.",
            audio: "やたいはこのたてものをでて、みぎのしばふひろばにならんでいますよ。"
          },
          {
            speaker: "ギラン",
            gender: "male",
            jp: "ありがとうございます。あの、スピーチ コンテストは もう 始[はじ]まりましたか。",
            romaji: "Arigatou gozaimasu. Ano, supiichi kontesuto wa mou hajimarimashita ka.",
            id: "Terima kasih. Anu, apakah lomba pidatonya sudah mulai?",
            audio: "ありがとうございます。あの、すぴーちこんてすとはもうはじまりましたか。"
          },
          {
            speaker: "係員[かかりいん]",
            gender: "female",
            jp: "いいえ、まだです。2階[かい]の メイン ホールで、あと 20分[ぷん]ぐらいで 始[はじ]まります。",
            romaji: "Iie, mada desu. Nikai no mein hooru de, ato nijuppun gurai de hajimarimasu.",
            id: "Belum, masih nanti. Akan mulai sekitar 20 menit lagi di aula utama lantai 2.",
            audio: "いいえ、まだです。にかいのめいんほーるで、あとにじゅっぷんぐらいではじまります。"
          },
          {
            speaker: "ギラン",
            gender: "male",
            jp: "写真[しゃしん]を 撮[と]っても 大丈夫[だいじょうぶ]ですか。",
            romaji: "Shashin o totte mo daijoubu desu ka.",
            id: "Apakah boleh mengambil foto?",
            audio: "しゃしんをとってもだいじょうぶですか。"
          },
          {
            speaker: "係員[かかりいん]",
            gender: "female",
            jp: "ご 家族[かぞく]の 撮影[さつえい]は 大丈夫[だいじょうぶ]ですが、フラッシュと ライブ 配信[はいしん]は ご 遠慮[えんりょ] ください。",
            romaji: "Go-kazoku no satsuei wa daijoubu desu ga, furasshu to raibu haishin wa go-enryo kudasai.",
            id: "Memotret keluarga sendiri boleh, tetapi mohon tidak menggunakan flash dan siaran langsung.",
            audio: "ごかぞくのさつえいはだいじょうぶですが、ふらっしゅとらいぶはいしんはごえんりょください。"
          }
        ]
      },
      {
        title: "だれでも 参加[さんか] できますか",
        context: "Wulan tertarik mengikuti lokakarya yukata gratis di meja informasi acara dan menanyakan syarat serta cara mendaftar.",
        note: "Kata `どなたでも` adalah bentuk sopan dari `だれでも` (siapa saja). Banyak lokakarya di festival Jepang menerapkan sistem `事前[じぜん] 予約[よやく]` (reservasi sebelumnya) atau tiket nomor antrean (`整理券[せいりけん]`).",
        lines: [
          {
            speaker: "ウラン",
            gender: "female",
            jp: "すみません、あそこの ゆかた 体験[たいけん] コーナーに ついて 聞[き]きたいんですが。",
            romaji: "Sumimasen, asoko no yukata taiken koonaa ni tsuite kikitai n desu ga.",
            id: "Permisi, saya mau bertanya mengenai pojok coba yukata di sana.",
            audio: "すみません、あそこのゆかたたいけんこーなーについてききたいんですが。"
          },
          {
            speaker: "担当者[たんとうしゃ]",
            gender: "male",
            jp: "はい、どうぞ。何[なに]か ご 質問[しつもん]ですか。",
            romaji: "Hai, douzo. Nani ka go-shitsumon desu ka.",
            id: "Ya, silakan. Ada pertanyaan apa?",
            audio: "はい、どうぞ。なにかごしつもんですか。"
          },
          {
            speaker: "ウラン",
            gender: "female",
            jp: "これは だれでも 参加[さんか] できますか。市外[しがい]に 住[す]んで いても いいですか。",
            romaji: "Kore wa dare demo sanka dekimasu ka. Shigai ni sunde ite mo ii desu ka.",
            id: "Ini siapa saja boleh ikut? Tinggal di luar kota ini juga boleh?",
            audio: "これはだれでもさんかできますか。しがいにすんでいてもいいですか。"
          },
          {
            speaker: "担当者[たんとうしゃ]",
            gender: "male",
            jp: "はい、どなたでも 参加[さんか] できます。ただ、1回[かい]に 10名[めい]までなので、整理券[せいりけん]が 必要[ひつよう]です。",
            romaji: "Hai, donata demo sanka dekimasu. Tada, ikkai ni juumei made nanode, seiriken ga hitsuyou desu.",
            id: "Ya, siapa saja boleh ikut. Hanya saja karena dibatasi 10 orang per sesi, perlu mengambil nomor antrean.",
            audio: "はい、どなたでもさんかできます。ただ、いっかいにじゅうめいまでなので、せいりけんがひつようです。"
          },
          {
            speaker: "ウラン",
            gender: "female",
            jp: "申[もう]し 込[こ]みは どう すれば いいですか。",
            romaji: "Moushikomi wa dou sureba ii desu ka.",
            id: "Bagaimana cara mendaftarnya?",
            audio: "もうしこみはどうすればいいですか。"
          },
          {
            speaker: "担当者[たんとうしゃ]",
            gender: "male",
            jp: "こちらの 看板[かんばん]の QR コードから 時間[じかん]を 選[えら]んで 予約[よやく] して ください。料金[りょうきん]は 500円[えん]です。",
            romaji: "Kochira no kanban no QR koodo kara jikan o erande yoyaku shite kudasai. Ryoukin wa gohyaku-en desu.",
            id: "Silakan pilih jam dan pesan lewat QR code di papan ini. Biayanya 500 yen.",
            audio: "こちらのかんばんのきゅーあーるこーどからじかんをえらんでよやくしてください。りょうきんはごひゃくえんです。"
          }
        ]
      },
      {
        title: "会場[かいじょう]の 注意[ちゅうい] アナウンス",
        context: "Saat antre di luar ruang festival yang panas, terdengar pengumuman pengeras suara tentang cuaca, pemilahan sampah, dan barang hilang.",
        note: "Pengumuman resmi di acara publik Jepang menggunakan bentuk sopan `お 願[ねが]い いたします` atau `ご 協力[きょうりょく]を お 願[ねが]い します` (mohon kerja samanya).",
        lines: [
          {
            speaker: "場内[じょうない] 放送[ほうそう]",
            gender: "female",
            jp: "皆様[みなさま]に お 願[ねが]い いたします。今日[きょう]は 大変[たいへん] 暑[あつ]く なって おります。こまめな 水分[すいぶん] 補給[ほきゅう]を お 願[ねが]い します。",
            romaji: "Minasama ni onegai itashimasu. Kyou wa taihen atsuku natte orimasu. Komame na suibun hokyuu o onegai shimasu.",
            id: "Mohon perhatian semuanya. Hari ini udara sangat panas. Dimohon untuk rutin minum air.",
            audio: "みなさまにおねがいいたします。きょうはたいへんあつくなっております。こまめなすいぶんほきゅうをおねがいします。"
          },
          {
            speaker: "ナディア",
            gender: "female",
            jp: "本当[ほんとう]に 暑[あつ]いですね。さっき 冷[つめ]たい お 茶[ちゃ]を 買[か]って よかったです。",
            romaji: "Hontou ni atsui desu ne. Sakki tsumetai ocha o katte yokatta desu.",
            id: "Benar-benar panas ya. Untung tadi sudah beli teh dingin.",
            audio: "ほんとうにあついですね。さっきつめたいおちゃをかってよかったです。"
          },
          {
            speaker: "場内[じょうない] 放送[ほうそう]",
            gender: "female",
            jp: "また、屋台[やたい]の ごみは 買[か]った お 店[みせ]の ごみ箱[ばこ]か、中央[ちゅうおう]の エコ ステーションに 分別[ぶんべつ] して 捨[す]てて ください。",
            romaji: "Mata, yatai no gomi wa katta omise no gomibako ka, chuuou no eko suteeshon ni bunbetsu shite sutete kudasai.",
            id: "Selain itu, mohon buang sampah stan makanan secara terpilah di tempat sampah toko tempat membeli atau di eco-station tengah.",
            audio: "また、やたいのごみはかったおみせのごみばこか、ちゅうおうのえこすてーしょんにぶんべつしてすててください。"
          },
          {
            speaker: "けんじ",
            gender: "male",
            jp: "なるほど、ごみは あの 青[あお]い テントへ 持[も]って 行[い]けば いいんですね。",
            romaji: "Naruhodo, gomi wa ano aoi tento e motte ikeba ii n desu ne.",
            id: "Oh begitu, sampahnya tinggal dibawa ke tenda biru itu ya.",
            audio: "なるほど、ごみはあのあおいてんとへもっていけばいいんですね。"
          },
          {
            speaker: "場内[じょうない] 放送[ほうそう]",
            gender: "female",
            jp: "最後[さいご]に、黒[くろ]い スマートフォンの 落[お]とし 物[もの]を 総合[そうごう] 案内所[あんないじょ]で お 預[あず]かり して おります。",
            romaji: "Saigo ni, kuroi sumaatofon no otoshimono o sougou annaijo de o-azukari shite orimasu.",
            id: "Terakhir, sebuah ponsel hitam temuan sedang disimpan di pos informasi utama.",
            audio: "さいごに、くろいすまーとふぉんのおとしものをそうごうあんないじょでおあずかりしております。"
          },
          {
            speaker: "ナディア",
            gender: "female",
            jp: "私[わたし]のも カバンに 入[はい]って います。落[お]とさないように 気[き]を つけましょうね。",
            romaji: "Watashi no mo kaban ni haitte imasu. Otosanai you ni ki o tsukemashou ne.",
            id: "Punya saya juga aman di dalam tas. Yuk hati-hati supaya tidak jatuh.",
            audio: "わたしのもかばんにはいっています。おとさないようにきをつけましょうね。"
          }
        ]
      },
      {
        title: "友[とも]だちの SNS 投稿[とうこう]を 読[よ]む",
        context: "Reza membaca unggahan SNS temannya, Yuka, yang kemarin datang ke festival budaya Jepang bersama komunitas pelajar asing.",
        note: "Dalam postingan SNS Jepang, bentuk kasual seperti `楽[たの]しかった！` (seru banget!), `〜て よかった` (syukur bisa...), dan tagar (`#ハッシュタグ`) sering dipakai.",
        lines: [
          {
            speaker: "レザ",
            gender: "male",
            jp: "ゆかさんの きのうの 投稿[とうこう]、見[み]ましたか。すごく にぎやかだったみたいですね。",
            romaji: "Yuka-san no kinou no toukou, mimashita ka. Sugoku nigiyaka datta mitai desu ne.",
            id: "Sudah lihat postingan Yuka kemarin? Kelihatannya ramai banget ya.",
            audio: "ゆかさんのきのうのとうこう、みましたか。すごくにぎやかだったみたいですね。"
          },
          {
            speaker: "まい",
            gender: "female",
            jp: "はい、見[み]ました！インドネシアの ナシゴレンと タイの ラーメンが おいしそうでしたね。",
            romaji: "Hai, mimashita! Indoneshia no nashigoren to Tai no raamen ga oishisou deshita ne.",
            id: "Sudah! Nasi goreng Indonesia dan mie Thailand-nya kelihatan enak banget ya.",
            audio: "はい、みました！いんどねしあのなしごれんとたいのらーめんがおいしそうでしたね。"
          },
          {
            speaker: "レザ",
            gender: "male",
            jp: "午後[ごご]は 人[ひと]が 多[おお]すぎて、人気[にんき]の 屋台[やたい]は 30分[ぷん] 待[ま]ったって 書[か]いて ありますよ。",
            romaji: "Gogo wa hito ga oosugite, ninki no yatai wa sanjuppun matta tte kaite arimasu yo.",
            id: "Tertulis juga kalau sore orangnya membludak, sampai antre 30 menit di stan favorit.",
            audio: "ごごはひとがおおすぎて、にんきのやたいはさんじゅっぷんまったってかいてありますよ。"
          },
          {
            speaker: "まい",
            gender: "female",
            jp: "わあ、すごい 人気[にんき]ですね。スピーチ コンテストは どう だったんですか。",
            romaji: "Waa, sugoi ninki desu ne. Supiichi kontesuto wa dou datta n desu ka.",
            id: "Wah populer banget ya. Lomba pidatonya bagaimana?",
            audio: "わあ、すごいにんきですね。すぴーちこんてすとはどうだったんですか。"
          },
          {
            speaker: "レザ",
            gender: "male",
            jp: "いろんな 国[くに]の 人[ひと]の 話[はなし]が 聞[き]けて 感動[かんどう] したそうです。来年[らいねん]は 出[で]て みたいって。",
            romaji: "Ironna kuni no hito no hanashi ga kikete kandou shita sou desu. Rainen wa dete mitai tte.",
            id: "Katanya terharu bisa mendengar cerita orang dari berbagai negara. Tahun depan ia ingin coba ikut katanya.",
            audio: "いろんなくにのひとのはなしがきけてかんどうしたそうです。らいねんはでてみたいって。"
          },
          {
            speaker: "まい",
            gender: "female",
            jp: "レザさんも 来年[らいねん]、いっしょに 応募[おうぼ] して みませんか。",
            romaji: "Reza-san mo rainen, issho ni oubo shite mimasen ka.",
            id: "Reza juga mau coba daftar bareng tahun depan?",
            audio: "れざさんもらいねん、いっしょにおうぼしてみませんか。"
          }
        ]
      },
      {
        title: "イベントの 感想[かんそう]を 投稿[とうこう] する",
        context: "Pulang dari festival, Gilang dan Wulan berdiskusi memilih foto dan menulis kesan singkat untuk diunggah ke SNS.",
        note: "Di Jepang, sebelum mengunggah foto ke SNS, etika penting adalah menutupi wajah orang asing di latar belakang (`ぼかし` / stiker) jika tidak mendapat izin.",
        lines: [
          {
            speaker: "ウラン",
            gender: "female",
            jp: "今日[きょう]の ゆかた 体験[たいけん]、本当[ほんとう]に 楽[たの]しかったですね！写真[しゃしん]を SNSに 載[の]せても いいですか。",
            romaji: "Kyou no yukata taiken, hontou ni tanoshikatta desu ne! Shashin o SNS ni nosete mo ii desu ka.",
            id: "Pengalaman yukata hari ini benar-benar seru ya! Boleh saya unggah fotonya ke SNS?",
            audio: "きょうのゆかたたいけん、ほんとうにたのしかったですね！しゃしんをえすえぬえすにのせてもいいですか。"
          },
          {
            speaker: "ギラン",
            gender: "male",
            jp: "はい、いいですよ！あ、うしろに 写[うつ]って いる 他[ほか]の 人[ひと]の 顔[かお]は スタンプで 隠[かく]した ほうが いいですね。",
            romaji: "Hai, ii desu yo! A, ushiro ni utsutte iru hoka no hito no kao wa sutanpu de kakushita hou ga ii desu ne.",
            id: "Iya boleh! Oh, wajah orang lain yang terpotret di belakang sebaiknya ditutupi stiker ya.",
            audio: "はい、いいですよ！あ、うしろにうつっているほかのひとのかおはすたんぷでかくしたほうがいいですね。"
          },
          {
            speaker: "ウラン",
            gender: "female",
            jp: "たしかに。プライバシーに 気[き]を つけますね。日本語[にほんご]で どんな 文[ぶん]を 書[か]いたら いいかな。",
            romaji: "Tashika ni. Puraibashii ni ki o tsukemasu ne. Nihongo de donna bun o kaitara ii ka na.",
            id: "Benar juga. Saya jaga privasinya ya. Bagusnya menulis kalimat bahasa Jepang seperti apa ya?",
            audio: "たしかに。ぷらいばしーにきをつけますね。にほんごでどんなぶんをかいたらいいかな。"
          },
          {
            speaker: "ギラン",
            gender: "male",
            jp: "『はじめて ゆかたを 着[き]れて、うれしかった！屋台[やたい]の たこ焼[や]きも 最高[さいこう]でした』って どうですか。",
            romaji: "'Hajimete yukata o kirete, ureshikatta! Yatai no takoyaki mo saikou deshita' tte dou desu ka.",
            id: "Bagaimana kalau 'Senang banget akhirnya bisa pakai yukata untuk pertama kalinya! Takoyaki di stan juga mantap'?",
            audio: "はじめてゆかたをきれて、うれしかった！やたいのたこやきもさいこうでした、ってどうですか。"
          },
          {
            speaker: "ウラン",
            gender: "female",
            jp: "すごく いい ですね！『ボランティアの みなさん、ありがとう』と ハッシュタグも 入[い]れます。",
            romaji: "Sugoku ii desu ne! 'Borantia no minasan, arigatou' to hasshutagu mo iremasu.",
            id: "Bagus banget! Saya tambahkan 'Terima kasih untuk para relawan' dan tagar juga.",
            audio: "すごくいいですね！ぼらんてぃあのみなさん、ありがとう、とはっしゅたぐもいれます。"
          }
        ]
      }
    ],
    cards: [
      {
        title: "国際[こくさい] 交流[こうりゅう] フェスティバル チラシ",
        jp: "【第[だい] 12回[かい] 国際[こくさい] 交流[こうりゅう] フェスティバル】日時[にちじ]：10月[じゅうがつ] 19日[にち]（日[にち]）10時[じ]〜16時[じ]／会場[かいじょう]：中央[ちゅうおう] 公園[こうえん]・市民[しみん] 館[かん]／内容[ないよう]：11時[じ] 民族[みんぞく] ダンス・13時[じ] スピーチ 大会[たいかい]・世界[せかい]の 屋台[やたい] 15店舗[てんぽ]（QR 決済[けっさい] 可[か]）",
        romaji: "[Dai juunikai Kokusai Kouryuu Fesutibaru] Nichiji: Juugatsu juukunichi (nichi) juuji–juurokuji / Kaijou: Chuuou Kouen / Shiminkan / Naiyou: Juuichiji minzoku dansu, juusanji supiichi taikai, sekai no yatai juugotenpo (QR kessai ka).",
        id: "[Festival Pertukaran Internasional ke-12] Waktu: Minggu, 19 Oktober pukul 10.00–16.00 / Lokasi: Taman Pusat & Gedung Warga / Acara: 11.00 tari tradisional, 13.00 lomba pidato, 15 stan kuliner dunia (mendukung bayar QR).",
        audio: "だいじゅうにかいこくさいこうりゅうふぇすてぃばる。にちじ、じゅうがつじゅうくにちにちようび、じゅうじからじゅうろくじ。かいじょう、ちゅうおうこうえん、しみんかん。ないよう、じゅういちじみんぞくだんす、じゅうさんじすぴーちたいかい、せかいのやたいじゅうごてんぽ、きゅーあーるけっさいか。"
      },
      {
        title: "ワークショップ 参加[さんか] 条件[じょうけん] ボード",
        jp: "【ゆかた 体験[たいけん] コーナー】参加[さんか] 条件[じょうけん]：どなたでも 可[か]（小学生[しょうがくせい] 以下[いか]は 保護者[ほごしゃ] 同伴[どうはん]）／定員[ていいん]：各回[かくかい] 10名[めい]（整理券[せいりけん] 制[せい]）／参加費[さんかひ]：500円[えん]／申込[もうしこみ]：QR コードから 事前[じぜん] 予約[よやく]。",
        romaji: "[Yukata taiken koonaa] Sanka jouken: Donata demo ka (shougakusei ika wa hogosha douhan) / Teiin: Kakukai juumei (seiriken-sei) / Sankahi: Gohyaku-en / Moushikomi: QR koodo kara jizen yoyaku.",
        id: "[Pojok Coba Yukata] Syarat: terbuka untuk siapa saja (anak SD ke bawah didampingi wali) / Kuota: 10 orang per sesi (sistem tiket antrean) / Biaya: 500 yen / Daftar: reservasi awal lewat QR code.",
        audio: "ゆかたたいけんこーなー。さんかじょうけん、どなたでもか、しょうがくせいいかはほごしゃどうはん。ていいん、かくかいじゅうめい、せいりけんせい。さんかひ、ごひゃくえん。もうしこみ、きゅーあーるこーどからじぜんよやく。"
      },
      {
        title: "SNS 投稿[とうこう] サンプル（友人[ゆうじん]の 感想[かんそう]）",
        jp: "きのうは 国際[こくさい] 交流[こうりゅう] 祭[まつ]りに 行[い]って 来[き]ました！インドネシアの ナシゴレン、ピリ辛[から]で 最高[さいこう]😋 スピーチ 大会[たいかい]も いろんな 国[くに]の 話[はなし]が 聞[き]けて 感動[かんどう] しました。来年[らいねん]も ぜったい 参加[さんか] します！#国際[こくさい]交流[こうりゅう] #多文化[たぶんか]共生[きょうせい]",
        romaji: "Kinou wa kokusai kouryuu matsuri ni itte kimashita! Indoneshia no nashigoren, pirikara de saikou. Supiichi taikai mo ironna kuni no hanashi ga kikete kandou shimashita. Rainen mo zettai sanka shimasu! #kokusaikouryuu #tabunkakyousei",
        id: "Kemarin saya pergi ke Festival Pertukaran Internasional! Nasi goreng Indonesia pedasnya mantap! Di lomba pidato juga terharu mendengar cerita dari berbagai negara. Tahun depan pasti ikut lagi!",
        audio: "きのうはこくさいこうりゅうまつりにいってきました！いんどねしあのなしごれん、ぴりからでさいこう。すぴーちたいかいもいろんなくにのはなしがきけてかんどうしました。らいねんもぜったいさんかします！"
      },
      {
        title: "会場[かいじょう]の 注意[ちゅうい] サイン",
        jp: "【ご 来場[らいじょう]の 皆様[みなさま]へ】・ごみは エコ ステーションへ 分別[ぶんべつ] して ください ・会場内[かいじょうない]は 禁煙[きんえん]です ・他[ほか]の お 客様[きゃくさま]の 迷惑[めいわく]に なる ライブ 配信[はいしん]は ご 遠慮[えんりょ] ください。",
        romaji: "[Go-raijou no minasama e] - Gomi wa eko suteeshon e bunbetsu shite kudasai - Kaijounai wa kin-en desu - Hoka no okyakusama no meiwaku ni naru raibu haishin wa go-enryo kudasai.",
        id: "[Kepada Seluruh Pengunjung] - Pilah dan buang sampah di eco-station - Area acara bebas asap rokok - Mohon tidak melakukan siaran langsung yang mengganggu pengunjung lain.",
        audio: "ごらいじょうのみなさまへ。ごみはえこすてーしょんへぶんべつしてください。かいじょうないはきんえんです。ほかのおきゃくさまのめいわくになるらいぶはいしんはごえんりょください。"
      }
    ],
    grammar: [
      {
        title: "〜か 分[わ]かりますか（pertanyaan sisipan dengan kata tanya）",
        pattern: "疑問詞[ぎもんし] + 普通形[ふつうけい] + か 分[わ]かりますか",
        explain: "Dipakai saat menanyakan informasi secara sopan seperti lokasi stan, jam mulai, atau syarat pendaftaran di dalam lokasi acara.",
        examples: [
          {
            jp: "屋台[やたい]は どこ か 分[わ]かりますか。",
            romaji: "Yatai wa doko ka wakarimasu ka.",
            id: "Apakah tahu di mana letak stan makanannya?"
          },
          {
            jp: "どんな プログラムが ある か 分[わ]かりますか。",
            romaji: "Donna puroguramu ga aru ka wakarimasu ka.",
            id: "Apakah tahu ada acara apa saja?"
          }
        ]
      },
      {
        title: "〜ても 大丈夫[だいじょうぶ]です／いいですか（meminta & memberi izin）",
        pattern: "動詞[どうし] て形[けい] + も 大丈夫[だいじょうぶ]ですか",
        explain: "Alternatif ramah dan sangat sering digunakan di percakapan untuk menanyakan apakah suatu tindakan (memotret, daftar dari luar kota) diperbolehkan.",
        examples: [
          {
            jp: "写真[しゃしん]を 撮[と]っても 大丈夫[だいじょうぶ]ですか。",
            romaji: "Shashin o totte mo daijoubu desu ka.",
            id: "Apakah boleh mengambil foto?"
          },
          {
            jp: "市外[しがい]に 住[す]んで いても 参加[さんか] できますか。",
            romaji: "Shigai ni sunde ite mo sanka dekimasu ka.",
            id: "Tinggal di luar kota pun boleh ikut?"
          }
        ]
      },
      {
        title: "〜を ご 遠慮[えんりょ] ください（larangan halus di acara）",
        pattern: "名詞[めいし] + は／を ご 遠慮[えんりょ] ください",
        explain: "Bentuk larangan sangat sopan dalam pengumuman dan papan aturan di Jepang. Artinya kurang lebih 'mohon berkenan untuk tidak melakukan...'.",
        examples: [
          {
            jp: "フラッシュと ライブ 配信[はいしん]は ご 遠慮[えんりょ] ください。",
            romaji: "Furasshu to raibu haishin wa go-enryo kudasai.",
            id: "Mohon tidak menggunakan flash dan melakukan siaran langsung."
          },
          {
            jp: "通路[つうろ]での 飲食[いんしょく]は ご 遠慮[えんりょ] ください。",
            romaji: "Tsuuro de no inshoku wa go-enryo kudasai.",
            id: "Mohon tidak makan dan minum di lorong."
          }
        ]
      },
      {
        title: "〜って 書[か]いて あります（mengutip isi tulisan/SNS）",
        pattern: "文[ぶん] + って 書[か]いて あります",
        explain: "Bentuk percakapan dari `〜と 書[か]いて あります`, sangat pas saat menceritakan isi postingan teman di SNS atau teks di brosur.",
        examples: [
          {
            jp: "人気[にんき]の 屋台[やたい]は 30分[ぷん] 待[ま]ったって 書[か]いて あります。",
            romaji: "Ninki no yatai wa sanjuppun matta tte kaite arimasu.",
            id: "Tertulis bahwa stan favoritnya harus antre 30 menit."
          },
          {
            jp: "来年[らいねん]は 出[で]て みたいって 書[か]いて ありました。",
            romaji: "Rainen wa dete mitai tte kaite arimashita.",
            id: "Tertulis bahwa tahun depan ia ingin mencoba ikut."
          }
        ]
      }
    ],
    tips: [
      {
        title: "QR Antrean & Pembayaran Cashless di Festival",
        body: "Banyak festival daerah di Jepang kini menerima pembayaran QR (seperti `PayPay`) di samping uang tunai. Meski begitu, tetap bawa uang koin 100–500 yen dan beberapa lembar 1.000 yen untuk stan kecil yang hanya menerima tunai (`現金[げんきん]のみ`)."
      },
      {
        title: "Privasi Foto di SNS Jepang",
        body: "Sebelum mengunggah foto festival ke SNS, pastikan wajah orang asing atau anak kecil yang tidak dikenal sudah ditutupi stiker atau `ぼかし` (blur). Untuk memotret staf stan atau penampil secara dekat, tanyakan dulu `写真[しゃしん]を 撮[と]っても いいですか`."
      },
      {
        title: "Trik Menghindari Heatstroke & Antrean",
        body: "Di musim panas Jepang (Juli–September), festival luar ruangan sangat lembap dan terik. Bawa kipas kecil, botol minum, dan datangi `整理券[せいりけん]` lokakarya pagi-pagi sebelum kuota habis."
      }
    ],
    quiz: [
      {
        prompt: "すみません、屋台[やたい]は（　）か 分[わ]かりますか。",
        audio: "すみません、やたいは、なに、かわかりますか。",
        options: ["どこ", "いくら", "だれ", "いくつ"],
        optionRomajis: ["doko", "ikura", "dare", "ikutsu"],
        answer: 0,
        explain: "Untuk menanyakan lokasi stan makanan (`屋台[やたい]`), kata tanya yang tepat adalah `どこ`."
      },
      {
        prompt: "音声[おんせい]を 聞[き]いて、スピーチ コンテストの 場所[ばしょ]と 時間[じかん]を 選[えら]びましょう。",
        audio: "にかいのめいんほーるで、あとにじゅっぷんぐらいではじまります。",
        options: [
          "2階[かい] メイン ホール・あと 20分[ぷん]ぐらい",
          "1階[かい] 芝生[しばふ] 広場[ひろば]・もう 終[お]わった",
          "駅前[えきまえ] 広場[ひろば]・明日[あした]の 朝[あさ]",
          "3階[かい] 会議室[かいぎしつ]・あと 1時間[いちじかん]"
        ],
        optionRomajis: [
          "Nikai mein hooru / ato nijuppun gurai",
          "Ikkai shibafu hiroba / mou owatta",
          "Ekimae hiroba / ashita no asa",
          "Sangai kaigishitsu / ato ichijikan"
        ],
        answer: 0,
        explain: "Audio menyatakan `2階[かい]の メイン ホールで、あと 20分[ぷん]ぐらいで 始[はじ]まります`."
      },
      {
        prompt: "会場[かいじょう]の 看板[かんばん]に『ライブ 配信[はいしん]は ご 遠慮[えんりょ] ください』と あります。意味[いみ]は どれですか。",
        audio: "らいぶはいしんはごえんりょください、のいみはどれですか。",
        options: [
          "ライブ 配信[はいしん]を しないで ください",
          "ぜひ ライブ 配信[はいしん]を して ください",
          "ライブ 配信[はいしん]は 500円[えん]です",
          "ライブ 配信[はいしん]を 予約[よやく] して ください"
        ],
        optionRomajis: [
          "Raibu haishin o shinaide kudasai",
          "Zehi raibu haishin o shite kudasai",
          "Raibu haishin wa gohyaku-en desu",
          "Raibu haishin o yoyaku shite kudasai"
        ],
        answer: 0,
        explain: "`ご 遠慮[えんりょ] ください` adalah ungkapan sopan yang berarti larangan ('mohon jangan melakukan')."
      },
      {
        prompt: "『整理券[せいりけん]が 必要[ひつよう]です』と 言[い]われました。どう しますか。",
        audio: "せいりけんがひつようですといわれました。どうしますか。",
        options: [
          "時間[じかん]を 決[き]めて 順番[じゅんばん]の チケットを もらう",
          "だれよりも 先[さき]に 勝手[かって]に 入[はい]る",
          "写真[しゃしん]を SNSに すぐ 載[の]せる",
          "ごみ箱[ばこ]に チケットを 捨[す]てる"
        ],
        optionRomajis: [
          "Jikan o kimete junban no chiketto o morau",
          "Dare yori mo saki ni katte ni hairu",
          "Shashin o SNS ni sugu noseru",
          "Gomibako ni chiketto o suteru"
        ],
        answer: 0,
        explain: "`整理券[せいりけん]` adalah tiket nomor antrean/sesi agar peserta masuk tertib sesuai kuota."
      },
      {
        prompt: "SNSに 会場[かいじょう]の 写真[しゃしん]を 載[の]せる とき、気[き]を つける ことは 何[なに]ですか。",
        audio: "えすえぬえすにかいじょうのしゃしんをのせるとき、きをつけることはなんですか。",
        options: [
          "他[ほか]の 人[ひと]の 顔[かお]を スタンプや ぼかしで 隠[かく]す",
          "他[ほか]の 人[ひと]の 名前[なまえ]と 住所[じゅうしょ]を 書[か]く",
          "フラッシュを 強[つよ]く 光[ひか]らせて 撮[と]る",
          "ごみ箱[ばこ]を 会場[かいじょう]の 真[ま]ん中[なか]へ 動[うご]かす"
        ],
        optionRomajis: [
          "Hoka no hito no kao o sutanpu ya bokashi de kakusu",
          "Hoka no hito no namae to juusho o kaku",
          "Furasshu o tsuyoku hikarasete toru",
          "Gomibako o kaijou no mannaka e ugokasu"
        ],
        answer: 0,
        explain: "Untuk menjaga privasi di Jepang, wajah orang lain yang tidak dikenal sebaiknya ditutupi stiker atau diblur."
      },
      {
        prompt: "屋台[やたい]の ごみは どこに 捨[す]てるのが マナーですか。",
        audio: "やたいのごみはどこにすてるのがまなーですか。",
        options: [
          "買[か]った 店[みせ]か エコ ステーションに 分別[ぶんべつ] して 捨[す]てる",
          "ベンチの 下[した]に 置[お]いて 帰[かえ]る",
          "ステージの 上[うえ]に 投[な]げる",
          "トイレの 前[まえ]に 全部[ぜんぶ] まとめて 置[お]く"
        ],
        optionRomajis: [
          "Katta mise ka eko suteeshon ni bunbetsu shite suteru",
          "Benchi no shita ni oite kaeru",
          "Suteeji no ue ni nageru",
          "Toire no mae ni zenbu matomete oku"
        ],
        answer: 0,
        explain: "Aturan di festival Jepang meminta pengunjung memilah sampah di toko tempat membeli atau di `エコ ステーション`."
      }
    ]
  };

  /* ========================================================================
   * BAB 9: 成人[せいじん]の 日[ひ]は、何[なに]を するんですか
   * Topik: Acara Tahunan & Ucapan · Can-do 38–42
   * ======================================================================== */
  L[9] = {
    dialogs: [
      {
        title: "20歳[はたち]に なった 人[ひと]を お 祝[いわ]い するんだよ",
        context: "Menjelang Januari, Ilham melihat poster sewa kimono di stasiun dan bertanya kepada rekannya, Haruka, tentang Hari Kedewasaan (成人[せいじん]の 日[ひ]).",
        note: "Walau usia dewasa hukum di Jepang turun menjadi 18 tahun sejak 2022, sebagian besar daerah tetap mengadakan upacara perayaan (`二十歳[はたち]の 集[つど]い`) untuk warga yang menginjak usia 20 tahun (`20歳[はたち]`).",
        lines: [
          {
            speaker: "イルハム",
            gender: "male",
            jp: "はるかさん、1月[いちがつ]に 成人[せいじん]の 日[ひ]が ありますよね。どんな 日[ひ]ですか。",
            romaji: "Haruka-san, ichigatsu ni Seijin no Hi ga arimasu yo ne. Donna hi desu ka.",
            id: "Haruka, di bulan Januari ada Hari Kedewasaan ya. Itu hari apa sih?",
            audio: "はるかさん、いちがつにせいじんのひがありますよね。どんなひですか。"
          },
          {
            speaker: "はるか",
            gender: "female",
            jp: "20歳[はたち]に なった 人[ひと]を お 祝[いわ]い する 日[ひ]だよ。みんな 振袖[ふりそで]や スーツを 着[き]て 会場[かいじょう]に 集[あつ]まるんだ。",
            romaji: "Hatachi ni natta hito o o-iwai suru hi da yo. Minna furisode ya suutsu o kite kaijou ni atsumaru n da.",
            id: "Itu hari merayakan orang-orang yang mencapai usia 20 tahun. Semua pakai furisode atau jas lalu berkumpul di gedung acara.",
            audio: "はたちになったひとをおいわいするひだよ。みんなふりそでやすーつをきてかいじょうにあつまるんだ。"
          },
          {
            speaker: "イルハム",
            gender: "male",
            jp: "へえ、振袖[ふりそで]って どんな 着物[きもの]ですか。",
            romaji: "Hee, furisode tte donna kimono desu ka.",
            id: "Oh, furisode itu kimono seperti apa?",
            audio: "へえ、ふりそでってどんなきものですか。"
          },
          {
            speaker: "はるか",
            gender: "female",
            jp: "袖[そで]が とても 長[なが]くて、色[いろ]や 柄[がら]が 華[はな]やかな 着物[きもの]だよ。昔[むかし]の 友[とも]だちに 会[あ]えるから 楽[たの]しみ なんだよね。",
            romaji: "Sode ga totemo nagakute, iro ya gara ga hanayaka na kimono da yo. Mukashi no tomodachi ni aeru kara tanoshimi nan da yo ne.",
            id: "Kimono berlengan sangat panjang dengan warna dan motif meriah. Karena bisa bertemu teman lama, acara itu selalu ditunggu.",
            audio: "そでがとてもながくて、いろやがらがはなやかなきものだよ。むかしのともだちにあえるからたのしみなんだよね。"
          },
          {
            speaker: "イルハム",
            gender: "male",
            jp: "お 祝[いわ]いの とき、特別[とくべつ]な 料理[りょうり]を 食[た]べますか。",
            romaji: "O-iwai no toki, tokubetsu na ryouri o tabemasu ka.",
            id: "Saat perayaan itu, apakah ada makanan khusus yang dimakan?",
            audio: "おいわいのとき、とくべつなりょうりをたべますか。"
          },
          {
            speaker: "はるか",
            gender: "female",
            jp: "家[いえ]に よって 違[ちが]うけど、お 赤飯[せきはん]や お すしで 家族[かぞく]と お 祝[いわ]い する 人[ひと]が 多[おお]いよ。",
            romaji: "Ie ni yotte chigau kedo, o-sekihan ya o-sushi de kazoku to o-iwai suru hito ga ooi yo.",
            id: "Tergantung keluarganya, tapi banyak yang merayakan bersama keluarga dengan nasi merah sekihan atau sushi.",
            audio: "いえによってちがうけど、おせきはんやおすしでかぞくとおいわいするひとがおおいよ。"
          }
        ]
      },
      {
        title: "あけまして おめでとう ございます",
        context: "Hari pertama masuk kerja bulan Januari, Sinta saling bertukar salam Tahun Baru dan menceritakan kegiatan libur akhir tahun bersama rekan kantor, Kimura.",
        note: "Salam Tahun Baru lengkap di kantor Jepang adalah `あけまして おめでとう ございます。今年[ことし]も よろしく お 願[ねが]い します。` (Selamat Tahun Baru. Mohon kerja samanya juga tahun ini).",
        lines: [
          {
            speaker: "シンタ",
            gender: "female",
            jp: "木村[きむら]さん、あけまして おめでとう ございます。今年[ことし]も よろしく お 願[ねが]い します。",
            romaji: "Kimura-san, akemashite omedetou gozaimasu. Kotoshi mo yoroshiku onegai shimasu.",
            id: "Pak Kimura, selamat Tahun Baru. Mohon kerja samanya juga tahun ini.",
            audio: "きむらさん、あけましておめでとうございます。ことしもよろしくおねがいします。"
          },
          {
            speaker: "木村[きむら]",
            gender: "male",
            jp: "おめでとう ございます！年末年始[ねんまつねんし]の お 休[やす]みは どう でしたか。",
            romaji: "Omedetou gozaimasu! Nenmatsu nenshi no o-yasumi wa dou deshita ka.",
            id: "Selamat Tahun Baru! Libur akhir dan awal tahunnya bagaimana?",
            audio: "おめでとうございます！ねんまつねんしのおやすみはどうでしたか。"
          },
          {
            speaker: "シンタ",
            gender: "female",
            jp: "大晦日[おおみそか]に 友[とも]だちと 年越[としこ]し そばを 食[た]べて、元日[がんじつ]は 初詣[はつもうで]に 行[い]きました。",
            romaji: "Oomisoka ni tomodachi to toshikoshi soba o tabete, ganjitsu wa hatsumoude ni ikimashita.",
            id: "Malam tahun baru saya makan toshikoshi soba bersama teman, lalu tanggal 1 Januari pergi hatsumode.",
            audio: "おおみそかにともだちととしこしそばをたべて、がんじつははつもうでにいきました。"
          },
          {
            speaker: "木村[きむら]",
            gender: "male",
            jp: "いいですね！お みくじは 引[ひ]きましたか。",
            romaji: "Ii desu ne! O-mikuji wa hikimashita ka.",
            id: "Wah asyik ya! Sempat tarik undian nasib omikuji?",
            audio: "いいですね！おみくじはひきましたか。"
          },
          {
            speaker: "シンタ",
            gender: "female",
            jp: "はい、中吉[ちゅうきち]でした！木村[きむら]さんは どう でしたか。",
            romaji: "Hai, chuukichi deshita! Kimura-san wa dou deshita ka.",
            id: "Iya, dapat chukichi (keberuntungan menengah)! Pak Kimura bagaimana?",
            audio: "はい、ちゅうきちでした！きむらさんはどうでしたか。"
          },
          {
            speaker: "木村[きむら]",
            gender: "male",
            jp: "私[わたし]は 実家[じっか]で お せちと お 雑煮[ぞうに]を 食[た]べて、配信[はいしん]で ドラマを 見[み]て のんびり 過[す]ごしました。",
            romaji: "Watashi wa jikka de o-sechi to o-zouni o tabete, haishin de dorama o mite nonbiri sugoshimashita.",
            id: "Saya makan osechi dan ozoni di rumah orang tua, lalu bersantai menonton drama lewat layanan streaming.",
            audio: "わたしはじっかでおせちとおぞうにをたべて、はいしんでどらまをみてのんびりすごしました。"
          }
        ]
      },
      {
        title: "国[くに]の 大切[たいせつ]な 祭[まつ]りを 紹介[しょうかい] する",
        context: "Saat makan siang di kantin, Maya menceritakan perayaan Idul Fitri (Lebaran) di Indonesia kepada rekan Jepangnya, Takahashi.",
        note: "Saat mengenalkan tradisi negara asal, gunakan kombinasi `〜と いう` (yang disebut...), `田舎[いなか]に 帰[かえ]って` (pulang kampung), dan `〜を 食[た]べます`.",
        lines: [
          {
            speaker: "高橋[たかはし]",
            gender: "female",
            jp: "マヤさんの 国[くに]で 一番[いちばん] 大[おお]きい 行事[ぎょうじ]は 何[なん]ですか。",
            romaji: "Maya-san no kuni de ichiban ookii gyouji wa nan desu ka.",
            id: "Perayaan paling besar di negara Maya apa ya?",
            audio: "まやさんのくにでいちばんおおきいぎょうじはなんですか。"
          },
          {
            speaker: "マヤ",
            gender: "female",
            jp: "レバランと いう お 祝[いわ]いが あります。日本[にほん]の お 正月[しょうがつ]や お 盆[ぼん]に 似[に]て いますよ。",
            romaji: "Rebaran to iu o-iwai ga arimasu. Nihon no o-shougatsu ya o-bon ni nite imasu yo.",
            id: "Ada perayaan yang disebut Lebaran. Mirip dengan Tahun Baru atau Obon di Jepang.",
            audio: "ればらんというおいわいがあります。にほんのおしょうがつやおぼんににていますよ。"
          },
          {
            speaker: "高橋[たかはし]",
            gender: "female",
            jp: "へえ、その とき 何[なに]を するんですか。",
            romaji: "Hee, sono toki nani o suru n desu ka.",
            id: "Oh, saat itu orang-orang melakukan apa?",
            audio: "へえ、そのときなにをするんですか。"
          },
          {
            speaker: "マヤ",
            gender: "female",
            jp: "みんな 田舎[いなか]に 帰[かえ]って 家族[かぞく]で お 祝[いわ]い します。両親[りょうしん]や 親戚[しんせき]に『ごめんなさい』と 感謝[かんしゃ]を 伝[つた]えるんです。",
            romaji: "Minna inaka ni kaette kazoku de o-iwai shimasu. Ryoushin ya shinseki ni 'gomen nasai' to kansha o tsutaeru n desu.",
            id: "Semua orang pulang kampung dan merayakan bersama keluarga. Kami saling meminta maaf dan berterima kasih kepada orang tua serta kerabat.",
            audio: "みんないなかにかえってかぞくでおいわいします。りょうしんやしんせきにごめんなさいとかんしゃをつたえるんです。"
          },
          {
            speaker: "高橋[たかはし]",
            gender: "female",
            jp: "すてきな 習慣[しゅうかん]ですね！何[なに]を 食[た]べますか。",
            romaji: "Suteki na shuukan desu ne! Nani o tabemasu ka.",
            id: "Tradisi yang indah ya! Makanan apa yang dimakan?",
            audio: "すてきなしゅうかんですね！なにをたべますか。"
          },
          {
            speaker: "マヤ",
            gender: "female",
            jp: "クトゥパットと いう やしの 葉[は]で 包[つつ]んだ ご飯[はん]や、甘[あま]い クッキーを たくさん 食[た]べます。",
            romaji: "Kutupatto to iu yashi no ha de tsutsunda gohan ya, amai kukkii o takusan tabemasu.",
            id: "Kami banyak makan ketupat, yaitu nasi yang dibungkus daun kelapa, dan aneka kue kering manis.",
            audio: "くとぅぱっとというやしのはでつつんだごはんや、あまいくっきーをたくさんたべます。"
          }
        ]
      },
      {
        title: "節分[せつぶん]と 恵方巻[えほうま]き",
        context: "Awal Februari di minimarket, Andri melihat banyak poster gulungan sushi tebal (恵方巻[えほうま]き) dan bertanya kepada temannya, Koji.",
        note: "Saat `節分[せつぶん]` (sekitar 2–3 Februari), orang Jepang melempar kacang kedelai (`豆[まめ]まき`) dan memakan `恵方巻[えほうま]き` menghadap arah keberuntungan tahun itu tanpa berbicara.",
        lines: [
          {
            speaker: "アンドリ",
            gender: "male",
            jp: "こうじさん、コンビニに 大[おお]きい のり巻[ま]きの 予約[よやく] ポスターが たくさん ありますね。あれ、何[なに]ですか。",
            romaji: "Kouji-san, konbini ni ookii norimaki no yoyaku posutaa ga takusan arimasu ne. Are, nan desu ka.",
            id: "Koji, di minimarket banyak poster pre-order nori-maki ukuran besar ya. Itu apa sih?",
            audio: "こうじさん、こんびにおおきいのりまきのよやくぽすたーがたくさんありますね。あれ、なんですか。"
          },
          {
            speaker: "こうじ",
            gender: "male",
            jp: "ああ、恵方巻[えほうま]き だよ。節分[せつぶん]に 食[た]べる 特別[とくべつ]な 巻[ま]きずし なんだ。",
            romaji: "Aa, ehoumaki da yo. Setsubun ni taberu tokubetsu na makizushi nan da.",
            id: "Oh, itu ehomaki. Sushi gulung spesial yang dimakan saat Setsubun.",
            audio: "ああ、えほうまきだよ。せつぶんにたべるとくべつなまきずしなんだ。"
          },
          {
            speaker: "アンドリ",
            gender: "male",
            jp: "節分[せつぶん]は どんな ことを する 日[ひ]ですか。",
            romaji: "Setsubun wa donna koto o suru hi desu ka.",
            id: "Setsubun itu hari melakukan apa ya?",
            audio: "せつぶんはどんなことをするひですか。"
          },
          {
            speaker: "こうじ",
            gender: "male",
            jp: "『鬼[おに]は 外[そと]、福[ふく]は 内[うち]』って 言[い]いながら、豆[まめ]を まくんだよ。最近[さいきん]は 食品[しょくひん] ロスを 減[へ]らす ため、アプリ 予約[よやく]が 多[おお]いよ。",
            romaji: "'Oni wa soto, fuku wa uchi' tte iinagara, mame o maku n da yo. Saikin wa shokuhin rosu o herasu tame, apuri yoyaku ga ooi yo.",
            id: "Sambil bilang 'setan keluar, keberuntungan masuk', kami melempar kacang. Belakangan ini untuk mengurangi limbah pangan, banyak yang pesan lewat aplikasi.",
            audio: "おにはそと、ふくはうちっていいながら、まめをまくんだよ。さいきんはしょくひんろすをへらすため、あぷりよやくがおおいよ。"
          },
          {
            speaker: "アンドリ",
            gender: "male",
            jp: "恵方巻[えほうま]きの 食[た]べ 方[かた]に ルールが ありますか。",
            romaji: "Ehoumaki no tabekata ni ruuru ga arimasu ka.",
            id: "Apakah ada aturan khusus cara makan ehomaki?",
            audio: "えほうまきのたべかたにるーるがありますか。"
          },
          {
            speaker: "こうじ",
            gender: "male",
            jp: "その 年[とし]の いい 方角[ほうがく]を 向[む]いて、切[き]らずに だまって 丸[まる]ごと 食[た]べるって 言[い]われて いるよ。",
            romaji: "Sono toshi no ii hougaku o muite, kirazu ni damatte marugoto taberu tte iwarete iru yo.",
            id: "Katanya dimakan utuh tanpa dipotong sambil menghadap arah keberuntungan tahun itu dan diam tanpa bicara.",
            audio: "そのとしのいいほうがくをむいて、きらずにだまってまるごとたべるっていわれているよ。"
          }
        ]
      },
      {
        title: "地域[ちいき] イベントの 記事[きじ]を 読[よ]む",
        context: "Winda dan rekannya membaca artikel web buletin kelurahan tentang acara menumbuk mochi (もちつき 大会[たいかい]) yang kemarin diikuti banyak warga asing.",
        note: "Artikel berita lokal Jepang sering memakai istilah `参加[さんか] 者[しゃ]` (peserta), `にぎわいました` (ramai meriah), dan `交流[こうりゅう]を 深[ふか]めました` (mempererat persahabatan).",
        lines: [
          {
            speaker: "ウィンダ",
            gender: "female",
            jp: "この 地域[ちいき] ニュースの 記事[きじ]、見[み]ましたか。先週[せんしゅう]の もちつき 大会[たいかい]の 写真[しゃしん]が 載[の]って いますよ。",
            romaji: "Kono chiiki nyuusu no kiji, mimashita ka. Senshuu no mochitsuki taikai no shashin ga notte imasu yo.",
            id: "Sudah lihat artikel berita lokal ini? Ada foto acara menumbuk mochi minggu lalu lho.",
            audio: "このちいきにゅーすのきじ、みましたか。せんしゅうのもちつきたいかいのしゃしんがのっていますよ。"
          },
          {
            speaker: "藤田[ふじた]",
            gender: "male",
            jp: "本当[ほんとう]だ！200人[にん]ぐらい 集[あつ]まったって 書[か]いて ありますね。",
            romaji: "Hontou da! Nihyakunin gurai atsumatta tte kaite arimasu ne.",
            id: "Benar! Tertulis sekitar 200 orang berkumpul ya.",
            audio: "ほんとうだ！にひゃくにんぐらいあつまったってかいてありますね。"
          },
          {
            speaker: "ウィンダ",
            gender: "female",
            jp: "子[こ]どもも 外国人[がいこくじん] 住民[じゅうみん]も きねを 持[も]って 体験[たいけん] できたそうです。",
            romaji: "Kodomo mo gaikokujin juumin mo kine o motte taiken dekita sou desu.",
            id: "Katanya baik anak-anak maupun warga asing bisa ikut mencoba memegang alu kayu kine.",
            audio: "こどももがいこくじんじゅうみんもきねをもってたいけんできたそうです。"
          },
          {
            speaker: "藤田[ふじた]",
            gender: "male",
            jp: "つきたての お もちは やわらかくて おいしいんですよね。どんな 味[あじ]が 人気[にんき]だったんですか。",
            romaji: "Tsukitate no o-mochi wa yawarakakute oishii n desu yo ne. Donna aji ga ninki datta n desu ka.",
            id: "Mochi yang baru ditumbuk memang lembut dan enak ya. Rasa apa yang paling favorit?",
            audio: "つきたてのおもちはやわらかくておいしいんですよね。どんなあじがにんきだったんですか。"
          },
          {
            speaker: "ウィンダ",
            gender: "female",
            jp: "きなこと あんこ、それから しょうゆ のり が 一番[いちばん] 人気[にんき]だったって 書[か]いて あります。",
            romaji: "Kinako to anko, sorekara shouyu nori ga ichiban ninki datta tte kaite arimasu.",
            id: "Tertulis bahwa kinako, kacang merah anko, dan kecap asin dengan rumput laut nori paling populer.",
            audio: "きなことあんこ、それからしょうゆのりがいちばんにんきだったってかいてあります。"
          },
          {
            speaker: "藤田[ふじた]",
            gender: "male",
            jp: "来年[らいねん]は 私[わたし]たちも ぜひ 参加[さんか] しましょう。",
            romaji: "Rainen wa watashitachi mo zehi sanka shimashou.",
            id: "Tahun depan kita juga wajib ikut ya.",
            audio: "らいねんはわたしたちもぜひさんかしましょう。"
          }
        ]
      },
      {
        title: "デジタル 年賀状[ねんがじょう]と 新年[しんねん]の メッセージ",
        context: "Akhir Desember, Fajar menanyakan apakah ia masih harus mengirim kartu pos Tahun Baru (年賀状[ねんがじょう]) atau cukup mengirim pesan LINE kepada rekan kerja.",
        note: "Di Jepang tahun 2025–2026, akibat kenaikan tarif prangko kartu pos, makin banyak pekerja beralih ke `デジタル 年賀状[ねんがじょう]` (kartu Tahun Baru digital lewat LINE/email).",
        lines: [
          {
            speaker: "ファジャル",
            gender: "male",
            jp: "中村[なかむら]さん、最近[さいきん]は 紙[かみ]の 年賀状[ねんがじょう]を 出[だ]さない 人[ひと]も 増[ふ]えましたか。",
            romaji: "Nakamura-san, saikin wa kami no nengajou o dasanai hito mo fuemashita ka.",
            id: "Pak Nakamura, apakah belakangan ini makin banyak orang yang tidak mengirim kartu Tahun Baru kertas?",
            audio: "なかむらさん、さいきんはかみのねんがじょうをださないひともふえましたか。"
          },
          {
            speaker: "中村[なかむら]",
            gender: "male",
            jp: "ええ、切手代[きってだい]も 上[あ]がったので、LINEや メールの デジタル 年賀状[ねんがじょう]が 多[おお]いですね。",
            romaji: "Ee, kittedai mo agatta node, LINE ya meeru no dejitaru nengajou ga ooi desu ne.",
            id: "Iya, karena harga prangko juga naik, sekarang banyak yang pakai kartu Tahun Baru digital lewat LINE atau email.",
            audio: "ええ、きってだいもあがったので、らいんやめーるのでじたるねんがじょうがおおいですね。"
          },
          {
            speaker: "ファジャル",
            gender: "male",
            jp: "上司[じょうし]や 先生[せんせい]に メッセージを 送[おく]る とき、どんな 言葉[ことば]が いいですか。",
            romaji: "Joushi ya sensei ni messeeji o okuru toki, donna kotoba ga ii desu ka.",
            id: "Kalau mengirim pesan ke atasan atau guru, kata-kata seperti apa yang baik?",
            audio: "じょうしやせんせいにめっせーじをおくるとき、どんなことばがいいですか。"
          },
          {
            speaker: "中村[なかむら]",
            gender: "male",
            jp: "『謹賀[きんが] 新年[しんねん]』や『あけまして おめでとう ございます。昨年[さくねん]は お 世話[せわ]に なりました』と 書[か]けば 丁寧[ていねい]ですよ。",
            romaji: "'Kinga shinnen' ya 'Akemashite omedetou gozaimasu. Sakunen wa o-sewa ni narimashita' to kakeba teinei desu yo.",
            id: "Menulis 'Kinga Shinnen' atau 'Selamat Tahun Baru. Terima kasih atas bantuan tahun lalu' itu sudah sangat sopan.",
            audio: "きんがしんねん、や、あけましておめでとうございます。さくねんはおせわになりました、とかけばていねいですよ。"
          },
          {
            speaker: "ファジャル",
            gender: "male",
            jp: "もし 身近[みぢか]な 人[ひと]に 不幸[ふこう]が あった ときは どう しますか。",
            romaji: "Moshi mijika na hito ni fukou ga atta toki wa dou shimasu ka.",
            id: "Kalau ada orang yang sedang berduka bagaimana?",
            audio: "もしみぢかなひとにふこうがあったときはどうしますか。"
          },
          {
            speaker: "中村[なかむら]",
            gender: "male",
            jp: "喪中[もちゅう]の ときは『おめでとう』は 使[つか]わないで、『今年[ことし]も よろしく お 願[ねが]い します』だけに します。",
            romaji: "Mochuu no toki wa 'omedetou' wa tsukawanaide, 'Kotoshi mo yoroshiku onegai shimasu' dake ni shimasu.",
            id: "Saat masa berkabung (mochu), jangan gunakan kata 'selamat' (omedetou), cukup sampaikan 'Mohon kerja samanya tahun ini'.",
            audio: "もちゅうのときはおめでとうはつかわないで、ことしもよろしくおねがいします、だけにします。"
          }
        ]
      }
    ],
    cards: [
      {
        title: "新年[しんねん]の メッセージ（ビジネス・先生[せんせい]向[む]け）",
        jp: "あけまして おめでとう ございます。昨年[さくねん]は いろいろと お 世話[せわ]に なりました。本年[ほんねん]も どうぞ よろしく お 願[ねが]い いたします。皆様[みなさま]の ご 健康[けんこう]と ご 多幸[たこう]を お 祈[いの]り 申[もう]し 上[あ]げます。",
        romaji: "Akemashite omedetou gozaimasu. Sakunen wa iroiro to o-sewa ni narimashita. Honnen mo douzo yoroshiku onegai itashimasu. Minasama no go-kenkou to go-takou o o-inori moushiagemasu.",
        id: "Selamat Tahun Baru. Terima kasih atas segala bantuan selama tahun lalu. Mohon kerja samanya juga di tahun ini. Saya mendoakan kesehatan dan kebahagiaan untuk Anda sekalian.",
        audio: "あけましておめでとうございます。さくねんはいろいろとおせわになりました。ほんねんもどうぞよろしくおねがいいたします。みなさまのごけんこうとごたこうをおいのりもうしあげます。"
      },
      {
        title: "新年[しんねん]の LINE（友[とも]だち向[む]け）",
        jp: "あけおめ！ことよろ〜！去年[きょねん]は 一緒[いっしょ]に ご飯[はん]や 旅行[りょこう]に 行[い]けて 楽[たの]しかったよ。今年[ことし]も たくさん 遊[あそ]ぼうね。体[からだ]に 気[き]を つけて、いい 一年[いちねん]に しよう！",
        romaji: "Akeome! Kotoyoro~! Kyonen wa issho ni gohan ya ryokou ni ikete tanoshikatta yo. Kotoshi mo takusan asobou ne. Karada ni ki o tsukete, ii ichinen ni shiyou!",
        id: "Happy New Year! Mohon bantuannya tahun ini ya! Senang banget tahun lalu bisa makan dan jalan bareng. Tahun ini ayo sering main lagi. Jaga kesehatan, semoga jadi tahun yang hebat!",
        audio: "あけおめ！ことよろ！きょねんはいっしょにごはんやりょこうにいけてたのしかったよ。ことしもたくさんあそぼうね。からだにきをつけて、いいいちねんにしよう！"
      },
      {
        title: "地域[ちいき] ニュース 記事[きじ]：もちつき 大会[たいかい]",
        jp: "【市民[しみん] 公園[こうえん]で もちつき 大会[たいかい]】1月[いちがつ] 18日[にち]、約[やく] 200人[にん]の 住民[じゅうみん]が 参加[さんか] しました。きなこ・あんこ・しょうゆ のりの 3種[しゅ]が 並[なら]び、外国[がいこく]から 来[き]た 方[かた]も 楽[たの]しく 体験[たいけん] して 交流[こうりゅう]を 深[ふか]めました。",
        romaji: "[Shimin kouen de mochitsuki taikai] Ichigatsu juuhachinichi, yaku nihyakunin no juumin ga sanka shimashita. Kinako, anko, shouyu nori no sanshu ga narabi, gaikoku kara kita kata mo tanoshiku taiken shite kouryuu o fukamemashita.",
        id: "[Acara Menumbuk Mochi di Taman Warga] Pada 18 Januari, sekitar 200 warga hadir. Tersedia tiga rasa: kinako, anko, dan kecap nori. Warga asing pun menikmati pengalaman menumbuk mochi dan mempererat keakraban.",
        audio: "しみんこうえんでもちつきたいかい。いちがつじゅうはちにち、やくにひゃくにんのじゅうみんがさんかしました。きなこ、あんこ、しょうゆのりのさんしゅがならび、がいこくからきたかたもたのしくたいけんしてこうりゅうをふかめました。"
      },
      {
        title: "日本[にほん]の 主[おも]な 年中行事[ねんちゅうぎょうじ]カレンダー",
        jp: "1月[いちがつ]：お 正月[しょうがつ]・成人[せいじん]の 日[ひ] ／ 2月[にがつ]：節分[せつぶん] ／ 3月[さんがつ]：ひな 祭[まつ]り ／ 7〜8月[がつ]：七夕[たなばた]・お 盆[ぼん] ／ 12月[じゅうにがつ]：大晦日[おおみそか]（年越[としこ]し そば）。",
        romaji: "Ichigatsu: Oshougatsu, Seijin no Hi / Nigatsu: Setsubun / Sangatsu: Hinamatsuri / Shichi–hachigatsu: Tanabata, Obon / Juunigatsu: Oomisoka (toshikoshi soba).",
        id: "Januari: Tahun Baru & Hari Kedewasaan / Februari: Setsubun / Maret: Hinamatsuri / Juli–Agustus: Tanabata & Obon / Desember: Malam Tahun Baru (toshikoshi soba).",
        audio: "いちがつ、おしょうがつ、せいじんのひ。にがつ、せつぶん。さんがつ、ひなまつり。しちがつからはちがつ、たなばた、おぼん。じゅうにがつ、おおみそか、としこしそば。"
      }
    ],
    grammar: [
      {
        title: "〜って（menjelaskan arti kata & tradisi）",
        pattern: "名詞[めいし] + って どんな〜ですか",
        explain: "Bentuk percakapan akrab untuk menanyakan atau menjelaskan arti tradisi, pakaian, atau istilah budaya yang belum pernah didengar.",
        examples: [
          {
            jp: "振袖[ふりそで]って どんな 着物[きもの]ですか。",
            romaji: "Furisode tte donna kimono desu ka.",
            id: "Furisode itu kimono yang seperti apa?"
          },
          {
            jp: "お 盆[ぼん]って 夏[なつ]の 休[やす]み なんだよね。",
            romaji: "Obon tte natsu no yasumi nan da yo ne.",
            id: "Obon itu libur musim panas kan ya."
          }
        ]
      },
      {
        title: "〜と いう + 名詞[めいし]（memperkenalkan perayaan negara asal）",
        pattern: "名前[なまえ] + と いう + 名詞[めいし]",
        explain: "Berguna saat menjelaskan nama perayaan, makanan khas, atau alat tradisional negara asal kepada orang Jepang.",
        examples: [
          {
            jp: "レバランと いう お 祝[いわ]いが あります。",
            romaji: "Rebaran to iu o-iwai ga arimasu.",
            id: "Ada perayaan yang disebut Lebaran."
          },
          {
            jp: "クトゥパットと いう やしの 葉[は]で 包[つつ]んだ ご飯[はん]を 食[た]べます。",
            romaji: "Kutupatto to iu yashi no ha de tsutsunda gohan o tabemasu.",
            id: "Kami makan nasi yang dibungkus daun kelapa bernama ketupat."
          }
        ]
      },
      {
        title: "〜に 似[に]て います（membandingkan kemiripan budaya）",
        pattern: "名詞[めいし] + に 似[に]て います",
        explain: "Cara paling cepat membuat lawan bicara paham tradisi negara kita adalah menyamakannya dengan acara Jepang yang serupa.",
        examples: [
          {
            jp: "レバランは 日本[にほん]の お 正月[しょうがつ]や お 盆[ぼん]に 似[に]て います。",
            romaji: "Rebaran wa Nihon no o-shougatsu ya o-bon ni nite imasu.",
            id: "Lebaran mirip dengan Tahun Baru atau Obon di Jepang."
          },
          {
            jp: "この お 菓子[かし]は もちに 似[に]て いますね。",
            romaji: "Kono okashi wa mochi ni nite imasu ne.",
            id: "Kue ini mirip mochi ya."
          }
        ]
      },
      {
        title: "〜ないで（melakukan A tanpa melakukan B）",
        pattern: "動詞[どうし] ない形[けい] + で",
        explain: "Dipakai untuk menjelaskan pantangan kecil atau cara unik saat menjalankan tradisi, misalnya makan ehomaki tanpa dipotong atau tidak menulis `おめでとう` saat masa berkabung.",
        examples: [
          {
            jp: "恵方巻[えほうま]きは 切[き]らずに／切[き]らないで 丸[まる]ごと 食[た]べます。",
            romaji: "Ehoumaki wa kirazu ni / kiranaide marugoto tabemasu.",
            id: "Ehomaki dimakan utuh tanpa dipotong."
          },
          {
            jp: "喪中[もちゅう]の ときは『おめでとう』を 使[つか]わないで あいさつ します。",
            romaji: "Mochuu no toki wa 'omedetou' o tsukawanaide aisatsu shimasu.",
            id: "Saat masa berkabung, menyapa tanpa menggunakan kata 'omedetou'."
          }
        ]
      }
    ],
    tips: [
      {
        title: "Aturan `喪中[もちゅう]` di Tahun Baru",
        body: "Di Jepang, bila ada anggota keluarga yang meninggal dalam satu tahun terakhir, seseorang berada dalam masa `喪中[もちゅう]` (berkabung). Jangan kirim ucapan `あけまして おめでとう`, cukup sapa dengan `今年[ことし]も よろしく お 願[ねが]い します`."
      },
      {
        title: "Singkatan `あけおめ・ことよろ` Hanya untuk Teman Akrab",
        body: "Di chat LINE antar teman sebaya, orang Jepang sering menyingkat salam menjadi `あけおめ！ことよろ！`. Namun untuk atasan, guru, dan rekan senior, wajib gunakan kalimat penuh `あけまして おめでとう ございます。本年[ほんねん]も よろしく お 願[ねが]い します。`"
      },
      {
        title: "Tren Digital & Anti-Food Loss Acara Musiman",
        body: "Pada tahun 2025–2026, kartu pos Tahun Baru (`年賀状[ねんがじょう]`) makin banyak digantikan pesan digital karena kenaikan biaya pos, sementara `恵方巻[えほうま]き` dan kue musiman makin gencar memakai sistem pre-order aplikasi untuk mengurangi `食品[しょくひん] ロス` (limbah pangan)."
      }
    ],
    quiz: [
      {
        prompt: "成人[せいじん]の 日[ひ]に お 祝[いわ]い される 人[ひと]は どんな 人[ひと]ですか。",
        audio: "せいじんのひにおいわいされるひとはどんなひとですか。",
        options: [
          "20歳[はたち]に なった 人[ひと]",
          "仕事[しごと]を 辞[や]めた 人[ひと]",
          "引[ひ]っ越[こ]した ばかりの 人[ひと]",
          "70歳[さい]に なった 人[ひと]"
        ],
        optionRomajis: [
          "Hatachi ni natta hito",
          "Shigoto o yameta hito",
          "Hikkoshita bakari no hito",
          "Nanajussai ni natta hito"
        ],
        answer: 0,
        explain: "Tradisi `成人[せいじん]の 日[ひ]` (banyak kota menyebutnya `二十歳[はたち]の 集[つど]い`) merayakan pemuda-pemudi yang mencapai usia 20 tahun."
      },
      {
        prompt: "音声[おんせい]を 聞[き]いて、シンタさんが 大晦日[おおみそか]に 食[た]べた ものを 選[えら]びましょう。",
        audio: "おおみそかにともだちととしこしそばをたべて、がんじつははつもうでにいきました。",
        options: ["年越[としこ]し そば", "お せち", "恵方巻[えほうま]き", "お 赤飯[せきはん]"],
        optionRomajis: ["Toshikoshi soba", "Osechi", "Ehoumaki", "Osekihan"],
        answer: 0,
        explain: "Pada malam Tahun Baru (`大晦日[おおみそか]`), Sinta makan `年越[としこ]し そば`."
      },
      {
        prompt: "上司[じょうし]や 先生[せんせい]への 新年[しんねん]の メッセージとして 正[ただ]しい ものは どれですか。",
        audio: "じょうしやせんせいへのしんねんのめっせーじとしてただしいものはどれですか。",
        options: [
          "あけまして おめでとう ございます。本年[ほんねん]も よろしく お 願[ねが]い します。",
          "あけおめ！ことよろ！",
          "また あとで 遊[あそ]ぼうね！",
          "おいしかったよ、ごちそうさま！"
        ],
        optionRomajis: [
          "Akemashite omedetou gozaimasu. Honnen mo yoroshiku onegai shimasu.",
          "Akeome! Kotoyoro!",
          "Mata ato de asobou ne!",
          "Oishikatta yo, gochisousama!"
        ],
        answer: 0,
        explain: "Untuk atasan atau guru, gunakan ucapan formal lengkap dan hindari singkatan kasual `あけおめ・ことよろ`."
      },
      {
        prompt: "レバランは 日本[にほん]の お 正月[しょうがつ]や お 盆[ぼん]（　）似[に]て います。",
        audio: "ればらんはにほんのおしょうがつやおぼん、なに、にています。",
        options: ["に", "で", "を", "へ"],
        optionRomajis: ["ni", "de", "o", "e"],
        answer: 0,
        explain: "Partikel pasangan untuk kata kerja `似[に]て います` (mirip dengan) adalah `に`."
      },
      {
        prompt: "相手[あいて]が 喪中[もちゅう]（身内[みうち]に 不幸[ふこう]が あった 年[とし]）の とき、気[き]を つける ことは どれですか。",
        audio: "あいてがもちゅうのとき、きをつけることはどれですか。",
        options: [
          "『おめでとう』を 使[つか]わないで あいさつ する",
          "赤[あか]い 派手[はで]な カードを 送[おく]る",
          "『あけおめ！』と 電話[でんわ] する",
          "恵方巻[えほうま]きを 投[な]げる"
        ],
        optionRomajis: [
          "'Omedetou' o tsukawanaide aisatsu suru",
          "Akai hade na kaado o okuru",
          "'Akeome!' to denwa suru",
          "Ehoumaki o nageru"
        ],
        answer: 0,
        explain: "Saat masa berkabung (`喪中[もちゅう]`), hindari kata ucapan selamat (`おめでとう`)."
      },
      {
        prompt: "節分[せつぶん]に 行[おこな]われる 習慣[しゅうかん]は どれですか。",
        audio: "せつぶんにおこなわれるしゅうかんはどれですか。",
        options: [
          "豆[まめ]を まいて、恵方巻[えほうま]きを 食[た]べる",
          "振袖[ふりそで]を 着[き]て 初詣[はつもうで]に 行[い]く",
          "神社[じんじゃ]で 盆踊[ぼんおど]りを 踊[おど]る",
          "年賀状[ねんがじょう]を 郵便[ゆうびん] ポストへ 入[い]れる"
        ],
        optionRomajis: [
          "Mame o maite, ehoumaki o taberu",
          "Furisode o kite hatsumoude ni iku",
          "Jinja de bon-odori o odoru",
          "Nengajou o yuubin posuto e ireru"
        ],
        answer: 0,
        explain: "Tradisi `節分[せつぶん]` meliputi lempar kacang kedelai (`豆[まめ]まき`) dan makan sushi gulung `恵方巻[えほうま]き`."
      }
    ]
  };

  /* ========================================================================
   * BAB 10: どんな 服[ふく]を 着[き]て 行[い]けば いいですか
   * Topik: Etika & Beda Budaya · Can-do 43–46
   * ======================================================================== */
  L[10] = {
    dialogs: [
      {
        title: "結婚式[けっこんしき]の 服装[ふくそう]と ご 祝儀[しゅうぎ]",
        context: "Tari diundang ke pesta pernikahan rekan kantornya dan bertanya kepada senior, Kobayashi, mengenai pakaian dan amplop hadiah uang.",
        note: "Saat meminta saran etika di Jepang, gunakan `どんな〜を すれば いいですか` atau `どんな 服[ふく]を 着[き]て 行[い]けば いいですか`.",
        lines: [
          {
            speaker: "タリ",
            gender: "female",
            jp: "小林[こばやし]さん、今度[こんど] 同僚[どうりょう]の 結婚式[けっこんしき]に 招待[しょうたい] されたんですが、どんな 服[ふく]を 着[き]て 行[い]けば いいですか。",
            romaji: "Kobayashi-san, kondo douryou no kekkonshiki ni shoutai sareta n desu ga, donna fuku o kite ikeba ii desu ka.",
            id: "Bu Kobayashi, saya diundang ke pernikahan rekan kerja nanti. Sebaiknya memakai baju seperti apa ya?",
            audio: "こばやしさん、こんどどうりょうのけっこんしきにしょうたいされたんですが、どんなふくをきていけばいいですか。"
          },
          {
            speaker: "小林[こばやし]",
            gender: "female",
            jp: "白[しろ]い ドレスは 花嫁[はなよめ]の 色[いろ]なので 避[さ]けた ほうが いいですよ。派手[はで]すぎない ワンピースなどが 無難[ぶなん]です。",
            romaji: "Shiroi doresu wa hanayome no iro nanode saketa hou ga ii desu yo. Hadesuginai wanpiisu nado ga bunan desu.",
            id: "Gaun putih sebaiknya dihindari karena warna pengantin wanita. Gaun terusan yang tidak terlalu mencolok adalah pilihan aman.",
            audio: "しろいどれすははなよめのいろなのでさけたほうがいいですよ。はですぎないわんぴーすなどがぶなんです。"
          },
          {
            speaker: "タリ",
            gender: "female",
            jp: "わかりました。お 祝[いわ]いの お 金[かね]は どう 準備[じゅんび] すれば いいですか。",
            romaji: "Wakarimashita. O-iwai no okane wa dou junbi sureba ii desu ka.",
            id: "Mengerti. Untuk hadiah uangnya bagaimana cara menyiapkannya?",
            audio: "わかりました。おいわいのおかねはどうじゅんびすればいいですか。"
          },
          {
            speaker: "小林[こばやし]",
            gender: "female",
            jp: "コンビニや 文房具店[ぶんぼうぐてん]で ご 祝儀袋[しゅうぎぶくろ]を 買[か]って、新札[しんさつ]を 入[い]れます。同僚[どうりょう]なら 3万円[えん]が 一般的[いっぱんてき]ですね。",
            romaji: "Konbini ya bunbouguten de go-shuugibukuro o katte, shinsatsu o iremasu. Douryou nara sanman-en ga ippanteki desu ne.",
            id: "Beli amplop goshugi di minimarket atau toko alat tulis, lalu masukkan uang kertas baru. Untuk rekan kerja biasanya 30.000 yen.",
            audio: "こんびにやぶんぼうぐてんでごしゅうぎぶくろをかって、しんさつをいれます。どうりょうならさんまんえんがいっぱんてきですね。"
          },
          {
            speaker: "タリ",
            gender: "female",
            jp: "新札[しんさつ]は 銀行[ぎんこう]で 交換[こうかん] できますか。",
            romaji: "Shinsatsu wa ginkou de koukan dekimasu ka.",
            id: "Uang kertas barunya bisa ditukar di bank?",
            audio: "しんさつはぎんこうでこうかんできますか。"
          },
          {
            speaker: "小林[こばやし]",
            gender: "female",
            jp: "はい、銀行[ぎんこう]の 窓口[まどぐち]や 両替機[りょうがえき]で 頼[たの]めますよ。早[はや]めに 準備[じゅんび] して おくと 安心[あんしん]です。",
            romaji: "Hai, ginkou no madoguchi ya ryougaeki de tanomemasu yo. Hayame ni junbi shite oku to anshin desu.",
            id: "Ya, bisa minta di loket bank atau mesin penukar uang. Kalau disiapkan lebih awal jadi tenang.",
            audio: "はい、ぎんこうのまどぐちやりょうがえきでたのめますよ。はやめにじゅんびしておくとあんしんです。"
          }
        ]
      },
      {
        title: "今[いま]から お 見舞[みま]いに 行[い]くんです",
        context: "Yoga membawa sekotak buah saat hendak menjenguk temannya yang dirawat di rumah sakit, lalu ngobrol dengan rekannya, Mori, soal pantangan jenguk.",
        note: "Menjenguk pasien di Jepang (`お 見舞[みま]い`) punya beberapa pantangan: bunga pot (akarnya diibaratkan 'penyakit menancap'), bunga camellia/krisan, dan makanan yang berbau kuat atau dibatasi dokter.",
        lines: [
          {
            speaker: "森[もり]",
            gender: "male",
            jp: "ヨガさん、これから どこか へ 出[で]かけるんですか。",
            romaji: "Yoga-san, korekara dokoka e dekakeru n desu ka.",
            id: "Yoga, sekarang mau pergi ke suatu tempat?",
            audio: "よがさん、これからどこかへでかけるんですか。"
          },
          {
            speaker: "ヨガ",
            gender: "male",
            jp: "はい、入院[にゅういん] した 友[とも]だちの お 見舞[みま]いに 行[い]くんです。花[はな]を 買[か]って 行[い]こうか 迷[まよ]って います。",
            romaji: "Hai, nyuuin shita tomodachi no o-mimai ni iku n desu. Hana o katte ikou ka mayotte imasu.",
            id: "Iya, mau menjenguk teman yang dirawat di rumah sakit. Saya masih bingung apakah sebaiknya beli bunga.",
            audio: "はい、にゅういんしたともだちのおみまいにいくんです。はなをかっていこうかまよっています。"
          },
          {
            speaker: "森[もり]",
            gender: "male",
            jp: "最近[さいきん]の 病院[びょういん]は、衛生面[えいせいめん]で 生花[なまばな]を 禁止[きんし] して いる ところが 多[おお]いんですよ。",
            romaji: "Saikin no byouin wa, eiseimen de namabana o kinshi shite iru tokoro ga ooi n desu yo.",
            id: "Rumah sakit belakangan ini banyak yang melarang bunga segar demi kebersihan lho.",
            audio: "さいきんのびょういんは、えいせいめんでなまばなをきんししているところがおおいんですよ。"
          },
          {
            speaker: "ヨガ",
            gender: "male",
            jp: "そうなんですか！知[し]らなくて よかったです。何[なに]を 持[も]って 行[い]けば いいですか。",
            romaji: "Sou nan desu ka! Shiranakute yokatta desu. Nani o motte ikeba ii desu ka.",
            id: "Oh begitu ya! Untung saya belum beli. Sebaiknya bawa apa ya?",
            audio: "そうなんですか！しらなくてよかったです。なにをもっていけばいいですか。"
          },
          {
            speaker: "森[もり]",
            gender: "male",
            jp: "雑誌[ざっし]や タオル、好[す]きな ドリンク などが 喜[よろこ]ばれますよ。食事[しょくじ] 制限[せいげん]が ある かも しれないので、先[さき]に 聞[き]いた ほうが いいです。",
            romaji: "Zasshi ya taoru, suki na dorinku nado ga yorokobaremasu yo. Shokuji seigen ga aru kamo shirenai node, saki ni kiita hou ga ii desu.",
            id: "Majalah, handuk, atau minuman kesukaan biasanya bikin senang. Tapi karena mungkin ada pantangan makan, sebaiknya tanya dulu.",
            audio: "ざっしやたおる、すきなどりんくなどがよろこばれますよ。しょくじせいげんがあるかもしれないので、さきにきいたほうがいいです。"
          },
          {
            speaker: "ヨガ",
            gender: "male",
            jp: "アドバイス ありがとうございます！LINEで 聞[き]いてみます。長居[ながい] しないように しますね。",
            romaji: "Adobaisu arigatou gozaimasu! LINE de kiite mimasu. Nagai shinai you ni shimasu ne.",
            id: "Terima kasih sarannya! Saya coba tanya lewat LINE dulu. Nanti saya juga tidak berlama-lama menjenguknya.",
            audio: "あどばいすありがとうございます！らいんできいてみます。ながいしないようにしますね。"
          }
        ]
      },
      {
        title: "食器[しょっき]は 自分[じぶん]で 片付[かたづ]けなくちゃ",
        context: "Saat makan bersama di food court mal modern, Lina hampir berdiri meninggalkan nampannya sampai temannya, Ken, mengingatkan kebiasaan di Jepang.",
        note: "Bentuk `〜なくちゃ` adalah singkatan percakapan dari `〜なければ なりません` (harus). Di food court maupun kafe cepat saji Jepang, pelanggan mengembalikan nampan ke rak `返却口[へんきゃくぐち]`.",
        lines: [
          {
            speaker: "リナ",
            gender: "female",
            jp: "ごちそうさまでした！おいしかったですね。さあ、行[い]きましょうか。",
            romaji: "Gochisousama deshita! Oishikatta desu ne. Saa, ikimashou ka.",
            id: "Terima kasih makanannya! Enak banget ya. Yuk kita berangkat?",
            audio: "ごちそうさまでした！おいしかったですね。さあ、いきましょうか。"
          },
          {
            speaker: "けん",
            gender: "male",
            jp: "あ、リナさん、待[ま]って。フードコートでは 食器[しょっき]は 自分[じぶん]で 片付[かたづ]けなくちゃ。",
            romaji: "A, Rina-san, matte. Fuudokooto de wa shokki wa jibun de katazukenakucha.",
            id: "Eh, Lina, tunggu. Di food court, peralatan makan harus dibereskan sendiri.",
            audio: "あ、りなさん、まって。ふーどこーとではしょっきはじぶんでかたづけなくちゃ。"
          },
          {
            speaker: "リナ",
            gender: "female",
            jp: "あ、そうなんですか！国[くに]では スタッフの 人[ひと]が 片付[かたづ]けて くれる お 店[みせ]が 多[おお]いんです。",
            romaji: "A, sou nan desu ka! Kuni de wa sutaffu no hito ga katazukete kureru omise ga ooi n desu.",
            id: "Oh begitu ya! Di negara saya banyak toko yang stafnya membereskan meja.",
            audio: "あ、そうなんですか！くにではすたっふのひとがかたづけてくれるおみせがおおいんです。"
          },
          {
            speaker: "けん",
            gender: "male",
            jp: "国[くに]に よって 違[ちが]うよね。日本[にほん]は『返却口[へんきゃくぐち]』に トレイごと 持[も]って 行[い]くんだ。",
            romaji: "Kuni ni yotte chigau yo ne. Nihon wa 'henkyakuguchi' ni torei goto motte iku n da.",
            id: "Beda-beda tiap negara ya. Di Jepang dibawa sekalian nampannya ke loket pengembalian (henkyakuguchi).",
            audio: "くにによってちがうよね。にほんはへんきゃくぐちにとれいごともっていくんだ。"
          },
          {
            speaker: "リナ",
            gender: "female",
            jp: "なるほど！燃[も]える ごみと 飲[の]み 物[もの]の 氷[こおり]も 分[わ]けて 捨[す]てるんですね。",
            romaji: "Naruhodo! Moeru gomi to nomimono no koori mo wakete suteru n desu ne.",
            id: "Paham! Sampah terbakar dan es dari minuman juga dibuang terpisah ya.",
            audio: "なるほど！もえるごみとのみもののこおりもわけてすてるんですね。"
          },
          {
            speaker: "けん",
            gender: "male",
            jp: "そうそう、すごく 助[たす]かるよ。チップの 習慣[しゅうかん]も ないので、その かわりに 丁寧[ていねい]に 使[つか]う 感[かん]じだね。",
            romaji: "Sou sou, sugoku tasukaru yo. Chippu no shuukan mo nai node, sono kawari ni teinei ni tsukau kanji da ne.",
            id: "Betul, membantu banget. Karena tidak ada budaya tip juga, gantinya kita menjaga tempat tetap rapi.",
            audio: "そうそう、すごくたすかるよ。ちっぷのしゅうかんもないので、そのかわりにていねいにつかうかんじだね。"
          }
        ]
      },
      {
        title: "お 葬式[そうしき]の 服装[ふくそう]と マナー",
        context: "Ketika keluarga kenalan dekat berduka, Arif bertanya pada atasannya, Sato, mengenai pakaian dan aturan dasar melayat di Jepang.",
        note: "Untuk upacara duka Jepang (`お 通夜[つや]` / `お 葬式[そうしき]`), kenakan pakaian serba hitam tanpa perhiasan mencolok (`喪服[もふく]` atau jas hitam gelap).",
        lines: [
          {
            speaker: "アリフ",
            gender: "male",
            jp: "佐藤[さとう]さん、友[とも]だちの お ばあさんが 亡[な]くなったんですが、お 通夜[つや]に 行[い]く とき どんな 服[ふく]が いいですか。",
            romaji: "Satou-san, tomodachi no obaasan ga nakunatta n desu ga, o-tsuya ni iku toki donna fuku ga ii desu ka.",
            id: "Bu Sato, nenek teman saya meninggal dunia. Saat datang ke malam duka (otsuya), baju seperti apa yang tepat?",
            audio: "さとうさん、ともだちのおばあさんがなくなったんですが、おつやにいくときどんなふくがいいですか。"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            jp: "黒[くろ]い スーツと 白[しろ]い シャツ、黒[くろ]い ネクタイと 靴[くつ]を 選[えら]んで ください。靴下[くつした]も 黒[くろ]です。",
            romaji: "Kuroi suutsu to shiroi shatsu, kuroi nekutai to kutsu o erande kudasai. Kutsushita mo kuro desu.",
            id: "Pilih jas hitam, kemeja putih, dasi dan sepatu hitam. Kaus kaki juga hitam.",
            audio: "くろいすーつとしろいしゃつ、くろいねくたいとくつをえらんでください。くつしたもくろです。"
          },
          {
            speaker: "アリフ",
            gender: "male",
            jp: "バッグや 時計[とけい]も 気[き]を つけた ほうが いいですか。",
            romaji: "Baggu ya tokei mo ki o tsuketa hou ga ii desu ka.",
            id: "Tas dan jam tangan juga perlu diperhatikan?",
            audio: "ばっぐやとけいもきをつけたほうがいいですか。"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            jp: "はい、光[ひか]る アクセサリーや 派手[はで]な 時計[とけい]は 外[はず]します。バッグは 黒[くろ]い シンプルな ものに して ください。",
            romaji: "Hai, hikaru akusesarii ya hade na tokei wa hazushimasu. Baggu wa kuroi shinpuru na mono ni shite kudasai.",
            id: "Ya, lepas perhiasan berkilau atau jam yang mencolok. Pakai tas hitam polos.",
            audio: "はい、ひかるあくせさりーやはでなとけいははずします。ばっぐはくろいしんぷるなものにしてください。"
          },
          {
            speaker: "アリフ",
            gender: "male",
            jp: "何[なん]と あいさつ すれば いいですか。",
            romaji: "Nan to aisatsu sureba ii desu ka.",
            id: "Ucapan belasungkawanya bagaimana?",
            audio: "なんとあいさつすればいいですか。"
          },
          {
            speaker: "佐藤[さとう]",
            gender: "female",
            jp: "小[ちい]さい 声[こえ]で『この 度[たび]は ご 愁傷様[しゅうしょうさま]でございます』と 言[い]うのが 丁寧[ていねい]ですよ。",
            romaji: "Chiisai koe de 'Kono tabi wa go-shuushousama de gozaimasu' to iu no ga teinei desu yo.",
            id: "Sopan jika mengucapkan dengan suara pelan: 'Turut berduka cita yang mendalam'.",
            audio: "ちいさいこえで、このたびはごしゅうしょうさまでございます、というのがていねいですよ。"
          }
        ]
      },
      {
        title: "国[くに]に よって 違[ちが]うんですね",
        context: "Tania dan Yuta bertukar cerita tentang pengalaman lintas budaya paling mengejutkan selama naik kereta dan belanja di Jepang.",
        note: "Pola `国[くに]に よって 違[ちが]う` (berbeda tergantung negara) sangat natural untuk mengobrolkan perbedaan budaya tanpa menghakimi.",
        lines: [
          {
            speaker: "タニア",
            gender: "female",
            jp: "日本[にほん]に 来[き]て 最初[さいしょ]に おどろいた のは、電車[でんしゃ]の 中[なか]が すごく 静[しず]かな ことです。",
            romaji: "Nihon ni kite saisho ni odoroita no wa, densha no naka ga sugoku shizuka na koto desu.",
            id: "Hal pertama yang membuat saya kaget saat datang ke Jepang adalah di dalam kereta sangat tenang.",
            audio: "にほんにきてさいしょにおどろいたのは、でんしゃのなかがすごくしずかなことです。"
          },
          {
            speaker: "ゆうた",
            gender: "male",
            jp: "ああ、よく 言[い]われます。通話[つうわ]を 控[ひか]えて、スマホを マナー モードに する 人[ひと]が 多[おお]いんですよね。",
            romaji: "Aa, yoku iwaremasu. Tsuuwa o hikaete, sumaho o manaa moodo ni suru hito ga ooi n desu yo ne.",
            id: "Oh iya, sering dibilang begitu. Banyak orang menahan diri tidak menelepon dan mengaktifkan mode senyap.",
            audio: "ああ、よくいわれます。つうわをひかえて、すまほをまなーもーどにするひとがおおいんですよね。"
          },
          {
            speaker: "タニア",
            gender: "female",
            jp: "イヤホンから 音[おと]が もれないように 気[き]を つける 文化[ぶんか]も すてきだと 思[おも]いました。",
            romaji: "Iyahon kara oto ga morenai you ni ki o tsukeru bunka mo suteki da to omoimashita.",
            id: "Menurut saya budaya menjaga agar suara earphone tidak bocor keluar juga keren.",
            audio: "いやほんからおとがもれないようにきをつけるぶんかもすてきだとおもいました。"
          },
          {
            speaker: "ゆうた",
            gender: "male",
            jp: "タニアさんの 国[くに]では 電車[でんしゃ]や バスで どんな 感[かん]じですか。",
            romaji: "Tania-san no kuni de wa densha ya basu de donna kanji desu ka.",
            id: "Di negara Tania sendiri suasana di kereta atau bus seperti apa?",
            audio: "たにあさんのくにではでんしゃやばすでどんなかんじですか。"
          },
          {
            speaker: "タニア",
            gender: "female",
            jp: "もう 少[すこ]し 話[はな]し 声[ごえ]が 大[おお]きくて 明[あか]るい 雰囲気[ふんいき]ですね。お 年寄[としよ]りに 席[せき]を ゆずるのは どこも 同[おな]じです。",
            romaji: "Mou sukoshi hanashigoe ga ookikute akarui fun-iki desu ne. Otoshiyori ni seki o yuzuru no wa doko mo onaji desu.",
            id: "Suara obrolannya sedikit lebih ramai dan suasananya ceria. Tapi memberi kursi untuk lansia sama di mana-mana.",
            audio: "もうすこしはなしごえがおおきくてあかるいふんいきですね。おとしよりにせきをゆずるのはどこもおなじです。"
          },
          {
            speaker: "ゆうた",
            gender: "male",
            jp: "本当[ほんとう]だ、国[くに]に よって 違[ちが]うけど、相手[あいて]を 思[おも]う 気持[きも]ちは 一緒[いっしょ]ですね。",
            romaji: "Hontou da, kuni ni yotte chigau kedo, aite o omou kimochi wa issho desu ne.",
            id: "Benar juga, meski berbeda tiap negara, rasa peduli pada orang lain tetap sama ya.",
            audio: "ほんとうだ、くにによってちがうけど、あいてをおもうきもちはいっしょですね。"
          }
        ]
      },
      {
        title: "日本[にほん]の 習慣[しゅうかん] 記事[きじ]を 読[よ]んで",
        context: "Bima dan rekan Jepangnya membaca artikel blog warga asing yang membahas budaya melepas sepatu, tepat waktu, dan etika di pemandian umum (onsen).",
        note: "Kata kerja `脱[ぬ]ぐ` dipakai untuk melepas sepatu/baju. Untuk ruang tatami atau rumah tradisional Jepang, jangan menginjak tepian kain tatami (`縁[へり]`).",
        lines: [
          {
            speaker: "ビマ",
            gender: "male",
            jp: "この ネット 記事[きじ]、とても 面白[おもしろ]いですね。『日本[にほん]で 驚[おどろ]いた 習慣[しゅうかん] 5選[せん]』です。",
            romaji: "Kono netto kiji, totemo omoshiroi desu ne. 'Nihon de odoroita shuukan gosen' desu.",
            id: "Artikel internet ini menarik sekali ya. Judulnya '5 Kebiasaan Mengejutkan di Jepang'.",
            audio: "このねっときじ、とてもおもしろいですね。にほんでおどろいたしゅうかんごせん、です。"
          },
          {
            speaker: "鈴木[すずき]",
            gender: "female",
            jp: "どんな ことが 書[か]いて ありますか。",
            romaji: "Donna koto ga kaite arimasu ka.",
            id: "Tertulis hal apa saja di sana?",
            audio: "どんなことがかいてありますか。"
          },
          {
            speaker: "ビマ",
            gender: "male",
            jp: "玄関[げんかん]で 靴[くつ]を 脱[ぬ]いだ あと、つま先[さき]を 外[そと]に 向[む]けて 並[なら]べる ことです。",
            romaji: "Genkan de kutsu o nuida ato, tsumasaki o soto ni mukete naraberu koto desu.",
            id: "Setelah melepas sepatu di pintu masuk, ujung sepatu ditata menghadap ke luar.",
            audio: "げんかんでくつをぬいだあと、つまさきをそとにむけてならべることです。"
          },
          {
            speaker: "鈴木[すずき]",
            gender: "female",
            jp: "ああ、帰[かえ]る ときに はきやすいように そろえるんですね。他[ほか]には 何[なに]が ありますか。",
            romaji: "Aa, kaeru toki ni hakiyasui you ni soroeru n desu ne. Hoka ni wa nani ga arimasu ka.",
            id: "Oh iya, dirapikan supaya mudah dipakai saat pulang ya. Ada apa lagi selain itu?",
            audio: "ああ、かえるときにはきやすいようにそろえるんですね。ほかにはなにがありますか。"
          },
          {
            speaker: "ビマ",
            gender: "male",
            jp: "温泉[おんせん]では 湯船[ゆぶね]に 入[はい]る 前[まえ]に 体[からだ]を 洗[あら]う ことや、タオルを お湯[ゆ]に つけない ことも 書[か]いて ありました。",
            romaji: "Onsen de wa yubune ni hairu mae ni karada o arau koto ya, taoru o oyu ni tsukenai koto mo kaite arimashita.",
            id: "Tertulis juga soal membilas badan sebelum masuk bak onsen dan tidak mencelupkan handuk ke air rendaman.",
            audio: "おんせんではゆぶねにはいるまえにからだをあらうことや、たおるをおゆにつけないこともかいてありました。"
          },
          {
            speaker: "鈴木[すずき]",
            gender: "female",
            jp: "最初[さいしょ]は 多[おお]く 感[かん]じる かも しれませんが、知[し]って いると 気持[きも]ち よく 過[す]ごせますね。",
            romaji: "Saisho wa ooku kanjiru kamo shiremasen ga, shitte iru to kimochi yoku sugosemasu ne.",
            id: "Awalnya mungkin terasa banyak, tapi kalau tahu rasanya jauh lebih nyaman dijalani ya.",
            audio: "さいしょはおおくかんじるかもしれませんが、しっているときもちよくすごせますね。"
          }
        ]
      }
    ],
    cards: [
      {
        title: "冠婚葬祭[かんこんそうさい] マナー 早見表[はやみひょう]",
        jp: "【結婚式[けっこんしき]】白[しろ]い 服[ふく]は NG。ご 祝儀袋[しゅうぎぶくろ]に 新札[しんさつ]（同僚[どうりょう] 3万円[えん]目安[めやす]）。【お 葬式[そうしき]】黒[くろ]い 服装[ふくそう]・光[ひか]る 小物[こもの]は 外[はず]す。【お 見舞[みま]い】生花[なまばな]・長居[ながい]は 控[ひか]える。",
        romaji: "[Kekkonshiki] Shiroi fuku wa NG. Go-shuugibukuro ni shinsatsu (douryou sanman-en meyasu). [O-soushiki] Kuroi fukusou, hikaru komono wa hazusu. [O-mimai] Namabana, nagai wa hikaeru.",
        id: "[Pernikahan] Hindari baju putih. Uang baru dalam amplop goshugi (patokan rekan kerja 30.000 yen). [Duka] Baju serba hitam, lepas perhiasan berkilau. [Jenguk] Hindari bunga segar & berlama-lama.",
        audio: "けっこんしき、しろいふくはえぬじー。ごしゅうぎぶくろにしんさつ、どうりょうさんまんえんめやす。おそうしき、くろいふくそう、ひかるこものははずす。おみまい、なまばな、ながいはひかえる。"
      },
      {
        title: "ネット 記事[きじ]：電車内[でんしゃない]の マナー",
        jp: "日本[にほん]の 電車[でんしゃ]では 通話[つうわ]を せず、スマホは マナー モードに します。大[おお]きい リュックは 前[まえ]に 抱[かか]えると 周[まわ]りの 人[ひと]が 通[とお]りやすいです。優先席[ゆうせんせき]は 必要[ひつよう]な 人[ひと]へ ゆずりましょう。",
        romaji: "Nihon no densha de wa tsuuwa o sezu, sumaho wa manaa moodo ni shimasu. Ookii ryukku wa mae ni kakaeru to mawari no hito ga tooriyasui desu. Yuusenseki wa hitsuyou na hito e yuzurimashou.",
        id: "Di kereta Jepang, jangan menelepon dan aktifkan mode senyap. Menggendong ransel besar di depan memudahkan orang lain lewat. Berikan kursi prioritas kepada yang membutuhkan.",
        audio: "にほんのでんしゃではつうわをせず、すまほはまなーもーどにします。おおきいりゅっくはまえにかかえるとまわりのひとがとおりやすいです。ゆうせんせきはひつようなひとへゆずりましょう。"
      },
      {
        title: "フードコート 返却口[へんきゃくぐち]の 案内[あんない]",
        jp: "お 食事[しょくじ]が 終[お]わりましたら、トレイごと こちらへ お 返[かえ]し ください。残[のこ]った 飲[の]み 物[もの]・氷[こおり]は 左[ひだり]の 流[なが]しへ、プラスチックと 燃[も]える ごみは 分別[ぶんべつ]して お 捨[す]て ください。",
        romaji: "Oshokuji ga owarimashitara, torei goto kochira e okaeshi kudasai. Nokotta nomimono / koori wa hidari no nagashi e, purasuchikku to moeru gomi wa bunbetsu shite osute kudasai.",
        id: "Setelah selesai makan, silakan kembalikan beserta nampannya ke sini. Sisa minuman dan es dibuang ke bak kiri; plastik dan sampah terbakar dibuang terpilah.",
        audio: "おしょくじがおわりましたら、とれいごとこちらへおかえしください。のこったのみもの、こおりはひだりのながしへ、ぷらすちっくともえるごみはぶんべつしておすてください。"
      },
      {
        title: "温泉[おんせん]・銭湯[せんとう]の 基本[きほん] ルール",
        jp: "① 湯船[ゆぶね]に 入[はい]る 前[まえ]に かけ湯[ゆ]や シャワーで 体[からだ]を 洗[あら]う ② タオルと 髪[かみ]を お湯[ゆ]に つけない ③ 脱衣所[だついじょ]で スマホ 撮影[さつえい]は 絶対[ぜったい] 禁止[きんし]。",
        romaji: "1. Yubune ni hairu mae ni kakeyu ya shawaa de karada o arau. 2. Taoru to kami o oyu ni tsukenai. 3. Datsuijo de sumaho satsuei wa zettai kinshi.",
        id: "1. Bilas badan dengan gayung/shower sebelum masuk bak rendam. 2. Jangan mencelupkan handuk atau rambut ke dalam air. 3. Dilarang keras memotret dengan ponsel di ruang ganti.",
        audio: "ひとつ、ゆぶねにはいるまえにかけゆやしゃわーでからだをあらう。ふたつ、たおるとかみをおゆにつけない。みっつ、だついじょですまほさつえいはぜったいきんし。"
      }
    ],
    grammar: [
      {
        title: "〜ば いいですか（meminta saran etika yang tepat）",
        pattern: "疑問詞[ぎもんし] + 動詞[どうし] ば形[けい] + いいですか",
        explain: "Dipakai saat bingung harus memakai baju apa, membawa hadiah apa, atau berkata apa dalam situasi resmi maupun budaya baru.",
        examples: [
          {
            jp: "どんな 服[ふく]を 着[き]て 行[い]けば いいですか。",
            romaji: "Donna fuku o kite ikeba ii desu ka.",
            id: "Sebaiknya saya datang memakai pakaian seperti apa?"
          },
          {
            jp: "お 祝[いわ]いの お 金[かね]は どう 準備[じゅんび] すれば いいですか。",
            romaji: "O-iwai no okane wa dou junbi sureba ii desu ka.",
            id: "Bagaimana sebaiknya menyiapkan uang hadiahnya?"
          }
        ]
      },
      {
        title: "〜なくちゃ（kewajiban sehari-hari dalam percakapan）",
        pattern: "動詞[どうし] ない形[けい]（ない → なくちゃ）",
        explain: "Bentuk kasual sehari-hari dari `〜なければ なりません` ('harus'). Sering digunakan sesama teman atau rekan akrab.",
        examples: [
          {
            jp: "食器[しょっき]は 自分[じぶん]で 片付[かたづ]けなくちゃ。",
            romaji: "Shokki wa jibun de katazukenakucha.",
            id: "Peralatan makan harus dibereskan sendiri."
          },
          {
            jp: "銀行[ぎんこう]で 新札[しんさつ]に 換[か]えなくちゃ。",
            romaji: "Ginkou de shinsatsu ni kaenakucha.",
            id: "Harus menukar ke uang kertas baru di bank."
          }
        ]
      },
      {
        title: "〜に よって 違[ちが]います（menyatakan perbedaan antar budaya）",
        pattern: "名詞[めいし] + に よって 違[ちが]います",
        explain: "Dipakai untuk menyatakan bahwa kebiasaan, aturan, atau selera bervariasi tergantung negara, daerah, atau rumah tangga.",
        examples: [
          {
            jp: "マナーは 国[くに]に よって 違[ちが]うんですね。",
            romaji: "Manaa wa kuni ni yotte chigau n desu ne.",
            id: "Etika itu berbeda-beda tergantung negaranya ya."
          },
          {
            jp: "ご 祝儀[しゅうぎ]の 金額[きんがく]は 関係[かんけい]に よって 違[ちが]います。",
            romaji: "Go-shuugi no kingaku wa kankei ni yotte chigaimasu.",
            id: "Nominal amplop hadiah berbeda tergantung hubungan."
          }
        ]
      },
      {
        title: "〜た ほうが いいです（saran etika & larangan lembut）",
        pattern: "動詞[どうし] た形[けい]／ない形[けい] + ほうが いいです",
        explain: "Sangat berguna untuk memberi masukan sopan tentang kebiasaan yang sebaiknya dilakukan atau dihindari di Jepang.",
        examples: [
          {
            jp: "白[しろ]い ドレスは 避[さ]けた ほうが いいですよ。",
            romaji: "Shiroi doresu wa saketa hou ga ii desu yo.",
            id: "Gaun putih sebaiknya dihindari lho."
          },
          {
            jp: "病院[びょういん]では 長居[ながい] しない ほうが いいです。",
            romaji: "Byouin de wa nagai shinai hou ga ii desu.",
            id: "Di rumah sakit sebaiknya tidak menjenguk terlalu lama."
          }
        ]
      }
    ],
    tips: [
      {
        title: "Tato & Aturan Onsen Modern",
        body: "Banyak pemandian umum (`温泉[おんせん]` / `銭湯[せんとう]`) tradisional masih melarang tato, tetapi kini makin banyak fasilitas ramah wisatawan menyediakan `貸切[かしきり] 風呂[ぶろ]` (bak privat) atau memperbolehkan tato kecil ditutup stiker kedap air."
      },
      {
        title: "Mengembalikan Uang via Tray & Tidak Ada Tip",
        body: "Di restoran dan kafe Jepang, tidak ada budaya memberi tip (`チップ`). Saat membayar tunai, letakkan uang di atas nampan kecil (`コイントレー`) di depan kasir, bukan langsung di telapak tangan staf."
      },
      {
        title: "Etika Posisi Sumpit di Meja Makan",
        body: "Jangan menancapkan sumpit berdiri di atas nasi (`立[た]て箸[ばし]`) dan jangan mengoper makanan langsung dari sumpit ke sumpit (`渡[わた]し箸[ばし]`), karena keduanya menyerupai ritual pemakaman di Jepang."
      }
    ],
    quiz: [
      {
        prompt: "友[とも]だちの 結婚式[けっこんしき]で、どんな 服[ふく]を（　）いいですか。",
        audio: "ともだちのけっこんしきで、どんなふくを、なに、いいですか。",
        options: ["着[き]て 行[い]けば", "着[き]て 行[い]って", "着[き]て 行[い]った", "着[き]て 行[い]くから"],
        optionRomajis: ["kite ikeba", "kite itte", "kite itta", "kite iku kara"],
        answer: 0,
        explain: "Pola `ば形[けい] + いいですか` dipakai untuk meminta saran mengenai pakaian atau tindakan yang tepat."
      },
      {
        prompt: "音声[おんせい]を 聞[き]いて、結婚式[けっこんしき]で 避[さ]けた ほうが いい 服[ふく]の 色[いろ]を 選[えら]びましょう。",
        audio: "しろいどれすははなよめのいろなのでさけたほうがいいですよ。",
        options: ["白[しろ]", "紺[こん]", "緑[みどり]", "ピンク"],
        optionRomajis: ["Shiro", "Kon", "Midori", "Pinku"],
        answer: 0,
        explain: "Warna putih (`白[しろ]`) adalah warna gaun pengantin wanita, sehingga tamu sebaiknya menghindarinya."
      },
      {
        prompt: "日本[にほん]の フードコートで 食[た]べ 終[お]わった あと、どう しますか。",
        audio: "にほんのふーどこーとでたべおわったあと、どうしますか。",
        options: [
          "自分[じぶん]で『返却口[へんきゃくぐち]』へ 食器[しょっき]を 戻[もど]す",
          "テーブルに 置[お]いた まま 帰[かえ]る",
          "スタッフに チップを 渡[わた]す",
          "床[ゆか]の 上[うえ]に 並[なら]べる"
        ],
        optionRomajis: [
          "Jibun de henkyakuguchi e shokki o modosu",
          "Teeburu ni oita mama kaeru",
          "Sutaffu ni chippu o watasu",
          "Yuka no ue ni naraberu"
        ],
        answer: 0,
        explain: "Di food court Jepang, pengunjung mengembalikan sendiri nampan dan peralatan makan ke `返却口[へんきゃくぐち]`."
      },
      {
        prompt: "お 葬式[そうしき]や お 通夜[つや]に 行[い]く ときの 正[ただ]しい 服装[ふくそう]は どれですか。",
        audio: "おそうしきやおつやにいくときのただしいふくそうはどれですか。",
        options: [
          "黒[くろ]い スーツと 黒[くろ]い ネクタイ・靴[くつ]",
          "赤[あか]い ジャケットと 白[しろ]い 靴[くつ]",
          "派手[はで]な ハワイアン シャツ",
          "スポーツ ウェアと サンダル"
        ],
        optionRomajis: [
          "Kuroi suutsu to kuroi nekutai / kutsu",
          "Akai jaketto to shiroi kutsu",
          "Hade na hawaian shatsu",
          "Supootsu wea to sandaru"
        ],
        answer: 0,
        explain: "Saat menghadiri pemakaman atau malam duka, gunakan pakaian serba hitam dan lepaskan perhiasan berkilau."
      },
      {
        prompt: "電車[でんしゃ]の 中[なか]での マナーとして いい ものは どれですか。",
        audio: "でんしゃのなかでのまなーとしていいものはどれですか。",
        options: [
          "スマホを マナー モードに して、通話[つうわ]を 控[ひか]える",
          "スピーカーで 動画[どうが]を 大[おお]きい 音[おと]で 見[み]る",
          "大[おお]きい 声[こえ]で 長電話[ながでんわ] する",
          "優先席[ゆうせんせき]で 足[あし]を 広[ひろ]げて 寝[ね]る"
        ],
        optionRomajis: [
          "Sumaho o manaa moodo ni shite, tsuuwa o hikaeru",
          "Supiikaa de douga o ookii oto de miru",
          "Ookii koe de nagadenwa suru",
          "Yuusenseki de ashi o hirogete neru"
        ],
        answer: 0,
        explain: "Etika kereta Jepang mengharuskan penumpang memakai mode senyap dan tidak menelepon di dalam gerbong."
      },
      {
        prompt: "温泉[おんせん]の 湯船[ゆぶね]に 入[はい]る 前[まえ]に、まず 何[なに]を しますか。",
        audio: "おんせんのゆぶねにはいるまえに、まずなにをしますか。",
        options: [
          "かけ湯[ゆ]や シャワーで 体[からだ]を 洗[あら]う",
          "タオルを お湯[ゆ]の 中[なか]に 入[い]れる",
          "スマホで 脱衣所[だついじょ]の 写真[しゃしん]を 撮[と]る",
          "服[ふく]を 着[き]た まま 入[はい]る"
        ],
        optionRomajis: [
          "Kakeyu ya shawaa de karada o arau",
          "Taoru o oyu no naka ni ireru",
          "Sumaho de datsuijo no shashin o toru",
          "Fuku o kita mama hairu"
        ],
        answer: 0,
        explain: "Sebelum masuk ke bak air panas bersama, wajib membilas atau mencuci badan terlebih dahulu."
      }
    ]
  };

  /* ========================================================================
   * BAB 11: ポイント カードを 忘[わす]れて しまいました
   * Topik: Ukuran Baju & Barang Hilang · Can-do 47–50
   * ======================================================================== */
  L[11] = {
    dialogs: [
      {
        title: "着[き]て みても いいですか",
        context: "Novi berbelanja jaket di toko pakaian dalam mal dan ingin mencoba ukuran serta menanyakan pilihan warna lain.",
        note: "Untuk mencoba pakaian, gunakan `試着[しちゃく] しても いいですか` atau `着[き]て みても いいですか`. Ukuran di Jepang cenderung sedikit lebih kecil, jadi sering kali perlu naik satu ukuran.",
        lines: [
          {
            speaker: "ノヴィ",
            gender: "female",
            jp: "すみません、この ジャケットを 着[き]て みても いいですか。",
            romaji: "Sumimasen, kono jaketto o kite mite mo ii desu ka.",
            id: "Permisi, boleh saya coba jaket ini?",
            audio: "すみません、このじゃけっとをきてみてもいいですか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            jp: "はい、どうぞ！試着室[しちゃくしつ]は 奥[おく]の 右側[みぎがわ]に ございます。靴[くつ]を 脱[ぬ]いで お 入[はい]り ください。",
            romaji: "Hai, douzo! Shichakushitsu wa oku no migigawa ni gozaimasu. Kutsu o nuide ohairi kudasai.",
            id: "Ya, silakan! Ruang ganti ada di belakang sebelah kanan. Silakan lepas sepatu sebelum masuk.",
            audio: "はい、どうぞ！しちゃくしつはおくのみぎがわにございます。くつをぬいで、おはいりください。"
          },
          {
            speaker: "ノヴィ",
            gender: "female",
            jp: "ありがとうございます。……あの、M サイズは 少[すこ]し きつかったです。L サイズは ありますか。",
            romaji: "Arigatou gozaimasu. ...Ano, emu saizu wa sukoshi kitsukatta desu. Eru saizu wa arimasu ka.",
            id: "Terima kasih. ...Anu, ukuran M-nya agak sempit. Apakah ada ukuran L?",
            audio: "ありがとうございます。……あの、えむさいずはすこしきつかったです。えるさいずはありますか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            jp: "ただいま 在庫[ざいこ]を 調[しら]べますね。……はい、L サイズ、ございます。お 色[いろ]は これで よろしいですか。",
            romaji: "Tadaima zaiko o shirabemasu ne. ...Hai, eru saizu, gozaimasu. O-iro wa kore de yoroshii desu ka.",
            id: "Sebentar saya cek stoknya ya. ...Ya, ukuran L tersedia. Warnanya mau yang ini?",
            audio: "ただいまざいこをしらべますね。……はい、えるさいず、ございます。おいろはこれでよろしいですか。"
          },
          {
            speaker: "ノヴィ",
            gender: "female",
            jp: "ベージュも 見[み]て みたいです。ありますか。",
            romaji: "Beeju mo mite mitai desu. Arimasu ka.",
            id: "Saya juga mau lihat warna krem (beige). Ada?",
            audio: "べーじゅもみてみたいです。ありますか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            jp: "はい、ベージュの L サイズも お 持[も]ち しますね。ゆっくり ご覧[らん] ください。",
            romaji: "Hai, beeju no eru saizu mo omochi shimasu ne. Yukkuri goran kudasai.",
            id: "Baik, saya bawakan juga yang warna krem ukuran L. Silakan dilihat pelan-pelan.",
            audio: "はい、べーじゅのえるさいずもおもちしますね。ゆっくりごらんください。"
          }
        ]
      },
      {
        title: "ポイント アプリと セルフレジで 支払[しはら]う",
        context: "Di kasir mandiri (`セルフレジ`) toko pakaian, Rian baru sadar lupa membawa kartu poin fisik, tetapi staf mengarahkannya ke aplikasi ponsel dan pembayaran PayPay/QR.",
        note: "Bentuk `〜て しまいました` mengungkapkan penyesalan kecil atau ketidaksengajaan ('telah lupa', 'terlanjur'). Kini hampir semua ritel Jepang memakai `ポイント アプリ`, `セルフレジ`, dan `PayPay` / QR cashless.",
        lines: [
          {
            speaker: "リアン",
            gender: "male",
            jp: "あ、しまった！ポイント カードを 家[いえ]に 忘[わす]れて しまいました。",
            romaji: "A, shimatta! Pointo kaado o ie ni wasurete shimaimashita.",
            id: "Aduh, gawat! Saya lupa membawa kartu poinnya di rumah.",
            audio: "あ、しまった！ぽいんとかーどをいえにわすれてしまいました。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            jp: "大丈夫[だいじょうぶ]ですよ！公式[こうしき] アプリに ログイン すれば、スマホの バーコードで ポイントが たまります。",
            romaji: "Daijoubu desu yo! Koushiki apuri ni roguin sureba, sumaho no baakoodo de pointo ga tamarimasu.",
            id: "Tidak apa-apa kok! Kalau login ke aplikasi resmi, poin tetap bisa terkumpul lewat barcode di ponsel.",
            audio: "だいじょうぶですよ！こうしきあぷりにろぐいんすれば、すまほのばーこーどでぽいんとがたまります。"
          },
          {
            speaker: "リアン",
            gender: "male",
            jp: "そうなんですね、便利[べんり]！あちらの セルフレジを 使[つか]えば いいですか。",
            romaji: "Sou nan desu ne, benri! Achira no serufu reji o tsukaeba ii desu ka.",
            id: "Oh begitu, praktis ya! Apakah saya tinggal pakai kasir mandiri di sana?",
            audio: "そうなんですね、べんり！あちらのせるふれじをつかえばいいですか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            jp: "はい、タグを 読[よ]み 取[と]って 画面[がめん]で 支払[しはら]い 方法[ほうほう]を 選[えら]んで ください。",
            romaji: "Hai, tagu o yomitotte gamen de shiharai houhou o erande kudasai.",
            id: "Ya, pindai labelnya lalu pilih metode pembayaran di layar.",
            audio: "はい、たぐをよみとってがめんでしはらいほうほうをえらんでください。"
          },
          {
            speaker: "リアン",
            gender: "male",
            jp: "PayPay（ペイペイ）や 他[ほか]の QR コード 決済[けっさい]も 使[つか]えますか。",
            romaji: "Peipei ya hoka no QR koodo kessai mo tsukaemasu ka.",
            id: "PayPay atau pembayaran kode QR lainnya juga bisa dipakai?",
            audio: "ぺいぺいやほかのきゅーあーるこーどけっさいもつかえますか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "female",
            jp: "はい、キャッシュレス 決済[けっさい]は ほとんど 使[つか]えますよ。袋[ふくろ]が 必要[ひつよう]なら、画面[がめん]で『有料[ゆうりょう] 袋[ぶくろ]』を 選[えら]んで ください。",
            romaji: "Hai, kyasshuresu kessai wa hotondo tsukaemasu yo. Fukuro ga hitsuyou nara, gamen de 'yuuryou bukuro' o erande kudasai.",
            id: "Ya, hampir semua pembayaran non-tunai bisa. Kalau butuh kantong belanja, pilih 'kantong berbayar' di layar.",
            audio: "はい、きゃっしゅれすけっさいはほとんどつかえますよ。ふくろがひつようなら、がめんでゆうりょうぶくろをえらんでください。"
          }
        ]
      },
      {
        title: "セルフレジで クーポンと 読[よ]み 取[と]り エラー",
        context: "Saat memindai belanjaan di `セルフレジ` supermarket, Ayu tidak sengaja memindai barang dua kali dan kupon diskon 10% di aplikasinya tidak terbaca.",
        note: "Jangan panik bila salah pindai di `セルフレジ`! Tekan tombol `店員[てんいん] 呼出[よびだし]` (panggil staf) atau angkat tangan dengan santai dan jelaskan singkat masalahnya.",
        lines: [
          {
            speaker: "アユ",
            gender: "female",
            jp: "すみません、セルフレジで 間違[まちが]えて 2回[かい] ピッと して しまいました。",
            romaji: "Sumimasen, serufu reji de machigaete nikai pitto shite shimaimashita.",
            id: "Permisi, di kasir mandiri saya tidak sengaja memindai dua kali.",
            audio: "すみません、せるふれじでまちがえてにかいぴっとしてしまいました。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "すぐ 取消[とりけし] しますね。カードで 確認[かくにん] しますので、少々[しょうしょう] お 待[ま]ち ください。",
            romaji: "Sugu torikeshi shimasu ne. Kaado de kakunin shimasu node, shoushou omachi kudasai.",
            id: "Segera saya batalkan ya. Saya verifikasi dengan kartu staf dulu, mohon tunggu sebentar.",
            audio: "すぐとりけししますね。かーどでかくにんしますので、しょうしょうおまちください。"
          },
          {
            speaker: "アユ",
            gender: "female",
            jp: "あと、アプリの 10% 引[び]き クーポンも 読[よ]み 取[と]れないんです。",
            romaji: "Ato, apuri no juppaasento-biki kuupon mo yomitorenai n desu.",
            id: "Lalu kupon diskon 10% di aplikasi saya juga tidak terbaca.",
            audio: "あと、あぷりのじゅっぱーせんとびきくーぽんもよみとれないんです。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "画面[がめん]の 明[あか]るさを 最大[さいだい]に して、スキャナーから 少[すこ]し 離[はな]して かざして みて ください。",
            romaji: "Gamen no akarusa o saidai ni shite, sukyanaa kara sukoshi hanashite kazashite mite kudasai.",
            id: "Coba maksimalkan kecerahan layar, lalu agak jauhkan sedikit dari scanner.",
            audio: "がめんのあかるさをさいだいにして、すきゃなーからすこしはなしてかざしてみてください。"
          },
          {
            speaker: "アユ",
            gender: "female",
            jp: "あ、読[よ]み 取[と]れました！PayPayで 支払[しはら]って 終[お]わりですね。",
            romaji: "A, yomitoremashita! Peipei de shiharatte owari desu ne.",
            id: "Oh, sudah terbaca! Tinggal bayar dengan PayPay dan selesai ya.",
            audio: "あ、よみとれました！ぺいぺいでしはらっておわりですね。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "はい、レシートが 出[で]る のを お 忘[わす]れ なく。ありがとう ございました！",
            romaji: "Hai, reshiito ga deru no o owasure naku. Arigatou gozaimashita!",
            id: "Ya, jangan lupa ambil struknya yang keluar. Terima kasih banyak!",
            audio: "はい、れしーとがでるのをおわすれなく。ありがとうございました！"
          }
        ]
      },
      {
        title: "自転車[じてんしゃ]を 盗[ぬす]まれました",
        context: "Saat keluar dari pusat belanja, Dodi terkejut melihat sepedanya hilang dari area parkir dan meminta bantuan petugas keamanan.",
        note: "Kalimat pasif penderitaan (`盗[ぬす]まれました` = kecurian/dicuri) dipakai saat melapor barang hilang di Jepang. Selalu simpan nomor `防犯[ぼうはん] 登録[とうろく]` (registrasi anti-pencurian sepeda).",
        lines: [
          {
            speaker: "ドディ",
            gender: "male",
            jp: "すみません、大変[たいへん]なんです！駐輪場[ちゅうりんじょう]に 置[お]いて いた 自転車[じてんしゃ]を 盗[ぬす]まれました。",
            romaji: "Sumimasen, taihen nan desu! Chuurinjou ni oite ita jitensha o nusumaremashita.",
            id: "Permisi, gawat sekali! Sepeda yang saya parkir di tempat parkir dicuri.",
            audio: "すみません、たいへんなんです！ちゅうりんじょうにおいていたじてんしゃをぬすまれました。"
          },
          {
            speaker: "警備員[けいびいん]",
            gender: "male",
            jp: "それは 困[こま]りましたね。かぎは かけて いましたか。",
            romaji: "Sore wa komarimashita ne. Kagi wa kakete imashita ka.",
            id: "Wah repot sekali ya. Apakah sepedanya tadi dikunci?",
            audio: "それはこまりましたね。かぎはかけていましたか。"
          },
          {
            speaker: "ドディ",
            gender: "male",
            jp: "はい、かけた と 思[おも]うんですが……白[しろ]い 電動[でんどう] 自転車[じてんしゃ]で、前[まえ]に 黒[くろ]い かごが ついて います。",
            romaji: "Hai, kaketa to omou n desu ga... Shiroi dendou jitensha de, mae ni kuroi kago ga tsuite imasu.",
            id: "Iya, seingat saya sudah dikunci... Sepeda listrik putih dengan keranjang hitam di depan.",
            audio: "はい、かけたとおもうんですが……しろいでんどうじてんしゃで、まえにくろいかごがついています。"
          },
          {
            speaker: "警備員[けいびいん]",
            gender: "male",
            jp: "放置[ほうち] 自転車[じてんしゃ]として 移動[いどう] された 可能性[かのうせい]も あります。まず、そこの 交番[こうばん]で 届[とど]けを 出[だ]した ほうが いいです。",
            romaji: "Houchi jitensha to shite idou sareta kanousei mo arimasu. Mazu, soko no kouban de todoke o dashita hou ga ii desu.",
            id: "Ada kemungkinan juga dipindahkan sebagai sepeda parkir liar. Sebaiknya buat laporan dulu di pos polisi (koban) di sana.",
            audio: "ほうちじてんしゃとしていどうされたかのうせいもあります。まず、そこのこうばんでとどけをだしたほうがいいです。"
          },
          {
            speaker: "ドディ",
            gender: "male",
            jp: "交番[こうばん]へ 行[い]く とき、何[なに]が 必要[ひつよう]ですか。",
            romaji: "Kouban e iku toki, nani ga hitsuyou desu ka.",
            id: "Saat ke pos polisi, apa yang perlu dibawa?",
            audio: "こうばんへいくとき、なにがひつようですか。"
          },
          {
            speaker: "警備員[けいびいん]",
            gender: "male",
            jp: "在留[ざいりゅう] カードなどの 身分証[みぶんしょう]と、もし 分[わ]かれば 防犯[ぼうはん] 登録[とうろく] 番号[ばんごう]を 持[も]って 行[い]って ください。",
            romaji: "Zairyuu kaado nado no mibunshou to, moshi wakareba bouhan touroku bangou o motte itte kudasai.",
            id: "Bawa kartu identitas seperti Zairyu Card, dan kalau ingat, nomor registrasi anti-pencurian sepedanya.",
            audio: "ざいりゅうかーどなどのみぶんしょうと、もしわかればぼうはんとうろくばんごうをもっていってください。"
          }
        ]
      },
      {
        title: "トイレに 忘[わす]れたと 思[おも]います",
        context: "Mira menyadari tempat earphone nirkabelnya hilang dan melaporkannya ke meja informasi mal sambil menyebutkan ciri dan lokasi terakhir.",
        note: "Untuk melapor barang hilang, sebutkan 3 informasi inti: ① nama barang & warna/merek, ② ciri khusus, ③ perkiraan lokasi & waktu (`〜に 忘[わす]れたと 思[おも]います`).",
        lines: [
          {
            speaker: "ミラ",
            gender: "female",
            jp: "すみません、落[お]とし 物[もの]を して しまいました。こちらに 届[とど]いて いませんか。",
            romaji: "Sumimasen, otoshimono o shite shimaimashita. Kochira ni todoite imasen ka.",
            id: "Permisi, barang saya jatuh/hilang. Apakah ada yang menyerahkannya ke sini?",
            audio: "すみません、おとしものをしてしまいました。こちらにとどいていませんか。"
          },
          {
            speaker: "案内[あんない] 係[がかり]",
            gender: "female",
            jp: "どのような ものでしょうか。特徴[とくちょう]と 落[お]とした 場所[ばしょ]を 教[おし]えて ください。",
            romaji: "Dono you na mono deshou ka. Tokuchou to otoshita basho o oshiete kudasai.",
            id: "Barang seperti apa ya? Tolong beri tahu ciri-ciri dan perkiraan lokasi kehilangannya.",
            audio: "どのようなものでしょうか。とくちょうとおとしたばしょをおしえてください。"
          },
          {
            speaker: "ミラ",
            gender: "female",
            jp: "ワイヤレス イヤホンの ケースです。白[しろ]くて、黄色[きいろ]い 猫[ねこ]の キーホルダーが ついて います。",
            romaji: "Waiyaresu iyahon no keesu desu. Shirokute, kiiroi neko no kiihorudaa ga tsuite imasu.",
            id: "Casing earphone nirkabel. Warnanya putih, ada gantungan kunci kucing warna kuning.",
            audio: "わいやれすいやほんのけーすです。しろくて、きいろいねこのきーほるだーがついています。"
          },
          {
            speaker: "案内[あんない] 係[がかり]",
            gender: "female",
            jp: "どこに 忘[わす]れたと 思[おも]いますか。",
            romaji: "Doko ni wasureta to omoimasu ka.",
            id: "Kira-kira tertinggal di mana ya?",
            audio: "どこにわすれたとおもいますか。"
          },
          {
            speaker: "ミラ",
            gender: "female",
            jp: "30分[ぷん]ぐらい 前[まえ]に、3階[かい]の トイレに 忘[わす]れたと 思[おも]います。",
            romaji: "Sanjuppun gurai mae ni, sangai no toire ni wasureta to omoimasu.",
            id: "Sekitar 30 menit lalu, sepertinya tertinggal di toilet lantai 3.",
            audio: "さんじゅっぷんぐらいまえに、さんがいのといれにわすれたとおもいます。"
          },
          {
            speaker: "案内[あんない] 係[がかり]",
            gender: "female",
            jp: "今[いま] 確認[かくにん] いたしますね。……あ、こちらに 届[とど]いて おります！ご 本人[ほんにん] 確認[かくにん]を お 願[ねが]い します。",
            romaji: "Ima kakunin itashimasu ne. ...A, kochira ni todoite orimasu! Go-honnin kakunin o onegai shimasu.",
            id: "Saya cek sekarang ya. ...Ah, barangnya sudah sampai di sini! Mohon verifikasi identitasnya.",
            audio: "いまかくにんいたしますね。……あ、こちらにとどいております！ごほんにんかくにんをおねがいします。"
          }
        ]
      },
      {
        title: "店内[てんない] 放送[ほうそう]を 聞[き]いて 理解[りかい] する",
        context: "Saat berbelanja, Novi dan Rian mendengar pengumuman pengeras suara di mal tentang dompet kartu yang ditemukan, jam tutup, dan pembayaran parkir QR.",
        note: "Pengumuman di mal menggunakan bahasa sangat sopan (`お 呼[よ]び 出[だ]しを 申[もう]し 上[あ]げます`, `お 預[あず]かり して おります`). Tangkap kata kunci seperti warna barang, lantai, dan nama.",
        lines: [
          {
            speaker: "館内[かんない] 放送[ほうそう]",
            gender: "female",
            jp: "お 客様[きゃくさま]の お 呼[よ]び 出[だ]しを 申[もう]し 上[あ]げます。1階[かい] インフォメーションに 黒[くろ]い カード ケースの 落[お]とし 物[もの]が 届[とど]いて おります。",
            romaji: "Okyakusama no oyobidashi o moushiagemasu. Ikkai infomeeshon ni kuroi kaado keesu no otoshimono ga todoite orimasu.",
            id: "Panggilan untuk pengunjung. Sebuah tempat kartu hitam temuan telah diserahkan ke meja informasi lantai 1.",
            audio: "おきゃくさまのおよびだしをもうしあげます。いっかいいんふぉめーしょんにくろいかーどけーすのおとしものがとどいております。"
          },
          {
            speaker: "ノヴィ",
            gender: "female",
            jp: "あ、黒[くろ]い カード ケースって……リアンさんのと 違[ちが]いますか。",
            romaji: "A, kuroi kaado keesu tte... Rian-san no to chigaimasu ka.",
            id: "Eh, tempat kartu hitam... bukan punya Rian ya?",
            audio: "あ、くろいかーどけーすって……りあんさんのとちがいませんか。"
          },
          {
            speaker: "リアン",
            gender: "male",
            jp: "えっ、ちょっと 待[ま]って。……あ、かばんに ありました！よかったあ。",
            romaji: "E, chotto matte. ...A, kaban ni arimashita! Yokatta aa.",
            id: "Eh, tunggu sebentar. ...Oh, masih ada di dalam tas! Syukurlah.",
            audio: "えっ、ちょっとまって。……あ、かばんにありました！よかったあ。"
          },
          {
            speaker: "館内[かんない] 放送[ほうそう]",
            gender: "female",
            jp: "また、本日[ほんじつ]の 営業[えいぎょう]は 午後[ごご] 9時[くじ]までで ございます。駐車場[ちゅうしゃじょう]の 割引[わりびき]は、レシートの QR コードで 事前[じぜん] 精算[せいさん]を お 願[ねが]い します。",
            romaji: "Mata, honjitsu no eigyou wa gogo kuji made de gozaimasu. Chuushajou no waribiki wa, reshiito no QR koodo de jizen seisan o onegai shimasu.",
            id: "Selain itu, jam operasional hari ini sampai pukul 21.00. Untuk diskon parkir, mohon selesaikan pembayaran awal dengan kode QR di struk.",
            audio: "また、ほんじつのえいぎょうはごごくじまででございます。ちゅうしゃじょうのわりびきは、れしーとのきゅーあーるこーどでじぜんせいさんをおねがいします。"
          },
          {
            speaker: "ノヴィ",
            gender: "female",
            jp: "あ、駐車場[ちゅうしゃじょう]の QR 割引[わりびき]、レシートを なくさないように しないと。",
            romaji: "A, chuushajou no QR waribiki, reshiito o nakusanai you ni shinai to.",
            id: "Oh iya, diskon parkir QR-nya, jangan sampai struknya hilang.",
            audio: "あ、ちゅうしゃじょうのきゅーあーるわりびき、れしーとをなくさないようにしないと。"
          },
          {
            speaker: "リアン",
            gender: "male",
            jp: "もう すぐ 8時半[はちじはん]ですね。最後[さいご]に 食品[しょくひん] 売[う]り 場[ば]へ 行[い]って 帰[かえ]りましょう。",
            romaji: "Mou sugu hachiji-han desu ne. Saigo ni shokuhin uriba e itte kaerimashou.",
            id: "Sudah hampir jam 20.30 ya. Terakhir kita mampir ke bagian makanan lalu pulang yuk.",
            audio: "もうすぐはちじはんですね。さいごにしょくひんうりばへいってかえりましょう。"
          }
        ]
      }
    ],
    cards: [
      {
        title: "セルフレジ 操作[そうさ] ガイド",
        jp: "① 会員[かいいん] アプリの バーコードを スキャン ② 商品[しょうひん] タグを 読[よ]み 取[と]る ③ 袋[ふくろ]の 有無[うむ]を 選択[せんたく] ④ 支払[しはら]い（PayPay・QR・カード・電子[でんし] マネー・現金[げんきん]）⑤ レシートと 商品[しょうひん]を 取[と]る。",
        romaji: "1. Kaiin apuri no baakoodo o sukyan. 2. Shouhin tagu o yomitoru. 3. Fukuro no umu o sentaku. 4. Shiharai (PayPay, QR, kaado, denshi manee, genkin). 5. Reshiito to shouhin o toru.",
        id: "1. Pindai barcode aplikasi member. 2. Pindai tag barang. 3. Pilih perlu kantong atau tidak. 4. Bayar (PayPay, QR, kartu, e-money, tunai). 5. Ambil struk dan barang.",
        audio: "ひとつ、かいいんあぷりのばーこーどをすきゃん。ふたつ、しょうひんたぐをよみとる。みっつ、ふくろのうむをせんたく。よっつ、しはらい、ぺいぺい、きゅーあーる、かーど、でんしまねー、げんきん。いつつ、れしーととしょうひんをとる。"
      },
      {
        title: "落[お]とし 物[もの] メモ（受付[うけつけ]で 見[み]せる 用[よう]）",
        jp: "【品物[しなもの]】ワイヤレス イヤホンの ケース 【色[いろ]・特徴[とくちょう]】白[しろ]・黄色[きいろ]い 猫[ねこ]の キーホルダー 【時間[じかん]】14時[じ] 30分[ぷん]ごろ 【場所[ばしょ]】3階[かい] 女性[じょせい] トイレ 【連絡先[れんらくさき]】090-xxxx-xxxx",
        romaji: "[Shinamono] Waiyaresu iyahon no keesu [Iro / Tokuchou] Shiro / kiiroi neko no kiihorudaa [Jikan] Juuyoji sanjuppun goro [Basho] Sangai josei toire [Renrakusaki] 090-xxxx-xxxx.",
        id: "[Barang] Casing earphone nirkabel [Warna/Ciri] Putih, gantungan kunci kucing kuning [Waktu] Sekitar 14.30 [Lokasi] Toilet wanita lantai 3 [Kontak] Nomor telepon.",
        audio: "しなもの、わいやれすいやほんのけーす。いろ、とくちょう、しろ、きいろいねこのきーほるだー。じかん、じゅうよじさんじゅっぷんごろ。ばしょ、さんがいじょせいといれ。"
      },
      {
        title: "衣料品店[いりょうひんてん] 試着室[しちゃくしつ]の サイン",
        jp: "・一度[いちど]に お 持[も]ち 込[こ]み いただける のは 3点[てん]までです ・靴[くつ]を 脱[ぬ]いで ご 利用[りよう] ください ・フェイス カバーを ご 使用[しよう] ください ・他[ほか]の サイズは お 気軽[きがる]に スタッフへ。",
        romaji: "- Ichido ni omochikomi itadakeru no wa santen made desu - Kutsu o nuide go-riyou kudasai - Feisu kabaa o go-shiyou kudasai - Hoka no saizu wa okigaru ni sutaffu e.",
        id: "- Maksimal 3 potong barang sekaligus - Lepas sepatu sebelum masuk - Gunakan penutup wajah (face cover) saat mencoba atasan - Minta ukuran lain kepada staf.",
        audio: "いちどにおもちこみいただけるのはさんてんまでです。くつをぬいでごりようください。ふぇいすかばーをごしようください。ほかのさいずはおきがるにすたっふへ。"
      },
      {
        title: "店内[てんない] 放送[ほうそう]：営業時間[えいぎょうじかん]と QR 駐車[ちゅうしゃ] 精算[せいさん]",
        jp: "本日[ほんじつ]も さくら モールを ご 利用[りよう] いただき ありがとう ございます。21時[じ]を もちまして 閉店[へいてん]と させて いただきます。お 車[くるま]の お 客様[きゃくさま]は レシートの QR コードで 精算[せいさん]を お 願[ねが]い いたします。",
        romaji: "Honjitsu mo Sakura Mooru o go-riyou itadaki arigatou gozaimasu. Nijuuichiji o mochimashite heiten to sasete itadakimasu. O-kuruma no okyakusama wa reshiito no QR koodo de seisan o onegai itashimasu.",
        id: "Terima kasih telah mengunjungi Sakura Mall hari ini. Kami akan tutup pada pukul 21.00. Pengunjung yang membawa mobil dimohon menyelesaikan pembayaran parkir dengan kode QR pada struk.",
        audio: "ほんじつもさくらもーるをごりよういただきありがとうございます。にじゅういちじをもちましてへいてんとさせていただきます。おくるまのおきゃくさまはれしーとのきゅーあーるこーどでせいさんをおねがいいたします。"
      }
    ],
    grammar: [
      {
        title: "〜て しまいました（ketidaksengajaan & penyesalan）",
        pattern: "動詞[どうし] て形[けい] + しまいました",
        explain: "Dipakai saat sesuatu terjadi tanpa disengaja atau membuat kita menyesal/repot (lupa kartu poin, salah memindai, barang jatuh).",
        examples: [
          {
            jp: "ポイント カードを 忘[わす]れて しまいました。",
            romaji: "Pointo kaado o wasurete shimaimashita.",
            id: "Saya lupa membawa kartu poinnya."
          },
          {
            jp: "間違[まちが]えて 2回[かい] ピッと して しまいました。",
            romaji: "Machigaete nikai pitto shite shimaimashita.",
            id: "Saya tidak sengaja memindainya dua kali."
          }
        ]
      },
      {
        title: "〜て みても いいですか（meminta izin mencoba）",
        pattern: "動詞[どうし] て形[けい] + みても いいですか",
        explain: "Menggabungkan `〜て みる` (mencoba) dan `〜ても いいですか` (bolehkah), sangat pas untuk mencoba pakaian, sepatu, atau sampel.",
        examples: [
          {
            jp: "この ジャケットを 着[き]て みても いいですか。",
            romaji: "Kono jaketto o kite mite mo ii desu ka.",
            id: "Boleh saya coba pakai jaket ini?"
          },
          {
            jp: "その 靴[くつ]を はいて みても いいですか。",
            romaji: "Sono kutsu o haite mite mo ii desu ka.",
            id: "Boleh saya coba pakai sepatu itu?"
          }
        ]
      },
      {
        title: "受身形[うけみけい]：〜を 盗[ぬす]まれました（pasif kerugian）",
        pattern: "被害[ひがい]を 受[う]けた もの + を + 動詞[どうし] 受身[うけみ] た形[けい]",
        explain: "Saat seseorang dirugikan oleh tindakan orang lain seperti sepeda dicuri, dompet dicopet, atau kaki terinjak, bahasa Jepang menggunakan bentuk pasif.",
        examples: [
          {
            jp: "駐輪場[ちゅうりんじょう]で 自転車[じてんしゃ]を 盗[ぬす]まれました。",
            romaji: "Chuurinjou de jitensha o nusumaremashita.",
            id: "Sepeda saya dicuri di area parkir."
          },
          {
            jp: "電車[でんしゃ]の 中[なか]で 足[あし]を ふまれました。",
            romaji: "Densha no naka de ashi o fumaremashita.",
            id: "Kaki saya terinjak di dalam kereta."
          }
        ]
      },
      {
        title: "〜に 忘[わす]れたと 思[おも]います（dugaan lokasi barang）",
        pattern: "場所[ばしょ] + に 忘[わす]れた／落[お]とした + と 思[おも]います",
        explain: "Dipakai saat melapor kehilangan barang ke meja informasi atau pos polisi untuk memperkirakan tempat kejadian secara sopan.",
        examples: [
          {
            jp: "3階[かい]の トイレに 忘[わす]れたと 思[おも]います。",
            romaji: "Sangai no toire ni wasureta to omoimasu.",
            id: "Saya rasa tertinggal di toilet lantai 3."
          },
          {
            jp: "フードコートで 落[お]としたと 思[おも]います。",
            romaji: "Fuudokooto de otoshita to omoimasu.",
            id: "Sepertinya jatuh di food court."
          }
        ]
      }
    ],
    tips: [
      {
        title: "Era `ポイント アプリ` & `セルフレジ` 2025–2026",
        body: "Di toko pakaian, drugstore, dan supermarket Jepang, kartu poin fisik makin banyak digantikan `ポイント アプリ`. Pembayaran di `セルフレジ` mendukung hampir semua QR cashless seperti `PayPay`, `楽天[らくてん]ペイ`, dan `d払[ばら]い`. Naikkan kecerahan layar ponsel jika barcode gagal dipindai!"
      },
      {
        title: "Kapan Perlu Struk (`レシート`)?",
        body: "Di Jepang, struk sangat penting untuk ① pengembalian atau tukar ukuran baju (`交換[こうかん]・返品[へんぴん]`, biasanya dalam 7–30 hari dengan tag masih terpasang), ② klaim diskon parkir QR di mal, dan ③ pembuktian jika terjadi salah hitung di `セルフレジ`."
      },
      {
        title: "Pentingnya `防犯[ぼうはん] 登録[とうろく]` untuk Sepeda",
        body: "Jika membeli sepeda di Jepang (termasuk sepeda bekas), wajib mendaftarkan `防犯[ぼうはん] 登録[とうろく]` (sekitar 600–800 yen). Jika sepeda hilang, nomor stiker inilah yang membantu polisi (`交番[こうばん]`) melacak dan mengembalikannya."
      }
    ],
    quiz: [
      {
        prompt: "あ、しまった！ポイント カードを 家[いえ]に（　）。",
        audio: "あ、しまった！ぽいんとかーどをいえに、なに。",
        options: [
          "忘[わす]れて しまいました",
          "忘[わす]れて おきました",
          "忘[わす]れて みました",
          "忘[わす]れて あります"
        ],
        optionRomajis: [
          "wasurete shimaimashita",
          "wasurete okimashita",
          "wasurete mimashita",
          "wasurete arimasu"
        ],
        answer: 0,
        explain: "Pola `〜て しまいました` tepat untuk menyatakan ketidaksengajaan atau penyesalan karena lupa."
      },
      {
        prompt: "音声[おんせい]を 聞[き]いて、ミラさんの 落[お]とし 物[もの]は どれですか。",
        audio: "わいやれすいやほんのけーすです。しろくて、きいろいねこのきーほるだーがついています。",
        options: [
          "白[しろ]い イヤホン ケース（黄色[きいろ]い 猫[ねこ]の キーホルダー）",
          "黒[くろ]い おりたたみ 傘[かさ]",
          "赤[あか]い カード ケース",
          "青[あお]い スマートフォン"
        ],
        optionRomajis: [
          "Shiroi iyahon keesu (kiiroi neko no kiihorudaa)",
          "Kuroi oritatami kasa",
          "Akai kaado keesu",
          "Aoi sumaatofon"
        ],
        answer: 0,
        explain: "Audio menyebut casing earphone nirkabel putih dengan gantungan kunci kucing warna kuning."
      },
      {
        prompt: "セルフレジで アプリの クーポンが 読[よ]み 取[と]れない とき、まず どう しますか。",
        audio: "せるふれじであぷりのくーぽんがよみとれないとき、まずどうしますか。",
        options: [
          "画面[がめん]を 明[あか]るく して、少[すこ]し 離[はな]して かざす",
          "商品[しょうひん]を 払[はら]わずに 持[も]って 帰[かえ]る",
          "スマホの 電源[でんげん]を 切[き]る",
          "スキャナーを 強[つよ]く たたく"
        ],
        optionRomajis: [
          "Gamen o akaruku shite, sukoshi hanashite kazasu",
          "Shouhin o harawazu ni motte kaeru",
          "Sumaho no dengen o kiru",
          "Sukyanaa o tsuyoku tataku"
        ],
        answer: 0,
        explain: "Jika barcode layar gagal terpindai, maksimalkan kecerahan layar dan atur jarak dengan scanner."
      },
      {
        prompt: "駐輪場[ちゅうりんじょう]で 自転車[じてんしゃ]を（　）。",
        audio: "ちゅうりんじょうでじてんしゃを、なに。",
        options: ["盗[ぬす]まれました", "盗[ぬす]みました", "盗[ぬす]んで おきました", "盗[ぬす]みながら"],
        optionRomajis: ["nusumaremashita", "nusumimashita", "nusunde okimashita", "nusuminagara"],
        answer: 0,
        explain: "Bentuk pasif `盗[ぬす]まれました` berarti 'sepeda saya dicuri (oleh orang lain)'."
      },
      {
        prompt: "試着室[しちゃくしつ]に 入[はい]って、トップスを 試着[しちゃく] する ときの マナーは どれですか。",
        audio: "しちゃくしつにはいって、とっぷすをしちゃくするときのまなーはどれですか。",
        options: [
          "靴[くつ]を 脱[ぬ]いで、フェイス カバーを 使[つか]う",
          "靴[くつ]の まま 中[なか]に 入[はい]る",
          "タグを 全部[ぜんぶ] はさみで 切[き]る",
          "飲[の]み 物[もの]を 飲[の]みながら 着[き]る"
        ],
        optionRomajis: [
          "Kutsu o nuide, feisu kabaa o tsukau",
          "Kutsu no mama naka ni hairu",
          "Tagu o zenbu hasami de kiru",
          "Nomimono o nominagara kiru"
        ],
        answer: 0,
        explain: "Di ruang ganti toko pakaian Jepang, sepatu harus dilepas dan atasan dicoba memakai face cover agar tidak kotor."
      },
      {
        prompt: "ポイント カードを 忘[わす]れた とき、最近[さいきん]の お 店[みせ]では どう しますか。",
        audio: "ぽいんとかーどをわすれたとき、さいきんのおみせではどうしますか。",
        options: [
          "公式[こうしき] アプリの バーコードを 見[み]せて ためる",
          "買[か]い 物[もの]を 絶対[ぜったい]に あきらめる",
          "友[とも]だちの 家[いえ]へ 急[いそ]いで 走[はし]る",
          "セルフレジに 紙[かみ]の メモを 貼[は]る"
        ],
        optionRomajis: [
          "Koushiki apuri no baakoodo o misete tameru",
          "Kaimono o zettai ni akirameru",
          "Tomodachi no ie e isoide hashiru",
          "Serufu reji ni kami no memo o haru"
        ],
        answer: 0,
        explain: "Sebagian besar toko modern di Jepang menyediakan `ポイント アプリ` agar poin tetap masuk tanpa kartu fisik."
      }
    ]
  };

  /* ========================================================================
   * BAB 12: この 掃除機[そうじき]は 軽[かる]くて 動[うご]かしやすいですよ
   * Topik: Elektronik & Aplikasi Bekas · Can-do 51–54
   * ======================================================================== */
  L[12] = {
    dialogs: [
      {
        title: "どこで 買[か]ったら いいですか",
        context: "Tio baru pindah apartemen dan berkonsultasi dengan rekannya, Kato, mengenai di mana sebaiknya membeli penyedot debu dan penanak nasi.",
        note: "Saat bingung memilih toko atau jenis barang, gunakan `どこで 買[か]ったら いいですか` (sebaiknya beli di mana?) atau `新品[しんぴん]と 中古[ちゅうこ]、どっちが いいですか`.",
        lines: [
          {
            speaker: "ティオ",
            gender: "male",
            jp: "加藤[かとう]さん、掃除機[そうじき]を 買[か]いたいんですが、どこで 買[か]ったら いいですか。",
            romaji: "Katou-san, soujiki o kaitai n desu ga, doko de kattara ii desu ka.",
            id: "Pak Kato, saya mau beli penyedot debu, sebaiknya beli di mana ya?",
            audio: "かとうさん、そうじきをかいたいんですが、どこでかったらいいですか。"
          },
          {
            speaker: "加藤[かとう]",
            gender: "female",
            jp: "新品[しんぴん]が よければ、家電[かでん] 量販店[りょうはんてん]が いいですよ。実際[じっさい]に 持[も]って 重[おも]さを 試[ため]せますから。",
            romaji: "Shinpin ga yokereba, kaden ryouhanten ga ii desu yo. Jissai ni motte omosa o tamesemasu kara.",
            id: "Kalau mau yang baru, toko elektronik besar itu bagus. Soalnya bisa dipegang langsung untuk coba beratnya.",
            audio: "しんぴんがよければ、かでんりょうはんてんがいいですよ。じっさいにもっておもさをためせますから。"
          },
          {
            speaker: "ティオ",
            gender: "male",
            jp: "安[やす]く 買[か]いたい ときは どう ですか。",
            romaji: "Yasuku kaitai toki wa dou desu ka.",
            id: "Kalau mau beli yang lebih murah bagaimana?",
            audio: "やすくかいたいときはどうですか。"
          },
          {
            speaker: "加藤[かとう]",
            gender: "female",
            jp: "フリマ アプリや リサイクル ショップも 人気[にんき]ですね。1年[ねん]だけ 使[つか]う なら 中古[ちゅうこ]も いいと 思[おも]います。",
            romaji: "Furima apuri ya risaikuru shoppu mo ninki desu ne. Ichinen dake tsukau nara chuuko mo ii to omoimasu.",
            id: "Aplikasi pasar barang bekas (flea market) dan toko barang bekas juga populer. Kalau hanya dipakai setahun, barang bekas juga oke.",
            audio: "ふりまあぷりやりさいくるしょっぷもにんきですね。いちねんだけつかうならちゅうこもいいとおもいます。"
          },
          {
            speaker: "ティオ",
            gender: "male",
            jp: "フリマ アプリは 安全[あんぜん]ですか。",
            romaji: "Furima apuri wa anzen desu ka.",
            id: "Apakah aplikasi barang bekas itu aman?",
            audio: "ふりまあぷりはあんぜんですか。"
          },
          {
            speaker: "加藤[かとう]",
            gender: "female",
            jp: "出品者[しゅっぴんしゃ]の 評価[ひょうか]と 写真[しゃしん]を よく 確認[かくにん] すれば 安心[あんしん]ですよ。あと『送料[そうりょう] 込[こ]み』か どうかも 見[み]て ください。",
            romaji: "Shuppinsha no hyouka to shashin o yoku kakunin sureba anshin desu yo. Ato 'souryou-komi' ka douka mo mite kudasai.",
            id: "Aman kok kalau dicek baik-baik rating penjual dan fotonya. Jangan lupa lihat juga apakah sudah 'termasuk ongkos kirim'.",
            audio: "しゅっぴんしゃのひょうかとしゃしんをよくかくにんすればあんしんですよ。あと、そうりょうこみかどうかもみてください。"
          }
        ]
      },
      {
        title: "フリマ アプリで 電気[でんき] 製品[せいひん]を 探[さが]す",
        context: "Wira dan Putri mengecek aplikasi `フリマ アプリ` (flea market app) untuk mencari microwave bekas yang bersih dan bergaransi fungsi.",
        note: "Istilah penting di `フリマ アプリ`: `美品[びひん]` (bekas kondisi sangat mulus), `送料[そうりょう] 込[こ]み` (termasuk ongkir), `即購入[そくこうにゅう] 可[か]` (boleh langsung beli tanpa komentar), dan `動作[どうさ] 確認[かくにん] 済[ず]み` (sudah dites menyala).",
        lines: [
          {
            speaker: "ウィラ",
            gender: "male",
            jp: "プトリさん、フリマ アプリで いい 電子[でんし] レンジを 見[み]つけましたよ。6,500円[えん]です！",
            romaji: "Putori-san, furima apuri de ii denshi renji o mitsukemashita yo. Rokusen gohyaku-en desu!",
            id: "Putri, saya menemukan microwave bagus di aplikasi flea market lho. Harganya 6.500 yen!",
            audio: "ぷとりさん、ふりまあぷりでいいでんしれんじをみつけましたよ。ろくせんごひゃくえんです！"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "わあ、安[やす]いですね！状態[じょうたい]は どう ですか。",
            romaji: "Waa, yasui desu ne! Joutai wa dou desu ka.",
            id: "Wah, murah ya! Kondisinya bagaimana?",
            audio: "わあ、やすいですね！じょうたいはどうですか。"
          },
          {
            speaker: "ウィラ",
            gender: "male",
            jp: "『目立[めだ]った 傷[きず]や 汚[よご]れ なし』『動作[どうさ] 確認[かくにん] 済[ず]み』って 書[か]いて あります。",
            romaji: "'Medatta kizu ya yogore nashi' 'Dousa kakunin-zumi' tte kaite arimasu.",
            id: "Tertulis 'tidak ada goresan atau kotoran mencolok' dan 'fungsi sudah dicek'.",
            audio: "めだったきずやよごれなし、どうさかくにんずみ、ってかいてあります。"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "送料[そうりょう] 込[こ]み ですか。着払[ちゃくばら]い だと 高[たか]く なりますよ。",
            romaji: "Souryou-komi desu ka. Chakubarai da to takaku narimasu yo.",
            id: "Sudah termasuk ongkos kirim? Kalau bayar di tujuan (chakubarai) bisa jadi mahal lho.",
            audio: "そうりょうこみですか。ちゃくばらいだとたかくなりますよ。"
          },
          {
            speaker: "ウィラ",
            gender: "male",
            jp: "はい、送料[そうりょう] 込[こ]み です。出品者[しゅっぴんしゃ]の 評価[ひょうか]も 5点[てん] 満点[まんてん]の うち 4.9 あります！",
            romaji: "Hai, souryou-komi desu. Shuppinsha no hyouka mo goten manten no uchi yonten kyuu arimasu!",
            id: "Iya, termasuk ongkos kirim. Rating penjualnya juga 4,9 dari skala 5!",
            audio: "はい、そうりょうこみです。しゅっぴんしゃのひょうかもごてんまんてんのうちよんてんきゅうあります！"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "いいですね！『製造年[せいぞうねん]』と『説明書[せつめいしょ]が ある か』も 念[ねん]のため コメントで 聞[き]いて みて ください。",
            romaji: "Ii desu ne! 'Seizounen' to 'setsumeisho ga aru ka' mo nen no tame komento de kiite mite kudasai.",
            id: "Bagus! Demi aman, coba tanyakan lewat komentar 'tahun produksi' dan 'apakah buku manualnya ada'.",
            audio: "いいですね！せいぞうねんと、せつめいしょがあるかも、ねんのためこめんとできいてみてください。"
          }
        ]
      },
      {
        title: "商品[しょうひん]の 比較表[ひかくひょう]と ネット 口[くち]コミを 見[み]る",
        context: "Di toko elektronik besar, Santi dan Yudi membandingkan 3 model penyedot debu nirkabel lewat tabel spesifikasi dan membaca ulasan pembeli di ponsel.",
        note: "Akhiran `〜やすい` (mudah untuk...) dan `〜にくい` (sulit untuk...) sering dipakai untuk menilai keunggulan produk elektronik: `動[うご]かしやすい` (mudah digerakkan), `壊[こわ]れにくい` (awet/tidak gampang rusak).",
        lines: [
          {
            speaker: "サンティ",
            gender: "female",
            jp: "この 比較表[ひかくひょう]、見[み]やすいですね！A モデルは 1.2キロ[きろ]で 軽[かる]いですが、充電[じゅうでん] 時間[じかん]が 少[すこ]し 長[なが]いです。",
            romaji: "Kono hikakuhyou, miyasui desu ne! Ee moderu wa itten ni kiro de karui desu ga, juuden jikan ga sukoshi nagai desu.",
            id: "Tabel perbandingan ini mudah dibaca ya! Model A beratnya 1,2 kg dan ringan, tapi waktu ngecasnya agak lama.",
            audio: "このひかくひょう、みやすいですね！えーもでるはいってんにきろでかるいですが、じゅうでんじかんがすこしながいです。"
          },
          {
            speaker: "ユディ",
            gender: "male",
            jp: "B モデルは どう ですか。値段[ねだん]は 24,800円[えん]で、連続[れんぞく] 使用[しよう]が 45分[ぷん] できますよ。",
            romaji: "Bii moderu wa dou desu ka. Nedan wa niman yonsen happyaku-en de, renzoku shiyou ga yonjuugofun dekimasu yo.",
            id: "Bagaimana dengan Model B? Harganya 24.800 yen dan bisa dipakai terus-menerus 45 menit.",
            audio: "びーもでるはどうですか。ねだんはにまんよんせんはっぴゃくえんで、れんぞくしようがよんじゅうごふんできますよ。"
          },
          {
            speaker: "サンティ",
            gender: "female",
            jp: "ネットの 口[くち]コミを 調[しら]べて みましょう。……ああ、『音[おと]が 静[しず]かで 夜[よる]も 使[つか]いやすい』って 高評価[こうひょうか] です！",
            romaji: "Netto no kuchikomi o shirabete mimashou. ...Aa, 'oto ga shizuka de yoru mo tsukaiyasui' tte kouhyouka desu!",
            id: "Coba kita cek ulasan online-nya. ...Oh, dapat rating tinggi karena 'suaranya senyap jadi nyaman dipakai malam hari'!",
            audio: "ねっとのくちこみをしらべてみましょう。……ああ、おとがしずかでよるもつかいやすい、ってこうひょうかです！"
          },
          {
            speaker: "ユディ",
            gender: "male",
            jp: "悪[わる]い 口[くち]コミも ありますか。",
            romaji: "Warui kuchikomi mo arimasu ka.",
            id: "Ada ulasan negatifnya juga?",
            audio: "わるいくちこみもありますか。"
          },
          {
            speaker: "サンティ",
            gender: "female",
            jp: "『ゴミを 捨[す]てる ときに 少[すこ]し 手間[てま]が かかる』と 書[か]いて ありますね。でも、省[しょう]エネ 性能[せいのう]は 一番[いちばん] いいです。",
            romaji: "'Gomi o suteru toki ni sukoshi tema ga kakaru' to kaite arimasu ne. Demo, shouene seinou wa ichiban ii desu.",
            id: "Tertulis 'agak repot sedikit waktu membuang debu'. Tapi efisiensi listriknya yang paling bagus.",
            audio: "ごみをすてるときにすこしてまがかかる、とかいてありますね。でも、しょうえねせいのうはいちばんいいです。"
          },
          {
            speaker: "ユディ",
            gender: "male",
            jp: "じゃあ、店員[てんいん]さんに B モデルの ゴミ捨[す]てを 見[み]せて もらいましょう。",
            romaji: "Jaa, ten-in-san ni bii moderu no gomisute o misete moraimashou.",
            id: "Kalau begitu, kita minta staf memperlihatkan cara buang debu Model B yuk.",
            audio: "じゃあ、てんいんさんにびーもでるのごみすてをみせてもらいましょう。"
          }
        ]
      },
      {
        title: "この 掃除機[そうじき]は 軽[かる]くて 動[うご]かしやすいですよ",
        context: "Staf toko elektronik menjelaskan keunggulan produk pilihan Santi beserta garansi perbaikan dan layanan antar gratis.",
        note: "Saat menanyakan spesifikasi atau garansi (`保証[ほしょう]`), gunakan pertanyaan pendek yang jelas: `保証[ほしょう]は 何年[なんねん]ですか` dan `水洗[みずあら]い できますか`.",
        lines: [
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "いらっしゃいませ。何[なに]か お 探[さが]し ですか。",
            romaji: "Irasshaimase. Nani ka osagashi desu ka.",
            id: "Selamat datang. Sedang mencari barang apa?",
            audio: "いらっしゃいませ。なにかおさがしですか。"
          },
          {
            speaker: "サンティ",
            gender: "female",
            jp: "この B モデルの 掃除機[そうじき]、実際[じっさい]に 持[も]って みても いいですか。",
            romaji: "Kono bii moderu no soujiki, jissai ni motte mite mo ii desu ka.",
            id: "Penyedot debu Model B ini boleh saya coba pegang langsung?",
            audio: "このびーもでるのそうじき、じっさいにもってみてもいいですか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "はい、どうぞ！この 掃除機[そうじき]は 軽[かる]くて 動[うご]かしやすいですよ。角[かど]の ゴミも 吸[す]いやすいです。",
            romaji: "Hai, douzo! Kono soujiki wa karukute ugokashiyasui desu yo. Kado no gomi mo suiyasui desu.",
            id: "Ya, silakan! Penyedot debu ini ringan dan mudah digerakkan. Debu di sudut pun gampang terisap.",
            audio: "はい、どうぞ！このそうじきはかるくてうごかしやすいですよ。かどのごみもすいやすいです。"
          },
          {
            speaker: "サンティ",
            gender: "female",
            jp: "本当[ほんとう]ですね！フィルターは 水洗[みずあら]い できますか。",
            romaji: "Hontou desu ne! Firutaa wa mizuarai dekimasu ka.",
            id: "Betul juga ya! Apakah filternya bisa dicuci dengan air?",
            audio: "ほんとうですね！ふぃるたーはみずあらいできますか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "はい、外[はず]して 簡単[かんたん]に 洗[あら]えます。メーカー 保証[ほしょう]は 1年[ねん]ですが、5% 分[ぶん]の ポイントで 3年[ねん] 延長[えんちょう]も できます。",
            romaji: "Hai, hazushite kantan ni araemasu. Meekaa hoshou wa ichinen desu ga, gopaasento-bun no pointo de sannen enchou mo dekimasu.",
            id: "Ya, bisa dilepas dan dicuci dengan mudah. Garansi pabrik 1 tahun, tapi dengan 5% poin bisa diperpanjang jadi 3 tahun.",
            audio: "はい、はずしてかんたんにあらえます。めーかーほしょうはいちねんですが、ごぱーせんとぶんのぽいんとでさんねんえんちょうもできます。"
          },
          {
            speaker: "サンティ",
            gender: "female",
            jp: "安心[あんしん]ですね！配送料[はいそうりょう]は 無料[むりょう]ですか。",
            romaji: "Anshin desu ne! Haisouryou wa muryou desu ka.",
            id: "Menenangkan ya! Apakah ongkos kirimnya gratis?",
            audio: "あんしんですね！はいそうりょうはむりょうですか。"
          }
        ]
      },
      {
        title: "これ、安[やす]く なりますか",
        context: "Setelah yakin ingin membeli Model B, Yudi dan Santi mencoba menanyakan potongan harga atau tambahan poin dengan cara sopan khas toko elektronik Jepang.",
        note: "Di toko elektronik besar Jepang (`家電[かでん] 量販店[りょうはんてん]`), menawar harga dengan sopan untuk barang baru adalah hal wajar, terutama jika harga di toko online resmi lebih murah.",
        lines: [
          {
            speaker: "ユディ",
            gender: "male",
            jp: "すみません、これに 決[き]めたいんですが、もう 少[すこ]し 安[やす]く なりますか。",
            romaji: "Sumimasen, kore ni kimetai n desu ga, mou sukoshi yasuku narimasu ka.",
            id: "Permisi, kami mau memutuskan beli yang ini. Apakah bisa sedikit lebih murah?",
            audio: "すみません、これにきめたいんですが、もうすこしやすくなりますか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "そう ですね……表示[ひょうじ] 価格[かかく]の 24,800円[えん]から、1,500円[えん] 引[び]き させて いただきます。",
            romaji: "Sou desu ne... Hyouji kakaku no niman yonsen happyaku-en kara, sengohyaku-en biki sasete itadakimasu.",
            id: "Hmm baiklah... Dari harga tertera 24.800 yen, kami berikan potongan 1.500 yen.",
            audio: "そうですね……ひょうじかかくのにまんよんせんはっぴゃくえんから、せんごひゃくえんびきさせていただきます。"
          },
          {
            speaker: "サンティ",
            gender: "female",
            jp: "わあ、ありがとう ございます！ポイント 還元[かんげん]も つきますか。",
            romaji: "Waa, arigatou gozaimasu! Pointo kangen mo tsukimasu ka.",
            id: "Wah, terima kasih banyak! Apakah tetap dapat pengembalian poin?",
            audio: "わあ、ありがとうございます！ぽいんとかんげんもつきますか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "はい、現金[げんきん]か PayPayなら 10% 還元[かんげん]、クレジット カードなら 8% 還元[かんげん]です。",
            romaji: "Hai, genkin ka Peipei nara juppaasento kangen, kurejitto kaado nara hachipaasento kangen desu.",
            id: "Ya, kalau tunai atau PayPay dapat cashback poin 10%, kalau kartu kredit 8%.",
            audio: "はい、げんきんかぺいぺいならじゅっぱーせんとかんげん、くれじっとかーどならはちぱーせんとかんげんです。"
          },
          {
            speaker: "ユディ",
            gender: "male",
            jp: "じゃあ、PayPayで 払[はら]います！今日[きょう] 持[も]って 帰[かえ]れますか。",
            romaji: "Jaa, Peipei de haraimasu! Kyou motte kaeremasu ka.",
            id: "Kalau begitu, saya bayar dengan PayPay! Bisa langsung dibawa pulang hari ini?",
            audio: "じゃあ、ぺいぺいではらいます！きょうもってかえれますか。"
          },
          {
            speaker: "店員[てんいん]",
            gender: "male",
            jp: "はい、在庫[ざいこ]が ございますので、今[いま]すぐ お 渡[わた]し できますよ！",
            romaji: "Hai, zaiko ga gozaimasu node, imasugu owatashi dekimasu yo!",
            id: "Ya, stoknya tersedia jadi bisa langsung kami serahkan sekarang!",
            audio: "はい、ざいこがございますので、いますぐおわたしできますよ！"
          }
        ]
      },
      {
        title: "フリマの コメント 交渉[こうしょう]と 受取[うけとり] 評価[ひょうか]",
        context: "Wira menulis komentar sopan untuk menawar sedikit harga microwave di aplikasi barang bekas, lalu memberi penilaian setelah barang tiba dengan aman.",
        note: "Dalam `フリマ アプリ`, gunakan salam pembuka `はじめまして。購入[こうにゅう]を 考[かんが]えて おります。` (Halo, saya sedang mempertimbangkan membeli). Setelah barang datang dan dicek, segera klik `受取[うけとり] 評価[ひょうか]`.",
        lines: [
          {
            speaker: "ウィラ",
            gender: "male",
            jp: "『はじめまして。購入[こうにゅう]を 考[かんが]えて おります。大変[たいへん] 恐縮[きょうしゅく]ですが、6,000円[えん]に お 値引[ねび]き 可能[かのう] でしょうか』って 送[おく]って みます。",
            romaji: "'Hajimemashite. Kounyuu o kangaete orimasu. Taihen kyoushuku desu ga, rokusen-en ni o-nebiki kanou deshou ka' tte okutte mimasu.",
            id: "Saya coba kirim komentar: 'Halo. Saya berminat membeli. Mohon maaf sebelumnya, apakah boleh turun harga menjadi 6.000 yen?'",
            audio: "はじめまして。こうにゅうをかんがえております。たいへんきょうしゅくですが、ろくせんえんにおねびきかのうでしょうか、っておくってみます。"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "わあ、すごく 丁寧[ていねい]な 日本語[にほんご]ですね！すぐ 返事[へんじ]が 来[く]る かも。",
            romaji: "Waa, sugoku teinei na Nihongo desu ne! Sugu henji ga kuru kamo.",
            id: "Wah, bahasa Jepangnya sopan banget! Mungkin bakal cepat dibalas.",
            audio: "わあ、すごくていねいなにほんごですね！すぐへんじがくるかも。"
          },
          {
            speaker: "ウィラ",
            gender: "male",
            jp: "あ、通知[つうち]が 来[き]ました！『OK です。価格[かかく]を 変更[へんこう] しました』って！買[か]えます！",
            romaji: "A, tsuuchi ga kimashita! 'OK desu. Kakaku o henkou shimashita' tte! Kaemasu!",
            id: "Eh, ada notifikasi masuk! Katanya 'OK. Harga sudah saya ubah'! Bisa dibeli!",
            audio: "あ、つうちがきました！おーけーです。かかくをへんこうしました、って！かえます！"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "よかったですね！届[とど]いたら 評価[ひょうか]を する 前[まえ]に、ちゃんと 動[うご]く か 確認[かくにん] して くださいね。",
            romaji: "Yokatta desu ne! Todoitara hyouka o suru mae ni, chanto ugoku ka kakunin shite kudasai ne.",
            id: "Syukurlah! Nanti begitu barang sampai, sebelum klik rating, pastikan dulu berfungsi dengan baik ya.",
            audio: "よかったですね！とどいたらひょうかをするまえに、ちゃんとうごくかかくにんしてくださいね。"
          },
          {
            speaker: "ウィラ",
            gender: "male",
            jp: "はい、箱[はこ]が 汚[よご]れて いない か、電源[でんげん]が 入[はい]る か 確認[かくにん] してから、良[よ]かった 評価[ひょうか]を 入[い]れます。",
            romaji: "Hai, hako ga yogorete inai ka, dengen ga hairu ka kakunin shite kara, yokatta hyouka o iremasu.",
            id: "Iya, setelah mengecek kardus tidak rusak dan listriknya menyala, baru saya beri penilaian baik.",
            audio: "はい、はこがよごれていないか、でんげんがはいるかかくにんしてから、よかったひょうかをいれます。"
          },
          {
            speaker: "プトリ",
            gender: "female",
            jp: "取引[とりひき] メッセージに『ていねいな 梱包[こんぽう]、ありがとう ございました』って 書[か]くと 喜[よろこ]ばれますよ。",
            romaji: "Torihiki messeeji ni 'teinei na konpou, arigatou gozaimashita' tte kaku to yorokobaremasu yo.",
            id: "Kalau menulis 'terima kasih atas pengemasan yang rapi' di pesan transaksi, penjualnya bakal senang banget.",
            audio: "とりひきめっせーじにていねいなこんぽう、ありがとうございました、ってかくとよろこばれますよ。"
          }
        ]
      }
    ],
    cards: [
      {
        title: "コードレス 掃除機[そうじき] 比較表[ひかくひょう]",
        jp: "【A モデル】重[おも]さ 1.2kg／使用[しよう] 30分[ぷん]／充電[じゅうでん] 4時間[じかん]／19,800円[えん] 【B モデル】重[おも]さ 1.5kg／使用[しよう] 45分[ぷん]／充電[じゅうでん] 3時間[じかん]／24,800円[えん]・静音[せいおん]・省[しょう]エネ",
        romaji: "[A moderu] Omosa 1.2kg / Shiyou sanjuppun / Juuden yojikan / 19,800-en [B moderu] Omosa 1.5kg / Shiyou yonjuugofun / Juuden sanjikan / 24,800-en / Seion / Shouene.",
        id: "[Model A] Berat 1,2 kg / Pakai 30 menit / Cas 4 jam / 19.800 yen [Model B] Berat 1,5 kg / Pakai 45 menit / Cas 3 jam / 24.800 yen / Senyap / Hemat listrik.",
        audio: "えーもでる、おもさいってんにきろ、しようさんじゅっぷん、じゅうでんよじかん、いちまんきゅうせんはっぴゃくえん。びーもでる、おもさいってんごきろ、しようよんじゅうごふん、じゅうでんさんじかん、にまんよんせんはっぴゃくえん、せいおん、しょうえね。"
      },
      {
        title: "フリマ アプリ 出品[しゅっぴん] ページ",
        jp: "【美品[びひん]】電子[でんし] レンジ（2024年[ねん] 製[せい]）6,500円[えん]／送料[そうりょう] 込[こ]み（匿名[とくめい] 配送[はいそう]）／状態[じょうたい]：目立[めだ]った 傷[きず]なし・動作[どうさ] 確認[かくにん] 済[ず]み／即購入[そくこうにゅう] OK。",
        romaji: "[Bihin] Denshi renji (nisen nijuuyon-nen sei) 6,500-en / Souryou-komi (tokumei haisou) / Joutai: Medatta kizu nashi / Dousa kakunin-zumi / Soku-kounyuu OK.",
        id: "[Kondisi Mulus] Microwave (produksi 2024) 6.500 yen / Termasuk ongkir (pengiriman anonim) / Kondisi: tanpa goresan mencolok, fungsi sudah dicek / Boleh langsung beli.",
        audio: "びひん、でんしれんじ、にせんにじゅうよねんせい、ろくせんごひゃくえん。そうりょうこみ、とくめいはいそう。じょうたい、めだったきずなし、どうさかくにんずみ。そくこうにゅうおーけー。"
      },
      {
        title: "ネットの 口[くち]コミ レビュー（★4.6）",
        jp: "『軽[かる]くて 片手[かたて]で 動[うご]かしやすいです。音[おと]が 静[しず]かなので 夜[よる]も 安心[あんしん]して 使[つか]えます。』（高評価[こうひょうか]）／『ゴミを 捨[す]てる 部分[ぶぶん]が 少[すこ]し 洗[あら]いにくいのが 残念[ざんねん]。』（改善[かいぜん] 点[てん]）",
        romaji: "'Karukute katate de ugokashiyasui desu. Oto ga shizuka nanode yoru mo anshin shite tsukaemasu.' (Kouhyouka) / 'Gomi o suteru bubun ga sukoshi arainikui no ga zannen.' (Kaizenten).",
        id: "'Ringan dan mudah digerakkan dengan satu tangan. Suaranya senyap jadi tenang dipakai malam.' (Positif) / 'Sayangnya wadah debunya agak sulit dicuci.' (Kekurangan).",
        audio: "かるくてかたてでうごかしやすいです。おとがしずかなのでよるもあんしんしてつかえます。こうひょうか。ごみをすてるぶぶんがすこしあらいにくいのがざんねん。かいぜんてん。"
      },
      {
        title: "フリマ 値引[ねび]き 交渉[こうしょう] コメント例[れい]",
        jp: "はじめまして。購入[こうにゅう]を 検討[けんとう] して おります。大変[たいへん] 恐縮[きょうしゅく]ですが、6,000円[えん]に お 値引[ねび]き して いただく ことは 可能[かのう] でしょうか。よろしく お 願[ねが]い いたします。",
        romaji: "Hajimemashite. Kounyuu o kentou shite orimasu. Taihen kyoushuku desu ga, rokusen-en ni o-nebiki shite itadaku koto wa kanou deshou ka. Yoroshiku onegai itashimasu.",
        id: "Halo, salam kenal. Saya sedang mempertimbangkan untuk membeli. Mohon maaf sebelumnya, apakah memungkinkan diskon menjadi 6.000 yen? Terima kasih.",
        audio: "はじめまして。こうにゅうをけんとうしております。たいへんきょうしゅくですが、ろくせんえんにおねびきしていただくことはかのうでしょうか。よろしくおねがいいたします。"
      }
    ],
    grammar: [
      {
        title: "〜やすい／〜にくい（kemudahan & kesulitan memakai produk）",
        pattern: "動詞[どうし] ます形[けい] 語幹[ごかん] + やすい／にくい",
        explain: "Sangat berguna saat membandingkan barang elektronik dari tabel perbandingan maupun membaca ulasan pembeli.",
        examples: [
          {
            jp: "この 掃除機[そうじき]は 軽[かる]くて 動[うご]かしやすいですよ。",
            romaji: "Kono soujiki wa karukute ugokashiyasui desu yo.",
            id: "Penyedot debu ini ringan dan mudah digerakkan."
          },
          {
            jp: "ゴミの 部分[ぶぶん]が 少[すこ]し 洗[あら]いにくいです。",
            romaji: "Gomi no bubun ga sukoshi arainikui desu.",
            id: "Bagian penampung debunya agak sulit dicuci."
          }
        ]
      },
      {
        title: "〜なら（rekomendasi berdasarkan syarat/tujuan）",
        pattern: "名詞[めいし]・普通形[ふつうけい] + なら",
        explain: "Dipakai staf toko maupun teman saat memberi saran spesifik berdasarkan kondisi pembeli ('kalau mau yang baru...', 'kalau bayar pakai PayPay...').",
        examples: [
          {
            jp: "新品[しんぴん] なら 家電[かでん] 量販店[りょうはんてん]が いいですよ。",
            romaji: "Shinpin nara kaden ryouhanten ga ii desu yo.",
            id: "Kalau yang baru, toko elektronik besar itu bagus."
          },
          {
            jp: "PayPay なら 10% 還元[かんげん]です。",
            romaji: "Peipei nara juppaasento kangen desu.",
            id: "Kalau pakai PayPay, dapat pengembalian poin 10%."
          }
        ]
      },
      {
        title: "〜て みます（mencoba pegang, cek, atau kirim pesan）",
        pattern: "動詞[どうし] て形[けい] + みます",
        explain: "Menyatakan tindakan mencoba sesuatu untuk mengecek hasilnya, misalnya mencoba berat barang, cek ulasan, atau kirim pesan tawar harga.",
        examples: [
          {
            jp: "ネットの 口[くち]コミを 調[しら]べて みましょう。",
            romaji: "Netto no kuchikomi o shirabete mimashou.",
            id: "Yuk kita coba cek ulasan internetnya."
          },
          {
            jp: "実際[じっさい]に 持[も]って みても いいですか。",
            romaji: "Jissai ni motte mite mo ii desu ka.",
            id: "Boleh saya coba pegang langsung?"
          }
        ]
      },
      {
        title: "〜か どうか（memastikan dua kemungkinan）",
        pattern: "普通形[ふつうけい]／名詞[めいし] + か どうか",
        explain: "Penting saat mengecek daftar cek belanja barang bekas: apakah sudah termasuk ongkir, apakah menyala, apakah ada buku manual.",
        examples: [
          {
            jp: "『送料[そうりょう] 込[こ]み』か どうかも 見[み]て ください。",
            romaji: "'Souryou-komi' ka douka mo mite kudasai.",
            id: "Tolong cek juga apakah termasuk ongkos kirim atau tidak."
          },
          {
            jp: "電源[でんげん]が 入[はい]る か どうか 確認[かくにん] します。",
            romaji: "Dengen ga hairu ka douka kakunin shimasu.",
            id: "Saya periksa dulu apakah listriknya menyala atau tidak."
          }
        ]
      }
    ],
    tips: [
      {
        title: "Waspada `着払[ちゃくばら]い` & Pengiriman Anonim",
        body: "Saat belanja di `フリマ アプリ` (seperti Mercari), selalu pilih barang berlabel `送料[そうりょう] 込[こ]み` (gratis ongkir/ditanggung penjual) dan `匿名[とくめい] 配送[はいそう]` (pengiriman anonim) agar alamat pribadi tetap terlindungi."
      },
      {
        title: "Jangan Klik `受取[うけとり] 評価[ひょうか]` Sebelum Cek Barang",
        body: "Di aplikasi barang bekas Jepang, begitu pembeli menekan tombol `受取[うけとり] 評価[ひょうか]` (penilaian terima), dana langsung dicairkan ke penjual dan komplain tidak bisa diajukan lagi. Pastikan barang elektronik benar-benar menyala sebelum menilai!"
      },
      {
        title: "Cek Voltase, Garansi & Nilai Tukar Poin",
        body: "Listrik rumah Jepang menggunakan 100V (50Hz di Tokyo/Jepang Timur, 60Hz di Osaka/Jepang Barat). Untuk alat elektronik besar seperti mesin cuci/kulkas, periksa kompatibilitas frekuensi. Di toko elektronik besar, perhatikan total `実質[じっしつ] 価格[かかく]` setelah potongan dan poin `10% 還元[かんげん]`."
      }
    ],
    quiz: [
      {
        prompt: "この 掃除機[そうじき]は 軽[かる]くて（　）ですよ。",
        audio: "このそうじきはかるくて、なに、ですよ。",
        options: ["動[うご]かしやすい", "動[うご]かしながら", "動[うご]かして おいた", "動[うご]かす ばかり"],
        optionRomajis: ["ugokashiyasui", "ugokashinagara", "ugokashite oita", "ugokasu bakari"],
        answer: 0,
        explain: "Bentuk `ます形[けい] 語幹[ごかん] + やすい` berarti 'mudah untuk...' (`動[うご]かしやすい` = mudah digerakkan)."
      },
      {
        prompt: "音声[おんせい]を 聞[き]いて、店員[てんいん]さんの 値引[ねび]き 額[がく]を 選[えら]びましょう。",
        audio: "ひょうじかかくのにまんよんせんはっぴゃくえんから、せんごひゃくえんびきさせていただきます。",
        options: ["1,500円[えん] 引[び]き", "500円[えん] 引[び]き", "3,000円[えん] 引[び]き", "10% 引[び]き"],
        optionRomajis: ["1,500-en biki", "500-en biki", "3,000-en biki", "10% biki"],
        answer: 0,
        explain: "Audio menyebut `1,500円[えん] 引[び]き させて いただきます` (potongan harga 1.500 yen)."
      },
      {
        prompt: "フリマ アプリで 買[か]う とき、『送料[そうりょう] 込[こ]み』の 意味[いみ]は どれですか。",
        audio: "ふりまあぷりでかうとき、そうりょうこみのいみはどれですか。",
        options: [
          "運[はこ]ぶ 料金[りょうきん]が 値段[ねだん]に 入[はい]って いる",
          "自分[じぶん]で 駅[えき]まで 取[と]りに 行[い]く",
          "届[とど]いた とき 別[べつ]で 送料[そうりょう]を 払[はら]う",
          "電気[でんき] 製品[せいひん]が 壊[こわ]れて いる"
        ],
        optionRomajis: [
          "Hakobu ryoukin ga nedan ni haitte iru",
          "Jibun de eki made tori ni iku",
          "Todoita toki betsu de souryou o harau",
          "Denki seihin ga kowarete iru"
        ],
        answer: 0,
        explain: "`送料[そうりょう] 込[こ]み` berarti ongkos kirim sudah termasuk di harga barang (ditanggung penjual)."
      },
      {
        prompt: "フリマ アプリで 商品[しょうひん]が 届[とど]いたら、まず 何[なに]を しますか。",
        audio: "ふりまあぷりでしょうひんがとどいたら、まずなにをしますか。",
        options: [
          "受取[うけとり] 評価[ひょうか]の 前[まえ]に、ちゃんと 動[うご]く か 確認[かくにん] する",
          "箱[はこ]を 開[あ]けないで すぐ 評価[ひょうか] する",
          "評価[ひょうか]を しないで 1ヶ月[かげつ] 置[お]く",
          "説明書[せつめいしょ]を 捨[す]てる"
        ],
        optionRomajis: [
          "Uketori hyouka no mae ni, chanto ugoku ka kakunin suru",
          "Hako o akenaide sugu hyouka suru",
          "Hyouka o shinaide ikkagetsu oku",
          "Setsumeisho o suteru"
        ],
        answer: 0,
        explain: "Pastikan kondisi dan fungsi barang sebelum menekan `受取[うけとり] 評価[ひょうか]`, karena transaksi dianggap final setelahnya."
      },
      {
        prompt: "フリマ アプリで 丁寧[ていねい]に 値引[ねび]きを 相談[そうだん] する 文[ぶん]は どれですか。",
        audio: "ふりまあぷりでていねいにねびきをそうだんするぶんはどれですか。",
        options: [
          "恐縮[きょうしゅく]ですが、6,000円[えん]に お 値引[ねび]き 可能[かのう] でしょうか。",
          "高[たか]すぎるから すぐ 半額[はんがく]に しろ。",
          "今日[きょう] ただで ください。",
          "もう 買[か]いました、お 金[かね]は 払[はら]いません。"
        ],
        optionRomajis: [
          "Kyoushuku desu ga, rokusen-en ni o-nebiki kanou deshou ka.",
          "Takasugiru kara sugu hangaku ni shiro.",
          "Kyou tada de kudasai.",
          "Mou kaimashita, okane wa haraimasen."
        ],
        answer: 0,
        explain: "Dalam transaksi flea market Jepang, gunakan bahasa sopan seperti `恐縮[きょうしゅく]ですが〜可能[かのう]でしょうか`."
      },
      {
        prompt: "比較表[ひかくひょう]で 2つの モデルを 比[くら]べる とき、使[つか]う 質問[しつもん]として いい ものは どれですか。",
        audio: "ひかくひょうでふたつをもでるをくらべるとき、つかうしつもんとしていいものはどれですか。",
        options: [
          "充電[じゅうでん] 時間[じかん]と 連続[れんぞく] 使用[しよう] 時間[じかん]は どちらが いいですか。",
          "店員[てんいん]さんの 出身地[しゅっしんち]は どこですか。",
          "お 正月[しょうがつ]に 何[なに]を 食[た]べますか。",
          "3階[かい]の トイレは どこですか。"
        ],
        optionRomajis: [
          "Juuden jikan to renzoku shiyou jikan wa dochira ga ii desu ka.",
          "Ten-in-san no shusshinchi wa doko desu ka.",
          "Oshougatsu ni nani o tabemasu ka.",
          "Sangai no toire wa doko desu ka."
        ],
        answer: 0,
        explain: "Tabel perbandingan spesifikasi produk elektronik menampilkan berat, waktu pengisian, durasi pemakaian, harga, dan fitur hemat energi."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
