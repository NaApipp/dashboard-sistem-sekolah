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
            <a href="../sims-superadmin-siswa/SimsSuperadminSiswa.html" aria-current="page" class="flex items-center justify-between px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="users" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Siswa</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft tabular-nums font-mono text-mono-sm">1.428</span>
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
            <a href="../sims-jadwal-workspace/SimsJadwalWorkspace.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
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
              <span class="truncate">Data Induk</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="text-text-primary font-medium truncate">Mutasi Siswa</span>
            </nav>
          </div>
          <div class="flex items-center gap-gutter-sm shrink-0">
            <div class="hidden sm:flex items-center gap-1.5 px-gutter-sm py-1.5 rounded-md bg-surface-subtle border border-border">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-sm text-text-primary">TA 2026/2027 • Ganjil</span>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <!-- Header Aksi -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Mutasi Siswa (Pindah Masuk &amp; Keluar)</h1>
            <p class="font-body text-body-md text-text-secondary">Catat perpindahan siswa antar sekolah di tengah semester, kelola nomor surat pindah, dan sinkronkan ke rombel aktif.</p>
          </div>
          <button type="button" data-open-modal="modal-add-mutasi" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md shadow-sm cursor-pointer shrink-0">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Catat Mutasi Baru</span>
          </button>
        </div>

        <!-- Ringkasan KPI -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
            <div>
              <p class="font-label text-label-sm text-text-secondary">Total Mutasi TA 2026/2027</p>
              <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">18 Siswa</p>
              <p class="font-body text-body-sm text-text-secondary mt-0.5">Semester Ganjil Berjalan</p>
            </div>
            <div class="w-11 h-11 rounded-xl bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
              <i data-lucide="arrow-left-right" class="w-5 h-5"></i>
            </div>
          </div>
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
            <div>
              <p class="font-label text-label-sm text-text-secondary">Siswa Pindah Masuk</p>
              <p class="font-headline text-headline-md text-success tabular-nums mt-1">11 Siswa</p>
              <p class="font-body text-body-sm text-text-secondary mt-0.5">Otomatis masuk daftar rombel</p>
            </div>
            <div class="w-11 h-11 rounded-xl bg-success-soft text-on-success-soft flex items-center justify-center shrink-0">
              <i data-lucide="user-plus" class="w-5 h-5"></i>
            </div>
          </div>
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
            <div>
              <p class="font-label text-label-sm text-text-secondary">Siswa Pindah Keluar</p>
              <p class="font-headline text-headline-md text-warning tabular-nums mt-1">7 Siswa</p>
              <p class="font-body text-body-sm text-text-secondary mt-0.5">Surat pindah &amp; rapor sisipan siap</p>
            </div>
            <div class="w-11 h-11 rounded-xl bg-warning-soft text-on-warning-soft flex items-center justify-center shrink-0">
              <i data-lucide="user-minus" class="w-5 h-5"></i>
            </div>
          </div>
        </section>

        <!-- Filter Bar -->
        <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-filter="all" class="filter-tab px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm cursor-pointer">Semua (18)</button>
            <button type="button" data-filter="masuk" class="filter-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">Pindah Masuk (11)</button>
            <button type="button" data-filter="keluar" class="filter-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">Pindah Keluar (7)</button>
          </div>
          <div class="relative w-full sm:w-64">
            <i data-lucide="search" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2"></i>
            <input type="search" placeholder="Cari nama atau NISN..." class="w-full pl-9 pr-3 py-1.5 rounded-lg border-border bg-background font-body text-body-sm">
          </div>
        </section>

        <!-- Tabel Mutasi Siswa -->
        <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                  <th class="px-4 py-3">Tanggal</th>
                  <th class="px-4 py-3">Nama Siswa &amp; NISN</th>
                  <th class="px-4 py-3">Jenis Mutasi</th>
                  <th class="px-4 py-3">Sekolah Asal / Tujuan</th>
                  <th class="px-4 py-3">Rombel</th>
                  <th class="px-4 py-3">Status Berkas</th>
                  <th class="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr class="mutasi-row hover:bg-surface-subtle/40" data-type="masuk">
                  <td class="px-4 py-3.5 tabular-nums text-text-secondary">18 Des 2026</td>
                  <td class="px-4 py-3.5"><p class="font-label text-label-md text-text-primary">Farhan Akbar Pratama</p><p class="font-mono text-mono-sm text-text-secondary">NISN 0087123490</p></td>
                  <td class="px-4 py-3.5"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Pindah Masuk</span></td>
                  <td class="px-4 py-3.5 text-text-primary">Dari SMAN 3 Bandung</td>
                  <td class="px-4 py-3.5 font-label text-label-sm">XI IPA 2</td>
                  <td class="px-4 py-3.5"><span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Dapodik Sinkron</span></td>
                  <td class="px-4 py-3.5 text-right"><button type="button" data-toast-msg="Surat keterangan mutasi masuk Farhan Akbar (PDF) dibuka." class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Lihat Surat</button></td>
                </tr>
                <tr class="mutasi-row hover:bg-surface-subtle/40" data-type="keluar">
                  <td class="px-4 py-3.5 tabular-nums text-text-secondary">12 Des 2026</td>
                  <td class="px-4 py-3.5"><p class="font-label text-label-md text-text-primary">Clarissa Putri Wijaya</p><p class="font-mono text-mono-sm text-text-secondary">NISN 0084112299</p></td>
                  <td class="px-4 py-3.5"><span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Pindah Keluar</span></td>
                  <td class="px-4 py-3.5 text-text-primary">Ke SMAN 1 Surabaya</td>
                  <td class="px-4 py-3.5 font-label text-label-sm">X MIPA 3</td>
                  <td class="px-4 py-3.5"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Surat Pindah Terbit</span></td>
                  <td class="px-4 py-3.5 text-right"><button type="button" data-toast-msg="Surat pindah Clarissa Putri Wijaya (PDF) dicetak." class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Cetak Surat</button></td>
                </tr>
                <tr class="mutasi-row hover:bg-surface-subtle/40" data-type="masuk">
                  <td class="px-4 py-3.5 tabular-nums text-text-secondary">04 Des 2026</td>
                  <td class="px-4 py-3.5"><p class="font-label text-label-md text-text-primary">Bagas Mahendra</p><p class="font-mono text-mono-sm text-text-secondary">NISN 0091238844</p></td>
                  <td class="px-4 py-3.5"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Pindah Masuk</span></td>
                  <td class="px-4 py-3.5 text-text-primary">Dari MAN 2 Yogyakarta</td>
                  <td class="px-4 py-3.5 font-label text-label-sm">XI IPS 1</td>
                  <td class="px-4 py-3.5"><span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Menunggu SKHN</span></td>
                  <td class="px-4 py-3.5 text-right"><button type="button" data-toast-msg="Berkas SKHN Bagas Mahendra ditandai lengkap." class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Lengkapi</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </main>
    </div>
  </div>

  <!-- Modal Catat Mutasi Baru -->
  <div id="modal-add-mutasi" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between border-b border-border pb-3">
        <h2 class="font-headline text-title-lg text-text-primary">Catat Mutasi Siswa Baru</h2>
        <button type="button" data-close-modal="modal-add-mutasi" class="p-1.5 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <div class="flex flex-col gap-3">
        <div>
          <label class="block font-label text-label-sm text-text-secondary mb-1">Jenis Mutasi</label>
          <select class="w-full rounded-md border-border text-body-sm">
            <option>Pindah Masuk (Siswa Baru Pindahan)</option>
            <option>Pindah Keluar (Mutasi ke Sekolah Lain)</option>
          </select>
        </div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Nama Lengkap Siswa</label><input type="text" placeholder="Contoh: Raka Aditya" class="w-full rounded-md border-border text-body-sm"></div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-label text-label-sm text-text-secondary mb-1">NISN</label><input type="text" placeholder="008xxxxxxx" class="w-full rounded-md border-border text-body-sm"></div>
          <div><label class="block font-label text-label-sm text-text-secondary mb-1">Rombel Tujuan</label><select class="w-full rounded-md border-border text-body-sm"><option>X MIPA 1</option><option>XI IPA 2</option><option>XI IPS 1</option></select></div>
        </div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Sekolah Asal / Tujuan</label><input type="text" placeholder="Nama sekolah asal atau tujuan" class="w-full rounded-md border-border text-body-sm"></div>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-border">
        <button type="button" data-close-modal="modal-add-mutasi" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
        <button type="button" data-close-modal="modal-add-mutasi" data-toast-msg="Data mutasi siswa berhasil dicatat &amp; disinkronkan ke rombel" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan Mutasi</button>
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
    document.querySelectorAll('[data-open-modal]').forEach(b => b.addEventListener('click', () => { document.getElementById(b.dataset.openModal).hidden = false; }));
    document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => { document.getElementById(b.dataset.closeModal).hidden = true; }));

    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => {
          t.classList.remove('bg-primary', 'text-on-primary');
          t.classList.add('bg-surface-subtle', 'text-on-surface-subtle');
        });
        tab.classList.add('bg-primary', 'text-on-primary');
        tab.classList.remove('bg-surface-subtle', 'text-on-surface-subtle');
        const type = tab.dataset.filter;
        document.querySelectorAll('.mutasi-row').forEach(row => {
          row.hidden = (type !== 'all' && row.dataset.type !== type);
        });
      });
    });

    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => {
      const t = document.getElementById('toast'); document.getElementById('toast-text').textContent = b.dataset.toastMsg; t.hidden = false; setTimeout(() => { t.hidden = true; }, 2600);
    }));
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_admin_tu_mutasi_siswa
</script>
