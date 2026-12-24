# Kontrak API Endpoint SIMS (Usulan untuk Backend)

Dokumen ini berisi rancangan kontrak endpoint API yang digunakan oleh frontend SIMS.

## 1. Autentikasi (`/api/auth`)
- `POST /api/auth/login`
  - Body: `{ email, password }`
  - Respon: `{ token, user: { id, name, email, role, sekolahId, isWaliKelas } }`
- `POST /api/auth/forgot-password`
  - Body: `{ email }`
  - Respon: `{ success, message }`
- `POST /api/auth/reset-password`
  - Body: `{ password }`
  - Respon: `{ success, message }`

## 2. Admin Servis (`/api/servis`)
- `GET /api/servis/sekolah` -> Daftar sekolah (support `?q=&status=&page=&limit=`)
- `POST /api/servis/sekolah` -> Tambah sekolah baru
- `GET /api/servis/superadmin` -> Daftar superadmin sekolah
- `GET /api/servis/kesehatan` -> Metrik sistem & server

## 3. Admin Sekolah / TU (`/api/sekolah`)
- `GET /api/sekolah/siswa` -> CRUD Data Siswa
- `GET /api/sekolah/guru` -> CRUD Data Guru & Staf
- `GET /api/sekolah/kelas` -> Rombongan Belajar
- `GET /api/sekolah/mapel` -> Mata Pelajaran
- `GET /api/sekolah/jadwal` -> Workspace Grid Penjadwalan

## 4. Portal Publik (`/api/publik`)
- `GET /api/publik/jadwal/:slug` -> Jadwal sekolah yang sudah dipublikasikan
