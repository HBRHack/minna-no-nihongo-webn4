import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { sanitizeKotobaSearchDir, searchGlobalKotobaN4 } from "../web/core/study-engines.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const sampleN4 = [
  { id: "k26_01", bab: 26, kana: "みる", kanji: "見[み]る", romaji: "miru", arti: "melihat" },
  { id: "k27_03", bab: 27, kana: "かえる", kanji: "飼[か]う", romaji: "kau", arti: "memelihara hewan" },
  { id: "k30_02", bab: 30, kana: "じしん", kanji: "地震[じしん]", romaji: "jishin", arti: "gempa bumi" },
  { id: "k35_05", bab: 35, kana: "エアコン", kanji: "", romaji: "eakon", arti: "AC pendingin" },
  { id: "k40_04", bab: 40, kana: "しらべる", kanji: "調[しら]べる", romaji: "shiraberu", arti: "memeriksa; mencari" }
];

test("searchGlobalKotobaN4: sanitizeKotobaSearchDir fallback & validation", () => {
  assert.equal(sanitizeKotobaSearchDir("jp-id"), "jp-id");
  assert.equal(sanitizeKotobaSearchDir("id-jp"), "id-jp");
  assert.equal(sanitizeKotobaSearchDir("all"), "all");
  assert.equal(sanitizeKotobaSearchDir("bogus"), "all");
});

test("searchGlobalKotobaN4: mode all mendukung Kanji, furigana reading, Katakana<->Hiragana, Romaji, & Arti", () => {
  assert.equal(searchGlobalKotobaN4(sampleN4, "地震", { dir: "all" }).results[0].id, "k30_02");
  assert.equal(searchGlobalKotobaN4(sampleN4, "じしん", { dir: "all" }).results[0].id, "k30_02");
  assert.equal(searchGlobalKotobaN4(sampleN4, "えあこん", { dir: "all" }).results[0].id, "k35_05");
  assert.equal(searchGlobalKotobaN4(sampleN4, "shiraberu", { dir: "all" }).results[0].id, "k40_04");
  assert.equal(searchGlobalKotobaN4(sampleN4, "gempa", { dir: "all" }).results[0].id, "k30_02");
});

test("searchGlobalKotobaN4: isolasi ketat arah jp-id vs id-jp & anti-bocor item.id internal", () => {
  assert.equal(searchGlobalKotobaN4(sampleN4, "gempa", { dir: "jp-id" }).total, 0);
  assert.equal(searchGlobalKotobaN4(sampleN4, "k26_01", { dir: "all" }).total, 0);
  assert.equal(searchGlobalKotobaN4(sampleN4, "k26_01", { dir: "jp-id" }).total, 0);
  assert.equal(searchGlobalKotobaN4(sampleN4, "k26_01", { dir: "id-jp" }).total, 0);
  assert.equal(searchGlobalKotobaN4(sampleN4, "jishin", { dir: "id-jp" }).total, 0);
  assert.equal(searchGlobalKotobaN4(sampleN4, "じしん", { dir: "id-jp" }).total, 0);
  assert.equal(searchGlobalKotobaN4(sampleN4, "gempa", { dir: "id-jp" }).total, 1);
});

test("searchGlobalKotobaN4: limit, hasMore, dan query kosong", () => {
  const empty = searchGlobalKotobaN4(sampleN4, "   ");
  assert.equal(empty.total, 0);
  assert.equal(empty.hasMore, false);

  const limited = searchGlobalKotobaN4(sampleN4, "m", { dir: "id-jp", limit: 2 });
  assert.ok(limited.total >= 3);
  assert.equal(limited.results.length, 2);
  assert.equal(limited.hasMore, true);
});

test("MNN_IRODORI_TOOLS.searchIrodoriKotoba bekerja lintas s1-vocab.js & s2-vocab.js", () => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(rootDir, "web/irodori/irodori-tools.js"), "utf8"), ctx);
  vm.runInNewContext(fs.readFileSync(path.join(rootDir, "web/irodori/data/s1-vocab.js"), "utf8"), ctx);
  vm.runInNewContext(fs.readFileSync(path.join(rootDir, "web/irodori/data/s2-vocab.js"), "utf8"), ctx);

  const T = ctx.window.MNN_IRODORI_TOOLS;
  const V = ctx.window.MNN_IRODORI_A2_VOCAB;
  const flat = [];
  for (const vol of ["s1", "s2"]) {
    for (let b = 1; b <= 18; b++) {
      const groups = Array.isArray(V[vol]?.[b]) ? V[vol][b] : [];
      groups.forEach((g) => {
        (g.items || []).forEach((it) => flat.push({ ...it, vol, babNum: b }));
      });
    }
  }
  assert.ok(flat.length >= 600, `Expected >=600 Irodori A2 vocab items, got ${flat.length}`);

  const s1Hit = T.searchIrodoriKotoba(flat, "工場", { dir: "jp-id" });
  assert.ok(s1Hit.total >= 1 && s1Hit.results.some((x) => x.vol === "s1"));
  const idHit = T.searchIrodoriKotoba(flat, "pabrik", { dir: "id-jp" });
  assert.ok(idHit.total >= 1);
  assert.equal(T.searchIrodoriKotoba(flat, "koujou", { dir: "id-jp" }).total, 0);
  assert.equal(T.searchIrodoriKotoba(flat, "pabrik", { dir: "jp-id" }).total, 0);
});
