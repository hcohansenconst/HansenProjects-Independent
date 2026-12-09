# Design System

## Fondasi visual

Token utama berada di `src/app/globals.css` dan dihubungkan ke Tailwind melalui `@theme inline`.

| Token | Nilai awal | Penggunaan |
|---|---|---|
| `--background` | `#002044` | Latar navy utama. |
| `--foreground` | `#ffffff` | Teks utama pada latar gelap. |
| `--primary` | `#dbae6b` | Aksen emas, CTA, highlight. |
| `--primary-hover`, `--primary-dark` | `#dbae6b` | Saat ini sama dengan aksen utama. |
| `--card-bg` | `#0a1b3f` | Latar kartu. |
| `--input-bg` | `#ffffff` | Latar input. |
| `--text-muted` | `#cbd5e1` | Teks sekunder. |
| `--border-color` | `#1e3a8a` | Border umum. |

Warna tambahan ditulis langsung di JSX (misalnya navy `#001730`, emas `#edd097`, `#c2954e`, putih/abu-abu). Token CSS bukan satu-satunya sumber warna. Area kontak memakai latar putih, halaman lain umumnya navy.

## Tipografi

`src/app/layout.tsx` memakai Cormorant dan Poppins dari `next/font/google`, dengan variabel `--font-cormorant` dan `--font-poppins`. Tailwind memetakan `font-sans` ke Poppins dan `font-serif` ke Cormorant plus fallback sistem. Judul sering memakai serif; body dan label memakai sans-serif. Build memerlukan akses/cache font Google.

## Layout, spacing, responsive

- Container umum `max-w-[1400px] mx-auto px-6 lg:px-10`; artikel memakai container lebih sempit.
- Section memakai kelas utility spacing (umumnya `py-16` hingga `py-20`) dan grid responsif.
- Breakpoint default yang terlihat: `sm` 640px, `md` 768px, `lg` 1024px. Tidak ditemukan breakpoint kustom. Navbar link tampil mulai `lg`, CTA desktop `md`; grid portofolio berubah pada `sm`/`lg`.
- Spacing mayoritas ditentukan inline lewat kelas Tailwind, tidak melalui token terpusat.
- Gambar memakai rasio seperti `16/10`, `16/9`, `object-cover`; beberapa `next/image` mengatur `sizes`.

## Tombol, kartu, interaksi

Pola umum: tombol CTA emas dengan teks navy, tombol outline emas pada navbar, hover putih/emas, kartu gelap dengan border tipis putih, label uppercase dan tracking. Interaksi aktif: filter proyek/galeri, FAQ accordion, navbar scroll, WhatsApp eksternal. Tombol pencarian belum melakukan pencarian; form kontak hanya menampilkan alert.

## Aksesibilitas

Gambar umumnya memiliki alt, tombol search berlabel, dan WhatsApp memiliki label aksesibel. Audit ini tidak menjalankan checker accessibility. Pertahankan label input eksplisit (saat ini sejumlah input memakai placeholder), fokus keyboard, kontras, dan state fokus saat melakukan perubahan.
