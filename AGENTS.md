<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Aturan kerja repository Hansen Projects

- Sebelum mengubah kode, baca dokumentasi teknis terkait di `docs/` dan panduan Next.js versi yang terpasang di `node_modules/next/dist/docs/`.
- Jangan mengubah arsitektur tanpa persetujuan pemilik.
- Jangan menghapus fitur atau komponen sebelum memeriksa seluruh dependensi dan penggunaan.
- Setiap perubahan kode harus memperbarui `docs/CHANGELOG.md`.
- Jika perubahan memengaruhi struktur, halaman, komponen, SEO, konten, desain, atau deployment, perbarui dokumen terkait di `docs/`.
- Jangan mengarang fakta dokumentasi. Dasarkan keterangan pada source/config yang diperiksa; tandai hal yang belum diverifikasi.
- Jangan mencatat password, token, API key, atau nilai rahasia dalam dokumentasi. Catat hanya nama variabel dan tujuan penggunaan bila relevan.
- Pertahankan blok instruksi Next.js yang digenerasikan di atas. `next dev` dapat menulis ulang blok tersebut.
- Sebelum menambah halaman atau fitur server, periksa batasan `output: "export"` dan target Netlify static hosting.
