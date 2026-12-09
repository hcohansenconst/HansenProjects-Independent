# SEO dan Metadata

## Metadata global

`src/app/layout.tsx` menetapkan metadata base dari `NEXT_PUBLIC_SITE_URL` atau `https://www.hansenprojects.id`, title default/template, description, keywords, author/publisher, canonical root, Open Graph berbahasa `id_ID`, Twitter large card, robots index/follow, favicon. Google verification ditambahkan bila `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` tersedia. `<html>` memakai `lang="id"`.

## Metadata per route

- `/layanan`, `/portofolio`, `/tentang-kami`, `/kontak`, `/artikel`: title, description dan canonical masing-masing; halaman marketing tertentu juga memberi Open Graph.
- `/artikel/[slug]`: `generateMetadata` memakai `seoTitle`/`seoDescription` dengan fallback title/excerpt, canonical slug, OG article, cover dan tanggal publikasi.
- `/admin`: metadata `noindex`, `nofollow`, `nocache`; robots juga memblokir `/admin`.
- Homepage memakai metadata layout.

## Canonical, robots, sitemap

`src/app/robots.ts` menghasilkan aturan untuk semua crawler dan Googlebot: allow `/`, disallow `/admin` dan `/api/`, URL sitemap `${baseUrl}/sitemap.xml`. `src/app/sitemap.ts` membuat URL root, layanan, portofolio, tentang, kontak, artikel, lalu setiap artikel published. Base URL berasal dari environment/fallback yang sama. Cover artikel dapat menjadi image URL sitemap. `revalidate = false`; pada static export file dibuat ketika build.

## Structured data

`StructuredData` menghasilkan JSON-LD `HomeAndConstructionBusiness` dan `WebSite` di root layout; homepage memberi `FAQPage` dari konten FAQ. Business schema memiliki alamat, telepon, email, logo, gambar dan Instagram yang ditulis langsung dalam komponen. Schema `Article` per halaman artikel belum ditemukan.

## Optimasi dan hal belum diverifikasi

Halaman/artikel dirender statis; draft tidak masuk listing, static params atau sitemap. OG utama menggunakan `/background.jpg`. Atur `NEXT_PUBLIC_SITE_URL` pada build agar preview tidak menghasilkan canonical domain produksi.

Belum dicek: rich results, Search Console, crawl/index aktual, redirect domain www/non-www, robots pada deploy, Core Web Vitals, dan kebenaran kontak schema. Nilai structured data hard-coded tidak selalu sama dengan kontak `content.json`; rekonsiliasi perlu konfirmasi pemilik.
