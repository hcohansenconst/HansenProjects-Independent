# Sistem Konten

## Sumber dan alur data

Konten situs bertipe `SiteContent` di `src/data/initialContent.ts`. Data yang diperiksa ada di `content.json`, dengan cabang `branding`, `home`, `layananPage`, `portofolioPage`, `tentangKamiPage`, `footer`. Artikel terpisah ada di `articles.json` sebagai array `Article`. `initialContent` adalah fallback situs; jaga tipe, fallback dan JSON tetap selaras.

`getSiteContent()` dan `getSiteArticles()` dalam `src/lib/getContent.ts` berjalan server-side saat build.

- Jika ketiga variabel `GITHUB_PAT`, `GITHUB_OWNER`, dan `GITHUB_REPO` tidak disediakan, kedua fungsi memakai sumber lokal.
- Jika konfigurasi GitHub parsial atau tidak valid dan `getGitHubContentConfig()` melempar error, `getSiteContent()` langsung mengembalikan `initialContent`; ia tidak mencoba file lokal. Pada kondisi yang sama, `getSiteArticles()` langsung mengembalikan `[]`; ia juga tidak mencoba sumber lokal.
- Dengan konfigurasi valid, kegagalan request konten situs (status non-success atau exception) dilanjutkan dengan pembacaan file lokal; jika itu gagal, hasilnya `initialContent`.
- Dengan konfigurasi valid, artikel remote dibaca dari `articles.json`. Jika responsnya 404, fungsi mencoba format artikel legacy dari file konten remote, lalu jalur lokal bila tidak mendapat artikel. Respons remote selain 404 langsung menghasilkan `[]` tanpa fallback lokal. Respons sukses yang JSON-nya bukan array juga langsung menghasilkan `[]`. Exception saat request atau parsing ditangkap dan alur mencoba file lokal.
- Jika remote tidak digunakan, atau alur berlanjut ke fallback lokal, artikel dibaca dari `articles.json`, kemudian format legacy pada file yang ditentukan `GITHUB_PATH`; jika semua gagal, hasilnya `[]`.

`ContentProvider` membagikan snapshot data ke komponen browser tanpa penulisan balik. Pembacaan remote ini merupakan sisa integrasi build-time; tidak ada editor CMS atau API penulis konten aktif.

## Format artikel

| Field | Keterangan |
|---|---|
| `id`, `title`, `slug` | ID, judul dan slug URL unik. |
| `excerpt`, `category`, `author`, `publishedAt` | Ringkasan, kategori, penulis, tanggal string `YYYY-MM-DD`. |
| `status` | `"draft"` atau `"published"`; hanya published ditampilkan, dibuat statis dan masuk sitemap. |
| `body` | String konten. `ArticleBody` mengenali heading Markdown `##` dan `###`, blok daftar tak berurutan yang setiap barisnya diawali `- `, serta satu gambar Markdown per blok. Ini bukan dukungan Markdown penuh. Renderer juga mengonversi subset HTML: `h2`, `h3`, `p`, `br`, `li`, `ul`, `ol`; wrapper `ul`/`ol` dibuang dan semua item `li` dirender sebagai daftar tak berurutan. Wrapper `strong`, `b`, `em`, `i`, `u`, `span`, dan `a` dibuang tetapi teks dipertahankan. Tag HTML lain dilepas. |
| `coverImage`, `coverImageAlt?` | Cover; string kosong dianggap tidak ada, alt opsional. |
| `seoTitle`, `seoDescription`, `focusKeyword?` | Metadata; title/description fallback ke title/excerpt. |

Snapshot saat audit: 10 artikel, 1 published, 9 draft; semua tanggal `2026-11-18`, seluruh cover kosong. Jumlah dapat berubah.

## Menambahkan artikel

1. Tambahkan objek ke `articles.json` dengan `id` dan `slug` unik.
2. Isi field sesuai interface `Article`; gunakan `status: "draft"` sampai siap, tanggal `YYYY-MM-DD`.
3. Tulis `body` dengan teks, heading Markdown `##`/`###`, daftar dengan `- `, atau subset HTML yang disebut di tabel. Gambar inline harus menjadi blok gambar Markdown tersendiri; sumbernya harus path yang diawali `/` atau URL HTTPS. Simpan gambar lokal di bawah `public/`. Parser tidak mendukung Markdown penuh atau inline formatting umum.
4. Isi SEO title/description dan alt cover. Hindari memasukkan data:image Base64 besar.
5. Untuk tayang, ubah status menjadi `published`. Artikel baru perlu rebuild/deploy agar halaman slug ikut diekspor.

`examples/article-import-example.json` hanya contoh data. Tidak ada UI atau pipeline import aktif yang ditemukan.

## Gambar

Path publik seperti `/services/...` dan `/uploads/site/...` menunjuk file di `public/`. Image optimizer Next dinonaktifkan karena static export. `scripts/optimize-inline-images.mjs` mengubah string Base64 PNG/JPEG/WebP dalam file `content.json` menjadi WebP (maksimum 1600×1600) dan menulis path `/uploads/site/...`; nama stabil berbasis path dan SHA. Script membutuhkan Sharp. Sharp kini tercantum sebagai devDependency; workflow yang ada masih memasang Sharp secara transient sebelum menjalankan migrasi inline pada event push tertentu.

`src/data/responsiveImageManifest.json` mendaftarkan 16 sumber lokal yang dipakai situs: 11 foto JPEG, empat gambar WebP layanan homepage, dan logo PNG. `scripts/optimize-images.mjs` membaca manifest tersebut dan menggunakan Sharp `0.35.4` untuk menghasilkan 49 varian WebP ke `public/images/optimized/`: tiga lebar untuk masing-masing dari 15 foto dan empat lebar logo. Foto dikodekan pada kualitas 85; logo menggunakan WebP lossless. Lebar dibatasi oleh lebar sumber, tanpa upscaling atau crop, dan rasio dipertahankan. Master asli tetap berada pada path asal. Generator menulis hanya ketika hasil berbeda, sehingga pemanggilan berulang menghasilkan file yang stabil.

`npm run build` menjalankan `prebuild`, yang memanggil `npm run optimize:images`, sebelum `next build`. Next menyalin direktori `public/` beserta varian ke static export `out/`. Sharp hanya berjalan saat build; tidak ada optimasi gambar per request. Konfigurasi `output: "export"` dan `images.unoptimized: true` tetap digunakan.

Komponen `src/components/ResponsiveImage.tsx` menggunakan elemen HTML `<img>` dengan `srcSet` dan `sizes` karena `next/image` tidak menyediakan prop `srcSet` untuk meneruskan daftar varian kustom. Sumber yang terdaftar di manifest menggunakan kandidat WebP responsif; sumber dinamis/eksternal atau sumber yang tidak terdaftar memakai URL asal. Gambar hero/intro yang ditandai `priority` dimuat eager dan mendapat `fetchPriority="high"`; gambar lainnya lazy-loaded. Ukuran slot, `fill`, kelas, object-fit dan object-position ditentukan dari pemanggil agar layout yang ada dipertahankan.

`scripts/optimize-sample-images.mjs` kini menjadi entry point kompatibilitas untuk generator umum. `npm run optimize:sample-images` menjalankan `npm run optimize:images`, jadi tidak lagi terbatas pada tiga gambar sampel awal. Sharp `0.35.4` dikunci sebagai devDependency; lingkungan build harus memasang devDependencies sebelum menjalankan build.

## Status CMS dan sisa implementasi

Route `/admin` saat ini hanya halaman statis yang menampilkan pemberitahuan CMS nonaktif. Tidak ada autentikasi aplikasi atau proteksi route di source; halaman itu sendiri bukan area privat. Perlindungan tingkat hosting (misalnya password protection Netlify) tidak dapat dipastikan dari source.

UI editor dan route API CMS tidak ditemukan pada source aktif. Namun, ini tidak membuktikan bahwa seluruh CMS telah dihapus atau dinonaktifkan permanen: `getContent.ts` masih menyediakan pembacaan konten GitHub saat build, dan workflow GitHub Actions masih menjalankan script migrasi gambar embedded lalu dapat melakukan commit bot pada branch push yang ditentukan. `scripts/optimize-inline-images.mjs` juga masih ada. README menjelaskan operasi CMS lama dan tidak cocok dengan UI saat ini.

## Perhatian lain

- `withoutEmbeddedArticles` menghapus field artikel legacy lalu menggabungkan top-level dengan fallback; bukan deep merge atau validasi runtime penuh.
- Konten berisi detail kontak publik, bukan rahasia kredensial. Pastikan akurat sebelum mengubah.
