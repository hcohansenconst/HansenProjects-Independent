# Dokumentasi Komponen

Komponen tanpa directive `"use client"` kompatibel dengan render server. Banyak komponen interaktif bertanda client dan membaca snapshot dari `useContent()`; tidak mengambil data runtime.

## Global dan lintas halaman

| Komponen | Fungsi, props, dependensi, pemakaian |
|---|---|
| `Navbar` | Navigasi global; tanpa props. `useState/useEffect` untuk scroll, `useContent`, `getContactHref`, `next/link`, ikon search. Semua halaman publik; tidak digunakan di `/admin`. Search belum terhubung ke fungsi pencarian. |
| `Footer` | Footer navigasi/kontak; tanpa props. Context `footer`/`branding`, `next/link`, ikon. Semua halaman publik; tidak digunakan di `/admin`. |
| `WhatsAppButton` | Tombol WhatsApp fixed global; tanpa props. URL `wa.me` hard-coded. Dipasang root layout. |
| `StructuredData` | JSON-LD `HomeAndConstructionBusiness`, `WebSite`, opsional `FAQPage`. Props `type?: "business" | "faq" | "all"`, `faqItems?: {question, answer}[]`. Root layout dan homepage. Base URL env/default. |
| `CTA` | Call-to-action; tanpa props, data `home.cta`, helper `getContactHref`. Homepage, layanan, portofolio. |
| `ContactSection` | Informasi dan form kontak; tanpa props, data `home.contact`. Homepage dan kontak. Submit hanya preventDefault + alert. |
| `MapSection` | Judul dan iframe; tanpa props, `home.map`. Homepage dan kontak. |
| `ServicesParallax` | Banner dengan gambar/link; tanpa props, `home.parallaxBanner`, helper link, `ResponsiveImage`. Homepage dan layanan. |
| `ArticleBody` | Props `{ body: string }`; `next/image`. Detail artikel. Mendukung heading Markdown hanya `##`/`###`, daftar tak berurutan dengan baris `- `, dan gambar Markdown satu gambar per blok dengan sumber lokal `/...` atau HTTPS. Mengonversi subset HTML `h2`, `h3`, `p`, `br`, `li`, `ul`, `ol`; wrapper `strong`, `b`, `em`, `i`, `u`, `span`, `a` dibuang dengan teks dipertahankan; tag lain dibuang. Bukan parser Markdown/HTML umum. |
| `ResponsiveImage` | Props sumber, alt, ukuran slot, `fill`, prioritas, dan kelas. Menggunakan manifest `src/data/responsiveImageManifest.json` untuk `<img srcSet sizes>` dengan varian WebP; sumber di luar manifest dirender langsung. Gambar prioritas memakai `loading="eager"` dan `fetchPriority="high"`; gambar lain lazy-loaded. Dipakai komponen publik yang menampilkan foto terdaftar dan logo. |

## Homepage

| Komponen | Peran dan dependensi | Route |
|---|---|---|
| `Hero` | Hero dan fitur dari `home.hero`, `ResponsiveImage`, ikon Io5. Gambar latar ditandai prioritas. | `/` |
| `Services` | Kartu ringkasan dari `home.services`, `ResponsiveImage`. | `/` |
| `Process` | Langkah proses dari `home.process`. | `/`; import tidak terpakai di `/layanan`. |
| `Styles` | Kartu gaya dari `home.styles`, `ResponsiveImage`. | `/` |
| `Projects` | Kartu proyek/filter kategori, `home.projects`, `useState`, `ResponsiveImage`, ikon. | `/` |
| `Locations` | Area layanan dari `home.locations`. | `/` |
| `Testimonials` | Testimoni/rating dari `home.testimonials`. | `/` |
| `FAQ` | FAQ accordion dari `home.faq`. | `/`; import tidak terpakai di `/layanan`. |

## Layanan, portofolio, profil

| Komponen | Peran dan dependensi | Route/status |
|---|---|---|
| `ServicesIntro` | Intro layanan dari `layananPage.intro`, gambar. | `/layanan` |
| `ServicesDetail` | Grid rinci dari `layananPage.servicesDetail`, gambar/ikon. | `/layanan` |
| `ServicesWhyUs` | Keunggulan dari `layananPage.whyUs`, ikon. | `/layanan` |
| `ServicesCalculator` | Kalkulator harga interaktif; state lokal, tarif/faktor hard-coded, WhatsApp. Tanpa props/context. | Tidak dirender; hanya diimpor tidak terpakai `/layanan`. |
| `PortfolioIntro` | Intro/statistik dari `portofolioPage.intro`, gambar/ikon. | `/portofolio` |
| `PortfolioGallery` | Filter dan galeri dari `portofolioPage.gallery`, state, `ResponsiveImage`. | `/portofolio` |
| `PortfolioBanner` | Banner dari `portofolioPage.banner`, helper kontak. | JSX dikomentari di `/portofolio`. |
| `AboutIntro` | Intro/profil dari `tentangKamiPage.intro`, context dan image. | `/tentang-kami` |
| `AboutVision` | Presentasi visi/misi hard-coded dan ikon Fi; tanpa props/context. | `/tentang-kami` |
| `AboutValues` | Empat nilai kerja hard-coded dan ikon Fi; tanpa props/context. | `/tentang-kami` |
| `AboutExperience` | Pengalaman dan statistik hard-coded, aset `/about/experience.jpg`, `ResponsiveImage`; tanpa props/context. | `/tentang-kami` |

## Utilitas visual

`ParallaxDivider` adalah komponen presentasional kecil tanpa import/use ditemukan. `ServicesCalculator` tidak dirender, `PortfolioBanner` tidak aktif. Periksa dependensi sebelum aktivasi/penghapusan.

Mayoritas komponen tidak menerima props dan mengambil data dari context. Selain komponen di atas, kontrak eksplisit adalah `ContentProvider({ children, initialData? })`. Tidak ada Storybook/katalog props di repo saat audit.
