# OroCha — Vercel + Neon

Project ini tidak menggunakan Supabase. Frontend React/Vite mengakses backend melalui Vercel Serverless Function (`/api`), lalu backend terhubung ke Neon PostgreSQL. Token admin dan connection string hanya dibaca server.

## 1. Persiapan Neon
1. Buat project/database di https://neon.tech.
2. Salin connection string PostgreSQL dari dashboard Neon.
3. Buka SQL Editor Neon, jalankan seluruh isi `neon/schema.sql`.

## 2. Deploy ke Vercel
1. Push folder project ini ke GitHub lalu import repository di https://vercel.com.
2. Di Vercel → Project → Settings → Environment Variables, tambahkan:
   - `DATABASE_URL` = connection string Neon (gunakan pooled connection string bila tersedia).
   - `ADMIN_TOKEN` = token rahasia acak yang panjang (minimal 32 karakter).
3. Pilih environment Production (tambahkan Preview bila diperlukan), Save, lalu Redeploy.
4. Buka `/admin` dan masukkan nilai `ADMIN_TOKEN` sebagai password.

## 3. Jalankan lokal
Buat file `.env.local` di samping `package.json`, isi `DATABASE_URL` dan `ADMIN_TOKEN`, lalu jalankan:

```bash
npm install
npm run dev
```

Catatan: endpoint `/api` menggunakan Vercel Functions, jadi untuk pengujian lokal backend jalankan `npx vercel dev` (bukan `vite` langsung).

## Environment variables
| Nama | Lokasi | Fungsi |
|---|---|---|
| `DATABASE_URL` | Server Vercel | Koneksi ke Neon PostgreSQL |
| `ADMIN_TOKEN` | Server Vercel | Login dan otorisasi admin |

Jangan gunakan prefix `VITE_` untuk kedua variabel tersebut. Jangan commit `.env.local` ke Git.

## Data yang disimpan
Pesanan dan status pengiriman, kode promo dan pemakaian, newsletter, serta produk yang ditandai habis disimpan di Neon. Checkout menghitung ulang subtotal/diskon/ongkir di server.
