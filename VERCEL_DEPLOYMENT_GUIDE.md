# VERCEL_DEPLOYMENT_GUIDE.md

Panduan melakukan deployment aplikasi **Dashboard Sistem Sekolah (SIMS)** ke **Vercel** dengan arsitektur Vue.js 3 + Vite, REST API eksternal, dan MongoDB Atlas.

---

## 1. Persiapan Repository GitHub
Pastikan seluruh source code sudah tersimpan di repository GitHub:
- **Repository URL:** `https://github.com/NaApipp/dashboard-sistem-sekolah.git`
- **Branch Utama:** `main`

Pastikan file konfigurasi SPA routing `vercel.json` sudah tersedia di root direktori project sehingga router Vue.js tidak mengalami error 404 saat halaman direfresh.

---

## 2. Langkah-Langkah Deployment ke Vercel

1. Buka [Vercel Dashboard](https://vercel.com) dan login menggunakan akun GitHub Anda.
2. Klik tombol **"Add New..."** -> **"Project"**.
3. Hubungkan repository GitHub `NaApipp/dashboard-sistem-sekolah`.
4. Pada pengaturan **Configure Project**, tentukan konfigurasi berikut:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

---

## 3. Konfigurasi Environment Variables di Vercel

Sebelum menekan tombol **Deploy**, tambahkan Environment Variables pada bagian pengaturan Vercel:

- `VITE_API_BASE_URL` = `https://api.sims-nusantara.sch.id` (atau URL backend production yang diberikan oleh rekan developer backend).

> **Catatan Penting:** Jangan pernah memasukkan MongoDB Connection String atau secret backend ke dalam variabel `VITE_` karena variabel tersebut dapat terekspos di sisi klien (frontend).

---

## 4. Deploy & Verifikasi

1. Klik **Deploy** dan tunggu proses build selesai (biasanya memakan waktu 1–2 menit).
2. Setelah berhasil, Vercel akan memberikan URL deployment produksi (misalnya `https://dashboard-sistem-sekolah.vercel.app`).
3. Buka URL tersebut dan lakukan pengujian login menggunakan akun mock atau akun produksi yang terhubung ke backend REST API.
