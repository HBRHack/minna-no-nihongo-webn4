# ADR-0004: Tab Irodori di Mobile N4 & Pengecualian Tabbar 7 Panel

**Status:** Accepted (2026-12-24) | **Context:** `02-minna-no-nihongo-n4/` (melengkapi sebagian ADR-0003)

## Decision

1. **Tab ke-8 berupa tautan keluar:** Tabbar mobile N4 (`web/mobile/index.html`) mendapat satu tombol tambahan di ujung tabbar berlabel **`🎨 Irodori`** yang berupa tautan ke shell mandiri **`../irodori/`** (Irodori A2). Tab ini **bukan** panel internal baru: tidak punya `data-mtab`, tidak menambah logika di `web/mobile/mobile.js`, dan tidak mengubah 7 panel internal (`kotoba`, `kquiz`, `mquiz`, `kaiwa`, `choukai`, `refs`, `kanji`).
2. **Amandemen ADR-0003:** Butir 3 ADR-0003 tentang limitasi tabbar mobile tetap berlaku untuk 7 panel internal; ADR ini mencatat pengecualian berupa 1 tautan keluar menuju `/irodori/` sebagai tab ke-8 visual (7 panel internal + 1 tautan).
3. **Zero-JFT tetap:** Penambahan tautan Irodori tidak boleh memunculkan string/tautan JFT di `web/mobile/`; guard Mobile Zero-JFT tetap wajib lulus.
4. **Kembali ke mobile:** Shell `/irodori/` menyediakan tombol kembali menuju `../#/` (peta bab N4) dan tetap responsif untuk layar HP.
5. **Desktop tidak berubah pola:** Entry point Desktop tetap 1 tombol sidebar kiri (`🎨 Irodori A2 · Hidup & Kerja`) + 1 kartu di Peta Bab Overview menuju `./irodori/`.

## Consequences

- Tabbar mobile secara visual berisi 8 tombol (7 tab internal + 1 tautan Irodori).
- `mobile.js` dan mesin tab internal tidak perlu mengetahui state Irodori; kembali dari Irodori memuat ulang `/mobile/` lewat `../#/` → mobile shell sesuai routing perangkat yang ada.
- Storage Irodori (`mnn_n4_irodori_a2_v1`) sepenuhnya terpisah dari storage Minna N4 (`mnn_n4_profiles_v1`, `mnn_n4_prefs_v1`, dll.).
