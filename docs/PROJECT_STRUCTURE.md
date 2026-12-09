# Struktur Proyek

Daftar berfokus pada source aktif dan konfigurasi yang memengaruhi build atau konten.

```text
.
├── .github/workflows/website-quality.yml   # CI build, lint, sinkronisasi konten/gambar
├── articles.json                           # Artikel terpisah
├── content.json                            # Konten situs dan halaman
├── examples/article-import-example.json    # Contoh format artikel (bukan pipeline aktif)
├── netlify.toml                            # Build/publish dan HTTP headers Netlify
├── next.config.ts                          # Static export dan pengaturan image
├── package.json / package-lock.json        # Dependencies dan scripts npm
├── scripts/optimize-inline-images.mjs      # Migrasi data:image dalam konten ke WebP
├── scripts/optimize-images.mjs             # Generator Sharp untuk semua sumber pada manifest
├── scripts/optimize-sample-images.mjs      # Alias kompatibilitas ke generator umum
├── src/
│   ├── app/                                # Route App Router dan CSS global
│   ├── components/                         # Section, navigasi, artikel, data terstruktur
│   │   └── ResponsiveImage.tsx              # <img> dengan srcSet/sizes untuk aset manifest
│   ├── context/ContentContext.tsx           # Provider konten React
│   ├── data/initialContent.ts               # Tipe SiteContent/Article dan fallback
│   ├── data/responsiveImageManifest.json    # 16 sumber dan lebar varian responsif
│   └── lib/                                 # Pembaca JSON/GitHub dan helper link
└── public/                                  # Gambar, logo, favicon, ikon, uploads
    └── images/optimized/                   # 49 varian WebP untuk 16 sumber pada manifest
```

## Konfigurasi root

| File | Fungsi / hubungan |
|---|---|
| `.nvmrc` | Memilih major Node.js 22 untuk environment lokal yang memakai nvm. |
| `package.json` | Scripts `dev`, `prebuild`, `build`, `optimize:images`, `optimize:sample-images`, `start`, `lint`; Sharp menjadi devDependency untuk optimasi build-time. |
| `package-lock.json` | Lockfile npm untuk `npm ci`; CI punya langkah rekonsiliasi lockfile pada push di branch tertentu. |
| `next.config.ts` | `output: "export"` mengeluarkan situs ke `out`; `images.unoptimized: true` karena tidak ada image optimizer server. |
| `netlify.toml` | Build `npm run build`, publish `out`, melewati Next plugin, menetapkan security/cache headers. |
| `postcss.config.mjs` | Mengaktifkan plugin PostCSS Tailwind v4. |
| `eslint.config.mjs` | ESLint Next Core Web Vitals dan TypeScript. |
| `tsconfig.json` | TypeScript strict, bundler resolution, alias `@/*` ke `src/*`. |
| `.gitignore` | Mengecualikan dependency, output build, `.env*`, cache dan artefak lokal. |
| `README.md` | README awal; bagian variabel CMS lama tidak cocok dengan implementasi admin sekarang. |
| `CLAUDE.md` | Berisi referensi `@AGENTS.md`; tidak menambah aturan mandiri. |
| `AGENTS.md` | Instruksi Next.js yang digenerasikan plus aturan kontribusi dokumentasi (lihat root). |

## Source `src/`

### App Router (`src/app/`)

| Path | Fungsi |
|---|---|
| `layout.tsx` | Layout root, fonts, metadata global, provider, structured data bisnis, WhatsApp. |
| `page.tsx` | `/`; homepage. |
| `layanan/page.tsx` | `/layanan`; layanan. |
| `portofolio/page.tsx` | `/portofolio`; galeri proyek. |
| `tentang-kami/page.tsx` | `/tentang-kami`; profil. |
| `kontak/page.tsx` | `/kontak`; kontak dan peta. |
| `artikel/page.tsx` | `/artikel`; indeks artikel published. |
| `artikel/[slug]/page.tsx` | Detail artikel published; parameter dibangun statis. |
| `admin/layout.tsx`, `admin/page.tsx` | Metadata noindex dan pemberitahuan CMS nonaktif. |
| `robots.ts`, `sitemap.ts` | Metadata routes untuk robots.txt dan sitemap.xml saat build. |
| `globals.css` | Import Tailwind, design tokens CSS, warna body. |
| `favicon.ico` | Favicon. |

### Data, context, dan utilitas

- `src/data/initialContent.ts`: tipe `SiteContent`, `Article`, dan data fallback lengkap.
- `src/lib/getContent.ts`: pembaca server-only untuk konten situs/artikel, validasi path GitHub, fallback lokal, dan dukungan format artikel legacy. Dipanggil root layout, homepage, listing/detail artikel, sitemap.
- `src/context/ContentContext.tsx`: provider statis dan hook `useContent()` untuk komponen client.
- `src/lib/contactLink.ts`: mengarahkan anchor kontak lokal ke `/kontak#...` supaya link berlaku lintas halaman.

### Komponen

`src/components` berisi komponen halaman dan global. Matriks dependensi, props, dan status pemakaian ada di [COMPONENT_DOCUMENTATION.md](COMPONENT_DOCUMENTATION.md). `ServicesCalculator.tsx` dan `ParallaxDivider.tsx` tidak dipakai; `PortfolioBanner.tsx` tidak aktif. Periksa ulang sebelum menghapus.

### Aset publik

- `public/background.jpg`, `logo-hansen.png`, `favicon.ico`: aset branding yang dirujuk source. `public/map-location.png` tersedia, tetapi referensi pemakaiannya belum ditemukan dalam source code.
- `public/about/`, `public/services/`, `public/styles/`, `public/projects/`: aset halaman/item konten.
- `public/uploads/site/`: gambar WebP hasil migrasi data gambar embedded.
- `public/uploads/articles/`: aset artikel yang ada pada repo; belum digunakan `coverImage` artikel saat audit.
- `public/images/optimized/`: 49 varian WebP yang dihasilkan dari 16 sumber oleh `scripts/optimize-images.mjs`; digunakan lewat `ResponsiveImage`. Master pada path asal tetap dipertahankan.
- `public/*.svg` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`): aset bawaan/template atau penggunaan belum ditemukan.

## Kandidat file tidak terpakai

Pencarian import/usages saat audit: `ServicesCalculator.tsx` dan `ParallaxDivider.tsx` tidak dipakai; `PortfolioBanner.tsx` hanya direferensikan sebagai JSX komentar di route portofolio; route layanan mengimpor `Process`, `FAQ`, dan `ServicesCalculator` tetapi tidak merendernya. Aset bawaan adalah kandidat, bukan kepastian dead code. Jangan hapus otomatis.
