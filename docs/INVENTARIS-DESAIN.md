# Inventaris Desain SIMS (Sistem Informasi Manajemen Sekolah)

Dokumen ini berisi daftar folder desain Stitch yang tersedia, dipetakan ke peran, usulan route, serta catatan implementasi.

## Tabel Inventaris Desain

| Folder Desain | Peran / Konteks | Usulan Route | Catatan & Fitur |
|---|---|---|---|
| `01._authentication_login_lupa_reset_password` | Autentikasi | `/auth/login`, `/auth/lupa-password`, `/auth/reset-password` | Login, lupa kata sandi, reset kata sandi (semua peran). |
| `sims_service_administration_dashboard`, `sims_admin_servis_dasbor_mobile_hp` | Admin Servis | `/servis` | Dasbor utama admin servis (desktop & mobile). |
| `sims_admin_servis_manajemen_sekolah` | Admin Servis | `/servis/sekolah` | Manajemen daftar sekolah, tambah sekolah, filter/pencarian. |
| `sims_admin_servis_akun_superadmin` | Admin Servis | `/servis/superadmin` | Manajemen akun superadmin sekolah. |
| `sims_admin_servis_fitur_paket` | Admin Servis | `/servis/paket` | Pengaturan paket dan fitur aktif per sekolah. |
| `sims_admin_servis_permintaan_konsultasi` | Admin Servis | `/servis/konsultasi` | Daftar permintaan konsultasi dan uji coba, penjadwalan demo. |
| `sims_admin_servis_log_audit` | Admin Servis | `/servis/audit` | Log audit aktivitas sistem. |
| `sims_admin_servis_kesehatan_sistem` | Admin Servis | `/servis/kesehatan` | Memantau metrik kesehatan sistem, server, dan database. |
| `sims_admin_servis_keamanan_akun_saya` | Admin Servis | `/servis/keamanan` | Keamanan akun (ganti password, 2FA, sesi aktif). |
| `sims_dashboard_admin_sekolah_tu`, `sims_admin_sekolah_tu_dasbor_mobile_hp` | Admin Sekolah / TU | `/sekolah/dasbor` | Dasbor admin sekolah dan TU (desktop & mobile). |
| `sims_admin_sekolah_tu_data_siswa` | Admin Sekolah / TU | `/sekolah/siswa` | CRUD data siswa. |
| `sims_admin_sekolah_tu_guru_staf` | Admin Sekolah / TU | `/sekolah/guru` | CRUD guru dan staf. |
| `sims_admin_sekolah_tu_kelas_rombel` | Admin Sekolah / TU | `/sekolah/kelas` | Manajemen kelas dan rombongan belajar. |
| `sims_admin_sekolah_tu_mata_pelajaran` | Admin Sekolah / TU | `/sekolah/mapel` | Manajemen mata pelajaran. |
| `sims_admin_sekolah_tu_tahun_ajaran` | Admin Sekolah / TU | `/sekolah/tahun-ajaran` | Pengaturan tahun ajaran aktif. |
| `sims_jadwal_workspace_grid_penjadwalan_tu`, `sims_jadwal_kode_guru_jam_pelajaran_publikasi` | Admin Sekolah / TU | `/sekolah/jadwal` | Workspace grid penjadwalan, kode guru, jam pelajaran, publikasi. |
| `sims_dashboard_kepala_sekolah`, `sims_kepala_sekolah_dasbor_mobile_hp` | Kepala Sekolah | `/kepsek/dasbor` | Dasbor ringkasan eksekutif untuk kepala sekolah (desktop & mobile). |
| `sims_kepala_sekolah_monitoring_pengumuman` | Kepala Sekolah | `/kepsek/pengumuman` | Monitoring pengumuman sekolah. |
| `sims_dashboard_guru_mobile`, `sims_guru_wali_kelas_dashboard_pengumuman`, `sims_guru_wali_kelas_notifikasi_pengumuman_mobile` | Guru & Wali Kelas | `/guru/dasbor`, `/guru/pengumuman` | Dasbor guru, jadwal mengajar, pengumuman, dan fitur khusus wali kelas. |
| `sims_siswa_dashboard_portal_akademik`, `sims_siswa_dasbor_mobile_hp` | Siswa | `/siswa/portal` | Portal akademik siswa: jadwal, nilai, pengumuman (desktop & mobile). |
| `sims_portal_publik_jadwal_sekolah_jadwal_sekol...`, `sims_portal_publik_jadwal_sekolah_mobile` | Portal Publik | `/publik/jadwal/:slug` | Jadwal sekolah publik tanpa login. |
| `sims_sistem_pengumuman_terpusat` | Lintas Peran | `/pengumuman` | Sistem pengumuman terpusat lintas peran. |

## Komponen UI Berulang
- `Sidebar` / `BottomNav`: Navigasi utama berdasarkan peran.
- `Topbar`: Header dengan profil pengguna, notifikasi, dan pilihan sekolah aktif.
- `KpiCard`: Kartu statistik / metrik penting dengan ikon dan tren.
- `DataTable`: Tabel data dengan pencarian, filter, dan paginasi.
- `StatusBadge`: Badge status (aktif, nonaktif, pending, dll).
- `Modal`: Dialog pop-up untuk konfirmasi atau form input.
- `Toast`: Notifikasi kilat untuk aksi sukses/gagal.
- `PageState`: Kondisi pemuatan, kosong, galat, dan terisi.
- `FormField`: Pembungkus label, input, dan pesan galat form.
