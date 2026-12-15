/**
 * Validator skrip Kaiwa N4 (Bab 26-50, Edisi 2).
 * Mendukung flag: --all, --bab=26,27, --allow-empty
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { BAB_RANGE } from "../web/core/config.js";
import { isEdition2Item, isLegacyOnlyItem, normalizeEditionList } from "../web/core/edition.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataDir = join(root, "web", "data");

const KAIWA_FILES = [
  "kaiwa-26-30.js",
  "kaiwa-31-35.js",
  "kaiwa-36-40.js",
  "kaiwa-41-45.js",
  "kaiwa-46-50.js"
];

const JP_RE = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/;
const FURIGANA_MARKUP_RE = /\{[^{}|]+\|[^{}|]+\}|<\/?(?:ruby|rt)\b/i;
const TEMPO_KEYS = new Set(["berwibawa", "tenang", "normal", "lincah"]);
const MIN_LINES = 7;
const MIN_TIPS = 2;

const requireAll = process.argv.includes("--all");
const allowEmpty = process.argv.includes("--allow-empty");
const babArg = process.argv.find((a) => a.startsWith("--bab="));
const onlyBabs = babArg
  ? babArg
      .slice("--bab=".length)
      .split(",")
      .map((n) => Number(n.trim()))
      .filter((n) => Number.isInteger(n) && n >= BAB_RANGE.MIN && n <= BAB_RANGE.MAX)
  : null;

const problems = [];
const warnings = [];
const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();

const sandbox = { window: {} };
vm.createContext(sandbox);
let loaded = 0;

for (const file of KAIWA_FILES) {
  const path = join(dataDir, file);
  if (!existsSync(path)) {
    if (requireAll) problems.push(`${file}: belum ada`);
    else if (!allowEmpty && !onlyBabs) warnings.push(`${file}: belum ada (dilewati)`);
    continue;
  }
  try {
    vm.runInContext(readFileSync(path, "utf8"), sandbox, { filename: path });
    loaded++;
  } catch (err) {
    problems.push(`${file}: tidak bisa dijalankan — ${err.message}`);
  }
}

const data = sandbox.window.MNN_N4_KAIWA || {};

if (loaded === 0 && allowEmpty && !requireAll && !onlyBabs) {
  console.log("OK (--allow-empty): belum ada file kaiwa Bab 26-50; siap diisi pada tahap ekspansi.");
} else {
  const checkText = (where, field, value, { japanese = false, optional = false } = {}) => {
    if (optional && (value === undefined || value === "")) return true;
    if (typeof value !== "string" || !value.trim()) {
      problems.push(`${where}: ${field} kosong/tidak valid`);
      return false;
    }
    if (japanese && !JP_RE.test(value)) {
      problems.push(`${where}: ${field} tidak mengandung teks Jepang`);
    }
    return true;
  };

  const checkNarrator = (where, name, obj) => {
    if (!obj || typeof obj !== "object") {
      problems.push(`${where}: ${name} harus objek`);
      return;
    }
    checkText(`${where}.${name}`, "speaker", obj.speaker);
    checkText(`${where}.${name}`, "jp", obj.jp, { japanese: true });
    if (obj.tts !== undefined) {
      checkText(`${where}.${name}`, "tts", obj.tts, { japanese: true });
      if (FURIGANA_MARKUP_RE.test(String(obj.tts))) {
        problems.push(`${where}.${name}: field tts tidak boleh mengandung markup furigana`);
      }
    }
    checkText(`${where}.${name}`, "romaji", obj.romaji, { optional: true });
    checkText(`${where}.${name}`, "id", obj.id);
    if (obj.gender !== "male" && obj.gender !== "female") {
      problems.push(`${where}.${name}: gender harus "male" atau "female"`);
    }
    if (obj.tempo !== undefined && !TEMPO_KEYS.has(String(obj.tempo).toLowerCase())) {
      problems.push(`${where}.${name}: tempo "${obj.tempo}" tidak dikenal`);
    }
  };

  const targetBabs = onlyBabs || Array.from({ length: BAB_RANGE.TOTAL }, (_, i) => BAB_RANGE.MIN + i);

  for (const bab of targetBabs) {
    const k = data[bab];
    if (!k) {
      if (requireAll || onlyBabs) problems.push(`Bab ${bab}: belum ada di MNN_N4_KAIWA`);
      continue;
    }

    const where = `Bab ${bab}`;
    if (k.bab !== bab) problems.push(`${where}: field bab ${k.bab} harus ${bab}`);

    const eds = normalizeEditionList(k.ed);
    if (eds.length === 0 || (!isEdition2Item(k) && !isLegacyOnlyItem(k))) {
      problems.push(`${where}: field ed wajib menyatakan Edisi 2 (mis. [2] atau [1, 2])`);
    }

    checkText(where, "title", k.title);
    checkText(where, "scene", k.scene);
    checkNarrator(where, "intro", k.intro);
    checkNarrator(where, "outro", k.outro);

    const roles = Array.isArray(k.roles) ? k.roles : [];
    if (roles.length < 2) problems.push(`${where}: minimal 2 roles`);
    const roleById = new Map();
    const usedRoles = new Set();
    const roleIds = new Set();

    roles.forEach((r, i) => {
      const rw = `${where} role #${i + 1}`;
      if (!r || typeof r !== "object") {
        problems.push(`${rw}: bukan objek`);
        return;
      }
      if (typeof r.id !== "string" || !r.id.trim()) problems.push(`${rw}: id kosong`);
      else if (roleIds.has(r.id)) problems.push(`${rw}: id role duplikat "${r.id}"`);
      else roleIds.add(r.id);

      checkText(rw, "name", r.name);
      checkText(rw, "label", r.label);
      checkText(rw, "avatar", r.avatar);
      if (r.gender !== "male" && r.gender !== "female") {
        problems.push(`${rw}: gender harus "male" atau "female"`);
      }
      if (r.tempo !== undefined && !TEMPO_KEYS.has(String(r.tempo).toLowerCase())) {
        problems.push(`${rw}: tempo "${r.tempo}" tidak dikenal`);
      }
      if (r.id) roleById.set(r.id, r);
    });

    const lines = Array.isArray(k.lines) ? k.lines : [];
    if (lines.length < MIN_LINES) {
      problems.push(`${where}: jumlah baris ${lines.length}, minimal ${MIN_LINES}`);
    }

    const seenJp = new Map();
    lines.forEach((line, i) => {
      const lw = `${where} baris #${i + 1}`;
      if (!line || typeof line !== "object") {
        problems.push(`${lw}: bukan objek`);
        return;
      }

      checkText(lw, "speakerId", line.speakerId);
      checkText(lw, "speaker", line.speaker);
      checkText(lw, "jp", line.jp, { japanese: true });
      if (line.tts !== undefined) {
        checkText(lw, "tts", line.tts, { japanese: true });
        if (FURIGANA_MARKUP_RE.test(String(line.tts))) {
          problems.push(`${lw}: field tts tidak boleh mengandung markup furigana`);
        }
      }
      checkText(lw, "romaji", line.romaji, { optional: true });
      checkText(lw, "id", line.id);

      if (line.speakerId) {
        const role = roleById.get(line.speakerId);
        if (!role) {
          problems.push(`${lw}: speakerId "${line.speakerId}" tidak ada di roles`);
        } else {
          usedRoles.add(line.speakerId);
          if (line.gender !== role.gender) {
            problems.push(`${lw}: gender "${line.gender}" beda dengan role "${role.gender}"`);
          }
          if (norm(line.speaker) !== norm(role.name)) {
            warnings.push(`${lw}: speaker "${line.speaker}" beda dengan role.name "${role.name}"`);
          }
        }
      }

      if (line.gender !== "male" && line.gender !== "female") {
        problems.push(`${lw}: gender harus "male" atau "female"`);
      }

      if (typeof line.jp === "string" && line.jp.trim()) {
        const key = norm(line.jp);
        if (seenJp.has(key)) {
          problems.push(`${lw}: teks Jepang duplikat dengan baris #${seenJp.get(key)}`);
        } else {
          seenJp.set(key, i + 1);
        }
      }
    });

    roles.forEach((r) => {
      if (r && r.id && !usedRoles.has(r.id)) {
        warnings.push(`${where}: role "${r.id}" tidak pernah muncul di lines`);
      }
    });

    if (!Array.isArray(k.tips) || k.tips.length < MIN_TIPS) {
      problems.push(`${where}: tips minimal ${MIN_TIPS} butir`);
    } else {
      k.tips.forEach((t, i) => {
        if (typeof t !== "string" || !t.trim()) {
          problems.push(`${where} tips #${i + 1}: kosong/tidak valid`);
        }
      });
    }
  }

  // Validasi tambahan Situasi Nyata (30) & Kasual Ekstra (5) bila flag --all aktif
  if (requireAll) {
    const checkExtraScenario = (item, idx, expectedId, expectedQuizPrefix) => {
      const w = `${expectedId}`;
      if (!item || typeof item !== "object") {
        problems.push(`${w}: bukan objek`);
        return 0;
      }
      if (item.id !== expectedId) problems.push(`${w}: id "${item.id}" ≠ "${expectedId}"`);
      if (item.no !== idx + 1) problems.push(`${w}: no ${item.no} ≠ ${idx + 1}`);
      checkText(w, "category", item.category);
      checkText(w, "title", item.title);
      checkText(w, "scene", item.scene);
      checkNarrator(w, "intro", item.intro);
      checkNarrator(w, "outro", item.outro);
      const roles = Array.isArray(item.roles) ? item.roles : [];
      if (roles.length < 2) problems.push(`${w}: minimal 2 roles`);
      const roleMap = new Map(roles.map((r) => [r?.id, r]));
      const lines = Array.isArray(item.lines) ? item.lines : [];
      const minLines = expectedId.startsWith("sit-") && idx < 10 ? 5 : 6;
      if (lines.length < minLines) problems.push(`${w}: minimal ${minLines} lines (ada ${lines.length})`);
      lines.forEach((l, li) => {
        const lw = `${w} line#${li + 1}`;
        checkText(lw, "speakerId", l.speakerId);
        checkText(lw, "speaker", l.speaker);
        checkText(lw, "jp", l.jp, { japanese: true });
        checkText(lw, "tts", l.tts, { japanese: true });
        if (FURIGANA_MARKUP_RE.test(String(l.tts || "")) || /[\u4e00-\u9faf々\[\]]/.test(String(l.tts || ""))) {
          problems.push(`${lw}: field tts mengandung kanji/markup`);
        }
        checkText(lw, "id", l.id);
        if (l.speakerId && !roleMap.has(l.speakerId)) problems.push(`${lw}: speakerId "${l.speakerId}" tidak ada di roles`);
      });
      const minTips = expectedId.startsWith("sit-") && idx < 10 ? 1 : 2;
      if (!Array.isArray(item.tips) || item.tips.length < minTips) problems.push(`${w}: tips minimal ${minTips}`);
      const quiz = Array.isArray(item.quiz) ? item.quiz : [];
      if (quiz.length !== 3) problems.push(`${w}: quiz harus 3 soal (ada ${quiz.length})`);
      quiz.forEach((q, qi) => {
        const qw = `${w} quiz#${qi + 1}`;
        const expQId = `${expectedQuizPrefix}_q${qi + 1}`;
        if (q.id !== expQId) problems.push(`${qw}: id "${q.id}" ≠ "${expQId}"`);
        checkText(qw, "prompt", q.prompt, { japanese: true });
        checkText(qw, "quickAnswer", q.quickAnswer);
        checkText(qw, "explain", q.explain);
        if (!Array.isArray(q.options) || q.options.length !== 4) problems.push(`${qw}: options harus 4`);
        if (!Array.isArray(q.optionExplains) || q.optionExplains.length !== 4) problems.push(`${qw}: optionExplains harus 4`);
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) problems.push(`${qw}: answer tidak valid`);
      });
      return quiz.length;
    };

    const extraSandbox = { window: {} };
    vm.createContext(extraSandbox);
    const sitFile = join(dataDir, "kaiwa-situasi-n4.js");
    const casFile = join(dataDir, "kaiwa-casual-26-50.js");
    if (!existsSync(sitFile)) problems.push("kaiwa-situasi-n4.js belum ada");
    else vm.runInContext(readFileSync(sitFile, "utf8"), extraSandbox, { filename: "kaiwa-situasi-n4.js" });
    if (!existsSync(casFile)) problems.push("kaiwa-casual-26-50.js belum ada");
    else vm.runInContext(readFileSync(casFile, "utf8"), extraSandbox, { filename: "kaiwa-casual-26-50.js" });

    const sitList = extraSandbox.window.MNN_N4_KAIWA_SITUASI || [];
    if (sitList.length !== 30) problems.push(`MNN_N4_KAIWA_SITUASI: harus 30 skenario (ada ${sitList.length})`);
    let sitQuizTotal = 0;
    sitList.forEach((it, idx) => {
      const n2 = String(idx + 1).padStart(2, "0");
      sitQuizTotal += checkExtraScenario(it, idx, `sit-${n2}`, `sit${n2}`);
    });

    const casMap = extraSandbox.window.MNN_N4_KAIWA_CASUAL || {};
    const casCount = Object.keys(casMap).filter((b) => Number(b) >= 26 && Number(b) <= 50).length;
    if (casCount !== 25) problems.push(`MNN_N4_KAIWA_CASUAL: harus 25 bab (ada ${casCount})`);

    const casExtra = extraSandbox.window.MNN_N4_KAIWA_CASUAL_EXTRA || [];
    if (casExtra.length !== 5) problems.push(`MNN_N4_KAIWA_CASUAL_EXTRA: harus 5 skenario (ada ${casExtra.length})`);
    let casExtraQuizTotal = 0;
    casExtra.forEach((it, idx) => {
      const n2 = String(idx + 1).padStart(2, "0");
      casExtraQuizTotal += checkExtraScenario(it, idx, `cas-ex-${n2}`, `casex${n2}`);
    });
    console.log(`Kaiwa Situasi: ${sitList.length} (${sitQuizTotal} kuis) · Kasual Buku: ${casCount} · Kasual Ekstra: ${casExtra.length} (${casExtraQuizTotal} kuis).`);
  }

  console.log(`File kaiwa N4 dimuat: ${loaded}.`);
  if (warnings.length) {
    console.log("\nCatatan:");
    warnings.forEach((w) => console.log(`  - ${w}`));
  }
  if (problems.length) {
    console.error(`\nGAGAL: ${problems.length} masalah:`);
    problems.forEach((p) => console.error(`  - ${p}`));
    process.exitCode = 1;
  } else {
    console.log("OK: struktur kaiwa N4 (Edisi 2) valid.");
  }
}
