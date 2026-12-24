# DESIGN_REFERENCE_MAPPING.md

Dokumen pemetaan referensi desain `code.html` untuk setiap role pengguna dan modul pada proyek Dashboard Sistem Sekolah (SIMS).

## Daftar Pemetaan Role & Modul

| No | Role Pengguna | Nama Modul | Lokasi Folder | Lokasi code.html | Halaman Vue Tujuan | Status Implementasi | Status Pemeriksaan Desain |
|---|---|---|---|---|---|---|---|
| 1 | Autentikasi | Login & Lupa/Reset Password | `01._authentication_login_lupa_reset_password` | `01._authentication_login_lupa_reset_password/code.html` | `src/views/auth/` | Selesai Implementasi | Selesai Pemeriksaan Visual |
| 2 | Superadmin | Dashboard Servis | `sims_service_administration_dashboard` | `sims_service_administration_dashboard/code.html` | `src/views/superadmin/Dashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 3 | Superadmin | Dasbor Mobile HP | `sims_admin_servis_dasbor_mobile_hp` | `sims_admin_servis_dasbor_mobile_hp/code.html` | `src/views/superadmin/MobileDashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 4 | Superadmin | Manajemen Sekolah | `sims_admin_servis_manajemen_sekolah` | `sims_admin_servis_manajemen_sekolah/code.html` | `src/views/superadmin/ManajemenSekolah.vue` | Belum Dimulai | Belum Diperiksa |
| 5 | Superadmin | Fitur Paket | `sims_admin_servis_fitur_paket` | `sims_admin_servis_fitur_paket/code.html` | `src/views/superadmin/FiturPaket.vue` | Belum Dimulai | Belum Diperiksa |
| 6 | Superadmin | Akun Superadmin | `sims_admin_servis_akun_superadmin` | `sims_admin_servis_akun_superadmin/code.html` | `src/views/superadmin/AkunSuperadmin.vue` | Belum Dimulai | Belum Diperiksa |
| 7 | Superadmin | Permintaan Konsultasi | `sims_admin_servis_permintaan_konsultasi` | `sims_admin_servis_permintaan_konsultasi/code.html` | `src/views/superadmin/PermintaanKonsultasi.vue` | Belum Dimulai | Belum Diperiksa |
| 8 | Superadmin | Log Audit | `sims_admin_servis_log_audit` | `sims_admin_servis_log_audit/code.html` | `src/views/superadmin/LogAudit.vue` | Belum Dimulai | Belum Diperiksa |
| 9 | Superadmin | Kesehatan Sistem | `sims_admin_servis_kesehatan_sistem` | `sims_admin_servis_kesehatan_sistem/code.html` | `src/views/superadmin/KesehatanSistem.vue` | Belum Dimulai | Belum Diperiksa |
| 10 | Superadmin | Keamanan Akun Saya | `sims_admin_servis_keamanan_akun_saya` | `sims_admin_servis_keamanan_akun_saya/code.html` | `src/views/superadmin/KeamananAkun.vue` | Belum Dimulai | Belum Diperiksa |
| 11 | Admin Sekolah / TU | Dashboard Admin Sekolah TU | `sims_dashboard_admin_sekolah_tu` | `sims_dashboard_admin_sekolah_tu/code.html` | `src/views/admin/Dashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 12 | Admin Sekolah / TU | Dasbor Mobile HP | `sims_admin_sekolah_tu_dasbor_mobile_hp` | `sims_admin_sekolah_tu_dasbor_mobile_hp/code.html` | `src/views/admin/MobileDashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 13 | Admin Sekolah / TU | Data Siswa | `sims_admin_sekolah_tu_data_siswa` | `sims_admin_sekolah_tu_data_siswa/code.html` | `src/views/admin/DataSiswa.vue` | Belum Dimulai | Belum Diperiksa |
| 14 | Admin Sekolah / TU | Guru & Staf | `sims_admin_sekolah_tu_guru_staf` | `sims_admin_sekolah_tu_guru_staf/code.html` | `src/views/admin/GuruStaf.vue` | Belum Dimulai | Belum Diperiksa |
| 15 | Admin Sekolah / TU | Kelas & Rombel | `sims_admin_sekolah_tu_kelas_rombel` | `sims_admin_sekolah_tu_kelas_rombel/code.html` | `src/views/admin/KelasRombel.vue` | Belum Dimulai | Belum Diperiksa |
| 16 | Admin Sekolah / TU | Mata Pelajaran | `sims_admin_sekolah_tu_mata_pelajaran` | `sims_admin_sekolah_tu_mata_pelajaran/code.html` | `src/views/admin/MataPelajaran.vue` | Belum Dimulai | Belum Diperiksa |
| 17 | Admin Sekolah / TU | Tahun Ajaran | `sims_admin_sekolah_tu_tahun_ajaran` | `sims_admin_sekolah_tu_tahun_ajaran/code.html` | `src/views/admin/TahunAjaran.vue` | Belum Dimulai | Belum Diperiksa |
| 18 | Kepala Sekolah | Dashboard Kepala Sekolah | `sims_dashboard_kepala_sekolah` | `sims_dashboard_kepala_sekolah/code.html` | `src/views/kepala/Dashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 19 | Kepala Sekolah | Dasbor Mobile HP | `sims_kepala_sekolah_dasbor_mobile_hp` | `sims_kepala_sekolah_dasbor_mobile_hp/code.html` | `src/views/kepala/MobileDashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 20 | Kepala Sekolah | Monitoring Pengumuman | `sims_kepala_sekolah_monitoring_pengumuman` | `sims_kepala_sekolah_monitoring_pengumuman/code.html` | `src/views/kepala/MonitoringPengumuman.vue` | Belum Dimulai | Belum Diperiksa |
| 21 | Guru / Wali Kelas | Dashboard Guru Mobile | `sims_dashboard_guru_mobile` | `sims_dashboard_guru_mobile/code.html` | `src/views/guru/MobileDashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 22 | Guru / Wali Kelas | Dashboard Pengumuman | `sims_guru_wali_kelas_dashboard_pengumuman` | `sims_guru_wali_kelas_dashboard_pengumuman/code.html` | `src/views/guru/DashboardPengumuman.vue` | Belum Dimulai | Belum Diperiksa |
| 23 | Guru / Wali Kelas | Notifikasi Pengumuman Mobile | `sims_guru_wali_kelas_notifikasi_pengumuman_mobile` | `sims_guru_wali_kelas_notifikasi_pengumuman_mobile/code.html` | `src/views/guru/NotifikasiMobile.vue` | Belum Dimulai | Belum Diperiksa |
| 24 | Siswa | Dashboard Portal Akademik | `sims_siswa_dashboard_portal_akademik` | `sims_siswa_dashboard_portal_akademik/code.html` | `src/views/siswa/DashboardAkademik.vue` | Belum Dimulai | Belum Diperiksa |
| 25 | Siswa | Dasbor Mobile HP | `sims_siswa_dasbor_mobile_hp` | `sims_siswa_dasbor_mobile_hp/code.html` | `src/views/siswa/MobileDashboard.vue` | Belum Dimulai | Belum Diperiksa |
| 26 | Umum / Modul Pendukung | Pengumuman Terpusat | `sims_sistem_pengumuman_terpusat` | `sims_sistem_pengumuman_terpusat/code.html` | `src/views/shared/PengumumanTerpusat.vue` | Belum Dimulai | Belum Diperiksa |
| 27 | Umum / Modul Pendukung | Jadwal Workspace Grid Penjadwalan TU | `sims_jadwal_workspace_grid_penjadwalan_tu` | `sims_jadwal_workspace_grid_penjadwalan_tu/code.html` | `src/views/shared/GridPenjadwalan.vue` | Belum Dimulai | Belum Diperiksa |
| 28 | Umum / Modul Pendukung | Kode Guru & Jam Pelajaran Publikasi | `sims_jadwal_kode_guru_jam_pelajaran_publikasi` | `sims_jadwal_kode_guru_jam_pelajaran_publikasi/code.html` | `src/views/shared/KodeGuruJamPelajaran.vue` | Belum Dimulai | Belum Diperiksa |
| 29 | Umum / Modul Pendukung | Portal Publik Jadwal Sekolah | `sims_portal_publik_jadwal_sekolah_jadwal_sekolah` | `sims_portal_publik_jadwal_sekolah_jadwal_sekolah/code.html` | `src/views/public/JadwalSekolah.vue` | Belum Dimulai | Belum Diperiksa |
| 31 | Admin Sekolah / TU | Kelola Akun | `sims_admin_sekolah_tu_kelola_akun` | `sims_admin_sekolah_tu_kelola_akun/code.html` | `src/views/admin/KelolaAkun.vue` | Selesai Implementasi | Selesai Pemeriksaan Visual |
| 32 | Admin Sekolah / TU | Atur Wali Kelas | `sims_admin_sekolah_tu_atur_wali_kelas` | `sims_admin_sekolah_tu_atur_wali_kelas/code.html` | `src/views/admin/AturWaliKelas.vue` | Selesai Implementasi | Selesai Pemeriksaan Visual |
