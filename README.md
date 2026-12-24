# Dasbor SIMS (Sistem Informasi Manajemen Sekolah) - Vue 3

Aplikasi frontend dasbor SIMS dibangun menggunakan Vue 3 (JavaScript, `<script setup>`), Tailwind CSS 3, Vue Router, dan Pinia.

## Persyaratan Sistem
- Node.js (v18+)
- Windows + Laragon / PowerShell

## Cara Menjalankan

1. **Instal Dependensi:**
   ```powershell
   npm install
   ```

2. **Jalankan Mode Pengembangan (Development):**
   ```powershell
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:5173`. Mode mock aktif secara otomatis melalui `.env.development`.

3. **Build untuk Produksi:**
   ```powershell
   npm run build
   ```

## Catatan Keamanan
Keamanan autentikasi dan otorisasi yang ketat diterapkan di sisi backend. Guard di Vue Router berfungsi untuk pengalaman pengguna (UX) dan navigasi peran. Pastikan `.env` produksi tidak membocorkan kredensial atau mengaktifkan mock.
