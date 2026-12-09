# Hansen Projects — Ringkasan Proyek

Dokumen ini merangkum keadaan repository yang diaudit pada branch `main`. Rincian ada di [struktur](PROJECT_STRUCTURE.md), [halaman](PAGE_DOCUMENTATION.md), [komponen](COMPONENT_DOCUMENTATION.md), dan [sistem konten](CONTENT_SYSTEM.md).

## Tujuan dan bentuk aplikasi

Repository berisi website pemasaran Hansen Projects dalam bahasa Indonesia untuk layanan desain interior, custom furniture, fit-out, dan konsultasi proyek. Website dibangun sebagai situs statis: Next.js merender halaman ketika build, lalu berkas HTML/CSS/JS disajikan dari folder `out/` oleh Netlify. Ini bukan aplikasi Next.js server yang menjalankan API dinamis saat pengunjung membuka halaman.

## Teknologi

- Next.js `16.3.5`, App Router, TypeScript (`strict: true`), React `19.2.8`.
- Tailwind CSS `4` melalui `@tailwindcss/postcss`; ikon dari `react-icons`.
- Font Google melalui `next/font/google`: Cormorant dan Poppins.
- JSON lokal sebagai sumber konten: `content.json` dan `articles.json`.
- Netlify static hosting dengan output Next.js `out/`.
- CI di `.github/workflows/website-quality.yml` menjalankan build dan ESLint pada event tertentu.

## Arsitektur dan alur render

1. `src/app/layout.tsx` memuat stylesheet global, font, metadata umum, `ContentProvider`, structured data bisnis, dan tombol WhatsApp global. Ia memanggil `getSiteContent()` saat build karena aplikasi menandai layout `force-static`.
2. `src/lib/getContent.ts` membaca konten dari GitHub Contents API jika konfigurasi GitHub lengkap tersedia; jika tidak, ia membaca file JSON lokal. Kegagalan baca konten situs menghasilkan `initialContent`; artikel gagal dibaca menghasilkan daftar kosong.
3. `ContentProvider` memberikan data awal ke komponen client melalui `useContent()`. Interaksi sederhana berjalan di browser, tetapi data tidak tersimpan dari browser.
4. Route di `src/app` menyusun halaman dari komponen di `src/components`. Data artikel published dipakai membentuk halaman artikel statis ketika build.
5. `next build` menulis situs ke `out/`; konfigurasi Netlify mempublikasikan folder tersebut.

## CMS dan backend

`/admin` saat ini hanya halaman statis berisi pemberitahuan CMS nonaktif. Source route tidak memiliki autentikasi atau proteksi akses; perlindungan di tingkat hosting belum diverifikasi. UI editor dan route API CMS tidak ada pada source aktif, tetapi ini tidak membuktikan CMS dihapus sepenuhnya atau dinonaktifkan permanen: pembaca konten GitHub saat build dan otomasi migrasi gambar masih tersisa. Formulir kontak hanya mencegah submit browser dan menampilkan `alert`, tanpa menyimpan atau mengirim data. Tidak ada database yang dikonfigurasi.

`getContent.ts` masih memuat integrasi baca GitHub server-side sebagai mekanisme build-time. README masih menjelaskan kredensial CMS lama untuk menulis konten; instruksi README tersebut tidak sesuai dengan halaman `/admin` saat ini dan harus dianggap tidak berlaku untuk CMS aktif.

## Tingkat verifikasi

Fakta diturunkan dari source dan konfigurasi repository. Perilaku deploy aktual, konfigurasi dashboard Netlify/GitHub, nilai environment di CI, formulir yang terhubung ke layanan eksternal, dan status indexing domain tidak bisa dipastikan hanya dari source. Lihat [Known Issues](KNOWN_ISSUES.md).
