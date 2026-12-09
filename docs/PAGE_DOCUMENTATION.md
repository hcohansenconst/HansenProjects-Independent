# Dokumentasi Halaman

Semua halaman dibungkus root layout dan `ContentProvider`. Navbar/footer membaca context; halaman publik dibangun secara statis.

| URL | Source dan komponen | Data dan navigasi |
|---|---|---|
| `/` | `src/app/page.tsx`: `StructuredData(faq)`, `Hero`, `Services`, `Process`, `Styles`, `Projects`, `Locations`, `Testimonials`, `FAQ`, `ServicesParallax`, `ContactSection`, `MapSection`, `CTA`, `Navbar`/`Footer`. | `content.json` via `getSiteContent()`/context. Navigasi global, CTA layanan/kontak. |
| `/layanan` | `src/app/layanan/page.tsx`: `ServicesIntro`, `ServicesDetail`, `ServicesParallax`, `ServicesWhyUs`, `CTA`, navbar/footer. | `layananPage` JSON. File mengimpor `Process`, `FAQ`, `ServicesCalculator` tetapi tidak merendernya. |
| `/portofolio` | `src/app/portofolio/page.tsx`: `PortfolioIntro`, `PortfolioGallery`, `CTA`, navbar/footer. | `portofolioPage.intro`/`gallery`; `PortfolioBanner` diimpor tetapi JSX dikomentari. |
| `/tentang-kami` | `src/app/tentang-kami/page.tsx`: `AboutIntro`, `AboutVision`, `AboutValues`, `AboutExperience`, navbar/footer. | `tentangKamiPage` dari JSON/context. |
| `/kontak` | `src/app/kontak/page.tsx`: `ContactSection`, `MapSection`, navbar/footer. | `home.contact`, `home.map`; `ContactSection` memiliki `id="kontak-kami"`. Form tidak mengirim ke backend. |
| `/artikel` | `src/app/artikel/page.tsx`: daftar kartu dan navbar/footer. | `getSiteArticles()`, filter `status === "published"`, urut terbaru. Link ke `/artikel/{slug}`. |
| `/artikel/{slug}` | `src/app/artikel/[slug]/page.tsx`: detail, `ArticleBody`, navbar/footer. | `generateStaticParams()` hanya slug published; `dynamicParams=false`. Slug draft/tidak dikenal tidak dibuat saat build. |
| `/admin` | `src/app/admin/page.tsx`: halaman statis berisi pesan CMS nonaktif dan link homepage; layout memberi noindex. | Tidak memiliki autentikasi atau proteksi route di source. `robots.ts` melarang crawler, tetapi itu bukan kontrol akses. Proteksi hosting belum diverifikasi. |

## Navigasi global

`Navbar` membaca `branding.navLinks`, menambah Artikel bila tidak ditemukan, logo menuju `/`, CTA menggunakan `getContactHref`; item pencarian hanya ikon/button presentasional saat ini. Desktop nav disembunyikan di bawah breakpoint `lg`; tidak ditemukan menu mobile pengganti. `Footer` menyediakan link beranda, tentang, layanan, portofolio, kontak. Tombol WhatsApp global memakai URL tetap.

## Metadata

Metadata khusus tersedia untuk halaman layanan, portofolio, tentang, kontak, artikel dan detail artikel. Homepage memakai metadata default layout. `/admin` noindex. Lihat [SEO_DOCUMENTATION.md](SEO_DOCUMENTATION.md).
