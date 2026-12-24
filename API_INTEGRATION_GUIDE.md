# API_INTEGRATION_GUIDE.md

Dokumentasi kontrak API dan spesifikasi integrasi backend untuk **Dashboard Sistem Sekolah (SIMS)** yang terhubung dengan database **MongoDB Atlas**.

---

## 1. Arsitektur Komunikasi
- **Frontend:** Vue.js 3 (Single Page Application di Vercel)
- **Backend:** REST API Eksternal (Node.js / Express / NestJS)
- **Database:** MongoDB Atlas

Semua komunikasi data antara frontend dan database **wajib** melalui backend REST API. Frontend tidak melakukan koneksi langsung ke MongoDB Atlas.

---

## 2. Base URL & Konfigurasi HTTP
- **Environment Variable (Frontend):** `VITE_API_BASE_URL`
- **Authentication:** Bearer Token (JWT) dikirim via Header `Authorization: Bearer <token>` atau HttpOnly Cookie.

---

## 3. Daftar Modul & Kebutuhan Endpoint API

### A. Autentikasi (`/api/v1/auth`)
- `POST /login` — Autentikasi pengguna (NIP / NISN / Email + Password). Mengembalikan token JWT dan objek user (role, schoolId, name).
- `POST /logout` — Menghapus sesi aktif.
- `GET /profile` — Mendapatkan profil pengguna yang sedang login.
- `POST /forgot-password` — Mengirim tautan reset password.
- `POST /reset-password` — Mengubah password menggunakan token valid.
- `POST /first-login-change` — Mengganti password sementara saat pertama kali login.

### B. Superadmin / Service Administration (`/api/v1/superadmin`)
- `GET /schools` — Daftar seluruh sekolah (Multi-tenant management).
- `POST /schools` — Tambah sekolah baru.
- `PUT /schools/:id` — Edit data sekolah.
- `GET /packages` — Manajemen paket langganan.
- `GET /consultations` — Daftar permintaan konsultasi.
- `GET /audit-logs` — Log audit sistem lintas tenant.
- `GET /system-health` — Status kesehatan server, database, dan memori.

### C. Admin Sekolah / Tata Usaha (`/api/v1/school`)
- `GET /students` — Daftar siswa per sekolah (`schoolId`).
- `POST /students` — Tambah siswa baru.
- `GET /teachers` — Daftar guru dan staf.
- `GET /classes` — Daftar rombongan belajar / kelas.
- `POST /classes/homeroom` — Mengatur wali kelas (`AturWaliKelas`).
- `GET /accounts` — Manajemen akun pengguna (`KelolaAkun`).
- `POST /accounts/bulk` — Generate akun massal.
- `GET /subjects` — Mata pelajaran.
- `GET /academic-years` — Tahun ajaran aktif.

### D. Kepala Sekolah (`/api/v1/principal`)
- `GET /dashboard-summary` — Statistik eksekutif sekolah.
- `GET /announcements/monitor` — Monitoring pengumuman terpusat.

### E. Guru & Wali Kelas (`/api/v1/teacher`)
- `GET /schedule` — Jadwal mengajar guru.
- `GET /attendance` — Rekap absensi kelas walian.
- `POST /journal` — Jurnal kegiatan mengajar.

### F. Siswa (`/api/v1/student`)
- `GET /portal` — Dashboard akademik siswa (nilai, absensi, jadwal).

### G. Portal Publik (`/api/v1/public`)
- `GET /schedule/:slug` — Jadwal pelajaran publik per sekolah.

---

## 4. Usulan Skema MongoDB Atlas Collections
Backend developer disarankan menggunakan struktur MongoDB berikut:
1. `users` (id, schoolId, username, email, passwordHash, role, status)
2. `schools` (id, name, npsn, address, packageId, status)
3. `students` (id, schoolId, nisn, name, classId, gender)
4. `teachers` (id, schoolId, nip, name, subjects, isHomeroom)
5. `classes` (id, schoolId, name, grade, major, homeroomTeacherId)
6. `subjects` (id, schoolId, code, name)
7. `academic_years` (id, schoolId, year, semester, isActive)
8. `schedules` (id, schoolId, classId, day, timeSlot, subjectId, teacherId)
9. `announcements` (id, schoolId, title, content, targetRole, createdAt)
10. `audit_logs` (id, schoolId, userId, action, timestamp)

---
*Catatan: Struktur collection dan endpoint di atas adalah usulan awal yang menunggu konfirmasi final dari tim backend developer.*
