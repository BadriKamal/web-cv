# WebsiteCV

Website CV profesional bilingual (ID/EN) menggunakan pure Astro + Astro DB + Tailwind CSS.

## Fitur

- CV publik lengkap: Home/About, Experience, Projects, Skills, Education, Contact.
- Bilingual route: `/'` (Indonesia) dan `/en` (English).
- Dashboard CMS untuk mengelola semua konten CV.
- Auth single admin local berbasis session cookie.

## Menjalankan Project

```bash
npm run dev
```

Untuk build production lokal:

```bash
ASTRO_DATABASE_FILE=file:./.astro/content.db npm run build
```

## Akses Admin

- URL: `/login`
- Username sementara: `admincv`
- Password sementara: `tempCV2026!`

Silakan ganti kredensial ini setelah setup awal.
