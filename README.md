# Wildan Silki

Portofolio personal dengan kartu ID WS 3D yang dapat ditarik dan diputar, foto asli Wildan Silki, serta kolase screenshot proyek. Hero mengikuti mockup yang dipilih pemilik dengan susunan berbeda dari referensi awal. Implementasi dan verifikasinya dicatat di [docs/id-card-hero.md](docs/id-card-hero.md).

## Menjalankan

```sh
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Untuk mode produksi:

```sh
npm run build
npm start
```

Build memakai `next/font` untuk menyimpan font secara lokal. Proses build pertama memerlukan koneksi ke penyedia font; browser pengunjung mengambil font dari website sendiri.

## Struktur

- `app/`: halaman, metadata, sitemap, ikon, dan API aktivitas GitHub.
- `components/Portfolio/`: hero, scene Three.js, galeri karya, profil, jurnal, aktivitas, dan kontak.
- `components/Editorial/`: tampilan bersama untuk halaman detail.
- `data/`: sumber konten proyek, pengalaman, pencapaian, dan artikel.
- `public/`: foto, screenshot proyek, sertifikat, dan monogram SVG.
- `e2e/`: pengujian browser.
- `DESIGN.md`: arah visual, keputusan desain, dan tujuan setiap teknik.
- `docs/redesign-spec.md`: lingkup serta kriteria penerimaan.
- `docs/id-card-hero.md`: implementasi dan verifikasi hero kartu ID yang aktif.
- `docs/source-cleanup.md`: lingkup dan verifikasi pembersihan source.
- `docs/home-content-seo.md`: showcase hero, ringkasan About, navigasi Home, dan pemeriksaan SEO.
- `docs/integrated-signature-verification.md`: hasil verifikasi revisi monogram sebelumnya.
- `docs/scroll-redesign.md`: arsip arah revisi monogram, galeri serta navigasi.
- `docs/visual-revision-verification.md`: catatan revisi sebelumnya yang sudah digantikan.
- `docs/redesign-verification.md`: catatan teknis implementasi pertama, sebelum koreksi visual dari pemilik.

Komponen, CSS, aset, dan dependency dari tampilan lama yang tidak lagi digunakan sudah dihapus. Data dan URL detail tetap dipertahankan. Catatan pembersihan ada di [docs/source-cleanup.md](docs/source-cleanup.md).

## Scene WS

`IdCardScene.tsx` membentuk kartu dengan ketebalan dan bevel, tali berbentuk geometri dengan tekstur kain, serta klip logam. Foto asli menjadi tekstur permukaan kartu. `SignatureHero.tsx` mengelola drag, keyboard, pause, reset dan fallback. Screenshot asli proyek ditampilkan sebagai kolase melalui Next Image. Konten berikutnya diteruskan sebagai Server Component children.

Drag dan gerakan pointer memicu render sesuai kebutuhan. Tombol panah memutar kartu, Home mengembalikan posisi, Reset view juga bekerja saat Pause aktif. Drag sentuh horizontal menggerakkan kartu dan gestur vertikal tetap menggulir halaman. Saat pose selesai atau scene keluar layar, renderer berhenti meminta frame. Reduced motion, WebGL yang tidak tersedia dan JavaScript nonaktif memakai kartu HTML dengan foto asli. Scene berada di dalam hero.

## Kontak dan aktivitas

Tautan email, CV dua bahasa, dan akun sosial memakai alamat yang sudah ada. Formulir kontak menyusun pesan dan membuka WhatsApp agar pengunjung dapat meninjau dan mengirimnya sendiri. Website tidak mengirim email atau pesan secara otomatis.

Aktivitas GitHub mengambil `/api/github-events` saat bagian tersebut dibuka. Tampilan menyediakan kondisi loading, kosong, gagal, dan coba lagi.

## Verifikasi

```sh
npm run lint
npm run typecheck
npm run build
```

Untuk uji browser, jalankan website lebih dahulu, lalu:

```sh
npx playwright install chromium
npm run test:e2e
```

`E2E_BASE_URL` dapat mengarahkan pengujian ke server produksi lokal. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` bersifat opsional untuk memakai instalasi Chromium yang sudah tersedia. Screenshot dan inventaris klik disimpan di `artifacts/redesign/` dan tidak masuk Git.

Playwright memeriksa render dan interaksi kartu WebGL, scroll, pause, fallback, layout di lima lebar layar, posisi section terhadap navbar, keyboard, route, kontak, dan aksesibilitas otomatis. Pengujian tautan keluar menangkap tujuan dalam browser terisolasi, tanpa mengirim pesan atau menghubungi layanan tersebut.

## Dependency

Next.js diperbarui ke 16.5.3 untuk menangani temuan audit pada versi sebelumnya. Versi minimum yang sama dipakai oleh `eslint-config-next`. Audit dependency produksi pada sesi implementasi ini menghasilkan nol temuan. Advisory untuk tooling development dicatat dalam laporan verifikasi.

Redesign menerapkan [anti-slop](https://github.com/miqdadbadjuber/anti-slop) dalam mode `during`, sesuai pilihan pemilik. Penerapan, alasan visual, serta batas verifikasinya dicatat dalam dokumen desain dan verifikasi.
