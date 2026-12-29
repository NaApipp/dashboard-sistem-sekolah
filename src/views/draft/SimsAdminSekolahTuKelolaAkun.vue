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
            <a href="../sims-admin-tu-akun/SimsAdminTuAkun.html" aria-current="page" class="flex items-center justify-between px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="key-round" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Kelola Akun</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft tabular-nums font-mono text-mono-sm">1.522</span>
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
              <span class="truncate">Data Induk</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="text-text-primary font-medium truncate">Kelola Akun</span>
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
        <!-- Page Header -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Kelola Akun Siswa &amp; Guru</h1>
            <p class="font-body text-body-md text-text-secondary">Kelola kredensial login portal SIMS, reset kata sandi, dan buat akun massal dari data induk siswa dan guru.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-toast-msg="Mengunduh rekap_kredensial_sims_2026.csv" class="toast-trigger inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer">
              <i data-lucide="download" class="w-4 h-4"></i><span>Ekspor Kredensial</span>
            </button>
            <button type="button" data-open-modal="modal-manual-create" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-primary/30 bg-primary-soft text-on-primary-soft hover:bg-primary/15 font-label text-label-sm cursor-pointer">
              <i data-lucide="user-plus" class="w-4 h-4"></i><span>Tambah Akun Manual</span>
            </button>
            <button type="button" data-open-modal="modal-bulk-create" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md cursor-pointer shadow-sm">
              <i data-lucide="users" class="w-4 h-4"></i><span>Buat Akun Massal</span>
            </button>
          </div>
        </div>

        <!-- Credential Formula Info Banner -->
        <section aria-label="Aturan Pembuatan Akun Otomatis" class="bg-primary-soft border border-primary/20 rounded-xl p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div class="flex items-start gap-3">
            <div class="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0 mt-0.5">
              <i data-lucide="shield-check" class="w-5 h-5"></i>
            </div>
            <div class="flex flex-col gap-1">
              <h2 class="font-headline text-title-sm text-on-primary-soft">Aturan Format Username &amp; Password Default</h2>
              <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 font-body text-body-sm text-on-primary-soft">
                <span><strong>Akun Siswa:</strong> Username <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">NISN</code> • Password <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">2 Digit Awal NISN + DDMMYYYY</code></span>
                <span><strong>Akun Guru:</strong> Username <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">NIP</code> • Password <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">2 Digit Awal NIP + DDMMYYYY</code></span>
              </div>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-surface text-on-primary-soft font-label text-label-sm border border-primary/20 shrink-0 self-start md:self-center">Sesuai Data Induk</span>
        </section>

        <!-- Summary KPI Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Total Pengguna Terdaftar</span>
            <div class="flex items-baseline justify-between">
              <span class="font-headline text-headline-sm text-text-primary tabular-nums">1.522</span>
              <span class="font-label text-label-sm text-text-secondary">1.428 Siswa • 94 Guru</span>
            </div>
          </article>
          <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Akun Siswa Aktif</span>
            <div class="flex items-baseline justify-between">
              <span class="font-headline text-headline-sm text-success tabular-nums">1.386</span>
              <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">42 Belum Dibuat</span>
            </div>
          </article>
          <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Akun Guru &amp; Staf Aktif</span>
            <div class="flex items-baseline justify-between">
              <span class="font-headline text-headline-sm text-success tabular-nums">91</span>
              <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">3 Belum Dibuat</span>
            </div>
          </article>
          <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Siap Generate Massal</span>
            <div class="flex items-baseline justify-between">
              <span class="font-headline text-headline-sm text-primary tabular-nums" id="pending-count">45</span>
              <button type="button" data-open-modal="modal-bulk-create" class="font-label text-label-sm text-primary hover:underline cursor-pointer">Proses Sekarang →</button>
            </div>
          </article>
        </div>

        <!-- Tabs: Akun Siswa vs Akun Guru -->
        <div class="flex flex-col gap-gutter-md">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm border-b border-border pb-3">
            <div role="tablist" aria-label="Kategori Akun" class="inline-flex p-1 rounded-lg bg-surface-subtle border border-border self-start">
              <button type="button" role="tab" aria-selected="true" data-tab="tab-siswa" class="akun-tab px-4 py-2 rounded-md bg-surface text-text-primary shadow-sm font-label text-label-md flex items-center gap-2 cursor-pointer">
                <i data-lucide="users" class="w-4 h-4 text-primary"></i>
                <span>Akun Siswa</span>
                <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-mono text-mono-sm tabular-nums">1.428</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-tab="tab-guru" class="akun-tab px-4 py-2 rounded-md text-on-surface-subtle hover:text-text-primary font-label text-label-md flex items-center gap-2 cursor-pointer">
                <i data-lucide="graduation-cap" class="w-4 h-4"></i>
                <span>Akun Guru &amp; Staf</span>
                <span class="px-2 py-0.5 rounded-full bg-surface text-on-surface-subtle font-mono text-mono-sm tabular-nums">94</span>
              </button>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" id="toggle-all-pw" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-secondary cursor-pointer">
                <i data-lucide="eye" class="w-4 h-4"></i><span>Tampilkan Password Default</span>
              </button>
            </div>
          </div>

          <!-- Search & Filter Bar -->
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
            <div class="relative">
              <i data-lucide="search" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input type="text" placeholder="Cari nama, NISN, atau NIP..." class="w-full pl-9 rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
            </div>
            <select aria-label="Filter Kelompok" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
              <option>Semua Kelas / Bidang</option>
              <option>X IPA 1</option>
              <option>X IPA 2</option>
              <option>XI IPA 2</option>
              <option>XII IPS 1</option>
            </select>
            <select aria-label="Filter Status Akun" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
              <option>Semua Status Akun</option>
              <option>Aktif</option>
              <option>Belum Dibuat</option>
              <option>Terkunci</option>
            </select>
          </div>

          <!-- TAB 1: AKUN SISWA -->
          <section id="tab-siswa" class="akun-panel bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-surface-subtle border-b border-border">
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Siswa</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Username (NISN)</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tanggal Lahir</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Default</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-border font-body text-body-sm">
                  <tr class="hover:bg-surface-subtle/50">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center font-label text-label-sm shrink-0">NP</span>
                        <div><p class="font-medium text-text-primary">Nadia Putri</p><p class="text-text-secondary">Siswa Aktif</p></div>
                      </div>
                    </td>
                    <td class="px-4 py-3">XI IPA 2</td>
                    <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">0084129901</td>
                    <td class="px-4 py-3 tabular-nums">14 Mei 2009</td>
                    <td class="px-4 py-3">
                      <code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="0014052009">••••••••••</code>
                    </td>
                    <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
                    <td class="px-4 py-3 text-right space-x-2">
                      <button type="button" data-toast-msg="Password Nadia Putri direset ke 0014052009" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Reset Sandi</button>
                      <button type="button" data-toast-msg="Akun Nadia Putri dinonaktifkan" class="toast-trigger font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Nonaktifkan</button>
                    </td>
                  </tr>
                  <tr class="hover:bg-surface-subtle/50">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full bg-accent-soft text-on-accent-soft flex items-center justify-center font-label text-label-sm shrink-0">RP</span>
                        <div><p class="font-medium text-text-primary">Rafi Pratama</p><p class="text-text-secondary">Siswa Aktif</p></div>
                      </div>
                    </td>
                    <td class="px-4 py-3">X IPA 1</td>
                    <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">0091234410</td>
                    <td class="px-4 py-3 tabular-nums">22 Agt 2010</td>
                    <td class="px-4 py-3">
                      <code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="0022082010">••••••••••</code>
                    </td>
                    <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
                    <td class="px-4 py-3 text-right space-x-2">
                      <button type="button" data-toast-msg="Password Rafi Pratama direset ke 0022082010" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Reset Sandi</button>
                      <button type="button" data-toast-msg="Akun Rafi Pratama dinonaktifkan" class="toast-trigger font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Nonaktifkan</button>
                    </td>
                  </tr>
                  <tr class="hover:bg-surface-subtle/50 bg-warning-soft/20">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full bg-warning-soft text-on-warning-soft flex items-center justify-center font-label text-label-sm shrink-0">FN</span>
                        <div><p class="font-medium text-text-primary">Fajar Nugroho</p><p class="text-text-secondary">Impor CSV Baru</p></div>
                      </div>
                    </td>
                    <td class="px-4 py-3">X IPA 2</td>
                    <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">0095512088</td>
                    <td class="px-4 py-3 tabular-nums">03 Nov 2010</td>
                    <td class="px-4 py-3">
                      <code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="0003112010">••••••••••</code>
                    </td>
                    <td class="px-4 py-3"><span class="status-badge px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Belum Dibuat</span></td>
                    <td class="px-4 py-3 text-right">
                      <button type="button" data-toast-msg="Akun Fajar Nugroho (0095512088) berhasil dibuat" class="toast-trigger px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Buat Akun</button>
                    </td>
                  </tr>
                  <tr class="hover:bg-surface-subtle/50">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full bg-surface-subtle text-on-surface-subtle flex items-center justify-center font-label text-label-sm shrink-0">AP</span>
                        <div><p class="font-medium text-text-primary">Alya Putri Maharani</p><p class="text-text-secondary">3x Salah Sandi</p></div>
                      </div>
                    </td>
                    <td class="px-4 py-3">XII IPS 1</td>
                    <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">0078821045</td>
                    <td class="px-4 py-3 tabular-nums">19 Jan 2008</td>
                    <td class="px-4 py-3">
                      <code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="0019012008">••••••••••</code>
                    </td>
                    <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-error/10 text-error font-label text-label-sm">Terkunci</span></td>
                    <td class="px-4 py-3 text-right space-x-2">
                      <button type="button" data-toast-msg="Akun Alya Putri Maharani dibuka &amp; sandi direset" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Buka Kunci</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="px-4 py-3 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span class="font-body text-body-sm text-text-secondary">Menampilkan 1–4 dari 1.428 akun siswa</span>
              <div class="flex items-center gap-1">
                <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-secondary cursor-pointer">Sebelumnya</button>
                <button type="button" class="px-3 py-1 rounded-md bg-primary text-on-primary text-label-sm cursor-pointer">1</button>
                <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer">2</button>
                <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer">Berikutnya</button>
              </div>
            </div>
          </section>

          <!-- TAB 2: AKUN GURU & STAF -->
          <section id="tab-guru" hidden class="akun-panel bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-surface-subtle border-b border-border">
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Guru / Staf</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Bidang / Tugas</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Username (NIP)</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tanggal Lahir</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Default</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
                    <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-border font-body text-body-sm">
                  <tr class="hover:bg-surface-subtle/50">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center font-label text-label-sm shrink-0">RD</span>
                        <div><p class="font-medium text-text-primary">Ratna Dewi, S.Pd</p><p class="text-text-secondary">ASN • Sertifikasi</p></div>
                      </div>
                    </td>
                    <td class="px-4 py-3">Matematika • Wali XI IPA 2</td>
                    <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">198604122010012014</td>
                    <td class="px-4 py-3 tabular-nums">12 Apr 1986</td>
                    <td class="px-4 py-3">
                      <code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="1912041986">••••••••••</code>
                    </td>
                    <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
                    <td class="px-4 py-3 text-right space-x-2">
                      <button type="button" data-toast-msg="Password Ratna Dewi direset ke 1912041986" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Reset Sandi</button>
                      <button type="button" data-toast-msg="Akun Ratna Dewi dinonaktifkan" class="toast-trigger font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Nonaktifkan</button>
                    </td>
                  </tr>
                  <tr class="hover:bg-surface-subtle/50">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full bg-accent-soft text-on-accent-soft flex items-center justify-center font-label text-label-sm shrink-0">AF</span>
                        <div><p class="font-medium text-text-primary">Ahmad Fauzi, M.Pd</p><p class="text-text-secondary">ASN • Sertifikasi</p></div>
                      </div>
                    </td>
                    <td class="px-4 py-3">Bahasa Indonesia</td>
                    <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">198907192014021003</td>
                    <td class="px-4 py-3 tabular-nums">19 Jul 1989</td>
                    <td class="px-4 py-3">
                      <code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="1919071989">••••••••••</code>
                    </td>
                    <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
                    <td class="px-4 py-3 text-right space-x-2">
                      <button type="button" data-toast-msg="Password Ahmad Fauzi direset ke 1919071989" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Reset Sandi</button>
                      <button type="button" data-toast-msg="Akun Ahmad Fauzi dinonaktifkan" class="toast-trigger font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Nonaktifkan</button>
                    </td>
                  </tr>
                  <tr class="hover:bg-surface-subtle/50 bg-warning-soft/20">
                    <td class="px-4 py-3">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full bg-warning-soft text-on-warning-soft flex items-center justify-center font-label text-label-sm shrink-0">HG</span>
                        <div><p class="font-medium text-text-primary">Hendra Gunawan, S.E</p><p class="text-text-secondary">PPPK • Impor Baru</p></div>
                      </div>
                    </td>
                    <td class="px-4 py-3">Ekonomi &amp; Akuntansi</td>
                    <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">199103052019031008</td>
                    <td class="px-4 py-3 tabular-nums">05 Mar 1991</td>
                    <td class="px-4 py-3">
                      <code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="1905031991">••••••••••</code>
                    </td>
                    <td class="px-4 py-3"><span class="status-badge px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Belum Dibuat</span></td>
                    <td class="px-4 py-3 text-right">
                      <button type="button" data-toast-msg="Akun Hendra Gunawan (199103052019031008) berhasil dibuat" class="toast-trigger px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Buat Akun</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="px-4 py-3 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span class="font-body text-body-sm text-text-secondary">Menampilkan 1–3 dari 94 akun guru &amp; staf</span>
              <div class="flex items-center gap-1">
                <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-secondary cursor-pointer">Sebelumnya</button>
                <button type="button" class="px-3 py-1 rounded-md bg-primary text-on-primary text-label-sm cursor-pointer">1</button>
                <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer">Berikutnya</button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>

  <!-- MODAL: BUAT AKUN MASSAL -->
  <div id="modal-bulk-create" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">Buat Akun Massal</h2>
          <p class="font-body text-body-sm text-text-secondary">Generate akun login otomatis sesuai data induk siswa &amp; guru.</p>
        </div>
        <button type="button" data-close-modal="modal-bulk-create" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <div class="flex flex-col gap-3">
        <div>
          <label class="block font-label text-label-sm text-text-secondary mb-1">Target Pembuatan Akun</label>
          <select id="bulk-target" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
            <option value="all">Semua Data Baru (42 Siswa + 3 Guru = 45 Akun)</option>
            <option value="siswa">Hanya Siswa Belum Punya Akun (42 Siswa)</option>
            <option value="guru">Hanya Guru Belum Punya Akun (3 Guru)</option>
            <option value="reset">Reset &amp; Sinkronisasi Semua Akun ke Password Default</option>
          </select>
        </div>

        <div class="rounded-xl bg-surface-subtle border border-border p-3 flex flex-col gap-2">
          <span class="font-label text-label-sm text-text-primary">Pratinjau Rumus Kredensial Otomatis</span>
          <div class="grid grid-cols-1 gap-1.5 font-body text-body-sm text-on-surface-subtle">
            <div class="flex items-center justify-between bg-surface px-3 py-2 rounded-md border border-border">
              <span><strong>Siswa</strong> (NISN <span class="font-mono text-mono-sm">0095512088</span>, 03-11-2010)</span>
              <code class="font-mono text-mono-sm text-primary">0003112010</code>
            </div>
            <div class="flex items-center justify-between bg-surface px-3 py-2 rounded-md border border-border">
              <span><strong>Guru</strong> (NIP <span class="font-mono text-mono-sm">1991030520...</span>, 05-03-1991)</span>
              <code class="font-mono text-mono-sm text-primary">1905031991</code>
            </div>
          </div>
        </div>

        <label class="flex items-center gap-2 font-body text-body-sm text-text-primary cursor-pointer">
          <input type="checkbox" checked class="rounded border-border text-primary focus:ring-primary">
          <span>Unduh rekap kredensial (.csv) otomatis setelah selesai</span>
        </label>
      </div>

      <div class="flex justify-end gap-2 pt-2 border-t border-border">
        <button type="button" data-close-modal="modal-bulk-create" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
        <button type="button" id="btn-run-bulk" data-close-modal="modal-bulk-create" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer flex items-center gap-1.5">
          <i data-lucide="users" class="w-4 h-4"></i><span>Buat 45 Akun Massal</span>
        </button>
      </div>
    </div>
  </div>

  <!-- MODAL: TAMBAH AKUN MANUAL -->
  <div id="modal-manual-create" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">Tambah Akun Manual</h2>
          <p class="font-body text-body-sm text-text-secondary">Buat kredensial login baru secara satuan untuk siswa, guru, atau staf.</p>
        </div>
        <button type="button" data-close-modal="modal-manual-create" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <form id="form-manual-create" class="flex flex-col gap-3">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="manual-role" class="block font-label text-label-sm text-text-secondary mb-1">Peran Akun</label>
            <select id="manual-role" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
              <option value="siswa">Siswa</option>
              <option value="guru">Guru &amp; Staf</option>
              <option value="walikelas">Wali Kelas</option>
              <option value="tu">Admin Sekolah / TU</option>
            </select>
          </div>
          <div>
            <label for="manual-unit" class="block font-label text-label-sm text-text-secondary mb-1">Kelas / Bidang Tugas</label>
            <input id="manual-unit" type="text" required placeholder="Contoh: XI IPA 2 / Matematika" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
          </div>
        </div>

        <div>
          <label for="manual-name" class="block font-label text-label-sm text-text-secondary mb-1">Nama Lengkap</label>
          <input id="manual-name" type="text" required placeholder="Contoh: Siti Rahmawati, S.Pd" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="manual-username" class="block font-label text-label-sm text-text-secondary mb-1">Username (NISN / NIP)</label>
            <input id="manual-username" type="text" required placeholder="Contoh: 0098765432" class="w-full rounded-md border-border font-mono text-mono-sm focus:border-primary focus:ring-primary">
          </div>
          <div>
            <label for="manual-dob" class="block font-label text-label-sm text-text-secondary mb-1">Tanggal Lahir</label>
            <input id="manual-dob" type="date" value="2009-05-14" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
          </div>
        </div>

        <div>
          <label for="manual-password" class="block font-label text-label-sm text-text-secondary mb-1">Password Awal</label>
          <input id="manual-password" type="text" required placeholder="Otomatis dari 2 digit awal + DDMMYYYY" class="w-full rounded-md border-border font-mono text-mono-sm focus:border-primary focus:ring-primary">
          <p class="font-body text-label-sm text-text-secondary mt-1">Otomatis terisi sesuai rumus default atau ubah secara manual.</p>
        </div>

        <label class="flex items-center gap-2 font-body text-body-sm text-text-primary cursor-pointer">
          <input type="checkbox" checked class="rounded border-border text-primary focus:ring-primary">
          <span>Wajibkan ganti kata sandi saat login pertama</span>
        </label>

        <div class="flex justify-end gap-2 pt-3 border-t border-border mt-1">
          <button type="button" data-close-modal="modal-manual-create" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="submit" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer flex items-center gap-1.5">
            <i data-lucide="user-plus" class="w-4 h-4"></i><span>Simpan &amp; Buat Akun</span>
          </button>
        </div>
      </form>
    </div>
  </div>

  <div id="toast" hidden role="status" class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md">
    <i data-lucide="check-circle-2" class="w-4 h-4 text-accent"></i><span id="toast-text">Tersimpan</span>
  </div>

  <script>
    if (window.lucide) lucide.createIcons();
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    document.getElementById('open-mobile-sidebar')?.addEventListener('click', () => { sidebar.classList.remove('-translate-x-full'); backdrop.hidden = false; });
    const closeSidebar = () => { sidebar.classList.add('-translate-x-full'); backdrop.hidden = true; };
    document.getElementById('close-mobile-sidebar')?.addEventListener('click', closeSidebar);
    backdrop?.addEventListener('click', closeSidebar);

    const showToast = (msg) => {
      const t = document.getElementById('toast');
      document.getElementById('toast-text').textContent = msg;
      t.hidden = false;
      setTimeout(() => { t.hidden = true; }, 2800);
    };

    document.querySelectorAll('[data-open-modal]').forEach(b => b.addEventListener('click', () => { document.getElementById(b.dataset.openModal).hidden = false; }));
    document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => { document.getElementById(b.dataset.closeModal).hidden = true; }));
    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => showToast(b.dataset.toastMsg)));

    // Tab switching
    document.querySelectorAll('.akun-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.akun-tab').forEach(t => {
          t.setAttribute('aria-selected', 'false');
          t.classList.remove('bg-surface', 'text-text-primary', 'shadow-sm');
          t.classList.add('text-on-surface-subtle');
        });
        tab.setAttribute('aria-selected', 'true');
        tab.classList.add('bg-surface', 'text-text-primary', 'shadow-sm');
        tab.classList.remove('text-on-surface-subtle');
        document.querySelectorAll('.akun-panel').forEach(p => { p.hidden = p.id !== tab.dataset.tab; });
      });
    });

    // Toggle password preview
    let pwVisible = false;
    document.getElementById('toggle-all-pw')?.addEventListener('click', (e) => {
      pwVisible = !pwVisible;
      document.querySelectorAll('.pw-cell').forEach(el => {
        el.textContent = pwVisible ? el.dataset.pw : '••••••••••';
      });
      e.currentTarget.querySelector('span').textContent = pwVisible ? 'Sembunyikan Password' : 'Tampilkan Password Default';
    });

    // Bulk account creation feedback
    document.getElementById('btn-run-bulk')?.addEventListener('click', () => {
      document.querySelectorAll('.status-badge').forEach(badge => {
        badge.textContent = 'Aktif';
        badge.className = 'status-badge px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm';
      });
      const pending = document.getElementById('pending-count');
      if (pending) pending.textContent = '0';
      showToast('45 akun massal berhasil dibuat & file CSV kredensial diunduh');
    });

    // Manual account creation: auto-fill default password & append row
    const manualUser = document.getElementById('manual-username');
    const manualDob = document.getElementById('manual-dob');
    const manualPw = document.getElementById('manual-password');
    const syncManualPw = () => {
      if (!manualUser || !manualDob || !manualPw) return;
      const prefix = (manualUser.value.trim() || '00').slice(0, 2).padEnd(2, '0');
      const parts = manualDob.value ? manualDob.value.split('-') : ['2009', '05', '14'];
      manualPw.value = prefix + (parts[2] || '14') + (parts[1] || '05') + (parts[0] || '2009');
    };
    manualUser?.addEventListener('input', syncManualPw);
    manualDob?.addEventListener('change', syncManualPw);
    syncManualPw();

    document.getElementById('form-manual-create')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const role = document.getElementById('manual-role').value;
      const name = document.getElementById('manual-name').value.trim();
      const unit = document.getElementById('manual-unit').value.trim();
      const username = manualUser.value.trim();
      const pw = manualPw.value.trim();
      const dobRaw = manualDob.value.split('-');
      const dobFormatted = dobRaw.length === 3 ? `${dobRaw[2]}-${dobRaw[1]}-${dobRaw[0]}` : '14-05-2009';
      const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'AK';
      const roleLabels = { siswa: 'Akun Manual', guru: 'Guru & Staf • Manual', walikelas: 'Wali Kelas • Manual', tu: 'Admin TU • Manual' };
      const targetPanelId = role === 'siswa' ? 'tab-siswa' : 'tab-guru';
      const tbody = document.querySelector(`#${targetPanelId} tbody`);
      if (tbody) {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/50 bg-primary-soft/20';
        tr.innerHTML = `
          <td class="px-4 py-3">
            <div class="flex items-center gap-3">
              <span class="w-8 h-8 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center font-label text-label-sm shrink-0">${initials}</span>
              <div><p class="font-medium text-text-primary">${name}</p><p class="text-text-secondary">${roleLabels[role] || 'Akun Manual'}</p></div>
            </div>
          </td>
          <td class="px-4 py-3">${unit}</td>
          <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">${username}</td>
          <td class="px-4 py-3 tabular-nums">${dobFormatted}</td>
          <td class="px-4 py-3"><code class="pw-cell font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle" data-pw="${pw}">${pwVisible ? pw : '••••••••••'}</code></td>
          <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
          <td class="px-4 py-3 text-right space-x-2">
            <button type="button" class="font-label text-label-sm text-primary hover:underline cursor-pointer">Reset Sandi</button>
            <button type="button" class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Nonaktifkan</button>
          </td>
        `;
        tbody.prepend(tr);
      }
      document.getElementById('modal-manual-create').hidden = true;
      e.target.reset();
      syncManualPw();
      showToast(`Akun manual untuk ${name} (${username}) berhasil dibuat`);
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_admin_sekolah_tu_kelola_akun
</script>
