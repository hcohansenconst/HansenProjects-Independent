# Panduan Instalasi dan Deployment

## Prasyarat dan instalasi

Workflow menggunakan Node.js 22. `package.json` tidak menyatakan versi minimum Node lokal.

```bash
npm ci
npm run dev
```

Buka `http://localhost:3000`. App Router source ada di `src/app`. Variabel lokal dapat berada di `.env.local`; `.env*` diabaikan Git. Jangan menyimpan token dalam source atau variabel `NEXT_PUBLIC_*`.

## Scripts

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Dev server Next.js. |
| `npm run build` | Menjalankan `prebuild` (`npm run optimize:images`) lalu production build/static export ke `out/`. |
| `npm run optimize:images` | Menghasilkan varian WebP responsif dari sumber dalam `src/data/responsiveImageManifest.json` ke `public/images/optimized/`. |
| `npm run optimize:sample-images` | Alias kompatibilitas yang kini menjalankan generator seluruh gambar terdaftar. |
| `npm start` | `next start`; bukan mode hosting produksi Netlify karena output berupa static export. |
| `npm run lint` | ESLint. |

Workflow CI menjalankan `npm ci`, build dan lint. Build/lint tidak dijalankan dalam audit dokumentasi.

## Static export

`next.config.ts`: `output: "export"`, `images.unoptimized: true`. `npm run build` menjalankan Sharp lebih dahulu, kemudian menghasilkan situs di `out/`; Next menyalin hasil dalam `public/images/optimized/` ke ekspor statis. Generator memakai manifest terpusat, tidak mengubah master, menjaga rasio, dan tidak membuat lebar di atas sumber. Responsif memakai `<img srcSet sizes>`; tidak ada optimasi gambar runtime. Route artikel dinamis menggunakan `generateStaticParams()` untuk setiap artikel published; slug lain tidak diekspor. Fitur yang butuh server runtime tidak tersedia tanpa perubahan arsitektur/hosting.

Workflow build CI menggunakan Node.js 22 melalui `.nvmrc`/konfigurasi workflow. Sharp dijalankan hanya saat `prebuild`, bukan pada request pengunjung. Untuk validasi lokal pada lingkungan yang membatasi worker Turbopack, jalankan `npm run build -- --webpack`; ini tetap menjalankan `prebuild` dan static export.

`getSiteContent()` dan `getSiteArticles()` dipanggil saat build. Environment GitHub bila dipakai harus tersedia pada proses build. Jika semua variabel GitHub tidak ada, pembaca menggunakan JSON lokal. Jika konfigurasi parsial/tidak valid, `getSiteContent()` langsung memakai `initialContent` dan `getSiteArticles()` langsung mengembalikan daftar kosong, tanpa mencoba file lokal. Perbedaan fallback lain dijelaskan di [CONTENT_SYSTEM.md](CONTENT_SYSTEM.md).

## Netlify

`netlify.toml` menetapkan build `npm run build`, publish `out`, `NETLIFY_NEXT_PLUGIN_SKIP=true`, security headers (`nosniff`, referrer policy strict-origin, `SAMEORIGIN`, pembatasan camera/microphone/geolocation), dan cache immutable setahun untuk `/_next/static/*`.

Dashboard, domain, branch produksi, environment aktual dan status deploy tidak dapat dipastikan dari source. Tidak ada deployment dilakukan dalam audit.

## Status CMS dan `/admin`

`/admin` saat ini adalah halaman statis yang hanya menampilkan pemberitahuan CMS nonaktif. Route ini tidak memiliki autentikasi atau kontrol akses dalam source dan tidak boleh dianggap privat. Aturan `noindex`/`robots.txt` hanya mengatur crawler, bukan melindungi halaman. Proteksi di dashboard/hosting Netlify tidak dapat dipastikan dari repository.

UI editor dan route API CMS tidak ditemukan pada source aktif. Integrasi pembaca GitHub di `src/lib/getContent.ts` masih dapat berjalan saat build bila kredensial tersedia. Workflow GitHub Actions juga masih menjalankan otomasi migrasi gambar embedded dan dapat membuat commit bot pada push di branch tertentu. Jadi UI/API CMS tidak aktif, tetapi sisa pembaca dan otomasi belum dihapus; dokumentasi ini tidak menyimpulkan CMS dinonaktifkan permanen.

## Environment variables

| Variable | Pemakaian | Catatan |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Metadata base, canonical, robots/sitemap, structured data. | Opsional; default `https://www.hansenprojects.id`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google verification pada metadata root. | Opsional, bukan rahasia. |
| `GITHUB_PAT` | Token server-side untuk membaca konten via GitHub saat build. | Secret; jangan expose/log. |
| `GITHUB_OWNER`, `GITHUB_REPO` | Repo sumber JSON bila remote read diaktifkan. | Harus disertai PAT. |
| `GITHUB_CONTENT_BRANCH` / `GITHUB_BRANCH` | Branch baca; prioritas `GITHUB_CONTENT_BRANCH`, default `main`. | README lama menyebut `GITHUB_BRANCH`. |
| `GITHUB_PATH` | Path konten situs, default `content.json`. | Artikel tetap `articles.json`, dengan fallback format legacy. |
| `CONTENT_FILE` | Input script optimasi gambar. | Default `content.json`; bukan env runtime. |

`ADMIN_PASSWORD` disebut di README lama tetapi tidak direferensikan source aktif. Jangan anggap diperlukan. Tidak ada nilai rahasia yang ditulis dalam dokumentasi.

## GitHub Actions

`.github/workflows/website-quality.yml` berjalan pada PR ke `main`/`audit-optimization`, push ke `audit-optimization`/`perf/optimize-rendering-and-images`. Pada push workflow mencoba menyinkronkan lockfile dan mengonversi gambar embedded; bisa membuat commit bot ke branch sumber. Langkah image memasang `sharp` transient. Workflow memberi `contents: write`. Audit ini tidak menjalankan workflow.
