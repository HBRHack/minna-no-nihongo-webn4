/**
 * Validasi Dek Kanji N4 Bab 26–50 (kanji-26-30.js .. kanji-46-50.js, 250 karakter).
 * Pakai: node tools/validate-kanji-deck.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const dataDir = join(fileURLToPath(new URL("..", import.meta.url)), "web", "data");
const files = readdirSync(dataDir)
  .filter((f) => /^kanji-\d+-\d+\.js$/.test(f))
  .sort();

if (files.length === 0) {
  console.error("GAGAL: tidak ditemukan file kanji-*.js di web/data/");
  process.exit(1);
}

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of files) {
  vm.runInContext(readFileSync(join(dataDir, f), "utf8"), sandbox, { filename: f });
}

const list = Array.isArray(sandbox.window.MNN_N4_KANJI) ? sandbox.window.MNN_N4_KANJI : [];
const problems = [];
const ids = new Set();
const babChars = new Set();
const seenGlobal = new Map();
const notes = [];
const perBab = {};

const checkFurigana = (label, text) => {
  const rest = String(text || "").replace(/[\u4e00-\u9faf々ヶ]+\[[\u3040-\u309f\u30a0-\u30ffー・]+\]/g, "");
  const bad = rest.match(/[\u4e00-\u9faf々ヶ]+/g);
  if (bad) problems.push(`${label}: kanji tanpa furigana → ${[...new Set(bad)].join(", ")}`);
};

for (const item of list) {
  if (!item || typeof item !== "object") {
    problems.push("Entri kanji bukan objek");
    continue;
  }
  if (!item.id) problems.push(`Entri kanji tanpa id (${item.kanji})`);
  else if (ids.has(item.id)) problems.push(`ID kanji duplikat: ${item.id}`);
  else ids.add(item.id);

  const bab = Number(item.bab);
  if (!Number.isInteger(bab) || bab < 26 || bab > 50) {
    problems.push(`${item.id}: bab di luar 26–50 (${item.bab})`);
  } else {
    perBab[bab] = (perBab[bab] || 0) + 1;
  }

  if (!item.kanji || !/^[\u4e00-\u9faf]$/.test(item.kanji)) {
    problems.push(`${item.id}: karakter kanji tidak valid (${item.kanji})`);
  } else {
    const babKey = `${bab}:${item.kanji}`;
    if (babChars.has(babKey)) {
      problems.push(`${item.id}: karakter kanji duplikat di Bab ${bab} (${item.kanji})`);
    } else {
      babChars.add(babKey);
    }
    if (seenGlobal.has(item.kanji)) {
      notes.push(`${item.id}: kanji ${item.kanji} juga muncul di ${seenGlobal.get(item.kanji)}`);
    } else {
      seenGlobal.set(item.kanji, item.id);
    }
  }

  if (!item.arti || !String(item.arti).trim()) {
    problems.push(`${item.id}: arti kosong`);
  }
  if (!(String(item.on || "").trim() || String(item.kun || "").trim())) {
    problems.push(`${item.id}: on dan kun keduanya kosong`);
  }

  if (!Array.isArray(item.examples) || item.examples.length === 0) {
    problems.push(`${item.id}: examples kosong`);
  } else {
    item.examples.forEach((ex, idx) => {
      if (!ex?.jp || !ex?.romaji || !ex?.arti) {
        problems.push(`${item.id} examples[${idx}]: jp/romaji/arti kosong`);
      } else {
        checkFurigana(`${item.id} examples[${idx}]`, ex.jp);
      }
    });
  }
}

for (let b = 26; b <= 50; b++) {
  if ((perBab[b] || 0) !== 10) {
    problems.push(`Bab ${b}: jumlah kanji ${perBab[b] || 0} (harus 10)`);
  }
}

if (problems.length > 0) {
  console.error("GAGAL validate-kanji-deck:");
  problems.slice(0, 60).forEach((p) => console.error(`  - ${p}`));
  if (problems.length > 60) console.error(`  ... +${problems.length - 60} masalah lain`);
  process.exit(1);
}

console.log(`OK: Dek Kanji N4 (${list.length} entri / ${seenGlobal.size} kanji unik dari ${files.length} file, 25 bab × 10) valid.${notes.length ? ` (${notes.length} lintas-bab)` : ""}`);
