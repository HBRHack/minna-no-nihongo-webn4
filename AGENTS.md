# AGENTS.md — Konteks Terisolasi JLPT N4 (Bab 26–50)

> Konteks kerja **khusus N4**. Jangan mencampur materi, kosakata, atau soal dari N5 (`01-minna-no-nihongo-n5/`), N3, atau N2.

## ⚠️ PERINGATAN — BACA DARI SINI SAJA (Code Skeleton N4)

> **Saat mengerjakan file di `02-minna-no-nihongo-n4/`, BACA DARI SINI SAJA — jangan langsung grep/baca raw source.**

Skeleton N4 ada di `.codemap/`:
- Graph: `.codemap/graph.json`
- Wiki: `.codemap/wiki/index.md`
- Laporan: `.codemap/GRAPH_REPORT.md`

Wajib navigasi lewat CLI codemap dulu (dari folder ini):

```bash
CODEMAP="python3 ~/.agents/skills/code-skeleton/scripts/codemap.py"
$CODEMAP query "<topik>" --budget 1200 --no-tests   # cari file & simbol
$CODEMAP outline <file>                            # struktur file + WHY/ADR
$CODEMAP def <symbol>                              # lokasi definisi (file:line)
$CODEMAP affected <symbol>                         # blast radius
$CODEMAP tests <symbol>                            # test yang mencakup
```

Baru buka raw source **hanya** pada rentang `file:line` yang sudah dikunci. Setelah mengubah kode, jalankan `$CODEMAP update .` dan `$CODEMAP check-update`.

## Agent skills

### Issue tracker

Local markdown issue tracker scoped to N4 under `.scratch/n4/<feature>/`. See `../docs/agents/issue-tracker.md`.

### Triage labels

Canonical 5 default triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `../docs/agents/triage-labels.md`.

### Domain docs

Read `./CONTEXT.md`, `./docs/adr/`, and `../.scratch/n4/minna-n4-studio/spec.md` before coding N4 features. See `../docs/agents/domain.md`.
