(function (root) {
  "use strict";
  const V = ((root.MNN_IRODORI_A2_VOCAB = root.MNN_IRODORI_A2_VOCAB || { s1: {}, s2: {} }).s2 = root.MNN_IRODORI_A2_VOCAB.s2 || {});

  // Bab 1: Perkenalan Kerja & SNS (Can-do 01–04)
  V[1] = [
    {
      group: "Peran & Posisi Kerja",
      items: [
        { jp: "職場[しょくば]", romaji: "shokuba", id: "tempat kerja", audio: "しょくば", emoji: "🏢", kind: "word" },
        { jp: "スタッフ", romaji: "sutaffu", id: "staf", audio: "すたっふ", emoji: "🧑‍💼", kind: "word" },
        { jp: "役割[やくわり]", romaji: "yakuwari", id: "peran / tugas", audio: "やくわり", emoji: "🧩", kind: "word" },
        { jp: "店長[てんちょう]", romaji: "tenchou", id: "manajer toko", audio: "てんちょう", emoji: "👨‍💼", kind: "word" },
        { jp: "先輩[せんぱい]", romaji: "senpai", id: "senior", audio: "せんぱい", emoji: "🤝", kind: "word" },
        { jp: "後輩[こうはい]", romaji: "kouhai", id: "junior", audio: "こうはい", emoji: "🙋", kind: "word" },
        { jp: "担当[たんとう]", romaji: "tantou", id: "penanggung jawab / bagian", audio: "たんとう", emoji: "📋", kind: "word" }
      ]
    },
    {
      group: "Status & Aktivitas Kerja",
      items: [
        { jp: "社員[しゃいん]", romaji: "shain", id: "karyawan tetap", audio: "しゃいん", emoji: "🪪", kind: "word" },
        { jp: "アルバイト", romaji: "arubaito", id: "kerja paruh waktu", audio: "あるばいと", emoji: "⏱️", kind: "word" },
        { jp: "シフト", romaji: "shifuto", id: "jadwal giliran kerja (shift)", audio: "しふと", emoji: "🗓️", kind: "word" },
        { jp: "研修[けんしゅう]", romaji: "kenshuu", id: "pelatihan / training", audio: "けんしゅう", emoji: "📚", kind: "word" },
        { jp: "配属[はいぞく]", romaji: "haizoku", id: "penempatan divisi", audio: "はいぞく", emoji: "📌", kind: "word" },
        { jp: "自己紹介[じこしょうかい]", romaji: "jikoshoukai", id: "perkenalan diri", audio: "じこしょうかい", emoji: "🗣️", kind: "word" },
        { jp: "一生懸命[いっしょうけんめい]", romaji: "isshoukenmei", id: "dengan sungguh-sungguh", audio: "いっしょうけんめい", emoji: "🔥", kind: "word" }
      ]
    },
    {
      group: "Kota Asal & Ciri Daerah",
      items: [
        { jp: "出身地[しゅっしんち]", romaji: "shusshinchi", id: "daerah asal / kampung halaman", audio: "しゅっしんち", emoji: "📍", kind: "word" },
        { jp: "都会[とかい]", romaji: "tokai", id: "kota besar / area perkotaan", audio: "とかい", emoji: "🌆", kind: "word" },
        { jp: "田舎[いなか]", romaji: "inaka", id: "pedesaan / kampung", audio: "いなか", emoji: "🌾", kind: "word" },
        { jp: "人口[じんこう]", romaji: "jinkou", id: "jumlah penduduk", audio: "じんこう", emoji: "👥", kind: "word" },
        { jp: "首都[しゅと]", romaji: "shuto", id: "ibu kota", audio: "しゅと", emoji: "🏛️", kind: "word" },
        { jp: "名物[めいぶつ]", romaji: "meibutsu", id: "makanan/produk khas daerah", audio: "めいぶつ", emoji: "🍱", kind: "word" },
        { jp: "有名[ゆうめい]", romaji: "yuumei", id: "terkenal", audio: "ゆうめい", emoji: "⭐", kind: "word" }
      ]
    },
    {
      group: "SNS & Komunikasi Digital",
      items: [
        { jp: "アカウント", romaji: "akaunto", id: "akun", audio: "あかうんと", emoji: "🔐", kind: "word" },
        { jp: "プロフィール", romaji: "purofiiru", id: "profil", audio: "ぷろふぃーる", emoji: "👤", kind: "word" },
        { jp: "フォロワー", romaji: "forowaa", id: "pengikut (follower)", audio: "ふぉろわー", emoji: "➕", kind: "word" },
        { jp: "投稿[とうこう]", romaji: "toukou", id: "postingan / unggahan", audio: "とうこう", emoji: "📝", kind: "word" },
        { jp: "コミュニティ", romaji: "komyuniti", id: "komunitas", audio: "こみゅにてぃ", emoji: "🌐", kind: "word" },
        { jp: "オンライン会議[かいぎ]", romaji: "onrain kaigi", id: "rapat daring (online meeting)", audio: "おんらいんかいぎ", emoji: "💻", kind: "word" },
        { jp: "グループチャット", romaji: "guruupuchatto", id: "obrolan grup (group chat)", audio: "ぐるーぷちゃっと", emoji: "💬", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Perkenalan Kerja & SNS",
      items: [
        { jp: "先週[せんしゅう]、日本[にほん]に 来[き]た ばかりです。", romaji: "Senshuu, Nihon ni kita bakari desu.", id: "Saya baru saja datang ke Jepang minggu lalu.", audio: "せんしゅう、にほんにきたばかりです。", emoji: "🛬", kind: "statement" },
        { jp: "みんなを 紹介[しょうかい] しますね。", romaji: "Minna o shoukai shimasu ne.", id: "Saya perkenalkan semuanya, ya.", audio: "みんなをしょうかいしますね。", emoji: "👋", kind: "statement" },
        { jp: "一生懸命[いっしょうけんめい] がんばります。", romaji: "Isshoukenmei ganbarimasu.", id: "Saya akan berusaha sebaik mungkin.", audio: "いっしょうけんめいがんばります。", emoji: "💪", kind: "statement" },
        { jp: "レジの 担当[たんとう]を お願[ねが]いします。", romaji: "Reji no tantou o onegaishimasu.", id: "Tolong pegang bagian kasir, ya.", audio: "れじのたんとうをおねがいします。", emoji: "🧾", kind: "statement" },
        { jp: "とても 大[おお]きい 町[まち]です。", romaji: "Totemo ookii machi desu.", id: "Itu kota yang sangat besar.", audio: "とてもおおきいまちです。", emoji: "🏙️", kind: "statement" },
        { jp: "気軽[きがる]に フォローして ください。", romaji: "Kigaru ni foroo shite kudasai.", id: "Silakan ikuti akun saya tanpa sungkan.", audio: "きがるにふぉろーしてください。", emoji: "📲", kind: "statement" },
        { jp: "どうぞ よろしく お願[ねが]いします。", romaji: "Douzo yoroshiku onegaishimasu.", id: "Mohon bimbingannya / senang berkenalan.", audio: "どうぞよろしくおねがいします。", emoji: "🙇", kind: "statement" }
      ]
    }
  ];

  // Bab 2: Ciri Orang & Wawancara (Can-do 05–08)
  V[2] = [
    {
      group: "Penampilan Fisik & Pakaian",
      items: [
        { jp: "見[み]た目[め]", romaji: "mitame", id: "penampilan luar", audio: "みため", emoji: "🪞", kind: "word" },
        { jp: "特徴[とくちょう]", romaji: "tokuchou", id: "ciri khas", audio: "とくちょう", emoji: "🔎", kind: "word" },
        { jp: "眼鏡[めがね]", romaji: "megane", id: "kacamata", audio: "めがね", emoji: "👓", kind: "word" },
        { jp: "ひげ", romaji: "hige", id: "jenggot / kumis", audio: "ひげ", emoji: "🧔", kind: "word" },
        { jp: "長[なが]い髪[かみ]", romaji: "nagai kami", id: "rambut panjang", audio: "ながいかみ", emoji: "💇‍♀️", kind: "word" },
        { jp: "短[みじか]い髪[かみ]", romaji: "mijikai kami", id: "rambut pendek", audio: "みじかいかみ", emoji: "💇‍♂️", kind: "word" },
        { jp: "スーツ姿[すがた]", romaji: "suutsu sugata", id: "penampilan berjas", audio: "すーつすがた", emoji: "👔", kind: "word" }
      ]
    },
    {
      group: "Sifat & Kesan Kepribadian",
      items: [
        { jp: "まじめ", romaji: "majime", id: "serius / rajin", audio: "まじめ", emoji: "🧐", kind: "word" },
        { jp: "優[やさ]しい", romaji: "yasashii", id: "baik hati / ramah", audio: "やさしい", emoji: "😊", kind: "word" },
        { jp: "明[あか]るい", romaji: "akarui", id: "ceria", audio: "あかるい", emoji: "🌞", kind: "word" },
        { jp: "親切[しんせつ]", romaji: "shinsetsu", id: "suka menolong", audio: "しんせつ", emoji: "🫶", kind: "word" },
        { jp: "頼[たの]りになる", romaji: "tanori ni naru", id: "bisa diandalkan", audio: "たよりになる", emoji: "🛡️", kind: "word" },
        { jp: "面白[おもしろ]い", romaji: "omoshiroi", id: "menarik / lucu", audio: "おもしろい", emoji: "😄", kind: "word" },
        { jp: "落[お]ち着[つ]いた", romaji: "ochitsuita", id: "tenang / dewasa", audio: "おちついた", emoji: "🧘", kind: "word" }
      ]
    },
    {
      group: "Tokoh Terkenal & Alasan Suka",
      items: [
        { jp: "有名人[ゆうめいじん]", romaji: "yuumeijin", id: "tokoh terkenal / selebriti", audio: "ゆうめいじん", emoji: "🌟", kind: "word" },
        { jp: "俳優[はいゆう]", romaji: "haiyuu", id: "aktor / aktris", audio: "はいゆう", emoji: "🎬", kind: "word" },
        { jp: "歌手[かしゅ]", romaji: "kashu", id: "penyanyi", audio: "かしゅ", emoji: "🎤", kind: "word" },
        { jp: "選手[せんしゅ]", romaji: "senshu", id: "atlet / pemain", audio: "せんしゅ", emoji: "🏅", kind: "word" },
        { jp: "推[お]し", romaji: "oshi", id: "idola favorit (oshi)", audio: "おし", emoji: "💖", kind: "word" },
        { jp: "きっかけ", romaji: "kikkake", id: "awal mula / pemicu", audio: "きっかけ", emoji: "💡", kind: "word" },
        { jp: "ファン", romaji: "fan", id: "penggemar", audio: "ふぁん", emoji: "📣", kind: "word" }
      ]
    },
    {
      group: "Wawancara & Media Online",
      items: [
        { jp: "インタビュー記事[きじ]", romaji: "intabyuu kiji", id: "artikel wawancara", audio: "いんたびゅーきじ", emoji: "📰", kind: "word" },
        { jp: "編集者[へんしゅうしゃ]", romaji: "henshuusha", id: "editor", audio: "へんしゅうしゃ", emoji: "✍️", kind: "word" },
        { jp: "動画[どうが]配信[はいしん]", romaji: "douga haishin", id: "streaming / siaran video", audio: "どうがはいしん", emoji: "🎥", kind: "word" },
        { jp: "ポッドキャスト", romaji: "poddokyasuto", id: "podcast", audio: "ぽっどきゃすと", emoji: "🎧", kind: "word" },
        { jp: "コメント欄[らん]", romaji: "komentoran", id: "kolom komentar", audio: "こめんとらん", emoji: "💭", kind: "word" },
        { jp: "チャンネル", romaji: "channeru", id: "saluran / kanal (channel)", audio: "ちゃんねる", emoji: "📺", kind: "word" },
        { jp: "経歴[けいれき]", romaji: "keireki", id: "riwayat hidup / karier", audio: "けいれき", emoji: "📄", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Mendeskripsikan Orang",
      items: [
        { jp: "まじめそうな 人[ひと]ですね。", romaji: "Majimesou na hito desu ne.", id: "Kelihatannya dia orang yang serius, ya.", audio: "まじめそうなひとですね。", emoji: "👀", kind: "statement" },
        { jp: "赤[あか]い シャツを 着[き]ている 人[ひと]です。", romaji: "Akai shatsu o kite iru hito desu.", id: "Orang yang memakai kemeja merah itu.", audio: "あかいしゃつをきているひとです。", emoji: "👕", kind: "statement" },
        { jp: "黒[くろ]い かばんを 持[も]っています。", romaji: "Kuroi kaban o motte imasu.", id: "Dia membawa tas hitam.", audio: "くろいかばんをもっています。", emoji: "👜", kind: "statement" },
        { jp: "その 写真[しゃしん]、だれですか。", romaji: "Sono shashin, dare desu ka.", id: "Siapa yang ada di foto itu?", audio: "そのしゃしん、だれですか。", emoji: "📸", kind: "statement" },
        { jp: "本当[ほんとう]に かっこいいです。", romaji: "Hontou ni kakkoii desu.", id: "Benar-benar keren.", audio: "ほんとうにかっこいいです。", emoji: "😎", kind: "statement" },
        { jp: "笑顔[えがお]が すてきだと 思[おも]います。", romaji: "Egao ga suteki da to omoimasu.", id: "Menurut saya senyumnya menawan.", audio: "えがおがすてきだとおもいます。", emoji: "😁", kind: "statement" },
        { jp: "ドラマを 見[み]たのが きっかけです。", romaji: "Dorama o mita no ga kikkake desu.", id: "Awalnya gara-gara menonton dramanya.", audio: "どらまをみたのがきっかけです。", emoji: "🎞️", kind: "statement" }
      ]
    }
  ];

  // Bab 3: Alergi, Reservasi & Kupon (Can-do 09–13)
  V[3] = [
    {
      group: "Menu, Harga & Layanan",
      items: [
        { jp: "定食屋[ていしょくや]", romaji: "teishokuya", id: "warung/restoran paket menu", audio: "ていしょくや", emoji: "🍱", kind: "word" },
        { jp: "お刺身[さしみ]", romaji: "osashimi", id: "sashimi", audio: "おさしみ", emoji: "🍣", kind: "word" },
        { jp: "値段[ねだん]", romaji: "nedan", id: "harga", audio: "ねだん", emoji: "💴", kind: "word" },
        { jp: "税[ぜい]込[こ]み", romaji: "zeikomi", id: "sudah termasuk pajak", audio: "ぜいこみ", emoji: "🏷️", kind: "word" },
        { jp: "大盛[おおも]り", romaji: "oomori", id: "porsi besar", audio: "おおもり", emoji: "🍚", kind: "word" },
        { jp: "飲[の]み放題[ほうだい]", romaji: "nomihoudai", id: "minum sepuasnya", audio: "のみほうだい", emoji: "🍻", kind: "word" },
        { jp: "ランチセット", romaji: "ranchisetto", id: "paket makan siang", audio: "らんちせっと", emoji: "🍽️", kind: "word" }
      ]
    },
    {
      group: "Alergi & Pantangan Makan",
      items: [
        { jp: "アレルギー", romaji: "arerugii", id: "alergi", audio: "あれるぎー", emoji: "⚠️", kind: "word" },
        { jp: "アレルゲン表示[ひょうじ]", romaji: "arerugen hyouji", id: "label informasi alergen", audio: "あれるげんひょうじ", emoji: "🔍", kind: "word" },
        { jp: "卵[たまご]", romaji: "tamago", id: "telur", audio: "たまご", emoji: "🥚", kind: "word" },
        { jp: "小麦[こむぎ]", romaji: "komugi", id: "gandum / terigu", audio: "こむぎ", emoji: "🌾", kind: "word" },
        { jp: "乳製品[にゅうせいひん]", romaji: "nyuuseihin", id: "produk olahan susu", audio: "にゅうせいひん", emoji: "🥛", kind: "word" },
        { jp: "えび", romaji: "ebi", id: "udang", audio: "えび", emoji: "🦐", kind: "word" },
        { jp: "ハラル", romaji: "hararu", id: "halal", audio: "はらる", emoji: "☪️", kind: "word" }
      ]
    },
    {
      group: "Reservasi & Pemesanan Digital",
      items: [
        { jp: "QRメニュー", romaji: "kyuuaaru menyuu", id: "menu QR", audio: "きゅーあーるめにゅー", emoji: "📱", kind: "word" },
        { jp: "タブレット注文[ちゅうもん]", romaji: "taburetto chuumon", id: "pesan lewat tablet", audio: "たぶれっとちゅうもん", emoji: "📲", kind: "word" },
        { jp: "ネット予約[よやく]", romaji: "netto yoyaku", id: "reservasi online", audio: "ねっとよやく", emoji: "🖥️", kind: "word" },
        { jp: "デジタルクーポン", romaji: "dejitaru kuupon", id: "kupon digital", audio: "でじたるくーぽん", emoji: "🎟️", kind: "word" },
        { jp: "座席[ざせき]", romaji: "zaseki", id: "tempat duduk", audio: "ざせき", emoji: "🪑", kind: "word" },
        { jp: "禁煙席[きんえんせき]", romaji: "kin'enseki", id: "kursi bebas asap rokok", audio: "きんえんせき", emoji: "🚭", kind: "word" },
        { jp: "カウンター席[せき]", romaji: "kauntaaseki", id: "kursi konter", audio: "かうんたーせき", emoji: "🍸", kind: "word" },
        { jp: "個室[こしつ]", romaji: "koshitsu", id: "ruang privat", audio: "こしつ", emoji: "🚪", kind: "word" }
      ]
    },
    {
      group: "Syarat Kupon & Pembayaran",
      items: [
        { jp: "割引[わりびき]", romaji: "waribiki", id: "diskon / potongan harga", audio: "わりびき", emoji: "💸", kind: "word" },
        { jp: "有効期限[ゆうこうきげん]", romaji: "yuukoukigen", id: "masa berlaku", audio: "ゆうこうきげん", emoji: "⏳", kind: "word" },
        { jp: "提示[ていじ]", romaji: "teiji", id: "menunjukkan (kupon/kartu)", audio: "ていじ", emoji: "🤲", kind: "word" },
        { jp: "対象[たいしょう]", romaji: "taishou", id: "sasaran / berlaku untuk", audio: "たいしょう", emoji: "🎯", kind: "word" },
        { jp: "会計[かいけい]", romaji: "kaikei", id: "pembayaran / kasir", audio: "かいけい", emoji: "🧾", kind: "word" },
        { jp: "併用[へいよう]", romaji: "heiyou", id: "digunakan bersamaan", audio: "へいよう", emoji: "➕", kind: "word" },
        { jp: "キャッシュレス決済[けっさい]", romaji: "kyasshuresu kessai", id: "pembayaran nontunai", audio: "きゃっしゅれすけっさい", emoji: "💳", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Alergi, Pesan & Reservasi",
      items: [
        { jp: "アレルギーが あるので、食[た]べられないんです。", romaji: "Arerugii ga aru node, taberarenai n desu.", id: "Saya tidak bisa memakannya karena ada alergi.", audio: "あれるぎーがあるので、たべられないんです。", emoji: "🚫", kind: "statement" },
        { jp: "わさび 抜[ぬ]きで お願[ねが]いします。", romaji: "Wasabi nuki de onegaishimasu.", id: "Tolong tanpa wasabi, ya.", audio: "わさびぬきでおねがいします。", emoji: "🙅", kind: "statement" },
        { jp: "人気[にんき]が あるのは お刺身[さしみ] 定食[ていしょく]です。", romaji: "Ninki ga aru no wa osashimi teishoku desu.", id: "Yang paling populer adalah paket sashimi.", audio: "にんきがあるのはおさしみていしょくです。", emoji: "🔥", kind: "statement" },
        { jp: "予約[よやく]を したいんですけど…。", romaji: "Yoyaku o shitai n desu kedo...", id: "Saya ingin membuat reservasi...", audio: "よやくをしたいんですけど…。", emoji: "📞", kind: "statement" },
        { jp: "4人[よにん]で 7時[しちじ]から お願[ねが]いします。", romaji: "Yonin de shichiji kara onegaishimasu.", id: "Untuk 4 orang mulai pukul 7 malam, ya.", audio: "よにんでしちじからおねがいします。", emoji: "🕖", kind: "statement" },
        { jp: "この デジタルクーポンは 使[つか]えますか。", romaji: "Kono dejitaru kuupon wa tsukaemasu ka.", id: "Apakah kupon digital ini bisa digunakan?", audio: "このでじたるくーぽんはつかえますか。", emoji: "🎫", kind: "statement" },
        { jp: "禁煙席[きんえんせき]を お願[ねが]いします。", romaji: "Kin'enseki o onegaishimasu.", id: "Saya minta kursi bebas asap rokok.", audio: "きんえんせきをおねがいします。", emoji: "🛋️", kind: "statement" }
      ]
    }
  ];

  // Bab 4: Cara Makan & Ulasan Resto (Can-do 14–18)
  V[4] = [
    {
      group: "Rekomendasi & Suasana Restoran",
      items: [
        { jp: "おすすめ", romaji: "osusume", id: "rekomendasi", audio: "おすすめ", emoji: "👍", kind: "word" },
        { jp: "隠[かく]れ家[が]", romaji: "kakurega", id: "tempat tersembunyi (hidden gem)", audio: "かくれが", emoji: "🏡", kind: "word" },
        { jp: "行列[ぎょうれつ]", romaji: "gyouretsu", id: "antrean panjang", audio: "ぎょうれつ", emoji: "🚶‍♂️", kind: "word" },
        { jp: "雰囲気[ふんいき]", romaji: "fun'iki", id: "suasana", audio: "ふんいき", emoji: "✨", kind: "word" },
        { jp: "地元[じもと]", romaji: "jimoto", id: "lokal / daerah sekitar", audio: "じもと", emoji: "🏘️", kind: "word" },
        { jp: "テイクアウト", romaji: "teikuauto", id: "bungkus / bawa pulang", audio: "ていくあうと", emoji: "🥡", kind: "word" },
        { jp: "配達[はいたつ]アプリ", romaji: "haitatsu apuri", id: "aplikasi pesan-antar makanan", audio: "はいたつあぷり", emoji: "🛵", kind: "word" }
      ]
    },
    {
      group: "Bumbu & Cara Makan",
      items: [
        { jp: "しょうゆ", romaji: "shouyu", id: "kecap asin Jepang", audio: "しょうゆ", emoji: "🫙", kind: "word" },
        { jp: "ソース", romaji: "soosu", id: "saus", audio: "そーす", emoji: "🥫", kind: "word" },
        { jp: "薬味[やくみ]", romaji: "yakumi", id: "bumbu tabur pelengkap", audio: "やくみ", emoji: "🌿", kind: "word" },
        { jp: "食[た]べ方[かた]", romaji: "tabekata", id: "cara makan", audio: "たべかた", emoji: "🥢", kind: "word" },
        { jp: "混[ま]ぜる", romaji: "mazeru", id: "mengaduk / mencampur", audio: "まぜる", emoji: "🥣", kind: "word" },
        { jp: "つける", romaji: "tsukeru", id: "mencelupkan", audio: "つける", emoji: "🥟", kind: "word" },
        { jp: "巻[ま]く", romaji: "maku", id: "menggulung", audio: "まく", emoji: "🌯", kind: "word" }
      ]
    },
    {
      group: "Rasa, Tekstur & Bahan",
      items: [
        { jp: "材料[ざいりょう]", romaji: "zairyou", id: "bahan masakan", audio: "ざいりょう", emoji: "🥕", kind: "word" },
        { jp: "辛[から]い", romaji: "karai", id: "pedas", audio: "からい", emoji: "🌶️", kind: "word" },
        { jp: "甘[あま]い", romaji: "amai", id: "manis", audio: "あまい", emoji: "🍯", kind: "word" },
        { jp: "あっさり", romaji: "assari", id: "ringan / tidak enek", audio: "あっさり", emoji: "🍵", kind: "word" },
        { jp: "こってり", romaji: "kotteri", id: "kental / kaya rasa", audio: "こってり", emoji: "🍜", kind: "word" },
        { jp: "香[こう]ばしい", romaji: "koubashii", id: "harum panggang / gurih", audio: "こうばしい", emoji: "🥐", kind: "word" },
        { jp: "もちもち", romaji: "mochimochi", id: "kenyal / lembut", audio: "もちもち", emoji: "🍡", kind: "word" }
      ]
    },
    {
      group: "Ulasan Online & Penilaian",
      items: [
        { jp: "口[くち]コミ", romaji: "kuchikomi", id: "ulasan dari mulut ke mulut / review", audio: "くちこみ", emoji: "💬", kind: "word" },
        { jp: "オンラインレビュー", romaji: "onrain rebyuu", id: "ulasan online", audio: "おんらいんれびゅー", emoji: "💻", kind: "word" },
        { jp: "星[ほし]評価[ひょうか]", romaji: "hoshi hyouka", id: "penilaian bintang (rating)", audio: "ほしひょうか", emoji: "⭐", kind: "word" },
        { jp: "コスパ", romaji: "kosupa", id: "sebanding antara harga dan kualitas", audio: "こすぱ", emoji: "⚖️", kind: "word" },
        { jp: "満席[まんせき]", romaji: "manseki", id: "penuh / semua kursi terisi", audio: "まんせき", emoji: "🚫", kind: "word" },
        { jp: "接客[せっきゃく]", romaji: "sekkyaku", id: "pelayanan pelanggan", audio: "せっきゃく", emoji: "💁", kind: "word" },
        { jp: "グルメサイト", romaji: "gurume saito", id: "situs panduan kuliner", audio: "ぐるめさいと", emoji: "🌐", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Cara Makan & Ulasan",
      items: [
        { jp: "どこか いい 店[みせ]、ありませんか。", romaji: "Dokoka ii mise, arimasen ka.", id: "Ada rekomendasi tempat makan yang enak?", audio: "どこかいいみせ、ありませんか。", emoji: "🔍", kind: "statement" },
        { jp: "しょうゆを つけないで 食[た]べて ください。", romaji: "Shouyu o tsukenaide tabete kudasai.", id: "Silakan makan tanpa dicelup kecap asin.", audio: "しょうゆをつけないでたべてください。", emoji: "🙅", kind: "statement" },
        { jp: "よく 混[ま]ぜて 食[た]べて ください。", romaji: "Yoku mazete tabete kudasai.", id: "Silakan aduk rata sebelum dimakan.", audio: "よくまぜてたべてください。", emoji: "🥄", kind: "statement" },
        { jp: "どうやって 食[た]べるんですか。", romaji: "Dou yatte taberu n desu ka.", id: "Bagaimana cara makannya?", audio: "どうやってたべるんですか。", emoji: "❓", kind: "statement" },
        { jp: "餃子[ぎょうざ]に 似[に]て います。", romaji: "Gyouza ni nite imasu.", id: "Rasanya/bentuknya mirip gyoza.", audio: "ぎょうざににています。", emoji: "🍽️", kind: "statement" },
        { jp: "値段[ねだん]も 手頃[てごろ]で おいしいです。", romaji: "Nedan mo tegoro de oishii desu.", id: "Harganya terjangkau dan rasanya enak.", audio: "ねだんもてごろでおいしいです。", emoji: "😋", kind: "statement" },
        { jp: "オンラインレビューで 評判[ひょうばん]が いいですよ。", romaji: "Onrain rebyuu de hyouban ga ii desu yo.", id: "Reputasinya bagus di ulasan online, lo.", audio: "おんらいんれびゅーでひょうばんがいいですよ。", emoji: "🌟", kind: "statement" }
      ]
    }
  ];

  // Bab 5: Rencana & Saran Wisata (Can-do 19–22)
  V[5] = [
    {
      group: "Destinasi & Daya Tarik Wisata",
      items: [
        { jp: "観光地[かんこうち]", romaji: "kankouchi", id: "tempat wisata", audio: "かんこうち", emoji: "🗺️", kind: "word" },
        { jp: "景色[けしき]", romaji: "keshiki", id: "pemandangan", audio: "けしき", emoji: "🏞️", kind: "word" },
        { jp: "温泉[おんせん]", romaji: "onsen", id: "pemandian air panas", audio: "おんせん", emoji: "♨️", kind: "word" },
        { jp: "紅葉[こうよう]", romaji: "kouyou", id: "daun musim gugur", audio: "こうよう", emoji: "🍁", kind: "word" },
        { jp: "桜[さくら]", romaji: "sakura", id: "bunga sakura", audio: "さくら", emoji: "🌸", kind: "word" },
        { jp: "歴史的[れきしてき]", romaji: "rekishiteki", id: "bersejarah", audio: "れきしてき", emoji: "🏯", kind: "word" },
        { jp: "絶景[ぜっけい]スポット", romaji: "zekkei supotto", id: "spot pemandangan spektakuler", audio: "ぜっけいすぽっと", emoji: "📸", kind: "word" }
      ]
    },
    {
      group: "Penginapan & Fasilitas",
      items: [
        { jp: "旅館[りょかん]", romaji: "ryokan", id: "penginapan tradisional Jepang", audio: "りょかん", emoji: "🏮", kind: "word" },
        { jp: "民宿[みんしゅく]", romaji: "minshuku", id: "homestay / penginapan keluarga", audio: "みんしゅく", emoji: "🏠", kind: "word" },
        { jp: "露天風呂[ろてんぶろ]", romaji: "rotenburo", id: "kolam air panas luar ruang", audio: "ろてんぶろ", emoji: "🛁", kind: "word" },
        { jp: "朝食[ちょうしょく]付[つ]き", romaji: "choushoku tsuki", id: "termasuk sarapan", audio: "ちょうしょくつき", emoji: "🍳", kind: "word" },
        { jp: "チェックイン", romaji: "chekkuin", id: "lapor masuk (check-in)", audio: "ちぇっくいん", emoji: "🛎️", kind: "word" },
        { jp: "荷物[にもつ]預[あず]かり", romaji: "nimotsu azukari", id: "penitipan barang", audio: "にもつあずかり", emoji: "🧳", kind: "word" },
        { jp: "無料[むりょう]Wi-Fi", romaji: "muryou waifai", id: "Wi-Fi gratis", audio: "むりょうわいふぁい", emoji: "📶", kind: "word" }
      ]
    },
    {
      group: "Perencanaan & Aplikasi Travel",
      items: [
        { jp: "旅行[りょこう]計画[けいかく]", romaji: "ryokou keikaku", id: "rencana perjalanan", audio: "りょこうけいかく", emoji: "📅", kind: "word" },
        { jp: "日程[にってい]", romaji: "nittei", id: "jadwal / itinerary", audio: "にってい", emoji: "🗓️", kind: "word" },
        { jp: "予算[よさん]", romaji: "yosan", id: "anggaran biaya", audio: "よさん", emoji: "💰", kind: "word" },
        { jp: "乗[の]り換[か]え案内[あんない]", romaji: "norikae annai", id: "panduan transit kereta", audio: "のりかえあんない", emoji: "🔄", kind: "word" },
        { jp: "旅行[りょこう]サイト", romaji: "ryokou saito", id: "situs pemesanan wisata", audio: "りょこうさいと", emoji: "💻", kind: "word" },
        { jp: "地図[ちず]アプリ", romaji: "chizu apuri", id: "aplikasi peta", audio: "ちずあぷり", emoji: "🧭", kind: "word" },
        { jp: "混雑[こんざつ]状況[じょうきょう]", romaji: "konzatsu joukyou", id: "kondisi kepadatan pengunjung", audio: "こんざつじょうきょう", emoji: "👥", kind: "word" }
      ]
    },
    {
      group: "Saran & Persiapan Wisata",
      items: [
        { jp: "アドバイス", romaji: "adobaisu", id: "saran / nasihat", audio: "あどばいす", emoji: "💡", kind: "word" },
        { jp: "早[はや]め", romaji: "hayame", id: "lebih awal", audio: "はやめ", emoji: "⏰", kind: "word" },
        { jp: "季節[きせつ]", romaji: "kisetsu", id: "musim", audio: "きせつ", emoji: "🍂", kind: "word" },
        { jp: "天気[てんき]予報[よほう]", romaji: "tenki yohou", id: "prakiraan cuaca", audio: "てんきよほう", emoji: "🌤️", kind: "word" },
        { jp: "服装[ふくそう]", romaji: "fukusou", id: "pakaian yang cocok", audio: "ふくそう", emoji: "🧥", kind: "word" },
        { jp: "交通[こうつう]手段[しゅだん]", romaji: "koutsuu shudan", id: "moda transportasi", audio: "こうつうしゅだん", emoji: "🚌", kind: "word" },
        { jp: "お土産[みやげ]", romaji: "omiyage", id: "oleh-oleh", audio: "おみやげ", emoji: "🎁", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Rencana & Saran Wisata",
      items: [
        { jp: "いつか 行[い]って みたいです。", romaji: "Itsuka itte mitai desu.", id: "Suatu saat saya ingin coba pergi ke sana.", audio: "いつかいってみたいです。", emoji: "✨", kind: "statement" },
        { jp: "景色[けしき]が きれいな ところが いいです。", romaji: "Keshiki ga kirei na tokoro ga ii desu.", id: "Saya suka tempat dengan pemandangan indah.", audio: "けしきがきれいなところがいいです。", emoji: "⛰️", kind: "statement" },
        { jp: "どんな ところに 泊[と]まったら いいですか。", romaji: "Donna tokoro ni tomattara ii desu ka.", id: "Sebaiknya menginap di tempat seperti apa?", audio: "どんなところにとまったらいいですか。", emoji: "🏨", kind: "statement" },
        { jp: "早[はや]く 予約[よやく] した ほうが いいですよ。", romaji: "Hayaku yoyaku shita hou ga ii desu yo.", id: "Sebaiknya pesan lebih awal, ya.", audio: "はやくよやくしたほうがいいですよ。", emoji: "⚡", kind: "statement" },
        { jp: "一泊[いっぱく]二日[ふつか]で 考[かんが]えています。", romaji: "Ippaku futsuka de kangaete imasu.", id: "Saya berencana menginap 2 hari 1 malam.", audio: "いっぱくふつかでかんがえています。", emoji: "🛏️", kind: "statement" },
        { jp: "平日[へいじつ]なら あまり 混[こ]みません。", romaji: "Heijitsu nara amari komimasen.", id: "Kalau hari biasa tidak terlalu ramai.", audio: "へいじつならあまりこみません。", emoji: "😌", kind: "statement" },
        { jp: "駅[えき]から 近[ちか]くて 便利[べんり]でした。", romaji: "Eki kara chikakute benri deshita.", id: "Dekat dari stasiun dan praktis sekali.", audio: "えきからちかくてべんりでした。", emoji: "🚶", kind: "statement" }
      ]
    }
  ];

  // Bab 6: Tiket, Pengumuman & Kesan (Can-do 23–27)
  V[6] = [
    {
      group: "Tiket & Pembayaran Transportasi",
      items: [
        { jp: "切符[きっぷ]", romaji: "kippu", id: "tiket kertas", audio: "きっぷ", emoji: "🎫", kind: "word" },
        { jp: "指定席[していせき]", romaji: "shiteiseki", id: "kursi bernomor / reservasi", audio: "していせき", emoji: "💺", kind: "word" },
        { jp: "自由席[じゆうせき]", romaji: "jiyuuseki", id: "kursi bebas tanpa nomor", audio: "じゆうせき", emoji: "🪑", kind: "word" },
        { jp: "特急券[とっきゅうけん]", romaji: "tokkyuuken", id: "tiket kereta ekspres terbatas", audio: "とっきゅうけん", emoji: "🚄", kind: "word" },
        { jp: "電子[でんし]チケット", romaji: "denshi chiketto", id: "tiket elektronik (e-ticket)", audio: "でんしちけっと", emoji: "📲", kind: "word" },
        { jp: "スマホICカード", romaji: "sumaho aishii kaado", id: "kartu IC di HP (Suica/PASMO mobile)", audio: "すまほあいしーかーど", emoji: "📱", kind: "word" },
        { jp: "改札[かいさつ]", romaji: "kaisatsu", id: "gerbang tiket stasiun", audio: "かいさつ", emoji: "🚧", kind: "word" }
      ]
    },
    {
      group: "Layar Kereta & Pengumuman Stasiun",
      items: [
        { jp: "車内[しゃない]表示[ひょうじ]", romaji: "shanai hyouji", id: "layar informasi dalam kereta", audio: "しゃないひょうじ", emoji: "🖥️", kind: "word" },
        { jp: "掲示[けいじ]", romaji: "keiji", id: "papan pengumuman", audio: "けいじ", emoji: "🪧", kind: "word" },
        { jp: "ホーム", romaji: "hoomu", id: "peron stasiun", audio: "ほーむ", emoji: "🚉", kind: "word" },
        { jp: "アナウンス", romaji: "anaunsu", id: "pengumuman suara", audio: "あなうんす", emoji: "📢", kind: "word" },
        { jp: "乗[の]り場[ば]", romaji: "noriba", id: "jalur keberangkatan / peron naik", audio: "のりば", emoji: "🚏", kind: "word" },
        { jp: "遅延[ちえん]", romaji: "chien", id: "keterlambatan", audio: "ちえん", emoji: "⏱️", kind: "word" },
        { jp: "終電[しゅうでん]", romaji: "shuuden", id: "kereta terakhir", audio: "しゅうでん", emoji: "🌙", kind: "word" }
      ]
    },
    {
      group: "Tujuan & Aktivitas Wisata",
      items: [
        { jp: "旅行先[りょこうさき]", romaji: "ryokousaki", id: "tujuan perjalanan", audio: "りょこうさき", emoji: "✈️", kind: "word" },
        { jp: "予定[よてい]", romaji: "yotei", id: "agenda / rencana", audio: "よてい", emoji: "📝", kind: "word" },
        { jp: "湖[みずうみ]", romaji: "mizuumi", id: "danau", audio: "みずうみ", emoji: "🌊", kind: "word" },
        { jp: "神社[じんじゃ]", romaji: "jinja", id: "kuil Shinto", audio: "じんじゃ", emoji: "⛩️", kind: "word" },
        { jp: "美術館[びじゅつかん]", romaji: "bijutsukan", id: "museum seni", audio: "びじゅつかん", emoji: "🖼️", kind: "word" },
        { jp: "ショー", romaji: "shoo", id: "pertunjukan", audio: "しょー", emoji: "🎭", kind: "word" },
        { jp: "ガイドツアー", romaji: "gaidotsuaa", id: "tur berpemandu", audio: "がいどつあー", emoji: "🚩", kind: "word" }
      ]
    },
    {
      group: "Pengalaman & Kesan Perjalanan",
      items: [
        { jp: "感想[かんそう]", romaji: "kansou", id: "kesan", audio: "かんそう", emoji: "💭", kind: "word" },
        { jp: "経験[けいけん]", romaji: "keiken", id: "pengalaman", audio: "けいけん", emoji: "🧭", kind: "word" },
        { jp: "思[おも]い出[で]", romaji: "omoide", id: "kenangan", audio: "おもいで", emoji: "📷", kind: "word" },
        { jp: "残念[ざんねん]", romaji: "zannen", id: "disayangkan / kecewa", audio: "ざんねん", emoji: "😔", kind: "word" },
        { jp: "最高[さいこう]", romaji: "saikou", id: "luar biasa / terbaik", audio: "さいこう", emoji: "🎉", kind: "word" },
        { jp: "感動[かんどう]", romaji: "kandou", id: "terharu / terkesan", audio: "かんどう", emoji: "🥹", kind: "word" },
        { jp: "ハッシュタグ", romaji: "hasshutagu", id: "tagar (hashtag)", audio: "はっしゅたぐ", emoji: "#️⃣", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Tiket, Pengumuman & Kesan",
      items: [
        { jp: "お客様[きゃくさま]に ご案内[あんない] いたします。", romaji: "Okyakusama ni goannai itashimasu.", id: "Kami sampaikan informasi kepada para penumpang.", audio: "おきゃくさまにごあんないいたします。", emoji: "🎙️", kind: "statement" },
        { jp: "まもなく 発車[はっしゃ] いたします。", romaji: "Mamonaku hassha itashimasu.", id: "Kereta akan segera berangkat.", audio: "まもなくはっしゃいたします。", emoji: "🚆", kind: "statement" },
        { jp: "この 電車[でんしゃ]は 京都[きょうと]に 止[と]まりますか。", romaji: "Kono densha wa Kyouto ni tomarimasu ka.", id: "Apakah kereta ini berhenti di Kyoto?", audio: "このでんしゃはきょうとにとまりますか。", emoji: "🚃", kind: "statement" },
        { jp: "中禅寺湖[ちゅうぜんじこ]に 行[い]く つもりです。", romaji: "Chuuzenjiko ni iku tsumori desu.", id: "Saya berencana pergi ke Danau Chuzenji.", audio: "ちゅうぜんじこにいくつもりです。", emoji: "⛵", kind: "statement" },
        { jp: "いろいろな ところに 行[い]けて、よかったです。", romaji: "Iroiro na tokoro ni ikete, yokatta desu.", id: "Senang sekali bisa pergi ke berbagai tempat.", audio: "いろいろなところにいけて、よかったです。", emoji: "😊", kind: "statement" },
        { jp: "ショーが 見[み]られなくて 残念[ざんねん]でした。", romaji: "Shoo ga mirarenakute zannen deshita.", id: "Sayang sekali tidak bisa menonton pertunjukannya.", audio: "しょーがみられなくてざんねんでした。", emoji: "😢", kind: "statement" },
        { jp: "思[おも]い出[で]に 残[のこ]る 旅行[りょこう]でした。", romaji: "Omoide ni nokoru ryokou deshita.", id: "Itu perjalanan yang sangat berkesan.", audio: "おもいでにのこるりょこうでした。", emoji: "🌈", kind: "statement" },
        { jp: "写真[しゃしん]を SNSに アップ しました。", romaji: "Shashin o esu-enu-esu ni appu shimashita.", id: "Saya mengunggah foto-fotonya ke media sosial.", audio: "しゃしんをえすえぬえすにあっぷしました。", emoji: "📤", kind: "statement" }
      ]
    }
  ];

  // Bab 7: Pengumuman Warga & Siaran (Can-do 28–31)
  V[7] = [
    {
      group: "Pengumuman Papan Warga & Kotak Pos",
      items: [
        { jp: "掲示板[けいじばん]", romaji: "keijiban", id: "papan pengumuman warga", audio: "けいじばん", emoji: "🪧", kind: "word" },
        { jp: "お知[し]らせ", romaji: "oshirase", id: "pemberitahuan / pengumuman", audio: "おしらせ", emoji: "📢", kind: "word" },
        { jp: "郵便受[ゆうびんう]け", romaji: "yuubin-uke", id: "kotak pos", audio: "ゆうびんうけ", emoji: "📬", kind: "word" },
        { jp: "回覧板[かいらんばん]", romaji: "kairanban", id: "papan edaran warga (kairanban)", audio: "かいらんばん", emoji: "📋", kind: "word" },
        { jp: "住民[じゅうみん]", romaji: "juumin", id: "warga / penduduk setempat", audio: "じゅうみん", emoji: "🏘️", kind: "word" },
        { jp: "町内会[ちょうないかい]", romaji: "chounaikai", id: "asosiasi rukun warga", audio: "ちょうないかい", emoji: "🤝", kind: "word" },
        { jp: "自治会[じちかい]", romaji: "jichikai", id: "pengurus lingkungan / RT", audio: "じちかい", emoji: "🏛️", kind: "word" }
      ]
    },
    {
      group: "Pemeriksaan Rumah & Utilitas",
      items: [
        { jp: "ガス点検[てんけん]", romaji: "gasu tenken", id: "pemeriksaan gas rutin", audio: "がすてんけん", emoji: "🔧", kind: "word" },
        { jp: "電気[でんき]設備[せつび]", romaji: "denki setsubi", id: "instalasi listrik", audio: "でんきせつび", emoji: "⚡", kind: "word" },
        { jp: "断水[だんすい]", romaji: "dansui", id: "penghentian aliran air", audio: "だんすい", emoji: "🚰", kind: "word" },
        { jp: "停電[ていでん]", romaji: "teiden", id: "pemadaman listrik", audio: "ていでん", emoji: "🕯️", kind: "word" },
        { jp: "工事[こうじ]", romaji: "kouji", id: "pekerjaan konstruksi / perbaikan", audio: "こうじ", emoji: "🚧", kind: "word" },
        { jp: "立[た]ち会[あ]い", romaji: "tachiai", id: "pendampingan saat pemeriksaan", audio: "たちあい", emoji: "👀", kind: "word" },
        { jp: "変更[へんこう]", romaji: "henkou", id: "perubahan (jadwal / tempat)", audio: "へんこう", emoji: "🔄", kind: "word" }
      ]
    },
    {
      group: "Siaran Radio Warga & Fasilitas Lokal",
      items: [
        { jp: "無線[むせん]放送[ほうそう]", romaji: "musen housou", id: "siaran pengeras suara daerah", audio: "むせんほうそう", emoji: "📻", kind: "word" },
        { jp: "市民[しみん]センター", romaji: "shimin sentaa", id: "pusat kegiatan warga", audio: "しみんせんたー", emoji: "🏢", kind: "word" },
        { jp: "ホール", romaji: "hooru", id: "aula / gedung serbaguna", audio: "ほーる", emoji: "🏟️", kind: "word" },
        { jp: "公民館[こうみんかん]", romaji: "kouminkan", id: "balai warga", audio: "こうみんかん", emoji: "🏫", kind: "word" },
        { jp: "スピーカー", romaji: "supiikaa", id: "pengeras suara (speaker)", audio: "すぴーかー", emoji: "🔊", kind: "word" },
        { jp: "日時[にちじ]", romaji: "nichiji", id: "tanggal dan waktu", audio: "にちじ", emoji: "🗓️", kind: "word" },
        { jp: "雨天[うてん]中止[ちゅうし]", romaji: "uten chuushi", id: "dibatalkan jika hujan", audio: "うてんちゅうし", emoji: "☔", kind: "word" }
      ]
    },
    {
      group: "Acara Lingkungan & Undangan Warga",
      items: [
        { jp: "盆踊[ぼんおど]り", romaji: "bon-odori", id: "tarian rakyat musim panas (Bon Odori)", audio: "ぼんおどり", emoji: "🏮", kind: "word" },
        { jp: "浴衣[ゆかた]", romaji: "yukata", id: "kimono katun tipis musim panas", audio: "ゆかた", emoji: "👘", kind: "word" },
        { jp: "清掃[せいそう]活動[かつどう]", romaji: "seisou katsudou", id: "kerja bakti bersih-bersih", audio: "せいそうかつどう", emoji: "🧹", kind: "word" },
        { jp: "バザー", romaji: "bazaa", id: "bazar amal / pasar murah", audio: "ばざー", emoji: "🛍️", kind: "word" },
        { jp: "防災[ぼうさい]訓練[くんれん]", romaji: "bousai kunren", id: "latihan tanggap bencana", audio: "ぼうさいくんれん", emoji: "🦺", kind: "word" },
        { jp: "近所[きんじょ]", romaji: "kinjo", id: "lingkungan sekitar / tetangga", audio: "きんじょ", emoji: "🏡", kind: "word" },
        { jp: "誘[さそ]う", romaji: "sasou", id: "mengajak / mengundang", audio: "さそう", emoji: "👋", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Pengumuman Warga & Siaran",
      items: [
        { jp: "雨[あめ]が 降[ふ]ったら、ホールで やります。", romaji: "Ame ga futtara, hooru de yarimasu.", id: "Kalau hujan turun, acaranya akan diadakan di aula.", audio: "あめがふったら、ほーるでやります。", emoji: "🌧️", kind: "statement" },
        { jp: "ガス点検[てんけん]の お知[し]らせですね。", romaji: "Gasu tenken no oshirase desu ne.", id: "Ini pengumuman pemeriksaan gas, ya.", audio: "がすてんけんのおしらせですね。", emoji: "📄", kind: "statement" },
        { jp: "さくら市民[しみん]センターから お知[し]らせします。", romaji: "Sakura Shimin Sentaa kara oshirase shimasu.", id: "Pengumuman dari Pusat Warga Sakura.", audio: "さくらしみんせんたーからおしらせします。", emoji: "🎙️", kind: "statement" },
        { jp: "都合[つごう]が 悪[わる]い 場合[ばあい]は、電話[でんわ]して ください。", romaji: "Tsugou ga warui baai wa, denwa shite kudasai.", id: "Jika berhalangan, silakan hubungi lewat telepon.", audio: "つごうがわるいばあいは、でんわしてください。", emoji: "☎️", kind: "statement" },
        { jp: "盆踊[ぼんおど]りは、何[なん]ですか。", romaji: "Bon-odori wa, nan desu ka.", id: "Bon Odori itu apa, ya?", audio: "ぼんおどりは、なんですか。", emoji: "❓", kind: "statement" },
        { jp: "いっしょに 地域[ちいき]の 掃除[そうじ]に 参加[さんか]しませんか。", romaji: "Issho ni chiiki no souji ni sanka shimasen ka.", id: "Maukah ikut kerja bakti lingkungan bersama?", audio: "いっしょにちいきのそうじにさんかしませんか。", emoji: "🧤", kind: "statement" },
        { jp: "来週[らいしゅう]の 日曜日[にちようび]、午前[ごぜん]九時[くじ]から 始[はじ]まります。", romaji: "Raishuu no nichiyoubi, gozen kuji kara hajimarimasu.", id: "Dimulai pukul sembilan pagi hari Minggu depan.", audio: "らいしゅうのにちようび、ごぜんくじからはじまります。", emoji: "🕘", kind: "statement" },
        { jp: "参加[さんか]は 無料[むりょう]で、予約[よやく]は いりません。", romaji: "Sanka wa muryou de, yoyaku wa irimasen.", id: "Keikutsertaannya gratis dan tidak perlu reservasi.", audio: "さんかはむりょうで、よやくはいりません。", emoji: "✨", kind: "statement" }
      ]
    }
  ];

  // Bab 8: Festival & Syarat Daftar (Can-do 32–37)
  V[8] = [
    {
      group: "Program & Stan Festival",
      items: [
        { jp: "国際[こくさい]交流[こうりゅう]", romaji: "kokusai kouryuu", id: "pertukaran internasional", audio: "こくさいこうりゅう", emoji: "🌍", kind: "word" },
        { jp: "チラシ", romaji: "chirashi", id: "pamflet / selebaran", audio: "ちらし", emoji: "📰", kind: "word" },
        { jp: "屋台[やたい]", romaji: "yatai", id: "kios makanan / stan jajanan", audio: "やたい", emoji: "🍢", kind: "word" },
        { jp: "出[だ]し物[もの]", romaji: "dashimono", id: "pertunjukan / sajian acara", audio: "だしもの", emoji: "🎭", kind: "word" },
        { jp: "ステージ", romaji: "suteeji", id: "panggung acara", audio: "すてーじ", emoji: "🎤", kind: "word" },
        { jp: "体験[たいけん]コーナー", romaji: "taiken koonaa", id: "stan pengalaman / workshop", audio: "たいけんこーなー", emoji: "🎨", kind: "word" },
        { jp: "スピーチコンテスト", romaji: "supiichi kontesuto", id: "lomba pidato", audio: "すぴーちこんてすと", emoji: "🏆", kind: "word" }
      ]
    },
    {
      group: "Pendaftaran & Syarat Peserta",
      items: [
        { jp: "参加[さんか]条件[じょうけん]", romaji: "sanka jouken", id: "syarat keikutsertaan", audio: "さんかじょうけん", emoji: "📜", kind: "word" },
        { jp: "申[もう]し込[こ]み", romaji: "moushikomi", id: "pendaftaran / aplikasi", audio: "もうしこみ", emoji: "✍️", kind: "word" },
        { jp: "締[し]め切[き]り", romaji: "shimekiri", id: "batas waktu / tenggat", audio: "しめきり", emoji: "⏳", kind: "word" },
        { jp: "定員[ていいん]", romaji: "teiin", id: "kuota / batas jumlah peserta", audio: "ていいん", emoji: "👥", kind: "word" },
        { jp: "先着順[せんちゃくじゅん]", romaji: "senchakujun", id: "urutan pendaftar pertama", audio: "せんちゃくじゅん", emoji: "🥇", kind: "word" },
        { jp: "対象[たいしょう]", romaji: "taishou", id: "sasaran / kategori peserta", audio: "たいしょう", emoji: "🎯", kind: "word" },
        { jp: "担当者[たんとうしゃ]", romaji: "tantousha", id: "penanggung jawab / panitia", audio: "たんとうしゃ", emoji: "🧑‍💼", kind: "word" }
      ]
    },
    {
      group: "Lokasi & Petugas Acara",
      items: [
        { jp: "会場[かいじょう]", romaji: "kaijou", id: "lokasi acara (venue)", audio: "かいじょう", emoji: "📍", kind: "word" },
        { jp: "係員[かかりいん]", romaji: "kakariin", id: "petugas acara", audio: "かかりいん", emoji: "🪪", kind: "word" },
        { jp: "受付[うけつけ]", romaji: "uketsuke", id: "meja resepsionis / registrasi", audio: "うけつけ", emoji: "🛎️", kind: "word" },
        { jp: "入口[いりぐち]", romaji: "iriguchi", id: "pintu masuk", audio: "いりぐち", emoji: "🚪", kind: "word" },
        { jp: "出口[でぐち]", romaji: "deguchi", id: "pintu keluar", audio: "でぐち", emoji: "🚶", kind: "word" },
        { jp: "案内図[あんないず]", romaji: "annaizu", id: "peta denah lokasi", audio: "あんないず", emoji: "🗺️", kind: "word" },
        { jp: "駐車場[ちゅうしゃじょう]", romaji: "chuushajou", id: "tempat parkir", audio: "ちゅうしゃじょう", emoji: "🅿️", kind: "word" }
      ]
    },
    {
      group: "Peringatan & Aturan Keselamatan",
      items: [
        { jp: "注意事項[ちゅういじこう]", romaji: "chuuijikou", id: "hal-hal yang perlu diperhatikan", audio: "ちゅういじこう", emoji: "⚠️", kind: "word" },
        { jp: "撮影[さつえい]禁止[きんし]", romaji: "satsuei kinshi", id: "dilarang memotret / merekam", audio: "さつえいきんし", emoji: "📵", kind: "word" },
        { jp: "禁煙[きんえん]", romaji: "kinen", id: "dilarang merokok", audio: "きんえん", emoji: "🚭", kind: "word" },
        { jp: "迷子[まいご]", romaji: "maigo", id: "anak hilang / tersesat", audio: "まいご", emoji: "🧒", kind: "word" },
        { jp: "熱中症[ねっちゅうしょう]", romaji: "necchuushou", id: "sengatan panas (heatstroke)", audio: "ねっちゅうしょう", emoji: "🥵", kind: "word" },
        { jp: "混雑[こんざつ]", romaji: "konzatsu", id: "kepadatan / keramaian", audio: "こんざつ", emoji: "😵", kind: "word" },
        { jp: "水分[すいぶん]補給[ほきゅう]", romaji: "suibun hokyuu", id: "minum cukup air (hidrasi)", audio: "すいぶんほきゅう", emoji: "💧", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Festival, Syarat & Kesan SNS",
      items: [
        { jp: "屋台[やたい]は どこ か 分[わ]かりますか。", romaji: "Yatai wa doko ka wakarimasu ka.", id: "Tahukah di mana lokasi stan makanannya?", audio: "やたいはどこかわかりますか。", emoji: "🍜", kind: "statement" },
        { jp: "スピーチコンテストは、もう 始[はじ]まりましたか。", romaji: "Supiichi kontesuto wa, mou hajimarimashita ka.", id: "Apakah lomba pidatonya sudah dimulai?", audio: "すぴーちこんてすとは、もうはじまりましたか。", emoji: "⏱️", kind: "statement" },
        { jp: "だれでも 参加[さんか] できますか。", romaji: "Dare demo sanka dekimasu ka.", id: "Apakah siapa saja boleh ikut berpartisipasi?", audio: "だれでもさんかできますか。", emoji: "🙋", kind: "statement" },
        { jp: "事前[じぜん]に ネットで 申[もう]し込[こ]んで ください。", romaji: "Jizen ni netto de moushikonde kudasai.", id: "Silakan mendaftar terlebih dahulu lewat internet.", audio: "じぜんにねっとでもうしこんでください。", emoji: "💻", kind: "statement" },
        { jp: "皆様[みなさま]に お願[ねが]い いたします。", romaji: "Minasama ni onegai itashimasu.", id: "Kami mohon perhatian dan kerja sama para hadirin.", audio: "みなさまにおねがいいたします。", emoji: "📢", kind: "statement" },
        { jp: "ごみは 持[も]ち帰[かえ]って ください。", romaji: "Gomi wa mochikaette kudasai.", id: "Mohon bawa pulang sampah masing-masing.", audio: "ごみはもちかえってください。", emoji: "♻️", kind: "statement" },
        { jp: "いろいろな 国[くに]の 料理[りょうり]が 食[た]べられて 楽[たの]しかったです。", romaji: "Iroiro na kuni no ryouri ga taberarete tanoshikatta desu.", id: "Seru sekali bisa mencicipi masakan dari berbagai negara.", audio: "いろいろなくにのりょうりがたべられてたのしかったです。", emoji: "😋", kind: "statement" },
        { jp: "来週[らいしゅう]も また 参加[さんか]したいと 思[おも]います。", romaji: "Raishuu mo mata sanka shitai to omoimasu.", id: "Saya ingin ikut berpartisipasi lagi minggu depan.", audio: "らいしゅうもまたさんかしたいとおもいます。", emoji: "🌟", kind: "statement" }
      ]
    }
  ];

  // Bab 9: Acara Tahunan & Ucapan (Can-do 38–42)
  V[9] = [
    {
      group: "Perayaan & Hari Besar Jepang",
      items: [
        { jp: "年中行事[ねんちゅうぎょうじ]", romaji: "nenchuugyouji", id: "acara tahunan / tradisi berkala", audio: "ねんちゅうぎょうじ", emoji: "📅", kind: "word" },
        { jp: "成人[せいじん]の日[ひ]", romaji: "Seijin no Hi", id: "Hari Kedewasaan", audio: "せいじんのひ", emoji: "🎓", kind: "word" },
        { jp: "お正月[しょうがつ]", romaji: "oshougatsu", id: "Tahun Baru Jepang", audio: "おしょうがつ", emoji: "🎍", kind: "word" },
        { jp: "大晦日[おおみそか]", romaji: "oomisoka", id: "malam pergantian tahun (31 Des)", audio: "おおみそか", emoji: "🕰️", kind: "word" },
        { jp: "節分[せつぶん]", romaji: "setsubun", id: "festival akhir musim dingin (Setsubun)", audio: "せつぶん", emoji: "🫘", kind: "word" },
        { jp: "七夕[たなばた]", romaji: "tanabata", id: "Festival Bintang (Tanabata)", audio: "たなばた", emoji: "🎋", kind: "word" },
        { jp: "クリスマス", romaji: "kurisumasu", id: "Natal", audio: "くりすます", emoji: "🎄", kind: "word" }
      ]
    },
    {
      group: "Aktivitas Akhir & Awal Tahun",
      items: [
        { jp: "年末年始[ねんまつねんし]", romaji: "nenmatsu nenshi", id: "libur akhir dan awal tahun", audio: "ねんまつねんし", emoji: "🗓️", kind: "word" },
        { jp: "大掃除[おおそうじ]", romaji: "oosouji", id: "bersih-bersih besar akhir tahun", audio: "おおそうじ", emoji: "🧽", kind: "word" },
        { jp: "帰省[きせい]", romaji: "kisei", id: "mudik / pulang ke kampung halaman", audio: "きせい", emoji: "🚄", kind: "word" },
        { jp: "初詣[はつもうで]", romaji: "hatsumoude", id: "kunjungan pertama ke kuil di awal tahun", audio: "はつもうで", emoji: "⛩️", kind: "word" },
        { jp: "除夜[じょや]の鐘[かね]", romaji: "joya no kane", id: "lonceng kuil malam Tahun Baru (108 kali)", audio: "じょやのかね", emoji: "🔔", kind: "word" },
        { jp: "年賀状[ねんがじょう]", romaji: "nengajou", id: "kartu ucapan Tahun Baru", audio: "ねんがじょう", emoji: "💌", kind: "word" },
        { jp: "お年玉[としだま]", romaji: "otoshidama", id: "uang saku Tahun Baru (angpao)", audio: "おとしだま", emoji: "🧧", kind: "word" }
      ]
    },
    {
      group: "Hidangan & Benda Khas Perayaan",
      items: [
        { jp: "おせち料理[りょうり]", romaji: "osechi ryouri", id: "hidangan kotak khusus Tahun Baru", audio: "おせちりょうり", emoji: "🍱", kind: "word" },
        { jp: "お雑煮[ぞうに]", romaji: "ozouni", id: "sup mochi Tahun Baru", audio: "おぞうに", emoji: "🥣", kind: "word" },
        { jp: "年越[としこ]しそば", romaji: "toshikoshi soba", id: "mi soba malam pergantian tahun", audio: "としこしそば", emoji: "🍜", kind: "word" },
        { jp: "鏡餅[かがみもち]", romaji: "kagamimochi", id: "tumpukan mochi dekorasi Tahun Baru", audio: "かがみもち", emoji: "🍊", kind: "word" },
        { jp: "おみくじ", romaji: "omikuji", id: "kertas ramalan keberuntungan", audio: "おみくじ", emoji: "📜", kind: "word" },
        { jp: "短冊[たんざく]", romaji: "tanzaku", id: "kertas harapan (Tanabata)", audio: "たんざく", emoji: "🎐", kind: "word" },
        { jp: "花火[はなび]", romaji: "hanabi", id: "kembang api", audio: "はなび", emoji: "🎆", kind: "word" }
      ]
    },
    {
      group: "Ucapan, Tradisi & Artikel Budaya",
      items: [
        { jp: "お祝[いわ]い", romaji: "oiwai", id: "perayaan / ucapan selamat", audio: "おいわい", emoji: "🎉", kind: "word" },
        { jp: "新年[しんねん]", romaji: "shinnen", id: "tahun baru", audio: "しんねん", emoji: "🌅", kind: "word" },
        { jp: "伝統[でんとう]", romaji: "dentou", id: "tradisi", audio: "でんとう", emoji: "🏯", kind: "word" },
        { jp: "親戚[しんせき]", romaji: "shinseki", id: "kerabat / sanak saudara", audio: "しんせき", emoji: "👨‍👩‍👧‍👦", kind: "word" },
        { jp: "記事[きじ]", romaji: "kiji", id: "artikel", audio: "きじ", emoji: "📰", kind: "word" },
        { jp: "健康[けんこう]", romaji: "kenkou", id: "kesehatan", audio: "けんこう", emoji: "💪", kind: "word" },
        { jp: "願[ねが]う", romaji: "negau", id: "berharap / berdoa", audio: "ねがう", emoji: "🙏", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Acara Tahunan & Ucapan Selamat",
      items: [
        { jp: "成人[せいじん]の日[ひ]は、何[なに]を するんですか。", romaji: "Seijin no Hi wa, nani o suru n desu ka.", id: "Apa yang dilakukan orang pada Hari Kedewasaan?", audio: "せいじんのひは、なにをするんですか。", emoji: "❓", kind: "statement" },
        { jp: "20歳[はたち]に なった 人[ひと]を お祝[いわ]い するんだよ。", romaji: "Hatachi ni natta hito o oiwai suru n da yo.", id: "Merayakan orang yang berusia 20 tahun, lho.", audio: "はたちになったひとをおいわいするんだよ。", emoji: "🥳", kind: "statement" },
        { jp: "あけまして おめでとう ございます。", romaji: "Akemashite omedetou gozaimasu.", id: "Selamat Tahun Baru.", audio: "あけましておめでとうございます。", emoji: "🥂", kind: "statement" },
        { jp: "今年[ことし]も よろしく お願[ねが]いします。", romaji: "Kotoshi mo yoroshiku onegai shimasu.", id: "Mohon kerja sama dan bantuannya juga tahun ini.", audio: "ことしもよろしくおねがいします。", emoji: "🤝", kind: "statement" },
        { jp: "よい お年[とし]を お迎[むか]え ください。", romaji: "Yoi otoshi o omukae kudasai.", id: "Selamat menyongsong tahun yang baru.", audio: "よいおとしをおむかえください。", emoji: "✨", kind: "statement" },
        { jp: "田舎[いなか]に 帰[かえ]って 家族[かぞく]で お祝[いわ]い します。", romaji: "Inaka ni kaette kazoku de oiwai shimasu.", id: "Saya pulang ke kampung halaman dan merayakan bersama keluarga.", audio: "いなかにかえってかぞくでおいわいします。", emoji: "🏠", kind: "statement" },
        { jp: "初詣[はつもうで]に 行[い]って おみくじを 引[ひ]きました。", romaji: "Hatsumoude ni itte omikuji o hikimashita.", id: "Saya pergi hatsumoude dan mengambil kertas ramalan.", audio: "はつもうでにいっておみくじをひきました。", emoji: "🥠", kind: "statement" },
        { jp: "皆様[みなさま]の 健康[けんこう]と 幸[しあわ]せを 願[ねが]って います。", romaji: "Minasama no kenkou to shiawase o negatte imasu.", id: "Saya mendoakan kesehatan dan kebahagiaan Anda semua.", audio: "みなさまのけんこうとしあわせをねがっています。", emoji: "💖", kind: "statement" }
      ]
    }
  ];

  // Bab 10: Etika & Beda Budaya (Can-do 43–46)
  V[10] = [
    {
      group: "Upacara Pernikahan, Duka & Jenguk",
      items: [
        { jp: "結婚式[けっこんしき]", romaji: "kekkonshiki", id: "upacara pernikahan", audio: "けっこんしき", emoji: "💒", kind: "word" },
        { jp: "お葬式[そうしき]", romaji: "osoushiki", id: "upacara pemakaman", audio: "おそうしき", emoji: "🕯️", kind: "word" },
        { jp: "お見舞[みま]い", romaji: "omimai", id: "menjenguk orang sakit", audio: "おみまい", emoji: "💐", kind: "word" },
        { jp: "ご祝儀[しゅうぎ]", romaji: "goshuugi", id: "amplop uang hadiah pernikahan", audio: "ごしゅうぎ", emoji: "✉️", kind: "word" },
        { jp: "お香典[こうでん]", romaji: "okouden", id: "amplop uang duka cita", audio: "おこうでん", emoji: "🤍", kind: "word" },
        { jp: "喪服[もふく]", romaji: "mofuku", id: "pakaian berkabung serba hitam", audio: "もふく", emoji: "🖤", kind: "word" },
        { jp: "招待状[しょうたいじょう]", romaji: "shoutaijou", id: "surat undangan", audio: "しょうたいじょう", emoji: "💌", kind: "word" }
      ]
    },
    {
      group: "Etika Sehari-hari & Tata Krama",
      items: [
        { jp: "マナー", romaji: "manaa", id: "tata krama / etika", audio: "まなー", emoji: "🙇", kind: "word" },
        { jp: "習慣[しゅうかん]", romaji: "shuukan", id: "kebiasaan / adat", audio: "しゅうかん", emoji: "🔄", kind: "word" },
        { jp: "食器[しょっき]", romaji: "shokki", id: "peralatan makan", audio: "しょっき", emoji: "🍽️", kind: "word" },
        { jp: "返却口[へんきゃくぐち]", romaji: "henkyakuguchi", id: "tempat pengembalian nampan / buku", audio: "へんきゃくぐち", emoji: "📥", kind: "word" },
        { jp: "チップ", romaji: "chippu", id: "uang tip", audio: "ちっぷ", emoji: "💵", kind: "word" },
        { jp: "列[れつ]", romaji: "retsu", id: "antrean / barisan", audio: "れつ", emoji: "🧍", kind: "word" },
        { jp: "音[おと]を 立[た]てる", romaji: "oto o tateru", id: "mengeluarkan bunyi (saat makan)", audio: "おとをたてる", emoji: "🍜", kind: "word" }
      ]
    },
    {
      group: "Lintas Budaya & Perbedaan",
      items: [
        { jp: "異文化[いぶんか]", romaji: "ibunka", id: "lintas budaya / budaya berbeda", audio: "いぶんか", emoji: "🌍", kind: "word" },
        { jp: "常識[じょうしき]", romaji: "joushiki", id: "norma umum / akal sehat setempat", audio: "じょうしき", emoji: "💡", kind: "word" },
        { jp: "驚[おどろ]く", romaji: "odoroku", id: "terkejut / kaget", audio: "おどろく", emoji: "😲", kind: "word" },
        { jp: "不思議[ふしぎ]", romaji: "fushigi", id: "aneh / mengherankan", audio: "ふしぎ", emoji: "🤔", kind: "word" },
        { jp: "失礼[しつれい]", romaji: "shitsurei", id: "tidak sopan / kurang sopan", audio: "しつれい", emoji: "😳", kind: "word" },
        { jp: "違[ちが]い", romaji: "chigai", id: "perbedaan", audio: "ちがい", emoji: "⚖️", kind: "word" },
        { jp: "比[くら]べる", romaji: "kuraberu", id: "membandingkan", audio: "くらべる", emoji: "🔍", kind: "word" }
      ]
    },
    {
      group: "Pakaian Formal & Benda Tradisi",
      items: [
        { jp: "スーツ", romaji: "suutsu", id: "jas setelan formal", audio: "すーつ", emoji: "🤵", kind: "word" },
        { jp: "ネクタイ", romaji: "nekutai", id: "dasi", audio: "ねくたい", emoji: "👔", kind: "word" },
        { jp: "のし袋[ぶくろ]", romaji: "noshibukuro", id: "amplop tradisional Jepang", audio: "のしぶくろ", emoji: "🧧", kind: "word" },
        { jp: "包[つつ]む", romaji: "tsutsumu", id: "membungkus", audio: "つつむ", emoji: "🎁", kind: "word" },
        { jp: "数珠[じゅず]", romaji: "juzu", id: "tasbih / rosario Buddha", audio: "じゅず", emoji: "📿", kind: "word" },
        { jp: "靴[くつ]を 脱[ぬ]ぐ", romaji: "kutsu o nugu", id: "melepas sepatu", audio: "くつをぬぐ", emoji: "👟", kind: "word" },
        { jp: "片付[かたづ]ける", romaji: "katazukeru", id: "membereskan / merapikan", audio: "かたづける", emoji: "🧹", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Etika & Perbedaan Budaya",
      items: [
        { jp: "どんな 服[ふく]を 着[き]て 行[い]けば いいですか。", romaji: "Donna fuku o kite ikeba ii desu ka.", id: "Sebaiknya memakai pakaian seperti apa saat pergi ke sana?", audio: "どんなふくをきていけばいいですか。", emoji: "👗", kind: "statement" },
        { jp: "今[いま]から お見舞[みま]いに 行[い]くんです。", romaji: "Ima kara omimai ni iku n desu.", id: "Sekarang saya mau pergi menjenguk orang sakit.", audio: "いまからおみまいにいくんです。", emoji: "🏥", kind: "statement" },
        { jp: "食器[しょっき]は 自分[じぶん]で 片付[かたづ]けなくちゃ。", romaji: "Shokki wa jibun de katazukenakucha.", id: "Peralatan makan harus dibereskan sendiri, nih.", audio: "しょっきはじぶんでかたづけなくちゃ。", emoji: "🫧", kind: "statement" },
        { jp: "国[くに]に よって 違[ちが]うんですね。", romaji: "Kuni ni yotte chigau n desu ne.", id: "Ternyata berbeda-beda tergantung negaranya, ya.", audio: "くにによってちがうんですね。", emoji: "🗺️", kind: "statement" },
        { jp: "日本[にほん]では チップを 払[はら]う 習慣[しゅうかん]が ありません。", romaji: "Nihon de wa chippu o harau shuukan ga arimasen.", id: "Di Jepang tidak ada kebiasaan memberi uang tip.", audio: "にほんではちっぷをはらうしゅうかんがありません。", emoji: "🪙", kind: "statement" },
        { jp: "そばを 音[おと]を 立[た]てて 食[た]べても 失礼[しつれい]では ありません。", romaji: "Soba o oto o tatete tabete mo shitsurei de wa arimasen.", id: "Makan soba sambil menyeruput tidak dianggap tidak sopan.", audio: "そばをおとをたててたべてもしつれいではありません。", emoji: "🥢", kind: "statement" },
        { jp: "結婚式[けっこんしき]で 白[しろ]い 服[ふく]は 着[き]ない ほうが いいです。", romaji: "Kekkonshiki de shiroi fuku wa kinai hou ga ii desu.", id: "Sebaiknya tidak memakai baju putih di acara pernikahan.", audio: "けっこんしきでしろいふくはきないほうがいいです。", emoji: "⚠️", kind: "statement" },
        { jp: "文化[ぶんか]の 違[ちが]いを 知[し]ることが できて 面白[おもしろ]かったです。", romaji: "Bunka no chigai o shiru koto ga dekite omoshirokatta desu.", id: "Menarik sekali bisa mengetahui perbedaan budaya.", audio: "ぶんかのちがいをしることができておもしろかったです。", emoji: "✨", kind: "statement" }
      ]
    }
  ];

  // Bab 11: Ukuran Baju & Barang Hilang (Can-do 47–50)
  V[11] = [
    {
      group: "Toko Pakaian, Ukuran & Warna",
      items: [
        { jp: "衣料品店[いりょうひんてん]", romaji: "iryouhinten", id: "toko pakaian", audio: "いりょうひんてん", emoji: "🏬", kind: "word" },
        { jp: "試着室[しちゃくしつ]", romaji: "shichakushitsu", id: "ruang ganti / kamar pas", audio: "しちゃくしつ", emoji: "🚪", kind: "word" },
        { jp: "サイズ", romaji: "saizu", id: "ukuran", audio: "さいず", emoji: "📏", kind: "word" },
        { jp: "丈[たけ]", romaji: "take", id: "panjang pakaian / celana", audio: "たけ", emoji: "👖", kind: "word" },
        { jp: "色違[いろちが]い", romaji: "irochigai", id: "warna lain (beda warna)", audio: "いろちがい", emoji: "🎨", kind: "word" },
        { jp: "きつい", romaji: "kitsui", id: "terlalu ketat / sempit", audio: "きつい", emoji: "😣", kind: "word" },
        { jp: "ゆるい", romaji: "yurui", id: "terlalu longgar", audio: "ゆるい", emoji: "👕", kind: "word" }
      ]
    },
    {
      group: "Kasir Mandiri, Aplikasi Poin & Cashless",
      items: [
        { jp: "セルフレジ", romaji: "serufu reji", id: "kasir mandiri (self-checkout)", audio: "せるふれじ", emoji: "🖥️", kind: "word" },
        { jp: "ポイントカードアプリ", romaji: "pointo kaado apuri", id: "aplikasi kartu poin", audio: "ぽいんとかーどあぷり", emoji: "📲", kind: "word" },
        { jp: "キャッシュレス決済[けっさい]", romaji: "kyasshuresu kessai", id: "pembayaran nontunai (cashless)", audio: "きゃっしゅれすけっさい", emoji: "💳", kind: "word" },
        { jp: "PayPay", romaji: "Peipei", id: "PayPay (aplikasi bayar QR di Jepang)", audio: "ぺいぺい", emoji: "🟡", kind: "word" },
        { jp: "バーコード", romaji: "baakoodo", id: "kode batang (barcode)", audio: "ばーこーど", emoji: "🧾", kind: "word" },
        { jp: "レジ袋[ぶくろ]", romaji: "rejibukuro", id: "kantong belanja kasir", audio: "れじぶくろ", emoji: "🛍️", kind: "word" },
        { jp: "領収書[りょうしゅうしょ]", romaji: "ryoushuusho", id: "kuitansi / struk resmi", audio: "りょうしゅうしょ", emoji: "📄", kind: "word" }
      ]
    },
    {
      group: "Masalah Belanja & Barang Hilang",
      items: [
        { jp: "落[お]とし物[もの]", romaji: "otoshimono", id: "barang jatuh / hilang", audio: "おとしもの", emoji: "🔎", kind: "word" },
        { jp: "忘[わす]れ物[もの]", romaji: "wasuremono", id: "barang tertinggal", audio: "わすれもの", emoji: "🎒", kind: "word" },
        { jp: "盗[ぬす]む", romaji: "nusumu", id: "mencuri", audio: "ぬすむ", emoji: "🚨", kind: "word" },
        { jp: "財布[さいふ]", romaji: "saifu", id: "dompet", audio: "さいふ", emoji: "👛", kind: "word" },
        { jp: "特徴[とくちょう]", romaji: "tokuchou", id: "ciri-ciri khusus", audio: "とくちょう", emoji: "📝", kind: "word" },
        { jp: "中身[なかみ]", romaji: "nakami", id: "isi (di dalam tas / dompet)", audio: "なかみ", emoji: "📦", kind: "word" },
        { jp: "交番[こうばん]", romaji: "kouban", id: "pos polisi kecil (koban)", audio: "こうばん", emoji: "👮", kind: "word" }
      ]
    },
    {
      group: "Mal & Pengumuman Dalam Toko",
      items: [
        { jp: "ショッピングモール", romaji: "shoppingu mooru", id: "pusat perbelanjaan (mal)", audio: "しょっぴんぐもーる", emoji: "🏢", kind: "word" },
        { jp: "店内[てんない]放送[ほうそう]", romaji: "tennai housou", id: "pengumuman dalam toko", audio: "てんないほうそう", emoji: "📢", kind: "word" },
        { jp: "お呼[よ]び出[だ]し", romaji: "oyobidashi", id: "panggilan kepada pelanggan", audio: "およびだし", emoji: "🎙️", kind: "word" },
        { jp: "インフォメーション", romaji: "infomeeshon", id: "meja informasi", audio: "いんふぉめーしょん", emoji: "ℹ️", kind: "word" },
        { jp: "保管[ほかん]", romaji: "hokan", id: "penyimpanan (barang temuan)", audio: "ほかん", emoji: "🗄️", kind: "word" },
        { jp: "番号[ばんごう]札[ふだ]", romaji: "bangoufuda", id: "kartu nomor antrean / kendaraan", audio: "ばんごうふだ", emoji: "🏷️", kind: "word" },
        { jp: "タイムセール", romaji: "taimuseeru", id: "diskon kilat terbatas waktu", audio: "たいむせーる", emoji: "⏰", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Belanja, Cashless & Barang Hilang",
      items: [
        { jp: "これ、着[き]て みても いいですか。", romaji: "Kore, kite mite mo ii desu ka.", id: "Boleh saya coba pakai baju ini?", audio: "これ、きてみてもいいですか。", emoji: "🪞", kind: "statement" },
        { jp: "もう 少[すこ]し 大[おお]きい サイズは ありますか。", romaji: "Mou sukoshi ookii saizu wa arimasu ka.", id: "Apakah ada ukuran yang sedikit lebih besar?", audio: "もうすこしおおきいさいずはありますか。", emoji: "➕", kind: "statement" },
        { jp: "ポイントカードを 忘[わす]れて しまいました。", romaji: "Pointo kaado o wasurete shimaimashita.", id: "Saya lupa membawa kartu poinnya.", audio: "ぽいんとかーどをわすれてしまいました。", emoji: "😅", kind: "statement" },
        { jp: "QRコード決済[けっさい]と PayPayは 使[つか]えますか。", romaji: "Kyuu-aaru koodo kessai to Peipei wa tsukaemasu ka.", id: "Apakah bisa bayar dengan QR code dan PayPay?", audio: "きゅーあーるこーどけっさいとぺいぺいはつかえますか。", emoji: "📱", kind: "statement" },
        { jp: "セルフレジで お会計[かいけい]を お願[ねが]いします。", romaji: "Serufu reji de okaikei o onegai shimasu.", id: "Silakan lakukan pembayaran di kasir mandiri.", audio: "せるふれじでおかいけいをおねがいします。", emoji: "🤖", kind: "statement" },
        { jp: "自転車[じてんしゃ]を 盗[ぬす]まれました。", romaji: "Jitensha o nusumaremashita.", id: "Sepeda saya dicuri.", audio: "じてんしゃをぬすまれました。", emoji: "🚲", kind: "statement" },
        { jp: "トイレに 忘[わす]れたと 思[おも]います。", romaji: "Toire ni wasureta to omoimasu.", id: "Sepertinya tertinggal di toilet.", audio: "といれにわすれたとおもいます。", emoji: "🚻", kind: "statement" },
        { jp: "お客様[きゃくさま]の お呼[よ]び出[だ]しを 申[もう]し上[あ]げます。", romaji: "Okyakusama no oyobidashi o moushiagemasu.", id: "Panggilan ditujukan kepada pelanggan yang terhormat.", audio: "おきゃくさまのおよびだしをもうしあげます。", emoji: "🔔", kind: "statement" }
      ]
    }
  ];

  // Bab 12: Elektronik & Aplikasi Bekas (Can-do 51–54)
  V[12] = [
    {
      group: "Peralatan Elektronik & Toko",
      items: [
        { jp: "家電[かでん]量販店[りょうはんてん]", romaji: "kaden ryouhanten", id: "toko elektronik besar", audio: "かでんりょうはんてん", emoji: "🏬", kind: "word" },
        { jp: "電気[でんき]製品[せいひん]", romaji: "denki seihin", id: "produk elektronik rumah tangga", audio: "でんきせいひん", emoji: "🔌", kind: "word" },
        { jp: "掃除機[そうじき]", romaji: "soujiki", id: "penyedot debu (vacuum cleaner)", audio: "そうじき", emoji: "🧹", kind: "word" },
        { jp: "電子[でんし]レンジ", romaji: "denshi renji", id: "oven gelombang mikro (microwave)", audio: "でんしれんじ", emoji: "♨️", kind: "word" },
        { jp: "炊飯器[すいはんき]", romaji: "suihanki", id: "penanak nasi listrik (rice cooker)", audio: "すいはんき", emoji: "🍚", kind: "word" },
        { jp: "ドライヤー", romaji: "doraiyaa", id: "pengering rambut", audio: "どらいやー", emoji: "💨", kind: "word" },
        { jp: "充電器[じゅうでんき]", romaji: "juudenki", id: "pengisi daya (charger)", audio: "じゅうでんき", emoji: "🔋", kind: "word" }
      ]
    },
    {
      group: "Perbandingan Spesifikasi & Fitur",
      items: [
        { jp: "比較表[ひかくひょう]", romaji: "hikakuhyou", id: "tabel perbandingan", audio: "ひかくひょう", emoji: "📊", kind: "word" },
        { jp: "スペック", romaji: "supekku", id: "spesifikasi teknis", audio: "すぺっく", emoji: "⚙️", kind: "word" },
        { jp: "値札[ねふだ]", romaji: "nefuda", id: "label harga", audio: "ねふだ", emoji: "🏷️", kind: "word" },
        { jp: "消費[しょうひ]電力[でんりょく]", romaji: "shouhi denryoku", id: "konsumsi daya listrik", audio: "しょうひでんりょく", emoji: "⚡", kind: "word" },
        { jp: "容量[ようりょう]", romaji: "youryou", id: "kapasitas", audio: "ようりょう", emoji: "🫙", kind: "word" },
        { jp: "重[おも]さ", romaji: "omosa", id: "berat / bobot", audio: "おもさ", emoji: "⚖️", kind: "word" },
        { jp: "機能[きのう]", romaji: "kinou", id: "fitur / fungsi", audio: "きのう", emoji: "🧩", kind: "word" }
      ]
    },
    {
      group: "Aplikasi Barang Bekas (Flea Market)",
      items: [
        { jp: "フリマアプリ", romaji: "furima apuri", id: "aplikasi pasar barang bekas (flea market)", audio: "ふりまあぷり", emoji: "📱", kind: "word" },
        { jp: "中古品[ちゅうこひん]", romaji: "chuukohin", id: "barang bekas pakai", audio: "ちゅうこひん", emoji: "♻️", kind: "word" },
        { jp: "出品[しゅっぴん]", romaji: "shuppin", id: "memajang barang untuk dijual", audio: "しゅっぴん", emoji: "📤", kind: "word" },
        { jp: "購入[こうにゅう]", romaji: "kounyuu", id: "pembelian", audio: "こうにゅう", emoji: "🛒", kind: "word" },
        { jp: "状態[じょうたい]", romaji: "joutai", id: "kondisi barang", audio: "じょうたい", emoji: "🔍", kind: "word" },
        { jp: "美品[びひん]", romaji: "bihin", id: "barang bekas kondisi sangat bagus", audio: "びひん", emoji: "✨", kind: "word" },
        { jp: "値下[ねさ]げ交渉[こうしょう]", romaji: "nesage koushou", id: "negosiasi turun harga", audio: "ねさげこうしょう", emoji: "💬", kind: "word" }
      ]
    },
    {
      group: "Garansi, Pengiriman & Diskon",
      items: [
        { jp: "保証書[ほしょうしょ]", romaji: "hoshousho", id: "kartu / surat garansi", audio: "ほしょうしょ", emoji: "📜", kind: "word" },
        { jp: "保証[ほしょう]期間[きかん]", romaji: "hoshou kikan", id: "masa garansi", audio: "ほしょうきかん", emoji: "🛡️", kind: "word" },
        { jp: "送料[そうりょう]込[こ]み", romaji: "souryou komi", id: "sudah termasuk ongkos kirim", audio: "そうりょうこみ", emoji: "📦", kind: "word" },
        { jp: "着払[ちゃくばら]い", romaji: "chakubarai", id: "ongkir dibayar penerima", audio: "ちゃくばらい", emoji: "🚚", kind: "word" },
        { jp: "発送[はっそう]", romaji: "hassou", id: "pengiriman barang", audio: "はっそう", emoji: "✉️", kind: "word" },
        { jp: "値引[ねび]き", romaji: "nebiki", id: "potongan harga / diskon", audio: "ねびき", emoji: "💸", kind: "word" },
        { jp: "ポイント還元[かんげん]", romaji: "pointo kangen", id: "cashback poin", audio: "ぽいんとかんげん", emoji: "🪙", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Konsultasi, Flea Market & Nego",
      items: [
        { jp: "どこで 買[か]ったら いいですか。", romaji: "Doko de kattara ii desu ka.", id: "Sebaiknya saya beli di mana, ya?", audio: "どこでかったらいいですか。", emoji: "❓", kind: "statement" },
        { jp: "この 掃除機[そうじき]は 軽[かる]くて 動[うご]かしやすいですよ。", romaji: "Kono soujiki wa karukute ugokashiyasui desu yo.", id: "Vacuum cleaner ini ringan dan mudah digerakkan, lho.", audio: "このそうじきはかるくてうごかしやすいですよ。", emoji: "👍", kind: "statement" },
        { jp: "スペックと 値段[ねだん]を 比較表[ひかくひょう]で 比[くら]べました。", romaji: "Supekku to nedan o hikakuhyou de kurabemashita.", id: "Saya membandingkan spesifikasi dan harganya di tabel perbandingan.", audio: "すぺっくとねだんをひかくひょうでくらべました。", emoji: "📋", kind: "statement" },
        { jp: "これ、もう 少[すこ]し 安[やす]く なりますか。", romaji: "Kore, mou sukoshi yasuku narimasu ka.", id: "Ini apakah bisa sedikit lebih murah?", audio: "これ、もうすこしやすくなりますか。", emoji: "🤝", kind: "statement" },
        { jp: "保証[ほしょう]期間[きかん]は 一年[いちねん] 付[つ]いて います。", romaji: "Hoshou kikan wa ichinen tsuite imasu.", id: "Ada masa garansi selama satu tahun.", audio: "ほしょうきかんはいちねんついています。", emoji: "✅", kind: "statement" },
        { jp: "送料[そうりょう]込[こ]みで 五千円[ごせんえん]は どうですか。", romaji: "Souryou komi de gosen-en wa dou desu ka.", id: "Bagaimana kalau lima ribu yen sudah termasuk ongkos kirim?", audio: "そうりょうこみでごせんえんはどうですか。", emoji: "💴", kind: "statement" },
        { jp: "フリマアプリで 目立[めだ]つ 傷[きず]が ないか 確認[かくにん] しました。", romaji: "Furima apuri de medatsu kizu ga nai ka kakunin shimashita.", id: "Di aplikasi barang bekas saya cek apakah ada goresan yang mencolok.", audio: "ふりまあぷりでめだつきずがないかかくにんしました。", emoji: "👀", kind: "statement" },
        { jp: "お支払[しはら]い 後[ご]、二日[ふつか] 以内[いない]に 発送[はっそう] します。", romaji: "Oshiharai go, futsuka inai ni hassou shimasu.", id: "Barang dikirim dalam waktu dua hari setelah pembayaran.", audio: "おしはらいご、ふつかいないにはっそうします。", emoji: "📬", kind: "statement" }
      ]
    }
  ];

  // Bab 13 — Fasilitas Umum & Rambu (Can-do 55–59)
  V[13] = [
    {
      group: "Fasilitas Umum & Ruangan",
      items: [
        { jp: "図書館[としょかん]", romaji: "toshokan", id: "perpustakaan", audio: "としょかん", emoji: "📚", kind: "word" },
        { jp: "体育館[たいいくかん]", romaji: "taiikukan", id: "gedung olahraga / GOR", audio: "たいいくかん", emoji: "🏟️", kind: "word" },
        { jp: "美術館[びじゅつかん]", romaji: "bijutsukan", id: "museum seni", audio: "びじゅつかん", emoji: "🖼️", kind: "word" },
        { jp: "公民館[こうみんかん]", romaji: "kouminkan", id: "balai warga / pusat komunitas", audio: "こうみんかん", emoji: "🏛️", kind: "word" },
        { jp: "展示室[てんじしつ]", romaji: "tenjishitsu", id: "ruang pameran", audio: "てんじしつ", emoji: "🎨", kind: "word" },
        { jp: "プール", romaji: "puuru", id: "kolam renang", audio: "ぷーる", emoji: "🏊", kind: "word" },
        { jp: "更衣室[こういしつ]", romaji: "kouishitsu", id: "ruang ganti pakaian", audio: "こういしつ", emoji: "🚪", kind: "word" }
      ]
    },
    {
      group: "Aturan & Peminjaman Fasilitas",
      items: [
        { jp: "利用[りよう]", romaji: "riyou", id: "penggunaan / pemakaian fasilitas", audio: "りよう", emoji: "🔑", kind: "word" },
        { jp: "規則[きそく]", romaji: "kisoku", id: "peraturan / tata tertib", audio: "きそく", emoji: "📜", kind: "word" },
        { jp: "貸出[かしだし]", romaji: "kashidashi", id: "peminjaman (buku/alat)", audio: "かしだし", emoji: "📤", kind: "word" },
        { jp: "返却[へんきゃく]", romaji: "henkyaku", id: "pengembalian (buku/alat)", audio: "へんきゃく", emoji: "📥", kind: "word" },
        { jp: "利用者[りようしゃ]カード", romaji: "riyousha kaado", id: "kartu anggota / pengguna", audio: "りようしゃかーど", emoji: "🪪", kind: "word" },
        { jp: "受付[うけつけ]", romaji: "uketsuke", id: "loket pendaftaran / resepsionis", audio: "うけつけ", emoji: "🛎️", kind: "word" },
        { jp: "ロッカー", romaji: "rokkaa", id: "loker penyimpanan", audio: "ろっかー", emoji: "🗄️", kind: "word" }
      ]
    },
    {
      group: "Bahasa Sederhana & Info Buka",
      items: [
        { jp: "やさしい 日本語[にほんご]", romaji: "yasashii nihongo", id: "bahasa Jepang sederhana", audio: "やさしいにほんご", emoji: "💬", kind: "word" },
        { jp: "案内板[あんないばん]", romaji: "annaiban", id: "papan petunjuk / informasi", audio: "あんないばん", emoji: "🪧", kind: "word" },
        { jp: "開館[かいかん]時間[じかん]", romaji: "kaikan jikan", id: "jam buka gedung", audio: "かいかんじかん", emoji: "🕘", kind: "word" },
        { jp: "休館日[きゅうかんび]", romaji: "kyuukanbi", id: "hari tutup gedung", audio: "きゅうかんび", emoji: "📅", kind: "word" },
        { jp: "無料[むりょう]", romaji: "muryou", id: "gratis", audio: "むりょう", emoji: "🆓", kind: "word" },
        { jp: "有料[ゆうりょう]", romaji: "yuuryou", id: "berbayar", audio: "ゆうりょう", emoji: "💴", kind: "word" },
        { jp: "行事[ぎょうじ]", romaji: "gyouji", id: "acara / kegiatan resmi", audio: "ぎょうじ", emoji: "🎪", kind: "word" }
      ]
    },
    {
      group: "Rambu Larangan & Keselamatan",
      items: [
        { jp: "撮影[さつえい]禁止[きんし]", romaji: "satsuei kinshi", id: "dilarang memotret / merekam", audio: "さつえいきんし", emoji: "📵", kind: "word" },
        { jp: "飲食[いんしょく]禁止[きんし]", romaji: "inshoku kinshi", id: "dilarang makan dan minum", audio: "いんしょくきんし", emoji: "🚫", kind: "word" },
        { jp: "立入禁止[たちいりきんし]", romaji: "tachiiri kinshi", id: "dilarang masuk", audio: "たちいりきんし", emoji: "⛔", kind: "word" },
        { jp: "禁煙[きんえん]", romaji: "kin'en", id: "dilarang merokok", audio: "きんえん", emoji: "🚭", kind: "word" },
        { jp: "土足厳禁[どそくげんきん]", romaji: "dosoku genkin", id: "dilarang memakai sepatu luar", audio: "どそくげんきん", emoji: "👟", kind: "word" },
        { jp: "非常口[ひじょうぐち]", romaji: "hijouguchi", id: "pintu darurat", audio: "ひじょうぐち", emoji: "🆘", kind: "word" },
        { jp: "携帯電話[けいたいでんわ]", romaji: "keitai denwa", id: "telepon genggam / ponsel", audio: "けいたいでんわ", emoji: "📱", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Fasilitas Umum & Rambu",
      items: [
        { jp: "いろいろな 資料[しりょう]を 展示[てんじ] して あります。", romaji: "Iroiro na shiryou o tenji shite arimasu.", id: "Berbagai bahan dan dokumen dipamerkan di sini.", audio: "いろいろなしりょうをてんじしてあります。", emoji: "🗂️", kind: "statement" },
        { jp: "この ホールは 市[し]の 行事[ぎょうじ]に 使[つか]われて います。", romaji: "Kono hooru wa shi no gyouji ni tsukawarete imasu.", id: "Aula ini digunakan untuk acara kota.", audio: "このほーるはしのぎょうじにつかわれています。", emoji: "🏢", kind: "statement" },
        { jp: "ジムを はじめて 利用[りよう] するんですが、ルールを 教[おし]えて ください。", romaji: "Jimu o hajimete riyou suru n desu ga, ruuru o oshiete kudasai.", id: "Saya baru pertama kali memakai gym, tolong jelaskan aturannya.", audio: "じむをはじめてりようするんですが、るーるをおしえてください。", emoji: "🏋️", kind: "statement" },
        { jp: "本[ほん]は 一人[ひとり] 十冊[じゅっさつ]まで 借[か]りられます。", romaji: "Hon wa hitori jussatsu made kariraremasu.", id: "Buku bisa dipinjam hingga sepuluh buah per orang.", audio: "ほんはひとりじゅっさつまでかりられます。", emoji: "📖", kind: "statement" },
        { jp: "貸出[かしだし] 期間[きかん]は 二週間[にしゅうかん]です。", romaji: "Kashidashi kikan wa nishuukan desu.", id: "Masa peminjaman adalah dua minggu.", audio: "かしだしきかんはにしゅうかんです。", emoji: "⏳", kind: "statement" },
        { jp: "館内[かんない]では フラッシュ 撮影[さつえい]を ご遠慮[えんりょ] ください。", romaji: "Kannai de wa furasshu satsuei o goenryo kudasai.", id: "Mohon hindari memotret dengan lampu kilat di dalam gedung.", audio: "かんないではふらっしゅさつえいをごえんりょください。", emoji: "📸", kind: "statement" },
        { jp: "やさしい 日本語[にほんご]の 案内[あんない]が あって 分[わ]かりやすいです。", romaji: "Yasashii nihongo no annai ga atte wakariyasui desu.", id: "Karena ada panduan bahasa Jepang sederhana, jadi mudah dipahami.", audio: "やさしいにほんごのあんないがあってわかりやすいです。", emoji: "👍", kind: "statement" },
        { jp: "閉館[へいかん] 後[ご]も 返却[へんきゃく] ポストに 本[ほん]を 返[かえ]せます。", romaji: "Heikan go mo henkyaku posuto ni hon o kaesemasu.", id: "Setelah jam tutup pun, buku bisa dikembalikan lewat kotak pengembalian.", audio: "へいかんごもへんきゃくぽすとにほんをかえせます。", emoji: "📮", kind: "statement" }
      ]
    }
  ];

  // Bab 14 — Kurir, Salon & Layanan Asing (Can-do 60–63)
  V[14] = [
    {
      group: "Kurir, QR Redelivery & Loker Paket",
      items: [
        { jp: "宅配便[たくはいびん]", romaji: "takuhaibin", id: "layanan kurir / antar paket", audio: "たくはいびん", emoji: "📦", kind: "word" },
        { jp: "不在[ふざい]連絡票[れんらくひょう]", romaji: "fuzai renrakuhyou", id: "slip pemberitahuan gagal antar", audio: "ふざいれんらくひょう", emoji: "📄", kind: "word" },
        { jp: "再配達[さいはいたつ]", romaji: "saihaitatsu", id: "pengiriman ulang paket", audio: "さいはいたつ", emoji: "🔄", kind: "word" },
        { jp: "QRコード", romaji: "kyuu-aaru koodo", id: "kode QR (untuk pesan ulang antar)", audio: "きゅーあーるこーど", emoji: "📲", kind: "word" },
        { jp: "宅配[たくはい]ボックス", romaji: "takuhai bokkusu", id: "loker paket otomatis (parcel locker)", audio: "たくはいぼっくす", emoji: "🗄️", kind: "word" },
        { jp: "追跡[ついせき]番号[ばんごう]", romaji: "tsuiseki bangou", id: "nomor resi pelacakan", audio: "ついせきばんごう", emoji: "🔢", kind: "word" },
        { jp: "受取[うけとり]", romaji: "uketori", id: "pengambilan / penerimaan barang", audio: "うけとり", emoji: "🤲", kind: "word" }
      ]
    },
    {
      group: "Layanan Harian & Laundry",
      items: [
        { jp: "クリーニング", romaji: "kuriiningu", id: "jasa laundry / cuci kering", audio: "くりーにんぐ", emoji: "🧺", kind: "word" },
        { jp: "空気入[くうきい]れ", romaji: "kuuki-ire", id: "pompa angin sepeda", audio: "くうきいれ", emoji: "🚲", kind: "word" },
        { jp: "修理[しゅうり]", romaji: "shuuri", id: "perbaikan / servis", audio: "しゅうり", emoji: "🔧", kind: "word" },
        { jp: "料金[りょうきん]", romaji: "ryoukin", id: "tarif / biaya layanan", audio: "りょうきん", emoji: "💰", kind: "word" },
        { jp: "預[あず]ける", romaji: "azukeru", id: "menitipkan (barang/cucian)", audio: "あずける", emoji: "🛍️", kind: "word" },
        { jp: "仕上[しあ]げ", romaji: "shiage", id: "penyelesaian / hasil akhir cuci", audio: "しあげ", emoji: "✨", kind: "word" },
        { jp: "窓口[まどぐち]", romaji: "madoguchi", id: "loket pelayanan", audio: "まどぐち", emoji: "🪟", kind: "word" }
      ]
    },
    {
      group: "Salon & Potong Rambut",
      items: [
        { jp: "美容院[びよういん]", romaji: "biyouin", id: "salon kecantikan / rambut", audio: "びよういん", emoji: "💇", kind: "word" },
        { jp: "理髪店[りはつてん]", romaji: "rihatsuten", id: "tukang cukur / barbershop", audio: "りはつてん", emoji: "💈", kind: "word" },
        { jp: "前髪[まえがみ]", romaji: "maegami", id: "poni depan", audio: "まえがみ", emoji: "✂️", kind: "word" },
        { jp: "長[なが]さ", romaji: "nagasa", id: "panjang rambut", audio: "ながさ", emoji: "📏", kind: "word" },
        { jp: "髪型[かみがた]", romaji: "kamigata", id: "model / gaya rambut", audio: "かみがた", emoji: "🪞", kind: "word" },
        { jp: "シャンプー", romaji: "shanpuu", id: "sampo / cuci rambut", audio: "しゃんぷー", emoji: "🧴", kind: "word" },
        { jp: "すく", romaji: "suku", id: "menipiskan rambut", audio: "すく", emoji: "💨", kind: "word" }
      ]
    },
    {
      group: "Layanan Warga Asing",
      items: [
        { jp: "国際[こくさい]交流[こうりゅう]協会[きょうかい]", romaji: "kokusai kouryuu kyoukai", id: "asosiasi pertukaran internasional", audio: "こくさいこうりゅうきょうかい", emoji: "🌍", kind: "word" },
        { jp: "相談[そうだん]", romaji: "soudan", id: "konsultasi", audio: "そうだん", emoji: "🗣️", kind: "word" },
        { jp: "通訳[つうやく]", romaji: "tsuuyaku", id: "penerjemah lisan", audio: "つうやく", emoji: "🎧", kind: "word" },
        { jp: "翻訳[ほんやく]", romaji: "honyaku", id: "terjemahan tertulis", audio: "ほんやく", emoji: "📝", kind: "word" },
        { jp: "多言語[たげんご]", romaji: "tagengo", id: "multibahasa", audio: "たげんご", emoji: "🌐", kind: "word" },
        { jp: "支援[しえん]", romaji: "shien", id: "dukungan / bantuan", audio: "しえん", emoji: "🤝", kind: "word" },
        { jp: "手続[てつづ]き", romaji: "tetsuzuki", id: "prosedur administrasi", audio: "てつづき", emoji: "📋", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Kurir, Salon & Layanan Asing",
      items: [
        { jp: "不在[ふざい]連絡票[れんらくひょう]の QRコードから 再配達[さいはいたつ]を 申[もう]し込[こ]みました。", romaji: "Fuzai renrakuhyou no kyuu-aaru koodo kara saihaitatsu o moushikomimashita.", id: "Saya mengajukan pengiriman ulang lewat kode QR di slip gagal antar.", audio: "ふざいれんらくひょうのきゅーあーるこーどからさいはいたつをもうしこみました。", emoji: "📱", kind: "statement" },
        { jp: "荷物[にもつ]は 宅配[たくはい]ボックスに 入[い]れて おいて ください。", romaji: "Nimotsu wa takuhai bokkusu ni irete oite kudasai.", id: "Tolong masukkan paketnya ke dalam loker paket.", audio: "にもつはたくはいぼっくすにいれておいてください。", emoji: "📬", kind: "statement" },
        { jp: "自転車[じてんしゃ]の 空気[くうき]を 入[い]れたいんですが、貸[か]して もらえますか。", romaji: "Jitensha no kuuki o iretai n desu ga, kashite moraemasu ka.", id: "Saya mau memompa ban sepeda, boleh pinjam pompanya?", audio: "じてんしゃのくうきをいれたいんですが、かしてもらえますか。", emoji: "🛞", kind: "statement" },
        { jp: "この スーツの クリーニング、いつ できますか。", romaji: "Kono suutsu no kuriiningu, itsu dekimasu ka.", id: "Kapan laundry setelan jas ini selesai?", audio: "このすーつのくりーにんぐ、いつできますか。", emoji: "👔", kind: "statement" },
        { jp: "前髪[まえがみ]は、もう 少[すこ]し 短[みじか]く 切[き]って もらえますか。", romaji: "Maegami wa, mou sukoshi mijikaku kitte moraemasu ka.", id: "Bisakah poni depannya dipotong sedikit lebih pendek?", audio: "まえがみは、もうすこしみじかくきってもらえますか。", emoji: "💁", kind: "statement" },
        { jp: "全体的[ぜんたいてき]に 少[すこ]し すいて、後[うし]ろは そろえて ください。", romaji: "Zentaiteki ni sukoshi suite, ushiro wa soroete kudasai.", id: "Tolong tipiskan sedikit seluruhnya dan rapikan bagian belakangnya.", audio: "ぜんたいてきにすこしすいて、うしろはそろえてください。", emoji: "👌", kind: "statement" },
        { jp: "国際[こくさい]交流[こうりゅう]協会[きょうかい]で、生活[せいかつ]の 相談[そうだん]が できます。", romaji: "Kokusai kouryuu kyoukai de, seikatsu no soudan ga dekimasu.", id: "Di asosiasi pertukaran internasional bisa berkonsultasi soal kehidupan.", audio: "こくさいこうりゅうきょうかいで、せいかつのそうだんができます。", emoji: "💬", kind: "statement" },
        { jp: "病院[びょういん]へ 行[い]く とき、多言語[たげんご] 通訳[つうやく] サービスが 便利[べんり]です。", romaji: "Byouin e iku toki, tagengo tsuuyaku saabisu ga benri desu.", id: "Saat pergi ke rumah sakit, layanan penerjemah multibahasa sangat membantu.", audio: "びょういんへいくとき、たげんごつうやくさーびすがべんりです。", emoji: "🏥", kind: "statement" }
      ]
    }
  ];

  // Bab 15 — Hemat Energi & Pilah Sampah (Can-do 64–67)
  V[15] = [
    {
      group: "Hemat Energi & Listrik",
      items: [
        { jp: "節電[せつでん]", romaji: "setsuden", id: "hemat listrik", audio: "せつでん", emoji: "💡", kind: "word" },
        { jp: "省[しょう]エネ", romaji: "shou-ene", id: "hemat energi", audio: "しょうえね", emoji: "🔋", kind: "word" },
        { jp: "エアコン", romaji: "eakon", id: "pendingin ruangan / AC", audio: "えあこん", emoji: "❄️", kind: "word" },
        { jp: "温度[おんど]", romaji: "ondo", id: "suhu / temperatur", audio: "おんど", emoji: "🌡️", kind: "word" },
        { jp: "電源[でんげん]", romaji: "dengen", id: "sakelar daya / sumber listrik", audio: "でんげん", emoji: "🔌", kind: "word" },
        { jp: "つけっぱなし", romaji: "tsukeppanashi", id: "dibiarkan menyala terus", audio: "つけっぱなし", emoji: "⚡", kind: "word" },
        { jp: "節水[せっすい]", romaji: "sessui", id: "hemat air", audio: "せっすい", emoji: "💧", kind: "word" }
      ]
    },
    {
      group: "Kebiasaan Ramah Lingkungan",
      items: [
        { jp: "環境[かんきょう]", romaji: "kankyou", id: "lingkungan hidup", audio: "かんきょう", emoji: "🌿", kind: "word" },
        { jp: "マイバッグ", romaji: "maibaggu", id: "tas belanja sendiri", audio: "まいばっぐ", emoji: "👜", kind: "word" },
        { jp: "マイボトル", romaji: "maibotoru", id: "botol minum sendiri", audio: "まいぼとる", emoji: "🫗", kind: "word" },
        { jp: "リサイクル", romaji: "risaikuru", id: "daur ulang", audio: "りさいくる", emoji: "♻️", kind: "word" },
        { jp: "再利用[さいりよう]", romaji: "sairiyou", id: "penggunaan kembali", audio: "さいりよう", emoji: "🔁", kind: "word" },
        { jp: "エコ活動[かつどう]", romaji: "eko katsudou", id: "kegiatan ramah lingkungan", audio: "えこかつどう", emoji: "🌱", kind: "word" },
        { jp: "もったいない", romaji: "mottainai", id: "sayang / mubazir", audio: "もったいない", emoji: "😮", kind: "word" }
      ]
    },
    {
      group: "Jenis & Pemilahan Sampah",
      items: [
        { jp: "分別[ぶんべつ]", romaji: "bunbetsu", id: "pemilahan sampah", audio: "ぶんべつ", emoji: "🗂️", kind: "word" },
        { jp: "燃[も]える ごみ", romaji: "moeru gomi", id: "sampah yang bisa dibakar", audio: "もえるごみ", emoji: "🔥", kind: "word" },
        { jp: "燃[も]えない ごみ", romaji: "moenai gomi", id: "sampah yang tidak bisa dibakar", audio: "もえないごみ", emoji: "🪨", kind: "word" },
        { jp: "資源[しげん]ごみ", romaji: "shigen gomi", id: "sampah daur ulang / bernilai", audio: "しげんごみ", emoji: "📦", kind: "word" },
        { jp: "粗大[そだい]ごみ", romaji: "sodai gomi", id: "sampah ukuran besar", audio: "そだいごみ", emoji: "🛋️", kind: "word" },
        { jp: "ペットボトル", romaji: "petto botoru", id: "botol plastik PET", audio: "ぺっとぼとる", emoji: "🧴", kind: "word" },
        { jp: "缶[かん]", romaji: "kan", id: "kaleng", audio: "かん", emoji: "🥫", kind: "word" }
      ]
    },
    {
      group: "Jadwal, Aturan & Aplikasi Sampah",
      items: [
        { jp: "分別[ぶんべつ]アプリ", romaji: "bunbetsu apuri", id: "aplikasi panduan pilah sampah", audio: "ぶんべつあぷり", emoji: "📱", kind: "word" },
        { jp: "収集日[しゅうしゅうび]", romaji: "shuushuubi", id: "hari pengangkutan sampah", audio: "しゅうしゅうび", emoji: "🗓️", kind: "word" },
        { jp: "集積所[しゅうせきじょ]", romaji: "shuusekijo", id: "tempat pembuangan sampah bersama", audio: "しゅうせきじょ", emoji: "🗑️", kind: "word" },
        { jp: "指定袋[していぶくろ]", romaji: "shiteibukuro", id: "kantong sampah resmi daerah", audio: "していぶくろ", emoji: "🛍️", kind: "word" },
        { jp: "捨[す]てる", romaji: "suteru", id: "membuang", audio: "すてる", emoji: "🚮", kind: "word" },
        { jp: "洗[あら]う", romaji: "arau", id: "mencuci / membilas", audio: "あらう", emoji: "🧼", kind: "word" },
        { jp: "はがす", romaji: "hagasu", id: "melepas / mengelupas (label)", audio: "はがす", emoji: "🏷️", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Eco & Pilah Sampah",
      items: [
        { jp: "会議室[かいぎしつ]の 電気[でんき]が ついた ままでした。", romaji: "Kaigishitsu no denki ga tsuita mama deshita.", id: "Lampu ruang rapat dibiarkan menyala terus.", audio: "かいぎしつのでんきがついたままでした。", emoji: "⚠️", kind: "statement" },
        { jp: "水[みず]が 出[だ]しっぱなしですよ。もったいないです。", romaji: "Mizu ga dashippanashi desu yo. Mottainai desu.", id: "Airnya dibiarkan mengalir terus, lho. Mubazir.", audio: "みずがだしっぱなしですよ。もったいないです。", emoji: "🚰", kind: "statement" },
        { jp: "エアコンの 温度[おんど]は 28度[ど]に して います。", romaji: "Eakon no ondo wa nijuuhachi-do ni shite imasu.", id: "Suhu AC diatur ke 28 derajat.", audio: "えあこんのおんどはにじゅうはちどにしています。", emoji: "🌬️", kind: "statement" },
        { jp: "分別[ぶんべつ]アプリで ごみの 収集日[しゅうしゅうび]を 確認[かくにん] しました。", romaji: "Bunbetsu apuri de gomi no shuushuubi o kakunin shimashita.", id: "Saya mengecek jadwal pengangkutan sampah di aplikasi pilah sampah.", audio: "ぶんべつあぷりでごみのしゅうしゅうびをかくにんしました。", emoji: "📲", kind: "statement" },
        { jp: "この 傘[かさ]は どうやって 捨[す]てれば いいですか。", romaji: "Kono kasa wa dou yatte sutereba ii desu ka.", id: "Bagaimana cara membuang payung ini?", audio: "このかさはどうやってすてればいいですか。", emoji: "☂️", kind: "statement" },
        { jp: "ペットボトルは ラベルと キャップを はがして 洗[あら]います。", romaji: "Petto botoru wa raberu to kyappu o hagashite araimasu.", id: "Botol PET dilepas label dan tutupnya lalu dibilas.", audio: "ぺっとぼとるはらべるときゃっぷをはがしてあらいます。", emoji: "✨", kind: "statement" },
        { jp: "粗大[そだい]ごみを 出[だ]す とき、コンビニで シールを 買[か]います。", romaji: "Sodai gomi o dasu toki, konbini de shiiru o kaimasu.", id: "Saat membuang sampah besar, kita membeli stiker di minimarket.", audio: "そだいごみをだすとき、こんびにでしーるをかいます。", emoji: "🏪", kind: "statement" },
        { jp: "プラスチックを 減[へ]らす ために マイバッグを 持[も]ち歩[ある]いて います。", romaji: "Purasuchikku o herasu tame ni maibaggu o mochiaruite imasu.", id: "Demi mengurangi plastik, saya selalu membawa tas belanja sendiri.", audio: "ぷらすちっくをへらすためにまいばっぐをもちあるいています。", emoji: "🌍", kind: "statement" }
      ]
    }
  ];

  // Bab 16 — Gempa, Latihan & Evakuasi (Can-do 68–72)
  V[16] = [
    {
      group: "Peringatan & Jenis Bencana",
      items: [
        { jp: "緊急[きんきゅう]地震[じしん]速報[そくほう]", romaji: "kinkyuu jishin sokuhou", id: "peringatan dini gempa darurat", audio: "きんきゅうじしんそくほう", emoji: "🚨", kind: "word" },
        { jp: "地震[じしん]", romaji: "jishin", id: "gempa bumi", audio: "じしん", emoji: "🫨", kind: "word" },
        { jp: "津波[つなみ]", romaji: "tsunami", id: "tsunami", audio: "つなみ", emoji: "🌊", kind: "word" },
        { jp: "揺[ゆ]れ", romaji: "yure", id: "guncangan", audio: "ゆれ", emoji: "📳", kind: "word" },
        { jp: "余震[よしん]", romaji: "yoshin", id: "gempa susulan", audio: "よしん", emoji: "⚠️", kind: "word" },
        { jp: "停電[ていでん]", romaji: "teiden", id: "pemadaman listrik", audio: "ていでん", emoji: "🔌", kind: "word" },
        { jp: "災害[さいがい]", romaji: "saigai", id: "bencana alam", audio: "さいがい", emoji: "🆘", kind: "word" }
      ]
    },
    {
      group: "Latihan & Lokasi Evakuasi",
      items: [
        { jp: "避難[ひなん]訓練[くんれん]", romaji: "hinan kunren", id: "latihan evakuasi bencana", audio: "ひなんくんれん", emoji: "🏃", kind: "word" },
        { jp: "避難所[ひなんじょ]", romaji: "hinanjo", id: "tempat pengungsian / shelter", audio: "ひなんじょ", emoji: "🏫", kind: "word" },
        { jp: "避難[ひなん]経路[けいろ]", romaji: "hinan keiro", id: "jalur evakuasi", audio: "ひなんけいろ", emoji: "🧭", kind: "word" },
        { jp: "非常[ひじょう]階段[かいだん]", romaji: "hijou kaidan", id: "tangga darurat", audio: "ひじょうかいだん", emoji: "🪜", kind: "word" },
        { jp: "集合[しゅうごう]場所[ばしょ]", romaji: "shuugou basho", id: "titik kumpul evakuasi", audio: "しゅうごうばしょ", emoji: "📍", kind: "word" },
        { jp: "点呼[てんこ]", romaji: "tenko", id: "absensi / cek kehadiran darurat", audio: "てんこ", emoji: "📋", kind: "word" },
        { jp: "高台[たかだい]", romaji: "takadai", id: "dataran tinggi", audio: "たかだい", emoji: "⛰️", kind: "word" }
      ]
    },
    {
      group: "Peta Bahaya & Perlengkapan Darurat",
      items: [
        { jp: "ハザードマップ", romaji: "hazaado mappu", id: "peta rawan bencana (hazard map)", audio: "はざーどまっぷ", emoji: "🗺️", kind: "word" },
        { jp: "防災[ぼうさい]グッズ", romaji: "bousai guzzu", id: "perlengkapan kesiapsiagaan bencana", audio: "ぼうさいぐっず", emoji: "🎒", kind: "word" },
        { jp: "懐中[かいちゅう]電灯[でんとう]", romaji: "kaichuu dentou", id: "senter", audio: "かいちゅうでんとう", emoji: "🔦", kind: "word" },
        { jp: "非常食[ひじょうしょく]", romaji: "hijoushoku", id: "makanan darurat tahan lama", audio: "ひじょうしょく", emoji: "🥫", kind: "word" },
        { jp: "飲料水[いんりょうすい]", romaji: "inryousui", id: "air minum cadangan", audio: "いんりょうすい", emoji: "🧴", kind: "word" },
        { jp: "ラジオ", romaji: "rajio", id: "radio (info darurat)", audio: "らじお", emoji: "📻", kind: "word" },
        { jp: "ヘルメット", romaji: "herumetto", id: "helm pelindung kepala", audio: "へるめっと", emoji: "⛑️", kind: "word" }
      ]
    },
    {
      group: "Tindakan Keselamatan & Kabar",
      items: [
        { jp: "あわてる", romaji: "awateru", id: "panik / tergesa-gesa", audio: "あわてる", emoji: "😰", kind: "word" },
        { jp: "頭[あたま]を 守[まも]る", romaji: "atama o mamoru", id: "melindungi kepala", audio: "あたまをまもる", emoji: "🛡️", kind: "word" },
        { jp: "机[つくえ]の 下[した]", romaji: "tsukue no shita", id: "di bawah meja", audio: "つくえのした", emoji: "🪑", kind: "word" },
        { jp: "落[お]ちる", romaji: "ochiru", id: "jatuh (benda dari atas)", audio: "おちる", emoji: "📉", kind: "word" },
        { jp: "割[わ]れる", romaji: "wareru", id: "pecah (kaca/jendela)", audio: "われる", emoji: "💥", kind: "word" },
        { jp: "安否[あんぴ]確認[かくにん]", romaji: "anpi kakunin", id: "konfirmasi keselamatan", audio: "あんぴかくにん", emoji: "📞", kind: "word" },
        { jp: "防災[ぼうさい]パンフレット", romaji: "bousai panfuretto", id: "brosur kesiapsiagaan bencana", audio: "ぼうさいぱんふれっと", emoji: "📖", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Gempa, Latihan & Evakuasi",
      items: [
        { jp: "緊急[きんきゅう]地震[じしん]速報[そくほう]です。強[つよ]い 揺[ゆ]れに 警戒[けいかい] して ください。", romaji: "Kinkyuu jishin sokuhou desu. Tsuyoi yure ni keikai shite kudasai.", id: "Peringatan dini gempa darurat. Waspadai guncangan kuat.", audio: "きんきゅうじしんそくほうです。つよいゆれにけいかいしてください。", emoji: "📢", kind: "statement" },
        { jp: "地震[じしん]が 来[き]ても、あわてて 動[うご]かないで ください。", romaji: "Jishin ga kite mo, awatete ugokanaide kudasai.", id: "Meski terjadi gempa, jangan bergerak dengan panik.", audio: "じしんがきても、あわててうごかないでください。", emoji: "🛑", kind: "statement" },
        { jp: "まず 机[つくえ]の 下[した]に 入[はい]って、頭[あたま]を 守[まも]って ください。", romaji: "Mazu tsukue no shita ni haitte, atama o mamotte kudasai.", id: "Pertama, masuk ke bawah meja dan lindungi kepala Anda.", audio: "まずつくえのしたにはいって、あたまをまもってください。", emoji: "🙏", kind: "statement" },
        { jp: "エレベーターは 使[つか]わないで、階段[かいだん]で 逃[に]げて ください。", romaji: "Erebeetaa wa tsukawanaide, kaidan de nigete kudasai.", id: "Jangan gunakan lift, mengungsilah lewat tangga.", audio: "えれべーたーはつかわないで、かいだんでにげてください。", emoji: "🚫", kind: "statement" },
        { jp: "この 近[ちか]くの 避難所[ひなんじょ]は どこですか。", romaji: "Kono chikaku no hinanjo wa doko desu ka.", id: "Di mana lokasi tempat pengungsian terdekat?", audio: "このちかくのひなんじょはどこですか。", emoji: "❓", kind: "statement" },
        { jp: "事前[じぜん]に ハザードマップで 危険[きけん]な 場所[ばしょ]を 調[しら]べて おきます。", romaji: "Jizen ni hazaado mappu de kiken na basho o shirabete okimasu.", id: "Sebelumnya saya memeriksa lokasi berbahaya lewat peta rawan bencana.", audio: "じぜんにはざーどまっぷできけんなばしょをしらべておきます。", emoji: "🔍", kind: "statement" },
        { jp: "三日分[みっかぶん]の 飲料水[いんりょうすい]と 非常食[ひじょうしょく]を 準備[じゅんび] して あります。", romaji: "Mikkabun no inryousui to hijoushoku o junbi shite arimasu.", id: "Air minum dan makanan darurat untuk tiga hari sudah disiapkan.", audio: "みっかぶんのいんりょうすいとひじょうしょくをじゅんびしてあります。", emoji: "✅", kind: "statement" },
        { jp: "今朝[けさ] 職場[しょくば]で 避難[ひなん]訓練[くんれん]が ありました。", romaji: "Kesa shokuba de hinan kunren ga arimashita.", id: "Tadi pagi ada latihan evakuasi di tempat kerja.", audio: "けさしょくばでひなんくんれんがありました。", emoji: "🏢", kind: "statement" }
      ]
    }
  ];

  // Bab 17 — Perubahan Diri & Kabar Guru (Can-do 73–75)
  V[17] = [
    {
      group: "Perubahan Hidup & Kemampuan",
      items: [
        { jp: "変化[へんか]", romaji: "henka", id: "perubahan", audio: "へんか", emoji: "🔄", kind: "word" },
        { jp: "慣[な]れる", romaji: "nareru", id: "menjadi terbiasa", audio: "なれる", emoji: "😊", kind: "word" },
        { jp: "上達[じょうたつ]する", romaji: "joutatsu suru", id: "berkembang / meningkat mahir", audio: "じょうたつする", emoji: "📈", kind: "word" },
        { jp: "成長[せいちょう]", romaji: "seichou", id: "pertumbuhan / perkembangan diri", audio: "せいちょう", emoji: "🌱", kind: "word" },
        { jp: "自信[じしん]", romaji: "jishin", id: "kepercayaan diri", audio: "じしん", emoji: "💪", kind: "word" },
        { jp: "前[まえ]より", romaji: "mae yori", id: "dibanding sebelumnya", audio: "まえより", emoji: "⏪", kind: "word" },
        { jp: "ずいぶん", romaji: "zuibun", id: "cukup banyak / sangat", audio: "ずいぶん", emoji: "✨", kind: "word" }
      ]
    },
    {
      group: "Adaptasi & Pengalaman di Jepang",
      items: [
        { jp: "暮[く]らし", romaji: "kurashi", id: "kehidupan sehari-hari", audio: "くらし", emoji: "🏡", kind: "word" },
        { jp: "大変[たいへん]", romaji: "taihen", id: "berat / melelahkan / sulit", audio: "たいへん", emoji: "😓", kind: "word" },
        { jp: "苦労[くろう]", romaji: "kurou", id: "kesulitan / jerih payah", audio: "くろう", emoji: "🥲", kind: "word" },
        { jp: "経験[けいけん]", romaji: "keiken", id: "pengalaman", audio: "けいけん", emoji: "🧭", kind: "word" },
        { jp: "思[おも]い出[で]", romaji: "omoide", id: "kenangan", audio: "おもいで", emoji: "📸", kind: "word" },
        { jp: "乗[の]り越[こ]える", romaji: "norikoeru", id: "mengatasi / melewati kesulitan", audio: "のりこえる", emoji: "🏔️", kind: "word" },
        { jp: "支[ささ]える", romaji: "sasaeru", id: "mendukung / menopang", audio: "ささえる", emoji: "🤝", kind: "word" }
      ]
    },
    {
      group: "Perkembangan di Tempat Kerja",
      items: [
        { jp: "仕事[しごと]ぶり", romaji: "shigotoburi", id: "cara / performa kerja", audio: "しごとぶり", emoji: "💼", kind: "word" },
        { jp: "担当[たんとう]", romaji: "tantou", id: "penanggung jawab / bagian", audio: "たんとう", emoji: "🧑‍💼", kind: "word" },
        { jp: "任[まか]せる", romaji: "makaseru", id: "mempercayakan tugas", audio: "まかせる", emoji: "🎯", kind: "word" },
        { jp: "後輩[こうはい]", romaji: "kouhai", id: "junior", audio: "こうはい", emoji: "🙋", kind: "word" },
        { jp: "協力[きょうりょく]", romaji: "kyouryoku", id: "kerja sama", audio: "きょうりょく", emoji: "👥", kind: "word" },
        { jp: "責任[せきにん]", romaji: "sekinin", id: "tanggung jawab", audio: "せきにん", emoji: "🛡️", kind: "word" },
        { jp: "順調[じゅんちょう]", romaji: "junchou", id: "lancar / berjalan baik", audio: "じゅんちょう", emoji: "✅", kind: "word" }
      ]
    },
    {
      group: "Kabar Terbaru & Pesan ke Guru",
      items: [
        { jp: "近況[きんきょう]報告[ほうこく]", romaji: "kinkyou houkoku", id: "laporan kabar terbaru", audio: "きんきょうほうこく", emoji: "✉️", kind: "word" },
        { jp: "ご無沙汰[ぶさた]", romaji: "gobusata", id: "lama tidak berkabar", audio: "ごぶさた", emoji: "🕰️", kind: "word" },
        { jp: "感謝[かんしゃ]", romaji: "kansha", id: "rasa terima kasih", audio: "かんしゃ", emoji: "🙏", kind: "word" },
        { jp: "おかげさまで", romaji: "okagesama de", id: "berkat Anda / puji Tuhan", audio: "おかげさまで", emoji: "🌸", kind: "word" },
        { jp: "応援[おうえん]", romaji: "ouen", id: "dukungan / semangat", audio: "おうえん", emoji: "📣", kind: "word" },
        { jp: "連絡[れんらく]", romaji: "renraku", id: "kontak / kabar", audio: "れんらく", emoji: "📱", kind: "word" },
        { jp: "先生[せんせい]", romaji: "sensei", id: "guru / pengajar", audio: "せんせい", emoji: "🧑‍🏫", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Perubahan & Kabar Guru",
      items: [
        { jp: "日本語[にほんご]が 前[まえ]より 話[はな]せるように なりました。", romaji: "Nihongo ga mae yori hanaseru you ni narimashita.", id: "Bahasa Jepang saya jadi lebih bisa bicara dibanding sebelumnya.", audio: "にほんごがまえよりはなせるようになりました。", emoji: "🗣️", kind: "statement" },
        { jp: "日本[にほん]の 生活[せいかつ]には もう 慣[な]れましたか。", romaji: "Nihon no seikatsu ni wa mou naremashita ka.", id: "Apakah Anda sudah terbiasa dengan kehidupan di Jepang?", audio: "にほんのせいかつにはもうなれましたか。", emoji: "❓", kind: "statement" },
        { jp: "最初[さいしょ]は 知[し]らない ことばが 多[おお]くて 大変[たいへん]でした。", romaji: "Saisho wa shiranai kotoba ga ookute taihen deshita.", id: "Awalnya banyak kata yang tidak saya tahu, jadi cukup sulit.", audio: "さいしょはしらないことばがおおくてたいへんでした。", emoji: "📖", kind: "statement" },
        { jp: "最近[さいきん]は 一人[ひとり]で 仕事[しごと]を 任[まか]せて もらえます。", romaji: "Saikin wa hitori de shigoto o makasete moraemasu.", id: "Belakangan ini saya sudah dipercaya mengerjakan tugas sendiri.", audio: "さいきんはひとりでしごとをまかせてもらえます。", emoji: "🏆", kind: "statement" },
        { jp: "新[あたら]しい 後輩[こうはい]に 教[おし]えるように なりました。", romaji: "Atarashii kouhai ni oshieru you ni narimashita.", id: "Sekarang saya sudah mulai mengajari junior baru.", audio: "あたらしいこうはいにおしえるようになりました。", emoji: "🌟", kind: "statement" },
        { jp: "先生[せんせい]、ご無沙汰[ぶさた] して います。お元気[げんき]ですか。", romaji: "Sensei, gobusata shite imasu. Ogenki desu ka.", id: "Guru, lama tidak berkabar. Apa kabar?", audio: "せんせい、ごぶさたしています。おげんきですか。", emoji: "💌", kind: "statement" },
        { jp: "おかげさまで、仕事[しごと]も 生活[せいかつ]も 順調[じゅんちょう]です。", romaji: "Okagesama de, shigoto mo seikatsu mo junchou desu.", id: "Berkat Anda, baik pekerjaan maupun kehidupan berjalan lancar.", audio: "おかげさまで、しごともせいかつもじゅんちょうです。", emoji: "🎉", kind: "statement" },
        { jp: "また いい ニュースが あったら 報告[ほうこく] しますね。", romaji: "Mata ii nyuusu ga attara houkoku shimasu ne.", id: "Kalau ada kabar baik lagi, saya akan kabari ya.", audio: "またいいにゅーすがあったらほうこくしますね。", emoji: "📬", kind: "statement" }
      ]
    }
  ];

  // Bab 18 — Cita-cita, Saran & Perpisahan (Can-do 76–78)
  V[18] = [
    {
      group: "Impian & Rencana Masa Depan",
      items: [
        { jp: "将来[しょうらい]", romaji: "shourai", id: "masa depan", audio: "しょうらい", emoji: "🌅", kind: "word" },
        { jp: "夢[ゆめ]", romaji: "yume", id: "impian / cita-cita", audio: "ゆめ", emoji: "🌠", kind: "word" },
        { jp: "目標[もくひょう]", romaji: "mokuhyou", id: "target / tujuan", audio: "もくひょう", emoji: "🎯", kind: "word" },
        { jp: "希望[きぼう]", romaji: "kibou", id: "harapan / keinginan", audio: "きぼう", emoji: "🕊️", kind: "word" },
        { jp: "独立[どくりつ]", romaji: "dokuritsu", id: "mandiri / buka usaha sendiri", audio: "どくりつ", emoji: "🚀", kind: "word" },
        { jp: "資格[しかく]", romaji: "shikaku", id: "sertifikasi / lisensi profesi", audio: "しかく", emoji: "📜", kind: "word" },
        { jp: "チャレンジ", romaji: "charenji", id: "tantangan baru", audio: "ちゃれんじ", emoji: "🔥", kind: "word" }
      ]
    },
    {
      group: "Profesi & Cita-cita",
      items: [
        { jp: "職人[しょくにん]", romaji: "shokunin", id: "pengrajin / juru ahli (mis. sushi)", audio: "しょくにん", emoji: "🍣", kind: "word" },
        { jp: "起業[きぎょう]", romaji: "kigyou", id: "mendirikan perusahaan / wirausaha", audio: "きぎょう", emoji: "🏢", kind: "word" },
        { jp: "店長[てんちょう]", romaji: "tenchou", id: "manajer / kepala toko", audio: "てんちょう", emoji: "🧑‍💼", kind: "word" },
        { jp: "通訳者[つうやくしゃ]", romaji: "tsuuyakusha", id: "penerjemah lisan profesional", audio: "つうやくしゃ", emoji: "🎙️", kind: "word" },
        { jp: "デザイナー", romaji: "dezainaa", id: "desainer", audio: "でざいなー", emoji: "🎨", kind: "word" },
        { jp: "研究者[けんきゅうしゃ]", romaji: "kenkyuusha", id: "peneliti", audio: "けんきゅうしゃ", emoji: "🔬", kind: "word" },
        { jp: "専門家[せんもんか]", romaji: "senmonka", id: "ahli / spesialis", audio: "せんもんか", emoji: "🎓", kind: "word" }
      ]
    },
    {
      group: "Pengalaman & Nasihat Senior",
      items: [
        { jp: "先輩[せんぱい]", romaji: "senpai", id: "senior", audio: "せんぱい", emoji: "🧑‍🏫", kind: "word" },
        { jp: "アドバイス", romaji: "adobaisu", id: "nasihat / saran", audio: "あどばいす", emoji: "💡", kind: "word" },
        { jp: "努力[どりょく]", romaji: "doryoku", id: "usaha keras", audio: "どりょく", emoji: "💪", kind: "word" },
        { jp: "続[つづ]ける", romaji: "tsuzukeru", id: "melanjutkan / konsisten", audio: "つづける", emoji: "🔁", kind: "word" },
        { jp: "失敗[しっぱい]", romaji: "shippai", id: "kegagalan", audio: "しっぱい", emoji: "🩹", kind: "word" },
        { jp: "諦[あきら]める", romaji: "akirameru", id: "menyerah", audio: "あきらめる", emoji: "🏳️", kind: "word" },
        { jp: "大切[たいせつ]", romaji: "taisetsu", id: "penting / berharga", audio: "たいせつ", emoji: "💎", kind: "word" }
      ]
    },
    {
      group: "Perpisahan & Ucapan Terima Kasih",
      items: [
        { jp: "送別会[そうべつかい]", romaji: "soubetsukai", id: "pesta perpisahan", audio: "そうべつかい", emoji: "🎉", kind: "word" },
        { jp: "挨拶[あいさつ]", romaji: "aisatsu", id: "salam / pidato singkat", audio: "あいさつ", emoji: "🙇", kind: "word" },
        { jp: "親切[しんせつ]", romaji: "shinsetsu", id: "ramah / baik hati", audio: "しんせつ", emoji: "❤️", kind: "word" },
        { jp: "寂[さび]しい", romaji: "sabishii", id: "sedih / merasa kehilangan", audio: "さびしい", emoji: "🥹", kind: "word" },
        { jp: "花束[はなたば]", romaji: "hanataba", id: "buket bunga", audio: "はなたば", emoji: "💐", kind: "word" },
        { jp: "色紙[しきし]", romaji: "shikishi", id: "kartu papan pesan kenangan", audio: "しきし", emoji: "📝", kind: "word" },
        { jp: "連絡先[れんらくさき]", romaji: "renrakusaki", id: "info kontak (nomor/medsos)", audio: "れんらくさき", emoji: "📇", kind: "word" }
      ]
    },
    {
      group: "Ungkapan Cita-cita, Saran & Perpisahan",
      items: [
        { jp: "将来[しょうらい]、自分[じぶん]の 会社[かいしゃ]を 作[つく]ろうと 思[おも]います。", romaji: "Shourai, jibun no kaisha o tsukurou to omoimasu.", id: "Di masa depan, saya berencana mendirikan perusahaan sendiri.", audio: "しょうらい、じぶんのかいしゃをつくろうとおもいます。", emoji: "✨", kind: "statement" },
        { jp: "すしの 職人[しょくにん]に なりたいです。", romaji: "Sushi no shokunin ni naritai desu.", id: "Saya ingin menjadi koki ahli sushi.", audio: "すしのしょくにんになりたいです。", emoji: "🍱", kind: "statement" },
        { jp: "最初[さいしょ]は すごく 苦労[くろう] したよ。", romaji: "Saisho wa sugoku kurou shita yo.", id: "Awalnya memang sangat berat dan penuh perjuangan, lho.", audio: "さいしょはすごくくろうしたよ。", emoji: "💬", kind: "statement" },
        { jp: "失敗[しっぱい] しても 諦[あきら]めないで 続[つづ]ける ことが 大切[たいせつ]です。", romaji: "Shippai shite mo akiramenaide tsuzukeru koto ga taisetsu desu.", id: "Meski gagal, yang penting adalah tidak menyerah dan terus berusaha.", audio: "しっぱいしてもあきらめないでつづけることがたいせつです。", emoji: "🏆", kind: "statement" },
        { jp: "みなさんに とても 親切[しんせつ]に して もらいました。", romaji: "Minasan ni totemo shinsetsu ni shite moraimashita.", id: "Saya diperlakukan dengan sangat baik oleh semua orang.", audio: "みなさんにとてもしんせつにしてもらいました。", emoji: "🙏", kind: "statement" },
        { jp: "いろいろ お世話[せわ]に なりました。本当[ほんとう]に ありがとう ございます。", romaji: "Iroiro osewa ni narimashita. Hontou ni arigatou gozaimasu.", id: "Terima kasih banyak atas segala bantuan selama ini.", audio: "いろいろおせわになりました。ほんとうにありがとうございます。", emoji: "🌸", kind: "statement" },
        { jp: "ここで いっしょに 働[はたら]けて とても 楽[たの]しかったです。", romaji: "Koko de issho ni hatarakete totemo tanoshikatta desu.", id: "Sangat menyenangkan bisa bekerja bersama di sini.", audio: "ここでいっしょにはたらけてとてもたのしかったです。", emoji: "🤝", kind: "statement" },
        { jp: "国[くに]に 帰[かえ]っても 連絡[れんらく] して くださいね。", romaji: "Kuni ni kaette mo renraku shite kudasai ne.", id: "Meski sudah pulang ke negara asal, tetap berkabar ya.", audio: "くににかえってもれんらくしてくださいね。", emoji: "✈️", kind: "statement" }
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
