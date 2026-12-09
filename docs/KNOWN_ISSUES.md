# Known Issues dan Keterbatasan

Temuan di bawah bersumber dari audit source pada `main`, bukan laporan runtime. Prioritas/dampak operasional belum dikonfirmasi pemilik.

## Terlihat di source

1. **Status CMS perlu dibedakan.** `/admin` saat ini hanya halaman statis pemberitahuan nonaktif; UI editor dan route API CMS tidak ditemukan pada source aktif. `getContent.ts` masih membaca konten GitHub saat build, dan workflow masih mengotomasi migrasi gambar embedded serta dapat membuat commit bot. Ini tidak membuktikan seluruh CMS telah dihapus atau dinonaktifkan permanen. README masih menjelaskan login/tulis GitHub/session yang tidak cocok dengan UI saat ini.
2. **`/admin` tidak dilindungi di source.** Halaman tidak memiliki autentikasi atau access control. `noindex` dan larangan robots bukan proteksi akses. Proteksi tingkat hosting Netlify belum diperiksa.
3. **Form kontak tidak mengirim permintaan.** `ContactSection` menghentikan submit default dan menampilkan alert; tidak ada request, penyimpanan, email, atau integrasi Netlify Forms.
4. **Pencarian navbar belum dibuat.** Ikon search berupa button tanpa handler.
5. **Komponen belum dipakai/diaktifkan.** `ServicesCalculator` dan `ParallaxDivider` tidak memiliki usage; JSX `PortfolioBanner` dikomentari; route layanan mengimpor namun tidak merender `Process`, `FAQ`, `ServicesCalculator`.
6. **Fallback tidak memvalidasi schema penuh.** JSON diparse sebagai tipe TS tanpa validator runtime; merge konten top-level bukan deep merge.
7. **Kontak bukan satu sumber kebenaran.** Data content, footer, WhatsApp dan JSON-LD memiliki string/hard-code berbeda. Konfirmasi sebelum diseragamkan.
8. **Structured data hard-coded.** Business schema tidak membaca data contact JSON; schema Article belum ditemukan.
9. **Optimasi gambar bergantung pada Sharp saat build.** Sharp `0.35.4` ada sebagai devDependency terkunci; environment deployment harus memasang devDependencies sebelum `prebuild`/build.
10. **Aset publik kandidat template/tidak terpakai.** SVG `next`, `vercel`, `globe`, `window`, `file`, dan `/uploads/articles` tidak ditemukan sebagai cover artikel aktif; `map-location.png` ada tetapi tidak ditemukan referensinya di source. Mungkin ada penggunaan manual/eksternal.

## Batasan static hosting

- Tidak ada API server/penerima form runtime pada output Netlify statis.
- Artikel baru/published perlu build ulang agar halaman slug diekspor.
- `NEXT_PUBLIC_SITE_URL`/kredensial GitHub harus tersedia saat build bila diperlukan.
- Konfigurasi dashboard Netlify, redirect, deploy preview dan access control tidak diperiksa.

## Belum dapat dipastikan

- Apakah environment GitHub/Vercel diatur dan siapa yang memakai remote content read.
- Status workflow CI terbaru dan hasil deployment Preview (tidak dilakukan dalam pekerjaan ini).
- Apakah ada access control di tingkat hosting untuk `/admin`, dan apakah UI/API CMS akan diaktifkan kembali atau dihapus dalam perubahan mendatang.
- Penggunaan manual aset `/uploads/articles`.
- Kebenaran kontak, klaim angka proyek, dan estimasi harga kalkulator.
- Tangkapan layar Chrome awal menggunakan `--window-size` tanpa device emulation dan menghasilkan viewport layout yang lebih lebar daripada screenshot; teks intro/hero/artikel tampak terpotong pada gambar tangkapan tersebut. Pengukuran ulang dengan Chrome DevTools device emulation menunjukkan teks membungkus normal pada 390 px. Overflow kecil aktual pada email kartu kontak (terukur pada 1024 px) dan statistik profil (lebar 320–390 px) sudah diperbaiki.
- Accessibility menyeluruh, performa jaringan pada perangkat nyata, dan kondisi browser/perangkat lain.
- Status indexing, sitemap yang disajikan, analytics, form live, dan routing canonical domain.
