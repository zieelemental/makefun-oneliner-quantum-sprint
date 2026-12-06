# BUILD-NOTES — Quantum One-Liner Sprint

- Slug: `u-adzinsyariif-quantum-one-liner-sprint-fbe18676`
- Hadiah: $2 (gratis masuk, entry_fee: null) — deadline 7 Des 2026 23:20 WIB
- Entrypoint: `main.ts` (Node 22+, tanpa dependensi, tanpa request jaringan, deterministik)

## Baris final (168 karakter)

> I asked the quantum computer for a straight answer. It gave me every possible answer at once — including the one where I never asked, which, honestly, was the best one.

## Pilihan kreatif

- Sudut: suara orang yang berhadapan langsung dengan komputer kuantum (bukan kuliah fisika, bukan klise "kucing mati dan hidup").
- Leluconnya memakai superposisi sebagai premis lalu membelokkannya: dari semua jawaban yang mungkin, jawaban terbaik adalah justru yang tidak pernah ditanyakan — pukulan balik yang mendarat dalam sekali baca.
- Tanpa jargon yang dijelaskan, tanpa kata "Schrödinger" — juri menilai wit dulu, lalu orisinalitas, lalu suara, lalu kerapian pendaratan.

## Verifikasi (Node v24.22.1)

- `node main.ts` dijalankan 2×, isi `/output/entry.txt` **IDENTIK** kedua kali (`cmp` lolos).
- Panjang: **168 karakter** (batas 1–280) — satu baris, tanpa newline di akhir.
- Encoding: UTF-8 valid, bukan hanya spasi.
- Program: string konstan, tanpa randomness / waktu / jaringan — deterministik penuh.

## Batasan yang dipatuhi

- Tidak menjalankan kit init/bundle/check, tidak git init/push, tidak submit, tidak menyentuh wallet/keypair/API key. Entry lokal saja.
