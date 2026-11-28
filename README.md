# Info Subaru Jakarta

Website promosi dan personal sales untuk **Mas Erik Subaru Jakarta**. Versi awal ini memakai data lokal dan dummy image asset agar layout, navigasi, SEO dasar, dan alur WhatsApp dapat diuji sebelum aset resmi serta CMS Supabase disambungkan.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Build produksi:

```bash
npm run build
npm run start
```

## Route yang tersedia

- `/` — Home
- `/model` — katalog enam model
- `/model/[slug]` — detail Crosstrek, Forester, Outback, BRZ, WRX, dan WRX Wagon
- `/promo` — informasi promo melalui konsultasi
- `/teknologi-subaru`
- `/test-drive`
- `/tentang`
- `/artikel`
- `/kontak`
- `/kebijakan-privasi`
- `/sitemap.xml` dan `/robots.txt`

## Mengganti dummy asset

Data model dan URL gambar berada di `src/data/site.ts`. Gambar pada halaman Home, profil, artikel, dan teknologi berada langsung di file halaman masing-masing. Ganti URL tersebut dengan file resmi di `public/images` atau URL CDN yang memang memiliki izin penggunaan.

Jangan menambahkan harga, promo, spesifikasi, stok, logo, atau foto dealer sebelum informasinya diverifikasi dan asetnya diizinkan untuk digunakan.

## Catatan fase CMS

Struktur publik sudah dipisahkan dari data model melalui `src/data/site.ts`. Integrasi Supabase, autentikasi admin, media storage, dan CRUD dashboard dapat ditambahkan pada fase berikutnya menggunakan `.env.example`. Untuk rilis produksi, ganti metadata domain contoh pada `src/app/layout.tsx`, `src/app/sitemap.ts`, dan `src/app/robots.ts`.
