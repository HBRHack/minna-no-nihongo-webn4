/**
 * Helper pembaca sumber desktop N4 (Zero-Build Native ES Modules).
 * Menggabungkan `web/app.js` + seluruh `web/views/*.js` (dan opsional `web/core/*.js`)
 * dalam urutan deterministik agar static source-check tests tetap bekerja
 * setelah kode diekstrak dari `web/app.js`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const WEB_DIR = fileURLToPath(new URL("../../web", import.meta.url));

function listJsFilesInDir(subdir) {
  const absDir = path.join(WEB_DIR, subdir);
  if (!fs.existsSync(absDir)) return [];
  return fs
    .readdirSync(absDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".js"))
    .map((entry) => `./${subdir}/${entry.name}`)
    .sort((a, b) => a.localeCompare(b));
}

/**
 * Mengembalikan daftar path relatif `./views/*.js` terurut deterministik.
 * Mengembalikan `[]` jika folder `web/views/` belum dibuat.
 */
export function listDesktopViewFiles() {
  return listJsFilesInDir("views");
}

/**
 * Mengembalikan daftar path relatif `./core/*.js` terurut deterministik.
 */
export function listDesktopCoreFiles() {
  return listJsFilesInDir("core");
}

/**
 * Mengembalikan daftar modul desktop (`./views/*.js`, dan opsional `./core/*.js`).
 */
export function listDesktopModuleFiles({ includeCore = false } = {}) {
  return [...(includeCore ? listDesktopCoreFiles() : []), ...listDesktopViewFiles()];
}

/**
 * Mengembalikan gabungan teks `web/app.js` + seluruh modul `web/views/*.js`
 * (serta opsional `web/core/*.js`) dalam urutan deterministik.
 */
export function readDesktopSrc({ includeCore = false } = {}) {
  const parts = [];
  const appPath = path.join(WEB_DIR, "app.js");
  parts.push(fs.readFileSync(appPath, "utf8"));
  for (const rel of listDesktopModuleFiles({ includeCore })) {
    const abs = path.join(WEB_DIR, rel.slice(2));
    parts.push(`\n/* === MODULE: ${rel} === */\n` + fs.readFileSync(abs, "utf8"));
  }
  return parts.join("\n");
}
