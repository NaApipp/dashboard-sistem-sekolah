<template>
  <div class="p-6 space-y-6">

  <div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <div id="mobile-sidebar-backdrop" hidden class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"></div>

    <!-- Unified Sidebar: Admin Sekolah / TU -->
    <aside id="app-sidebar" aria-label="Navigasi Admin Sekolah / TU" class="fixed inset-y-0 left-0 z-50 w-64 min-h-[1024px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 -translate-x-full lg:translate-x-0 lg:static transition-transform duration-state-change ease-state-change shrink-0" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col">
        <div class="px-gutter-md pt-gutter-md pb-gutter-sm border-b border-surface/10 flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between lg:hidden">
            <span class="font-label text-label-sm text-border-strong">Menu Navigasi</span>
            <button id="close-mobile-sidebar" type="button" aria-label="Tutup menu navigasi" class="p-1 rounded-sm text-border-strong hover:text-on-secondary hover:bg-surface/10 cursor-pointer">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="flex items-center gap-gutter-sm">
            <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
              <i data-lucide="layers" class="w-5 h-5" aria-hidden="true"></i>
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight" data-design-text-token="title-md">SIMS</span>
              <span class="font-body text-label-sm text-accent truncate" data-design-text-token="label-sm">SMA Negeri 1 Nusantara</span>
            </div>
          </div>
        </div>

        <div class="px-gutter-md pt-gutter-md pb-gutter-xs">
          <div class="px-gutter-sm py-1.5 rounded-md bg-surface/5 border border-surface/10 flex items-center justify-between">
            <span class="font-label text-label-sm text-border-strong" data-design-text-token="label-sm">Peran</span>
            <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent font-label text-label-sm" data-design-text-token="label-sm">Admin Sekolah / TU</span>
          </div>
        </div>

        <nav class="px-gutter-sm py-gutter-sm flex flex-col gap-gutter-md overflow-y-auto">
          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider" data-design-text-token="label-sm">Utama</span>
            <a href="../sims-dashboard-operator/SimsDashboardOperator.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="layout-dashboard" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Dashboard</span>
            </a>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider" data-design-text-token="label-sm">Data Induk</span>
            <a href="../sims-superadmin-siswa/SimsSuperadminSiswa.html" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="users" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Siswa</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong tabular-nums font-mono text-mono-sm">1.428</span>
            </a>
            <a href="../sims-superadmin-guru/SimsSuperadminGuru.html" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="graduation-cap" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Guru &amp; Staf</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong tabular-nums font-mono text-mono-sm">94</span>
            </a>
            <a href="../sims-admin-tu-impor-excel/SimsAdminTuImporExcel.html" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="file-spreadsheet" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Impor Excel</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-mono-sm">.XLSX</span>
            </a>
            <a href="../sims-superadmin-kelas/SimsSuperadminKelas.html" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="school" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Kelas &amp; Rombel</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong tabular-nums font-mono text-mono-sm">42</span>
            </a>
            <a href="../sims-admin-tu-walikelas/SimsAdminTuWaliKelas.html" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="user-check" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Atur Wali Kelas</span></span>
              <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft tabular-nums font-mono text-mono-sm">3</span>
            </a>
            <a href="../sims-admin-tu-akun/SimsAdminTuAkun.html" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="key-round" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Kelola Akun</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong tabular-nums font-mono text-mono-sm">1.522</span>
            </a>
            <a href="../sims-superadmin-mapel/SimsSuperadminMapel.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="book-marked" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Mata Pelajaran</span>
            </a>
            <a href="../sims-superadmin-tahun-ajaran/SimsSuperadminTahunAjaran.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="calendar-range" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Tahun Ajaran</span>
            </a>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider" data-design-text-token="label-sm">Pembelajaran</span>
            <a href="../sims-jadwal-workspace/SimsJadwalWorkspace.html" aria-current="page" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
              <i data-lucide="calendar-days" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Jadwal Pelajaran</span>
            </a>
            <a href="../sims-jadwal-konfigurasi/SimsJadwalKonfigurasi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="clock" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Pengaturan Jam Pelajaran</span>
            </a>
            <a href="../sims-admin-tu-absensi/SimsAdminTuAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="calendar-check" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Absensi</span>
            </a>
            <a href="../sims-admin-tu-penilaian/SimsAdminTuPenilaian.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="book-open" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Penilaian</span>
            </a>
            <a href="../sims-admin-tu-rapor/SimsAdminTuRapor.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="award" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Rapor &amp; Leger</span>
            </a>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider" data-design-text-token="label-sm">Laporan &amp; Komunikasi</span>
            <a href="../sims-admin-tu-laporan/SimsAdminTuLaporan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="chart-bar" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Laporan</span>
            </a>
            <a href="../sims-pengumuman-terpusat/SimsPengumumanTerpusat.html" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="megaphone" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Pengumuman</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent tabular-nums font-mono text-mono-sm">6</span>
            </a>
            <a href="../sims-pengumuman-terpusat/SimsPengumumanTerpusat.html#riwayat" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="history" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Riwayat Pengumuman</span>
            </a>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider" data-design-text-token="label-sm">Sistem</span>
            <a href="../sims-admin-tu-pengguna/SimsAdminTuPengguna.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="shield-check" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Pengguna &amp; Akses</span>
            </a>
            <a href="../sims-admin-tu-pengaturan/SimsAdminTuPengaturan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="settings" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Pengaturan Sekolah</span>
            </a>
            <a href="../sims-admin-tu-bantuan/SimsAdminTuBantuan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="help-circle" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Bantuan</span>
            </a>
            <a href="../sims-admin-tu-profil/SimsAdminTuProfil.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="user-circle" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Profil Saya</span>
            </a>
          </div>
        </nav>
      </div>

      <div class="p-gutter-md border-t border-surface/10 flex items-center justify-between gap-gutter-sm">
        <div class="flex items-center gap-gutter-sm min-w-0">
          <span class="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">RW</span>
          <div class="min-w-0 flex flex-col">
            <span class="font-label text-label-md text-on-secondary truncate">Rina Wulandari, S.Kom</span>
            <span class="font-body text-label-sm text-border-strong truncate">Admin Sekolah / TU</span>
          </div>
        </div>
        <button type="button" data-toast-msg="Keluar dari sesi Admin Sekolah / TU" class="toast-trigger p-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary cursor-pointer shrink-0" aria-label="Keluar">
          <i data-lucide="log-out" class="w-4 h-4" aria-hidden="true"></i>
        </button>
      </div>
    </aside>

    <!-- Main Workspace -->
    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3">
        <div class="flex items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button id="open-mobile-sidebar" type="button" aria-label="Buka menu navigasi" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary min-w-0">
              <a href="../sims-dashboard-operator/SimsDashboardOperator.html" class="hover:text-primary transition-colors">SIMS</a>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="truncate">Pembelajaran</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="text-text-primary font-medium truncate">Jadwal Pelajaran</span>
            </nav>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <span class="font-headline text-title-md text-text-primary">Manajemen Jadwal Pelajaran</span>
            <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Status: Draft • 2 Konflik</span>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" data-open-modal="modal-bulk" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer"><i data-lucide="copy" class="w-4 h-4"></i><span>Salin / Massal</span></button>
          <button type="button" data-open-modal="modal-assign" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-sm cursor-pointer"><i data-lucide="plus" class="w-4 h-4"></i><span>Tambah Jadwal</span></button>
          <a href="../sims-jadwal-konfigurasi/SimsJadwalKonfigurasi.html" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-on-secondary font-label text-label-sm"><i data-lucide="send" class="w-4 h-4"></i><span>Ajukan Publikasi</span></a>
        </div>
        </header></div>
      

      <main class="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-md">
        <!-- View Switcher + Scheduling Toolbar -->
        <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1">
              <button type="button" data-view="kelas" class="mode-tab px-3 py-1.5 rounded-md bg-surface text-text-primary shadow-sm font-label text-label-sm cursor-pointer">Jadwal Kelas</button>
              <button type="button" data-view="guru" class="mode-tab px-3 py-1.5 rounded-md text-on-surface-subtle hover:text-text-primary font-label text-label-sm cursor-pointer">Jadwal Guru</button>
              <button type="button" data-view="ruang" class="mode-tab px-3 py-1.5 rounded-md text-on-surface-subtle hover:text-text-primary font-label text-label-sm cursor-pointer">Jadwal Ruang</button>
              <button type="button" data-view="sekolah" class="mode-tab px-3 py-1.5 rounded-md text-on-surface-subtle hover:text-text-primary font-label text-label-sm cursor-pointer">Jadwal Sekolah</button>
              <button type="button" data-view="ringkasan" class="mode-tab px-3 py-1.5 rounded-md text-on-surface-subtle hover:text-text-primary font-label text-label-sm cursor-pointer">Ringkasan &amp; Statistik</button>
            </div>
            <div class="flex items-center gap-2 font-label text-label-sm">
              <span class="inline-flex items-center gap-1 text-error"><span class="w-2.5 h-2.5 rounded-full bg-error"></span>2 Konflik</span>
              <span class="inline-flex items-center gap-1 text-warning"><span class="w-2.5 h-2.5 rounded-full bg-warning"></span>1 Peringatan</span>
            </div>
          </div>

          <!-- 7-Selector Scheduling Toolbar -->
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            <select aria-label="Tahun Ajaran" class="rounded-md border-border text-label-sm"><option>TA 2026/2027</option><option>TA 2025/2026</option></select>
            <select aria-label="Semester" class="rounded-md border-border text-label-sm"><option>Semester Ganjil</option><option>Semester Genap</option></select>
            <select aria-label="Pilih Kelas" class="rounded-md border-border text-label-sm font-medium"><option>XI IPA 2</option><option>X IPA 1</option><option>XII IPS 1</option></select>
            <select aria-label="Pilih Guru" class="rounded-md border-border text-label-sm"><option>Semua Guru</option><option>GR001 — Ahmad Fauzi</option><option>GR002 — Siti Aminah</option><option>GR003 — Budi Santoso</option><option>GR004 — Ratna Dewi</option></select>
            <select aria-label="Pilih Mapel" class="rounded-md border-border text-label-sm"><option>Semua Mapel</option><option>Matematika Wajib</option><option>Bahasa Indonesia</option><option>Fisika Terapan</option></select>
            <select aria-label="Pilih Ruang" class="rounded-md border-border text-label-sm"><option>Semua Ruang</option><option>R.204</option><option>Lab Fisika</option></select>
            <select aria-label="Pilih Hari" class="rounded-md border-border text-label-sm"><option>Senin – Sabtu</option><option>Senin</option><option>Selasa</option><option>Jumat</option></select>
          </div>
        </div>

        <!-- PANEL A: WEEKLY TIMETABLE GRID (CLASS / TEACHER / ROOM / SCHOOL) -->
        <section id="panel-grid" class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-subtle">
            <div>
              <h2 id="grid-heading" class="font-headline text-title-md text-text-primary">Jadwal Mingguan: Kelas XI IPA 2 (Ruang 204)</h2>
              <p class="font-body text-body-sm text-on-surface-subtle">Klik sel kosong untuk menambah jadwal, klik sel terisi untuk edit/pindah/duplikat, atau klik kode guru (GR001) untuk detail pengajar.</p>
            </div>
            <span class="px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-mono-sm text-text-primary">36 / 40 JP Terisi</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse min-w-[900px]">
              <thead class="sticky top-0 bg-surface-subtle border-b border-border">
                <tr>
                  <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle w-32">Jam &amp; Waktu</th>
                  <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Senin</th>
                  <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Selasa</th>
                  <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Rabu</th>
                  <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Kamis</th>
                  <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Jumat</th>
                  <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Sabtu</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <!-- Period 1 -->
                <tr>
                  <td class="px-3 py-2.5 bg-surface-subtle/50 border-r border-border"><p class="font-label text-label-sm text-text-primary">Jam ke-1</p><p class="font-mono text-mono-sm text-text-secondary tabular-nums">07:00–07:45</p></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-primary-soft border border-primary/25 cursor-pointer hover:shadow-sm"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-primary-soft">MTK Wajib</span><span data-teacher-code="GR004" class="teacher-pill px-1.5 py-0.5 rounded bg-primary text-on-primary font-mono text-mono-sm">GR004</span></div><p class="text-label-sm text-on-primary-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-accent-soft border border-accent/30 cursor-pointer hover:shadow-sm"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-accent-soft">B. Indonesia</span><span data-teacher-code="GR001" class="teacher-pill px-1.5 py-0.5 rounded bg-secondary text-on-secondary font-mono text-mono-sm">GR001</span></div><p class="text-label-sm text-on-accent-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-success-soft border border-success/25 cursor-pointer hover:shadow-sm"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-success-soft">Fisika</span><span data-teacher-code="GR002" class="teacher-pill px-1.5 py-0.5 rounded bg-success text-on-primary font-mono text-mono-sm">GR002</span></div><p class="text-label-sm text-on-success-soft mt-1">Lab Fisika</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-primary-soft border border-primary/25 cursor-pointer hover:shadow-sm"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-primary-soft">MTK Wajib</span><span data-teacher-code="GR004" class="teacher-pill px-1.5 py-0.5 rounded bg-primary text-on-primary font-mono text-mono-sm">GR004</span></div><p class="text-label-sm text-on-primary-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-warning-soft border border-error cursor-pointer hover:shadow-sm"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-error">Konflik: Kimia</span><span data-teacher-code="GR003" class="teacher-pill px-1.5 py-0.5 rounded bg-error text-on-error font-mono text-mono-sm">GR003</span></div><p class="text-label-sm text-error mt-1">Bentrok X IPA 1</p></div></td>
                  <td class="p-1.5"><button type="button" data-open-modal="modal-assign" class="w-full h-14 rounded-lg border border-dashed border-border text-text-secondary hover:border-primary hover:text-primary font-label text-label-sm cursor-pointer">+ Isi Jam</button></td>
                </tr>
                <!-- Period 2 -->
                <tr>
                  <td class="px-3 py-2.5 bg-surface-subtle/50 border-r border-border"><p class="font-label text-label-sm text-text-primary">Jam ke-2</p><p class="font-mono text-mono-sm text-text-secondary tabular-nums">07:45–08:30</p></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-primary-soft border border-primary/25 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-primary-soft">MTK Wajib</span><span data-teacher-code="GR004" class="teacher-pill px-1.5 py-0.5 rounded bg-primary text-on-primary font-mono text-mono-sm">GR004</span></div><p class="text-label-sm text-on-primary-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-accent-soft border border-accent/30 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-accent-soft">B. Indonesia</span><span data-teacher-code="GR001" class="teacher-pill px-1.5 py-0.5 rounded bg-secondary text-on-secondary font-mono text-mono-sm">GR001</span></div><p class="text-label-sm text-on-accent-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-success-soft border border-success/25 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-success-soft">Fisika</span><span data-teacher-code="GR002" class="teacher-pill px-1.5 py-0.5 rounded bg-success text-on-primary font-mono text-mono-sm">GR002</span></div><p class="text-label-sm text-on-success-soft mt-1">Lab Fisika</p></div></td>
                  <td class="p-1.5"><button type="button" data-open-modal="modal-assign" class="w-full h-14 rounded-lg border border-dashed border-border text-text-secondary hover:border-primary hover:text-primary font-label text-label-sm cursor-pointer">+ Isi Jam</button></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-accent-soft border border-accent/30 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-accent-soft">B. Inggris</span><span data-teacher-code="GR005" class="teacher-pill px-1.5 py-0.5 rounded bg-secondary text-on-secondary font-mono text-mono-sm">GR005</span></div><p class="text-label-sm text-on-accent-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><button type="button" data-open-modal="modal-assign" class="w-full h-14 rounded-lg border border-dashed border-border text-text-secondary hover:border-primary hover:text-primary font-label text-label-sm cursor-pointer">+ Isi Jam</button></td>
                </tr>
                <!-- Break -->
                <tr class="bg-surface-subtle">
                  <td class="px-3 py-2 border-r border-border"><p class="font-label text-label-sm text-on-surface-subtle">Istirahat 1</p><p class="font-mono text-mono-sm text-on-surface-subtle tabular-nums">08:30–09:00</p></td>
                  <td colspan="6" class="px-3 py-2 text-center font-label text-label-sm text-on-surface-subtle tracking-wide">ISTIRAHAT PAGI (30 MENIT)</td>
                </tr>
                <!-- Period 3 -->
                <tr>
                  <td class="px-3 py-2.5 bg-surface-subtle/50 border-r border-border"><p class="font-label text-label-sm text-text-primary">Jam ke-3</p><p class="font-mono text-mono-sm text-text-secondary tabular-nums">09:00–09:45</p></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-success-soft border border-success/25 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-success-soft">Kimia</span><span data-teacher-code="GR003" class="teacher-pill px-1.5 py-0.5 rounded bg-success text-on-primary font-mono text-mono-sm">GR003</span></div><p class="text-label-sm text-on-success-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-warning-soft border border-warning cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-warning-soft">Biologi</span><span data-teacher-code="GR002" class="teacher-pill px-1.5 py-0.5 rounded bg-warning text-on-primary font-mono text-mono-sm">GR002</span></div><p class="text-label-sm text-on-warning-soft mt-1">Peringatan Mapel</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-primary-soft border border-primary/25 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-primary-soft">MTK Peminatan</span><span data-teacher-code="GR004" class="teacher-pill px-1.5 py-0.5 rounded bg-primary text-on-primary font-mono text-mono-sm">GR004</span></div><p class="text-label-sm text-on-primary-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-accent-soft border border-accent/30 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-accent-soft">B. Inggris</span><span data-teacher-code="GR005" class="teacher-pill px-1.5 py-0.5 rounded bg-secondary text-on-secondary font-mono text-mono-sm">GR005</span></div><p class="text-label-sm text-on-accent-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-primary-soft border border-primary/25 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-primary-soft">MTK Wajib</span><span data-teacher-code="GR004" class="teacher-pill px-1.5 py-0.5 rounded bg-primary text-on-primary font-mono text-mono-sm">GR004</span></div><p class="text-label-sm text-on-primary-soft mt-1">R.204</p></div></td>
                  <td class="p-1.5"><div data-open-modal="modal-assign" class="p-2 rounded-lg bg-accent-soft border border-accent/30 cursor-pointer"><div class="flex items-center justify-between"><span class="font-label text-label-sm text-on-accent-soft">PJOK</span><span data-teacher-code="GR001" class="teacher-pill px-1.5 py-0.5 rounded bg-secondary text-on-secondary font-mono text-mono-sm">GR001</span></div><p class="text-label-sm text-on-accent-soft mt-1">Lapangan</p></div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- PANEL B: SCHEDULING SUMMARY DASHBOARD (7 STATS + INCOMPLETE LISTS) -->
        <section id="panel-ringkasan" hidden class="flex flex-col gap-gutter-md">
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-gutter-sm">
            <article class="bg-surface border border-border rounded-xl p-3 shadow-sm"><span class="font-label text-label-sm text-text-secondary">Total Jam</span><p class="font-headline text-title-lg text-text-primary tabular-nums mt-1">1.482</p></article>
            <article class="bg-surface border border-border rounded-xl p-3 shadow-sm"><span class="font-label text-label-sm text-text-secondary">Guru Terjadwal</span><p class="font-headline text-title-lg text-text-primary tabular-nums mt-1">76 / 78</p></article>
            <article class="bg-surface border border-border rounded-xl p-3 shadow-sm"><span class="font-label text-label-sm text-text-secondary">Kelas Terjadwal</span><p class="font-headline text-title-lg text-text-primary tabular-nums mt-1">40 / 42</p></article>
            <article class="bg-surface border border-border rounded-xl p-3 shadow-sm"><span class="font-label text-label-sm text-text-secondary">Jam Kosong</span><p class="font-headline text-title-lg text-warning tabular-nums mt-1">24</p></article>
            <article class="bg-surface border border-border rounded-xl p-3 shadow-sm"><span class="font-label text-label-sm text-text-secondary">Konflik Guru</span><p class="font-headline text-title-lg text-error tabular-nums mt-1">2</p></article>
            <article class="bg-surface border border-border rounded-xl p-3 shadow-sm"><span class="font-label text-label-sm text-text-secondary">Utilisasi Ruang</span><p class="font-headline text-title-lg text-primary tabular-nums mt-1">88%</p></article>
            <article class="bg-surface border border-border rounded-xl p-3 shadow-sm"><span class="font-label text-label-sm text-text-secondary">Kelengkapan</span><p class="font-headline text-title-lg text-success tabular-nums mt-1">94,2%</p></article>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <h3 class="font-headline text-title-md text-text-primary">Guru &amp; Kelas Belum Lengkap</h3>
              <ul class="divide-y divide-border font-body text-body-sm">
                <li class="py-2 flex justify-between"><span>GR003 — Budi Santoso, S.Pd.</span><span class="text-warning font-label">Kurang 4 JP</span></li>
                <li class="py-2 flex justify-between"><span>Kelas X IPA 4</span><span class="text-warning font-label">6 Jam Kosong</span></li>
                <li class="py-2 flex justify-between"><span>Kelas XII IPS 2</span><span class="text-warning font-label">4 Jam Kosong</span></li>
              </ul>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <h3 class="font-headline text-title-md text-text-primary">Perubahan Jadwal Terbaru</h3>
              <ul class="divide-y divide-border font-body text-body-sm">
                <li class="py-2 flex justify-between"><span>Rina Wulandari memindahkan MTK Wajib (XI IPA 2)</span><span class="text-text-secondary tabular-nums">10 mnt lalu</span></li>
                <li class="py-2 flex justify-between"><span>Salin jadwal X IPA 1 ke X IPA 2</span><span class="text-text-secondary tabular-nums">1 jam lalu</span></li>
              </ul>
            </article>
          </div>
        </section>
      </main>
    </div>
  

  <!-- MODAL: ADD / EDIT SCHEDULE WITH LIVE CONFLICT DETECTION -->
  <div id="modal-assign" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between border-b border-border pb-3">
        <h2 class="font-headline text-title-lg text-text-primary">Atur Penugasan Jadwal</h2>
        <button type="button" data-close-modal="modal-assign" class="p-1 text-text-secondary cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <!-- Conflict & Warning Box -->
      <div class="p-3 rounded-lg bg-warning-soft/50 border border-error flex items-start gap-2.5">
        <i data-lucide="alert-triangle" class="w-4 h-4 text-error mt-0.5 shrink-0"></i>
        <div class="font-body text-body-sm">
          <p class="font-label text-error">Konflik Guru Terdeteksi (Merah)</p>
          <p class="text-text-primary"><strong>GR003 — Budi Santoso, S.Pd.</strong> sudah terjadwal di kelas <strong>X IPA 1 (R.102)</strong> pada hari Jumat Jam ke-1 (07:00–07:45).</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Kelas</label><select class="w-full rounded-md border-border text-body-sm"><option selected>XI IPA 2</option><option>X IPA 1</option></select></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Hari &amp; Jam ke-</label><select class="w-full rounded-md border-border text-body-sm"><option>Jumat • Jam ke-1 (07:00–07:45)</option><option>Senin • Jam ke-1 (07:00–07:45)</option></select></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Mata Pelajaran</label><select class="w-full rounded-md border-border text-body-sm"><option>Kimia</option><option>Matematika Wajib</option><option>Bahasa Indonesia</option></select></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Guru &amp; Kode Otomatis</label><select class="w-full rounded-md border-border text-body-sm"><option>GR003 — Budi Santoso, S.Pd.</option><option>GR004 — Ratna Dewi, S.Pd.</option></select></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Ruang Kelas</label><select class="w-full rounded-md border-border text-body-sm"><option>R.204</option><option>Lab Fisika</option></select></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="block font-label text-label-sm text-text-secondary mb-1">Mulai</label><input type="time" value="07:00" class="w-full rounded-md border-border font-mono text-body-sm"></div>
          <div><label class="block font-label text-label-sm text-text-secondary mb-1">Selesai</label><input type="time" value="07:45" class="w-full rounded-md border-border font-mono text-body-sm"></div>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
        <div class="flex items-center gap-2">
          <button type="button" data-close-modal="modal-assign" data-toast-msg="Jadwal diduplikasi ke hari berikutnya" class="toast-trigger px-3 py-1.5 rounded-md border border-border font-label text-label-sm cursor-pointer">Duplikat</button>
          <button type="button" data-close-modal="modal-assign" data-toast-msg="Slot jadwal dihapus" class="toast-trigger px-3 py-1.5 rounded-md border border-error text-error font-label text-label-sm cursor-pointer">Hapus</button>
        </div>
        <button type="button" data-close-modal="modal-assign" data-toast-msg="Jadwal berhasil disimpan" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan Jadwal</button>
      </div>
    </div>
  </div>

  <!-- MODAL: BULK COPY BETWEEN CLASSES -->
  <div id="modal-bulk" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">Salin Jadwal Antar Kelas</h2>
      <div class="flex flex-col gap-3">
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Sumber</label><select class="w-full rounded-md border-border text-body-sm"><option>XI IPA 2</option></select></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Tujuan</label><select class="w-full rounded-md border-border text-body-sm"><option>XI IPA 3</option></select></div>
      </div>
      <div class="flex justify-end gap-2">
        <button type="button" data-close-modal="modal-bulk" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
        <button type="button" data-close-modal="modal-bulk" data-toast-msg="Struktur jadwal XI IPA 2 disalin ke XI IPA 3" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Salin Jadwal</button>
      </div>
    </div>
  </div>

  <div id="toast" hidden role="status" class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"><i data-lucide="check-circle-2" class="w-4 h-4 text-accent"></i><span id="toast-text">Tersimpan</span></div>
  <script>
    if (window.lucide) lucide.createIcons();
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    document.getElementById('open-mobile-sidebar')?.addEventListener('click', () => { sidebar.classList.remove('-translate-x-full'); backdrop.hidden = false; });
    const closeSidebar = () => { sidebar.classList.add('-translate-x-full'); backdrop.hidden = true; };
    document.getElementById('close-mobile-sidebar')?.addEventListener('click', closeSidebar);
    backdrop?.addEventListener('click', closeSidebar);

    const headings = {
      kelas: 'Jadwal Mingguan: Kelas XI IPA 2 (Ruang 204)',
      guru: 'Jadwal Mengajar Guru: GR004 — Ratna Dewi, S.Pd.',
      ruang: 'Jadwal Penggunaan Ruang: Ruang 204 (Utilisasi 90%)',
      sekolah: 'Jadwal Lintas Sekolah: Semua Rombel (42 Kelas)'
    };
    document.querySelectorAll('.mode-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.mode-tab').forEach(t => {
          t.classList.remove('bg-surface', 'text-text-primary', 'shadow-sm');
          t.classList.add('text-on-surface-subtle');
        });
        tab.classList.add('bg-surface', 'text-text-primary', 'shadow-sm');
        tab.classList.remove('text-on-surface-subtle');
        const v = tab.dataset.view;
        document.getElementById('panel-grid').hidden = v === 'ringkasan';
        document.getElementById('panel-ringkasan').hidden = v !== 'ringkasan';
        if (headings[v]) document.getElementById('grid-heading').textContent = headings[v];
      });
    });

    const showToast = (msg) => {
      const t = document.getElementById('toast'); document.getElementById('toast-text').textContent = msg; t.hidden = false;
      setTimeout(() => { t.hidden = true; }, 2600);
    };
    document.querySelectorAll('.teacher-pill').forEach(p => {
      p.addEventListener('click', (e) => {
        e.stopPropagation();
        const names = { GR001: 'GR001 — Ahmad Fauzi, S.Pd. (B. Indonesia)', GR002: 'GR002 — Siti Aminah, S.Pd. (Fisika)', GR003: 'GR003 — Budi Santoso, S.Pd. (Kimia)', GR004: 'GR004 — Ratna Dewi, S.Pd. (Matematika)', GR005: 'GR005 — Hendra Gunawan, S.E. (B. Inggris)' };
        showToast(names[p.dataset.teacherCode] || p.dataset.teacherCode);
      });
    });
    document.querySelectorAll('[data-open-modal]').forEach(b => b.addEventListener('click', () => { document.getElementById(b.dataset.openModal).hidden = false; }));
    document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => { document.getElementById(b.dataset.closeModal).hidden = true; }));
    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => showToast(b.dataset.toastMsg)));
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_jadwal_workspace_grid_penjadwalan_tu
</script>
