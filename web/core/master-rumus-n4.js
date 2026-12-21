/**
 * Master Rumus Cepat JLPT N4 (Bab 26–50 · Edisi 2) — Single Source of Truth
 * Dipakai bersama oleh Desktop Modal (`web/app.js`) dan Mobile Referensi (`web/mobile/mobile.js`).
 * Seluruh kanji wajib memakai format furigana `漢字[かな]` dan istilah bahasa Indonesia lugas (tanpa singkatan `Vます`/`Vて`).
 */

export const MASTER_RUMUS_N4 = {
  title: "⭐ Master Rumus Cepat JLPT N4 (Bab 26–50 · Edisi 2)",
  takeaway:
    "Ringkasan satu layar seluruh pilar tata bahasa N4: 6 Konjugasi Kata Kerja Inti, Peta 敬語[けいご] (尊敬語[そんけいご]・謙譲語[けんじょうご]・丁寧語[ていねいご]), 自動詞[じどうし] vs 他動詞[たどうし] & Aspek Aksi, 4 Pola Dugaan & 4 Pola Syarat, Tabel Sambungan Kelas Kata Bentuk Biasa (Plain), serta Peta Memberi-Menerima 3 Level & Penghubung.",
  tables: [
    {
      shortLabel: "1. Konjugasi",
      heading: "1. Peta 6 Konjugasi Kata Kerja Inti N4 (Bab 27–48)",
      headers: [
        "Nama Bentuk",
        "Perubahan Golongan I (Geser Vokal -i)",
        "Perubahan Golongan II (Akar)",
        "Perubahan Golongan III (する・来[く]る)",
        "Fungsi & Jebakan Inti"
      ],
      rows: [
        [
          "可能形[かのうけい] (Potensial · Bab 27)",
          "Baris -e ＋ る (書[か]く → 書[か]ける)",
          "Akar ＋ られる (食[た]べる → 食[た]べられる)",
          "する → できる ｜ 来[く]る → 来[こ]られる",
          "Bisa atau mampu. Objek umumnya memakai が; semua hasil potensial menjadi Golongan II."
        ],
        [
          "意向形[いこうけい] (Maksud · Bab 31)",
          "Baris -o ＋ う (行[い]く → 行[い]こう)",
          "Akar ＋ よう (食[た]べる → 食[た]べよう)",
          "する → しよう ｜ 来[く]る → 来[こ]よう",
          "Ajakan kasual ('ayo...') & pola niat [Kata Kerja Bentuk Maksud] ＋ と ＋ 思[おも]っています."
        ],
        [
          "命令形[めいれいけい]・禁止形[きんしけい] (Bab 33)",
          "Perintah: Baris -e (書[か]け) ｜ Larangan: Kamus ＋ な (書[か]くな)",
          "Perintah: Akar ＋ ろ (見[み]ろ) ｜ Larangan: Kamus ＋ な (見[み]るな)",
          "Perintah: しろ・来[こ]い ｜ Larangan: するな・来[く]るな",
          "Untuk larangan wajib Bentuk Kamus utuh ＋ な (JANGAN ubah menjadi 来[こ]るな)."
        ],
        [
          "条件形[じょうけんけい] ～ば (Syarat · Bab 35)",
          "Baris -e ＋ ば (押[お]す → 押[お]せば)",
          "Akar ＋ れば (見[み]る → 見[み]れば)",
          "する → すれば ｜ 来[く]る → 来[く]れば",
          "Kata sifat いい → よければ. Kata Sifat い: pangkas い ＋ ければ; Kata Benda / Kata Sifat な ＋ なら."
        ],
        [
          "受身形[うけみけい] (Pasif · Bab 37)",
          "Baris -a ＋ れる (書[か]く → 書[か]かれる・買[か]う → 買[か]われる)",
          "Akar ＋ られる (褒[ほ]める → 褒[ほ]められる)",
          "する → される ｜ 来[く]る → 来[こ]られる",
          "Akhiran い wajib berubah menjadi わ (買[か]われる). Sumber pelaku/kerugian memakai partikel に."
        ],
        [
          "使役形[しえきけい]・使役受身形[しえきうけみけい] (Bab 48)",
          "Kausatif: Baris -a ＋ せる ｜ Pasifnya: Baris -a ＋ される / させられる",
          "Kausatif: Akar ＋ させる ｜ Pasifnya: Akar ＋ させられる",
          "Kausatif: させる・来[こ]させる ｜ Pasifnya: させられる・来[こ]させられる",
          "Kausatif = menyuruh atau mengizinkan; Kausatif-pasif = terpaksa disuruh (待[ま]たされました)."
        ]
      ]
    },
    {
      shortLabel: "2. Keigo",
      heading: "2. Peta 敬語[けいご]: 尊敬語[そんけいご] vs 謙譲語[けんじょうご] vs 丁寧語[ていねいご] (Bab 49–50)",
      headers: [
        "Makna Dasar",
        "Pola 尊敬語[そんけいご] (Aksi Atasan/Tamu)",
        "Pola 謙譲語[けんじょうご] (Aksi Diri Sendiri)",
        "丁寧語[ていねいご] / Catatan Penting"
      ],
      rows: [
        [
          "Rumus Umum Kata Kerja",
          "お ＋ [Kata Kerja Akar ます] ＋ に ＋ なります",
          "お ＋ [Kata Kerja Akar ます] ＋ します ／ ご ＋ [Kata Benda] ＋ します",
          "Arah harus tepat: atasan = meninggikan, diri sendiri = merendahkan."
        ],
        [
          "Ada / Pergi / Datang",
          "いらっしゃいます ／ おいでに ＋ なります",
          "おります (ada) ｜ まいります (pergi/datang) ｜ 伺[うかが]います (berkunjung)",
          "ございます (ada/adalah sangat sopan); 参[まい]ります & おります juga 丁重語[ていちょうご]."
        ],
        [
          "Makan / Minum / Menerima",
          "召[め]し上[あ]がります",
          "いただきます",
          "Jangan pernah memakai 召[め]し上[あ]がります untuk diri sendiri."
        ],
        [
          "Berkata / Melakukan",
          "おっしゃいます (berkata) ｜ なさいます (melakukan)",
          "申[もう]します (berkata/bernama) ｜ いたします (melakukan)",
          "～と ＋ 申[もう]します。よろしく ＋ お願[ねが]いいたします。"
        ],
        [
          "Melihat / Mengetahui",
          "ご覧[らん]に ＋ なります ｜ ご存[ぞん]じです",
          "拝見[はいけん]します ｜ 存[ぞん]じて ＋ おります (negatif: 存[ぞん]じません)",
          "Negatif 尊敬語[そんけいご]: ご存[ぞん]じでは ＋ ありません (bukan ご存[ぞん]じません)."
        ],
        [
          "Memberi / Bertemu / Bertanya",
          "くださいます (atasan memberi ke saya)",
          "お目[め]に ＋ かかります (bertemu) ｜ 伺[うかが]います (bertanya)",
          "～て ＋ くださいます (subjek atasan) vs ～て ＋ いただきます (subjek saya)."
        ]
      ]
    },
    {
      shortLabel: "3. Jidoshi",
      heading: "3. Peta 自動詞[じどうし] vs 他動詞[たどうし] & Aspek Aksi (Bab 29–46)",
      headers: [
        "Nama Kategori",
        "Rumus Sambungan",
        "Makna & Nuansa Situasi",
        "Pembeda / Jebakan Kunci"
      ],
      rows: [
        [
          "Kondisi Alami (Bab 29)",
          "[Kata Benda] ＋ が ＋ [Kata Kerja Intransitif Bentuk て] ＋ います",
          "Keadaan benda yang tampak langsung tanpa menyebut pelaku (開[あ]いています).",
          "Wajib memakai 自動詞[じどうし] dan partikel が, bukan を."
        ],
        [
          "Hasil Disengaja (Bab 30)",
          "[Tempat] ＋ に ＋ [Kata Benda] ＋ が ＋ [Kata Kerja Transitif Bentuk て] ＋ あります",
          "Kondisi hasil perbuatan yang sengaja dilakukan seseorang demi tujuan tertentu.",
          "Wajib memakai 他動詞[たどうし]; objek を berubah menjadi が."
        ],
        [
          "Persiapan / Selesai / Coba",
          "[Kata Kerja Bentuk て] ＋ おきます ／ しまいます ／ みます",
          "Siapkan dulu (ておく), tuntas atau menyesal (てしまう), coba lakukan (てみる).",
          "Lisan kasual: ～ておく → ～とく, ～てしまう → ～ちゃう."
        ],
        [
          "Titik Waktu vs Terasa Baru (Bab 46)",
          "[Kata Kerja Kamus / ている / た] ＋ ところです ｜ [Kata Kerja Bentuk た] ＋ ばかりです",
          "～ところ = persis detik/menit ini; ～たばかり = terasa baru saja terjadi.",
          "Bersama 先週[せんしゅう]・先月[せんげつ], wajib memakai ～たばかりです."
        ]
      ]
    },
    {
      shortLabel: "4. Dugaan/Syarat",
      heading: "4. Peta 4 Pola Dugaan & 4 Pola Pengandaian / Syarat N4 (Bab 35–47)",
      headers: [
        "Kelompok",
        "Rumus Sambungan Kata Kerja & Kata Sifat",
        "Rumus Sambungan Kata Benda",
        "Makna & Sumber Bukti"
      ],
      rows: [
        [
          "～そうです (Visual · Bab 43)",
          "[Kata Kerja Akar ます] ＋ そうです ｜ [Kata Sifat pangkas い・な] ＋ そうです (いい → よさそう)",
          "Tidak menempel ke Kata Benda langsung",
          "Kelihatannya (dugaan langsung lewat pandangan mata sekarang)."
        ],
        [
          "～そうです (Kabar · Bab 47)",
          "[Kata Kerja Bentuk Biasa] ＋ そうです ｜ [Kata Sifat な] ＋ だ ＋ そうです",
          "[Kata Benda] ＋ だ ＋ そうです",
          "Katanya atau menurut berita (～によると); wajib pertahankan だ."
        ],
        [
          "～ようです / ～らしいです / ～はずです",
          "[Kata Kerja Bentuk Biasa] ＋ ようです / らしいです / はずです ｜ [Kata Sifat な] ＋ な ＋ よう/はず",
          "[Kata Benda] ＋ の ＋ ようです / はずです ｜ [Kata Benda] ＋ らしいです",
          "ようです = indera pribadi; らしい = info luar/ciri khas; はず = logika atau jadwal."
        ],
        [
          "4 Pola Syarat (Bab 35)",
          "～ば (syarat logis) ｜ ～たら (setelah kejadian) ｜ ～と (akibat pasti)",
          "[Kata Benda] ＋ なら (menanggapi topik atau memberi saran)",
          "～と dan ～ば (aksi sengaja) tidak diikuti perintah atau permintaan di belakang."
        ]
      ]
    },
    {
      shortLabel: "5. Kelas Kata",
      heading: "5. Tabel Sambungan Kelas Kata Bentuk Biasa / Plain (Bab 26–50)",
      headers: [
        "Kelas Kata",
        "Sambungan Sebelum ～んです・～のに・～ので",
        "Sambungan Sebelum ～そうです (Kabar)・～かもしれません",
        "Contoh Benar & Catatan"
      ],
      rows: [
        [
          "Kata Kerja (Bentuk Biasa)",
          "Kamus / Bentuk ない / Bentuk た / Bentuk なかった ＋ pola",
          "Sama (tanpa だ): 行[い]く・行[い]かない・行[い]った・行[い]かなかった",
          "雨[あめ]が 降[ふ]っているので、行[い]きません。"
        ],
        [
          "Kata Sifat -い",
          "Bentuk biasa langsung: 高[たか]い・高[たか]くない・高[たか]かった",
          "Langsung tanpa だ: 高[たか]いそうです (いい → いいそうです)",
          "忙[いそが]しいのに、手[て]を 伝[つた]えて くれました。"
        ],
        [
          "Kata Sifat -な",
          "Wajib memakai な (sebelum んです / のに / ので / よう / はず)",
          "Kabar そうです: wajib だ ｜ らしい / かもしれません: tanpa だ",
          "静[しず]かなので (sebab) vs 静[しず]かだそうです (kabar)."
        ],
        [
          "Kata Benda",
          "Wajib memakai な (sebelum んです / のに / ので) atau の (sebelum よう / はず / ため)",
          "Kabar そうです: wajib だ ｜ らしい / かもしれません: tanpa だ",
          "休[やす]みなので・雨[あめ]の ようです・学生[がくせい]らしいです。"
        ],
        [
          "Kata Keterangan (Adverbia)",
          "Langsung di depan Kata Kerja / Kata Sifat tanpa partikel tambahan",
          "Pasangkan dengan pola pasangan (例[たと]えば: ぜんぜん ＋ negatif)",
          "きっと (pasti) ・ なかなか (sulit, ＋ negatif) ・ ずいぶん (cukup banyak)."
        ]
      ]
    },
    {
      shortLabel: "6. Memberi/Hubung",
      heading: "6. Peta Memberi-Menerima 3 Level & Penghubung Sebab / Tujuan / Kontras (Bab 36–45)",
      headers: [
        "Kelompok Pola",
        "Rumus / Pasangan Utama",
        "Perbedaan Nuansa Penting",
        "Contoh Kalimat Singkat"
      ],
      rows: [
        [
          "Memberi (Saya → Orang Lain)",
          "さしあげます (atasan) ｜ あげます (setara) ｜ やります (anak/hewan/tanaman)",
          "Subjek = pemberi; arah keluar dari diri sendiri atau keluarga saya.",
          "先生[せんせい]に 花[はな]を さしあげました。"
        ],
        [
          "Memberi (Orang Lain → Saya)",
          "くださいます (atasan) ｜ くれます (setara/teman)",
          "Subjek = pemberi; tidak boleh memakai あげます untuk arah masuk ke saya.",
          "部長[ぶちょう]が 資料[しりょう]を 送[おく]って くださいました。"
        ],
        [
          "Menerima (Saya ← Orang Lain)",
          "いただきます (dari atasan) ｜ もらいます (dari setara)",
          "Subjek = penerima; ～て いただきます = memohon bantuan atau menerima jasa sopan.",
          "教[おし]えて いただけませんか。"
        ],
        [
          "Sebab: ～ので vs ～から (Bab 39)",
          "[Bentuk Biasa (な＋な)] ＋ ので ｜ [Polite/Biasa] ＋ から",
          "～ので lebih objektif, sopan, dan halus untuk alasan izin/terlambat.",
          "バスが 遅[おく]れたので、遅刻[ちこく]しました。"
        ],
        [
          "Kontras: ～のに vs ～ても (Bab 45)",
          "[Bentuk Biasa (な＋な)] ＋ のに ｜ [Bentuk て] ＋ も",
          "～のに = kecewa/heran atas fakta yang sudah terjadi; ～ても = syarat 'walaupun'.",
          "薬[くすり]を 飲[の]んだのに、熱[ねつ]が 下[さ]がりません。"
        ],
        [
          "Tujuan: ～ために vs ～ように (Bab 36/42)",
          "[Kata Kerja Kamus / Kata Benda の] ＋ ために ｜ [Potensial / Negatif / 自動詞[じどうし]] ＋ ように",
          "～ために untuk aksi terkendali (sengaja); ～ように untuk target keadaan/kemampuan.",
          "日本語[にほんご]が 話[はな]せるように、毎日[まいにち] 練習[れんしゅう]します。"
        ]
      ]
    }
  ]
};

function stripFuriganaForSearch(text) {
  return String(text || "")
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, "$1")
    .toLowerCase();
}

/**
 * Memfilter tabel `MASTER_RUMUS_N4` berdasarkan index tabel (`"all"` atau 0..N-1) dan kata kunci.
 * @param {typeof MASTER_RUMUS_N4} masterData
 * @param {{ query?: string, tableIdx?: string | number }} [opts]
 */
export function filterMasterRumusTables(masterData = MASTER_RUMUS_N4, { query = "", tableIdx = "all" } = {}) {
  const tables = Array.isArray(masterData?.tables) ? masterData.tables : [];
  const q = String(query || "").trim().toLowerCase();
  const isAllIdx = tableIdx === "all" || tableIdx === "" || tableIdx === null || tableIdx === undefined;
  const idxNum = isAllIdx ? -1 : Number(tableIdx);

  return tables
    .filter((_, i) => isAllIdx || i === idxNum)
    .map((tbl) => {
      if (!q) return tbl;
      const headMatch = stripFuriganaForSearch(tbl.heading).includes(q) || stripFuriganaForSearch(tbl.shortLabel).includes(q);
      if (headMatch) return tbl;
      const matchedRows = (tbl.rows || []).filter((row) =>
        (Array.isArray(row) ? row : []).some((cell) => stripFuriganaForSearch(cell).includes(q))
      );
      if (matchedRows.length === 0) return null;
      return { ...tbl, rows: matchedRows };
    })
    .filter(Boolean);
}
