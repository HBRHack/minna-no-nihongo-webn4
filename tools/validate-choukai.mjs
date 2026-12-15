/**
 * Validasi Choukai (聴解 / Listening) Bab 26–50 (4 soal/bab = 100 soal total).
 * Pakai: node tools/validate-choukai.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const dataDir = join(fileURLToPath(new URL("..", import.meta.url)), "web", "data");
const sandbox = { window: {} };
vm.createContext(sandbox);

const files = readdirSync(dataDir).filter((f) => /^choukai-\d+-\d+\.js$/.test(f)).sort();
if (files.length === 0) {
  console.error("GAGAL: tidak ditemukan file choukai-*.js di web/data/");
  process.exit(1);
}
files.forEach((f) => vm.runInContext(readFileSync(join(dataDir, f), "utf8"), sandbox, { filename: f }));

const choukai = sandbox.window.MNN_N4_CHOUKAI || {};
const problems = [];
const ids = new Set();
const VALID_TYPES = new Set(["quick_response", "task", "point", "nuance"]);

const checkFurigana = (label, text) => {
  const rest = String(text || "").replace(/[\u4e00-\u9faf々]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
  const bad = rest.match(/[\u4e00-\u9faf々]+/g);
  if (bad) problems.push(`${label}: kanji tanpa furigana → ${[...new Set(bad)].join(", ")}`);
};

for (let b = 26; b <= 50; b++) {
  const ch = choukai[String(b)];
  if (!ch) {
    problems.push(`Choukai Bab ${b} tidak ada`);
    continue;
  }
  if (ch.bab !== b) problems.push(`Choukai Bab ${b}: field bab (${ch.bab}) tidak cocok`);
  if (!ch.title || !ch.grammarFocus) problems.push(`Choukai Bab ${b}: title/grammarFocus kosong`);

  const sessions = [{ session: 1, label: "Dasar Buku", ...ch }, ...(Array.isArray(ch.extraSessions) ? ch.extraSessions : [])];
  if (sessions.length !== 3) {
    problems.push(`Choukai Bab ${b}: ditemukan ${sessions.length} sesi (harus 3 sesi)`);
  }

  sessions.forEach((ses, si) => {
    const sesNo = Number(ses.session) || si + 1;
    const tag = `Choukai Bab ${b} Sesi ${sesNo}`;
    if (!ses.title || !ses.grammarFocus) problems.push(`${tag}: title/grammarFocus kosong`);
    const qs = Array.isArray(ses.questions) ? ses.questions : [];
    if (qs.length !== 4) problems.push(`${tag}: ${qs.length} soal (harus 4)`);

    const answers = qs.map((q) => q.answer);
    if (new Set(answers).size < 2) problems.push(`${tag}: variasi indeks jawaban terlalu sedikit`);

    const typesSeen = new Set();
    qs.forEach((q, i) => {
      const expectedId = sesNo === 1 ? `ch${b}_${i + 1}` : `ch${b}_s${sesNo}_${i + 1}`;
      if (ids.has(q.id)) problems.push(`Choukai id duplikat: ${q.id}`);
      ids.add(q.id);
      if (q.id !== expectedId) problems.push(`${tag} soal ${i + 1}: id ${q.id} ≠ ${expectedId}`);
      if (!VALID_TYPES.has(q.mondaiType)) problems.push(`${q.id}: mondaiType tidak valid (${q.mondaiType})`);
      typesSeen.add(q.mondaiType);

      const lines = Array.isArray(q.audioLines) ? q.audioLines : [];
      if (lines.length < 1 || lines.length > 5) {
        problems.push(`${q.id}: audioLines harus 1–5 baris (ditemukan ${lines.length})`);
      }
      lines.forEach((l, li) => {
        if (!l.speaker || !l.jp || !l.id) problems.push(`${q.id} audioLines[${li}]: speaker/jp/id kosong`);
        if (!["male", "female", "neutral"].includes(l.gender)) {
          problems.push(`${q.id} audioLines[${li}]: gender tidak valid (${l.gender})`);
        }
        checkFurigana(`${q.id} speaker[${li}]`, l.speaker);
        checkFurigana(`${q.id} line[${li}]`, l.jp);
      });

      if (!q.prompt || !q.promptId || !q.explain || !q.quickAnswer) {
        problems.push(`${q.id}: prompt/promptId/explain/quickAnswer kosong`);
      }
      if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => typeof o !== "string" || !o.trim())) {
        problems.push(`${q.id}: options harus 4 string`);
      } else if (new Set(q.options).size !== 4) {
        problems.push(`${q.id}: opsi duplikat`);
      }
      if (!Array.isArray(q.optionsRomaji) || q.optionsRomaji.length !== 4 || q.optionsRomaji.some((o) => typeof o !== "string" || !o.trim())) {
        problems.push(`${q.id}: optionsRomaji harus 4 string romaji`);
      }
      if (!Array.isArray(q.optionsId) || q.optionsId.length !== 4 || q.optionsId.some((o) => typeof o !== "string" || !o.trim())) {
        problems.push(`${q.id}: optionsId harus 4 string terjemahan Indonesia`);
      }
      if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4 || q.optionExplains.some((o) => typeof o !== "string" || !o.trim())) {
        problems.push(`${q.id}: optionExplains harus 4 string penjelasan`);
      }
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
        problems.push(`${q.id}: answer tidak valid (${q.answer})`);
      }
      checkFurigana(`${q.id} prompt`, q.prompt);
      (q.options || []).forEach((o, oi) => checkFurigana(`${q.id} opsi ${oi + 1}`, o));
    });

    if (typesSeen.size < 4) {
      problems.push(`${tag}: harus memuat 4 tipe mondai berbeda (quick_response, task, point, nuance)`);
    }
  });
}

if (problems.length > 0) {
  console.error("GAGAL validate-choukai:");
  problems.slice(0, 80).forEach((p) => console.error("  - " + p));
  if (problems.length > 80) console.error(`  ... +${problems.length - 80} masalah lain`);
  process.exit(1);
}

console.log(`OK: Choukai 25 bab (${ids.size} soal dari ${files.length} file) valid, semua kanji ber-furigana.`);
