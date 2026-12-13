/**
 * Validasi Simulasi Mensetsu Lanjutan N4 (web/data/mensetsu-n4.js).
 * Pakai: node tools/validate-mensetsu.mjs
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const file = join(fileURLToPath(new URL("..", import.meta.url)), "web", "data", "mensetsu-n4.js");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(readFileSync(file, "utf8"), sandbox, { filename: "mensetsu-n4.js" });

const ms = sandbox.window.MNN_N4_MENSETSU;
const problems = [];

if (!ms || typeof ms !== "object") {
  console.error("GAGAL: window.MNN_N4_MENSETSU tidak ditemukan.");
  process.exit(1);
}

if (!ms.meta?.title || !ms.meta?.subtitle) {
  problems.push("meta.title / meta.subtitle kosong");
}
if (!Array.isArray(ms.categories) || ms.categories.length < 2) {
  problems.push("categories minimal 2");
}

const catIds = new Set((ms.categories || []).map((c) => c?.id).filter((id) => id && id !== "all"));
const qs = Array.isArray(ms.questions) ? ms.questions : [];
if (qs.length === 0) problems.push("questions kosong");

const checkFurigana = (label, text) => {
  const rest = String(text || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
  const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
  if (bad) problems.push(`${label}: kanji tanpa furigana → ${[...new Set(bad)].join(", ")}`);
};

const ids = new Set();
qs.forEach((q, idx) => {
  if (!q?.id) problems.push(`Soal #${idx + 1}: id kosong`);
  else if (ids.has(q.id)) problems.push(`ID duplikat: ${q.id}`);
  else ids.add(q.id);

  if (!catIds.has(q.category)) {
    problems.push(`${q.id}: category "${q.category}" tidak terdaftar di categories`);
  }
  for (const field of ["jp", "romaji", "idText", "templateJp", "templateRomaji", "templateId"]) {
    if (!q[field] || !String(q[field]).trim()) {
      problems.push(`${q.id}: field ${field} kosong`);
    }
  }
  checkFurigana(`${q.id} jp`, q.jp);
  checkFurigana(`${q.id} templateJp`, q.templateJp);
});

if (problems.length > 0) {
  console.error("GAGAL validate-mensetsu:");
  problems.slice(0, 60).forEach((p) => console.error(`  - ${p}`));
  if (problems.length > 60) console.error(`  ... +${problems.length - 60} masalah lain`);
  process.exit(1);
}

console.log(`OK: Mensetsu N4 (${qs.length} pertanyaan, ${catIds.size} kategori) valid dan semua kanji ber-furigana.`);
