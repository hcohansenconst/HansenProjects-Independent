# Changelog

Catat perubahan kode dan dokumentasi setelah setiap pekerjaan. Sertakan tanggal ISO, issue/PR jika ada, dan dampak terkait.

## Format entri

```md
## YYYY-MM-DD — Ringkasan
- Area: halaman/komponen/konten/SEO/deployment
- Perubahan dan alasan.
- Dampak migrasi atau konfigurasi (jika ada).
- Verifikasi yang dilakukan atau belum dilakukan.
```

## 2026-12-09 — Dokumentasi teknis awal

- Area: dokumentasi repository.
- Dibuat dokumen teknis dan aturan kerja di `AGENTS.md`.
- Audit source/config secara baca saja; source aplikasi tidak diubah. Tidak ada build, commit, push, atau deploy.
- Build/lint dan kondisi deploy belum diverifikasi.

## 2026-12-09 — Koreksi konsistensi dokumentasi

- Area: sistem konten, komponen, struktur proyek, halaman, deployment, isu teknis.
- Memperjelas perilaku fallback GitHub sesuai implementasi, subset format `ArticleBody`, cakupan Navbar/Footer, status dan proteksi `/admin`, serta status aset `map-location.png`.
- Mencatat sisa pembaca konten GitHub dan otomasi migrasi gambar tanpa menyimpulkan CMS dihapus sepenuhnya atau dinonaktifkan permanen.
- Verifikasi dilakukan dengan membaca source terkait; source aplikasi tidak diubah. Tidak ada build, commit, push, atau deploy.

## 2026-12-09 — Sampel optimasi gambar build-time

- Area: aset publik, dependency build, dokumentasi sistem konten dan deployment.
- Menambahkan generator Sharp eksplisit untuk `background.jpg`, `services/interior.jpg`, dan `services/furniture.jpg`; menghasilkan sembilan varian WebP kualitas 85 tanpa upscaling atau crop. Master tetap utuh.
- Menambahkan Sharp `0.35.4` sebagai devDependency terkunci dan `.nvmrc` Node 22. Generator dijalankan manual melalui `npm run optimize:sample-images`; belum dihubungkan ke build atau komponen website.
- Verifikasi: generator dijalankan dua kali; semua ukuran, dimensi, rasio, dan SHA-256 hasil konsisten. Pemeriksaan visual side-by-side dilakukan pada varian 1024 px dan kartu 480 px. Build Next.js, clean install, dan deploy tidak dijalankan.

## 2026-12-09 — Optimasi WebP responsif untuk gambar aktif

- Area: aset publik, komponen gambar homepage/layanan/portofolio/profil, build, dokumentasi deployment.
- Menambahkan manifest terpusat dan generator Sharp untuk 16 sumber aktif: 11 foto JPEG, empat WebP layanan homepage, dan logo PNG. Menghasilkan 49 varian WebP tanpa upscaling/crop dan mempertahankan semua master. WebP layanan yang sudah efisien tetap tersedia sebagai kandidat resolusi asli.
- Menambahkan `ResponsiveImage` berbasis `<img srcSet sizes>` untuk aset manifest; aset konten dinamis memakai URL sumber langsung. Mempertahankan prioritas/preload untuk hero, lazy loading untuk gambar konten, sizing, rasio, object-fit/object-position dari class, dan styling yang ada.
- `npm run build` menjalankan generator melalui `prebuild` sebelum Next.js; `output: "export"` dan `images.unoptimized` tetap. `optimize:sample-images` dipertahankan sebagai alias kompatibilitas.
- Verifikasi: Sharp berjalan berulang dan semua varian dilaporkan `unchanged`; dimensi, bytes, rasio, dan ukuran terhadap master dicatat. `npm run build -- --webpack` lulus compile/type-check dan log build mencatat 13 halaman statis; seluruh 49 varian tersedia di `out/`, semua 48 `<img>` statis memakai `srcSet`, dan tidak ada referensi gambar yang hilang. ESLint lulus tanpa error (6 warning lama di file lain). Tangkapan layar mobile awal memakai ukuran jendela Chrome tanpa device emulation dan tidak merepresentasikan viewport 390 px; hasilnya dikoreksi dengan pengukuran Chrome mobile yang tepat pada pekerjaan berikutnya. Tidak ada commit, push, atau deployment.

## 2026-12-09 — Koreksi overflow pada lebar kecil

- Area: kontak dan statistik profil, layout responsif.
- Membatasi overflow horizontal internal pada kartu kontak (dekorasi gradient dan teks email) serta memperkecil gap/padding statistik profil di bawah 640 px. Ukuran font dan warna tidak berubah; jarak statistik desktop dipertahankan, dan email hanya membungkus jika ruangnya tidak cukup.
- Pengukuran Chrome DevTools dengan device emulation menunjukkan halaman hero dan artikel membungkus teks normal pada 390 px; temuan potongan teks sebelumnya berasal dari screenshot yang dipotong, bukan dari lebar CSS halaman. Pengujian akhir mencakup 7 route pada lebar 320, 360, 375, 390, 414, 430, 768, 1024, 1280, dan 1440 px.
- Verifikasi akhir: build static export dengan Webpack lulus; lint tanpa error (6 warning lama); tidak ditemukan overflow dokumen/teks atau gambar gagal pada 90 kombinasi 9 route × 10 viewport. Seluruh 49 varian WebP tetap diekspor. Tidak ada commit, push, atau deployment.
